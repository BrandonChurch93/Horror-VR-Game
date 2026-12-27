// R787. Play each input twice from the title. The experimental drawing
// may read the scene but must not affect the next step, sound or hunt.
// node tools/lib/skirt-check.mjs sneak|walk|run [pedal|wall|lip]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hz,per,sim,rules,hash} from './listener-walk.mjs';
import {seed} from './swivel-input.mjs';
import {prepare,run} from './tins-route.mjs';
import {bin} from './bin-route.mjs';
import {plan,cases,rates} from './skirt-route.mjs';
import {binModel,substitute,settle} from './treadle-bin.mjs';
import {wallBin} from './skirt-bin.mjs';
import {testMesh,mm,near} from './stile-contact.mjs';
import {gap,sub,trace,pose,surface,touch,survey} from './skirt-contact.mjs';

const eq=assert.deepStrictEqual,slot=4;
const code=bin.code,i=32;
eq([code,seed,per,hz,rules.noise[bin.reach]],['N33',19,15,60,12]);
const names=['hand: left','hand: right','copies: torch metal'];
const tally=(r,key)=>r.beats.flatMap(b=>b.told.filter(e=>e.type===key).map(e=>[b.step,e]));

function events(r,p){
  eq([r.steps,r.seed,r.result,r.changes,r.grabs,r.throws,r.uses,r.holding],
     [p.marks.end,seed,null,[],[],[],[],-1]);
  const sound=r.beats.flatMap(b=>b.sounds.filter(a=>a.what==='knocked').map(a=>[b.step,a]));
  eq(tally(r,'bump'),p.sound?[[p.sound,{type:'bump',what:code}]]:[]);
  eq(sound,p.sound?[[p.sound,{what:'knocked',thing:code,kind:'clang',name:'Bin',x:bin.x,z:bin.y}]]:[]);
  eq(tally(r,'caught'),[]);
  // A sprint can be heard even without a clang. Attribute the hunt by
  // the actual step and target, not by the fact that the can went over.
  const hunt=tally(r,'hunt'),fast=p.pace==='run',late=p.sound===3180;
  const start=fast?3165:late?3180:null;
  eq(hunt,start?[[start,{type:'hunt',who:'listener'}]]:[]);
  const before=r.beats[3150/per],first=r.beats[3165/per],next=r.beats[3180/per];
  eq([before.mode,before.awake,first.step,next.step],['patrol',true,3165,3180]);
  eq(sim.dist(before.node,bin.node),12.75);
  if(fast)eq([first.last,first.heard,first.pace,first.player],[first.guardNode,3165/hz,'run',true]);
  else{
    eq([first.mode,sim.dist(first.node,bin.node)],['patrol',11.6]);
    if(late)eq([next.last,next.heard,next.pace,next.player],[bin.node,3180/hz,'walk',true]);
  }
  return {bump:sound[0]?.[0]??null,hunt:start,target:start?r.beats[start/per].last:null};
}

export async function bench(model=binModel()){
  const pool=await prepare('N29',true,{rest:true}),home=pool.api.copyAt(code).home;
  const mesh=pool.props.copies.getObjectByName('copies: clang metal');
  eq([home.x,home.y,home.z,mesh.count,mesh.geometry.index.count],[bin.x,0,bin.y,5,1872]);
  return {pool,mesh,stock:new Map(),...survey(model,home)};
}
function pail(g,q,down){
  const s=g.pool.api.copyAt(code),yaw=g.home.rot,m=new T.Matrix4();
  const what=q.things.drawn(i),tip=down?Math.PI/2:0;
  eq([s.shown,s.kind,s.at,s.turn[2],q.things.as(i),what],
    [true,'clang',[bin.x,down?.139:0,bin.y],tip,'copy',down?'fallen':'standing']);
  g.mesh.getMatrixAt(slot,m);m.premultiply(g.mesh.matrixWorld);
  if(!g.stock.has(what)){
    const ref=new T.Matrix4().makeRotationFromEuler(new T.Euler(0,yaw,tip,'YXZ')).setPosition(...s.at);
    for(let j=0;j<16;j++)assert(Math.abs(m.elements[j]-ref.elements[j])<2e-6);
    g.stock.set(what,{elements:m.toArray(),objects:[surface(g.mesh,m,'pail')]});
  }
  const form=g.stock.get(what);eq(m.elements,form.elements);
  return form;
}

export async function pair(g,hand,job,show){
  const {pool,mesh,model}=g,p=plan(hand,...job),{rows,marks}=p;
  const opt={hand,seed},stock=await run(pool,rows,opt),heard=events(stock,p);
  const path=[],touches=trace(g),angular=[],hands=[Infinity,Infinity,Infinity],old=[];
  const raw=mesh.instanceMatrix.array;
  let interrupted=0,under=null,first=null,missed=0,stray=0,reach=null,stepCount=0;
  const trial=await run(pool,rows,{...opt,each({b,body}){
    if(b.steps===1)eq([body.makers[i].knock,body.makers[i].canThrow],[.45,false]);
    if(b.steps<=marks.start)return;
    const [k,x,z,pace]=p.points[stepCount++];
    eq([k,b.pace,b.phase],[b.steps,pace,'free']);near(b.x,x);near(b.z,z);
    const d=Math.hypot(b.x-bin.x,b.z-bin.y);
    if(d<=body.makers[i].knock&&b.pace!=='sneak'&&b.pace!=='still')first??=k;
  },observe(q){
    const {b,things,session}=q,{steps:k,x,z}=b;
    const down=p.sound!==null&&k>p.sound,age=down?k-1-p.sound:null;
    const a=pail(g,q,down),prior=pool.api.copyAt(code),saved=raw.slice();
    eq(session.night.nmDone[i],down?p.sound/hz+6:0);
    const order=things.group.children.slice(),n=session.story.length;
    function restored(){
      eq(raw,saved);eq(pool.api.copyAt(code),prior);assert(!model.root.parent);
      eq(session.story.length,n);eq(things.group.children.length,order.length);
      assert(order.every((o,i)=>things.group.children[i]===o));
    }
    if(k===p.at||age===9||k===marks.end){
      const err=new Error('stop observing the prop');
      assert.throws(()=>substitute(q,model,()=>{throw err;}),e=>e===err);
      restored();interrupted++;
    }
    substitute(q,model,t=>{
      eq([t.age,t.stock.home,pool.api.copyAt(code).shown],[age,g.home,false]);
      eq(raw.subarray(0,64),saved.subarray(0,64));eq([raw[64],raw[69],raw[74]],[0,0,0]);
      assert(model.root.parent===things.group&&model.root.visible&&things.group.visible);
      if(k<marks.start)return;
      const {pad,current,now}=touches.step(k,x,z,age);
      eq(pose(model),current.matrices);
      const d=Math.hypot(x-bin.x,z-bin.y),on=now.length>0,inRange=d<=rules.hand.bump;
      if(on&&!inRange)stray++;
      if(!on&&inRange)missed++;
      if(on)under??=k;
      const oldHit=touch(a,pad);
      if(oldHit.length)old.push(k);
      if(k===p.at)reach={d:mm(d),x:mm(x-bin.x),z:mm(z-bin.y),on,inRange,old:oldHit.length>0};
      if(age!==null&&age<=settle)angular.push([k,age,current.matrices]);
      for(const [j,name] of names.entries()){
        const {area}=testMesh(q.scene.getObjectByName(name));
        hands[j]=Math.min(hands[j],gap(area,current.box));
      }
      path.push([k,x,z,age,on,inRange,current.matrices]);show?.(t,p,now);
    });
    restored();
  }});
  eq(trial,stock);eq(first,p.entry);eq(stepCount,p.points.length);
  eq(path.length,stepCount+1);eq(angular.length,p.sound?settle+1:0);
  eq(angular[0]?.[0]??null,p.sound?p.sound+1:null);
  assert(hands.every(v=>Number.isFinite(v)&&v>0));
  eq(reach.inRange,!p.lane.startsWith('nick'));
  const hit=touches.result();eq(hit.samples,stepCount*sub+1);
  return {hand,job,heard,reach,first,under,missed,stray,old:old.length,oldAt:old[0]??null,
    pail:hash(old),hands:hands.map(mm),handFrames:path.length,interrupted,hit,
    steps:stock.steps,frames:stock.frames,poses:hash(path),motion:hash(angular),control:hash(stock)};
}
export async function check(g,pace){
  assert(rates.includes(pace));const list=[];
  console.log('Geometry',hash(g.proof),JSON.stringify(g.proof));
  for(const [lane,speed,at] of cases(pace)){
    const job=[lane,speed,at],a=await pair(g,'left',job),b=await pair(g,'right',job);
    const omit=({hand,hands,control,...v})=>v;
    eq(omit(a),omit(b));assert(a.control!==b.control);
    list.push(a,b);
    console.log('Path',lane,at,hash([a,b]),JSON.stringify([a.reach,a.heard,a.under,a.missed,a.stray,a.old,a.hit.ranges]));
  }
  const sum=f=>list.reduce((n,x)=>n+f(x),0);
  const proof={pace,pairs:list.length,sessions:list.length*2,steps:2*sum(v=>v.steps),
    frames:2*sum(v=>v.frames),samples:sum(v=>v.hit.samples),whole:sum(v=>v.handFrames),
    interrupted:sum(v=>v.interrupted),falls:sum(v=>!!v.heard.bump),hunts:sum(v=>!!v.heard.hunt),
    edgeFalse:sum(v=>v.reach.on&&!v.reach.inRange),edgeMiss:sum(v=>!v.reach.on&&v.reach.inRange),
    missed:sum(v=>v.missed),stray:sum(v=>v.stray),pail:sum(v=>v.old),
    solid:sum(v=>v.hit.solid),touching:sum(v=>!!v.hit.solid),
    pieces:Object.fromEntries(['pedal','drum','lid','plate'].map(k=>[k,[
      sum(v=>!!v.hit.hits[k]),sum(v=>v.hit.hits[k]?.n??0),sum(v=>v.hit.hits[k]?.moving??0)]])),
    gap:Math.min(...list.map(v=>v.hit.near)),hands:names.map((_,i)=>Math.min(...list.map(v=>v.hands[i]))),
    controls:hash(list.map(v=>v.control)),results:hash(list)};
  const speed=rates.indexOf(pace);
  eq([proof.pairs,proof.falls,proof.hunts,proof.pail],[32,[0,24,24][speed],[0,12,32][speed],[320,212,122][speed]]);
  if(g.model.plate){
    eq([proof.solid,proof.touching,proof.edgeFalse,proof.edgeMiss,proof.missed,proof.stray,proof.gap],[0,0,0,0,0,0,30.18]);
    for(const v of list){
      assert(Object.keys(v.hit.hits).every(part=>part==='plate'));
      eq(v.under,v.reach.inRange?v.job[2]:null);
    }
    // A beat can arrive after a short footfall. Distinguish the
    // actual contact, the queued sound and the first moved mesh.
    const knocks=list.filter(v=>v.first!==null),at=(v,d)=>v.hit.ranges.plate.some(([a,b])=>a<=v.heard.bump+d&&v.heard.bump+d<=b);
    const timing={knocks:knocks.length,together:knocks.filter(v=>v.first===v.heard.bump).length,
      delayed:knocks.filter(v=>v.first+per-1===v.heard.bump).length,
      leftAtSound:knocks.filter(v=>!at(v,0)).length,leftAtPress:knocks.filter(v=>!at(v,2)).length};
    eq(timing.together+timing.delayed,timing.knocks);
    console.log('Timing',hash(timing),JSON.stringify(timing));
  }else{
    eq([proof.edgeFalse,proof.edgeMiss,proof.solid,proof.touching],[8,8,[656,402,192][speed],[24,28,26][speed]]);
    if(pace==='walk')eq(list.find(v=>v.job[0]==='passL'&&v.job[2]===3165).hit.ranges,
      {pedal:[[3165,3175],[3204,3206]],drum:[[3173,3207]],lid:[[3183,3191]]});
  }
  console.log('Skirt',hash(proof),JSON.stringify(proof));
  return proof;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [pace,fitting='pedal',...rest]=process.argv.slice(2);eq(rest,[]);
  await check(await bench(fitting==='pedal'?binModel():wallBin(fitting)),pace);
}
