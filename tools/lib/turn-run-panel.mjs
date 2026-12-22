// R588. A finger reaches the cap before the next rules callback.
// Use the cap at rest, not the spring, the drawn ring or the lamp.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Euler,Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {dt,hz,per,hash,map,rules} from './listener-walk.mjs';
import {initial,near} from './return-xr-trace.mjs';
import {stop,eye} from './turn-run-route.mjs';

const eq=assert.deepEqual,J=map.jobs.find(j=>j.code==='J11');
const office=JSON.parse(readFileSync(new URL('../../data/rooms/office.json',import.meta.url)));
const [button]=office.own_things.find(o=>o.code===J.code).move;
eq(button,{axis:'z',body:'recorder_restart',from:0,grip:[0,0,.02],kind:'slide',to:-.002});
const [impact,last]=stop.long,contact=33506;
eq([J.room,J.secs,J.loud,XR.fix.in,last,impact],['office',8,false,.006,33511,558.5]);
const old=[{code:'J3',room:'workshop',brokeAt:30,fixedAt:222.75,worked:5,secs:5,loud:false},
  {code:'J6',room:'armour',brokeAt:285.25,fixedAt:343.5,worked:4,secs:4,loud:false}];

// Could a head turn ALONE fit the two targets? Freeze the recorded
// midpoint, ring and posed head. With the parallel square views used in
// turnProjection and promptSpace, every ray is at most atan(sqrt(2))
// from forward, even in a corner. Allow either eye to move anywhere
// within half the IPD. Inflate each enclosing sphere by that amount
// before taking the tangent angle. This even allows the two rays to
// start from different eyes. It says nothing about leaning, reframing
// after moving the creature, or a different headset's fields of view.
const statue=buildCreatures(map,rules).rigs[0];
const shape=statue.shapes.find(s=>s.on===statue.head);
eq(shape.at,[0,0,0]);
export function targets(r){
  const {head:h,meter,recorder:{panel:q}}=r,[name,m]=meter.bones[2];
  const a=q.parts[0],deg=180/Math.PI,offset=h.eyesApart/2;
  eq([name,r.views,r.phase,a.ring,a.looks],['head',2,'night',true,[0,0,1]]);
  near(h.eyesApart,.063,3e-7,'emulator eye spacing');
  const axes=[0,4,8].map((i,j)=>new Vector3().fromArray(m,i).multiplyScalar(shape.ball[j]));
  // Bound the squared radius of the ellipsoid by the largest absolute
  // row sum of its Gram matrix. This also permits scale in the joint.
  const radius=Math.sqrt(Math.max(...axes.map(x=>axes.reduce((s,y)=>s+Math.abs(x.dot(y)),0))));
  const wire=q.ringR+XR.fix.ring;
  const head=new Vector3().fromArray(m,12).sub(h),ring=new Vector3(...a.face).sub(h);
  const half=(v,size)=>{
    assert(size>0&&v.length()>offset+size);
    return Math.asin((offset+size)/v.length())*deg;
  };
  const axis=head.angleTo(ring)*deg,diagonal=2*Math.atan(Math.SQRT2)*deg;
  const headHalf=half(head,radius),ringHalf=half(ring,wire);
  const lower=axis-headHalf-ringHalf,excess=lower-diagonal;
  assert(excess>0,'cannot rule out simultaneous view at '+r.game.steps);
  return {axis,diagonal,offset,radius,wire,headHalf,ringHalf,lower,excess};
}

// For the last three free pictures check the board against both lenses.
// Bound the ring with a box including the thickness of the wire. Compare
// projected rectangles, not the axial distance between board and cap.
// This does not test legibility or whether a glove obscures the button.
export function promptSpace(r){
  const {head:h,board:b,inside,recorder:{panel:q}}=r;
  const a=q.parts[0],rad=Math.PI/180;
  eq([r.phase,r.lines,r.prompt,b.fits,b.small,inside.length],
    ['night',['Hold the recorder button until the timer ends (8.0 s)'],
     'Hold the recorder button until the timer ends (8.0 s)',true,1,2]);
  eq([a.ring,a.looks,a.measured,a.lift],[true,[0,0,1],true,0]);
  near(q.ringR,a.across+XR.fix.ringGap,1e-6,'measured Restart ring');
  const rotation=new Euler(h.pitch*rad,h.yaw*rad,h.roll*rad,'YXZ');
  const inverse=new Euler(-h.pitch*rad,-h.yaw*rad,-h.roll*rad,'ZXY');
  const R=q.ringR+XR.fix.ring,S=[-1,1];
  const board=S.flatMap(u=>S.map(v=>new Vector3(u*b.wide/2,v*b.high/2,0)
    .applyAxisAngle(new Vector3(0,1,0),b.yaw).add(b)));
  const ring=S.flatMap(u=>S.flatMap(v=>S.map(w=>new Vector3(u*R,v*R,w*XR.fix.ring)
    .add(new Vector3(...a.face)))));
  return inside.map((reading,i)=>{
    const pos=new Vector3((i-.5)*h.eyesApart,0,0).applyEuler(rotation).add(h);
    const rect=points=>{
      const xy=points.map(p=>{
        const {x,y,z}=p.clone().sub(pos).applyEuler(inverse);
        assert(z<0);return [(1-x/z)/2,(1+y/z)/2];
      });
      const dim=j=>[Math.min(...xy.map(v=>v[j])),Math.max(...xy.map(v=>v[j]))];
      const edges=[...dim(0),...dim(1)];
      assert(edges.every(v=>v>=0&&v<=1));return edges;
    };
    const bounds=rect(board),cap=rect(ring);
    eq([reading.ahead,reading.whole],[true,true]);
    eq(bounds.map(x=>Math.round(x*1000)/1000),[...reading.across,...reading.down]);
    const gap=(cap[2]-bounds[3])*eye;
    assert(gap>0,'instruction touches the recorder ring');
    return {bounds,cap,gap};
  });
}

export function recorder(v,p,ref){
  const early=p.name==='short',work=[],samples=[],requests=[],before=v.log[p.cut-1].recorder.feed;
  const entry=p.labels['end-desk'];
  eq([entry,ref.panel.length],[33403,early?0:19]);
  for(const b of v.beats.slice(initial)){
    const t=b.witness.t,paid=t===impact,id='outage '+t;
    const q=b.recorder,j=q.job;
    eq([q.blind,j.code,j.brokeAt,j.fixedAt,j.prog,j.secs,q.office],
      [true,'J11',532.25,-1,paid?dt:0,J.secs,1],id);
    eq([b.input.tablet,b.climate.tablet,b.input.fix],[false,false,paid?2:-1],id);
    eq(b.jobs,[['J3',222.75],['J6',343.5],['J11',-1]],id);
    eq(b.sounds.filter(a=>a.what==='fault'),[{what:'fault',job:J.code,x:J.x,z:J.y}],id);
    eq(b.events.filter(e=>e.type==='fixed'),[],id);
    if(paid)work.push([b.step,t,j.prog]);
  }
  eq(work,early?[]:[[last-1,impact,dt]]);
  for(const r of v.log.slice(p.cut,v.interruption.i+1)){
    const k=r.game.steps,t=r.t,id='panel '+k,paid=k===last;
    const {panel:q,hand,grips,signal,feed}=r.recorder;
    eq([r.game.tablet,feed],[false,before],id);
    const job={code:'J11',room:'office',brokeAt:532.25,fixedAt:-1,worked:paid?dt:0,secs:8,loud:false};
    eq(r.alerts,[...old,job],id);
    assert(['#400000','#ff2a1a'].includes(signal.set),id+' red only');
    if(r.prompt?.includes('Restart')||r.prompt?.includes('recorder'))
      requests.push([k,r.prompt,r.inside.map(e=>e.whole)]);
    if(k<entry){eq([q.pressed,q.use],[-1,false],id);continue;}
    const b=q.parts[0],f=ref.panel[samples.length],down=k>=contact;
    eq([q.real,q.drawn,b.body,b.kind,b.back,q.broken],
      [true,false,'recorder_restart@J11','button',true,true],id);
    eq(grips.map(g=>[g.body,g.value]),[[b.body,b.value]],id+' linked cap');
    // From the first paid tick the cap itself can have moved. Its
    // face follows the real slide; the pressure threshold stays put.
    eq(b.face,grips[0].at,id+' moving cap');
    eq(b.face.slice(0,2),[25.4,1.25],id+' horizontal axis');
    near(b.face[2],36.2+b.value,1e-9,id+' linked slide');
    near(b.push,-b.value,1e-9,id+' travel from rest');
    eq([q.target,q.share],[job.worked/J.secs,job.worked/J.secs],id+' credited share');
    const vals=[k,t,hand.tip,b.fromRest,q.pressed,q.use,job.worked,q.broken,signal.set];
    eq(vals,[f.k,f.t,f.tip,f.depth,f.pressed,f.use,f.worked,f.broken,f.signal],id+' reference');
    // The replay (sentry-xr-play) always draws at alpha 0, even on its
    // final step. game.frame stops interpolating as it enters 'caught'.
    // The cap travels to its stop in secs - dt; credit uses the full
    // secs. Neither drawn position changes the fingertip test above.
    eq([r.phase,f.value,grips[0].inTurn],[paid?'caught':'night',button.from,true],id+' replay at rest');
    const wanted=job.worked/(J.secs-dt),elapsed=(k-v.log[r.i-1].game.steps)/hz;
    assert(wanted<=elapsed/rules.stage.move.trip,id+' spring travel');
    eq([b.local,grips[0].progress,b.value],[wanted,wanted,button.from+(button.to-button.from)*wanted],id+' drawn cap');
    eq([f.blind,q.pressed,q.use],[true,down?0:-1,down],id);
    if(k>=contact-1){
      eq([r.controls.left.buttons,r.controls.right.buttons],Array(2).fill(Array(7).fill(0)));
      eq([r.game.pace,...r.controls.left.axes.slice(2),...r.controls.right.axes.slice(2)],['still',0,0,0,0]);
      near(b.fromRest,36.2-hand.tip[2],1e-9,id+' rest plane');
      near(b.side,Math.hypot(25.4-hand.tip[0],1.25-hand.tip[1]),1e-9,id+' finger offset');
      eq(b.side<=XR.fix.press&&b.fromRest>=XR.fix.in&&b.fromRest<=XR.fix.through,down,id+' fingertip');
      eq(r.wish.use,false,id+' no trigger fallback');
      near(b.fromRest,down?.010021:-.024979,1e-6,id+' depth');
    }
    samples.push({k,t,tip:hand.tip,depth:b.fromRest,value:b.value,replay:f.value,slide:b.local,pressed:q.pressed,
      use:q.use,worked:job.worked,signal:signal.set,prompt:r.prompt,whole:r.inside?.map(e=>e.whole)??null,
      view:k>=contact-1&&k<last?promptSpace(r):null,
      separation:k>=contact-1&&k<last?targets(r):null});
  }
  eq(samples.length,ref.panel.length);
  const active=samples.filter(s=>s.use);
  eq(active.map(s=>[s.k,s.t,s.worked]),early?[]:[
    [contact,impact-dt,0],[last-1,impact-dt,0],[last,impact,dt]]);
  if(!early){
    const live=samples.slice(-4);
    eq(live.map(s=>s.k),[33505,33506,33510,33511]);
    eq(live[1].tip,live[2].tip);eq(live[1].tip,live[3].tip);
    for(const s of live.slice(0,3))eq(s.whole,[true,true]);
    for(const k of [contact,last-1,last]){
      const r=v.log.find(q=>q.game.steps===k);
      eq([r.phase,r.intent.use],[k===last?'caught':'night',true]);
    }
    eq(v.beats.at(-1).step,(Math.floor((contact-1)/per)+1)*per);
  }
  const h=v.interruption,report=v.log.at(-1).reports[0];
  eq([v.beats.at(-1).caught,h.result.faultsAtEnd,h.result.jobsFixed],[early?'idle':'fix',['J11'],2]);
  eq(v.log.at(-1).title[1],report.line);
  eq(report.line,'Night 1: The Statue caught you at '+report.clock+', with 2 of 3 faults fixed.');
  return {work,credited:work.at(-1)?.[2]??0,required:J.secs,threshold:XR.fix.in,
    contact:active[0]?.k??null,gap:early?null:(last-contact)/hz,samples:samples.length,
    digest:hash(samples),before,requests,final:samples.slice(-4),report:report.line};
}
