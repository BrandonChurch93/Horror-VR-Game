// R644. Independent room and player checks on *recorded* instance matrices.
// The geometry reader follows R642, but the separation tests cover motion.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4,Euler,Quaternion,Box3,Triangle} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rules,map,sha,hash,hz} from './listener-walk.mjs';
import {rack as digest} from './rack-build.mjs';
const eq=assert.deepStrictEqual,vec=(...p)=>new Vector3(...p);
const near=(a,b,e=1e-6)=>assert(Math.abs(a-b)<e,`${a} vs ${b}`);
function gap(a,b){
  const x=Math.max(0,a.min.x-b.max.x,b.min.x-a.max.x);
  const y=Math.max(0,a.min.y-b.max.y,b.min.y-a.max.y);
  const z=Math.max(0,a.min.z-b.max.z,b.min.z-a.max.z);
  return Math.sqrt(x*x+y*y+z*z);
}
const readBox=box=>new Box3(...box.map(a=>vec(...a)));
async function load(root,path,expected){
  const b=read(join(root,'public',path));eq(sha(b),expected);
  const doc=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
  const source=[];doc.scene.updateMatrixWorld(true);
  doc.scene.traverse(o=>{
    if(!o.isMesh)return;
    const g=o.geometry.clone().applyMatrix4(o.matrixWorld),p=g.attributes.position;
    eq(g.index.count%3,0);
    source.push({name:o.name,index:g.index.array,points:Array.from({length:p.count},(_,i)=>vec().fromBufferAttribute(p,i))});
  });
  return source;
}
function mesh(src,m=new Matrix4()){
  const box=new Box3(),faces=[];
  for(const {name,points,index} of src){
    const world=points.map(p=>p.clone().applyMatrix4(m));
    for(let j=0;j<index.length;j+=3){
      const v=[world[index[j]],world[index[j+1]],world[index[j+2]]];
      const b=new Box3().setFromPoints(v);box.union(b);
      faces.push({name,v,b});
    }
  }
  return {m:m.toArray(),box,faces};
}

import {first,stop,sub,expected} from './topple-arc.mjs';
import {matrix,pose} from './rack-sweep.mjs';
// The trace came through JSON. Preserve strict equality for all nonzero
// values; JSON.stringify(-0) emits 0 even when a Matrix4 has a signed zero.
const endpoint=down=>matrix(down).toArray().map(v=>Object.is(v,-0)?0:v);
const up=endpoint(false),flat=endpoint(true);
const yaw=273*Math.PI/180, keys=['left','right','torch'];
const floorName='armour_floor';
const rounding=5e-6; // world metres: includes Float32 storage of two 24.3 m translations
// ||d²r/dk²|| <= (2.4 m)*(max angular speed² + max acceleration).
// The 2.4 includes .16 m of vertical lift. Bounding errors refer to the
// approved GLB, the checked turn and this fixed interval in BODY steps.
const rate=1.5*Math.PI/(2*(stop-first)),accel=Math.PI/(2*(stop-first)**2);
const bend=steps=>rounding+2.4*(rate**2+accel)*steps**2/8;
function checkMatrix(values,y,angle){
  const m=new Matrix4().compose(vec(10.7,y,24.3),new Quaternion().setFromEuler(new Euler(0,yaw,angle,'YXZ')),vec(1,1,1));
  eq(values.length,16);
  m.elements.forEach((x,i)=>near(values[i],Math.fround(x),1e-7));
}
export function verifyPose(row,hit,trial){
  const {k,item,copy,parts}=row,down=hit&&k>=first;
  const [y,angle]=expected(k,hit,trial);
  // R642 validates both complete original poses, including the tag and mesh.
  if(!down||!trial||k>=stop)return pose(row,true,down);
  eq([item.code,item.as,item.canThrow,item.drawn,item.tall,item.kind,item.knock],['N15','copy',false,'fallen',2.22,'clang',rules.hand.bump]);
  eq([copy.code,copy.kind,copy.shown,copy.n,copy.room],['N15','rack',true,0,'armour']);
  eq([copy.home.x,copy.home.z,copy.home.swing],[10.7,24.3,0]);near(copy.home.rot,yaw);
  near(copy.at[1],y,1e-10);near(copy.turn[2],angle,1e-10);
  eq([copy.at[0],copy.at[2],copy.turn[0],copy.turn[1]],[10.7,24.3,yaw,0]);
  eq(parts.map(p=>p.slice(0,3)),[['metal',1,372],['turned',1,84],['wood',1,108]]);
  checkMatrix(parts[0][3],y,angle);
  for(const [,,,p] of parts)eq(p,parts[0][3]);
  return [k,copy.at,copy.turn,parts[0][3]];
}
export async function lab(root){
  const {rack}=JSON.parse(read(join(root,'data/props.json')));
  const R=map.noise[14];
  eq([R.code,R.kind,R.reach,R.x,R.y],['N15','clang','wing',10.7,24.3]);
  eq([rack.sha256,rack.place,rack.box],[digest,[{code:'N15',room:'armour',rot:273,x:R.x,y:0,z:R.y}],[[-.16,0,-.32],[.16,2.22,.32]]]);
  const model=await load(root,rack.file,digest);
  const hall=mesh(await load(root,'rooms/armour.glb','9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c'));
  const floor=hall.faces.filter(f=>f.name===floorName),walls=hall.faces.filter(f=>f.name!==floorName);
  eq([floor.length,walls.length],[40,8226]);assert(floor.every(f=>f.b.min.y===0&&f.b.max.y===0));
  const points=model.flatMap(m=>m.points);
  // World height = cos(tip) * local.y + sin(tip) * (local.x + .16).
  // Both coefficients are nonnegative. Check every GLB vertex and make
  // sure a point on the supporting edge exists at *all* angles.
  assert(points.every(v=>v.y>=-1e-7&&v.x>=-.1600001&&Math.hypot(v.x,v.y)+.16<2.4));
  const feet=points.filter(v=>Math.abs(v.x+.16)<1e-7&&Math.abs(v.y)<1e-7);
  assert(feet.length>=2);
  const at=m=>mesh(model,new Matrix4().fromArray(m));
  eq(at(up).faces.length,564);
  return {model,at,walls,floor,feet};
}
// The support edge is not a fixed hinge. For a vertex (x,0,z) on it
// the horizontal component before yaw is (x*cos(tip),z). Every point on
// its path therefore lies on the segment joining its two resting places.
// A single convex floor triangle containing ALL segment endpoints with
// clearance contains the whole strip. Sampling alone could miss a crack.
export function support({feet,floor},arc){
  const pts=[...new Map(feet.map(p=>[p.toArray().join(','),p])).values()];
  eq(pts.length,4);
  const c=Math.cos(yaw),s=Math.sin(yaw);
  const project=({x,y,z},u)=>{
    eq(y,0);assert(x>=-.16&&x<-.1599999);
    return vec(10.7+c*x*u+s*z,0,24.3-s*x*u+c*z);
  };
  const ends=pts.flatMap(p=>[project(p,1),project(p,0)]);
  let error=0;
  eq([arc[0][0],arc.at(-1)[0],arc.length],[first,stop,(stop-first)*sub+1]);
  for(const [i,[k,height,tip,values]] of arc.entries()){
    eq(k,first+i/sub);
    const [y,a]=expected(k,true,true);near(height,y,1e-10);near(tip,a,1e-10);
    const m=new Matrix4().fromArray(values);
    for(const p of pts){
      const actual=p.clone().applyMatrix4(m),ideal=project(p,Math.cos(tip));
      error=Math.max(error,actual.distanceTo(ideal));
    }
  }
  assert(error<rounding);
  let face=-1,margin=-Infinity;
  for(const [i,{v}] of floor.entries()){
    let bound=Infinity;
    for(let j=0;j<3;j++){
      const a=v[j],b=v[(j+1)%3],third=v[(j+2)%3];
      const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz);
      const cross=p=>dx*(p.z-a.z)-dz*(p.x-a.x);
      const sign=Math.sign(cross(third));
      if(!sign||len===0){bound=-Infinity;break;}
      for(const p of ends)bound=Math.min(bound,sign*cross(p)/len-rounding);
    }
    if(bound>margin){face=i; margin=bound;}
  }
  assert(face>=0&&Number.isFinite(margin)&&margin>0,'no continuous floor support certificate');
  return {points:pts.length,face,margin,error,trace:hash([ends,floor[face].v])};
}
function corridor(a,b){
  const out=a.box.clone().union(b.box);
  const faces=a.faces.map((q,i)=>q.b.clone().union(b.faces[i].b));
  return {out,faces};
}
// Test all hall geometry; broad phase discards a face only when it has
// a certified larger separation than the smallest lower bound so far.
export function room(lab,arc){
  const {at,walls,floor}=lab;
  const turns=[],readings=[],minima=[],lowest=[],floorCount=[];
  let prior=null,closest=Infinity,which=null;
  eq(arc.length,(stop-first)*sub+1);
  for(const [i,[k,y,angle,values,player]] of arc.entries()){
    eq(k,first+i/sub);
    const [a,b]=expected(k,true,true);near(y,a,1e-10);near(angle,b,1e-10);
    checkMatrix(values,y,angle);
    if(k===first)eq(values,up);if(k===stop)eq(values,flat);
    const current=at(values);
    near(current.box.min.y,0,1e-6);lowest.push(Math.abs(current.box.min.y));
    const feet=new Map();
    for(const {v} of current.faces)for(const q of v)if(Math.abs(q.y)<1e-6)feet.set(q.toArray().join(','),q);
    assert(feet.size>0);
    for(const q of feet.values()){
      const p=q.clone();p.y=0;
      assert(floor.some(f=>new Triangle(...f.v).closestPointToPoint(p,vec()).distanceTo(p)<1e-6),'unsupported');
    }
    turns.push(angle);floorCount.push(feet.size);
    if(prior){
      const {out,faces}=corridor(prior,current);
      let bound=Infinity;
      for(const f of walls){
        if(gap(f.b,out)>=bound)continue;
        for(const t of faces){
          const d=gap(t,f.b);
          if(d>=bound)continue;
          bound=d;
          if(d<closest){closest=d;which=[k-1/sub,k,f.name];}
        }
      }
      minima.push(bound);
    }
    readings.push([k,player,current.box,feet.size]);prior=current;
  }
  const adjusted=closest-bend(1/sub);
  assert(adjusted>0&&minima.every(d=>d>=closest&&Number.isFinite(d)));
  return {samples:turns.length,intervals:minima.length,unique:new Set(turns).size,rack:prior.faces.length,
    hall:walls.length,floor:floor.length,up:floorCount[0],down:floorCount.at(-1),leastFeet:Math.min(...floorCount),
    floorError:Math.max(...lowest),hallMargin:adjusted,which,allowance:bend(1/sub),trace:hash([readings,minima,turns])};
}

// Other copies are not part of the baked room. A common, very conservative
// XZ envelope is sufficient here: for each prop, include the full sweep
// of every vertex about its recorded local origin under ANY rotation.
// Covers the listed, non-translated placements only, not throwing N16.
export async function placed(root,lab,arc){
  const props=JSON.parse(read(join(root,'data/props.json')));
  const full=new Box3(),traced=[];
  for(const [k,,,values] of arc){
    const m=new Matrix4().fromArray(values);
    for(const part of lab.model)for(const point of part.points)full.expandByPoint(point.clone().applyMatrix4(m));
    const point=lab.feet[0].clone().applyMatrix4(m);
    near(point.y,0,1e-6);traced.push([k,point.x,point.z]);
  }
  const [from,to]=[traced[0],traced.at(-1)];
  const travel=Math.hypot(from[1]-to[1],from[2]-to[2]);
  near(travel,.16,1e-6);
  eq([from[0],to[0],traced.length],[first,stop,337]);
  const margins=[];
  for(const [name,info] of Object.entries(props)){
    for(const p of info.place??[]){
      if(p.room!=='armour'||p.code==='N15')continue;
      const parts=await load(root,info.file,info.sha256);
      let radius=0;
      for(const part of parts)for(const a of part.points)radius=Math.max(radius,a.length());
      assert(radius>0);
      const dx=Math.max(0,p.x-full.max.x,full.min.x-p.x),dz=Math.max(0,p.z-full.max.z,full.min.z-p.z);
      const margin=Math.hypot(dx,dz)-radius-bend(1/sub)-rounding;
      assert(margin>0,p.code+' needs a closer test');
      margins.push({name,code:p.code,at:[p.x,p.z],radius,margin});
    }
  }
  eq(margins.map(t=>t.code).sort(),['D10','D10','J6','J6','J6','J6','N16','N17']);
  return {travel,extent:[full.min.toArray(),full.max.toArray()],margins,edge:hash(traced)};
}

// Reconstitute each posed shape, not the controller ray or a grip point.
// A shape may be reused only if *every* posed vertex on the page was
// rechecked, and the maximum world drift was smaller than 1 micrometre.
function hand(q,key,cache){
  const b=q.tools,part=b.shapes[key];
  const {xyz,index,x,error}=part;
  if(key==='torch')eq(x,b.world);
  assert(error>=0&&error<1e-6&&x.length===16&&x.every(Number.isFinite));
  if(xyz){
    eq(error,0);eq(xyz.length%3,0);eq(index.length%3,0);
    assert(xyz.every(Number.isFinite)&&index.every(i=>Number.isInteger(i)&&i>=0&&3*i<xyz.length));
    if(cache[key])eq(cache[key].index,index);
    cache[key]={xyz,index};
  }
  const {xyz:points,index:ix}=cache[key],m=new Matrix4().fromArray(x);
  const world=Array.from({length:points.length/3},(_,i)=>vec().fromArray(points,3*i).applyMatrix4(m));
  const box=new Box3().setFromPoints(world),claimed=readBox(b[key]);
  for(const side of ['min','max'])for(const dim of ['x','y','z'])near(box[side][dim],claimed[side][dim],error+1e-10);
  assert(world.length>0&&ix.length>0&&box.getSize(vec()).length()<.6);
  return {world,index:ix,box,error};
}
function between(a,b){
  const box=a.box.clone().union(b.box);
  let faces;
  return {box,triangles:()=>{
    if(faces)return faces;
    faces=[];
    for(let i=0;i<a.index.length;i+=3){
      const t=new Box3();
      for(let j=0;j<3;j++){
        const k=a.index[i+j];t.expandByPoint(a.world[k]);t.expandByPoint(b.world[k]);
      }
      faces.push(t);
    }
    return faces;
  }};
}
function toolGap(faces,shape){
  let closest=Infinity,refined=0;
  for(const f of faces){
    const d=gap(f,shape.box);
    if(d>=closest)continue;
    if(d>.02){closest=d;continue;}
    // A zero box distance never proves contact. Refine narrow margins
    // against each indexed surface before treating a route as clear.
    for(const g of shape.triangles()){closest=Math.min(closest,gap(f,g));refined++;}
  }
  return {closest,refined};
}
const get=v=>v.log.filter(r=>r.k>=2430&&r.k<=2505);
export function track(v){return hash(get(v).map(({k,now:q,head,rig})=>[k,q.at,q.eye,q.parts,q.tools,head,rig]));}
export function clear(lab,v,p,reference){
  const rows=get(v),cache={},margins=[],stats={},seen=[],counts={};
  let prior,refined=0,drift=0;
  eq(rows.length,76);eq([rules.hand.body,rules.hand.eye,hz],[.04,1.62,60]);
  const measure=(k,name,d)=>{
    assert(Number.isFinite(d));
    if(!stats[name]||stats[name].d>d)stats[name]={k,d};
    margins.push([k,name,d]);
  };
  for(const [i,row] of rows.entries()){
    const {now:q,head,rig,k}=row;
    eq(k,2430+i);eq(q.held,-1);
    if(k<=2460||!p.reverse&&k<=2490){
      near(q.at[0],8.5+i*rules.player.run/hz);
      near(q.at[1],p.hit?24.7:24.8);
      if(i)eq(q.pace,'run');
    }
    near(head.y,1.62);near(head.x,rig.x);near(head.z,rig.z);
    const values=verifyPose(q,p.hit,true)[3];
    if(reference&&p.hit&&k>=first&&k<=stop)eq(values,reference[(k-first)*sub][3],'live vs fractional '+k);
    const rack=lab.at(values);
    const guard=new Box3().setFromPoints([vec(q.at[0],0,q.at[1]),vec(rig.x,head.y,rig.z)]);
    const shapes={};
    for(const key of keys){
      const piece=shapes[key]=hand(q,key,cache);
      const count=[piece.world.length,piece.index.length/3];counts[key]??=count;eq(counts[key],count);
      drift=Math.max(drift,piece.error);
    }
    if(prior){
      const {faces}=corridor(prior.rack,rack);
      const margin=bend(1),box=prior.guard.clone().union(guard);
      measure(k-1,'body',Math.min(...faces.map(q=>gap(q,box)))-rules.hand.body-margin);
      for(const key of keys){
        const shape=between(prior.shapes[key],shapes[key]),d=toolGap(faces,shape);
        measure(k-1,key,d.closest-margin-1e-6);refined+=d.refined;
      }
    }
    seen.push([k,q.at,values,head,rig]);
    prior={shapes,rack,guard};
  }
  const pass=Object.values(stats).every(q=>q.d>0);
  return {pass,stats,counts,steps:seen.length,intervals:seen.length-1,refined,drift,
    allowance:bend(1)+1e-6,measure:hash(margins),trace:track(v)};
}
export function compareArcs(base,trial){
  eq(base.early,trial.early);eq(trial.early,[2836,47.25,'listener',[[41,'clang','N15']]]);
  eq([base.side,trial.side],['base','trial']);eq(Object.keys(base.all),Object.keys(trial.all));
  for(const name in base.all){
    const left=base.all[name],right=trial.all[name];
    if(name==='knock'||name==='again'){
      const {poses,fractions,...rest}=left,{poses:q,fractions:p,...other}=right;
      eq(rest,other);assert.notEqual(poses,q);assert.notEqual(fractions,p);
    }else eq(left,right,name);
  }
  eq(base.trace.map(([k,,,,p])=>[k,p]),trial.trace.map(([k,,,,p])=>[k,p]));
  eq(hash(trial.trace),trial.all.knock.fractions);
  return hash([base.all,trial.all]);
}
export function evidence(w,id){
  const a=read(join(w,'checks491-'+id+'.out'),'utf8').trim().split('\n');
  assert(a.at(-1).endsWith(' exit 0')&&a.at(-1).includes('491'+id+' '));
  const rows=a.filter(q=>q.startsWith('Arc '));eq(rows.length,1);return JSON.parse(rows[0].slice(4));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,...rest]=process.argv.slice(2);eq(rest,[]);
  const a=evidence(w,'baseArcLate'),b=evidence(w,'trialArc'),seal=compareArcs(a,b);
  const bounds=room(await lab(join(w,'trial491')),b.trace);
  console.log('Other paths',seal,JSON.stringify(b.all.again.knocks),b.all.shield.samples);
  console.log('Hall',JSON.stringify(bounds));
}
