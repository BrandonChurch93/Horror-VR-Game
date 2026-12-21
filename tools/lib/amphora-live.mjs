// R509. Unmodified compiled game, open-loop movement from the first
// title. Read N22 and N23 separately on body displays and rules ticks.
// node tools/lib/amphora-live.mjs slow|soft|fast|fast204|fast205 NEW_DIRECTORY
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync,readFileSync as read,realpathSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha,hash} from './listener-walk.mjs';
import {query,eye} from './van-xr-route.mjs';
import {space,driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {packets} from './van-xr-read.mjs';
import {compile} from './stride-live.mjs';
import {target} from './tablet-guard-target.mjs';
import {scriptFor as original} from './sarcophagus-live.mjs';
import {count,base,route as direct} from './sarcophagus-route.mjs';
import {expanded} from './doorway-route.mjs';
import {pullPlan} from './amphora-inputs.mjs';
import {per} from './listener-walk.mjs';

const eq=assert.deepEqual;
export const modes=['slow','soft','fast','fast204','fast205'];
const tapes=[
  'a2d4e7208ec9ec9ad1e81a89bffbbb8d91c7208d6d0c06e5cedd5f0874ea340f',
  'f0d9c2db9f7aedee9a5ec4e8416bc893d6812c9b46b0277b5f143f1085472ea6',
  'ddc3c483f3a874e5b0701966689f56a9906501afd5acb2c793aada710d12f586',
  '16edab644856ddcd4ec163639c265686614dd180126510ea1161a31edcb12951',
  'fbc81a44009b8476dac96916bcc65e677d8235b695d387847e85c05e059c4473'
];
export function route(mode){
  assert(modes.includes(mode));
  const {rows,timeline,marks:originalMarks,...p}=pullPlan(mode.slice(0,4),+mode.slice(4)||201);
  const previous=direct('hush'),{north,request,startIn,hidden,end}=p;
  eq(rows.slice(0,count),previous.payload.rows.slice(0,count));
  eq([p.commands,hash(rows),expanded(rows).length],[tapes[modes.indexOf(mode)],p.commands,end]);
  eq([timeline.length,timeline[count-1].k],[rows.length,base]);
  const [inside,leave]=p.legs[3].inside,decision=Math.ceil(inside/per)*per;
  // No new input packet, not even a split hold. Include the update
  // that consumes the previous steps' bumps. At a half-speed crossing
  // the odd-numbered soft steps match the walking poses, within error.
  const at=j=>north+j*(mode==='soft'?2:1);
  const keep=new Set([...originalMarks,at(1),at(7),at(8),at(9),at(10),at(16),at(17),
    inside+1,decision,decision+1,leave,leave+1,request+1,startIn-1,startIn,hidden-1,hidden+1]);
  for(const t of timeline){
    if(t.k>hidden&&t.label==='listen')keep.add(t.k);
    t.sample=keep.has(t.k);
  }
  const marks=timeline.filter(t=>t.sample).map(t=>t.k);
  eq(marks,[...keep].sort((a,b)=>a-b));
  const payload={...previous.payload,rows,marks};
  return {...p,mode,query:previous.query,payload,timeline,inside,leave,decision,grasp:request-12};
}

export function scriptFor(payload){
  let js=original(payload);
  function once(a,b){eq(js.split(a).length,2,a);js=js.replace(a,()=>b);}
  once('caseWork:n.jobs.filter',`...(b.steps>${base}?{
        ceramics:s.body.makers.slice(21,23).map(m=>[m.i,m.code,m.broken,m.moved,n.nmDone[m.i]])
      }:{}),caseWork:n.jobs.filter`);
  once('const r=structuredClone({i,controls:',`const objects=a.player?G.things().makers:null;
    const r=structuredClone({i,controls:`);
  once('jar:a.player?G.things().makers[2]:null,',`jar:objects?.[2]??null,
      ...(b.steps>=${base}?{pottery:objects?.slice(21,23)??null}:{}),`);
  // R514. Keep the old observer byte-identical on all R509 / R511
  // visits. On the *new* route the Listener is still in the rule log,
  // but measure the Statue in both eyes, also during the actual lunge.
  if(payload.watch==='statue'){
    eq(payload.marks[0],17476);
    once("state.creatures[2].id==='listener'","state.creatures[0].id==='statue'");
    for(const k of ['mask','false'])once('X.leaveOut(2,'+k+')','X.leaveOut(0,'+k+')');
    for(const k of ['64,64','eye,eye'])once('X.headIn(2,'+k+')','X.headIn(0,'+k+')');
    once('r.actors?.[2]?.mode','r.actors?.[0]?.mode');
    // Beam eligibility is checked BEFORE the creature advances. spot
    // here is the new direction test AFTER the tick, not its decision.
    once('sounds,events,witness,',`sounds,events,witness,...(b.steps>=17475?{
      actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node,c.knowsHide,c.heardHide,c.heardAt,c.sees]),
      statue:{lit:n.C[0].lit,spot:n.beamOn(n.C[0]),flash:n.P.flash,exposed:n.playerLit(),
        pos:n.posOf(n.C[0]),last:n.C[0].last,node:n.P.node,own:n.P.own},
      pipe:n.jobs.filter(j=>j.code==='J4').map(j=>[j.prog,j.fixedAt])
    }:{}),`);
    assert(!/X\.(headIn|leaveOut)\(2,/.test(js));
  }else eq(payload.watch,undefined);
  assert(!/\.stand\(|\.put\(|\.place\(|\.startNight\(/.test(js));
  return js;
}
async function watch(page,code){
  let reject;
  const fault=new Promise((_,r)=>{reject=r;});
  const crash=()=>reject(new Error('XR page crashed'));
  page.once('pageerror',reject);page.once('crash',crash);
  try{return await Promise.race([page.evaluate(code),fault]);}
  finally{page.off('pageerror',reject);page.off('crash',crash);}
}

export async function capture(mode,route,out){
  const tracking=route.payload.watch==='statue';
  assert((tracking?['dark','ward','withdraw']:modes).includes(mode));
  eq(mode,route.mode);
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const tag='xr'+mode[0].toUpperCase()+mode.slice(1);
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+tag+' ').exec(owner)?.[1];
  assert(pid,'Use a single '+tag+' slot');process.kill(+pid,0);space(16*1024*1024);
  const {commands,payload}=route;
  eq(hash(payload.rows),commands);
  eq([route.query,payload.eye],[query,eye]);
  const {game,tree}=target;
  const {site,files,summary}=await compile(game,tree);
  eq(summary,target);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  const code=scriptFor(payload);
  console.log(tracking?'R514':'R509',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  const save=(path,bytes)=>{space(bytes.length);writeFileSync(join(out,path),bytes,{flag:'wx'});};
  const pack=data=>gzipSync(JSON.stringify(data)+'\n',{level:9});
  const failed=[],blocked=[],scripts=[],server=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),server.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,server.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const script=sha(await scripts[0].body()),version=browser.version(),card=info.gl.card;
    eq([script,info.commit],[summary.js,game.slice(0,7)]);assert(card.includes('SwiftShader'));
    eq(version,'159.0.8154.6');
    const data=await watch(page,code);
    await browser.close();browser=null;
    const rec={summary,script,version,card,iwer:driver,query,eye,mode,commands,program:sha(code),
      errors,failed,blocked,requests:server.requests,...data};
    const plain=pack({...rec,shots:data.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...r})=>r)}))});
    save('observations.json.gz',plain);
    console.log('Observations',sha(plain),JSON.stringify(data.interruption),data.stop);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=pack(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'samples',data.beats.length,'rules',
      data.shots.length,'stereo checkpoints',failed,blocked,errors);
    console.log('Nonidentical displays',JSON.stringify(data.displays.flatMap((d,i)=>
      d.aligned&&d.samePNG!==false?[]:[i])));
    eq([data.stop,errors,failed,blocked],[null,[],[],[]]);
    assert(data.shots.every(s=>s.index>=count-1&&data.displays[s.index].aligned));
    console.log('Checked',JSON.stringify(packets(rec,route)));
  }finally{await browser?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);
  eq(extra,[]);
  if(!mode){
    for(const key of modes){
      const p=route(key),code=scriptFor(p.payload);
      new Function('return '+code);
      console.log('Ready',key,p.commands,sha(code),p.payload.rows.length,p.payload.marks.length);
    }
  }else await capture(mode,route(mode),out);
}
