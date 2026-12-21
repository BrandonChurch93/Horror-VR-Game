// R536–537. Title to court on the ordinary seed-54 movement stream.
// Run from the game checkout: node PATH/plug-slip-live.mjs GAME TREE MODE HAND TEST FOLDER
// MODE: plan, old (after R535), fixed. TEST: below, side, axial. See the
// play report for the pinned games. No outside requests or saved state.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {compile} from './stride-live.mjs';
import {serve,admit} from './static-night-package.mjs';
import {launch} from './harness.mjs';
import {world} from './tablet-watch-plan.mjs';
import {survey} from './patrol-map.mjs';
import {sha,digest} from './locker-night.mjs';
import {reading,run,visits} from './fault-route.mjs';
import {title} from './statue-light-frame.mjs';
import {watch,eyes,enterEyes} from './mist-page.mjs';
import {paPage} from './pa-page.mjs';
import {installHand} from '../xrfixdo.mjs';
import {frame,reach,observePlug,trace,checkRuleLedger} from './plug-slip-path.mjs';
import {observeHold} from './inset-dip.mjs';
import {gl} from './xr-edge-pair.mjs';
import {driver} from './van-xr-live.mjs';

const eq=assert.deepEqual;
const [game,tree,mode,hand,which,out,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['old','fixed','plan'].includes(mode));
assert(['left','right'].includes(hand));
assert(['below','side','axial'].includes(which));assert(!existsSync(out));eq(dirname(resolve(out)),resolve('out/work'));
assert(existsSync('out/work/slot.lock/who.txt'));
const {summary,files,site}=await compile(game,tree);
const fixture={root:process.cwd(),load:p=>import(pathToFileURL(resolve(p)).href),
  read:p=>p.startsWith('dist/')?files.get(p.slice(5)).b:read(p)};
const data=await world(fixture),g=survey(fixture,data);
const {BODY_HZ:hz,BODY_PER_RULE:period}=await fixture.load('src/core/time.js');
const {XR:xr}=await fixture.load('src/xr/numbers.js');
eq([hz,period,xr.fix.grip,xr.fix.hold],[60,15,.12,.2]);
// QA 6's orthogonal path, also for the second leg starting in Storage.
// Pin the entire movement stream below before feeding it to a page.
function route(a,b){
  const parent=new Int32Array(g.adj.length).fill(-1),queue=[a];parent[a]=a;
  for(let i=0;i<queue.length&&parent[b]===-1;i++){
    const k=queue[i];
    for(let j=0;j<g.along.length;j++)if(g.adj[k]&(1<<j)){
      const q=k+g.along[j];if(parent[q]<0){parent[q]=k;queue.push(q);}
    }
  }
  const cells=[b];assert(parent[b]>=0);
  while(cells.at(-1)!==a)cells.push(parent[cells.at(-1)]);
  cells.reverse();
  return cells.filter((k,i)=>i&&(i+1===cells.length||k-cells[i-1]!==cells[i+1]-k));
}
const {row,commands}=run({data,g,hz,period,route,xr},visits.find(v=>v.code==='J9'));
const sequence=digest(commands);
eq(sequence,'ae4510163f521d53a74b8a7419191b292e1405c09b7d39b88960de9e44bb6506');
const {shots,seed}=row;
eq([seed,shots.red,shots.ready],[54,2684,2714]);
const sign=hand==='left'?-1:1,light=hand==='left'?'right':'left';
const query={mode:'live',tier:'quest',seed,sound:0,...(hand==='right'?{xrlight:'left'}:{})};
const size={width:1280,height:640},iwer=read('node_modules/iwer/build/iwer.min.js');
eq(sha(iwer),driver);
if(mode==='old'){
  eq(game,'1627d50ad687c403fc32c94c283d03b860a97338');
  eq(summary.manifest,'97d4e1d43e1e1906eb9713e55f3c58f5ba56a254694f37595a30fa8b2a0ea45d');
}
const actions=trace(hand,which,mode==='old',period);
console.log('PA plan',JSON.stringify({summary,hand,which,actions:actions.length,sequence,steps:shots.red-20,seed,metres:row.stats.metres}));
if(mode==='plan')process.exit(0);

const samples=[],frames=[],errors=[];
const save=(name,b)=>writeFileSync(join(out,name),b,{flag:'wx',flush:true});
const srv=await serve(files,'/');
const rec={summary,hand,light,mode,which,driver,query,size,row,sequence,actions,samples,frames,errors,requests:srv.requests};
let browser;
try{
  browser=await launch();rec.browser=browser.version();
  const ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
  await ctx.route('**/*',r=>{
    const q=r.request(),fail=admit(q.url(),srv.origin,'/',q.method());
    if(!fail)return r.continue();
    errors.push(fail);return r.abort();
  });
  await ctx.routeWebSocket('**/*',s=>{errors.push('unexpected socket');return s.close();});
  const p=await ctx.newPage();
  await p.addInitScript(watch);
  await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
  p.on('pageerror',e=>{errors.push(String(e));console.log(String(e));});
  p.on('console',e=>{if(e.type()==='error'){errors.push(e.text());console.log(e.text());}});
  p.on('requestfailed',r=>errors.push([new URL(r.url()).pathname,r.failure()?.errorText]));
  const js=p.waitForResponse(srv.url+summary.asset,{timeout:90000});
  eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{timeout:90000})).status(),200);
  eq(sha(await(await js).body()),summary.js);
  await p.waitForFunction(()=>!!window.__game,null,{timeout:90000});await p.evaluate(()=>window.__game.ready);
  const info=await p.evaluate(()=>window.__game.info());rec.card=info.gl.card;
  eq([info.commit,info.tier,info.mode,info.seed],[game.slice(0,7),'quest','live',seed]);
  rec.title=await p.evaluate(title);eq(rec.title,[true,'statue',true,0]);
  await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__game.night()?.phase==='night');
  await p.evaluate('window.__reading=('+reading+');void 0');
  await p.evaluate(paPage,{commands:commands.slice(0,shots.ready),hz,size,seed,stereo:true,hand,wall:true});
  const s=shots.red-20;
  await p.evaluate(k=>window.__court.stop(k),s);
  const b=await p.evaluate(()=>window.__court.state());eq(b.k,s);
  const head=data.rules.hand.eye;
  rec.entry=await p.evaluate(enterEyes,{height:head,pitch:b.pose[3],steps:20,dark:false});
  eq([rec.entry.from,rec.entry.to],[s,shots.red]);
  await installHand(p,head,hand==='right');
  await p.evaluate(n=>window.__court.advanceXR(n),2*period);
  eq(await p.evaluate(()=>window.__game.clock().steps),shots.ready);
  await p.evaluate(observeHold);
  await p.evaluate(observePlug);
  rec.parts=await p.evaluate(reach,{hand,period});
  const {target,project}=frame(rec.parts[1]);
  for(const a of actions)if(a.part==='slide')a.target=target(a);
  mkdirSync(out);
  const tags=['swing2','open','socket','p-paid2','p-slip','p-detached4','p-closed4','p-wait',
    'p-proper2','p-proper4','p-axis3','p-beyondEnd','p-clear'];
  for(const a of actions){
    const q=await p.evaluate(a=>window.__court.act(a),a);
    const [h,t]=await p.evaluate(()=>[window.__court.counters.at(-1),window.__court.plug.at(-1)]);
    eq([q.hand,q.light,q.real,q.drawn,q.grab,q.k===h.k],[hand,light,false,true,a.down,true]);
    eq(q.held[0],h.held);
    eq([q.k,q.held[1]],[t.k,t.held]);
    const pose=a.part==='slide'?project(q.grip):null;
    if(pose){
      const where=[pose.along-a.mm,pose.above-a.rise,pose.side-(a.lateral??0)];
      assert(Math.hypot(...where)<.5,'controller did not reach the requested point: '+a.tag);
    }
    samples.push({tag:a.tag,q,h,t,pose});
    if(pose||a.tag==='swing2'||a.tag==='miss4')console.log(hand,a.tag,q.k,q.t,q.held,q.worked,q.travel,t.takes,t.lets,t.message);
    if(!tags.includes(a.tag))continue;
    const {url,...f}=await p.evaluate(eyes);
    const {state:v}=f;
    eq([v.room,v.torch,v.tablet,v.job.code,v.views.length,v.k,v.xr.grip,v.xr.worked],
      ['sculpture',true,false,'J9',2,q.k,q.grip,q.worked]);
    eq(v.message,t.message);
    const png=Buffer.from(url.split(',')[1],'base64'),rgb=await sharp(png).removeAlpha().raw().toBuffer();
    eq(rgb.length,1280*640*3);eq(f.gl,[gl(rgb,640,0),gl(rgb,640,1)]);
    assert(f.gl.every(e=>e.lit>.01)&&f.gl[0].hash!==f.gl[1].hash);
    const jpg=await sharp(png).jpeg({quality:96,chromaSubsampling:'4:4:4'}).toBuffer();
    save(a.tag+'.jpg',jpg);
    frames.push({tag:a.tag,...f,raw:sha(png),rgb:sha(rgb),jpg:sha(jpg)});
  }
  rec.history=await p.evaluate(()=>window.__court.history);
  eq(rec.history.moves,s);eq(errors,[]);site.clean();
  for(const x of srv.requests)eq([x.method,x.status,x.hash],['GET',200,files.get(x.key).hash]);
  const by=Object.fromEntries(samples.map(({tag,q})=>[tag,q]));
  eq([by.centre.held[0],by.near.held[0],by.near.worked],[true,true,0]);
  for(const t of ['near','beyond','edge','miss1','miss2','miss3','miss4']){
    const off=sign*(by[t].grip[1]-by.centre.at[0][1])*1000;
    assert(Math.abs(off-(t==='near'?119:t==='beyond'?121:199))<.5);
  }
  // Retain each visit even if a later expectation fails. The full offline
  // comparison checks the exact timeline, messages, both controls and poses.
  const key=name=>by['p-'+name];
  eq([by.beyond.held[0],by.miss4.worked,by.closed4.worked,by.wait.worked,by.still.worked],
    [false,0,0,0,.5]);
  eq([by.socket.k,by.socket.worked,by.socket.held],[3104,1,[false,true]]);
  eq([by.swing1.worked,by.swing2.worked,by.swing3.worked,by.swing4.worked],[.25,.5,.75,1]);
  if(which==='axial'){
    eq([key('axis3').worked,key('beyondEnd').worked],[1.75,2]);
  }else{
    const credit=which==='side'?1.5:1;
    eq([key('inside').held[1],key('inside').worked],[true,credit]);
    const detached=key('detached4');
    if(mode==='old'){
      eq([key('outside').held[1],key('slip').held[1],detached.worked],[true,true,2]);
    }else{
      const p1=actions.findIndex(a=>a.tag==='p-outside');
      const p2=actions.findIndex(a=>a.tag==='p-fresh');
      for(const {q,t,tag} of samples.slice(p1,p2)){
        eq([q.worked,t.held,t.takes,t.lets],[credit,false,1,1],tag);
      }
      eq([key('fresh').held[1],key('wait').worked],[true,credit]);
    }
  }
  eq([key('clear').worked,key('clear').held],[2,[false,false]]);
  const v=frames.at(-1).state;assert(v.job.fixedAt>0&&!v.fx.pa);
  eq(frames.length,actions.filter(a=>tags.includes(a.tag)).length);
  console.log('Finish rule',checkRuleLedger(rec));
  rec.passed=true;console.log('PASS',hand,mode,srv.requests.length,'responses',frames.length,'stereo pairs');
  await ctx.close();
}finally{
  await browser?.close();await srv.close();
  if(existsSync(out)){
    const b=gzipSync(JSON.stringify(rec)+'\n');save('record.json.gz',b);console.log('Record',sha(b),errors);
  }
}
