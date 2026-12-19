// node tools/lib/lamp-clear-live.mjs GAME OUT desktop|stereo|flat [--approach]
// R475. The same production loaders, headset, renderer observers and seeds
// as the unchanged standing walk. No stand, forced catch or pose injection.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {visit} from './report-page.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {watch} from './mist-page.mjs';
import {mount} from './catch-stage.mjs';
import {watchMouth,enter} from './lamp-jaw-page.mjs';
import {XR} from '../../src/xr/numbers.js';
import {home} from './xr-door-route.mjs';
import {gl} from './xr-edge-pair.mjs';
import {wide} from './report-route.mjs';
import {seed,p,meta,modes} from './lamp-jaw-route.mjs';
import {cast,foot,listen,hz,sha,rules} from './catch-routes.mjs';
import {digest} from './locker-night.mjs';
import {input,run,release,lower,schedule,drive} from './lamp-clear-plan.mjs';

const [dir,out,key,...extra]=process.argv.slice(2),eq=assert.deepEqual;
const dense=extra.length===1&&extra[0]==='--approach';
assert((!extra.length||dense)&&modes.includes(key));
for(const path of [out,dir])eq(dirname(resolve(path)),resolve('out/work'));
const xr=key==='stereo',size=xr?{width:1280,height:640}:wide;
const query={mode:'live',tier:key==='desktop'?'desktop':'quest',seed,sound:0,...(xr?{xrlight:'right'}:{})};
const {cut,shots,offsets}=schedule(xr,dense),wait=XR.words.startAfter*hz;
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const init=xr?{content:'('+watch.toString()+')();\n'+iwer.toString()+
  '\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'}:observePage;

async function play(page,store){
  eq(await page.evaluate(title),[true,'statue',true,0]);
  await page.evaluate('window.__foot=('+foot+');window.__listen=('+listen+');void 0');
  if(!xr)await page.evaluate(mount,{hz,cast,...size});
  const parts=await page.evaluate(watchMouth,xr);
  const entry=xr?await page.evaluate(enter,{p,home,tall:rules.hand.eye,hz,wait})
    :await page.evaluate(a=>window.__court.prepare(a),{seed,who:meta.who,seq:input});
  if(!xr)await page.keyboard.press('Enter');
  console.log('Report entry',key,entry);
  const frames=[];
  for(const offset of offsets){
    const full=shots.includes(offset),previous=frames.at(-1)?.offset;
    const {url,...f}=xr?await page.evaluate(drive,{offset,full,previous,run,release,lower})
      :await page.evaluate(a=>window.__court.single(a),{offset,full});
    if(offset>=0&&offset<cut){
      eq([f.phase,f.black,f.caught?.who,f.body,f.t],['caught',0,'lamp',p.stop,meta.caught]);
      eq(f.pose.lenses.length,xr?2:1);
    }
    if(full){
      const prefix='data:image/png;base64,';
      if(xr)assert(url.startsWith(prefix));
      const png=xr?Buffer.from(url.slice(prefix.length),'base64'):await page.screenshot({type:'png',timeout:60000});
      eq(await page.evaluate(()=>window.__game.clock().steps),f.steps);
      const rgb=await store('step'+offset,png);
      if(xr)eq([0,1].map(i=>gl(rgb,size.height,i)),f.gl);
      eq(rgb.every(v=>v===0),offset===cut);
    }
    console.log('Report step',offset,f.phase,f.black,f.controls?.pace,f.controls?.crouch,
      f.pose?.lenses.map(c=>[c.camera[13],c.minDepth,c.clipped]));
    frames.push(f);
  }
  const end=await page.evaluate(xr=>xr?{...window.__court.log,result:window.__game.nights().at(-1)}:window.__court.end(),xr);
  eq([frames.at(-1).phase,end.result.reason,end.result.caughtBy],['title','caught','lamp']);
  return {p,parts,entry,device:xr?sha(iwer):null,frames,end,input:xr?null:digest(input)};
}
await visit({dir,out,key,query,size,init,run:play});
process.exit(0);
