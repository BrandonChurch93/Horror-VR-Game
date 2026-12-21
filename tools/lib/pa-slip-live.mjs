// R535. Recreate the original J9 approach from the game data, replay the
// commands (not positions) and switch to controllers 20 steps before red.
// From a clean, pinned game: node PATH/pa-slip-live.mjs GAME TREE MODE HAND OUT
// MODE: plan (no browser), old (weak grip), fixed (retake, door and plug).
// OUT: a new child of out/work. HAND is the glove, not the flashlight.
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
import {grips} from './plug-path.mjs';
import {observeHold} from './inset-dip.mjs';
import {gl} from './xr-edge-pair.mjs';
import {driver} from './van-xr-live.mjs';

const eq=assert.deepEqual;
const [game,tree,mode,hand,out,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['old','fixed','plan'].includes(mode));
assert(['left','right'].includes(hand));eq(dirname(resolve(out)),resolve('out/work'));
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
console.log('PA plan',JSON.stringify({summary,hand,sequence,steps:shots.red-20,seed,metres:row.stats.metres}));
if(mode==='plan')process.exit(0);

// Keep both closed sweeps at the same height profile. The second one is
// level with the handle but still closed. No new grip edge until retake.
function path(){
  const a=[];
  const move=(tag,mm,rise=0,steps=period,down=true,part='leaf')=>a.push({tag,mm,rise:rise*sign,steps,down,part});
  move('centre',0,0,1);
  move('near',0,119,3);
  move('beyond',0,121,3);
  move('edge',0,199,8);
  for(let i=1;i<=4;i++)move('miss'+i,i/4,199);
  if(mode==='fixed'){
    move('return',0);
    for(let i=1;i<=4;i++)move('closed'+i,i/4);
    move('release',0,0,period,false);
    move('retake',0,0,1);
    move('wait',0,0,hz);
    move('swing1',.25);
    move('swing2',.5);
    move('letgo',.5,0,period,false);
    move('resume',.5,0,1);
    move('still',.5,0,hz);
    move('swing3',.75);
    move('swing4',1);
    move('drop',1,0,4,false);
    move('open',0,0,6,false,'slide');
    move('socket',0,0,1,true,'slide');
    for(let i=1;i<=4;i++)move('pull'+i,30*i,0,period,true,'slide');
    move('green',120,0,2*period,false,'slide');
  }
  return a;
}
const actions=path(),samples=[],frames=[],errors=[];
const save=(name,b)=>writeFileSync(join(out,name),b,{flag:'wx',flush:true});
const srv=await serve(files,'/');
const rec={summary,hand,light,mode,driver,query,size,row,sequence,actions,samples,frames,errors,requests:srv.requests};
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
  rec.parts=await p.evaluate(grips,{hand,period});
  mkdirSync(out);
  const tags=['edge','miss2','miss4','retake','swing2','open','pull2','green'];
  for(const a of actions){
    const q=await p.evaluate(a=>window.__court.act(a),a);
    const h=await p.evaluate(()=>window.__court.counters.at(-1));
    eq([q.hand,q.light,q.real,q.drawn,q.grab,q.k===h.k],[hand,light,false,true,a.down,true]);
    eq(q.held[0],h.held);
    samples.push({tag:a.tag,q,h});
    console.log(hand,a.tag,q.k,q.t,q.held,q.worked,q.turn,q.travel,h.takes,h.lets);
    if(!tags.includes(a.tag))continue;
    const {url,...f}=await p.evaluate(eyes);
    const {state:v}=f;
    eq([v.room,v.torch,v.tablet,v.job.code,v.views.length,v.k,v.xr.grip,v.xr.worked],
      ['sculpture',true,false,'J9',2,q.k,q.grip,q.worked]);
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
  if(mode==='old'){
    assert(by.edge.held[0]);assert(by.miss4.worked>0,'no detached work');
  }else{
    for(const {tag,q,h} of samples.slice(2,actions.findIndex(a=>a.tag==='release'))){
      eq([q.grab,q.held[0],q.worked,q.turn,q.travel[0],h.takes,h.lets],[true,false,0,0,0,1,1],tag);
    }
    eq([by.retake.held[0],by.wait.worked,by.still.worked,by.open.turn,by.green.worked],[true,0,.5,1,2]);
    const group=name=>[1,2,3,4].map(i=>by[name+i].worked);
    eq(group('swing'),[.25,.5,.75,1]);eq(group('pull'),[1.25,1.5,1.75,2]);
    const v=frames.at(-1).state;assert(v.job.fixedAt>0&&!v.fx.pa);
  }
  rec.passed=true;console.log('PASS',hand,mode,srv.requests.length,'responses',frames.length,'stereo pairs');
  await ctx.close();
}finally{
  await browser?.close();await srv.close();
  if(existsSync(out)){
    const b=gzipSync(JSON.stringify(rec)+'\n');save('record.json.gz',b);console.log('Record',sha(b),errors);
  }
}
