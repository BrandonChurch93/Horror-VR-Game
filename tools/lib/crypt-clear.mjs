// R723. A second question, separate from the illustrations: which part
// of the approaching figure comes too near the guard? Try a rigidly
// centred, uniform fit of that one bone. No edits to the running game.
// node tools/lib/crypt-clear.mjs [out/work/clasp569]
// node tools/lib/crypt-clear.mjs turn [out/work/clasp569]
// node tools/lib/crypt-clear.mjs build
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as THREE from 'three';
import {hash,sha,rules,hz} from './listener-walk.mjs';
import {capture,inspect,skin,nearest,freeze,advance,lunge,target} from './crypt-depth.mjs';
import {control,load,split,geometryHash} from './crypt-trial.mjs';
import {proposal,approach,interrupted,lidFor} from './crypt-source.mjs';
import {sweep,clearance} from './crypt-approach.mjs';
import {compileTrial} from './quay-build.mjs';
import {rejoin} from '../../src/world/joined.js';

// The head is an ellipsoid about the joint, not a sphere. In its local
// axes, find the smallest similar ellipsoid touching a sphere about the
// midpoint of the eyes. Its scale is the *largest* one we can safely
// draw. For eye e and squared radii a, the nearest contact in this
// weighted norm is x_i = e_i a_i / (a_i + t); |x-e| grows with t.
// Solve from the clear side. Leave a few float32 ulps for the mesh.
export function headFit() {
  let active = null;
  const previous = new THREE.Vector3(), local = new THREE.Vector3();
  const clear = () => {
    if (active) active.scale.copy(previous);
    active = null;
  };
  const apply = (rig, aim, distance) => {
    clear();
    const head = rig.head, shape = rig.shapes?.find(s => s.on === head && s.ball);
    if (!shape || shape.at.some(x => x !== 0) || head.children.length || !(distance > 0)) return 1;
    head.updateWorldMatrix(true, false);
    // Only this stand-in has a centred head on a uniformly grown rig.
    const world = head.matrixWorld, m = world.elements;
    const s = world.getMaxScaleOnAxis();
    if (!(s > 0) || Math.abs(world.determinant() / (s * s * s) - 1) > 1e-6) return 1;
    const eye = local.setFromMatrixPosition(aim).sub(new THREE.Vector3(m[12], m[13], m[14]));
    const gap = distance * (1 + 2 ** -20), d = eye.length();
    if (d <= gap || d >= gap + s * Math.max(...shape.ball)) return 1;
    const e = shape.ball.map((_, i) => eye.dot(new THREE.Vector3().setFromMatrixColumn(world, i)) / s);
    const a = shape.ball.map(radius => (radius * s) ** 2);
    let lo = 0, hi = Math.max(...a) * gap / (d - gap);
    for (let j = 0; j < 32; j++) {
      const t = (lo + hi) / 2;
      let squared = 0;
      for (let i = 0; i < 3; i++) squared += (e[i] * t / (a[i] + t)) ** 2;
      if (squared < gap * gap) lo = t;
      else hi = t;
    }
    const scale = Math.min(1, Math.sqrt(a.reduce((v, q, i) => v + q * (e[i] / (q + hi)) ** 2, 0)));
    if (scale < 1) {
      previous.copy(head.scale);
      active = head;
      head.scale.multiplyScalar(scale);
    }
    return scale;
  };
  return { clear, apply };
}

export function fitted(root='.') {
  let code=proposal(root,true,true);
  const after=(key,line)=>{
    assert.equal(code.split(key).length,2,key);
    code=code.replace(key,()=>key+'\n'+line);
  };
  after('  const lid = lidFor(scene, rejoin, true);','  const bronze = headFit();');
  after("  session.on('leave', () => {",'    bronze.clear();');
  after('  function frame(dt) {','    bronze.clear();');
  after('    if (recess) approach(G.creatures.rigs[who], recess, _f1, t, c);',
    '    if (recess) bronze.apply(G.creatures.rigs[who], _f1, c.clear);');
  return code+'\n'+headFit.toString()+'\n';
}

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(9);
const at=m=>new THREE.Vector3().setFromMatrixPosition(m);
const spec=rules.stage.catch;
const sample=[12,22,27,42,48,48.25,72,84];

// Exercise both reversible changes together, including the contact
// display. For that display the eyes are NOT yet at the post-turn pose.
// Unlike sweep(), every row here has a corresponding pair in the tape.
export async function turn(v){
  const input=hash(v.log),frozen=await freeze(),{actors,at:standing,spot}=frozen;
  const {scene,m,g}=await load(),before=geometryHash(g);
  const guard=headFit(),lid=lidFor(scene,rejoin,true),rig=actors.rigs[0];
  const base=rig.head.scale.clone(),observed=[],restored=[],adjusted=[];
  let steps=0,open=false,last=null;
  const back=()=>{
    guard.clear();eq(rig.head.scale,base);
    if(last){eq(skin(rig).bones,last);last=null;}
  };
  for(const q of v.shots){
    const r=v.log[q.index],age=r.catch?.steps;
    back();
    const box=interrupted(r.phase,r.game,r.game.hidden===spot.i?spot:null,r.caught);
    const inside=lid(box,r.light==='right'?'left':'right');
    eq(inside,!!box);
    if(!inside){
      assert(m.geometry===g);
      if(open){
        eq([age,r.caught.black,r.veil.dark],[85,true,1]);
        restored.push(age);open=false;
      }
      continue;
    }
    open=true;
    assert(m.geometry!==g&&r.light==='right'&&r.night===1);
    const view=target(r),eyes=q.draw.eyes;
    const [a,b]=eyes.map(e=>at(new THREE.Matrix4().fromArray(e.view)));
    assert(a.lerp(b,.5).distanceTo(new THREE.Vector3(r.head.x,r.head.y,r.head.z))<1e-9);
    while(steps<age)actors.step([{...standing,lit:advance(++steps/hz).beam,vx:0,vz:0}],null);
    const stock=lunge(frozen,r);
    approach(rig,box,view,age/hz,spec);
    const held=skin(rig);
    if(r.caught.k===0||r.caught.k===1)eq(held.bones,stock.bones);
    const factor=guard.apply(rig,view,spec.clear),next=skin(rig);
    const limits=clearance(next,eyes);
    eq(at(held.head),at(next.head));assert(limits[0]>=spec.clear);
    if(factor!==1)adjusted.push(age);else eq(held.bones,next.bones);
    last=held.bones;
    observed.push([age,r.count,round(r.veil.dark),round(stock.error),round(factor),...limits.map(round)]);
    if(age===72){
      // Simulated leave, not a recorded user action. Check that even a
      // scaled last pose and the rejoined door both unwind, then resume.
      back();eq(lid(null),false);assert(m.geometry===g);
      eq(geometryHash(m.geometry),before);
      assert(lid(box,'left'));eq(guard.apply(rig,view,spec.clear),factor);
      eq(skin(rig).bones,next.bones);last=held.bones;
    }
  }
  eq(observed.map(r=>r[0]),[0,1,6,12,22,27,42,72,84]);
  eq([adjusted,restored,open,last],[[72,84],[85],false,null]);
  eq([hash(v.log),geometryHash(g)],[input,before]);
  eq(rig.head.scale,base);assert(m.geometry===g);
  return {observed,adjusted,restored,input,before,code:sha(fitted())};
}

// Independent distance by named triangles, not by the ideal ellipsoid.
function named(mesh,mid,bounds){
  const values={},p=new THREE.Vector3();
  for(const {name,tri} of mesh.faces){
    const t=new THREE.Triangle(...tri);
    const d=t.closestPointToPoint(mid,p).distanceTo(mid);
    values[name]=Math.min(values[name]??Infinity,d);
  }
  eq(Object.keys(values).length,8);
  eq(Math.min(...Object.values(values)),bounds[0]);
  return values;
}

function accumulate(t,mesh,mid,bounds,n){
  const values=named(mesh,mid,bounds);
  for(const [name,d] of Object.entries(values)){
    if(d<(t.parts[name]?.d??Infinity))t.parts[name]={d,at:n};
    if(d<spec.clear)t.under[name]=(t.under[name]??0)+1;
  }
  bounds.forEach((d,i)=>{if(d<t.min[i]){t.min[i]=d;t.worst[i]=n;}});
}

export async function study(v){
  const {g}=await load(),lining=split(g,'left',true);
  const entries=['stock','held','fitted'].map(name=>({name,parts:{},under:{},min:Array(5).fill(Infinity),worst:[]}));
  const [stock,held,fit]=entries;
  const guard=headFit(),heldLight=new Map(),path=[],shots=[];
  let swept,smallest=1,first=null,adjusted=0;
  const original=await inspect(v,null,frame=>{
    if(frame.age!==84)return;
    const solids=frame.room.faces.filter(f=>f.name!=='sarcophagus').concat(lining.faces);
    const input=hash(frame.s.draw.eyes);
    swept=sweep(frame,({name,age,k,beam,rig,aim,mesh,bounds,eyes})=>{
      if(name==='early')return;
      const [l,r]=eyes.map(e=>at(new THREE.Matrix4().fromArray(e.view)));
      const mid=l.lerp(r,.5);assert(mid.distanceTo(at(aim))<1e-9);
      accumulate(name==='held'?held:stock,mesh,mid,bounds,age);
      if(name!=='held')return;
      const start=rig.head.scale.clone(),originalAim=aim.toArray();
      const scale=guard.apply(rig,aim,spec.clear);
      assert(scale>0&&scale<=1);
      const candidate=skin(rig),d=clearance(candidate,eyes);
      accumulate(fit,candidate,mid,d,age);
      eq(rig.head.scale,start.clone().multiplyScalar(scale));
      eq(aim.toArray(),originalAim);eq(at(candidate.head),at(mesh.head));
      for(const [i,f] of mesh.faces.entries())if(f.name!=='head')eq(candidate.faces[i],f);
      if(scale<1){
        if(first===null)first=age;
        smallest=Math.min(smallest,scale);adjusted++;
      }else eq(candidate.bones,mesh.bones);
      if(beam){
        if(!heldLight.has(k))heldLight.set(k,candidate.bones);
        eq(heldLight.get(k),candidate.bones);
      }
      path.push([age,round(scale),candidate.bones,...d.map(round)]);
      if(sample.includes(age)){
        const hit=eyes.map(e=>nearest(e,candidate,solids,null,null));
        shots.push({age,beam,scale:round(scale),old:round(bounds[0]),now:round(d[0]),
          head:hit.map(q=>[q.head.front,q.head.projected]),hands:hit.map(q=>q.hands.front)});
        if(age>=22)for(const q of hit)assert(q.head.front>0&&q.head.front===q.head.projected);
      }
      // Repeated frames must not compound the fit. On the next frame,
      // a black cut or an early leave, restore the exact starting pose.
      eq(guard.apply(rig,aim,spec.clear),scale);
      eq(skin(rig).bones,candidate.bones);
      guard.clear();guard.clear();
      eq(rig.head.scale,start);eq(skin(rig).bones,mesh.bones);
    });
    eq(hash(frame.s.draw.eyes),input);
  });
  eq(hash(original),control);
  eq([swept.compared[0].path,swept.compared[2].path],[
    'bec3897e6686ecbf7b137ec2e6fbdac1f5af463d10a882d6cba71713c8ee7db3',
    'e89b16028586764b87a590bb88bada94b349fbc010a4b53e8f32beeb942c4645']);
  eq([stock.under,held.under,fit.under],[{head:148},{head:147},{}]);
  eq([path.length,heldLight.size,shots.map(s=>s.age)],[289,spec.flickers,sample]);
  assert(fit.min[0]>=spec.clear);
  assert(fit.min.slice(3).every((z,i)=>z>swept.compared[2].near[i]));
  for(const t of entries){
    t.min=t.min.map(round);
    for(const v of Object.values(t.parts))v.d=round(v.d);
  }
  return {entries,shots,first,adjusted,smallest:round(smallest),holds:heldLight.size,
    path:hash(path),samples:path.length,code:sha(fitted())};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(process.argv[2]==='build')await compileTrial('.',fitted(),'Bronze');
  else if(process.argv[2]==='turn'){
    const out=await turn(capture(process.argv[3]??'out/work/clasp569'));
    console.log('Turn',hash(out),JSON.stringify(out));
  }
  else{
    const out=await study(capture(process.argv[2]??'out/work/clasp569'));
    console.log('Clearance',hash(out),JSON.stringify(out));
  }
}
