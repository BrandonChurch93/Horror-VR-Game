// R704. Reduced photography for the same visits on slow software WebGL.
// Keep every controller packet to the catch, including those without a photo.
// DIORAMA=out/work/diorama532 GAME_ROOT=out/work/trial551 node tools/lib/faceout-window.mjs plan|run|read latched|locker
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {mode,hit,probes} from './latched-live.mjs';
import {dictionary,program} from './latched-run.mjs';
import {candidate,current} from './faceout-build.mjs';
import {schedule as dense,action as full,reference,tests} from './faceout-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder=id=>'out/work/faceout551-small-'+id;
const ready=new Map();
const scripts={
  latched:'f180f10fa5549c1fa1cf3a2ae68c3a8bab72754fcc3e953f2366b30c021ce057',
  locker:'5dc7ebda6745e4fa58284799dd6fc6c29aa149b949bef2f4b9cac872816210ce'
};
export function windowed(id){
  if(ready.has(id))return ready.get(id);
  assert([mode,'locker'].includes(id));
  const early=id===mode,p=dense(id),q=early?program():p;
  eq(p.rows,q.rows);
  const moving=p.marks.slice(0,-p.ages.length);
  const taps=early?[39452,hit-1,hit]:[39452,39466,hit,39721,p.last-1,p.last];
  eq(moving.filter(k=>taps.includes(k)),taps);
  const live=which=>{
    const rows=p.timeline.filter(o=>which.includes(o.k));
    eq(rows.map(o=>o.k),which);
    return JSON.stringify(rows.map(o=>o.i));
  };
  let code=p.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x.slice(0,80));code=code.replace(x,()=>y);};
  once('const liveAt=new Set('+live(moving)+');','const liveAt=new Set('+live(taps)+');');
  once('"marks":'+JSON.stringify(moving),'"marks":'+JSON.stringify(taps));
  const pairs=[17];
  if(early){
    // Keep the original R703 idle readings rather than subdividing them.
    // Only the unaltered +17 view needs all ten separate mask redraws.
    once('"after":'+JSON.stringify(p.extra),'"after":'+JSON.stringify(q.extra));
    once("if((r.phase==='night'&&[39452,39540].includes(step))||\n          (r.phase==='caught'&&"+
        JSON.stringify(tests)+".includes(t.catch.steps))){",
        "if(r.phase==='caught'&&"+JSON.stringify(pairs)+".includes(t.catch.steps)){");
  }
  const expand=a=>a.flatMap(({n,...r})=>n?Array(n).fill(r):[{zero:r}]);
  eq(expand(p.extra),expand(q.extra));
  eq(hash([...p.rows,...q.extra]),q.commands);
  const tail=q.marks.slice(-q.extra.length),ages=q.ages;
  eq(ages.length,q.extra.length);eq(tail.slice(-2),[0,15]);
  const result={...p,extra:q.extra,ages,marks:[...taps,...tail],code,commands:q.commands,
    program:sha(code),taps,small:true,latched:null,wall:early?{tests:pairs,probes}:null};
  eq(result.program,scripts[id]);
  new Function('return '+code);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  ready.set(id,result);
  return result;
}
export async function action(id,record=false,ref=null){
  const dir=folder(id),plan=windowed(id);
  let digest,dict;
  async function parent(){
    ref??=await reference(id);dict??=dictionary(ref);
    return ref;
  }
  if(record)await compare(process.env.GAME_ROOT||process.cwd(),dir,[id],candidate,windowed,async v=>{
    eq([v.commands,v.program,v.summary],[plan.commands,plan.program,current]);
    assert(v.card.includes('SwiftShader'));
    await parent();await save(dir,[v],dict);digest=hash(v);
  });
  await parent();
  const {store,result}=await restoreBatch(dir,{order:[id],current,schedule:windowed,dictionary:dict});
  const data=result[id];if(record)eq(hash(data.v),digest);
  for(const k of ['mode','version','card','iwer','query','eye','first','beats','nextBeats','interruption'])
    eq(hash(data.v[k]),hash(ref.v[k]),k);
  return {...data,store,plan};
}
// Require an explicit choice. A failed job or missing archive never selects
// an easier test. Both modes use the same independently sealed controls.
export function open(id,ref=null){
  const flag=process.env.FACEOUT_WINDOW??'0';
  assert(['0','1'].includes(flag));
  return flag==='1'?action(id,false,ref):full(id,false,ref);
}
export function samples(plan){
  eq(plan.phase,'caught');
  const ticks=[0,...plan.ages.filter(t=>t<85)];
  eq(ticks,plan.small?[0,1,6,12,17,18,22,27,42,72,84]:Array.from({length:85},(_,i)=>i));
  return ticks;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,...ids]=process.argv.slice(2);
  assert(['plan','run','read'].includes(op)&&ids.length&&new Set(ids).size===ids.length);
  for(const id of ids){
    const p=windowed(id);
    console.log('Plan',id,p.rows.length,p.ages.length,p.marks.length,p.commands,p.program);
    if(op!=='plan'){
      const {store}=await action(id,op==='run');
      console.log('Visit',id,hash(store),JSON.stringify(store));
    }
  }
}
