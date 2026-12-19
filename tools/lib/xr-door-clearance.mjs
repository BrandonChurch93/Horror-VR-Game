// Distances to the actual triangles at the recorded orientations. The
// grip's marker is the drawn last index segment, *not* the controller.
// For the other hand, use the ray origin checked against the torch foot.
// Neither point is a collision hull. Do not call these hand clearances.
import assert from 'node:assert/strict';
import {Matrix4,Triangle,Vector3} from 'three';
import {near} from './xr-shelter-stick.mjs';
const eq=assert.deepEqual;
const mm=x=>Math.round(x*1000);

function surface(lab,pair,side,marker){
  const places=lab.record.place.filter(p=>p.code===pair.code);
  eq(places.length,2);eq(places.map(v=>v.x),pair.hinges);
  const q=new Vector3(...marker),nearPoint=new Vector3(),tri=new Triangle();
  const M=new Matrix4();
  let best=null,visibleExtent=-Infinity,triangles=0;
  for(const [j,p] of places.entries()){
    const a=p.rot+p.swing*pair.degrees[j];
    M.makeRotationY(a*Math.PI/180).setPosition(p.x,0,p.z);
    for(const mesh of lab.copies.children){
      const {index,attributes:{position}}=mesh.geometry;
      const material=mesh.userData.part;
      assert(['metal','glass'].includes(material));
      const fill=(v,k)=>v.fromBufferAttribute(position,index.getX(k)).applyMatrix4(M);
      for(let i=0;i<index.count;i+=3){
        fill(tri.a,i);fill(tri.b,i+1);fill(tri.c,i+2);triangles++;
        for(const v of [tri.a,tri.b,tri.c])visibleExtent=Math.max(visibleExtent,side*(v.z-pair.z));
        tri.closestPointToPoint(q,nearPoint);
        const distance=nearPoint.distanceTo(q);assert(Number.isFinite(distance));
        if(!best||distance<best.distance)best={distance,leaf:j,material,triangle:i/3,point:nearPoint.toArray()};
      }
    }
  }
  const plane=side*(marker[2]-pair.z),bound=plane-visibleExtent;
  assert(bound>0&&best.distance>=bound-1e-8&&triangles>0);
  near(new Vector3(...best.point).distanceTo(q),best.distance,1e-10);
  return {planeMm:mm(plane),nearestMm:mm(best.distance),zBoundMm:Math.floor(bound*1000),
    witness:best,triangles};
}

export function clearance(lab,visit){
  const {side,role,code}=visit.test;
  const index=role==='grip',point=index?'drawn index end':'beam origin';
  const {up,ahead}=lab.api.XR.torch;
  const results=['outside','first','swing','wide','held','release','shut'].map(label=>{
    const f=visit.trace.find(v=>v.label===label),p=f.pair;
    eq([p.code,f.pace,f.grab,f.use],[code,'still',false,false]);
    // The two controllers have identity rotation throughout this test.
    // The facing is reversed for an approach from the north.
    const [x,y,z]=f.lens;
    [x,y+up,z-side*ahead].forEach((v,i)=>near(v,f.from[i],.0001));
    const marker=index?f.point:f.from;
    const now=surface(lab,p,side,marker);
    const closed=surface(lab,{...p,degrees:[0,0]},side,marker);
    if(!p.degrees[0])eq(now,closed);
    const mmFromPlane=mm(side*((index?f.hand:f.from)[2]-p.z));
    return {label,step:f.step,angle:p.degrees[0],mmFromPlane,marker,...now,closedMm:closed.nearestMm};
  });
  const [out,first,swing,wide,held]=results;
  eq([out.mmFromPlane,out.angle,first.mmFromPlane,first.angle,wide.angle],[1001,0,999,-6*side,-90*side]);
  eq([out.planeMm-first.planeMm,swing.planeMm,held.planeMm],[2,wide.planeMm,wide.planeMm]);
  assert(first.nearestMm>first.closedMm&&wide.nearestMm>wide.closedMm);
  return {point,results};
}

// A separate, deliberately conservative measurement along the run. Project
// the glass + metal envelope to the floor. Transform the measured eye centre
// and the two tracked points back into each leaf's local coordinates. This is
// NOT the distance to the nearest polygon, nor a sweep of the player's body.
// Compare the same path to the same rectangles left shut as a control.
export function passage(lab,route){
  const {door,test,commands,samples}=route,{side}=test;
  const places=lab.record.place.filter(v=>v.code===door.code);
  eq(places.map(v=>v.x),door.hinges);
  const [[xmin,,zmin],[xmax,,zmax]]=lab.identity.bounds;
  const step=l=>commands.find(c=>c.label===l).step;
  const from=step('hips'),until=step('beyond');
  const run=samples.filter(q=>q.step>from&&q.step<=until);
  const hz=lab.m.hz,speed=lab.m.data.rules.player.run;
  eq([run.length,run[0].step,run.at(-1).step,run.length*speed/hz],[42,from+1,until,2.8]);
  const first=condition=>run.find(condition).step;
  const full=first(q=>q.angles.every(a=>Math.abs(a)===lab.leaf.pushed));
  const feet=first(q=>side*(q.z-door.z)<=0);
  const centre=first(q=>q.flat[0][1]<=0);
  eq([full,feet,centre],[step('body')+14,full,full+1]);
  function gap([x,z],angles){
    return Math.min(...places.map((p,i)=>{
      const t=(p.rot+p.swing*angles[i])*Math.PI/180,dx=x+(door.x-p.x),dz=z*side;
      const u=dx*Math.cos(t)-dz*Math.sin(t),v=dx*Math.sin(t)+dz*Math.cos(t);
      return Math.hypot(Math.max(0,xmin-u,u-xmax),Math.max(0,zmin-v,v-zmax));
    }));
  }
  const points=['eye centre','free grip','beam origin'].map((name,j)=>{
    const distances=run.map(q=>gap(q.flat[j],q.angles));
    const min=Math.min(...distances),at=run[distances.indexOf(min)].step;
    const wouldOverlap=run.filter(q=>gap(q.flat[j],[0,0])===0).map(q=>q.step);
    // Flat samples are rounded to six decimals. Reserve 1 micrometre
    // before rounding down to whole mm in this nominal geometry check.
    const lowerMm=Math.floor((min-.000001)*1000);
    assert(lowerMm>0&&wouldOverlap.length>0);
    return {name,lowerMm,at,wouldOverlap};
  });
  return {speed,from,until,steps:run.length,full,feet,centre,points};
}
