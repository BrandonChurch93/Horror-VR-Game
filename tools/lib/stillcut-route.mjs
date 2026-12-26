// R735. The guard's hands and headset move together. The H6 controller
// tape, controller-to-grip transforms, and title input are real inputs;
// the route never puts a body at a test location or edits a night.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,per,hz,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {grip} from './crosshand-live.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {attempt,travel,first} from './regrip-route.mjs';
import {verify,lastSafe,lastInside} from './regrip-play.mjs';
import {playCover} from './earpiece-replay.mjs';
import {modules,visit,reference} from './regrip-room.mjs';
import {calibrated} from './stillcut-source.mjs';

const eq=assert.deepStrictEqual,f=Math.fround,eye=rules.hand.eye;
const run=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const dense=run(23910,24076);
eq([hz,per,eye,XR.way.grip,XR.way.pull],[60,15,1.62,.14,.2]);
// The first value is the physical local-floor eye at the title. The
// second is a change of posture over the second after the phone repair.
// These are test inputs, not measurements of the player or a headset.
export const heights={
  level:[eye,0],lower:[eye,-.12],higher:[eye,.12],
  seatLow:[1.20,0],seatHigh:[1.35,0],lean:[1.20,-.08]
};
export const early=lastInside+1,instant=24060,latest=24075;
export const ages=[0,1,2,3,4,5,6,7,8,9,10,12,17,18,19,22,82,84,85];
export const lines={
  heights:Object.keys(heights).map(profile=>[instant,profile]),
  inFlight:Object.keys(heights).filter(p=>p!=='level').map(profile=>[early,profile]),
  timing:[early,24015,24030,24045,24061,latest].map(k=>[k,'level']),
  controls:[[lastSafe+1,'level'],[lastInside,'level'],[first,'level','wait'],[first,'level','open'],[first,'level','short'],
    [first,'level','pull','beam'],[lastSafe,'level','pull','beam'],
    [lastSafe,'level','pull','run'],[lastSafe,'level','pull','sneak']]
};

const yOf=q=>[q.head[1],q.left.pos[1],q.right.pos[1]];
function atHeight(stock,profile){
  assert(Object.hasOwn(heights,profile));
  const [start,rise]=heights[profile],seated=start!==eye,t0=stock.labels.afterCall;
  const seat=seated?eye-f(start):0;
  assert(seat>=0&&seat<XR.seat.most);
  // Split only the idle second. Preserve every button, ray rotation,
  // head angle, horizontal coordinate and duration of the full route.
  const tape=rise?markPackets(stock,run(t0+1,t0+hz)):stock;
  eq([t0,tape.labels.lookNorth,tape.labels.stopH6],[21707,21767,21873]);
  const minima=[Infinity,Infinity,Infinity],offsets=[];
  const rows=tape.rows.map((source,i)=>{
    const {k}=tape.timeline[i],q=structuredClone(source);
    const d=start-eye+rise*Math.min(1,Math.max(0,(k-t0)/hz));
    const ys=yOf(source),shifted=ys.map(y=>f(y+d));
    // Untouched reference packets stay byte identical, including any
    // target-ray coordinates generated in double precision.
    if(d)[q.head[1],q.left.pos[1],q.right.pos[1]]=shifted;
    yOf(q).forEach((y,j)=>{
      assert(y>0&&Math.abs(y-ys[j]-d)<1e-6);
      minima[j]=Math.min(minima[j],y);
    });
    for(const side of ['left','right']){
      const prev=grip(source[side],side),now=grip(q[side],side);
      eq([now[0],now[2]],[prev[0],prev[2]]);
      assert(Math.abs(now[1]-prev[1]-d)<1e-6);
    }
    if(k>t0&&k<=t0+hz)offsets.push([k,d]);
    return q;
  });
  if(rise)eq(offsets.map(x=>x[0]),run(t0+1,t0+hz));
  const mode=seated?'seated':'standing',query=seated?{...tape.query,xrseat:mode}:tape.query;
  const plan={...tape,rows,commands:hash(rows),query};
  if(profile==='level')eq(plan.commands,stock.commands);
  const k=plan.opts.k;
  eq([travel(plan,21904),travel(plan,k)],[199,travel(stock,k)]);
  return {plan,info:{profile,mode,start,rise,seat,minima,offsets:hash(offsets),source:stock.commands}};
}

// A moved right hand changes the measured flashlight height (input.fh)
// even with the lamp off. Require the entire unmodified event log except
// that one field, then check the new log, INCLUDING fh, in the real game.
function compare(a,b,info){
  const clean=l=>l.map(q=>{
    const {fh,...input}=q.input;
    return {...q,input};
  });
  eq([hash(b.steps),hash(clean(b.beats)),hash(b.events),b.summary.result,b.summary.uses],
    [hash(a.steps),hash(clean(a.beats)),hash(a.events),a.summary.result,a.summary.uses]);
  let changed=0,max=0;
  for(const [j,row] of a.beats.entries()){
    const old=row.input.fh,now=b.beats[j].input.fh;
    if(old===now)continue;
    const delta=Math.abs(old-now);
    assert(Number.isFinite(delta)&&delta<=Math.abs(info.rise)+1e-5);
    if(row.step<=a.plan.labels.afterCall)assert(delta<1e-5);
    changed++;max=Math.max(max,delta);
  }
  return {changed,max,events:hash(a.events),shared:hash(clean(a.beats))};
}
export async function route(lib,line,refs=new Map()){
  const [k,profile,action='pull',path]=line;
  const raw=attempt(action,k),stock=k===first?raw:markPackets(raw,dense);
  const rawPlay=await playCover(lib.api,stock),ref=verify(rawPlay);
  if(path&&!refs.has(path))refs.set(path,await reference(lib.api,path));
  const {plan,info}=atHeight(stock,profile);
  const pose=profile==='level'?rawPlay:await (await calibrated())(lib.api,{
    ...plan,physicalPrefix:hash(plan.rows.slice(0,553))
  });
  info.comparison=compare(rawPlay,pose,info);
  info.originalRules=ref.rules;
  ref.rules=pose.summary.rules;
  return {plan,info,ref,keep:refs.get(path)};
}
export async function play(lib,job,watch,loop=visit){
  const {plan,info,ref,keep}=job,prev=XR.seat.mode,hashBefore=hash(plan.rows);
  const gripped=[];
  try{
    const verdict=await loop(lib,plan,ref,keep?.plan,keep?.control,ctx=>{
      const {state:s,row}=ctx,t=s.game.steps,settings=s.settings.seat;
      eq([settings.mode,settings.by,settings.head],[info.mode,info.seat,info.seat?f(info.start):null]);
      eq([s.counts.liftsSeen,s.counts.seatsSeen],[0,0]);
      if((ctx.serial??1)===1&&ctx.age===null&&[plan.opts.k-6,plan.opts.k].includes(t)){
        const cur=s.way.cur;
        if(plan.mode==='pull')assert(cur.held);
        const [x,y,z]=grip(row.left,'left'),a=s.rig.yaw*Math.PI/180,c=Math.cos(a),n=Math.sin(a);
        const at=[s.rig.x+c*x+n*z,s.rig.y+y,s.rig.z-n*x+c*z];
        const dist=Math.hypot(...at.map((v,i)=>v-cur.handle[i]));
        eq([cur.code,cur.mode,s.game.phase,s.body.crouched],['H6','in','free',false]);
        if(t===plan.opts.k-6&&plan.mode==='pull')assert(dist<=XR.way.grip);
        gripped.push({t,eye:s.head.y,at,handle:cur.handle,dist,held:cur.held,spent:cur.spent});
      }
      watch?.(ctx);
    });
    eq([hashBefore,hash(plan.rows)],[plan.commands,plan.commands]);
    if(plan.opts.k>=dense[0]+6)eq(gripped.length,2);
    return {info,gripped,verdict};
  }finally{XR.seat.mode=prev;}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const lib=await modules(),out=[];
  for(const line of lines.heights){
    const a=await route(lib,line),f=[];
    const v=await play(lib,a,({state:s,age})=>{
      if(age===null&&s.game.steps<instant||age!==null&&age>2)return;
      f.push([age,s.head.y,s.rig.x,s.rig.y,s.rig.z,s.body.lift,s.veil.dark]);
    });
    console.log('Profile',line[1],JSON.stringify([v.gripped,f]));
    out.push(v);
  }
  eq(new Set(out.map(r=>r.info.comparison.shared)).size,1);
  eq(new Set(out.map(r=>r.info.originalRules)).size,1);
  eq(new Set(out.map(r=>r.verdict.body)).size,1);
  console.log('Heights',hash(out));
}
