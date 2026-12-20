// node tools/lib/listener-restart-live.mjs GAME OUT restart|fresh
// One isolated production page. Enter is released between the two nights.
import assert from 'node:assert/strict';
import {dirname,resolve} from 'node:path';
import {visit} from './report-page.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {mount} from './catch-stage.mjs';
import {wide} from './report-route.mjs';
import {hz,cast,foot,listen,plain,hash} from './catch-routes.mjs';
import {seed,next,first,again,stop,cut,facts,sounds,intro,leadPhotos,base,photos,
  samples,runs,commands,ticks,grid} from './listener-restart-route.mjs';
import {observeListener} from './listener-restart-page.mjs';

const [dir,out,key,...rest]=process.argv.slice(2),eq=assert.deepEqual;
assert(!rest.length&&['restart','fresh'].includes(key));
for(const p of [dir,out])eq(dirname(resolve(p)),resolve('out/work'));
const restart=key==='restart',query={mode:'live',tier:'quest',seed:restart?seed:next,sound:0};
let displays;
async function run(page,store){
  eq(await page.evaluate(title),[true,'statue',true,0]);
  const args={hz,cast,...wide};
  await page.evaluate('window.__foot=('+foot+');window.__listen=('+listen+');window.__facts=('+facts+');'+
    'window.__sounds=(facts=>('+sounds+'))(window.__facts);void 0');
  const ids=await page.evaluate(mount,args),info=await page.evaluate(observeListener,args);
  eq([ids[2].nodes,ids[2].headVertices],[info.parts.ids,221]);
  async function walk(v,prior){
    const id=v.meta.seed,n=prior||!restart?1:2,frames=[];
    const start=await page.evaluate(p=>window.__court.arm(p),{seed:id,commands:runs(v.seq)});
    eq([start.armed,start.entry.number,start.entry.history,start.entry.base],[true,n,n-1,prior?0:base]);
    await page.keyboard.press('Enter');
    const b=await page.evaluate(()=>{const g=window.__game,v=g.night();return [v.phase,v.night,v.seed,g.clock()];});
    eq(b,['night',n,id,start.clock]);console.log('Report start',id,start);
    for(const k of prior?intro:samples){
      const full=(prior?leadPhotos:photos).includes(k),offset=prior?k:k-stop;
      const f=await page.evaluate(a=>window.__court.look(a),{offset,full});
      eq(f.k,prior?stop+k:base+k);frames.push(f);
      if(!full)continue;
      const png=await page.screenshot({type:'png',timeout:60000});
      eq(await page.evaluate(()=>window.__game.clock()),f.clock);
      const name=(prior?'prior':'step')+k,rgb=await store(name,png);
      eq(rgb.every(x=>x===0),offset===cut);
      console.log('Report screen',name,f.phase,f.t,f.visible,f.roll,f.draws.map(v=>Number(!!v)).join(''),f.env.on);
    }
    const end=await page.evaluate(()=>({...window.__court.end(),lights:window.__court.lights}));
    eq(hash(plain(end.trace)),hash(v.trace));eq(hash(end.lights),hash(v.lights));
    eq([end.stopped,end.result.reason,end.result.caughtBy],[true,'caught','listener']);
    return {start,frames,end};
  }
  const prior=restart?await walk(first,true):null;
  if(!restart)await page.evaluate(a=>window.__court.cold(a),ticks);
  eq(await page.evaluate(()=>window.__court.ticks),ticks);
  const second=await walk(again,false);
  const history=await page.evaluate(()=>{const d=window.__court;return {...d.endRun(),ticks:d.ticks,keys:d.keys,seams:d.seams};});
  displays=history.ticks;
  return {commands,...info,prior,...second,history};
}
await visit({dir,out,key,query,size:wide,init:observePage,run});
eq(displays,grid);
console.log('Matched display steps and resolutions',displays.length,displays.filter(t=>t[1]).length);
process.exit(0);
