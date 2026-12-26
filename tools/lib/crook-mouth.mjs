// R737. How much of the open mouth is *actually* covered by the
// forehead stalk? Use two depth layers at one pose. The second is a
// diagnostic subtraction, not another lunge or a change to the player.
// node tools/lib/crook-mouth.mjs [24030 24060]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {stage} from './tambour-visit.mjs';
import {reader,id} from './tambour-depth.mjs';
import {check,anchors} from './crook-pass.mjs';
import {samples} from './crook-depth.mjs';

const eq=assert.deepStrictEqual,N=640;
const opening=id.maw,lip=id.jaw;
const keys=['maw','jaw','mawStalk','mawBulb','jawStalk','jawBulb'];
const totals=()=>Object.fromEntries(keys.map(k=>[k,0]));
function inspect(draw,q,e){
  const {out,mask}=draw(q,e,null)[1]; // C locker for both poses
  const actor=q.actor.filter(o=>!['stalk','bulb'].includes(o.name));
  eq(q.actor.length-actor.length,2);
  const without=draw({...q,actor},e,null)[1].mask,t=totals();
  let dark=0,edge=0;
  for(let i=0;i<mask.length;i++){
    const a=mask[i],b=without[i];
    if(a===opening)t.maw++;
    if(a===lip)t.jaw++;
    if(b===opening)dark++;
    if(b===lip)edge++;
    if(a===b)continue;
    assert(a===id.stalk||a===id.bulb);
    assert(b!==id.stalk&&b!==id.bulb);
    if(b===opening||b===lip)t[(b===opening?'maw':'jaw')+(a===id.stalk?'Stalk':'Bulb')]++;
  }
  eq([t.maw+t.mawStalk+t.mawBulb,t.jaw+t.jawStalk+t.jawBulb],[dark,edge]);
  return {...t,mask:out.mask};
}

export async function measure(f,name){
  assert(Object.hasOwn(anchors,name));
  const readers=[reader(N),reader(N)],selected=new Set(samples);
  const rows=[],trace=[],sum=[[totals(),totals()],[totals(),totals()]];
  const safety=await check(f,name,'C',({q,shot,t,fade})=>{
    if(t<0||fade!==0)return;
    eq(t,trace.length+(name==='24030'?17:18));
    const eyes=readers.map((draw,e)=>[q,{...q,actor:shot.actor}].map((pose,v)=>{
      const result=inspect(draw,pose,e);
      for(const k of keys)sum[e][v][k]+=result[k];
      return result;
    }));
    trace.push([t,eyes]);
    if(selected.has(t))rows.push({t,eyes});
  });
  eq(trace.at(-1)[0],84);
  eq(trace.length,name==='24030'?68:67);
  return {name,safety:hash(safety),controller:safety.replay,moves:safety.moves,
    frames:trace.length,N,sum,rows,trace:hash(trace),proof:hash(rows)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await stage();
  for(const name of process.argv.length>2?process.argv.slice(2):Object.keys(anchors)){
    const r=await measure(f,name);
    console.log('Mouth',name,hash(r),JSON.stringify(r));
  }
}
