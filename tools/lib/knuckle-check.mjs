// R800. Recover the actual draws first. Reject a missing or additional
// stand-in. Only then substitute physical hardware in the derived pass.
import assert from 'node:assert/strict';
import {Box3,Color,Matrix4,Ray,Triangle,Vector3} from 'three';
import {hash} from './listener-walk.mjs';
import {borrow,flat} from './knuckle-front.mjs';
import {batch,props,points,xyz} from './scuttle-scene.mjs';
import {solid} from './rebate-stall.mjs';
import {angle} from './burst-front.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new Vector3(...p),fix=x=>+x.toFixed(6);
const {reader,shell,moving,collision,tween,view,both,L,ranges,report}=await borrow('burst-check',
  'a90ba6ac06f016411e6471690956ae79ac2aec1ec02d6f7e26680086e527b4f9',
  'reader,shell,moving,collision,tween,view,both,L');
export {ranges,report};
const fixtures=['west','centre','east','sockets','crank','shaft0','shaft1'];
const movingParts=['pull','push0','push1'];
const standins=['way edge','way panel','way edge inside'];
const zone=new Box3(V(20.22,0,37.90),V(22.18,1.97,39.86));
// R168's dull green locator is visible only when H22 is available
// and the player isn't inside. Keep all THREE draws and their material;
// move them out to the fixed jambs instead of through the hinge path.
// Other hiding spots and the closed-night boards aren't this marker.
function frameReader(take,marks){
  return (mesh,world,name,index)=>{
    if(name==='night things: boxes'){
      const {x,y,z}=V().setFromMatrixPosition(world),d=x-21.2;
      const size=V().setFromMatrixScale(world).toArray().map(n=>+n.toFixed(3));
      const top=Math.abs(d)<1e-5&&Math.abs(y-1.9)<1e-5;
      const post=Math.abs(Math.abs(d)-.4)<1e-5&&Math.abs(y-.95)<1e-5;
      if((top||post)&&Math.abs(z-39.1)<1e-5){
        const c=new Color();mesh.getColorAt(index,c);
        eq(c.getHexString(),'2f5a3a');eq(size,top?[.86,.06,.06]:[.06,1.9,.06]);
        const w=new Matrix4().makeScale(top?1.92:.06,top?.06:1.90,.06);
        w.setPosition(21.2+(top?0:Math.sign(d)*.93),top?1.93:.95,39.2);
        marks.push(index);
        return take(mesh,w,name,index);
      }
    }
    return take(mesh,world,name,index);
  };
}
function neighbours(raw,fixed,panels,cache){
  const out=[];
  for(const o of raw.world){
    if(panels.includes(o)||props.includes(o.name)||!o.box.intersectsBox(zone))continue;
    if(!cache.has(o)){
      const faces=o.faces.filter(({tri})=>{
        if(o===fixed&&tri.every(p=>p.x>=20.29999&&p.x<=22.10001&&p.y>=-.00001&&p.y<=1.90001&&
          p.z>=39.14999&&p.z<=39.85001))return false; // the shell has its own tests
        return zone.intersectsTriangle(new Triangle(...tri));
      });
      cache.set(o,solid(batch(o.name,faces)));
    }
    const near=cache.get(o);
    if(near.faces.length)out.push(near);
  }
  return out;
}
function contacts(parts,pieces,walls,near){
  const {actor,hands}=parts;
  const steel={},grip={},other={},room={},gear={},frame={};
  for(const q of pieces){
    assert(zone.containsBox(q.box),q.name);
    for(const h of hands)collision(movingParts.includes(q.name)?grip:steel,h,q);
    for(const a of actor)collision(other,a,q);
    for(const wall of [...walls,...near])collision(frame,q,wall);
    // The centre, its mountings and plungers form one assembly.
    // Test both other leaves against the complete assembly.
    if(!['west','east'].includes(q.name)){
      collision(frame,q,pieces[0]);collision(frame,q,pieces[2]);
    }
  }
  collision(frame,pieces[0],pieces[2]);
  for(const a of actor)for(const h of hands)collision(gear,a,h);
  for(const wall of walls)for(const a of [...actor,...hands])collision(room,a,wall);
  return {steel,grip,other,frame,gear,room};
}
function gaze(raw,pieces,prev){
  // Test in leaf coordinates so a moving door cannot be treated as
  // stationary. This chord between samples is not a continuous sweep.
  const pts=points(raw),hits={},local=[];
  for(const [j,o] of pieces.entries()){
    const inv=o.world.clone().invert();
    const p=pts.map(v=>v.clone().applyMatrix4(inv));local.push(p);
    if(!prev)continue;
    for(const [i,b] of p.entries()){
      const a=prev[j][i],d=b.clone().sub(a),len=d.length();
      if(!len)continue;
      const ray=new Ray(a,d.normalize()),hit=V();
      if(!ray.intersectsBox(o.g.boundingBox))continue;
      const pt=k=>V().fromBufferAttribute(o.g.attributes.position,o.g.index.getX(k));
      for(let k=0;k<o.g.index.count;k+=3){
        if(ray.intersectTriangle(pt(k),pt(k+1),pt(k+2),false,hit)&&hit.distanceTo(a)<=len+1e-9)
          hits[['left','right','centre'][i]+'/'+o.name]=xyz(hit.applyMatrix4(o.world));
      }
    }
  }
  return {local,hits};
}
const named=(o,name)=>({...solid(o),g:o.g,world:o.world,name});
export function scanner(model){
  const take=reader.batches(),cache=new WeakMap(),room=new WeakMap(),extra=[];
  const entries=Object.entries(model.nodes),ids=entries.map(([name])=>name);
  eq([...ids].sort(),[...fixtures,...movingParts].sort());eq(ids.slice(0,3),['west','centre','east']);
  const fromNodes=()=>entries.map(([name,m])=>named(take(m,m.matrixWorld,m.name,-1),name));
  let walls,priorEyes,previous;
  function measure(ctx,{depth=false,pixels=false,check=false,substeps=true}={}){
    const {k,phase,elapsed,state:s}=ctx,q=model.drive(ctx),anchors=model.set(q);
    const marks=[],before=reader.snapshot(ctx,frameReader(take,marks),false),grid=before.pane?L.opening(ctx):null;
    eq(marks.length,ctx.game.body.state.phase==='hidden'?0:3);
    const removed=[...before.world,...before.grip].filter(o=>standins.includes(o.name));
    if(removed.length)eq(s.way.drawn?.code,'H22');
    const raw={...before,world:before.world.filter(o=>!removed.includes(o)),grip:[]};
    const by=m=>{const a=raw.world.filter(o=>o.g===m.geometry);eq(a.length,1);return a[0];};
    const fixed=by(model.mesh),panels=entries.map(([,m])=>by(m)),pieces=panels.map((o,i)=>named(o,ids[i]));
    eq([raw.world.filter(o=>o.name==='office_metal').length,raw.world.some(o=>standins.includes(o.name))],[11,false]);
    const parts=moving(raw);eq(parts.grips.length,0);
    walls??=shell(raw,fixed);
    const near=neighbours(raw,fixed,panels,room),hits=contacts(parts,pieces,walls,near);
    const w=s.way.drawn,grasp=w?.code==='H22'&&w.held;
    let gripError=null;
    if(grasp){
      const j=w.mode==='in'?0:w.rest[0]<21.2?1:2;
      gripError=anchors[j].distanceTo(V(...w.handle));
      assert(gripError<1e-8,'handle missed actual player target '+[k,gripError]);
    }
    const path=gaze(raw,pieces,priorEyes?.k===k-1&&phase==='night'?priorEyes.local:null);
    priorEyes=phase==='night'?{local:path.local,k}:null;
    if(phase==='caught'){
      eq([q.fold,q.burst,!!grid,removed.length],[0,angle(elapsed),false,0]);
      if(elapsed>0&&elapsed<=12&&substeps){
        assert(previous);
        for(let j=1;j<8;j++){
          const t=j/8,age=elapsed-1+t;
          model.set({...flat(),burst:angle(age)});
          const middle=fromNodes(),sample=tween(previous,parts,t);
          const {steel,grip,other,frame}=contacts(sample,middle,walls,near);
          extra.push({age,steel,grip,other,frame});
        }
        model.set(q);
        for(const [i,[,m]] of entries.entries())assert(m.matrixWorld.equals(panels[i].world));
      }
      previous=parts;
    }
    if(grid)eq(grid.gap,.01);
    const now=depth||pixels?view(raw,grid,both(panels.flatMap(o=>o.faces)),cache,check,pixels):null;
    const fade=fix(s.veil.dark);
    if(pixels)eq(fade,0);
    const row={step:k,phase,elapsed,fade,body:ctx.game.body.state.phase,slot:!!grid,
      gripError,anchors:anchors.map(xyz),removed:removed.map(o=>o.name),marks,
      view:hash(raw.lenses),actor:hash(raw.actor.map(o=>o.world.elements)),
      fold:fix(q.fold*180/Math.PI),burst:fix(q.burst*180/Math.PI),
      travel:[q.d,...q.push].map(v=>fix(v*1000)),lenses:path.hits,eyes:now?.eyes,...hits};
    return {raw,row,parts,pieces,walls,pair:now?.pair,controls:now?.controls};
  }
  return {measure,extra};
}
