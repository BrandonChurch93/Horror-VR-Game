// R768. Clip-on map shelf. Changes only the inspected N28 drawing.
// The four pleats change angle, not length. No grip, collision, sound,
// game or camera state is written. Lengths in mm until added to the rack.
import assert from 'node:assert/strict';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {map,rules,nav} from './listener-walk.mjs';
import {stand,pose,when,instead,duration,pivot,slot} from './pamphlet-object.mjs';
import {shape} from './pamphlet-clearance.mjs';
export {pose,when,duration,pivot,slot};

const V=(...p)=>new T.Vector3(...p),up=V(0,1,0),eq=assert.deepStrictEqual;
const bronze=0x85613d,oak=0x673927,brass=0xd8a24f,gold=0xf5ce76;
const ink=0x112f39,paper=0xf2e5be,line=0x987348,red=0xba4030,teal=0x2d7770;
const leather=0x9b3526,stitch=0xffcd78;
export const width=162,depth=400,back=376,pleat=7,cap=5,level=590,lip=20;
const bit=1e-6,store=new WeakMap();
// Keep the old groups in their original order, even those inside the
// back of the case. Flat, two-colour print uses the same indexed mesh.
function extend(base){
  const parts=base.parts.slice(),g=base.geometry,{position:p,normal:n,color:c}=g.attributes;
  const position=Array.from(p.array),normal=Array.from(n.array),color=Array.from(c.array),ix=Array.from(g.index.array);
  const v=V(),t=V();
  function add(piece,geom,tint,frame){
    if(frame)geom.applyMatrix4(frame);
    const {position:P,normal:N}=geom.attributes,rgb=new T.Color(tint);
    const start=position.length/3,first=ix.length;
    for(let j=0;j<P.count;j++){
      v.fromBufferAttribute(P,j);t.fromBufferAttribute(N,j);
      position.push(v.x*.001,v.y*.001,v.z*.001);normal.push(t.x,t.y,t.z);color.push(rgb.r,rgb.g,rgb.b);
    }
    for(let j=0;j<(geom.index?.count??P.count);j++)ix.push(start+(geom.index?.getX(j)??j));
    parts.push({piece,tint,start,end:position.length/3,first,count:ix.length-first});
    geom.dispose();
  }
  function slab(k,x,y,z,w,h,d,t,r=0,frame){
    const g=r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d);
    add(k,g.translate(x,y,z),t,frame);
  }
  function rod(k,u,w,r,c){
    const a=V(...u),b=V(...w),m=a.clone().lerp(b,.5);
    const q=new T.Quaternion().setFromUnitVectors(up,b.clone().sub(a).normalize());
    add(k,new T.CylinderGeometry(r,r,a.distanceTo(b),12).applyQuaternion(q).translate(m.x,m.y,m.z),c);
  }
  function finish(){
    const geometry=new T.BufferGeometry();
    for(const [k,a] of Object.entries({position,normal,color}))geometry.setAttribute(k,new T.Float32BufferAttribute(a,3));
    geometry.setIndex(ix);geometry.computeBoundingBox();geometry.computeBoundingSphere();
    return {geometry,parts};
  }
  return {slab,rod,add,finish};
}

// Printable coordinates: across, up the sloping page, above its face.
// Looking south from the aisle, east is on the reader's left.
function holder(base){
  const {slab,rod,add,finish}=extend(base),a=.35,s=Math.sin(a),c=Math.cos(a);
  const page=new T.Matrix4().makeBasis(V(-1,0,0),V(0,s,c),V(0,c,-s)).setPosition(0,599,-370);
  const sheet=(k,x,y,z,w,h,d,t,r)=>slab(k,x,y,z,w,h,d,t,r,page);
  for(const j of [-1,1]){
    slab('map mount',j*57,702,-92,21,31,20,bronze,2);
    rod('map mount',[j*57,702,-91],[j*57,702,-106],5.5,gold);
    rod('map strut',[j*57,699,-94],[j*68,582,-373],5,bronze);
    rod('map strut',[j*57,692,-94],[j*68,578,-373],2.6,brass);
    sheet('binding',j*77,145,-1.5,6,290,13,bronze,1.8);
    sheet('binding',j*77,145,5.2,4,288,1.6,gold);
  }
  sheet('map board',0,145,-5,153,290,10,oak,2);
  sheet('map board',0,145,.3,149,285,1,ink);
  slab('binding',0,589,-372,156,20,9,bronze,2);
  slab('binding',0,599,-371,158,2.5,8,brass);
  sheet('paper',.4,143,1.8,140,245,2,line);
  sheet('paper',-.45,144,3.1,139,244,1,paper);
  sheet('paper',.35,145,4.03,139,244,.86,paper);
  const field=(x,y,w,h,t,z=4.7,k='map print')=>add(k,new T.PlaneGeometry(w,h).translate(x,y,z),t,page);
  const dot=(x,y,r,t,z=4.85,k='map print')=>add(k,new T.CircleGeometry(r,20).translate(x,y,z),t,page);
  function stroke(x,y,X,Y,t,z,r,k='map print'){
    add(k,new T.PlaneGeometry(Math.hypot(X-x,Y-y)+r*.35,r)
      .rotateZ(Math.atan2(Y-y,X-x)).translate((x+X)*.5,(y+Y)*.5,z),t,page);
  }
  function polygon(points,t,z){
    const g=new T.ShapeGeometry(new T.Shape(points.map(([x,y])=>new T.Vector2(x,y))));
    add('map print',g.translate(0,0,z),t,page);
  }
  // Emblem of the night museum. Cut by hand instead of importing a font.
  field(0,222,130,79,ink);dot(-31,231,20,gold);
  dot(-25.5,237,18,ink,5);
  for(const [x,y] of [[-53,245],[-42,204],[-23,236],[-13,248],[-55,219]]){
    field(x,y,.8,4.2,paper,5.2);field(x,y,3,.8,paper,5.2);
  }
  polygon([[-4,235],[26,251],[56,235]],brass,5);
  polygon([[8,238],[26,247],[44,238]],ink,5.15);
  field(26,231,54,4,paper,5);
  for(let i=-2;i<=2;i++){
    field(26+i*10,216,5,22,paper,5);field(26+i*10,226,7.5,2,gold,5.1);
  }
  for(let j=0;j<3;j++)field(26,202-4*j,48+6*j,2,gold,5);
  for(const [i,points] of [
    [[0,0],[0,1],[.5,.47],[1,1],[1,0]],
    [[0,0],[.5,1],[1,0],null,[.2,.38],[.8,.38]],
    [[0,0],[0,1],[.8,1],[1,.85],[1,.65],[.8,.5],[0,.5]]
  ].entries()){
    let prev;
    for(const pt of points){
      if(!pt){prev=null;continue;}
      const v=[(i-1)*19+(pt[0]-.5)*11,161+pt[1]*14];
      if(prev)stroke(...prev,...v,ink,4.85,2.4);prev=v;
    }
  }
  for(const j of [-1,1])for(let i=0;i<2;i++)field(47*j,166+i*4,26,1.3,line);
  // The actual room rectangles and doorways of the playable floor.
  // Conventional north up. Red and cream locate this rack, not a live player.
  const north=150,scale=2.1,x=u=>(u-30)*scale,y=v=>north-v*scale;
  field(0,y(20),128,86,ink);
  for(const r of map.rooms)for(const [u,v,U,B] of r.rects){
    const dye=r.id==='lobby'?red:r.id==='hall'?brass:r.wing==='back'?0x829797:teal;
    field(x((u+U)*.5),y((v+B)*.5),(U-u)*scale-1.75,(B-v)*scale-1.75,dye,4.85,'room '+r.id);
  }
  field(0,y(35),14,2,red,4.98);
  for(const d of map.doors){
    const hor=d.wall==='h';
    field(x(d.x),y(d.y),hor?d.w*scale:2.6,hor?2.6:d.w*scale,paper,5,'map door');
  }
  const N=nav.noise[27];eq(N.code,'N28');
  dot(x(N.x),y(N.y),3.2,paper,5.15);dot(x(N.x),y(N.y),1.8,ink,5.3);
  // Compass rose and ink keys. The last fold is tucked behind two clips.
  for(let i=0;i<8;i++){
    const b=i*Math.PI/4,p=V(Math.cos(b),Math.sin(b),0),r=i%2?9:15;
    polygon([[0,45],[r*p.x,45+r*p.y],[-4*p.y,45+4*p.x]],i%2?brass:ink,5+i*.02);
  }
  dot(0,45,3,red,5.3);
  for(const j of [-1,1]){
    for(let i=0;i<3;i++){
      field(j*40,39+i*6,37-i*4,1.35,i===2?red:line);
    }
    sheet('map clip',j*54,23,4.7,13,21,2.5,brass,.9);
    dot(j*54,24,3.1,bronze,6.1,'map clip');dot(j*54,24,1.55,gold,6.2,'map clip');
  }
  for(const z of [65,154,181])field(0,z,137,.5,line,5.47,'crease');
  return finish();
}
function edge(base,d){
  const {slab,add,finish}=extend(base),end=depth-d;
  const run=(end-cap-back)/4,rise=Math.sqrt(pleat*pleat-run*run);
  for(let i=0;i<4;i++){
    const a=(i%2?-1:1)*Math.atan2(rise,run);
    for(const side of [-1,1]){
      const y=level+side*(1+rise/2);
      add('pleats',new T.BoxGeometry(157,1,pleat).rotateX(a*side)
        .translate(0,y,-back-run*(i+.5)),i%2?0x225752:0x183437);
    }
  }
  slab('hem',0,level,-end+cap/2,width,9,cap,leather);
  for(const j of [-1,1]){
    slab('binding return',0,level+j*6.5,-end+2.8,161,4,4.4,leather);
    slab('piping',0,level+j*9.25,-end+2.55,161,1.5,4.9,gold);
    for(let i=-11;i<=11;i++)slab('thread',i*6.5,level+j*6.5,-end+.43,3,.75,.5,stitch);
    slab('piping',j*79,level+j*6.5,-end+2.2,3,4,4,brass);
  }
  const result=finish();result.length=Math.hypot(run,rise);result.rise=rise;
  return result;
}
export function foldout(){
  const mesh=stand(),old=shape(mesh);
  const fixed=holder({parts:mesh.userData.parts,geometry:mesh.geometry});
  const free=edge(fixed,0);
  store.set(mesh,{old,fixed,free,variants:new Map([[0,free]])});
  mesh.name='N28 Lobby map shelf';
  deform(mesh,0);return mesh;
}
export function details(mesh){return store.get(mesh);}
export function deform(mesh,mm){
  const {fixed,variants}=details(mesh);
  const d=Math.round(mm/bit)*bit;
  assert(d>=0&&d<=12);
  // Never let the stereo cache reuse an unpressed mesh at a held pose.
  if(!variants.has(d))variants.set(d,edge(fixed,d));
  const variant=variants.get(d);
  mesh.geometry=variant.geometry;mesh.userData.parts=variant.parts;
  mesh.userData.travel=d;
  return variant;
}
// North-side response only. Follow the guard's actual navigation square
// independently of any bump or pace. The roll itself remains cue-driven.
// On release unfold over six 60 Hz samples; never pull the edge through
// the guard to do it. This is not a general collision model.
export function spring(mesh,home){
  const r=rules.hand.body;
  const corner=V();
  let k=0,force=0,last=-Infinity,sample=null;
  deform(mesh,0);
  function each(q){
    const {steps,x,z}=q.b;eq(steps,++k);
    const age=when(q),roll=pose(mesh,home,age??0);
    let lo=Infinity,hi=-Infinity;
    for(const i of [-1,1])for(const j of [-1,1]){
      corner.set(i*width*.0005,(level+j*4.5)*.001,-depth*.001).applyMatrix4(mesh.matrixWorld);
      lo=Math.min(lo,corner.x);hi=Math.max(hi,corner.x);
    }
    const span=Math.min(hi,x+r)-Math.max(lo,x-r),indent=depth+(z+r-home.z)*1000;
    const pressing=span>=0&&indent>=0&&z<home.z-(depth-12)*.001;
    if(pressing){last=k;force=Math.min(12,indent);}
    const travel=force*(1-T.MathUtils.smoothstep(k-last,0,6));
    const value=deform(mesh,travel);
    sample={k,age,angle:roll.angle,pressing,travel:mesh.userData.travel,rise:value.rise,span,indent};
    return sample;
  }
  function draw(q,fn){
    eq(q.b.steps,k);
    return instead(q,mesh,t=>{
      eq(t.age,sample?.age??null);
      return fn({...t,contact:sample});
    });
  }
  return {each,draw};
}
