// R476. A synthetic standing control, not a walk and not a second night.
// Compare the complete paired hierarchies and the *step* into the catch.
// Measure a change in position against the preceding frame on the same
// build, not against another build's pose at the same time.
import assert from 'node:assert/strict';
import {Matrix4,Triangle,Vector3} from 'three';
import {C,hz,cast,map,rules,keySteps} from './catch-routes.mjs';
import {progress} from './catch-poses.mjs';
import {digest} from './locker-night.mjs';
import {actorOf,round} from './creature-geometry.mjs';

const eq=assert.deepEqual;
const gap=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const sample=({r})=>({
  body:r.root.position.toArray(),head:r.head.getWorldPosition(new Vector3()).toArray()
});
const pose=({nodes})=>nodes.map(n=>[n.visible,...n.matrix.toArray()]);
const rig=make=>{
  const c=make(map,rules),r=c.rigs[1],nodes=[];
  r.root.traverse(o=>nodes.push(o));c.reset();
  return {c,r,nodes};
};
const metrics=()=>({body:0,head:0,openingBody:0,openingHead:0});
const accumulate=(m,p,q,k)=>{
  const body=gap(p.body,q.body),head=gap(p.head,q.head);
  assert([body,head].every(Number.isFinite));
  if(k===0){
    m.openingBody=Math.max(m.openingBody,body);
    m.openingHead=Math.max(m.openingHead,head);
  }else{
    m.body=Math.max(m.body,body);
    m.head=Math.max(m.head,head);
  }
};

export async function starts(a,b){
  const makers=[];
  for(const pkg of [a,b])makers.push((await pkg.site.load('src/creatures/standins.js')).buildCreatures);
  const fine=2,summary=[];
  for(const far of [.4,.7,1,1.5]){
    const result={far,starts:0,samples:0,changed:0,changedStarts:0,changedBefore:0,
      peakShift:0,peakHeadShift:0,before:metrics(),after:metrics()};
    const offsets=new Set(),joints=new Set();
    for(const warm of [0,37,173,409,911])for(const h of [1.62,1.7])for(const weave of [C.weave,C.weaveHeadset??C.weave]){
      // Fresh rigs so residual rotations after reset are not mixed with the
      // effect of an unrelated earlier lunge (tested by the reset control).
      const both=makers.map(rig),[old,now]=both;
      eq(old.nodes.map(o=>[o.type,o.name]),now.nodes.map(o=>[o.type,o.name]));
      const from=[10,10-far],eye=[10,h,10],at=v=>cast.map((_,i)=>i===1?
        {awake:true,mode:'chase',lit:false,x:10,z:10-far,vx:0,vz:v}:
        {awake:false,mode:'wait',lit:false,x:0,z:0,vx:0,vz:0});
      const approach=at(1.5),stopped=at(0);
      // Zero warm-up is the stationary start, with no preceding gait.
      for(const g of both){
        for(let j=0;j<warm;j++)g.c.step(approach,null);
        g.c.place(warm?approach:stopped,eye);
        g.r.root.updateWorldMatrix(true,true);
        const photo=pose(g);
        g.c.place(warm?approach:stopped,eye);
        g.r.root.updateWorldMatrix(true,true);
        eq(pose(g),photo,'two draws without advancing a step');
      }
      let last=both.map(sample),changed=false;
      if(digest(pose(old))!==digest(pose(now)))result.changedBefore++;
      result.starts++;
      for(let n=0;n<=fine*keySteps.cut;n++){
        const k=n/fine,t=k/hz,{u,lit,shake}=progress(1,t);
        for(const {c,r} of both){
          if(n%fine===0)c.step(stopped,null);
          c.place(stopped,eye);
          c.lunge(1,from,eye,Math.PI,u,shake,lit,weave,Math.min(1,t/(C.turn*.5)));
          r.root.updateWorldMatrix(true,true);
          assert(r.root.visible&&r.head.visible);
        }
        const here=both.map(sample);
        result.samples++;
        if(k<=C.turn*hz/2){
          accumulate(result.before,last[0],here[0],k);
          accumulate(result.after,last[1],here[1],k);
        }
        last=here;
        let different=false;
        for(const [j,m] of old.nodes.entries()){
          const other=now.nodes[j];eq(m.visible,other.visible);
          if(!m.matrix.equals(other.matrix)){
            joints.add(j);different=true;
          }
          if(k>=C.turn*hz/2)assert(m.matrixWorld.equals(other.matrixWorld),'changed after lead-in '+[far,h,warm,k,j]);
        }
        if(!different)continue;
        changed=true;result.changed++;offsets.add(k);
        result.peakShift=Math.max(result.peakShift,gap(here[0].body,here[1].body));
        result.peakHeadShift=Math.max(result.peakHeadShift,gap(here[0].head,here[1].head));
      }
      if(changed)result.changedStarts++;
      eq(eye,[10,h,10]);eq(from,[10,10-far]);eq(stopped,at(0));eq(approach,at(1.5));
    }
    result.offsets=[...offsets].sort((a,b)=>a-b);result.joints=[...joints].sort((a,b)=>a-b);
    eq(result.starts,20);eq(result.samples,result.starts*(keySteps.cut*fine+1));
    console.log('Standing starts',JSON.stringify(result));summary.push(result);
  }
  console.log('STARTS VERIFIED',digest(summary));
}

// The unmodified four-height sweep calls lunge without place(). Exercise
// the other path explicitly for the part of the turn where it can differ.
// Clip actual triangles to the portion of a level 55-degree half-view
// between the eye and the 50 mm drawing plane. This is deliberately
// independent of sparse skin probes and of the per-pixel replay.
const near=.05,tan=Math.tan(55*Math.PI/180);
const bounds=[p=>-p.z-1e-6,p=>p.z+near-1e-6,
  p=>-p.z*tan+p.x,p=>-p.z*tan-p.x,p=>-p.z*tan+p.y,p=>-p.z*tan-p.y];
function crosses(a,b,c,planes){
  let face=[a,b,c];
  for(const bound of planes){
    const keep=[];
    for(let j=0;j<face.length;j++){
      const l=face[j],r=face[(j+1)%face.length],x=bound(l),y=bound(r);
      if(x>=0)keep.push(l);
      if((x<0)!==(y<0))keep.push(l.clone().lerp(r,x/(x-y)));
    }
    if(keep.length<3)return false;
    face=keep;
  }
  return true;
}
const zero=new Vector3(),nearest=new Vector3(),triangle=new Triangle();
function inspect(parts,eye,planes=bounds){
  let minimum=Infinity,which;
  const cut=[],inside=[];
  for(const {pts,tri,name} of parts){
    // All twelve meshes are closed convex boxes or triangulated spheres.
    const local=pts.map(p=>p.clone().sub(eye));
    let facesOut=0,clipped=false;
    for(const [i,j,k] of tri){
      const a=local[i],b=local[j],c=local[k];
      triangle.set(a,b,c);
      if(triangle.getNormal(nearest).dot(a)<0){
        facesOut++;
        if(!clipped&&Math.max(a.z,b.z,c.z)>-near&&Math.min(a.z,b.z,c.z)<0)
          clipped=crosses(a,b,c,planes);
      }
      const d=triangle.closestPointToPoint(zero,nearest).lengthSq();
      if(d<minimum){minimum=d;which=name;}
    }
    if(clipped)cut.push(name);
    if(!facesOut)inside.push(name);
  }
  const distance=Math.sqrt(minimum);
  assert(Number.isFinite(distance));
  return {which,distance:round(distance),close:distance<near,inside,cut};
}

// A vertex high above the camera can be less than 50 mm *ahead* without
// being within 50 mm of either eye. Test actual faces against each eye's
// frustum, including those that pass through a corner between pixel centres.
// Do not infer clearance from the head, the bulb centre or a zero mask.
export function lensClearance(actor,{camera,view,near:limit}){
  eq([limit,view[8],view[9],view[11]],[near,0,0,-1]);
  const inverse=new Matrix4().fromArray(camera).invert();
  assert(Math.abs(inverse.determinant()-1)<1e-6);
  const x=view[0],y=view[5];assert(x>0&&y>0);
  const planes=[...bounds.slice(0,2),p=>-p.z+x*p.x,p=>-p.z-x*p.x,
    p=>-p.z+y*p.y,p=>-p.z-y*p.y];
  const parts=actor.geometry().map(({pts,tri,name})=>({
    name,tri,pts:pts.map(p=>p.applyMatrix4(inverse))
  }));
  const depth=name=>Math.min(...parts.find(p=>p.name===name).pts.map(v=>-v.z));
  const head=depth('head'),lamp=Math.min(depth('stalk'),depth('bulb'));
  return {...inspect(parts,zero,planes),head:round(head),lamp:round(lamp)};
}
export function lensReport(rows){
  const least=name=>rows.reduce((l,r)=>l[name]<=r[name]?l:r);
  const nearest=least('distance');
  return {samples:rows.length,distance:nearest.distance,part:nearest.which,when:nearest.k,
    head:least('head').head,lamp:least('lamp').lamp,
    short:rows.filter(r=>r.lamp<near).map(r=>[r.k,r.lamp]),
    flags:rows.filter(r=>r.inside.length||r.cut.length||r.close)};
}
export async function placed(pkg){
  const make=(await pkg.site.load('src/creatures/standins.js')).buildCreatures;
  const reader=actorOf(make,1),heights=[1.2,1.62,1.7,1.95],rows=[],again=[];
  const last=hz*C.turn*.5;
  assert(pkg.site.read('src/main.js').toString().includes('16 / 9, 0.05, 140)'));
  for(const warm of [0,37,173,409,911])for(const h of heights)for(const far of [.4,.7,1,1.5])
  for(const [view,weave] of [['flat',C.weave],['headset',C.weaveHeadset??C.weave]]){
    const {c,r,nodes}=rig(make),eye=[10,h,10],from=[10,10-far];
    const at=v=>cast.map((_,j)=>j===1?{awake:true,mode:'chase',lit:false,x:10,z:from[1],vx:0,vz:v}:
      {awake:false,mode:'wait',lit:false,x:0,z:0,vx:0,vz:0});
    const chase=at(1.5),rest=at(0);
    for(let j=0;j<warm;j++)c.step(chase,null);
    const snapshot=()=>nodes.map(n=>[...n.position,...n.quaternion,...n.scale]);
    for(let k=0;k<=last;k+=.5){
      const t=k/hz,{u,lit,shake}=progress(1,t);
      if(Number.isInteger(k))c.step(rest,null);
      const draw=()=>{
        c.place(rest,eye);
        c.lunge(1,from,eye,Math.PI,u,shake,lit,weave,k/last);
        r.root.updateWorldMatrix(true,true);return snapshot();
      };
      const frame=draw();
      const delta=Math.max(...draw().flat().map((v,j)=>Math.abs(v-frame[Math.floor(j/10)][j%10])));
      assert(Number.isFinite(delta));
      if(delta>1e-10)again.push({warm,h,far,view,k,delta});
      reader.at(frame);
      const parts=reader.geometry();
      for(const side of [-.032,0,.032]){
        const test=inspect(parts,new Vector3(eye[0]+side,h,eye[2]));
        rows.push({warm,h,far,view,k,side,...test});
      }
    }
    eq(eye,[10,h,10]);eq(rest,at(0));
  }
  eq(rows.length,5*heights.length*4*2*(2*last+1)*3);
  const flags=rows.filter(m=>m.close||m.inside.length||m.cut.length);
  for(const h of heights){
    const t=rows.filter(q=>q.h===h),worst=t.reduce((a,b)=>a.distance<=b.distance?a:b);
    console.log('Placed',h,t.length,'eye samples; minimum',JSON.stringify(worst));
  }
  if(flags.length)console.log('Placed failure',JSON.stringify(flags.slice(0,6)));
  if(again.length)console.log('Redraw failure',JSON.stringify(again.slice(0,6)));
  console.log('PLACED CHECK',pkg.summary.game,rows.length,'samples,',flags.length,'flags,',
    again.length,'redraw differences',digest({rows,again}));
  pkg.site.clean();
  return {rows,flags,again};
}
