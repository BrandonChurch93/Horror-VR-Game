// R812. Feed elapsed time to the XR loop. Build the entire signal
// before opening a night. No frame here asks for a number of steps.
// node tools/pendulum-tape.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../src/xr/numbers.js';
import {hz,per,hash} from './lib/listener-walk.mjs';
import {grip} from './lib/crosshand-live.mjs';
import {take} from './daybreak-tape.mjs';

const eq=assert.deepStrictEqual,f=Math.fround;
export const units=720,unit=units/hz;
export const windows=[[25100,25550],[31980,32600]];
export const panel=k=>windows.findIndex(([start,end])=>k>start&&k<=end);
// In every pair the *only* omission is the interior of one interval.
// A draw one refresh before the end gives a near-miss control.
const specs={
  full:{},ninety:{rate:90},fast:{rate:120},
  short:{tape:'fine'},short90:{tape:'fine',rate:90},short120:{tape:'fine',rate:120},
  first14:{tape:'fine',gap:25185,near:true},first15:{tape:'fine',gap:25185},
  nine14:{tape:'fine',gap:25395,near:true},nine15:{tape:'fine',gap:25395},
  long15:{gap:25395},
  lift:{lift:true},lost:{lost:0},blink:{blink:true},
  chained:{tape:'chained'},escape:{tape:'escape'},pause:{tape:'pause'},outage:{lost:1}
};
export const cases=Object.keys(specs);
const plain=new Map();
function input(name){
  if(plain.has(name))return plain.get(name);
  const p=take(name),{rows,timeline,labels:L}=p.raw;
  eq([hz,per,unit,XR.fix.tipGlove,L.delay,L.reachOut,L.letOut,L.backOut],
    [60,15,12,[.021,.032,-.11],20010,20040,20060,20099]);
  eq([L.westEnd,L.keyIn0,L.keyIn2,L.keyIn3,L.facedRecorder,L.buttonIn0],
    [25104,25140,25338,25437,31982,32018]);
  eq([rows[0].n,rows[2].n,timeline.at(-1).k],[0,0,43214]);
  const signal=[null];
  for(const {i,k} of timeline.slice(3)){
    const {n,...pose}=rows[i];
    eq(pose.left.rot,[0,0,0,1]);
    signal.push(...Array(n).fill(pose));eq(signal.length,k+1);
  }
  const a={p,signal,rows,L};plain.set(name,a);return a;
}
const zero={pos:[0,0,0],rot:[0,0,0,1]},off=grip(zero,'right');
const ramp=(k,a,b,c,d)=>Math.max(0,Math.min(1,(k-a)/(b-a),(d-k)/(d-c)));
export const other=side=>side==='left'?'right':'left';
// The two sticks and stick clicks stay physical. Preserve the torch
// ray. The inside H9 exit is handed; the outside edge and lever stay
// put. For the two panels match tips, not the two grip centres.
function swap(a,k){
  const b={head:a.head};
  for(const side of ['left','right']){
    const h=a[other(side)],buttons=h.buttons.slice();
    buttons[3]=a[side].buttons[3];
    b[side]={...h,buttons,axes:a[side].axes};
  }
  const target=grip(a.left,'left');
  target[0]+=2*XR.way.inside.aside*ramp(k,20010,20040,20060,20099)+
    2*XR.fix.tipGlove[0]*(ramp(k,25050,25100,25550,25600)+ramp(k,31930,31980,32600,32650));
  b.right.pos=target.map((x,i)=>f(x-off[i]));
  const actual=grip(b.right,'right');
  assert(actual.every((v,i)=>Math.abs(v-target[i])<1e-6));
  return b;
}
const ticks=(a,b,by)=>Array.from({length:(b-a)/by},(_,i)=>a+(i+1)*by);
const boundary=[...windows.flat(),30900,30901,30915,30916,30930,30931,43186];
// Keep intervals below Clock.feed's one-second debt reset. Away
// from the test windows compress still packets, not the simulation.
export function parts(n){return n<hz?[n]:[n/2,n/2];}
export function series(key,hand){
  assert(Object.hasOwn(specs,key)&&['left','right'].includes(hand));
  const o=specs[key],{rate=72,gap,near}=o,interval=units/rate;
  const {p,signal,rows,L}=input(o.tape??'full');
  const points=[...new Set([...boundary,...p.raw.timeline.slice(3).map(e=>e.k)])].sort((a,b)=>a-b);
  const times=[],draws=[];
  let prev=0;
  for(const k of points){
    const band=windows.find(([a,b])=>k>a&&k<=b);
    if(band){
      if(k!==band[1])continue;
      eq(prev,band[0]);assert(Number.isInteger((k-prev)*unit/interval));
      for(const t of ticks(prev*unit,k*unit,interval)){
        if(gap&&t>gap*unit&&t<(gap+per)*unit-(near?interval:0))continue;
        times.push(t);
      }
    }else{
      assert(k-prev>0&&k-prev<=hz);
      for(const n of parts(k-prev))times.push((times.at(-1)??0)+n*unit);
    }
    prev=k;
  }
  // A fixed 1/720 s initial phase keeps samples away from floating
  // point boundaries. A zero-step refresh reads the unchanged pose.
  // Schedule uses recording time only, not actual clock or game state.
  const side=(pose,k)=>hand==='left'?pose:swap(pose,k);
  const intro=rows.slice(0,3).flatMap(({n,...pose},i)=>parts(n).map(m=>({
    pose:side(pose,0),dt:(m*unit+(i===0?1:0))/units,at:0,loss:false
  })));
  const pull=signal[L.keyNear3].left.pos;
  let t0=0;
  const records=new WeakMap(),transformed=new Map(),keys=[],body=[];
  function digest(pose){
    if(!records.has(pose))records.set(pose,hash(pose));
    return records.get(pose);
  }
  function read(k){
    if(transformed.has(k))return transformed.get(k);
    const cut=k>=25450&&k<=25464,miss=k>=32260&&k<=32319;
    const a=signal[k],b=o.lift&&cut?{...a,left:{...a.left,pos:pull}}:a;
    const pose=side(b,k),loss=o.lost===0&&cut||o.lost===1&&miss;
    const fingerprint=digest(pose)+(loss?'-lost':'');
    const q={pose,fingerprint,loss};transformed.set(k,q);return q;
  }
  for(const t of times){
    const k=Math.floor((t+1)/unit),q=read(k);
    const loss=q.loss||!!o.blink&&t===25455*unit+interval;
    // The first refresh in a window does not advance the body.
    // Assign refreshes by elapsed time, not by the rounded step.
    const draw={...q,at:k,t,dt:(t-t0)/units,loss,window:panel(t/unit)};
    if(loss!==q.loss)eq(k,body.length);
    for(let j=body.length+1;j<=k;j++){
      // A long interval is allowed only with a physically still
      // signal, including both sticks, the head and tracking.
      const raw=signal[j],last=signal[k];
      eq(digest(raw),digest(last),'different poses spanned by a draw at '+k);
      if(panel(j)>=0)eq(read(j).fingerprint,q.fingerprint);
      body.push(q.fingerprint);
    }
    if(draw.window>=0)keys.push([k,t-t0,loss,digest(q.pose)]);
    draws.push(draw);t0=t;
  }
  eq(body.length,43214);
  const omitted=draws.filter(r=>r.window>=0&&r.dt>1/rate+1e-9);
  eq(omitted.map(q=>[q.at,q.dt*units]),gap?[[gap+(near?14:15),180-(near?interval:0)]]:[]);
  const query={...p.query,xrlight:other(hand)};
  return {key,hand,rate,gap,near,o,L,query,seed:p.seed,intro,draws,body,
    tape:p.tape,controls:hash(body),plan:hash(keys),original:p.raw.commands};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const hand of ['left','right']){
    const seen=new Map();
    for(const key of cases){
      const p=series(key,hand),prior=seen.get(p.tape);
      if(prior&&!p.o.lift&&p.o.lost==null)eq(p.controls,prior);
      if(!prior)seen.set(p.tape,p.controls);
      console.log(hand,key,p.rate,p.draws.length,p.controls,p.plan);
    }
  }
}
