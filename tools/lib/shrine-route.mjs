// R666. Write the ENTIRE input stream before opening the title. The
// controller path is in tracking space. No game object is moved here.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {route as approach,split,dawn,packets} from './daybreak-route.mjs';
import {sample} from './relay-route.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {secure} from './portico-after.mjs';
import {map,hash,hz,per,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {throughStorage} from './through-storage.mjs';

const eq=assert.deepStrictEqual,f=v=>Math.fround(v)||0;
const off=gripOffset('left'),w=XR.way,h=map.hides[17];
const rooms=JSON.parse(readFileSync('data/rooms.json'));
const handle=Object.values(rooms).flatMap(a=>a.own_things??[]).find(o=>o.code==='H18');
eq([h.code,h.kind,h.ex,h.ey,handle.grip],['H18','shut',57.6,18.1,[57.6,1.05,17.6]]);
eq([hz,per,XR.turn.smooth,rules.player.sneak,w.grip,w.pull,w.aside],[60,15,90,1,.14,.2,.18]);
const seq=(first,last)=>Array.from({length:last-first+1},(_,i)=>i+first);
const mix=(x,y,u)=>x.map((v,j)=>v+(y[j]-v)*Math.min(1,Math.max(0,u)));
const clamp=x=>Math.min(1,Math.max(0,x));
export const variants={
  control:{open:true},early:{},late:{delay:15},miss:{delay:15,miss:true},
  before:{delay:3},after:{delay:4},side:{side:true},corner:{side:true,diagonal:true},
  sweep:{sweep:true},hesitate:{sweep:true,delay:30},fumble:{sweep:true,delay:30,miss:true},
  save:{sweep:true,delay:26,miss:true},seen:{sweep:true,delay:26,miss:true,lag:true}
};
// A short path is not a faster player. Keep the speed and stick tilt,
// leave the light off and do not trigger any noise maker on purpose.
function direct(p,diagonal,sweep){
  const base=p.timeline.find(q=>q.k===41179).i,rows=p.rows.slice(0,base+1),timeline=p.timeline.slice(0,base+1);
  const rest=rows.at(-1);let k=41179;
  const put=(n,x=0,z=0,turn=0,name='')=>{
    const r=structuredClone(rest);
    r.right.axes[2]=turn;r.left.axes.splice(2,2,f(x),f(z));
    while(n>0){
      const dt=Math.min(per,n);n-=dt;k+=dt;
      timeline.push({k,i:rows.length,label:n?'':name});rows.push({...structuredClone(r),n:dt});
    }
  };
  // Face north with a quarter turn to the left rather than turning
  // clockwise through south and west. Strafe to line up with the jamb.
  // A player can turn while moving. Ease the left stick around the
  // compass as the right one turns at its normal 90 degrees per second.
  // The direction across the floor stays NW. No change to stick length.
  const overlap=sweep?hz:0;
  if(sweep)for(let j=1;j<=overlap;j++){
    const a=(j/hz-1)*Math.PI/2,d=-.55/Math.SQRT2;
    put(1,d*(Math.cos(a)-Math.sin(a)),d*(Math.cos(a)+Math.sin(a)),-1,j===hz?'face-north':'');
  }
  else put(60,0,0,-1,'face-north');
  const slant=diagonal?90:0;
  if(slant)put(Math.round(slant*Math.SQRT2)-overlap,-.55/Math.SQRT2,-.55/Math.SQRT2,0,'angle');
  put(150-slant,-.55,0,0,'across');put(306-slant,0,-.55,0,'inside');
  put(96,.55,0,0,'stop');
  const corner=k;
  put(dawn-k);
  return {...p,labels:Object.fromEntries(timeline.filter(t=>t.label).map(t=>[t.label,t.k])),rows,timeline,corner};
}
export function route(mode,marks=[],spec=variants[mode]){
  assert(spec);const {delay=0,miss=false,open=false,sweep=false,side=sweep,diagonal=sweep,lag=false}=spec;
  const raw=approach('tomb');
  const p=side?direct(raw,diagonal,sweep):{...raw,corner:raw.labels['tomb-corner']};
  const stop=p.corner,start=stop-19,grab=start+delay,full=grab+15;
  const end=Math.min(dawn,stop+80);
  const cuts=[...new Set([...marks.filter(k=>k>split),...seq(stop-64,end)])].sort((a,b)=>a-b);
  const a=sample(p,cuts),{rows,timeline}=a;
  const rest=raw.rows.at(-1),home=rest.left.pos.map((x,j)=>x+off[j]);
  eq([a.hand,a.query.seed,rest.left.rot,timeline[packets-1].k,hash(rows.slice(0,packets))],
    ['left',1180,[0,0,0,1],split,secure]);
  // Start reaching before the prompt. Keep the outside grip on the
  // measured arc of the 36 cm leaf. The 201 mm finish is 1 mm beyond
  // the rule, not a change to the required travel. The last sample
  // short of it remains short. Let go and bring the hand back down.
  if(!open)for(const {k,i} of timeline){
    if(k<=stop-64||k>end)continue;
    const r=structuredClone(rows[i]);rows[i]=r;eq(r.n,1);
    const t=k-start,g=k-grab,back=clamp((k-full-3)/28);
    // A single position sample is 9 mm shallower along the pull. Keep
    // the glove on the same arc. Even the button releases are identical.
    const d=(w.pull+.001)*clamp(g/15)-(lag&&k===full?.009:0),wide=2*w.aside;
    const arc=wide-Math.sqrt(wide*wide-d*d);
    const dx=Math.max(0,stop-k+1)/hz+arc;
    const z=handle.grip[2]-h.ey+d;
    // The original player keeps using the right stick past the door.
    // Compensate for that rotation in the hand input, not the headset.
    const angle=side?0:-Math.min(98,Math.max(0,k-stop))*XR.turn.smooth*Math.PI/(180*hz);
    const c=Math.cos(angle),s=Math.sin(angle);
    const target=[c*dx-s*z,handle.grip[1],s*dx+c*z];
    const reach=clamp((t+45)/43);
    // On the late and missed attempts raise the glove clear of the
    // capture radius, then lower it. Only the first squeeze differs.
    if(delay>=15)target[1]+=.18*clamp((delay-4-t)/10);
    const point=mix(mix(home,target,reach),home,back);
    r.left.pos=point.map((x,j)=>f(x-off[j]));
    r.left.buttons[1]=+(g>=0&&g<=16||miss&&t>=0&&g< -2);
    const pitch=(-8-34*reach*(1-back))*Math.PI/360;
    r.head.splice(3,4,f(Math.sin(pitch)),0,0,f(Math.cos(pitch)));
  }
  eq(hash(rows.slice(0,packets)),secure);
  const input=rows.slice(packets).flatMap(({n,...a})=>Array(n).fill(hash(a)));
  eq(input.length,dawn-split);
  return {...a,watchShrine:true,mode,chase:false,commands:hash(rows),continuation:hash(input),
    door:{stop,start,grab,full,open,miss,side,diagonal,sweep,lag}};
}
// Keep route() unchanged for the historical split-point comparisons.
export const playable = (mode, marks=[]) => throughStorage(route(mode, marks));
export async function scout(api,mode,p=playable(mode)){
  const {play}=await import('./relay-replay.mjs');
  const a=await play(api,p),{summary:s,events,steps,frames}=a;
  const near=frames.filter(q=>q.k>split);
  const hand=near.filter((r,i)=>r.cur?.code==='H18'&&r.cur.mode==='in'&&
    (r.cur.held!==near[i-1]?.cur?.held||r.cur.spent!==near[i-1]?.cur?.spent||r.near!==near[i-1]?.near));
  const lines=hand.map(({k,x,z,near,cur})=>[k,+x.toFixed(4),+z.toFixed(4),near,cur.held,+cur.d.toFixed(4),cur.spent]);
  const change=a.observed.filter((q,i,v)=>q.k>split&&q.who[0][1]!==v[i-1].who[0][1]).map(q=>[q.k,q.who[0][1]]);
  console.log('Route',JSON.stringify({mode,door:p.door,offer:a.offers.find(k=>k>split),
    first:near.find(q=>q.cur?.code==='H18')?.k,lines,uses:s.uses.filter(t=>t[0]>split),changes:s.changes.filter(t=>t[0]>split),
    end:s.steps,won:a.publicResult.win,change,events:events.filter(r=>r.step>split&&r.type!=='aware'),
    pos:steps.at(-1).slice(0,2),body:s.body,rules:s.rules}));
  return a;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {engine}=await import('./dock-throw-replay.mjs'),{api}=await engine();
  for(const m of process.argv.slice(2)){
    const a=await scout(api,m);
    if(m!=='seen' && m!=='save')continue;
    const late=m==='seen';
    const found=a.events.filter(e=>e.type==='found'&&e.hide==='H18');
    eq(a.summary.uses.filter(([k])=>k>split),[[late?41701:41700,'free']]);
    eq(a.summary.changes.slice(-2).map(([k,,phase])=>[k,phase]),
      [[late?41716:41701,'entering'],[late?41791:41776,'hidden']]);
    eq(found.map(e=>[e.who,e.how]),late?[['statue','saw you get in']]:[]);
    eq(a.publicResult.win,!late);
    eq(a.publicResult.jobsFixed,3);
    if(late)eq(a.publicResult.caughtBy,'statue');
  }
}
