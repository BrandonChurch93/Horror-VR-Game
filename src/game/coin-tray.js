// Removable cash tray for the Lobby donation box. Millimetres
// from the tray's foot to the top of the grip.
// One indexed mesh, including the lettering, rolled edges and coins.
import * as T from 'three';
import { floorLit } from '../core/play.js';
import { hardware } from './repair-hardware.js';
import { TRAY_PAD } from '../core/donation-stand.js';

const V=(...p)=>new T.Vector3(...p),up=V(0,1,0),pi=Math.PI;
const enamel=0x762534,wine=0x461b25,ruby=0x9e3a3a,lining=0x133f3d;
const brass=0xc48e47,bright=0xf3cf85,bronze=0x80502d,iron=0x2c343c,ink=0x1c2528;
const copper=0xc97b50,silver=0xc6ccc8,leather=0x4d2b22;

// Single-line capitals on the enamel cartouche. Coordinates are the
// centre lines of the cast letters, with the baseline at y=0.
const type={
  D:[[0,0,0,16,6,16,10,12,10,4,6,0,0,0]],
  O:[[3,0,0,3,0,13,3,16,7,16,10,13,10,3,7,0,3,0]],
  N:[[0,0,0,16,10,0,10,16]],
  A:[[0,0,5,16,10,0],[2,6,8,6]],
  T:[[0,16,10,16],[5,16,5,0]],
  I:[[1,16,9,16],[5,16,5,0],[1,0,9,0]],
  S:[[10,14,8,16,3,16,0,13,0,10,3,8,7,8,10,6,10,3,7,0,2,0,0,2]]
};

export function alms(upper){
  const position=[],normal=[],color=[],index=[],parts=[];
  const p=V(),n=V();
  let piece='shoe';
  function add(g,tint,metal=true){
    const {position:P,normal:N}=g.attributes,c=new T.Color(tint);
    const start=position.length/3,first=index.length;
    for(let j=0;j<P.count;j++){
      p.fromBufferAttribute(P,j).multiplyScalar(.001);n.fromBufferAttribute(N,j);
      position.push(p.x,p.y,p.z);normal.push(n.x,n.y,n.z);color.push(c.r,c.g,c.b);
    }
    for(let j=0;j<(g.index?.count??P.count);j++)index.push(start+(g.index?.getX(j)??j));
    parts.push({piece,metal,tint,start,end:position.length/3,first,count:index.length-first});
    g.dispose();
  }
  function rod(a,b,r,c,metal=true,k=12){
    const v=V(...b).sub(V(...a)),m=V(...a).addScaledVector(v,.5);
    const g=new T.CylinderGeometry(r,r,v.length(),k);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize()));
    add(g.translate(m.x,m.y,m.z),c,metal);
  }
  function box(w,h,d,x,y,z,c,a=0,metal=true){
    add(new T.BoxGeometry(w,h,d).rotateZ(a).translate(x,y,z),c,metal);
  }
  // Follow the same four quarter circles round every step of a
  // pressed section. Build a sharp normal break at each change in slope.
  function shell(rows,c,metal=true,cap=0){
    const points=[],tri=[];
    const ring=([w,d,y,r])=>Array.from({length:24},(_,j)=>{
      const i=Math.floor(j/6),a=(i+j%6/5)*pi/2;
      return [(i===0||i===3?w-r:r-w)+r*Math.cos(a),y,
        (i<2?d-r:r-d)+r*Math.sin(a)];
    });
    for(let i=1;i<rows.length;i++){
      const k=points.length/3;
      points.push(...ring(rows[i-1]).flat(),...ring(rows[i]).flat());
      for(let j=0;j<24;j++){
        const a=k+j,b=k+(j+1)%24;
        tri.push(a,a+24,b,b,a+24,b+24);
      }
    }
    if(cap){
      const k=points.length/3;
      points.push(0,rows.at(-1)[2],0,...ring(rows.at(-1)).flat());
      for(let j=0;j<24;j++){
        const a=k+1+j,b=k+1+(j+1)%24;
        if(cap>0)tri.push(k,b,a);else tri.push(k,a,b);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(tri);
    g.computeVertexNormals();add(g,c,metal);
  }
  shell([[133,90,0,11]],ink,false,-1);
  shell([[133,90,0,11],[138,95,3,13],[138,95,7,13],[136,93,9,11]],bronze);
  shell([[138,95,4,13],[139,96,5,14],[138,95,6,13]],bright);
  piece='enamel';
  shell([[136,93,8,11],[137,94,11,12],[137,94,54,12],[139,96,57,14]],enamel,false);
  for(const y of [12,49])shell([[137,94,y,12],[137.6,94.6,y+1,12],[137,94,y+2,12]],ruby,false);
  piece='rolled rim';
  shell([[137,94,53,12],[140,97,54,15],[141,98,57,16],[141,98,60,16],
    [139,96,62,14],[134,91,62,10],[132,89,60,9],[132,89,57,9]],brass);
  shell([[141,98,59,16],[141.4,98.4,60,16],[139.3,96.3,62.1,14]],bright);
  piece='lining';
  shell([[132,89,58,9],[131,88,46,9],[128,85,39,8]],wine,false);
  shell([[129,86,41,8],[125,82,40,7]],lining,false,1);
  for(const side of [-1,1]){
    piece='plate';
    const plate=(w,h,d,z,c,x=0,a=0)=>box(w,h,d,x*side,31,z*side,c,a*side);
    plate(211,34,1.6,94.5,bronze);plate(207,32,1.2,95.5,bright);
    plate(203,29,1,96.5,ink);plate(198,26,.8,97,brass);plate(196,24,.7,97.55,wine);
    for(const s of [-1,1]){
      plate(19,19,1.8,94.5,bronze,s*108,pi/4);
      plate(15,15,1.8,95.5,brass,s*108,pi/4);
      plate(10,10,1,96.6,ink,s*108,pi/4);
      rod([s*108,31,97*side],[s*108,31,99*side],3.7,bright,true,8);
      plate(6,6,.8,98.2,bright,s*83,pi/4);
      plate(2.5,2.5,.7,98.8,enamel,s*83,pi/4);
    }
    piece='DONATIONS';
    for(const [i,letter] of [...'DONATIONS'].entries()){
      for(const path of type[letter])for(let j=0;j<path.length-2;j+=2){
        const [x,y,u,v]=path.slice(j,j+4),a=Math.atan2(v-y,u-x);
        box(Math.hypot(u-x,v-y)+1.05,2,1.15,side*((i-4)*16+(x+u)/2-5),
          23+(y+v)/2,98.37*side,bright,side*a);
      }
    }
  }
  // Each stack is one turned piece with a dark milled edge and a
  // raised stamp. No detached physics bodies or extra sound events.
  const columns=[
    [-104,-53,14,2,copper],[-69,-57,16,4,silver],[-24,-55,13,1,brass],
    [17,-61,15,2,silver],[58,-52,17,3,brass],[103,-58,14,1,silver],
    [-80,-15,15,1,brass],[-43,-22,12,3,copper],[2,-15,17,5,brass],
    [41,-13,12,1,silver],[85,-16,16,2,copper],[-107,19,13,4,silver],
    [-59,19,16,2,silver],[-16,29,14,1,copper],[25,19,13,2,silver],
    [70,20,17,5,brass],[104,9,12,1,brass],[-81,51,13,3,copper],
    [-43,53,14,1,brass],[6,58,15,2,brass],[46,53,14,1,copper],[97,52,16,2,silver]
  ];
  for(const [i,[x,z,r,k,c]] of columns.entries()){
    const h=40+k*2.6,col=new T.Color(c),t=col.clone().multiplyScalar(.39).getHex();
    const shine=col.clone().lerp(new T.Color(0xffeed1),.3).getHex();
    piece='coins';
    const disc=(radius,a,b,tint,sides=14)=>rod([x,a,z],[x,b,z],radius,tint,true,sides);
    disc(r-.5,40,h-.22,t);
    for(let j=0;j<k;j++)disc(r,40+j*2.6+.4,40+(j+1)*2.6,c);
    disc(r-.85,h-.06,h+.38,shine);disc(r-2,h+.35,h+.54,c);
    piece='stamp';
    const a=i*2.17;
    const mark=(w,d,y,angle,tint)=>add(new T.BoxGeometry(w,.4,d)
      .rotateY(angle).translate(x,h+y,z),tint);
    mark(.91*r,.91*r,.72,a,t);mark(.66*r,.66*r,.97,a,shine);
    mark(.24*r,.24*r,1.18,a+pi/4,c);
  }
  for(const s of [-1,1]){
    piece='hinges';
    box(4,36,30,138*s,34,0,iron);
    for(const z of [-10,10])rod([s*139,24,z],[s*142,24,z],3,brass);
    const pin=(lo,hi,r,c)=>rod([s*lo,42,0],[s*hi,42,0],r,c,true,16);
    pin(139,144,14,bronze);pin(143,148,10,brass);pin(147,150,6,bright);
    if(upper)continue;
    piece='bail';
    const path=[[145,42],[145,176],[141,209],[131,239],[109,282],
      [92,307],[81,316],[65,323.7],[48,323.7]].map(([x,y])=>[s*x,y,0]);
    for(let j=1;j<path.length;j++){
      // Lap the brass tube ends at the bends.
      const a=V(...path[j-1]),b=V(...path[j]),v=b.clone().sub(a).normalize();
      rod(a.addScaledVector(v,-.85).toArray(),b.addScaledVector(v,.85).toArray(),4.6,brass);
    }
    for(const y of [84,165])rod([s*145,y-5,0],[s*145,y+5,0],5,bronze);
    piece='ferrules';
    for(const [a,b,r,c] of [[49,58,10,bronze],[50,54,13,brass],[47,51,14,bright],[42,48,13,bronze]])
      rod([s*a,323.7,0],[s*b,323.7,0],r,c,true,16);
  }
  if(upper){
    // Keep the pressed tray and both pins identical between trials.
    upper({add,rod,box,name:key=>{piece=key;}});
  }else{
    piece='handle';
    rod([-46,323.7,0],[46,323.7,0],13,leather,false,20);
    for(let i=-5;i<=5;i++){
      const r=14-.12*Math.abs(i);
      rod([i*8-3.25,323.7,0],[i*8+3.25,323.7,0],r,i%2?0x533023:0x603829,false,20);
    }
  }
  const g=new T.BufferGeometry();
  for(const [k,a] of Object.entries({position,normal,color}))g.setAttribute(k,new T.Float32BufferAttribute(a,3));
  g.setIndex(index);g.computeBoundingBox();g.computeBoundingSphere();
  const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,metalness:.3,roughness:.47}));
  mesh.name='N29 donation tray';mesh.userData.parts=parts;
  mesh.castShadow=mesh.receiveShadow=true;
  return mesh;
}

function stand(group, { x, y: z, on }) {
  const p = hardware(group), oak = 0x5d3023, red = 0x894529;
  const w = TRAY_PAD.x * 2, d = TRAY_PAD.z * 2;
  const layer = (ink, top, h, inset = 0) => p.box(ink, 0, top - h / 2, 0, w - inset, h, d - inset);
  // A turned, fluted foot below the oak drawer. The brass toe and
  // key escutcheon face the guard as they leave Security.
  layer(iron, .035, .035);
  layer(brass, .044, .009, .008);
  layer(oak, .077, .033, .025);
  layer(red, .095, .018, .048);
  const post = (c, a, b, r, t = r) =>
    p.add(new T.CylinderGeometry(t, r, b - a, 24), c, 0, (a + b) / 2, 0);
  const base = on - .172;
  post(oak, .095, .16, .14, .082);
  post(brass, .15, .169, .103);
  post(red, .169, base - .058, .073);
  for (let i = 0; i < 12; i++) {
    const a = i * pi / 6;
    p.add(new T.CylinderGeometry(.011, .011, base - .22, 8), oak,
      .071 * Math.sin(a), (base + .116) / 2, .071 * Math.cos(a));
  }
  post(brass, base - .064, base - .05, .094);
  post(oak, base - .05, base, .08, .14);
  layer(red, base + .025, .025, .026);
  layer(oak, on - .05, .097, .041);
  for (const s of [-1, 1]) {
    p.box(red, s * (w / 2 - .019), on - .098, 0, .005, .077, d - .068);
    p.add(new T.BoxGeometry(.008, .043, .043).rotateX(pi / 4),
      brass, s * (w / 2 - .015), on - .098, 0);
    p.add(new T.CylinderGeometry(.008, .008, .012, 12).rotateZ(pi / 2),
      ink, s * (w / 2 - .014), on - .094, 0);
    p.box(ink, s * (w / 2 - .01), on - .104, 0, .005, .017, .006);
  }
  layer(oak, on - .012, .038);
  layer(brass, on - .02, .008, -.002);
  layer(bronze, on - .005, .007, .006);
  layer(lining, on, .005, .015);
  for (const s of [-1, 1]) {
    p.box(bright, s * (w / 2 - .019), on, 0, .003, .001, d - .038);
    p.box(bright, 0, on, s * (d / 2 - .019), w - .038, .001, .003);
  }
  const fixed = p.finish('Lobby · donation stand');
  fixed.position.set(x, 0, z);
  fixed.userData.room = 'lobby';
  fixed.receiveShadow = fixed.castShadow = true;
  floorLit(fixed.material);
}

export function buildCoinTray(group, home) {
  stand(group, home);
  const tray = alms(), tall = tray.geometry.boundingBox.max.y;
  floorLit(tray.material);
  group.add(tray);
  // Keep the handle at the latest XR grip, including between body
  // samples. The same mesh comes off the stand and returns on retry.
  let strike = null, flying = false, bumped = false, yaw = pi / 2, base = home.on;
  function place(q, held, seconds) {
    const parent = q.inHand ? held : group;
    if (tray.parent !== parent) parent.add(tray);
    // Spin with horizontal travel, not time: opening a stationary hand
    // drops the tray straight down, with the label still facing you.
    if (flying && !q.home && !q.inHand)
      yaw += .47 * Math.hypot(tray.position.x - q.x, tray.position.z - q.z);
    if (q.home && !q.knocked) yaw = pi / 2;
    if (q.inHand || q.air || (q.home && !q.knocked)) strike = null;
    else if (flying || q.fallen) strike = seconds;
    flying = !!q.air;
    bumped = q.fallen;
    base = q.y;
    tray.rotation.set(0, yaw, 0, 'YXZ');
    if (q.inHand) tray.position.set(0, -tall / 2, 0);
    else tray.position.set(q.x, q.y, q.z);
  }
  function show(seconds) {
    // Rock on the brass shoe after a landing or a bump. Animation
    // never emits a second clatter or changes the next pickup position.
    if (strike !== null) {
      const t = T.MathUtils.clamp((seconds - strike) / .52, 0, 1);
      const tilt = (bumped ? .18 : .27) * Math.sin(t * 5 * pi) * (1 - t) ** 2;
      tray.rotation.z = tilt;
      tray.position.y = base + .133 * Math.abs(Math.sin(tilt));
      if (t === 1) strike = null;
    }
  }
  return { tall, show, place };
}
