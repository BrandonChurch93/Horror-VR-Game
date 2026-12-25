// R686. Reject isolated changes to the old route, the camera and the
// light seal. Only edit copies of the retained measurements in memory.
// node tools/lib/skylip-guards.mjs [recording] [R685 archive]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {control,open} from './skylip-run.mjs';
import {aligned} from './skylip-check.mjs';
import {extent,compare} from './skylip-pixels.mjs';
import {sample} from './diorama-eyes.mjs';
import {schedule} from './diorama-live.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export function challenge(base,next){
  const rejected=[];
  function refuse(name,f){
    assert.throws(f,{code:'ERR_ASSERTION'},name);
    rejected.push(name);
  }
  const get=(a,k)=>a.observations.find(o=>o.s.step===k);
  const earlier=base.result.still,later=next.result.still,p=schedule('still');
  const first=get(earlier,5041),second=get(later,5041);
  const a=sample(p,first),b=sample(p,second);
  compare(first,second,a,b);
  function route(mode,name,modify){
    const x=base.result[mode].v,y=next.result[mode].v;
    aligned(x,y);
    const z=structuredClone(y);
    modify(z);
    assert.notEqual(hash(z),hash(y),name);
    refuse(name,()=>aligned(x,z));
  }
  const at=(v,k)=>v.log.find(q=>q.game.steps===k);
  route('lean','altered first title hand',v=>{v.log[0].fit.lowest.left+=.001;});
  route('lean','altered next title hand',v=>{v.log[1].fit.lowest.right+=.001;});
  route('lean','changed title input',v=>{v.log[0].controls=null;});
  route('still','lowered sill',v=>{at(v,5041).hide.under+=.001;});
  route('still','upper lip follows the head',v=>{at(v,5041).hide.over-=.001;});
  route('still','moved eye',v=>{v.shots.find(q=>q.step===5041).draw.eyes[1].view[12]+=.001;});
  route('still','exit prompt gone',v=>{at(v,5281).prompt=null;});
  route('still','wrong light',v=>{at(v,5041).torch.on=true;});
  route('lean','lost safety fade',v=>{at(v,5154).veil.dark=0;});
  route('seen','different discovery',v=>{v.beats.pop();});
  route('early','missing end frame',v=>{v.shots.pop();});
  const n=640;
  function flip(name,o,t,side,x,y,layer){
    extent(o,t,side);
    const pixels=Buffer.from(t.b[layer]),i=3*(n*(y*2+side)+x);
    pixels[i]^=1;assert.notEqual(sha(pixels),sha(t.b[layer]));
    const bad={...t,b:{...t.b,[layer]:pixels}};
    refuse(name,()=>extent(o,bad,side));
  }
  flip('left centre leak',first,second,0,320,320,'live');
  flip('right bottom leak',first,second,1,319,610,'pursuer');
  flip('unmasked room changed',first,second,0,240,55,'slot');
  flip('unmasked empty room changed',first,second,1,240,55,'slotPursuer');
  flip('exterior changed',get(earlier,5425),get(later,5425),1,150,12,'live');
  flip('inside catch changed',get(base.result.seen,4321),get(next.result.seen,4321),0,12,1,'live');
  flip('black safety frame changed',get(base.result.lean,5154),get(next.result.lean,5154),1,150,12,'live');
  const oldHead={...second,b:{...second.b,held:first.b.held,pursuer:first.b.pursuer}};
  refuse('no return-pass contrast',()=>compare(first,oldHead,a,{...b,eyes:a.eyes}));
  eq(sample(p,first),a);eq(sample(p,second),b);
  eq(new Set(rejected).size,rejected.length);return rejected;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,from,...extra]=process.argv.slice(2);eq(extra,[]);
  const a=await control(from),b=await open(dir,a);
  const rows=challenge(a,b);
  for(const key of rows)console.log('Rejected',key);
  console.log('Refused',rows.length,'changes',hash(rows));
}
