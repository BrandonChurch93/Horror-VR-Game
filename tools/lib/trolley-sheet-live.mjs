// R616. Keep the long R615 routes exactly. Two distinct short visits
// aim the same wrist at the sheet. They differ by one trigger press.
// Only in the short visits: check the room's actual showShape method and
// restore it at fixed time. No test mode aim override, pose or light.
// Usage: see FLOWS.md. The compiled model must arrive in the browser.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,join,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {schedule as prior,build as stock,manifest as oldManifest} from './trolley-right-live.mjs';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';

const eq=assert.deepStrictEqual,j=JSON.stringify;
const room='rooms/corridor.glb';
export const visits=['unlit','lit','early-retry','late-retry'];

export function schedule(mode){
  assert(visits.includes(mode));
  if(mode.endsWith('-retry'))return prior(mode);
  const base=prior('early-retry'),end=base.timeline.find(q=>q.k===base.labels.let).i;
  const timeline=base.timeline.slice(0,end+1);
  const marks=[4718,4760,4781,4792],liveAt=timeline.filter(q=>marks.includes(q.k)).map(q=>q.i);
  eq(liveAt.map(i=>timeline[i].k),marks);
  // Copy packets separately: a batch can share controller arrays.
  const rows=base.rows.slice(0,end+1).map(q=>structuredClone(q));
  const angle=(pitch,yaw)=>new Quaternion().setFromEuler(new Euler(pitch,yaw,0,'YXZ')).toArray().map(Math.fround);
  for(const {i,k} of timeline){
    const l=rows[i].left;
    if(k===4715)l.buttons[0]=+(mode==='lit');
    if(k>=4760)l.rot=k===4760?angle(-.48,-.43):angle(-.98,-.74);
    eq(rows[i].right,base.rows[i].right);eq(rows[i].head,base.rows[i].head);
    eq([l.axes,l.pos,l.buttons.slice(1)],[base.rows[i].left.axes,base.rows[i].left.pos,base.rows[i].left.buttons.slice(1)]);
  }
  const omit=timeline.filter(q=>q.i>=5&&!liveAt.includes(q.i)&&q.k<4714).map(q=>q.i);
  const after=[],payload={...base.payload,marks,rows,after,hands:[],liveAt};
  let code=base.code;
  const swap=(a,b)=>{eq(code.split(a).length,2,a.slice(0,60));code=code.replace(a,()=>b);};
  swap(j(base.payload),j(payload));
  swap('idle=new Set('+j(base.omit)+')','idle=new Set('+j(omit)+')');
  swap('let omitted=false,bare=false;',`let omitted=false,bare=false;
      const show=window.__play.shapes,entry=()=>show.list().filter(z=>z.room==='corridor'&&z.shape==='trolley');
      const pieces=entry();
      check(pieces.length===1&&pieces[0].shown&&pieces[0].parts.length===1&&pieces[0].parts[0]===layers.hem,'not one trolley');
      s.trolley=pieces[0];`);
  swap("for(const mask of hands.includes(s.step)?[false,true,'hands',false]:compare?[false,true,false]:[false]){",
    `for(const mask of [false,'trolley',false]){
        check(show.show('corridor','trolley',!mask)&&entry()[0].shown===!mask,'showShape');`);
  swap("}finally{if(omitted)X.leaveOut(1,false);if(bare)X.handsOut(false);}",
    `}finally{check(show.show('corridor','trolley',true)&&JSON.stringify(entry())===JSON.stringify(pieces),'showShape restore');}`);
  new Function('return '+code);
  return {...base,mode,rows,timeline,omit,code,commands:hash(rows),after,payload};
}

export async function build(root,game){
  if(!root){assert(!game);return stock();}
  assert(game);const {compile}=await import('./trolley-sheet-build.mjs');
  return compile(root,game);
}

export async function record(out,p,b){
  const {mode,code,commands,query,seed,payload:{eye}}=p,{files,site,summary,iwer}=b;
  eq([sha(iwer),eye],[driver,640]);const {game}=summary;
  eq(summary.manifest===oldManifest,game==='9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1');
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPass[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrPass slot.');process.kill(+pid,0);
  space(16*1024*1024);mkdirSync(out);
  const save=(name,buf)=>{
    eq(basename(name),name);space(buf.length);writeFileSync(join(out,name),buf,{flag:'wx'});
  };
  const failed=[],blocked=[],scripts=[],rooms=[],srv=await serve(files,'/');
  console.log('Package',j(summary),'program',sha(code),'controls',commands);
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);if(r.url()===srv.url+room)rooms.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      await page.routeWebSocket('**/*',s=>{blocked.push('socket');return s.close();});
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,srv.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);const script=sha(await scripts[0].body());
    eq([script,info.commit,info.seed],[summary.js,game.slice(0,7),seed]);
    eq(rooms.length,1);const downloaded=sha(await rooms[0].body());
    eq(downloaded,files.get(room).hash);console.log('Corridor response',downloaded);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]),version=browser.version();
    await browser.close();browser=null;
    const v={summary,downloaded,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,commands,
      program:sha(code),errors,failed,blocked,requests:srv.requests,...data};
    const plain=packed(strip(v));save('observations.json.gz',plain);
    console.log('Recorded',mode,v.log.length,'packets',v.beats.length,'callbacks',sha(plain),v.stop,errors,failed,blocked);
    eq(network(v,b),{requests:123,distinct:122});
    eq([v.stop,errors,failed,blocked],[null,[],[],[]]);
    eq(v.interruption?.result?.caughtBy??null,p.late&&!p.held?'lamp':null);
    for(const s of v.shots)await store(s,save,eye);
    const bytes=packed(v);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',mode,sha(bytes),v.shots.length,'stereo samples');
  }finally{await browser?.close();await srv.close();}
}
export function load(dir,mode,summary){
  const p=schedule(mode);
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,p.query,driver,640,sha(p.code),p.commands,[],[],[],null]);
  eq(v.summary,summary);eq(v.script,summary.js);
  eq(v.requests.filter(q=>q.key===room).map(q=>q.hash),[v.downloaded]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,p,dir,visit:sha(bytes),observations:sha(plain)};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,mode,dir,root,game,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='plan'){
    assert(!mode);
    const [off,on,...rest]=visits.map(schedule);
    const i=on.timeline.find(q=>q.k===4715).i;
    const both=structuredClone(on.rows);eq(both[i].left.buttons[0],1);both[i].left.buttons[0]=0;eq(both,off.rows);
    for(const p of [off,on,...rest])console.log(p.mode,p.rows.length,p.commands,sha(p.code),p.omit.length,p.payload.marks.join(','));
  }else{
    eq(op,'record');assert(dir);
    const b=await build(root,game);
    await record(dir,schedule(mode),b);load(dir,mode,b.summary);
  }
}
