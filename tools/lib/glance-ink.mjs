// R614 baseline. Check where lettering falls, not just the edge of the
// transparent rectangle. Keep the actual, unmodified player exposures too.
// node tools/lib/glance-ink.mjs plan | record|check SHORT_DIR R613_SPRINT_BACK
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync,readdirSync} from 'node:fs';
import {dirname,resolve,join,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {Vector3} from 'three';
import {driver,space} from './van-xr-live.mjs';
import {store,unpack} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {packed} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {eye} from './court-crate.mjs';
import {observer,repeated} from './trolley-armour-live.mjs';
import {plans,build,inspect} from './glance-live.mjs';
import {camera} from './amphora-sight.mjs';

const eq=assert.deepStrictEqual,j=JSON.stringify;
const outside=[4568,4569,4791,4792,4793,4794];
const marks=[4544,4568,4569,4587,4786,4791,4792,4793,4794,4798,4801];
// The same small canvas that Three uses as the material map. Read only
// after the XR update and the original draw, before any test redraw.
function locate(){
  const scenes=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',({detail:o})=>{if(o.isScene)scenes.add(o);});
  window.__readPrompt=()=>{
    const list=[];
    for(const s of scenes)if(s.getObjectByName('night creatures'))
      s.traverse(o=>{if(o.isMesh&&o.name==='xr words prompt'&&o.visible)list.push(o);});
    if(list.length!==1)throw Error('visible prompt count '+list.length);
    const [o]=list,c=o.material.map.image;
    if(!(c instanceof HTMLCanvasElement))throw Error('not the prompt canvas');
    return {url:c.toDataURL('image/png'),at:o.position.toArray(),yaw:o.rotation.y,
      width:c.width,height:c.height,scale:o.scale.toArray()};
  };
}
export async function prefix(){
  const full=(await plans()).run.turned;
  const rows=full.rows.slice(0,121),commands=hash(rows);
  eq(commands,'e16c3f04b0c672c98bd8c592565f64d5115c41e34ed00e91f25afa05ec5462e9');
  const tim=full.timeline.slice(0,rows.length),liveAt=tim.filter(q=>marks.includes(q.k)).map(q=>q.i);
  eq(tim.at(-1).k,4802);eq(liveAt.map(i=>tim[i].k),marks);
  const idle=repeated(full),omit=idle.filter(i=>i<rows.length&&!liveAt.includes(i));
  eq(omit.length+liveAt.length+3,rows.length);
  // Build R613 first. Its older observer constructors deliberately
  // reject photos in the repeated prefix. The shorter observer makes
  // those draws explicit without relaxing any of their assertions.
  let code=observer(full);
  const replace=(a,b)=>{eq(code.split(a).length,2);code=code.replace(a,()=>b);};
  replace(j(full.payload),j({...full.payload,rows,marks,liveAt,after:[]}));
  replace('idle=new Set('+j(idle)+')','idle=new Set('+j(omit)+')');
  replace('log.push(r);','if(live&&r.board&&r.board.wall===null)r.ink=window.__readPrompt();log.push(r);');
  new Function('return '+code);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|hideEye|handsOut|lightOut)\(/.test(code));
  return {full,code,commands,rows,liveAt,omit};
}
export async function record(dir,plan,b){
  const {code,commands,full:{query,seed}}=plan,{files,summary,site,iwer}=b;
  const root=resolve('out/work');
  eq(dirname(resolve(dir)),root);eq(realpathSync(dirname(dir)),root);
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPass[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrPass slot.');process.kill(+pid,0);
  space(24*1024*1024);mkdirSync(dir);
  const save=(name,buf)=>{
    eq(basename(name),name);space(buf.length);writeFileSync(join(dir,name),buf,{flag:'wx'});
  };
  const errors=[],failed=[],blocked=[],scripts=[],srv=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
      await page.addInitScript(locate);
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      await page.routeWebSocket('**/*',s=>{blocked.push('socket');return s.close();});
      return page;
    }};
    const session=await openGame(ctx,srv.url,query,{width:2*eye,height:eye});
    const {page,info}=session;
    eq(scripts.length,1);const script=sha(await scripts[0].body());
    eq([script,info.commit,info.seed],[summary.js,summary.game.slice(0,7),seed]);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]),version=browser.version();
    await browser.close();browser=null;errors.push(...session.errors);
    const v={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,commands,
      program:sha(code),locator:sha(locate.toString()),errors,failed,blocked,requests:srv.requests,...data};
    console.log('Prefix',data.log.length,'packets',data.beats.length,'rules',data.stop,errors,failed,blocked);
    eq(network(v,b),{requests:123,distinct:122});eq(v.interruption,null);
    for(const r of v.log)if(r.ink){
      const s=r.ink.url;assert(s.startsWith('data:image/png;base64,'));
      const png=Buffer.from(s.split(',')[1],'base64');
      delete r.ink.url;r.ink.digest=sha(png);
      save('texture-'+r.game.steps+'.png',png);
    }
    for(const s of v.shots)await store(s,save,eye);
    const bytes=packed(v);save('visit.json.gz',bytes);site.clean();
    console.log('Saved prefix',sha(bytes),v.shots.length,'stereo samples');
  }finally{await browser?.close();await srv.close();}
}
// Count texel CENTRES on the original source canvas, not screen pixels.
// The light fill is distinct from the black letter outline. For a solid
// result require a margin beyond the rounding error of the eye bounds.
export function measure(r,e,rgba){
  const c=camera(r,e),b=r.board,u=r.ink,P=new Vector3(),cs=Math.cos(b.yaw),sn=Math.sin(b.yaw);
  const at=(x,y)=>{
    const d=(x-.5)*b.wide;
    P.set(b.x+cs*d,b.y+(.5-y)*b.high,b.z-sn*d).project(c);
    assert(P.z>=-1&&P.z<=1);
    return [(1+P.x)/2,(1-P.y)/2];
  };
  const corners=[at(0,0),at(0,1),at(1,0),at(1,1)];
  const bounds=i=>[Math.min(...corners.map(a=>a[i])),Math.max(...corners.map(a=>a[i]))];
  const expected=r.inside[e],edge=[...bounds(0),...bounds(1)];
  const error=Math.max(...[...expected.across,...expected.down].map((x,i)=>Math.abs(x-edge[i])));
  assert(error<.001,'projection mismatch '+error);
  let visible=0,light=0,cut=0,outline=0,margin=Infinity,inkMargin=Infinity;
  for(let y=0,i=0;y<u.height;y++)for(let x=0;x<u.width;x++,i+=4){
    if(!rgba[i+3])continue;
    const [a,d]=at((x+.5)/u.width,(y+.5)/u.height),m=Math.min(a,d,1-a,1-d);
    inkMargin=Math.min(inkMargin,m);visible++;if(m<0)outline++;
    if(rgba[i+3]>=128&&Math.min(rgba[i],rgba[i+1],rgba[i+2])>=128){
      margin=Math.min(margin,m);light++;if(m<0)cut++;
    }
  }
  assert(visible>light&&light>0);
  return {light,cut,ink:visible,inkOutside:outline,margin,inkMargin,error};
}
export async function verify(dir,plan,b,reference){
  const used=new Set(),get=name=>{
    eq(basename(name),name);assert(!used.has(name));used.add(name);
    const path=join(dir,name);eq(realpathSync(path),resolve(path));return read(path);
  };
  const bytes=get('visit.json.gz'),v=JSON.parse(gunzipSync(bytes));
  assert(bytes.equals(packed(v)));eq(network(v,b),{requests:123,distinct:122});
  eq([v.query,v.iwer,v.version,v.eye,v.program,v.locator,v.commands,v.interruption],
     [plan.full.query,driver,'159.0.8154.6',eye,sha(plan.code),sha(locate.toString()),plan.commands,null]);
  assert(v.card.includes('SwiftShader'));
  eq(v.log.map(r=>r.controls),plan.rows);
  eq(v.log.filter(r=>r.draws.omit).map(r=>r.i),plan.omit);
  eq(v.log.filter(r=>r.inside?.some(e=>!e.whole)).map(r=>r.game.steps),outside);
  const ref=reference.v;
  eq(v.beats.length,321);eq(v.beats,ref.beats.slice(0,v.beats.length));
  // The title may wait a different number of frames for an XR session.
  // As in trolley-armour-proof, use the night start, then check *each*
  // controller interval against both clocks, not just the last sample.
  const origin=v.log[2].clock,original=ref.log[2].clock;
  for(const time of [origin,original])assert(Number.isSafeInteger(time)&&time>=60);
  let elapsed=-60,draws=0;
  for(const [i,r] of v.log.entries()){
    elapsed+=plan.rows[i].n;
    const t=ref.log[i],k=Math.max(0,elapsed);
    eq([r.i,r.clock-origin,t.clock-original,r.asked,r.nightSteps,r.game.steps,r.count],
      [i,elapsed,elapsed,k,k,k,v.log[0].count+i+draws],'night clock '+i);
    if(plan.liveAt.includes(i))draws+=3;
    const fields=['phase','head','prompt','lines','board','inside','game','torch','hand','rig','wish','views','tier','light','intent','veil'];
    const nightOnly=['t','rule','player','actors'];
    if(i>=2)fields.push(...nightOnly,'gloves','drawn','fit');
    else{
      eq(r.phase,'title');
      for(const key of nightOnly)eq([Object.hasOwn(r,key),Object.hasOwn(t,key)],[false,false]);
    }
    for(const key of fields){
      assert(Object.hasOwn(r,key)&&Object.hasOwn(t,key),key);
      eq(r[key],t[key],i+' '+key);
    }
  }
  eq([draws,elapsed],[33,4802]);
  eq(v.shots.map(s=>s.step),marks);
  const result=[];
  for(const s of v.shots){
    const r=v.log[s.index];
    eq([s.display.identical,s.display.frame,r.draws.omit,s.clock,s.label,r.game.steps],
       [true,r.count,false,r.clock,'step-'+s.step,s.step]);
    eq(s.frames.map(f=>f.mask),[false,true,false]);
    const [normal,,back]=await unpack(s,get,eye);assert(normal.equals(back));
    eq([0,1].map(e=>gl(normal,eye,e)),s.display.gl);
    for(const f of s.frames)eq([f.words,f.head],[r.lines,r.head]);
    const row={step:s.step,rgb:sha(normal),prompt:r.prompt,words:r.lines};
    if(r.board?.wall===null){
      const {board:t,ink:u}=r;
      eq([u.at,u.yaw,u.width,u.height,u.scale],[[t.x,t.y,t.z],t.yaw,1024,256,[1,1,1]]);
      const png=get('texture-'+s.step+'.png');eq(sha(png),u.digest);
      const {data,info}=await sharp(png,{failOn:'warning'}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels],[u.width,u.height,4]);
      row.texture=u.digest;row.eyes=[0,1].map(e=>measure(r,e,data));
    }
    result.push(row);console.log('Ink sample',j(row));
  }
  eq([...used].sort(),readdirSync(dir).sort());
  const cuts=result.filter(x=>x.eyes?.some(q=>q.margin<-.001)).map(x=>x.step);
  eq(cuts,[4568,4569]);
  for(const k of outside){
    const row=result.find(x=>x.step===k);
    assert(row.eyes.every(q=>cuts.includes(k)?q.cut>0&&q.margin<-.001:q.cut===0&&q.margin>.001));
  }
  const proof={visit:sha(bytes),reference:reference.visit,commands:v.commands,program:v.program,
    result:hash(result),cuts,body:v.log.at(-1).game.steps,rules:v.beats.length,origin,original};
  console.log('Ink check',j(proof));return proof;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,base,...extra]=process.argv.slice(2);eq(extra,[]);
  const plan=await prefix();
  console.log('Ink plan',plan.commands,sha(plan.code),plan.rows.length,plan.liveAt);
  if(op==='plan')assert(!dir&&!base);
  else{
    assert(['record','check'].includes(op)&&dir&&base);
    const b=await build(),ref=inspect(base,plan.full,b);
    if(op==='record')await record(dir,plan,b);
    await verify(dir,plan,b,ref);
  }
}
