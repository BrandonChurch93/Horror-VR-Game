// node tools/lib/statue-restart-live.mjs GAME OUT restart|fresh
// R474. The only key sent is a complete press of Enter on an armed title.
// Test the normal view with Quest graphics, not a headset and not Film.
import assert from 'node:assert/strict';
import {dirname,resolve} from 'node:path';
import {visit} from './report-page.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {mount} from './catch-stage.mjs';
import {watchHands} from './statue-reach-page.mjs';
import {seed,wide} from './report-route.mjs';
import {hz,cast,foot,listen,plain,hash,keySteps} from './catch-routes.mjs';
import {first,next,stop,again,lightState,marks,intro,leadPhotos,base,photos,
  samples,runs,commands,ticks,follow} from './statue-restart-route.mjs';
import {observeRestart} from './statue-restart-page.mjs';

const [dir,out,key,...rest]=process.argv.slice(2),eq=assert.deepEqual;
assert(!rest.length&&['restart','fresh'].includes(key));
for(const p of [dir,out])eq(dirname(resolve(p)),resolve('out/work'));
const restart=key==='restart',query={mode:'live',tier:'quest',seed:restart?seed:next,sound:0};
let displays;
async function run(page,store){
  eq(await page.evaluate(title),[true,'statue',true,0]);
  const args={hz,cast,...wide};
  await page.evaluate('window.__foot=('+foot+');window.__listen=('+listen+');window.__lightState=('+lightState+');void 0');
  await page.evaluate(mount,args);
  const parts=await page.evaluate(watchHands,false);
  const optics=await page.evaluate(observeRestart,args);
  async function start(id,v){
    const a=await page.evaluate(p=>window.__court.arm(p),{seed:id,commands:runs(v.seq)});
    const n=id===next&&restart?2:1;
    eq([a.armed,a.entry.number,a.entry.history,a.entry.base],[true,n,n-1,id===next?base:0]);
    await page.keyboard.press('Enter');
    const b=await page.evaluate(()=>{const g=window.__game,v=g.night();return [v.phase,v.night,v.seed,g.clock()];});
    eq(b,['night',n,id,a.clock]);console.log('Report start',id,a);
    return a;
  }
  async function take(k,begin){
    const full=(begin?leadPhotos:photos).includes(k),offset=begin?k:k-marks.loss;
    const f=await page.evaluate(a=>window.__court.look(a),{offset,full,measure:!begin});
    eq(f.k,begin?stop+k:base+k);
    if(full){
      const png=await page.screenshot({type:'png',timeout:60000});
      eq(await page.evaluate(()=>window.__game.clock()),f.clock);
      const name=(begin?'prior':'step')+k;
      const rgb=await store(name,png);
      eq(rgb.every(x=>x===0),offset===keySteps.cut);
      console.log('Report screen',name,f.phase,f.t,f.screen.black,f.pose?.head,f.game?.facts);
    }
    return f;
  }
  const finish=async v=>{
    const end=await page.evaluate(()=>({...window.__court.end(),lights:window.__court.lights}));
    eq(hash(plain(end.trace)),hash(v.trace));
    eq([end.stopped,end.result.reason,end.result.caughtBy],[true,'caught','statue']);
    return end;
  };
  let prior=null;
  if(restart){
    const start5=await start(seed,first),frames=[];
    for(const k of intro)frames.push(await take(k,true));
    prior={start:start5,frames,end:await finish(first)};
  }else await page.evaluate(grid=>window.__court.cold(grid),ticks);
  eq(await page.evaluate(()=>window.__court.ticks),ticks);
  const entry=await start(next,again),frames=[];
  for(const k of samples)frames.push(await take(k,false));
  const end=await finish(again);
  eq(end.lights,again.lights);
  const history=await page.evaluate(()=>{const d=window.__court;return {...d.endRun(),ticks:d.ticks,keys:d.keys};});
  displays=history.ticks;
  return {parts,commands,optics,prior,entry,frames,end,history};
}
await visit({dir,out,key,query,size:wide,init:observePage,run});
// Retain the full archive even if the final cadence check rejects it.
eq(displays,[...ticks,...follow.map(([k,f])=>[k+base,f])]);
console.log('Matched display steps and resolutions',displays.length,displays.filter(t=>t[1]).length);
process.exit(0);
