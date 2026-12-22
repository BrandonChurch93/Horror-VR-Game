// R600 job 458. Offline gesture rehearsal for H13 (the sheeted scaffold), after tools/lib/court-crate.mjs:
// the same Touch Plus reader, XR source, body and night; not the renderer.
// Fixed controller rows from the title. No position is fed back from the simulation.
// node tools/lib/court-scaffold.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {map,hz,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {tape,run} from './court-crate.mjs';

const f=Math.fround,d=Math.PI/180,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const eq=assert.deepEqual,clean=a=>JSON.parse(JSON.stringify(a));
export const seeds=[24,21];
const {way:W}=XR,H=map.hides.find(h=>h.code==='H13');
// Where the fixed walk turns (map x, y): through the middle of the office door, north-west across the court
// to the clear lane at y 33.6, west along it, north to the line of the way in of H13, and west to stand
// 10 cm east of that way in. Every leg is clear of the walking grid by 0.2 m to each side (MEASURED, Dec 22).
const via=[["door",18,37.5],["court",11,33.6],["lane",4.4,33.6],["line",4.2,31.5],["stand",3.35,31.5]];
// The beats to hold for, in body steps (step = 60 t + 15): the Statue of each night.
const hold={24:[["leaves",3435],["clear",3495],["behind",3795],["stops",3975]],
  21:[["comes",7395],["arrives",7515],["stands",7875],["end",7935]]};
const marks={24:[57,58,63,66],21:[123,125,131,132]};
const EXPECT={
  21:{
    tape:"61e8077d65eb307f4dafa4068365656b44027f8c97a68e3542efd4010c5f87b8",
    rows:174,
    stand:[3334,31500],
    look:1.570902,
    labels:{"enter":0,"title":0,"start":0,"ready":1,"dark":2,"door-turn":3,"door":154,"court-turn":175,"court":416,"lane-turn":436,"lane":635,"line-turn":692,"line":756,"stand-turn":812,"stand":839,"align":840,"reach":859,"take":860,"half":865,"under":870,"pull":871,"let":872,"inside":956,"comes":7395,"arrives":7515,"stands":7875,"end":7935},
    reach:[3334,31500,1.570902,"H13"],
    legs:[["door",[18001,37500],[18001,37500]],["court",[11012,33607],[11012,33607]],["lane",[4412,33600],[4412,33600]],["line",[4201,31511],[4201,31511]],["stand",[3334,31500],[3334,31500]]],
    take:["H13","soft",true,[2.8,1.05,31.32],[0,0,1]],
    under:[true,199,0],
    pull:[1,"H13"],
    steps:7935,
    t:132,
    result:null,
    offer:733,
    uses:[[871,"free"]],
    changes:[[886,14.75,"entering"],[961,16,"hidden"]],
    warning:50,
    footsteps:49,
    hidden:[1500,31500,"hidden",1],
    dark:true,
    knows:[-1],
    modes:["patrol"],
    woke:50,
    others:[["lamp",false],["listener",false]],
    noise:[[0.25,"walk",9],[16,null,2.5]],
    events:[[16,"hide","H13",null],[50,"wake","statue",null],[50,"aware","statue",false],[114,"aware","statue",false]],
    samples:[[7380,123,"hidden","patrol",[7936,30013]],[7500,125,"hidden","patrol",[6450,31550]],[7860,131,"hidden","patrol",[6450,31550]],[7920,132,"hidden","patrol",[6450,31550]]],
    moving:29,
    first:[55,[8550,34250]],
    near:[125,[6450,31550],4950],
    body:"390625b330d753c2beed9b44f2b9900bf1d0e2b89c5c39a709553c75e1c66355",
    rules:"16464fc412ec5c50a2230a2a21af9b7e42e2322e9d3423d5e47f7858eae596c5"
  },
  24:{
    tape:"74e1147f7bbbc950d108c5325442adbd03bf873c132cbf79d6e5ca2cdaa08bfa",
    rows:108,
    stand:[3334,31500],
    look:1.570902,
    labels:{"enter":0,"title":0,"start":0,"ready":1,"dark":2,"door-turn":3,"door":154,"court-turn":175,"court":416,"lane-turn":436,"lane":635,"line-turn":692,"line":756,"stand-turn":812,"stand":839,"align":840,"reach":859,"take":860,"half":865,"under":870,"pull":871,"let":872,"inside":956,"leaves":3435,"clear":3495,"behind":3795,"stops":3975},
    reach:[3334,31500,1.570902,"H13"],
    legs:[["door",[18001,37500],[18001,37500]],["court",[11012,33607],[11012,33607]],["lane",[4412,33600],[4412,33600]],["line",[4201,31511],[4201,31511]],["stand",[3334,31500],[3334,31500]]],
    take:["H13","soft",true,[2.8,1.05,31.32],[0,0,1]],
    under:[true,199,0],
    pull:[1,"H13"],
    steps:3975,
    t:66,
    result:null,
    offer:733,
    uses:[[871,"free"]],
    changes:[[886,14.75,"entering"],[961,16,"hidden"]],
    warning:50,
    footsteps:49,
    hidden:[1500,31500,"hidden",1],
    dark:true,
    knows:[-1],
    modes:["patrol"],
    woke:50,
    others:[["lamp",false],["listener",false]],
    noise:[[0.25,"walk",9],[16,null,2.5]],
    events:[[16,"hide","H13",null],[50,"wake","statue",null],[50,"aware","statue",false]],
    samples:[[3420,57,"hidden","patrol",[8106,31925]],[3480,58,"hidden","patrol",[7885,30767]],[3780,63,"hidden","patrol",[3027,28069]],[3960,66,"hidden","patrol",[450,26750]]],
    moving:43,
    first:[55,[8550,34250]],
    near:[63.5,[2444,27945],3678],
    body:"c969bca689eb780dec95805f6f7a81ac922e1d40adc288f773b937e3760a38d3",
    rules:"58aa71b1fe2e230cdcb3a5b73c49b3ed771b7142a2371ac2e7ab386f50e0b603"
  }
};
export function route(seed,sampled=false){
  assert(seeds.includes(seed));
  const {send,to,pull,...p}=tape(seed),places={};
  eq([map.start.x,map.start.y,H.kind,H.x,H.y,H.ex,H.ey,W.in,W.aside,W.high,W.pull],
    [23,37.4,"soft",1.5,31.5,3.25,31.5,.45,.18,1.05,.2]);
  const door=map.doors.find(p=>p.code==="D20");
  let yaw=Math.atan2(map.start.x-door.x,map.start.y-door.y),at=[map.start.x,map.start.y];
  const rate=d*XR.turn.smooth/hz,stride=rules.player.walk/hz;
  // The right stick turns the rig about the head, the body stands; then one still step.
  const face=(want,label)=>{
    const by=wrap(want-yaw),n=Math.max(1,Math.ceil(Math.abs(by)/rate)),stick=f(-by/(n*rate));
    if(Math.abs(by)<1e-3)return;          // under a thousandth of a radian: the stick cannot turn so little, and need not
    assert(Math.abs(stick)>XR.stick.dead&&Math.abs(stick)<=1,label);
    send(n,label,{stick});send(1);yaw-=n*stick*rate;
  };
  // Predict where each level walk ends from the frames sent, as court-crate.mjs does.
  for(const [label,x,y] of via){
    const dx=x-at[0],dy=y-at[1],n=Math.round(Math.hypot(dx,dy)/stride);
    face(Math.atan2(-dx,-dy),label+"-turn");
    send(n,label,{axes:[0,-1]});
    at=[at[0]-n*stride*Math.sin(yaw),at[1]-n*stride*Math.cos(yaw)];places[label]=[...at,yaw];
  }
  face(Math.atan2(-(H.x-at[0]),-(H.y-at[1])),"align");
  const stand=[...at],look=yaw,c=Math.cos(yaw),s=Math.sin(yaw);
  // The edge of a soft spot (src/xr/way.js, edgeOf): `in` from the way in toward the spot, `aside` to the
  // right of one who faces it, and drawn `pull` to the left. In the headset floor space of the rig at `stand`.
  const len=Math.hypot(H.ex-H.x,H.ey-H.y),o=[(H.ex-H.x)/len,(H.ey-H.y)/len],l=[-o[1],o[0]];
  const grip=mm=>{
    const x=H.ex-o[0]*W.in+l[0]*(mm/1000-W.aside)-stand[0],y=H.ey-o[1]*W.in+l[1]*(mm/1000-W.aside)-stand[1];
    return [c*x-s*y,W.high,s*x+c*y];
  };
  const slide=pull(grip);
  for(const [label,end] of hold[seed]){
    // Split one neutral wait for the nearest passing point on 24.
    // On 21 keep the same idle pose to the walking scout's 135 s.
    if(sampled&&seed===24&&label==='stops'){
      to(3825,'nearest');to(3855,'away');
    }
    to(end,label);
  }
  if(sampled&&seed===21)to(8115,'last');
  return {...p,cover:'H13',places,stand,look,slide,commands:hash(p.rows)};
}

// The grip closes at the edge, is drawn 199 mm (no use yet) and 201 mm (one use). The body and the
// Statue of the night are compared with what was measured, not with a pose. strict false: measure only.
export async function check(seed,strict=true){
  const plan=route(seed),{api}=await engine(),v=run(api,plan);
  const {frames,summary:s,beats}=v,mm=x=>Math.round(1000*x);
  const at=label=>frames.find(r=>r.label===label),on=label=>frames.find(r=>r.k===plan.labels[label]);
  const samples=beats.filter(q=>marks[seed].includes(q.t)).map(q=>[q.step,q.t,q.phase,q.mode,q.at.map(mm)]);
  const moved=beats.filter((q,i)=>i&&q.awake&&Math.hypot(q.at[0]-beats[i-1].at[0],q.at[1]-beats[i-1].at[1])>.05&&Math.hypot(q.at[0]-H.x,q.at[1]-H.y)<8);
  const near=moved.reduce((a,q)=>!a||Math.hypot(a.at[0]-H.x,a.at[1]-H.y)>Math.hypot(q.at[0]-H.x,q.at[1]-H.y)?q:a,null);
  const got=clean({tape:plan.commands,rows:plan.rows.length,stand:plan.stand.map(mm),look:+plan.look.toFixed(6),labels:plan.labels,
    reach:[mm(at("reach").x),mm(at("reach").z),+at("reach").yaw.toFixed(6),at("reach").focus],
    legs:via.map(([label])=>[label,plan.places[label].slice(0,2).map(mm),[mm(on(label).x),mm(on(label).z)]]),
    take:[at("take").cur?.code,at("take").cur?.kind,at("take").cur?.held,at("take").cur?.rest,at("take").cur?.way],
    under:[at("under").cur?.held,mm(at("under").cur?.d??-1),at("under").pulses],pull:[at("pull").pulses,at("pull").last?.code],
    steps:s.steps,t:s.t,result:s.result&&[s.result.reason,s.result.caughtBy,s.result.endT],offer:s.offer,uses:s.uses,changes:s.changes,warning:s.warning??null,footsteps:s.footsteps,
    hidden:[mm(frames.at(-1).x),mm(frames.at(-1).z),frames.at(-1).phase,frames.at(-1).pulses],
    dark:frames.filter(t=>t.k>=2).every(t=>!t.torch&&!t.tablet),knows:[...new Set(beats.map(q=>q.knows))],
    modes:[...new Set(beats.filter(q=>q.awake).map(q=>q.mode))],woke:beats.find(q=>q.awake)?.t,others:beats.at(-1).others,
    noise:beats.filter(q=>q.noise?.length).map(q=>[q.t,q.noise[0].what,q.noise[0].r]).filter((q,i,a)=>!i||q[1]!==a[i-1][1]).slice(0,6),
    events:v.events.filter(e=>e.type!=="break").slice(0,8).map(e=>[e.t,e.type,e.hide??e.who??null,e.seen??null]),
    samples,moving:moved.length,first:moved[0]&&[moved[0].t,moved[0].at.map(mm)],near:near&&[near.t,near.at.map(mm),mm(Math.hypot(near.at[0]-H.x,near.at[1]-H.y))],
    body:s.body,rules:s.rules});
  if(!strict)return {got,v};
  eq([s.result,got.dark,got.knows,got.modes],[null,true,[-1],["patrol"]]);
  eq([s.uses.length,s.uses[0][1],s.uses[0][0],s.changes.map(c=>c[2])],[1,"free",plan.slide,["entering","hidden"]]);
  eq(got.reach.slice(0,2),got.stand);eq(got.reach[3],"H13");
  eq([got.take.slice(0,3),got.under[0],got.under[2],got.pull],[["H13","soft",true],true,0,[1,"H13"]]);
  eq(samples.map(q=>[q[1],q[2],q[3]]),marks[seed].map(t=>[t,"hidden","patrol"]));
  eq(got,EXPECT[seed]);
  const p=route(seed,true),extra=run(api,p);
  eq(extra.steps.slice(0,v.steps.length),v.steps);
  eq(extra.beats.slice(0,v.beats.length),v.beats);
  assert(extra.frames.slice(-3).every(r=>r.phase==='hidden'&&!r.torch&&!r.tablet));
  eq(extra.summary.result,null);
  const final=extra.beats.at(-1);
  eq([final.t,final.knows,final.mode],[seed===24?66:135,-1,'patrol']);
  return {got,extended:{tape:p.commands,steps:extra.steps.length,rows:p.rows.length,t:final.t}};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  for(const seed of seeds)console.log('Scaffold controller verified',seed,JSON.stringify(await check(seed)));
}
