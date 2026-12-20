// R493, a framing check, not a playthrough. Decode the controller tapes.
// Then compare two viewing angles against the *static* Loading dock. No
// renderer, visibility verdict, edited tape or predicted catch photograph.
// node tools/lib/van-xr-gaze.mjs [out/work/checks384-vanFlight.out]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Raycaster,Vector3,DoubleSide,Scene} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {XR} from '../../src/xr/numbers.js';
import {makeHide} from '../../src/xr/hide.js';
import {names,schedule,original} from './van-xr-route.mjs';
import {size,lens,field,site,column,world,board} from './xr-cover-field.mjs';
import {hash,sha,hz,per,map,nav,rules,world as simulation} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {makeBody as makeRig} from '../../src/xr/body.js';

const eq=assert.deepEqual;
const near=(a,b,e=1e-5)=>assert(Number.isFinite(a)&&Math.abs(a-b)<e,a+' vs '+b);
const rad=d=>d*Math.PI/180, deg=a=>a*180/Math.PI;
const H=site('H2'),van=map.furn.find(q=>q.id==='van'),hide=map.hides[H.i];
const dock='d4627b971562c6d54c2234c2abe939b7329fbfd87179a691abe9a50a656d8123';
const nose=van.x1-H.place[0],eye=H.place[1],roof=hide.roof;
const [x,,z]=H.place;
const pins={
  'src/core/time.js':'1ef36ad30b3f2585ce52f573c5ac9264ef3f84699cbc60021d933e3b4ad60c5b',
  'src/xr/words.js':'8664f2ab7c5698b688a124de79e96362b9e5ede9715596b7a0dd2f7bf2983848',
  'src/game/body.js':'71bf092d40275b8dcc5e7d955ae133a75ff54e957a4016b7ca619b9052b20874',
  'data/free.u8':'aaa92f315b18e0a80b92db7707da0ada284ef06cb161201173e98f871d59e8b9',
  'data/sight.u8':'719260734e8aa1678fd744a488394114a893a7e68ddc971a97665e077fd85d8f',
  'src/xr/body.js':'0befc56610cae2ac9f498fce909c4f0c9f77d6130098cca64810948bc5138e9d',
  'src/xr/index.js':'8444c7dc0793aae21f6a206a5bae58e5726500d270b2a59bab16e5837e9fe0cd',
  'src/xr/hide.js':'9bdf1561f142d364209db8952bc2482d177d1fbb54a4da7ae8083781552891e0',
  'src/xr/numbers.js':'2d76fbc61bdaad4ce1f3a3da7e5e03af5ef4453a6fe156ec83ffa936e8e5f905',
  'data/map.json':'f0864cb956a743d66d3a7c1776aaaf7548768774f9e4f5d03fb4b3302cca4037',
  'data/nav.json':'f1a612dab85adb10078aac5d5f38d7df44317f98f6a56b4f9a978b211647272c',
  'config/rules.json':'ef1cd7c7ca609cd4f27c4529f2c249f3de1597ba929a829024c837da94001ae5',
  'node_modules/iwer/lib/device/XRDeviceBase.js':'aac61d81560ab879323248d29b59822787da3123f32783632d63ef356716ecef',
  'node_modules/iwer/build/iwer.min.js':'954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844'
};

// YXZ: extract elevation from the forward vector; don't mistake the
// yaw applied by body.face for an automatic lift of the player's gaze.
export function angles(head) {
  assert(Array.isArray(head)&&head.length===7&&head.every(Number.isFinite));
  const q=head.slice(3),norm=Math.hypot(...q);near(norm,1,2e-7);
  const [a,b,c,d]=q.map(v=>v/norm);
  const up=2*(a*d-b*c),east=-2*(a*c+b*d),north=1-2*(a*a+b*b);
  assert(Math.hypot(east,north)>1e-6,'vertical gaze has no unique yaw');
  return {pitch:deg(Math.atan2(up,Math.hypot(east,north))),yaw:deg(Math.atan2(-east,north)),
    roll:deg(Math.atan2(2*(a*b+c*d),1-2*(a*a+c*c)))};
}

export function held(plan) {
  const {name,tape,commands,timeline,payload:{rows,eye:n}}=plan;
  eq([rows.length,n,hz,per],[timeline.length,size,60,15]);
  const k=timeline.findIndex(r=>r.label==='take');
  assert(k>12&&k+2<rows.length);
  eq(timeline.slice(k-12,k+2).map(t=>t.label),[...Array(12).fill('reach'),'take','let go']);
  const head=rows[k].head;
  for(let j=k-1;j<rows.length;j++){
    eq(rows[j].head,head,'head moved while waiting at packet '+j);
    if(j>k+1)eq(timeline[j].label,'wait');
  }
  eq(rows.slice(k,k+2).map(r=>r.left.buttons[1]),[1,0]);
  const a=angles(head);
  near(head[1],1.07);near(a.yaw,90);near(a.pitch,-48);near(a.roll,0);
  eq([head[0],head[2]],[0,0]);
  const reference=schedule(name);
  eq([hash(rows),commands,tape,timeline],[reference.commands,reference.commands,reference.tape,reference.timeline]);
  return {name,commands,take:timeline[k].k,start:timeline[k-1].k,end:timeline.at(-1).k,
    samples:rows.length-k+1,localY:head[1],...a};
}

// Level view is a separate control. Change only local pitch in a COPY
// after the first scheduled photo following the earlier hidden event.
// Never pass this into either original visit. No effect on either hand,
// position, yaw, duration, packet order, sampled steps or waiting time.
export function lookOnly(plan,hiddenStep) {
  const base=held(plan);eq(base.name,'sprint');
  assert(Number.isSafeInteger(hiddenStep)&&hiddenStep>base.take);
  const {timeline,payload:{rows,marks}}=plan,first=marks.find(k=>k>=hiddenStep);
  const start=timeline.findIndex(q=>q.k===first);assert(start>0);
  const copy=structuredClone(rows),changed=[],pose=angles(rows[start].head);
  for(let j=start+1;j<copy.length;j++){
    const row=copy[j],k=timeline[j].k;
    eq(timeline[j].label,'wait');
    const t=Math.min(1,(k-first)/hz),u=t*t*(3-2*t);
    const p=rad((1-u)*pose.pitch)/2,y=rad(pose.yaw)/2;
    const sp=Math.sin(p),cp=Math.cos(p),sy=Math.sin(y),cy=Math.cos(y);
    row.head=[...row.head.slice(0,3),...[cy*sp,sy*cp,-sy*sp,cy*cp].map(Math.fround)];
    const a=angles(row.head);
    near(a.pitch,(1-u)*pose.pitch);near(a.yaw,pose.yaw);near(a.roll,pose.roll);
    changed.push([k,a.pitch]);
  }
  assert(changed.length>4);near(changed.at(-1)[1],0);
  const strip=row=>({...row,head:row.head.slice(0,3)});
  eq(copy.map(strip),rows.map(strip));eq(copy.slice(0,start+1),rows.slice(0,start+1));
  eq(hash(rows),base.commands);assert.notEqual(hash(copy),base.commands);
  const stop=changed.findIndex(([,d])=>Math.abs(d)<1e-5);
  assert(stop>=0&&changed.slice(stop).every(([,d])=>Math.abs(d)<1e-5));
  return {after:first,pitch:changed.slice(0,stop+1),changed:changed.length,control:hash(copy)};
}

// Both emulated eyes have a square 90 degree frustum. Heights are in
// metres above the floor at a forward plane, NOT distances along a ray.
// This is a bound on the centre line, not on the diagonal field of view.
export function limits(pitch,d) {
  assert(Number.isFinite(d)&&d>=nose&&Number.isFinite(pitch)&&pitch>=-60&&pitch<=0);
  const topSlope=Math.tan(rad(pitch+45)),roofSlope=(roof-eye)/nose;
  const y=eye+topSlope*d,high=eye+Math.min(topSlope,roofSlope,H.top/H.f)*d;
  const low=Math.max(0,eye+H.floor/H.f*d);
  return {metres:d,topEdge:y,sillEdge:eye+roofSlope*d,interval:high>low?[low,high]:null,
    floorAtTop:topSlope<0?-eye/topSlope:null};
}

// Load only the static original triangles, not a box around the van.
// There is no light map, figure, game-time prop or prompt in this query.
export async function room(bytes=read('public/rooms/dock.glb')) {
  const data=JSON.parse(read('data/rooms/dock.json'));
  eq([sha(bytes),data.sha256,bytes.length],[dock,dock,data.bytes]);
  const meta=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
  eq([meta.images,meta.textures,meta.buffers[0].uri],[undefined,undefined,undefined]);
  const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
  scene.updateMatrixWorld(true);
  eq(scene.children.map(m=>[m.name,m.geometry.index.count/3,m.material.side]),[
    ['dock_floor',22,DoubleSide],['dock_metal',1976,DoubleSide],['dock_plaster',230,DoubleSide],['dock_wood',2076,DoubleSide]]);
  const ray=new Raycaster();
  function first(a,b) {
    const start=new Vector3(...a),dir=new Vector3(...b).sub(start),dist=dir.length();
    assert(dist>0&&Number.isFinite(dist));
    ray.set(start,dir.normalize());
    const hit=ray.intersectObject(scene,true)[0];
    return {free:!hit||hit.distance>=dist-1e-6,first:hit?.object.name??null,at:hit?.point.toArray()??null};
  }
  // Broad phase only. A triangle whose box overlaps the volume might
  // still miss every ray. Zero candidates, on the other hand, rules
  // out every static triangle on any segment contained in the volume.
  function bounds(low,high) {
    for(const p of [low,high])assert(p.length===3&&p.every(Number.isFinite));
    assert(low.every((v,k)=>v<high[k]));
    const pad=1e-6;
    return scene.children.map(m=>{
      const {attributes:{position},index}=m.geometry;
      const points=Array.from({length:position.count},(_,j)=>
        new Vector3().fromBufferAttribute(position,j).applyMatrix4(m.matrixWorld).toArray());
      assert(points.every(p=>p.every(Number.isFinite)));
      let possible=0;
      for(let j=0;j<index.count;j+=3){
        const t=[0,1,2].map(k=>points[index.getX(j+k)]);
        const outside=low.some((a,k)=>t.every(p=>p[k]<a-pad)||t.every(p=>p[k]>high[k]+pad));
        if(!outside)possible++;
      }
      return {name:m.name,triangles:index.count/3,possible};
    });
  }
  return {first,bounds,dispose:()=>scene.children.forEach(m=>{m.geometry.dispose();m.material.dispose();})};
}

// Sample the central meridian, halfway between columns 159 and 160, at
// each row centre. Trace to the actual room. Count rows reaching each
// distance with no static obstruction and through the UNFEATHERED pane.
export function section(probe,i,pitch) {
  const {origin,ray}=lens(i,0,pitch),o=world(H,origin),rays=[];
  for(let y=0;y<size;y++){
    const [,up,fwd]=ray((size-1)/2,y);
    if(fwd<=0)continue;
    const slope=up/fwd;
    if(slope*H.f<=H.floor||slope*H.f>=H.top)continue;
    const hit=probe.first(o,[o[0]+6,o[1]+6*slope,o[2]]);
    const reach=hit.at?hit.at[0]-x:Infinity;
    assert(reach>0);
    rays.push({y,slope,reach,stop:hit.first});
  }
  const distances=[nose,3,6].map(d=>{
    const a=limits(pitch,d),reach=rays.filter(r=>r.reach+1e-6>=d);
    const heights=reach.map(r=>eye+d*r.slope);
    // Independent screen/height bound. A room object may remove a row
    // within the interval but can't give us a row outside that interval.
    assert(heights.every(h=>a.interval&&h>=a.interval[0]-1e-6&&h<=a.interval[1]+1e-6));
    const rows=reach.map(q=>q.y);
    const spans=[];
    for(const y of rows){
      const last=spans.at(-1);
      if(last&&y===last[1]+1)last[1]=y;else spans.push([y,y]);
    }
    return {...a,count:rows.length,rows:spans,metresHigh:rows.length?[Math.min(...heights),Math.max(...heights)]:null};
  });
  const stops={};
  for(const {stop} of rays)stops[stop??'no hit']=(stops[stop??'no hit']??0)+1;
  return {eye:i,at:o,clear:rays.length,stops,distances};
}

// A vertical line at a recorded *navigation node*, not an assertion
// about the location or width of any piece of a moving character.
export function lateral(probe,node,turn) {
  assert(Number.isSafeInteger(node)&&node>=0&&node<nav.x.length);
  const at=[nav.x[node],nav.y[node]],line=column(H,at,turn);
  const eyes=line.eyes.map((v,i)=>{
    const cam=lens(i,turn),o=world(H,cam.origin);
    const pixel=cam.project([line.right,0,line.forward]);
    const test=probe.first(o,[at[0],eye,at[1]]);
    return {...v,origin:o,pixel,inImage:!!pixel&&pixel.every(a=>a>0&&a<size),staticPathAtEyeHeight:test.free};
  });
  return {...line,node,eyes};
}

// The game draws a world-fixed, temporary interior over the room and
// under the words. Check the triangles actually built by makeHide, not
// just the angular bounds of our independent rectangle. Sample BLACK
// opacity, not the final perceived brightness or a creature silhouette.
function vanSpot(free) {
  const spot=makeBody({nav,map,free,sight:simulation.sight,rules}).hides[H.i];
  eq([spot.i,spot.code,spot.kind,spot.posture,spot.roof,spot.node],[H.i,H.code,hide.kind,hide.posture,roof,1051]);
  eq([spot.x,spot.eye,spot.z],H.place);eq(spot.piece,van);
  eq([spot.ex,spot.ez],H.exit);eq([spot.lx,spot.lz],H.lookPoint);
  return spot;
}
export function shell() {
  const scene=new Scene(),view=rules.stage.hide;
  eq(view.byKind,false);
  const rig=makeHide({scene,view:()=>({band:view.band,dim:view.dim,upright:!!view.upright,fov:rules.hand.fov})});
  const spot=vanSpot(new Uint8Array(read('data/free.u8')));
  rig.frame({spot,eye:spot.eye});
  scene.updateMatrixWorld(true);
  const [m]=scene.children,mat=m.material,col=m.geometry.attributes.color;
  eq([scene.children.length,m.visible,m.name,m.renderOrder,m.frustumCulled,m.geometry.index.count,col.itemSize],
    [1,true,'xr hide',997,false,180,4]);
  eq([mat.vertexColors,mat.opacity,mat.transparent,mat.depthTest,mat.depthWrite,mat.side],[true,1,true,false,false,DoubleSide]);
  eq(m.position.toArray(),H.place);near(m.rotation.y,rad(H.yaw));
  const ray=new Raycaster();
  function opacity(o,target) {
    assert(m.visible);
    const start=new Vector3(...o),d=new Vector3(...target).sub(start);
    assert(d.length()>0&&Number.isFinite(d.length()));
    ray.set(start,d.normalize());
    const hits=ray.intersectObject(m);
    assert(hits.length);
    const samples=hits.map(t=>{
      const weights=t.barycoord.toArray(),ids=[t.face.a,t.face.b,t.face.c];
      near(weights.reduce((a,b)=>a+b),1);
      const alpha=ids.map(j=>{
        eq([col.getX(j),col.getY(j),col.getZ(j)],[0,0,0]);
        return col.getW(j);
      });
      const black=alpha.every(a=>a===alpha[0]) ? alpha[0] :
        weights.reduce((sum,b,k)=>sum+b*alpha[k],0);
      return {face:t.faceIndex,at:t.point.toArray(),black};
    });
    // Where two triangles share an edge, either one gives the same answer.
    for(const q of samples)near(q.black,samples[0].black);
    return samples[0];
  }
  function dispose(){
    rig.hide();eq(m.visible,false);m.geometry.dispose();mat.dispose();
  }
  return {opacity,dispose};
}

// All same-row navigation points across the length of the van.
// "In the frame" is tested for a LEVEL head turned 90 degrees right.
// This is a counterfactual turn, not a third recorded controller tape.
export function sideRow(probe) {
  const overlay=shell(),ref=nav.hides.find(h=>h.code===H.code);
  const nodes=nav.x.flatMap((u,i)=>nav.y[i]===hide.ey&&u>=van.x0&&u<=van.x1?[i]:[]);
  assert(nodes.includes(ref.node));
  try{
    const onAxis=[0,1].map(i=>{
      const o=world(H,lens(i).origin),q=overlay.opacity(o,[hide.look[0],eye,hide.look[1]]);
      near(q.black,H.dim);
      return q;
    });
    const rows=nodes.map(n=>{
      const {at,bearing,eyes}=lateral(probe,n,-90);
      eq(nav.room[n],nav.room[ref.node]);
      const target=[at[0],eye,at[1]];
      return {node:n,at,bearing,eyes:eyes.map(e=>{
        const hit=overlay.opacity(e.origin,target);
        if(e.inPane)near(hit.black,H.dim);
        if(!e.inOuter)near(hit.black,1);
        return {framed:e.inImage,clear:e.staticPathAtEyeHeight,hit};
      })};
    });
    return {node:ref.node,height:eye,turn:-90,onAxis,rows};
  }finally{overlay.dispose();}
}

// Check an area, not just one ray at a navigation point. Take two
// adjacent grid intervals either side of the search point and the
// space between floor and sill. These are NOT character dimensions.
// A level quarter turn right looks along world +z; image right is -x.
// Compare that direct calculation to the independent ray for every
// native sample here. Neither this turn nor a new opening is in a tape.
export function sideWindow(probe,row) {
  const {node,turn,rows}=row,mid=rows.findIndex(q=>q.node===node);
  assert(mid>=2&&mid+2<rows.length);
  const strip=rows.slice(mid-2,mid+3),plane=hide.ey,depth=plane-z;
  eq([turn,H.yaw,node,nav.cell,depth],[-90,-90,1051,.5,1.5]);
  eq(strip.map(r=>r.at),[-2,-1,0,1,2].map(k=>[nav.x[node]+k*nav.cell,plane]));
  const lo=strip[0].at[0],hi=strip.at(-1).at[0],axis=Array.from({length:size},(_,j)=>j);
  const overlay=shell(),scale=depth/(size/2),span=v=>[v[0],v.at(-1)];
  try{
    const eyes=[0,1].map(i=>{
      const cam=lens(i,turn),o=world(H,cam.origin),{facets}=field(H,i,turn,0,'right');
      const at=(level,c)=>level+(size/2-c-.5)*scale;
      const cols=axis.filter(j=>at(o[0],j)>lo&&at(o[0],j)<hi);
      const ys=axis.filter(j=>at(o[1],j)>0&&at(o[1],j)<roof);
      assert(cols.length&&ys.length);
      const low=[lo,at(o[1],ys.at(-1)),z],high=[hi,at(o[1],ys[0]),plane];
      assert(o.every((v,k)=>v>=low[k]&&v<=high[k]));
      const meshes=probe.bounds(low,high);
      const faces={};
      let samples=0,opaque=0,other=0;
      for(const b of ys)for(const a of cols){
        const target=[at(o[0],a),at(o[1],b),plane];
        const v=cam.ray(a,b),projected=world(H,cam.origin.map((u,k)=>u+depth*v[k]));
        target.forEach((u,k)=>{near(projected[k],u,1e-10);assert(u>=low[k]&&u<=high[k]);});
        const hit=overlay.opacity(o,target);
        assert(hit.at[2]>o[2]&&hit.at[2]<plane);
        faces[hit.face]=(faces[hit.face]??0)+1;
        if(hit.black===1)opaque++;
        // Independent aperture model: pane, feather, exit grip or
        // instruction rectangle. Do not mistake text for a room ray.
        if(facets[b*size+a])other++;
        samples++;
      }
      return {i,origin:o,columns:span(cols),rows:span(ys),low,high,meshes,
        samples,opaque,other,faces};
    });
    return {centre:node,from:lo,to:hi,sill:roof,plane,turn,eyes,
      scope:'pixel centres in a hypothetical level right turn; static mesh and temporary interior only'};
  }finally{overlay.dispose();}
}

// Bound the *continuous* strip at the side wall, including its edges,
// unlike the sampled grid above. This only measures available space.
// No prescription for the wall mesh, and no promise about a lean.
export function roomForRim(gap) {
  const {from,to,plane,sill,turn,eyes}=gap;
  eq(turn,-90);eq(eyes.map(e=>e.i),[0,1]);
  assert(from<to&&plane>z+H.side&&sill>eye);
  const words=board(H,turn,'right'),top=words.up+words.h/2;
  near(words.d,H.side);
  const dist=H.side/(plane-z),points=[];
  for(const {i,origin:o} of eyes){
    eq(o,world(H,lens(i,turn).origin));
    for(const X of [from,to])for(const Y of [0,sill]){
      const d=[X,Y,plane].map((v,k)=>v-o[k]);
      const hit=d.map((v,k)=>o[k]+v*dist);
      near(hit[2],z+H.side);
      points.push([hit[0]-x,hit[1]-eye]);
    }
  }
  const span=k=>[Math.min(...points.map(p=>p[k])),Math.max(...points.map(p=>p[k]))];
  const along=span(0),height=span(1),black=height[0]-top;
  const required=XR.words.inSpot.gap,spare=black-required;
  const back=H.side+along[0],front=H.f-along[1];
  return {planeOffset:H.side,along,height,top,black,required,spare,back,front,
    room:spare>0&&back>0&&front>0,scope:'stationary eyes, full geometric strip, no predicted image'};
}

// Use the actual tracking rig, not a guessed player height. No renderer,
// player movement, creature or simulated night. What part of the strip
// still projects inside the stationary bounds at the start of fading?
// Restrict the calculation to a level look across the van, not a turn
// during a chase. The current interior is still opaque here.
export function leanedStrip(probe,gap,localY) {
  assert(Number.isFinite(localY)&&localY>0);
  const rim=roomForRim(gap),h=XR.hide,ratio=h.riseFrom/h.riseTo;
  assert(rim.room&&ratio>0&&ratio<1);
  const move=h.leanFrom,side=rim.planeOffset,depth=gap.plane-z;
  const low=-ratio*Math.min(h.riseTo,eye-h.clear);
  const high=ratio*Math.min(h.riseTo,roof-eye-h.clear);
  assert(low<0&&high>0&&move<side&&side<depth);
  const right=Math.max(...gap.eyes.map(e=>Math.abs(e.origin[0]-x)));
  // Enclose the horizontal lean disk in a box. For each edge, the
  // inverse projection from the wall is affine in 1/t, so its limiting
  // value occurs at one of the two depth endpoints. This is a sufficient
  // inner rectangle, not the largest aperture or a character bound.
  const t=[move,-move].map(d=>(side-d)/(depth-d));
  function core(mid,edge,offset,strip){
    const span=edge.map((r,i)=>(i?Math.min:Math.max)(strip[i],
      ...t.map(u=>mid+(r-(1-u)*offset[i])/u)));
    assert(span[1]>span[0]);
    assert(span.every(b=>offset.every(a=>Math.abs(b-mid-a)<depth-move)));
    return span;
  }
  const along=core(x,rim.along,[-move-right,move+right],[gap.from,gap.to]);
  const height=core(eye,rim.height,[low,high],[0,gap.sill]);
  const a=[Math.min(x-move-right,along[0]),Math.min(eye+low,height[0]),z-move];
  const b=[Math.max(x+move+right,along[1]),Math.max(eye+high,height[1]),gap.plane];
  const meshes=probe.bounds(a,b);eq(meshes.map(m=>m.possible),[0,0,0,0]);
  const free=new Uint8Array(read('data/free.u8')),spot=vanSpot(free);
  const rig=makeRig({free,sight:simulation.sight,grid:nav,speeds:rules.player,
    share:rules.hand.crouch/rules.hand.eye});
  rig.setHead(0,localY,0,0,0);
  rig.place(spot.x,spot.z,0);
  function pose(phase){rig.after({x,z,phase},false,{phase,eye:spot.eye,roof:spot.roof});}
  pose('entering');rig.face(rad(H.yaw));
  const state=rig.state,c=Math.cos(state.yaw),s=Math.sin(state.yaw);
  function ask(dx,dy,dz){
    rig.setHead(c*dx-s*dz,localY+dy,s*dx+c*dz,rad(gap.turn),0);
    pose('hidden');
    near(state.hx,x+dx);near(state.eye,eye+dy);near(state.hz,z+dz);
    near(state.look,rad(H.yaw+gap.turn));near(state.hideEye,eye);
    return state.dark;
  }
  const shifts=[[0,0],...Array.from({length:8},(_,i)=>[move*Math.cos(i*Math.PI/4),move*Math.sin(i*Math.PI/4)])];
  const mask=shell();
  let poses=0,rays=0;
  try{
    for(const [dx,dz] of shifts)for(const dy of [low,0,high]){
      near(ask(dx,dy,dz),0,1e-10);poses++;
      for(const {origin} of gap.eyes){
        const o=[state.hx+(origin[0]-x),state.eye,state.hz];
        for(const X of along)for(const Y of height){
          const hit=mask.opacity(o,[X,Y,gap.plane]);
          eq(hit.black,1);assert([52,53].includes(hit.face));rays++;
          for(const [j,edges] of [rim.along,rim.height].entries()){
            const value=hit.at[j]-H.place[j];
            assert(value>=edges[0]-1e-7&&value<=edges[1]+1e-7);
          }
        }
      }
    }
    // Negative controls: one millimetre past each limit on its own.
    const outside=[[0,low-.001,0],[0,high+.001,0],[move+.001,0,0],[0,0,-move-.001]];
    const fades=outside.map(q=>{near(ask(0,0,0),0);return ask(...q);});
    assert(fades.every(d=>d>0&&d<1));
    return {move,low,high,along,height,poses,rays,fades,meshes,
      scope:'level quarter turn; projection inside stationary bounds, NOT coverage of a moving creature'};
  }finally{mask.dispose();}
}

export async function gaze(file) {
  for(const [path,id] of Object.entries(pins))eq(sha(read(path)),id,path);
  eq([XR.hide.eye,XR.hide.turn,rules.stage.hide.turn,H.yaw,H.place,H.exit,H.lookPoint,hide.obj,roof],
    [true,true,true,-90,[3.8,.3,4.95],[3.8,6.45],[9.8,4.95],'van',.5]);
  const plans=names.map(schedule),inputs=plans.map(held),probe=await room();
  try{
    const views=[inputs[0].pitch,0].map(pitch=>{
      const eyes=[0,1].map(i=>{
        const {stats:q}=field(H,i,0,pitch),trace=section(probe,i,pitch);
        eq(q.clear.n,trace.clear*size);
        return {eye:i,horizon:q.horizon,clear:q.clear,panel:q.textBox,over:q.boardInOuter,trace};
      });
      return {pitch,eyes};
    });
    let earlier=null;
    if(file){
      const [sprint,walk]=original(file),{phases,search,giveUp}=sprint.release;
      const hidden=phases.find(r=>r[2]==='hidden');
      eq([hidden[3],walk.release.outcome[1]],[H.i,'listener']);
      const control=lookOnly(plans[0],hidden[0]);
      const axis=[0,-90].map(turn=>lateral(probe,search[1],turn));
      earlier={hidden,search,giveUp,control,axis};
    }
    const side=sideRow(probe),gap=sideWindow(probe,side);
    if(earlier)eq(earlier.search[1],side.node);
    const lean=leanedStrip(probe,gap,inputs[0].localY);
    return {scope:'controller inputs, room and temporary interior triangles; no new play or visibility verdict',
      dock,origin:[x,eye,z],nose,roof,inputs,views,side,gap,rim:roomForRim(gap),lean,earlier};
  }finally{probe.dispose();}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [file,...extra]=process.argv.slice(2);eq(extra,[]);
  const r=await gaze(file);
  for(const v of r.views)for(const e of v.eyes)
    console.log('pitch',v.pitch,'eye',e.eye,'horizon',e.horizon,'pane',e.clear.n,'rows at nose / 3 / 6 m',e.trace.distances.map(q=>q.count));
  for(const q of r.side.rows)console.log('right turn',q.node,'in frame / clear room path / black opacity',
    q.eyes.map(e=>[e.framed,e.clear,e.hit.black]));
  for(const e of r.gap.eyes)console.log('right turn eye',e.i,'samples',e.samples,'opaque',e.opaque,
    'pane, feather, grip or prompt',e.other,'possible static triangles',e.meshes.reduce((a,m)=>a+m.possible,0));
  console.log('right wall, metres from strip to board',r.rim.black,'after black margin',r.rim.spare);
  console.log('fading boundary',r.lean.poses,'poses',r.lean.rays,'blocked corner rays; inner strip',r.lean.along,r.lean.height);
  console.log(JSON.stringify(r));
}
