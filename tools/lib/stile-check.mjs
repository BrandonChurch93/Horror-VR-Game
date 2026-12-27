// R786. A title-start controller comparison. Run from the repo root:
// node tools/lib/stile-check.mjs both spring|night|interrupt|range
// A and B use exactly the same input. Stock and C need their own reach:
// compare the player's steps and the night's answers, not unlike poses.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {XR} from '../../src/xr/numbers.js';
import {hz,per,hash} from './listener-walk.mjs';
import {seed} from './swivel-input.mjs';
import {visit,grip,stall} from './bin-route.mjs';
import {run} from './tins-route.mjs';
import {bench} from './stile-room.mjs';
import {target,advance,reach,pivot,rail,radius,proud,crack,width,fittings,forward,extension} from './stile-pull.mjs';
import {survey,mm,near,testMesh} from './stile-contact.mjs';

const eq=assert.deepStrictEqual,W=XR.way,back=W.pull/(W.back*hz),V=(...a)=>new T.Vector3(...a);
eq([seed,hz,per,W.grip,W.hold,W.pull,W.back,mm(advance),stall.code],[19,60,15,.14,.3,.2,.4,174,'H23']);
eq([mm(extension),mm(grip[2]-forward[2])],[38,212]);
const rows=(lo,hi)=>Array.from({length:Math.max(0,hi-lo+1)},(_,i)=>lo+i);
const stamp=(r,e)=>r.beats.flatMap(b=>b.told.filter(t=>t.type===e).map(t=>[b.step,t]));
const modeNames=['full','short','again','lost','fresh','miss'];
const limit=200;

// No feedback from a previous game. Supply the new closing at the
// expected spring position even if the actual door fails to return.
function drive(key,hand,travel,arc,mode,aim){
  assert(modeNames.includes(mode));
  const pull=['again','short'].includes(mode)?199:limit;
  const p=visit(key,hand,{travel,arc,pull,aim}),{marks:m,rows:pad}=p;
  let k=0,grab;
  for(let j=2;j<pad.length;j++){
    k+=pad[j].n;if(k===m.grab)grab=j;
  }
  eq(k,m.end);
  const end=grab+13;
  eq(pad.slice(grab,end+2).map(r=>[r.n,r.left.buttons[1]]),[...rows(1,14).map(()=>[1,1]),[1,0]]);
  const lost=['lost','fresh'].includes(mode),again=['again','fresh'].includes(mode);
  if(mode==='miss')pad[grab].lostGrip=true;
  if(lost)pad[end].lostGrip=true;
  const input=pad[grab],rot=new T.Euler().setFromQuaternion(new T.Quaternion(...input.head.slice(3)),'YXZ');
  function edge(d,closed){
    const r=structuredClone(input);
    const offset=V(arc?reach(d):0,0,d).applyAxisAngle(V(0,1,0),rot.y);
    r.left.pos=offset.add(V(...r.left.pos)).toArray();r.left.buttons[1]=Number(closed);
    return r;
  }
  // After missing a pose at 200, the next two reports are VALID but
  // the pad is still closed. Neither may take the latch. Then open.
  const extra=[];
  if(lost)extra.push(edge(.2,true),edge(.2,true));
  extra.push(pad[end+1]);
  const draw=.199-(lost?4:1)*back;
  if(again){
    m.take=m.pull+extra.length+1;
    extra.push(edge(draw,true),edge(.199,true),edge(.200,true),edge(.2,false));
  }
  if(extra.length>1){
    // Preserve the end time and every other input. After a successful
    // second pull use the matching withdrawal, not the short one.
    const tail=again?visit(key,hand,{travel,arc,pull:200,aim}).rows:pad;
    const inset=extra.length-1;
    pad.splice(end+1,1+15,...extra,...tail.slice(end+2,end+17));
    assert(pad.at(-2).n>inset);pad.at(-2).n-=inset;
  }
  eq(pad.slice(2).reduce((s,r)=>s+r.n,0),m.end);
  m.use=again?m.take+2:mode==='full'?m.pull:null;
  m.lost=lost?m.pull:mode==='miss'?m.grab:null;
  m.fall=lost?m.pull:m.pull+1;
  return {...p,mode,draw};
}

function judgement(r,p){
  const {marks:m,travel,key}=p,late=key==='late';
  const hunt=late?3180:travel==='run'?3195:null;
  const caught=late?(travel==='sneak'?3345:3315):hunt?3330:null;
  const use=m.use&&(!caught||m.use<caught)?m.use:null;
  const enter=use?Math.ceil(use/per)*per+1:null,hide=enter&&!caught?enter+5*per:null;
  eq(m.pass,late?3166:3165);
  eq(stamp(r,'bump'),[[late?3180:3165,{type:'bump',what:'N33'}]]);
  eq(stamp(r,'hunt'),hunt?[[hunt,{type:'hunt',who:'listener'}]]:[]);
  eq(stamp(r,'caught'),caught?[[caught,{type:'caught',who:'listener'}]]:[]);
  eq(stamp(r,'hide').map(([k,e])=>[k,e.hide]),hide?[[hide-1,'H23']]:[]);
  eq([r.grabs,r.throws,r.landings,r.holding,r.uses],[[],[],[],-1,use?[use]:[]]);
  eq(r.changes,[...(enter?[[enter,'entering']]:[]),...(hide?[[hide,'hidden']]:[])]);
  eq(r.steps,caught?caught+1:m.end);
  if(caught)eq([r.result.caughtBy,r.result.endT],['listener',caught/hz]);else eq(r.result,null);
  if(hide)assert(r.beats.filter(b=>b.step>=hide-1).every(b=>b.hidden===22));
  return {hunt,use,enter,hide,caught};
}

function measured(samples){
  const held=samples.filter(s=>s.held),where=fn=>samples.filter(fn).map(s=>s.k);
  const low=fn=>Math.min(...samples.map(fn));
  function deepest(filter){
    const v=samples.filter(filter).sort((a,b)=>b.inside-a.inside)[0];
    return v?.inside?[v.k,v.inside]:null;
  }
  return {count:samples.length,held:held.length,bar:held.filter(s=>s.rod).length,
    insideHeld:deepest(v=>v.held),insideFree:deepest(v=>!v.held),
    insideBefore:deepest(v=>v.k<held[0]?.k),insideAfter:deepest(v=>v.k>held.at(-1)?.k),
    missing:samples.filter(s=>s.missing).map(s=>[s.k,s.plate,s.gap,s.front??null,s.d]),
    maxGap:held.length?Math.max(...held.map(s=>s.gap)):null,leaf:where(s=>s.plate),
    mount:where(s=>Object.keys(s.parts).length),other:where(s=>s.free.plate),lamp:where(s=>s.torch.plate),
    otherBits:where(s=>[s.free,s.torch].some(o=>o.rod||Object.keys(o.parts).length)),
    closedBar:where(s=>s.held&&!s.rod),openBar:where(s=>!s.held&&s.rod),
    front:'front' in samples[0]?[low(s=>s.front),low(s=>s.free.front),low(s=>s.torch.front)]:null,
    minOverlap:'overlap' in samples[0]?low(s=>s.overlap):null};
}

function traceContact(s,p,kind,verdict){
  const {mode,marks:m,draw}=p;
  const first=m.turnEnd+1,last=Math.min(m.pull+31,(verdict.enter??Infinity)-1,verdict.caught??Infinity);
  eq(s.map(v=>v.k),rows(first,last));
  const lost=m.lost===m.pull,miss=mode==='miss';
  for(const v of s){
    const k=v.k,closed=k>=m.grab&&k<m.fall&&!miss,second=m.take&&k>=m.take&&k<=m.use;
    eq(v.held,!!(closed||second),kind+' hold '+k);
    eq(v.pulses,Number(!!verdict.use&&k>=verdict.use));
    eq(v.missing,k===m.lost);
    let expect=0;
    if(second)expect=k===m.take?draw:k===m.take+1?.199:.2;
    else if(m.take&&k>m.use)expect=.2-(k-m.use)*back;
    else if(closed)expect=k===m.pull?p.pull/1000:.199*T.MathUtils.smoothstep(k-m.grab,0,12);
    else if(!miss&&k>=m.fall)expect=(lost?.199:p.pull/1000)-(k-m.fall+1)*back;
    eq(v.d,mm(Math.max(0,expect)),kind+' travel '+k);
    if(v.held&&kind!=='stock'){eq(v.gap,0);assert(v.rod>0);}
    if(k===m.lost)eq([v.near,v.held,v.pulses],[false,false,0]);
  }
  if(!verdict.use&&!verdict.caught&&!miss&&!m.take){
    const at=k=>s.find(v=>v.k===k);
    assert(at(m.fall+22).d>0);eq(at(m.fall+23).d,0);
  }
  const summary=measured(s);
  if(kind==='trial'||kind==='long'){
    const failed=kind==='trial'&&miss;
    if(failed)eq(summary.missing,[[3269,148,52.265,-25.136,0]]);
    if(miss&&kind==='long')eq(summary.missing,[[3269,0,52.265,12.864,0]]);
    eq(summary.leaf,failed?[3269]:[]);
    for(const key of ['mount','other','lamp','otherBits','closedBar'])eq(summary[key],[],key);
    assert(summary.front.every((d,i)=>failed&&i===0?d===-25.136:d>0)&&summary.minOverlap>=13);
  }
  if(kind==='twin'&&mode==='short'){
    const left=p.hand==='left';
    eq(summary.leaf,left?rows(3293,3298):[]);
    eq(summary.mount,left?[...rows(3260,3264),...rows(3287,3292)]:[]);
    eq(summary.other,left?[]:rows(3276,3291));eq(summary.lamp,left?[]:rows(3275,3295));
  }
  if(kind==='stock'&&mode==='short'){
    const missed=!p.arc&&p.hand==='right';
    eq(summary.closedBar,missed?rows(3278,3282):[]);
    eq(summary.maxGap,p.arc?0:60.002);
  }
  return summary;
}

export async function readback(pools,kind,[hand,arc,mode,key='early',travel='walk'],observe){
  const raised=kind!=='stock',aim=kind==='long'?forward:raised?target:grip;
  const p=drive(key,hand,travel,arc,mode,aim);
  const {marks:m}=p,contacts=[],other=[],steps=[];
  const r=await run(pools[kind],p.rows,{hand,seed,second:{after:0,code:stall.code},each(q){
    const {b}=q,k=b.steps;
    if(k>m.leave&&k<=m.stop)eq(b.pace,travel);
    if(k===m.stop){near(b.x,m.x);near(b.z,m.z);}
    if(k>=m.leave)steps.push([k,b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.beamFrom,b.torch]);
  },observe(q){
    const {b,row,way,scene}=q,k=b.steps;
    const rest=structuredClone(row);delete rest[hand].pos;other.push(rest);
    if(k<=m.turnEnd)return;
    const w=way.state();
    if(raised&&(!w.shown||b.phase!=='free'))eq(scene.getObjectByName('H23 fittings').visible,false);
    if(k>m.pull+31||b.phase!=='free'||!w.shown)return;
    const {cur,drawn,pulses}=w;
    eq(cur,drawn);
    eq([cur.code,cur.mode,cur.kind,cur.open,cur.need,cur.way,cur.given,cur.rest],
      [stall.code,'in','shut',true,.2,[0,0,-1],true,aim]);
    const one={...survey(q,raised,kind==='long'),near:w.near,held:cur.held,pulses,missing:!!row.lostGrip};
    contacts.push(one);observe?.(q,one,p);
  }});
  const outcome=judgement(r,p),summary=traceContact(contacts,p,kind,outcome);
  const peak=contacts.find(v=>v.k===m.pull),keyPose=peak?[peak.angle,peak.slide,peak.draw,peak.overlap]:null;
  return {kind,hand,arc,mode,key,travel,outcome,summary,keyPose,contacts:hash(contacts),controls:hash(other),
    movement:hash(steps),steps:r.steps,frames:r.frames,inputs:r.inputs,body:r.body,rules:r.rules,
    final:r.final,display:r.display};
}

function compare(a,b){
  for(const k of ['mode','key','travel','arc','hand','steps','frames','controls','movement','outcome','body','rules','final'])
    eq(a[k],b[k],a.kind+' vs '+b.kind+': '+k);
  if(a.kind==='stock'||a.kind==='long')assert(a.inputs!==b.inputs);
  else for(const k of ['inputs','display'])eq(a[k],b[k]);
}

// Independent sweep between straight and arcing pulls, with the return
// model in the same coordinates. Include a triangle through the centre
// with every vertex outside, then move the solid clear in both shapes.
export function range(long=true){
  const aim=long?forward:target,length=proud+(long?extension:0);
  const group=new T.Group(),bar=new T.Mesh(),panel=new T.Mesh();
  group.add(bar,panel);
  const {place,slider,oak,reset}=fittings(group,bar,panel,long?'long':'latch');
  const samples=[];
  for(let j=0;j<=200;j++)for(let i=0;i<=20;i++){
    const d=j/1000,p=[aim[0]-i*reach(d)/20,aim[1],aim[2]-d];
    place(p);group.updateMatrixWorld(true);
    const a=oak.rotation.y,r=slider.position.x,n=slider.getObjectByName('H23 nose');
    near(n.localToWorld(V(0,0,-length)).distanceTo(V(...p)),0);
    near(a,crack*d/W.pull);
    near(oak.localToWorld(V(width/2,.035,0)).distanceTo(panel.position),0);
    samples.push([mm(r),mm(.103+n.position.z/2),mm(-n.position.z)]);
  }
  reset();eq(oak.visible,false);
  const limits=samples[0].map((_,j)=>[Math.min(...samples.map(p=>p[j])),Math.max(...samples.map(p=>p[j]))]);
  assert(limits[0][0]>mm(rail[0])&&limits[0][1]<mm(rail[1]));
  assert(limits[1][0]>13);near(target[0]-pivot[0],radius);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute([-2,-2,0,2,-2,0,0,2,0],3));
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(new Array(12).fill(0),4));
  g.setAttribute('skinWeight',new T.Float32BufferAttribute([1,0,0,0,1,0,0,0,1,0,0,0],4));g.setIndex([0,1,2]);
  const mesh=new T.SkinnedMesh(g),bone=new T.Bone();mesh.add(bone);mesh.bind(new T.Skeleton([bone]));
  mesh.updateMatrixWorld(true);const test=testMesh(mesh);
  for(const geo of [new T.BoxGeometry(),new T.CylinderGeometry(.5,.5,1,24)]){
    const part=new T.Mesh(geo);part.updateMatrixWorld(true);eq(test.hits(part),1);
    part.position.z=.501;part.updateMatrixWorld(true);eq(test.hits(part),0);
  }
  return {samples:samples.length,limits,sweep:hash(samples)};
}

async function main(which,mode){
  if(mode==='range'){console.log('Range',JSON.stringify([range(false),range(true)]));return;}
  assert(['both','left','right'].includes(which)&&['night','spring','interrupt'].includes(mode));
  const pools=await bench(),records=[],hands=which==='both'?['left','right']:[which];
  const plan=mode==='spring'?[['short']]:mode==='interrupt'?[['lost'],['fresh'],['again'],['miss']]:
    ['walk','sneak','run'].flatMap(travel=>['early','late'].map(key=>['full',key,travel]));
  for(const hand of hands)for(const arc of [false,true])for(const test of plan){
    const task=[hand,arc,...test],a=await readback(pools,'stock',task),b=await readback(pools,'long',task);
    const short=await readback(pools,'trial',task);
    compare(a,b);compare(a,short);compare(b,short);
    const list=[a,b,short];
    if(mode==='spring'){
      const c=await readback(pools,'twin',task);compare(c,short);list.push(c);
    }
    if(arc){
      const prior=records.find(row=>row[0].hand===hand&&!row[0].arc&&row[0].key===a.key&&
        row[0].travel===a.travel&&row[0].mode===a.mode);
      for(const k of ['movement','outcome','rules','body','final','controls'])eq(b[k],prior[1][k],k);
    }
    records.push(list);
    const {held,front,insideHeld,insideBefore,insideAfter,insideFree,missing}=b.summary;
    console.log('Pair',task.join('/'),hash(list),JSON.stringify([b.outcome,b.keyPose,held,front,
      insideHeld,insideBefore,insideAfter,insideFree,missing,short.summary.missing,b.contacts]));
  }
  const jobs=records.flat(),latches=records.map(a=>a[1]),sum=f=>jobs.reduce((s,r)=>s+f(r),0);
  const total=f=>latches.reduce((s,r)=>s+f(r),0);
  const result={which,mode,change:pools.change,assets:hash(pools.stock.assets),pairs:records.length,
    sessions:jobs.length,steps:sum(r=>r.steps),frames:sum(r=>r.frames),latchSteps:total(r=>r.steps),
    samples:total(r=>r.summary.count),held:total(r=>r.summary.held),onBar:total(r=>r.summary.bar),
    unheldBar:total(r=>r.summary.openBar.length),
    deepest:['insideHeld','insideFree'].map(k=>Math.max(...latches.map(r=>r.summary[k]?.[1]??0))),
    catches:total(r=>!!r.outcome.caught),hides:total(r=>!!r.outcome.hide),uses:total(r=>!!r.outcome.use),
    clearance:[0,1,2].map(j=>Math.min(...latches.map(r=>r.summary.front[j]))),proof:hash(records)};
  console.log('Stile',hash(result),JSON.stringify(result));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  await main(process.argv[2],process.argv[3]);
