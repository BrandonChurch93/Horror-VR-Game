// node tools/lib/statue-reach-live.mjs GAME OUT flat|desktop|stereo
// R461. Use the actual QA 12 walk, not the later night-report timing.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {visit} from './report-page.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {watch} from './mist-page.mjs';
import {mount} from './catch-stage.mjs';
import {watchHands,enter} from './statue-reach-page.mjs';
import {XR} from '../../src/xr/numbers.js';
import {home} from './xr-door-route.mjs';
import {gl} from './xr-edge-pair.mjs';
import {route,seed,wide} from './report-route.mjs';
import {cast,foot,listen,reference,hz,per,keySteps,sha,rules,plain} from './catch-routes.mjs';

const [dir,out,key,...rest]=process.argv.slice(2),eq=assert.deepEqual;
assert(!rest.length&&['flat','desktop','stereo'].includes(key));
for(const p of [out,dir])eq(dirname(resolve(p)),resolve('out/work'));
const xr=key==='stereo',size=xr?{width:1280,height:640}:wide;
const query={mode:'live',tier:key==='desktop'?'desktop':'quest',seed,sound:0,...(xr?{xrlight:'right'}:{})};
const {meta,seq,trace}=reference(seed),{body:stop,plan:{off,arrive}}=meta;
const {moves}=route('edge'),p={seed,moves,off,arrive,stop};
eq([seed,meta.who,meta.room,arrive,stop,meta.caught],[5,'statue','sculpture',378,3376,56.25]);
const cut=keySteps.cut+Number(xr),shots=[-per,0,16,24,33,42,53,83,cut];
const offsets=[-per,-1,...Array.from({length:cut+1},(_,i)=>i),keySteps.return-1,keySteps.return];
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const init=xr?{content:'('+watch.toString()+')();\n'+iwer.toString()+
  '\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'}:observePage;
async function run(page,store){
  eq(await page.evaluate(title),[true,'statue',true,0]);
  if(!xr){
    await page.evaluate('window.__foot=('+foot+');window.__listen=('+listen+');void 0');
    await page.evaluate(mount,{hz,cast,...size});
  }
  const parts=await page.evaluate(watchHands,xr);
  const entry=xr?await page.evaluate(enter,{p,home,tall:rules.hand.eye,hz,wait:XR.words.startAfter*hz})
    :await page.evaluate(a=>window.__court.prepare(a),{seed,who:meta.who,seq});
  if(!xr)await page.keyboard.press('Enter');
  console.log('Report entry',key,entry);
  const frames=[];
  for(const offset of offsets){
    const full=shots.includes(offset);
    const {url,...f}=await page.evaluate(a=>a.xr?window.__court.reach(a):window.__court.single(a),{xr,offset,full});
    if(offset>=0&&offset<cut){
      eq([f.phase,f.black,f.caught?.who,f.body,f.t],['caught',0,'statue',stop,meta.caught]);
      eq(f.pose.lenses.length,xr?2:1);
    }
    if(full){
      const prefix='data:image/png;base64,';
      if(xr)assert(url.startsWith(prefix));
      const png=xr?Buffer.from(url.slice(prefix.length),'base64'):await page.screenshot({type:'png',timeout:60000});
      eq(await page.evaluate(()=>window.__game.clock().steps),f.steps);
      const rgb=await store('step'+offset,png);
      if(xr)eq([0,1].map(i=>gl(rgb,size.height,i)),f.gl);
      if(offset===cut)assert(rgb.every(v=>v===0));
      else assert(rgb.some(v=>v!==0));
      console.log('Report frame',offset,f.phase,f.t,f.black,f.pose?.spill,f.pose?.lenses.map(c=>[c.viewport,c.draws]));
    }
    frames.push(f);
  }
  const end=await page.evaluate(xr=>xr?{...window.__court.log,result:window.__game.nights().at(-1)}:window.__court.end(),xr);
  if(!xr)eq(plain(end.trace),trace);
  eq([frames.at(-1).phase,end.result.reason,end.result.caughtBy],['title','caught','statue']);
  return {p,parts,entry,device:xr?sha(iwer):null,frames,end};
}
await visit({dir,out,key,query,size,init,run});
process.exit(0);
