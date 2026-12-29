// One Workshop tool trolley, not a replacement for the other
// metal pails. Dimensions in mm, local +X faces the player on the way
// out of the spray booth. The tools are captive, not new pickups.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import { floorLit } from '../core/play.js';
import { animateKnock } from './knock.js';

const V=(...p)=>new T.Vector3(...p),up=V(0,1,0),half=Math.PI/2;
const iron=0x34424a,steel=0x829398,nickel=0xb6bfbc,edge=0xd7d6c7,rubber=0x19222a;
const oxide=0x752627,red=0xad382c,lip=0xd35732,black=0x101921,brass=0xbc8041;
const honey=0xe7a542,ink=0x203138,teal=0x276068,leather=0x763d26;

export function trolley(){
  const position=[],normal=[],color=[],index=[],parts=[];
  const p=V(),n=V();
  let piece='tyre';
  function add(g,tint){
    const {position:P,normal:N}=g.attributes,c=new T.Color(tint);
    const start=position.length/3,first=index.length;
    for(let j=0;j<P.count;j++){
      p.fromBufferAttribute(P,j).multiplyScalar(.001);n.fromBufferAttribute(N,j);
      position.push(p.x,p.y,p.z);normal.push(n.x,n.y,n.z);color.push(c.r,c.g,c.b);
    }
    for(let j=0;j<(g.index?.count??P.count);j++)index.push(start+(g.index?.getX(j)??j));
    parts.push({piece,tint,start,end:position.length/3,first,count:index.length-first});
    g.dispose();
  }
  function slab(x,y,z,w,h,d,c,r=0,tilt=0){
    const g=r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d);
    if(tilt)g.rotateX(tilt);
    add(g.translate(x,y,z),c);
  }
  function rod(a,b,r,c,sides=12){
    const d=V(...b).sub(V(...a)),m=V(...a).addScaledVector(d,.5);
    const q=new T.Quaternion().setFromUnitVectors(up,d.clone().normalize());
    add(new T.CylinderGeometry(r,r,d.length(),sides).applyQuaternion(q).translate(m.x,m.y,m.z),c);
  }
  const cap=(x,y,z,r,c)=>rod([x-2,y,z],[x+2,y,z],r,c,6);
  for(const s of [-1,1])for(const t of [-1,1]){
    // The wheels roll along Z. The outside edges of the tread, not
    // the axle heads, carry the first part of a knock onto the back.
    const x=s*114,z=t*186;
    const boss=(a,b,r,c,k=24)=>rod([x+a,40,z],[x+b,40,z],r,c,k);
    piece='tyre';boss(-16,16,40,rubber);
    piece='hub';boss(-16.7,16.7,29,steel);boss(-17,17,24,iron);
    boss(-17.5,17.5,20,nickel);boss(-18,18,13,black);
    piece='fork';
    for(const k of [-1,1]){
      slab(x+k*20,65,z,5,67,23,steel,1,0);
      boss(k*22,k*25,8.5,brass,6);
    }
    slab(x,96,z,46,8,45,iron);
    rod([x,93,z],[x,103,z],20,nickel);
  }
  piece='footboard';
  slab(0,111,0,313,22,482,oxide,6);
  slab(0,124,0,316,18,486,red,5);
  slab(0,133,0,280,4,450,ink);
  for(const s of [-1,1]){
    piece='footboard';
    slab(s*151,137,0,10,32,464,red,3);
    slab(0,137,s*235,298,32,12,red,3);
    slab(s*156,146,0,3,5,402,lip);
    for(const t of [-1,1]){
      piece='post';
      slab(s*131,395,t*217,28,528,27,iron,4);
      slab(s*144,393,t*217,4,490,17,steel);
      slab(s*131,391,t*231,17,489,3,nickel);
      for(const y of [166,364,616])cap(s*146,y,t*217,5,nickel);
      // Matching rubber corner stops on the two trays. The lower one
      // has a square underside for the second pivot, at X -164, Y 100.
      piece='stop';
      for(const y of [100,635]){
        slab(s*150,y+25,t*217,28,50,58,rubber);
        slab(s*130,y+25,t*237,38,50,18,rubber);
        slab(s*162,y+25,t*217,4,6,57,iron);
      }
    }
  }

  // A clipped field case on the bottom shelf. Twin toggles, corner
  // straps and the small folding carry grip leave a dark gap above it.
  piece='case';
  slab(0,185,0,232,100,377,teal,9);
  slab(0,236,0,234,8,379,black,3);
  slab(0,254,0,236,31,379,teal,7);
  for(const s of [-1,1]){
    slab(0,201,s*153,239,132,16,ink,4);
    slab(120,230,s*112,10,48,29,iron,3);
    slab(126,233,s*112,5,29,22,brass,2);
    slab(129,241,s*112,6,7,28,nickel);
    slab(11,275,s*65,34,16,23,iron,3);
    rod([11,278,s*66],[11,298,s*66],6,nickel);
  }
  rod([11,298,-70],[11,298,70],8,leather,16);

  piece='cabinet';
  slab(0,502,0,286,288,466,oxide,8);
  slab(140,503,0,14,271,421,black,3);
  for(const s of [-1,1]){
    slab(0,498,s*234,231,231,9,red,4);
    slab(0,498,s*239,199,199,5,oxide,2);
    for(const y of [465,487,509,531,553]){
      slab(0,y,s*242,129,10,4,black);
      slab(0,y+4,s*245,138,8,9,red,2,-s*.34);
    }
    slab(0,415,s*242,158,7,3,lip);
  }
  // The deep bottom drawer gets two pulls. Only the top drawer
  // carries the brass barrel lock. The drawer edges catch the light.
  for(const [y,h,pulls] of [[419,98,[-95,95]],[511,77,[0]],[593,77,[0]]]){
    piece='drawer';
    slab(148,y,0,13,h,406,red,4);
    slab(154,y+h/2-7,0,3,6,397,lip);
    slab(154,y-h/2+7,0,3,5,392,oxide);
    for(const z of pulls){
      piece='pull';
      const len=pulls.length===1?230:136;
      slab(155,y+1,z,4,29,len+11,ink,1.5);
      slab(159,y+12,z,10,6,len,nickel,2);
      slab(162,y+7,z,4,11,len,steel);
      slab(163,y+10,z,2,3,len,edge);
    }
  }
  piece='lock';
  rod([154,594,166],[158,594,166],14,iron,24);
  rod([157,594,166],[161,594,166],10,brass,20);
  slab(161.7,594,166,2,12,3,black);
  piece='tray';
  slab(0,647,0,314,24,482,red,5);
  slab(0,659,0,290,5,460,black,2);
  for(const s of [-1,1]){
    slab(s*152,664,0,11,37,466,red,3);
    slab(s*152,683,0,12,5,465,lip,2);
    slab(0,664,s*236,302,37,11,red,3);
    slab(0,683,s*236,302,5,12,lip,2);
    piece='push bar';
    slab(s*109,627,-241,39,71,14,iron,4);
    rod([s*109,606,-240],[s*109,738,-298],11,nickel,16);
    add(new T.SphereGeometry(11.2,12,8).translate(s*109,738,-298),nickel);
    rod([s*105,738,-298],[s*84,738,-298],12,nickel,16);
    rod([s*92,738,-298],[s*83,738,-298],16,brass,16);
    piece='tray';
  }
  piece='push bar';
  rod([-86,738,-298],[86,738,-298],15,rubber,20);
  for(let k=-4;k<=4;k++)rod([17*k-2,738,-298],[17*k+2,738,-298],15.8,iron,20);

  // Indexed formed tools. The open ends are real notches. The ends
  // of each ring spanner have a through hole, not a black dot.
  function flat(shape,x,z,c){
    const g=new T.ExtrudeGeometry(shape,{steps:1,depth:6,bevelEnabled:false,curveSegments:12});
    add(g.rotateX(-half).translate(x,662,z),c);
  }
  piece='spanners';
  for(const [x,z,l,r] of [[-90,14,282,23],[-31,-15,226,19]]){
    const ring=new T.Shape();ring.absarc(0,0,r,0,Math.PI*2,false);
    const bore=new T.Path();bore.absarc(0,0,r*.57,0,Math.PI*2,true);ring.holes.push(bore);
    flat(ring,x,z+l/2,nickel);
    const jaw=new T.Shape();
    for(const [j,[u,v]] of [[-1,.8],[-.68,1.18],[-.5,.99],[-.5,.12],[0,-.2],[.5,.12],[.5,.99],
      [.68,1.18],[1,.8],[1,-.28],[.43,-.96],[-.43,-.96],[-1,-.28]].entries())
      jaw[j?'lineTo':'moveTo'](u*r,v*r);
    jaw.closePath();flat(jaw,x,z-l/2,edge);
    slab(x,665,z,15,7,l-1.48*r,nickel,2);
    slab(x,668,z,7,2,l-3*r,steel);
  }
  piece='drivers';
  for(const [x,l,c] of [[30,292,honey],[88,248,red]]){
    const tip=-l/2,tail=l/2;
    const bar=(z,end,r,t)=>rod([x,675,z],[x,675,end],r,t);
    bar(tip+12,tail-85,4,nickel);slab(x,675,tip+7,11,3,16,steel);
    bar(tail-99,tail-90,9,brass);bar(tail-90,tail-83,14,rubber);
    bar(tail-83,tail-7,13.5,c);bar(tail-7,tail,13,iron);
    for(const s of [-1,1])slab(x+s*7,686,tail-45,3,3,62,oxide);
  }
  piece='clips';
  for(const z of [-70,14]){
    for(const x of [-90,-31,30,88]){
      const high=x>0?682:671;
      for(const s of [-1,1])slab(x+s*11,(high+661)/2,z,5,high-660,10,iron);
      slab(x,high,z,27,5,10,brass,2);
    }
  }
  const geometry=new T.BufferGeometry();
  for(const [name,a] of Object.entries({position,normal,color})){
    if(!a.every(Number.isFinite))throw Error('Invalid trolley '+name);
    geometry.setAttribute(name,new T.Float32BufferAttribute(a,3));
  }
  geometry.setIndex(index);geometry.computeBoundingBox();geometry.computeBoundingSphere();
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,metalness:.29,roughness:.45}));
  mesh.name='N6 Workshop tool trolley';mesh.userData.parts=parts;mesh.castShadow=mesh.receiveShadow=true;
  return mesh;
}

// First turn on the outer edge of the two tyres. When the fixed lower
// buffers touch down, turn on them instead. Match the position exactly
// at the handoff. In particular the shoe never skates across the tiles.
export const duration=27,transfer=Math.atan2(.100,.164-.130);
export function roll(angle){
  const c=Math.cos(angle),s=Math.sin(angle);
  if(angle<=transfer)return {x:-.130*(1-c),y:.130*s,pivot:'tyre'};
  const hinge=-.130-Math.hypot(.034,.100);
  return {x:hinge+.164*c+.100*s,y:.164*s-.100*c,pivot:'stop'};
}
export function pose(mesh,home,age){
  const u=T.MathUtils.clamp(age/duration,0,1);
  const angle=half*(.48+.52*u)*u,{x,y,pivot}=roll(angle);
  mesh.position.set(home.x+x*Math.cos(home.rot),home.y+y,home.z-x*Math.sin(home.rot));
  mesh.rotation.set(0,home.rot,angle,'YXZ');
  mesh.updateWorldMatrix(true,false);
  return {u,angle,pivot};
}

export function buildToolTrolley(group, maker, bearing) {
  const mesh = trolley();
  const home = { x: maker.x, y: 0, z: maker.z, rot: T.MathUtils.degToRad(bearing) };
  // Catch a quiet sidestep on the upright cabinet and its push bar.
  // Transform into the same local footprint as the visible trolley.
  const c = Math.cos(home.rot), s = Math.sin(home.rot);
  const { min, max } = mesh.geometry.boundingBox;
  maker.touches = (x, z, radius) => {
    const dx = x - home.x, dz = z - home.z;
    const u = dx * c - dz * s, v = dx * s + dz * c;
    return u > min.x - radius && u < max.x + radius && v > min.z - radius && v < max.z + radius;
  };
  mesh.userData.room = 'workshop';
  floorLit(mesh.material);
  group.add(mesh);
  let pivot;
  // The step that makes the clang releases the brakes. The night
  // accepts just one impact; this is only the two-stage roll.
  const motion = animateKnock({
    duration, pose(t) { pivot = pose(mesh, home, t).pivot; }
  }, maker.i);
  return { ...motion, tall: mesh.geometry.boundingBox.max.y,
    state: () => ({ at: mesh.position.toArray(), tilt: mesh.rotation.z, pivot }) };
}
