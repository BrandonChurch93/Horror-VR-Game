// R737. A point-to-triangle check at every pose, plus separating
// planes across consecutive poses. The latter covers linear vertex
// paths between those poses, not an arbitrary animation interpolator.
import assert from 'node:assert/strict';
import {Triangle,Vector3,Box3} from 'three';
import {hash,rules} from './listener-walk.mjs';
import {span} from './tambour-path.mjs';
import {contact,parts} from './tambour-scene.mjs';

const V=(...a)=>new Vector3(...a),eq=assert.deepStrictEqual;
const radius=rules.stage.catch.clear,core=rules.hand.body;
eq([radius,core],[.11,.04]);
const unit=[V(1,0,0),V(0,1,0),V(0,0,1)];
const triangle=new Triangle(),p=V(),eps=1e-9;
const min=(o,id,d,t,...what)=>{if(!o[id]||d<o[id][0])o[id]=[d,t,...what];};
const note=(o,id,t)=>span(o[id]??=[],t);
const seen=(sets,tags,t)=>{for(const s of new Set(tags))note(sets,s,t);};

// A disjoint projection proves separation even when one solid is
// entirely inside the other one's world-aligned bounds. We never
// interpret failure to find such a plane as proof of contact.
const verts=new WeakMap();
function vertices(r){
  if(!verts.has(r))verts.set(r,[...new Set(r.faces.flatMap(f=>f.tri))]);
  return verts.get(r);
}
function axes(r){
  if(!r.world)return unit;
  return [0,1,2].map(i=>V().setFromMatrixColumn(r.world,i).normalize());
}
function support(o,d,sign){
  if(o.point)return sign*o.point.dot(d)+o.radius;
  if(!o.faces){
    const {min:a,max:b}=o.box;
    return sign*((sign*d.x>0?b.x:a.x)*d.x+(sign*d.y>0?b.y:a.y)*d.y+(sign*d.z>0?b.z:a.z)*d.z);
  }
  let m=-Infinity;
  for(const v of vertices(o))m=Math.max(m,sign*v.dot(d));
  return m;
}
function flat(a,b,c,d){
  for(const key of ['x','y','z']){
    if(a.box.min[key]>b.box.max[key]+eps&&c.box.min[key]>d.box.max[key]+eps)return true;
    if(a.box.max[key]<b.box.min[key]-eps&&c.box.max[key]<d.box.min[key]-eps)return true;
  }
  return false;
}
function gap(a,b,d){return -support(a,d,-1)-support(b,d,1);}
function nearest(q,at){
  let best=Infinity,near=V();
  for(const {tri} of q.faces){
    triangle.set(...tri).closestPointToPoint(at,p);
    const dist=p.distanceToSquared(at);
    if(dist<best){best=dist;near.copy(p);}
  }
  assert(Number.isFinite(best));
  return [Math.sqrt(best),near.sub(at)];
}
function apart(a,b,c,d){
  if(flat(a,b,c,d))return true;
  const clear=axis=>{
    if(axis.lengthSq()<1e-18)return false;
    const n=axis.clone().normalize();
    for(const v of [n,n.clone().negate()])if(gap(a,b,v)>eps&&gap(c,d,v)>eps)return true;
    return false;
  };
  if(b.point){
    const x=nearest(a,b.point)[1].normalize(),y=nearest(c,d.point)[1].normalize();
    if(clear(x)||clear(y)||clear(x.clone().add(y)))return true;
  }
  const A=[...axes(a),...axes(c)],B=[...axes(b),...axes(d)];
  if(A.some(clear)||B.some(clear))return true;
  for(const x of A)for(const y of B)if(clear(V().crossVectors(x,y)))return true;
  const direction=(v,w)=>v.box.getCenter(V()).sub(w.box.getCenter(V()));
  const x=direction(a,b),y=direction(c,d);
  if(clear(x)||clear(y)||clear(x.add(y)))return true;
  // A narrow miss at the rounded head or bulb can need a facet
  // normal rather than any of the three local axes.
  for(const r of [a,c])for(const {tri} of r.faces)if(clear(triangle.set(...tri).getNormal(V())))return true;
  return false;
}

function subjects(q){
  const points=[...q.eyes,q.at].map((point,j)=>({
    point,radius,name:['left eye','right eye','centre'][j],
    box:new Box3().setFromPoints([point]).expandByScalar(radius)
  }));
  const {x,y,z}=q.at;
  const guard={name:'guard column',box:new Box3(V(x-core,0,z-core),V(x+core,y,z+core))};
  return [...q.bay.occupied.map(([name,box])=>({name,box})),...q.trial,...q.hands,guard,...points];
}

// The post, all eleven sections of the plate, every link and grip,
// the five adjoining doors, and even the part of the bank behind
// them are obstacles. The overlap test and support test are separate.
export function safety(reportHands){
  const smallest={},faults={},hands={},uncertain={},poseOnly={},fold={},grounded=[],corrected=[];
  let prior,n=0,sweeps=0,proofs=0,last,peak=0;
  const motion=[],base={},checks=[],contactFrames=[];
  function add(q,test,t){
    assert(!prior||t===prior.t+1);
    const {actor,points,dir,lift}=test;
    eq(actor.map(a=>a.name),parts);
    const trial={...q,actor},old=contact(q),trialTouch=contact(trial),obstacles=subjects(q);
    for(const k of ['hits','pairs','touches','eye','body'])eq(old[k],trialTouch[k]);
    // The two straight pulls must have no unintended contact. The
    // additional voluntary-motion probes can encounter an obstruction
    // even with the old actor; report each one rather than dropping it.
    // Door mechanism faults stay fatal on every route.
    eq(trialTouch.pairs,[]);
    if(reportHands)reportHands(t,trialTouch.hits);
    else eq(trialTouch.hits,[]);
    for(const v of trialTouch.touches)note(hands,v,t);
    seen(faults,trialTouch.collisions,t);
    const events=old.collisions.map(label=>label.split(' / ')[1]).map(tag=>
      tag.includes('floor')?'floor':tag==='beyond north plaster'?'north wall':'steel');
    seen(base,events,t);
    if(events.length)span(contactFrames,t);
    min(smallest,'eye to steel',trialTouch.eye,t);
    min(smallest,'guard to steel',trialTouch.body,t);
    const lowest=Math.min(...actor.map(a=>a.box.min.y));
    min(smallest,'floor',lowest,t);
    min(smallest,'north plaster',Math.min(...actor.map(a=>a.box.min.z))-.15,t);
    if(Math.abs(lowest)<eps)span(grounded,t);
    if(t<0&&lift>0){span(corrected,t);peak=Math.max(peak,lift);}
    if(t>=0&&t<85){
      const face=V().fromArray(points[4]);
      const gaze=q.at.clone().sub(face).normalize().dot(dir);
      if(t>=25)min(smallest,'facing dot',gaze,t);
    }
    const distances=[];
    for(const [j,at] of [...q.eyes,q.at].entries()){
      let d=Infinity,tag;
      for(const a of actor){
        if(a.box.distanceToPoint(at)>d)continue;
        const [v]=nearest(a,at);
        if(v<d){d=v;tag=a.name;}
      }
      if(j===2)assert(Math.abs(trialTouch.face-d)<eps);
      const key=['left eye','right eye','centre'][j];
      min(smallest,key,d,t,tag);
      if(d<radius)note(faults,tag+' / '+key,t);
      distances.push([d,tag]);
    }
    const prev=prior??{actor,obstacles,points};
    eq(obstacles.map(o=>o.name),prev.obstacles.map(o=>o.name));
    const pending=new Set(),unproved=new Set();
    for(const [j,a] of actor.entries()){
      const a0=prev.actor[j];eq(a.g,a0.g);
      for(const [i,b] of obstacles.entries()){
        const b0=prev.obstacles[i];
        if(prior)sweeps++;
        if(apart(a0,b0,a,b)){if(prior)proofs++;continue;}
        const label=a.name+' / '+b.name;
        pending.add(label);
        if(!apart(a,b,a,b))unproved.add(label);
      }
    }
    // Adjacent neck/head joints share volume by design. Watch for
    // a backward fold that instead buries the mouth or the lamp.
    for(const i of [0,1,2])for(const j of [4,5,6,7]){
      const a=actor[i],b=actor[j];
      if(!apart(a,b,a,b))note(fold,a.name+' / '+b.name,t);
    }
    seen(uncertain,pending,t);seen(poseOnly,unproved,t);
    const steps=points.map((v,i)=>V().fromArray(v).distanceTo(V().fromArray(prev.points[i])));
    if(t>=0)motion.push([t,...steps]);
    checks.push([t,distances,lowest,lift,old.collisions,trialTouch.collisions,[...pending],[...unproved]]);
    prior={t,actor,obstacles,points};n++;last=t;
    return {old,trialTouch,distances,pending:[...pending]};
  }
  function finish(){
    eq([n,last,motion.length],[237,85,86]);
    const joints=['root','neck','n2','n3','head','bulb'];
    const biggestStep=Object.fromEntries(joints.map((key,j)=>{
      const row=motion.reduce((a,b)=>a[j+1]>b[j+1]?a:b);
      return [key,[row[j+1],row[0]]];
    }));
    return {n,sweeps,proofs,smallest,biggestStep,base,contactFrames,faults,uncertain,poseOnly,fold,hands,
      grounded,corrected,peak,motion:hash(motion),sha:hash(checks)};
  }
  return {add,finish};
}
