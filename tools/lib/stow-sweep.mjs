// R730. The moving object is the complete backed front, not the small
// grip panel. No runtime code imports this experiment. Metres, +Y up.
// node tools/lib/stow-sweep.mjs [out/work/ledge574]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Box3,Triangle,Vector3} from 'three';
import {hash,hz,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {gloves} from './pintle-hands.mjs';
import {fixed} from './parallax-depth.mjs';
import {recorded,contact,folder} from './rush-replay.mjs';
import {setup} from './rush-door.mjs';
import {grips,entry,release} from './stow-grips.mjs';

const eq=assert.deepStrictEqual,f=Math.fround;
const round=x=>+x.toFixed(6),mix=(a,b,v)=>a+(b-a)*v;
const span=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const box=map.furn.find(t=>t.id==='sarcophagus'),top=f(box.h);
export const west=f(box.x0),east=f(box.x1),front=f(box.y0),width=east-west;
export const hands=['left','right'],duration=contact-release;
eq([duration,hz,west,east,front],[20,60,f(46.2),f(47.4),f(28.8)]);
const side=h=>h==='left'?-1:1;
const pin=h=>h==='left'?west:east;
const v=(...a)=>new Vector3(...a);
const unit=Math.PI/180;

// Each key is [ticks after releasing, sideways from jamb, back, degrees].
// p: distance to the pivot on the original panel, measured from this jamb.
// A is the requested quarter turn then stow. B first clears the rebate,
// slides out and turns around the rail. Both stop at the same position.
// C starts only on the entering signal. It runs for a quarter second,
// independently of what happens next. Keep the extra travel on the side
// of the grip: there is more free space on the left than by the table.
const start=entry-release;
eq([start,start+hz/4],[5,duration]);
export const paths={
  A:{p:0,keys:[[0,0,0,0],[12,0,0,90],[13,.04,0,90],[20,.04,.95,90]]},
  B:{p:.9,keys:[[0,-.9,0,0],[1,-.9,-.02,0],[9,.04,-.02,0],[18,.04,-.02,90],[20,.04,.05,90]]},
  C:{p:.9,keys:[[start,-.9,0,0],[start+1,-.9,-.02,0],[start+6,.04,-.02,0],
    [start+11,.04,-.02,90],[start+hz/4,{left:1.24,right:.9},.05,90]]}
};
export function pose(id,h,t){
  const {p,keys}=paths[id];
  assert(hands.includes(h)&&t>=0&&t<=duration);
  t=Math.max(t,keys[0][0]);
  const i=keys.findIndex(([k],i)=>i>0&&k>=t),a=keys[i-1],b=keys[i];
  const u=(t-a[0])/(b[0]-a[0]),w=u*u*(3-2*u);
  const distance=k=>typeof k[1]==='number'?k[1]:k[1][h];
  const slide=mix(distance(a),distance(b),w),back=mix(a[2],b[2],w),angle=mix(a[3],b[3],w);
  const c=angle===90?0:Math.cos(angle*unit),s=Math.sin(angle*unit),d=side(h);
  const x=pin(h)+d*slide,z=front+back;
  const point=r=>({x:x+d*(p-r)*c,z:z+(p-r)*s});
  return {x,z,angle,p,c,s,d,point};
}
export function moved(set,id,h,t=duration){
  const at=pose(id,h,t),lid=set.faces.filter(q=>['lid','reverse lid'].includes(q.name));
  eq(lid.length,36);
  return lid.map(({name,tri})=>{
    const next=tri.map(q=>{
      eq(q.x,pin(h));const u=front-q.z;assert(u>=0&&u<=width);
      const {x,z}=at.point(u);return v(f(x),q.y,f(z));
    });
    assert(Math.abs(new Triangle(...next).getArea()-new Triangle(...tri).getArea())<.00001);
    return {name,tri:next};
  });
}

// On a stage either the pivot travels or the angle changes, not both.
// Sin and cos are monotone over this quadrant. For each half of the panel
// the four corners thus bound all its points, for the ENTIRE time interval.
function stageBox(a,b,lo,hi){
  assert(a.angle===b.angle||(a.x===b.x&&a.z===b.z));
  const out=new Box3();
  for(const r of [lo,hi])for(const q of [a,b]){
    const {x,z}=q.point(r);out.expandByPoint(v(x,0,z));out.expandByPoint(v(x,top,z));
  }
  return out;
}
const bounds=q=>new Box3().setFromPoints(q.tri);
function roomTest(room,set,id,h){
  const {p,keys}=paths[id],limits=new Box3(),lip=pin(h);
  const shell=set.faces.filter(q=>!q.name.endsWith('lid'));
  eq(shell.length,80);
  assert(shell.every(q=>q.tri.every(v=>v.z>=front&&v.x>=west&&v.x<=east)&&q.tri.some(v=>v.z>front)));
  const outside=room.faces.filter(q=>q.name!=='sarcophagus');
  eq(room.faces.length-outside.length,58);
  const stock=room.faces.filter(q=>q.name==='sarcophagus'&&q.tri.every(v=>v.z===front));
  const closed=moved(set,id,h,0).filter(q=>q.name==='lid');
  eq(closed.map(f=>f.tri),stock.map(f=>f.tri));
  eq(moved(set,id,h,keys[0][0]),moved(set,id,h,0));
  // At a height below the shoulders the entire width is solid. Check
  // each strip between successive x coordinates, not just the outer box.
  const lower=closed.filter(q=>q.tri.every(p=>p.y<=1.75));
  const xs=[...new Set(lower.flatMap(q=>q.tri.map(p=>p.x)))].sort((a,b)=>a-b);
  eq([xs[0],xs.at(-1),lower.length],[west,east,10]);
  for(let j=1;j<xs.length;j++){
    const pair=lower.filter(t=>t.tri.every(q=>q.x===xs[j-1]||q.x===xs[j]));
    eq(pair.length,2);
    const corners=pair.flatMap(t=>t.tri.map(q=>[q.x,q.y].join(',')));
    for(const x of [xs[j-1],xs[j]])for(const y of [0,1.75])assert(corners.includes([x,y].join(',')));
    const common=pair[0].tri.filter(q=>pair[1].tri.some(v=>q.equals(v)));
    assert(common.length===2&&common[0].x!==common[1].x&&common[0].y!==common[1].y);
  }
  let regions=0;
  for(let i=1;i<keys.length;i++){
    const a=pose(id,h,keys[i-1][0]),b=pose(id,h,keys[i][0]);
    assert(a.angle>=0&&a.angle<=b.angle&&b.angle<=90);
    for(const [l,r] of [[0,p],[p,width]]){
      if(l===r)continue;
      const tile=stageBox(a,b,l,r);limits.union(tile);regions++;
      const out=h==='left'?lip-tile.max.x:tile.min.x-lip;
      // Only the closed rim and A's original hinge may touch the shell.
      // During the first turn, sin > 0 and r > 0 mean z < front.
      // During the first lift, z < front everywhere after t = 0.
      if(tile.max.z===front&&out<=0){
        if(i===1)assert(p===0?b.angle===90:b.z<front);
        else assert(id==='A'&&a.angle===90&&b.angle===90&&out===0&&b.point(0).x!==lip);
      }else assert(tile.max.z<front||out>0);
    }
  }
  const objects=outside.map(q=>({name:q.name,b:bounds(q)})),{min,max}=limits;
  const above=objects.filter(({b})=>b.max.y>0);
  // Include a 5 micrometre padding on the horizontal coordinates for the
  // final conversion to the Float32 room mesh. Zero floor contact is OK.
  const padded=limits.clone().expandByVector(v(.000005,0,.000005));
  const hits=above.filter(o=>padded.intersectsBox(o.b));
  eq(hits,[]);
  const near=above.filter(({b})=>b.min.x<=east+.15&&b.max.x>=west-.15&&b.min.z>front&&b.min.y<=top);
  const skirting=Math.min(...near.map(o=>o.b.min.z));
  const board=objects.filter(o=>o.name==='antiq_wood'&&o.b.min.x===f(48.5)&&
    o.b.max.x===f(49.5)&&o.b.min.y===.75&&o.b.max.y===.75);
  const rear=Math.max(...objects.filter(o=>o.name==='case_q3').map(o=>o.b.max.z));
  eq([board.length,skirting,rear],[2,f(29.79),27]);
  const table=board[0].b.min.x;
  const wall=f(map.rooms.find(t=>t.id===box.room).rects[0][3]-map.wall);
  const gaps=[table-max.x,min.z-rear,skirting-max.z,wall-max.z];
  assert(gaps.every(g=>g>.000005));
  // Check that a clear bounding envelope also holds against the full
  // footprints, including the map's collision volumes and table legs.
  const obstacles=map.furn.filter(q=>q.room===box.room&&q!==box);
  for(const q of obstacles){
    const b=q.shape==='circle'?[q.cx-q.r,q.cy-q.r,q.cx+q.r,q.cy+q.r]:[q.x0,q.y0,q.x1,q.y1];
    assert(!padded.intersectsBox(new Box3(v(b[0],0,b[1]),v(b[2],q.h,b[3]))),q.id);
  }
  return {regions,triangles:objects.length,ground:objects.length-above.length,shell:shell.length,
    fixtures:obstacles.length,envelope:[min.x,min.z,max.x,max.z].map(round),
    gaps:gaps.map(round),areas:hash(moved(set,id,h))};
}

// Enclose the actual shipped skins after the grip opens. Orientations may
// change between ticks: a sphere derived in the object's own frame works
// for all rotations and both mirror signs. Torch and fist turn about the
// ray origin, NOT the controller grip or the scripted catch beam.
async function volumes(){
  const pair=await gloves(),T=XR.torch;
  const foot=v(0,-T.up,T.ahead),fist=foot.clone().sub(v(...T.inHand));
  function radius(m,offset){
    m.updateWorldMatrix(true,false);m.skeleton?.update();
    const n=m.geometry.attributes.position.count,pt=v();
    let r=0;
    for(let j=0;j<n;j++)
      r=Math.max(r,m.getVertexPosition(j,pt).applyMatrix4(m.matrixWorld).add(offset).length());
    assert(r>0&&Number.isFinite(r));return {n,r};
  }
  pair.left.curl(0,0);pair.right.curl(T.finger,T.fist,T.thumb,T.wrap);
  for(const k of ['left','right'])pair[k].group.updateMatrixWorld(true);
  pair.light.updateMatrixWorld(true);
  return {glove:radius(pair.left.mesh,v()),fist:radius(pair.right.mesh,fist),torch:radius(pair.metal,foot)};
}
function centres(a,h,vol){
  const {proof}=a,{track,sensors}=a[h];
  return track.filter(t=>t.k>=release).map(t=>{
    const {curl,offset,turn,ray}=sensors.get(t.k);
    for(const c of Object.values(curl))eq([c.index,c.rest],[0,0]);
    for(const q of [turn,ray])assert(Math.abs(Math.hypot(...q)-1)<1e-6);
    const [x,y,z]=t.head,hand=v(...t.working);
    const lamp=v(...t.lamp).add(v(offset[2],offset[1],-offset[0])); // stationary rig yaw: sin 1, cos 0
    return {
      body:{x:t.x,z:t.z,r:proof.body*Math.SQRT2},
      eyes:{x,y,z,r:proof.check+proof.ipd/2+.000001},
      grip:{x:hand.x,y:hand.y,z:hand.z,r:vol.glove.r},
      torch:{x:lamp.x,y:lamp.y,z:lamp.z,r:Math.max(vol.fist.r,vol.torch.r)}
    };
  });
}
export function section(q,p){
  const x=(p.x-q.x)*q.d,z=p.z-q.z;
  const u=q.p-x*q.c-z*q.s,normal=z*q.c-x*q.s;
  return {u,normal,distance:Math.hypot(normal,Math.max(-u,0,u-width))};
}
const between=(a,b,k)=>({x:mix(a.x,b.x,k),z:mix(a.z,b.z,k)});
function clearance(id,h,rows){
  eq(rows.length,duration+1);
  const names=Object.keys(rows[0]),min=Object.fromEntries(names.map(k=>[k,Infinity]));
  const cross={},steps=128,{p}=paths[id],arm=Math.max(p,width-p);
  const shift=Math.max(...rows.map(r=>span(r.body,r.eyes)));
  assert(shift<.015);
  for(let i=0;i<duration;i++){
    const a=rows[i],b=rows[i+1];
    for(const name of names){
      const l=a[name],r=b[name],mid=between(l,r,.5);
      // Either sample, or any blend of the two, with another tick of
      // slack for the displayed rig. Subtract the panel's full possible
      // travel on each sub-interval: this is not a sampled minimum.
      const margin=l.r+span(l,r)/2+shift+.00001;
      let before=pose(id,h,i);
      for(let j=1;j<=steps;j++){
        const after=pose(id,h,i+j/steps);
        const delta=span(before,after)+arm*Math.abs(after.angle-before.angle)*unit;
        min[name]=Math.min(min[name],section(before,mid).distance-margin-delta);
        before=after;
      }
      // A negative lower bound alone proves nothing. Locate a real
      // crossing of the solid part of the face by bisection instead.
      if(name==='body'||cross[name])continue;
      const at=w=>section(pose(id,h,i+w),between(l,r,w));
      const sign=at(0).normal;
      if(sign*at(1).normal>=0)continue;
      let lo=0,hi=1;
      for(let j=0;j<40;j++){
        const m=(lo+hi)/2;
        if(sign*at(m).normal>0)lo=m;else hi=m;
      }
      const k=(lo+hi)/2,{u,normal}=at(k),y=mix(l.y,r.y,k);
      if(u>0&&u<width&&y>0&&y<1.75){
        assert(Math.abs(normal)<1e-9);
        cross[name]={tick:round(i+k),fromJamb:round(u),height:round(y),angle:round(pose(id,h,i+k).angle)};
      }
    }
  }
  const safe=names.every(k=>min[k]>0);
  if(id==='A')assert(!safe&&cross.eyes&&cross.grip);
  else assert(safe&&Object.keys(cross).length===0);
  return {safe,shift:round(shift),steps,lower:names.map(k=>Math.floor(min[k]*1000)/1000),cross};
}
export async function sweep(run=recorded()){
  const a=await grips(run),room=await fixed({recording:false}),{sets}=await setup(run),vol=await volumes();
  const rows=[],centresByHand={};
  for(const h of hands){
    const slots=centresByHand[h]=centres(a,h,vol);
    eq(moved(sets[h],'A',h),moved(sets[h],'B',h));
    // C is a pure translation of B once parked. Compare every corner,
    // including the reverse side and all four pieces beside the slot.
    const delta=side(h)*(paths.C.keys.at(-1)[1][h]-.04);
    const copy=moved(sets[h],'B',h);
    for(const q of copy)for(const p of q.tri)p.x=f(pin(h)+side(h)*.04+delta);
    eq(moved(sets[h],'C',h),copy);
    for(const id of Object.keys(paths)){
      const area=roomTest(room,sets[h],id,h),guard=clearance(id,h,slots);
      rows.push({h,id,area,guard});
    }
  }
  const proof={grips:hash(a.proof),room:room.stamp,paths,vol,centres:hash(centresByHand),rows};
  // Retain the original two experiments when adding the pocket.
  const {A,B}=paths;
  eq(hash({...proof,paths:{A,B},rows:rows.filter(q=>q.id!=='C')}),
    '952a61d1ffaa19662d158a6984baf762542a4de50fc9946ebb1955f28ae9ac97');
  return {proof,centresByHand};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {proof}=await sweep(recorded(process.argv[2]??folder));
  for(const row of proof.rows)console.log('Sweep',JSON.stringify(row));
  console.log('Motion',hash(proof),JSON.stringify({...proof,rows:undefined}));
}
