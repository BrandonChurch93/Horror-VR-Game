// R799. Count both eyes against the *transformed* steel. Keep the
// fixed R798 front as an independent positive control. All intersections
// are two-sided and reported separately from what a camera can see.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {Box3,Ray,Triangle,Vector3} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {batch,bounds,crossing,props,points,xyz} from './scuttle-scene.mjs';
import {solid} from './rebate-stall.mjs';
import {angle,axes,pull} from './burst-front.mjs';

const eq=assert.deepStrictEqual,fix=x=>+x.toFixed(6),V=(...p)=>new Vector3(...p);
const names=['linked','east'],list=a=>a.flatMap(q=>q.faces);
async function borrow(){
  const u=new URL('./grille-sight.mjs?burst',import.meta.url),code=readFileSync(u,'utf8');
  eq(sha(code),'f4904797dd278936c78071d7d3450b13ecc3afc771e66697caf8a01c6395335e');
  const hook='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  // Other controls load via the same hook text. A distinct module URL
  // prevents another registration from reusing this hook's x binding.
  register('data:text/javascript,'+encodeURIComponent(hook)+'#burst799',{data:{url:u.href,code:code+'\nexport {L,reader,art,study};'}});
  return import(u.href);
}
const {L,reader,art,study,ranges}=await borrow();
for(const fn of [reader.batches,reader.snapshot,reader.readEye,L.nearby,art.together,study])eq(typeof fn,'function');
export {ranges};
const both=faces=>faces.flatMap(f=>[f,{name:f.name,tri:[...f.tri].reverse()}]);
function select(raw,model){
  const by=g=>{
    const found=raw.world.filter(q=>q.g===g);eq(found.length,1);return found[0];
  };
  const fixed=by(model.mesh.geometry),doors=model.doors.map(m=>by(m.geometry));
  eq(raw.world.filter(o=>o.name==='office_metal').length,3);
  return {fixed,doors};
}
function shell(raw,fixed){
  const side={west:[],eastWall:[],roof:[],rear:[]};
  for(const f of fixed.faces){
    if(!f.tri.every(p=>p.x>=20.29999&&p.x<=22.10001&&p.y>=-.00001&&p.y<=1.90001&&p.z>=39.14999&&p.z<=39.85001))continue;
    const on=(k,x)=>f.tri.every(p=>Math.abs(p[k]-x)<.00001);
    const key=on('x',20.3)?'west':on('x',22.1)?'eastWall':on('y',1.9)?'roof':on('z',39.85)?'rear':null;
    assert(key,'unmoved sheet in front: '+JSON.stringify(f));side[key].push(f);
  }
  const wall=Object.entries(side).map(([k,fs])=>{assert(fs.length>=4);return solid(batch(k,fs));});
  const floor=raw.world.filter(o=>o.name==='office_floor');eq(floor.length,1);
  return [...wall,solid(batch('floor',floor[0].faces.filter(f=>f.tri.every(p=>Math.abs(p.y)<1e-5))))];
}
// This box bounds the *whole* quarter-turn, not just the shut and
// open poses. Also test the actual room batches outside the cabinet.
// Count every non-degenerate surface against the moving steel, including
// the rest of the exported metal. The visor and prompts are not solids.
const fan=new Box3(V(20.30,0,37.94),V(22.10,1.90,39.79));
function neighbours(raw,fixed,doors,cache){
  const out=[];
  for(const q of raw.world){
    if(doors.includes(q)||props.includes(q.name)||['way edge','way panel'].includes(q.name))continue;
    if(!q.box.intersectsBox(fan))continue;
    if(!cache.has(q)){
      const faces=q.faces.filter(({tri})=>{
        if(q===fixed&&tri.every(p=>p.x>=20.29999&&p.x<=22.10001&&p.y>=-.00001&&p.y<=1.90001&&
          p.z>=39.14999&&p.z<=39.85001))return false; // tested as shell
        return fan.intersectsTriangle(new Triangle(...tri));
      });
      cache.set(q,solid(batch(q.name,faces)));
    }
    const near=cache.get(q);
    if(near.faces.length)out.push(near);
  }
  return out;
}
function sweepRoom(doors,objects){
  const hits={};
  for(const [i,d] of doors.entries()){
    assert(fan.containsBox(d.box));
    const piece=named(d,names[i]);
    for(const o of objects)collision(hits,piece,o);
  }
  return hits;
}
// Apertures and relief make a point inside a bounding box inconclusive.
// For successive steps at rest, intersect each eye's actual travel
// segment with both skins, without back-face culling. Do not use this
// test across a cut or a moving leaf.
function sightline(raw,doors,prev,k,phase,fade){
  const pts=points(raw),contacts={},inside=[];
  for(const [i,eye] of pts.entries()){
    const name=['left','right','centre'][i];
    for(const [j,door] of doors.entries()){
      const key=name+'/'+names[j];
      if(door.box.containsPoint(eye))inside.push(key);
      if(!prev||phase!=='night'||prev.k!==k-1)continue;
      const origin=prev.pts[i],d=eye.clone().sub(origin),length=d.length();
      if(!length)continue;
      const ray=new Ray(origin,d.normalize()),point=V();
      if(!ray.intersectsBox(door.box))continue;
      for(const {tri} of door.faces){
        if(ray.intersectTriangle(...tri,false,point)&&point.distanceTo(origin)<=length+1e-9)
          (contacts[key]??=[]).push(xyz(point));
      }
    }
  }
  const covered=prev?.fade===1&&fade===1;
  if(phase==='caught')eq(inside,[]);
  return {pts,contacts,inside,covered};
}
function named(q,name){return solid({...q,name});}
function moving(raw){
  const hands=raw.world.filter(q=>props.includes(q.name)).map(solid);
  eq(hands.length,3);
  const grips=[...raw.grip,...raw.world.filter(q=>['way panel','way edge'].includes(q.name))].map(solid);
  return {hands,grips,actor:raw.actor.map(solid)};
}
function collision(hits,a,b){
  const v=crossing(a,b);
  if(v)hits[a.name+'/'+b.name]=v.point??['coplanar or tangent',v.i,v.j];
}
function touches(parts,doors,walls,original){
  const {actor,hands,grips}=parts,contacts={},control={},prop={},room={};
  const pieces=doors.map((o,j)=>named(o,names[j]));
  for(const item of [...actor,...hands,...grips]){
    for(const door of pieces)collision(contacts,item,door);
    if(original)collision(control,item,original);
  }
  collision(contacts,...pieces);
  for(const wall of walls){
    for(const door of pieces)collision(contacts,door,wall);
    for(const item of [...actor,...hands,...grips])collision(room,item,wall);
  }
  for(const o of actor)for(const p of [...hands,...grips])collision(prop,o,p);
  return {contacts,control,prop,room};
}
// Linear intermediate actor and hand vertices are a supplemental sweep,
// NOT extra game poses. Sample the hinge at the actual fractional angle,
// not on a chord between the moving panel endpoints.
function tween(p,q,t){
  function lerp(a,b){
    eq([a.name,a.faces.length],[b.name,b.faces.length]);
    return batch(a.name,a.faces.map(({tri,name},j)=>({name,tri:tri.map((v,k)=>v.clone().lerp(b.faces[j].tri[k],t))})));
  }
  return Object.fromEntries(['actor','hands','grips'].map(key=>{
    eq(p[key].length,q[key].length);
    return [key,p[key].map((a,j)=>lerp(a,q[key][j]))];
  }));
}
function verifyArc(doors,a){
  const s=Math.sin(a),c=Math.cos(a);
  for(const [i,{g,faces}] of doors.entries()){
    eq(faces.length,g.index.count/3);
    const [x,,z]=axes[i];
    for(const [j,f] of faces.entries())for(const [k,v] of f.tri.entries()){
      const p=V().fromBufferAttribute(g.attributes.position,g.index.getX(3*j+k));
      const u=p.x-x,w=p.z-z;
      assert(v.distanceTo(V(x+c*u+s*w,p.y,z-s*u+c*w))<1e-9);
    }
  }
  return xyz(V(...pull).applyMatrix4(doors[0].world));
}
function view(raw,grid,steel,cache,check,pixels){
  const world=L.nearby(raw,cache),images=[],controls=[];
  const eyes=raw.lenses.map((_,e)=>{
    const hard=check||pixels?reader.readEye(raw,e):null;
    if(hard)controls.push({mask:hard.out.mask,bounds:hard.out.bounds.head??null});
    if(pixels)images.push(grid?L.picture(reader,art,raw,e,grid,hard):art.eyePixels(hard));
    return study(raw,e,world,steel,grid,hard);
  });
  return {eyes,controls,pair:pixels?art.together(...images):null};
}
export function scanner(model){
  const cache=new WeakMap(),take=reader.batches(),frozen=take(model.control,model.control.matrixWorld,'office_metal',-1);
  assert(!model.control.parent);
  const old=L.steel({world:[frozen]}),plate=solid(batch('front',old.filter((_,j)=>!(j%2))));
  eq(old.length,2*model.proof.removed);
  let walls,prev,station,shaft,priorEyes;
  const arc=[],between=[],nearby=new WeakMap();
  function measure(ctx,{depth=true,check=false,pixels=false,before=false,sweep=true}={}){
    const {k,phase,elapsed,state:s}=ctx,a=model.drive(ctx),fade=fix(s.veil.dark);
    const raw=reader.snapshot(ctx,take,false),grid=raw.pane?L.opening(ctx):null;
    eq([raw.overlay.length,!!grid],[0,s.hide.on]);
    if(grid)eq(grid.gap,.01);
    const {fixed,doors}=select(raw,model),parts=moving(raw);
    walls??=shell(raw,fixed);
    assert(walls.every(w=>w.faces.length));
    const catching=phase==='caught',others=catching?neighbours(raw,fixed,doors,nearby):[];
    eq(a,catching?angle(elapsed):0);
    if(catching){
      eq([s.hide.on,parts.grips.length,s.catch.steps],[false,0,elapsed]);
      if(elapsed<=12){
        const position=verifyArc(doors,a);
        arc.push([elapsed,fix(a*180/Math.PI),position,doors.map(bounds)]);
        if(sweep&&prev){
          for(let i=1;i<8;i++){
            const t=i/8,age=elapsed-1+t;
            const r=angle(age);model.set(r);
            const mid=model.doors.map(o=>take(o,o.matrixWorld,o.name,-1));
            verifyArc(mid,r);
            const hits=touches(tween(prev,parts,t),mid,walls,null);
            between.push([age,hits.contacts,sweepRoom(mid,others)]);
          }
          model.set(a);
          for(const [i,m] of model.doors.entries())assert(doors[i].world.equals(m.matrixWorld));
        }
        prev=parts;
      }
    }
    const hits=touches(parts,doors,walls,plate);
    if(catching){
      hits.adjacent=sweepRoom(doors,others);
      hits.neighbours=others.map(o=>[o.name,o.faces.length]);
    }
    if(station!==doors[0]){station=doors[0];shaft=both(list(doors));}
    const now=depth?view(raw,grid,shaft,cache,check,pixels):null;
    if(pixels)eq(fade,0);
    let original;
    if(before){
      const world=raw.world.flatMap(o=>o===fixed?[frozen]:doors.includes(o)?[]:[o]);
      eq(world.filter(o=>o.name==='office_metal').length,1);
      original=view({...raw,world},grid,old,cache,true,pixels);
    }
    const path=sightline(raw,doors,priorEyes,k,phase,fade);
    priorEyes=phase==='night'?{k,fade,pts:path.pts}:null;
    const row={step:k,phase,elapsed,fade,angle:fix(a*180/Math.PI),
      lenses:path.contacts,envelope:path.inside,covered:path.covered,
      slot:grid?.y.slice(1,5).map(fix)??null,view:hash(raw.lenses),actor:hash(raw.actor.map(q=>q.world.elements)),
      grips:parts.grips.map(g=>g.name),eyes:now?.eyes,...hits};
    return {row,controls:now?.controls,pair:now?.pair,original,doors,parts,walls,raw};
  }
  return {measure,arc,between};
}
export function report(rows,key){
  return Object.fromEntries([...new Set(rows.flatMap(r=>Object.keys(r[key])))].map(k=>{
    const first=rows.find(r=>r[key][k]);
    return [k,[ranges(rows,r=>r[key][k]),first[key][k]]];
  }));
}
