// R613. Two fixed pairs in the compiled game. Use R612's transport and
// observer unmodified. The interruption, lunge, black and title are
// closing controls only: none is a view during the approach.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {schedules,turns,finalSteps} from './glance-route.mjs';
import {observer,endings,repeated} from './trolley-armour-live.mjs';
import {planFor} from './passage-live.mjs';
import {compile,capture,saved} from './ringed-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {packets} from './trolley-armour-proof.mjs';
const eq=assert.deepStrictEqual;
export const game='0329b06f159e291c17c8ebcc8d8a8c6a845f1753';
export const directions=['straight','turned'];
export const routes=['run','sneak'];
const pins={
  run:[1135,'df7a2c5f8bbf440ab3b0bc407c30cfa41bda133e9661737501839143d3e7c230',
    '387d097db09e3fac4c6deac5e1c183581bb4cf33e4cd2f65a3fac042148ccd2e'],
  sneak:[1148,'64b4673f43bf3df0326ae46e0f80df886f6c389368e156e848ed17530e7d8c6a',
    '341e697c0a2482ef51758d0044374037ddaf65c1a10c59288d25dda21e89946c']
};
// Retain all packet ends from the final part of each turn, including
// every control sample inserted in the last 90 movement steps. Use the
// same earlier reference views in both directions.
const approach={
  run:[30752,30784,30863,30888,30939,30947,30960,30969,30975],
  sneak:[31675,31688,31748,31808,31868,31922,31949,31976,32009,32048]
};
const dense={run:30978,sneak:32080};
export async function build(){
  const b=await compile('.',game);
  eq([b.summary.js,b.summary.manifest],[
    '4b3a72a956f7e2de6356d68fbef21beacc4646e66724f20f9933d46da988bad0',
    'ccec90dc8977a53d29fdd7981bd76860df08dd69c219df875c39434c6ff73701']);
  return b;
}
export async function plans(){
  const set=await schedules(true),all={};
  for(const mode of routes){
    const {step,draw}=endings[mode],p=set[mode],m=approach[mode];
    const marks=[...m,...p.straight.timeline.filter(t=>t.k>=dense[mode]&&t.k<=draw).map(t=>t.k)];
    eq(marks.at(-1),draw);
    eq(marks.slice(-2),[step-1,draw]);
    for(const k of [...finalSteps(mode),...turns[mode].map(t=>t[0])])assert(marks.includes(k));
    eq([p.straight.rows.length,p.straight.commands,p.turned.commands],pins[mode]);
    const pair=all[mode]={original:p.original};
    for(const direction of directions){
      const route=p[direction],L=route.labels;
      const plan=planFor(mode,route,marks,L.dark,L.waits);
      const liveAt=plan.timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
      eq([plan.seed,plan.query.sound,plan.query.xrlight,plan.rows.length,liveAt.length],
         [20,0,'right',pins[mode][0],marks.length]);
      eq(plan.timeline[liveAt.at(-1)].k,draw);
      plan.direction=direction;
      plan.after=[60,85,120,179,180,240];
      Object.assign(plan.payload,{liveAt,after:plan.after,layers:{},inspect:[]});
      eq(hash(plan.payload.rows),pins[mode][directions.indexOf(direction)+1]);
      const skip=new Set(repeated(plan));
      for(const i of liveAt)assert(!skip.has(i));
      assert(plan.timeline.every(({i,k})=>k<m[0]||!skip.has(i)));
      pair[direction]=plan;
    }
    eq(pair.straight.payload.liveAt,pair.turned.payload.liveAt);
    eq(pair.straight.timeline,pair.turned.timeline);
  }
  return all;
}
export function inspect(dir,p,b){
  const item=saved(dir,p,b.summary);
  eq(network(item.v,b),{requests:123,distinct:122});
  const receipt=packets(item.v,p);
  eq(receipt.photos,p.payload.marks.length+p.after.length);
  eq(item.v.log.slice(0,receipt.issued).map(r=>r.controls),p.rows.slice(0,receipt.issued));
  return {...item,receipt};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,direction,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  const all=await plans();
  if(mode==='plan'){
    assert(!direction&&!dir);
    for(const m of routes)for(const d of directions){
      const p=all[m][d],code=observer(p);
      new Function('return '+code);
      console.log('Glance schedule',m,d,JSON.stringify({packets:p.rows.length,controls:p.commands,program:sha(code),
        omit:repeated(p).length,marks:p.payload.marks,after:p.after}));
    }
  }else{
    assert(routes.includes(mode)&&directions.includes(direction)&&dir);
    const p=all[mode][direction],b=await build();
    await capture(p,dir,b);
    const {visit,observations,receipt}=inspect(dir,p,b);
    console.log('Glance visit',mode,direction,visit,observations,JSON.stringify(receipt));
  }
}
