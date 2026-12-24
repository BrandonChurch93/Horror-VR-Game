// R650. These are controller commands, never writes to a game, scene
// or player pose. Run identical programs against the two installations.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {record,sides,earlier,driver,init,schedule as fixed,plans as still} from './valve-glance-live.mjs';
import {schedule as run,input,inspect,modes,plans as hunt,managed as installed} from './lobby-chase-live.mjs';
const eq=assert.deepStrictEqual;
const near=[2634,2637,2640,2641,2642];
const turn=[...near,2645,2648,2651,2654,2657,2660,2663,2666];
const extra=['slide','pivot','mirror'];
export const pairs=['warn',...extra];
const detail={
  warn:[...turn,2696,2711,2741,2756,2760,2761],
  slide:near,pivot:near,mirror:[2646,2649,2652,2653,2654]
};
export const order=[...modes,...extra,...sides,...pairs.map(earlier)];
const key=m=>pairs.find(x=>earlier(x)===m)??m;
const f=a=>Math.abs(a)<1e-7?0:Math.fround(a);
// The rail first comes into focus on packet 68. To isolate motion we
// can retain just that heading or stop the left stick at that point.
// For the far edge, go one stride past, then run back facing the rail.
// There is no cut to the opposite side of the Lobby.
export function branch(m){
  assert(extra.includes(m));
  const base=input('warn'),rows=structuredClone(base.rows.slice(0,69));
  const timeline=base.timeline.slice(0,69);
  eq([timeline.at(-1).k,timeline.at(-1).i],[2634,68]);
  function step(i,n,deg,direction,label){
    const r=structuredClone(base.rows[i]),a=deg*Math.PI/180;
    r.n=n;
    r.head.splice(3,4,0,f(-Math.sin(a/2)),0,f(Math.cos(a/2)));
    r.left.axes.splice(2,2,f(direction*Math.sin(a)),f(direction*Math.cos(a)));
    timeline.push({k:timeline.at(-1).k+n,i:rows.length,label});
    rows.push(r);
  }
  if(m==='mirror'){
    step(69,3,80,1,'last');
    step(70,9,110,1,'far');
    step(70,3,100,-1,'reverse');
    step(70,3,90,-1,'return');
    step(71,1,90,0,'press');
    step(72,1,90,0,'release');
  }else{
    for(const i of [69,70,71,72]){
      const r=structuredClone(base.rows[i]);
      if(m==='slide'){
        r.head=structuredClone(rows[68].head);
        if(i<=70)r.left.axes=structuredClone(rows[68].left.axes);
      }else r.left.axes.splice(2,2,0,0);
      timeline.push(base.timeline[i]);rows.push(r);
    }
  }
  eq(rows.slice(0,69),base.rows.slice(0,69));
  eq(rows.at(-2).left.buttons[0],1);eq(rows.at(-1).left.buttons[0],0);
  return {...base,mode:m,rows,timeline,commands:hash(rows),
    labels:Object.fromEntries(timeline.filter(t=>t.label).map(t=>[t.label,t.k]))};
}
export function schedule(mode,options={}){
  assert(order.includes(mode),mode);
  const k=key(mode);
  if(sides.includes(k))return fixed(k,options);
  const marks=options.marks??detail[k];
  if(modes.includes(k))return {...run(k,{...options,marks}),mode};
  return record(branch(k),mode,marks,true,false,false,options,inspect);
}
// Reuse the exact archived program wherever we do not need a denser
// look at the rail. Check the other side using the same measured lens.
export const managed=mode=>modes.includes(mode)&&mode!=='warn'?installed(mode):
  schedule(mode,{letters:true,eye:sides.includes(mode)?320:640});
export function plans(){
  const original=hunt(),turns=still(true);
  eq(sha(JSON.stringify(original)+'\n'),'82fe645008e649f776e53746eed5cd329d0cb4d95700c6bed40dfd712aad8fdb');
  eq(sha(JSON.stringify(turns)+'\n'),'f542b53842e4a5701c5d51880def43e34d459cd82351275688ffa8e87805e652');
  const cases={};
  for(const m of order){
    const {query,eye,commands,code,program,marks,rows,last,caught}=managed(m);
    eq([query.mode,query.tier,query.seed,query.sound],['live','quest',666,0]);
    const p=cases[m]={query,eye,commands,code,program,marks,packets:rows.length,last,caught};
    if(modes.includes(m)){
      const a=original.cases[m];
      eq([commands,p.packets,last,caught],[a.commands,a.packets,a.last,a.caught]);
      if(m!=='warn')eq(p,a);
    }
    if(sides.includes(m))eq(p,turns.cases[m]);
    if(key(m)!==m)eq(p,cases[key(m)]);
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const spec=plans();
  for(const [key,p] of Object.entries(spec.cases))
    console.log('Visit',key,p.packets,p.last,p.marks.length,p.commands,p.program);
  console.log('Programs',sha(JSON.stringify(spec)+'\n'));
}
