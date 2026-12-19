// Is the office contact just touching? Independently intersect segments
// cut from the transformed jar with the *interior* of the plaster face.
// No use of throw-skin's collision algorithm, outline or game sight cells.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {Plane,Ray,Vector3,Matrix4,Triangle} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {drive} from './throw-controls.mjs';
import {cases,key} from './throw-check.mjs';
import {releaseLab} from './throw-contact.mjs';
import {packed,carried} from './comfort-release.mjs';
import {distance,near} from './xr-shelter-stick.mjs';
import {arc,add,forward} from './throw-line.mjs';
import {digest,sha} from './locker-night.mjs';

const eq=assert.deepEqual;
const [old,trial,a,b,out,mode,...extra]=process.argv.slice(2);
assert(out&&!extra.length&&['--read','--make','--strict'].includes(mode));
const id='N31-mouse-open',test=cases.find(v=>key(v)===id);
const material='office_plaster',piece='copies: shatter crock',face=87;
const controls=[a,b].map(f=>JSON.parse(read(f)).rows.find(r=>r.id===id));
const [start,end]=controls.map(v=>v.w);
eq([start.velocity,start.pose,start.held],[end.velocity,end.pose,end.held]);
eq([end.held,end.gap],[end.from,0]);
eq(controls.map(q=>q.stop),[null,null]);
eq(controls[0].skin.forms,controls[1].skin.forms);
// Diagnostic geometry, not additional games. Never substitute a mixed
// start for a recorded release, or generalise one face to a clear room.
// Bits 1/2/4 = extra reach / lower height / left offset in the player's
// horizontal frame. Check BOTH endpoints against the observed crossings.
function place(mask){
  const {yaw,pitch}=start.pose;
  const shift=forward(yaw,(mask&4) ? -.25 : 0,(mask&2) ? -.3 : 0,(mask&1) ? .3*Math.cos(pitch)-.4 : 0);
  const p=add(start.from,shift);
  if(mask===0||mask===7){
    const actual=(mask?end:start).from;
    near(distance(p,actual),0,1e-10);return actual;
  }
  return p;
}
async function one(dir,doc,pin){
  const lab=await releaseLab(dir);
  try{
    const data=JSON.parse(read(doc)),row=data.rows.find(v=>v.id===id);
    eq(lab.identity,data.identity);eq(lab.identity.game,pin.game);
    const {site}=lab.m.pkg,room=JSON.parse(site.read('data/rooms.json')).office;
    const glb=site.read('dist/'+room.file);eq(sha(glb),room.sha256);
    const ab=glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength);
    const {scene}=await new GLTFLoader().parseAsync(ab,'');scene.updateMatrixWorld(true);
    const wall=scene.getObjectByName(material);assert(wall.isMesh&&wall.visible);
    const vertex=(geo,i,w)=>new Vector3().fromBufferAttribute(geo.attributes.position,i).applyMatrix4(w);
    const fixed=[0,1,2].map(i=>vertex(wall.geometry,wall.geometry.index.getX(3*face+i),wall.matrixWorld));
    const tri=new Triangle(...fixed),plane=new Plane().setFromCoplanarPoints(...fixed);
    const mesh=lab.copies.children.find(m=>m.name===piece),n=lab.props.shatter.place.findIndex(q=>q.code==='N31');
    // Copies start hidden. The game, not the examiner, enables them
    // when the night starts. Require visibility on every recorded step.
    assert(n>=0&&mesh.isInstancedMesh&&mesh.count>n);
    eq(mesh.userData.prop,'shatter');
    const {geometry:g}=mesh,edges=new Map();
    for(let k=0;k<g.index.count;k+=3)for(let j=0;j<3;j++){
      const pair=[g.index.getX(k+j),g.index.getX(k+(j+1)%3)].sort((x,y)=>x-y);
      edges.set(pair.join(':'),pair);
    }
    const movements=[],samples=[],states=[];
    let prior,basis;
    function intersect(p,q){
      const u=plane.distanceToPoint(p),v=plane.distanceToPoint(q);
      if(u*v>=0||Math.min(Math.abs(u),Math.abs(v))<1e-6)return null;
      const ray=new Ray(p,q.clone().sub(p).normalize());
      const hit=ray.intersectTriangle(...fixed,false,new Vector3());
      if(!hit)return null;
      const weights=tri.getBarycoord(hit,new Vector3()).toArray();
      if(Math.min(...weights)<=1e-7)return null;
      const t=p.distanceTo(hit)/p.distanceTo(q);
      near(t,u/(u-v),1e-8);near(plane.distanceToPoint(hit),0,1e-8);
      assert(t>0&&t<1);
      return {from:p.toArray(),to:q.toArray(),side:[u,v],weights,t,point:hit.toArray()};
    }
    function cuts(cur,prev,step){
      const atStep=[],travelled=[];
      for(const [i,j] of edges.values()){
        const hit=intersect(cur[i],cur[j]);if(hit)atStep.push({step,i,j,...hit});
      }
      if(prev)for(const [i,p] of cur.entries()){
        const hit=intersect(prev[i],p);if(hit)travelled.push({step,i,...hit});
      }
      return {atStep,travelled};
    }
    const observed=drive(lab,{...test,quiet:false},null,q=>{
      if(q.step<row.mark||q.step>=row.floor)return;
      const w=new Matrix4();mesh.getMatrixAt(n,w);mesh.updateWorldMatrix(true,false);w.premultiply(mesh.matrixWorld);
      assert(mesh.visible&&Math.abs(w.determinant())>1e-10&&q.air&&!q.broken);
      near(distance(new Vector3().setFromMatrixPosition(w).toArray(),q.point),0,1e-5);
      const cur=Array.from({length:g.attributes.position.count},(_,i)=>vertex(g,i,w));
      const orientation=w.clone().setPosition(0,0,0).toArray();
      basis??=orientation;eq(basis,orientation);
      const {atStep,travelled}=cuts(cur,prior,q.step);
      samples.push(...atStep);movements.push(...travelled);
      states.push([q.step,q.point,atStep.length,travelled.length]);prior=cur;
    },row.air);
    eq(digest(observed),row.active);eq(states.length,row.air-1);
    eq(states.map(q=>q[0]),Array.from({length:states.length},(_,i)=>row.mark+i));
    const first=movements.sort((x,y)=>x.step-y.step||x.t-y.t)[0]??null;
    const sample=samples.sort((x,y)=>Math.min(...y.side.map(Math.abs))-Math.min(...x.side.map(Math.abs)))[0]??null;
    const proof={game:pin.game,flight:row.flight,receipt:sha(read(doc)),glb:sha(glb),material,face,piece,
      wall:fixed.map(p=>p.toArray()),edges:edges.size,vertices:g.attributes.position.count,
      mark:row.mark,states:states.filter(q=>q[2]||q[3]),movementCuts:movements.length,
      sampledCuts:samples.length,first,sample,digest:digest([states,movements,samples])};
    // Rebuild the intact, airborne samples only. Use the same Float32
    // instance translation as the actual crock. Compare the exact vertex
    // and edge indices, not just whether any cut was found.
    const ids=xs=>xs.map(q=>[q.step,q.i,q.j??null]).sort();
    proof.indices=digest([ids(samples),ids(movements)]);
    if(pin===packed){
      const vertices=g.attributes.position.count;
      proof.predicted=Array.from({length:8},(_,mask)=>{
        const from=place(mask),path=arc(lab.m,from,start.velocity);
        let prev=null;
        const fixedCuts=[],motionCuts=[];
        for(const [j,p] of path.samples.slice(0,-1).entries()){
          const w=new Matrix4().fromArray(basis).setPosition(...p.map(Math.fround));
          const cur=Array.from({length:vertices},(_,i)=>vertex(g,i,w));
          const {atStep,travelled}=cuts(cur,prev,row.mark+j);
          fixedCuts.push(...atStep);motionCuts.push(...travelled);prev=cur;
        }
        return {mask,from,stop:path.stop,steps:path.count,last:path.last,sampled:fixedCuts.length,
          moving:motionCuts.length,indices:digest([ids(fixedCuts),ids(motionCuts)])};
      });
    }
    console.log(pin.game,'crossings',JSON.stringify({states:proof.states,first,sample}));
    return proof;
  }finally{await lab.close();}
}
const base=await one(old,a,packed),change=await one(trial,b,carried);
eq([base.glb,base.wall,base.mark],[change.glb,change.wall,change.mark]);
eq([base.movementCuts,base.sampledCuts],[0,0]);
assert(change.movementCuts>0&&change.sampledCuts>0);
for(const [mask,actual,source] of [[0,base,controls[0]],[7,change,controls[1]]]){
  const q=base.predicted[mask];
  eq([q.from,q.stop,q.steps,q.indices],[source.w.from,source.stop,source.air,actual.indices]);
  near(distance(source.last,q.last),0,1e-8);
}
console.log('Predicted on face 87, mask / sight stop / sampled / moving',
  JSON.stringify(base.predicted.map(c=>[c.mask,c.stop,c.sampled,c.moving])));
const data=Buffer.from(JSON.stringify({base,change})+'\n');
if(mode==='--make')write(out,data,{flag:'wx'});
assert(read(out).equals(data));
console.log('Office crossing SHA-256',sha(data));
if(mode==='--strict'){console.log('REFUSE new through-crossing',id);process.exitCode=2;}
