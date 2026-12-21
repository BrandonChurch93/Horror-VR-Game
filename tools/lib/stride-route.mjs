// R446, QA 14. Only the guard's normal intents. No monster placement,
// forced fault, clock skip, or code in the game depends on these routes.
import assert from 'node:assert/strict';
import {active,dt,hz,per,meet,rules,pathTo,look,program,hash} from './listener-walk.mjs';

export const nights=new Map([[1,'J7'],[10,'J6'],[483,'J4'],[514,'J4']]);
export const cases=new Map();
// One character = one rules batch. '_' is an actual pause, not a
// reset invoked on the audio core. Keep the end of each sprint fixed.
for(const [label,d] of [['early',0],['edge',per],['late',per*2]]){
  cases.set(label,{pattern:'wrrrrrrr',d});
  cases.set(label+'-gap',{pattern:'w_rrrrrrr',d});
}
for(const [label,pattern] of Object.entries({
  steady:'r'.repeat(11),long:'w'+'r'.repeat(17),lead:'w'.repeat(9)+'r'.repeat(11),
  three:'wwwrrrrrr',five:'wwwwwrrrrr',low:'ssrrrrrrr',mixed:'wwrssrrrrr',
  brake:'rrrrrrrw',quiet:'rrrrrrrss',walk:'w'.repeat(15)
}))cases.set(label,{pattern,d:per});

const paces={w:'walk',r:'run',s:'sneak'};
export function route(seed,label){
  assert(nights.has(seed)&&cases.has(label),'unknown route');
  return path(seed,label,cases.get(label));
}
export function path(seed,label,{pattern,d,x=14}){
  assert(nights.has(seed)&&/^[wrs_]+$/.test(pattern));
  const stop=active+d,start=stop-per*pattern.length;
  const span=[...pattern].reduce((n,c)=>c==='_'?n:n+rules.player[paces[c]]*dt,0);
  const goal=[x+span,11.5],plan=pathTo(goal);
  plan.seed=seed;
  // Give the normal job draw time to happen before we get close to
  // the pipe. Seeds 10 and 514 even break on the very same rules tick.
  if(seed!==1){
    const delay=12*hz;
    for(const m of plan.moves){m[0]+=delay;m[1]+=delay;}
    plan.arrive+=delay;
  }
  assert(start>plan.arrive+2*hz);
  let k=start;
  for(const [chunk] of pattern.matchAll(/(.)\1*/g)){
    const end=k+chunk.length*per;
    if(chunk[0]!=='_')plan.moves.push([k,end,-1,0,paces[chunk[0]]]);
    k=end;
  }
  assert.equal(k,stop);
  plan.end=active+6*hz;
  look(plan,plan.arrive+hz,goal,[35,11.5],hz,-.22);
  look(plan,meet-hz,[x,11.5],[21,11.5],hz,-.56);
  const batches=[...pattern].map((c,i)=>[(start+(i+1)*per)/hz,paces[c]??'still']);
  return {seed,label,plan,start,stop,batches,commands:hash(program(plan))};
}
