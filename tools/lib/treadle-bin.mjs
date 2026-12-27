// R786. A lidded waste bin for N33 alone. Three indexed parts; build
// dimensions in mm. No code in this file can start a hunt or a noise.
import assert from 'node:assert/strict';
import * as T from 'three';
import {BODY_HZ as hz} from '../../src/core/time.js';

const pi=Math.PI,Y=new T.Vector3(0,1,0),V=(...a)=>new T.Vector3(...a);
const iron=0x292c2d,rubber=0x111718,nickel=0xbac2b6,steel=0x586971;
const brass=0xc88639,gold=0xe9bc72,bronze=0x784825,dark=0x11262c;
const jade=0x195354,raised=0x2c6764,ink=0x123638,liner=0x1d2326;
export const toe=.409,foot=.174,turn=111*pi/180;
export const strike=hz*.5,settle=hz*.8;
const capAxis=[0,468,-164],pedalAxis=[0,77,166];

// Names and element ranges survive the merge so a check can point to
// the actual face that touches a tile rather than a guessed cylinder.
export function form(name,material,origin,make){
  const pos=[],nor=[],rgb=[],ix=[],parts=[];
  function add(g,tint,piece){
    const {position:p,normal:n}=g.attributes,k=g.index;
    const c=new T.Color(tint),start=pos.length/3,first=ix.length;
    for(let j=0;j<p.count;j++){
      pos.push((p.getX(j)-origin[0])/1000,(p.getY(j)-origin[1])/1000,(p.getZ(j)-origin[2])/1000);
      nor.push(n.getX(j),n.getY(j),n.getZ(j));rgb.push(c.r,c.g,c.b);
    }
    for(let j=0;j<k.count;j++)ix.push(start+k.getX(j));
    parts.push({piece,tint,start,end:pos.length/3,first,count:ix.length-first});g.dispose();
  }
  function bar(id,c,x,y,z,w,h,d,yaw=0,lean=0){
    add(new T.BoxGeometry(w,h,d).rotateZ(lean).translate(x,y,z).rotateY(yaw),c,id);
  }
  function pin(id,c,a,b,r,n=12){
    const u=V(...a),v=V(...b).sub(u),mid=u.addScaledVector(v,.5);
    const g=new T.CylinderGeometry(r,r,v.length(),n);
    add(g.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y,v.normalize())).translate(...mid.toArray()),c,id);
  }
  // One band per fold in the sheet. The reverse run forms the inside
  // of the rolled edge. Hard normals between bands, smooth around them.
  function sheet(id,...rows){
    const n=48;
    for(let i=1;i<rows.length;i++){
      const [r,y]=rows[i-1],[R,H,c]=rows[i],p=[],m=[],k=[],l=Math.hypot(R-r,H-y);
      for(let j=0;j<n;j++){
        const x=Math.sin(2*pi*j/n),z=Math.cos(2*pi*j/n);
        p.push(x*r,y,z*r,x*R,H,z*R);
        for(let v=0;v<2;v++)m.push(x*(H-y)/l,(r-R)/l,z*(H-y)/l);
        const a=2*j,b=2*((j+1)%n);
        k.push(a,b,a+1,b,b+1,a+1);
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));
      g.setAttribute('normal',new T.Float32BufferAttribute(m,3));g.setIndex(k);add(g,c,id);
    }
  }
  make({bar,pin,sheet,add});
  const g=new T.BufferGeometry();
  for(const [key,v] of Object.entries({position:pos,normal:nor,color:rgb}))
    g.setAttribute(key,new T.Float32BufferAttribute(v,3));
  g.setIndex(ix);g.computeBoundingBox();g.computeBoundingSphere();
  const mesh=new T.Mesh(g,material);mesh.name='N33 '+name;
  mesh.position.fromArray(origin).multiplyScalar(.001);mesh.userData.parts=parts;
  mesh.castShadow=mesh.receiveShadow=true;return mesh;
}

function casing({sheet,bar,pin}){
  // Matching diameters at the rubber sole and steel shoulder let it
  // rest on its side without suspending the base or burying the rim.
  pin('bottom',iron,[0,3,0],[0,15,0],165,48);
  sheet('sole',[160,8],[160,0,rubber],[174,0,rubber],[174,12,iron],[170,17,steel],
    [170,22,brass],[168,24,gold],[167,32,ink],[159,40,jade]);
  sheet('enamel',[159,40],[157,86,jade],[157,91,bronze],[157,94,gold],[157,103,ink],
    [157,107,brass],[157,362,jade],[157,365,gold],[157,369,bronze],[157,389,ink],
    [157,392,brass],[157,423,jade],[165,433,raised]);
  sheet('rim',[165,433],[170,436,steel],[174,441,nickel],[174,453,steel],[171,456,nickel],
    [164,456,brass],[164,464,bronze],[161,467,gold],[150,467,steel],[149,464,liner],
    [149,45,dark],[144,15,liner]);
  // Raised pressed flutes with angled shoulders. Leave the front bay
  // clear for a small sunburst and a ribbed escutcheon above the pedal.
  for(let i=1;i<24;i++){
    const a=i*pi/12;
    if(i===1||i===23)continue;
    bar('flute',raised,0,235,157,16,211,5,a);
    for(const s of [-1,1])bar('flute',raised,0,235+s*105,157,11,11,5,a,pi/4);
    bar('flute',ink,-8,235,157,1.7,205,3,a);
  }
  pin('seal',bronze,[0,259,147],[0,259,159],42,32);
  pin('seal',gold,[0,259,159],[0,259,161],38,32);
  pin('seal',ink,[0,259,161],[0,259,163],34,32);
  for(let j=0;j<12;j++){
    const a=j*pi/6,r=j%3?19:18;
    bar('ray',j%3?brass:gold,-Math.sin(a)*r,259+Math.cos(a)*r,164,j%3?2:4,j%3?13:22,2,0,a);
  }
  pin('seal',brass,[0,259,163],[0,259,167],9,16);
  bar('step',steel,0,65,155,100,45,13);
  bar('step',iron,0,65,162,88,39,3);
  for(const s of [-1,1]){
    bar('socket',brass,s*38,66,165,10,38,12);
    pin('axle',nickel,[s*24,77,166],[s*46,77,166],5);
    bar('hinge',bronze,s*30,455,-159,14,26,12);
  }
  pin('hinge',brass,[-41,468,-164],[41,468,-164],8,16);
}
function lid({sheet,bar,pin}){
  sheet('lid',[150,468],[165,468,iron],[168,471,nickel],[168,477,steel],[166,480,brass],
    [160,481,gold],[158,487,jade],[142,498,raised],[115,503,jade],
    [106,503,brass],[104,507,bronze],[96,509,gold]);
  pin('lid',ink,[0,502,0],[0,509,0],96,48);
  pin('lining',liner,[0,470,0],[0,474,0],151,48);
  bar('strap',brass,0,477,-155,27,8,20);
  for(const s of [-1,1]){
    bar('loop',bronze,s*42,516,0,11,21,15);
    pin('loop',gold,[s*42,509,0],[s*42,511,0],12);
  }
  pin('loop',brass,[-49,526,0],[49,526,0],7,16);
  pin('grip',iron,[-33,526,0],[33,526,0],9,16);
}
function pedal({bar,pin}){
  for(const s of [-1,1]){
    bar('lever',bronze,s*26,70,253,10,14,180);
    bar('lever',brass,s*26,76,255,5,2,171);
    pin('rivet',steel,[s*26,77,166],[s*36,77,166],6);
  }
  bar('tread',bronze,0,64,357,150,10,104);
  bar('tread',gold,0,70,357,148,3,102);
  bar('pad',rubber,0,73,357,142,4,96);
  for(let i=-4;i<=4;i++)bar('rib',iron,0,76,357+i*10,135,2,4);
}

export function binModel(){
  const root=new T.Group(),axis=new T.Group(),material=new T.MeshStandardMaterial({vertexColors:true,roughness:.46,metalness:.31});
  root.name='N33 bin';axis.name='N33 rear edge';
  const shell=form('drum',material,[0,0,0],casing);
  const cap=form('lid',material,capAxis,lid),lever=form('pedal',material,pedalAxis,pedal);
  root.add(axis);axis.add(shell);shell.add(cap,lever);
  // Keep the placement's authored bearing. The tread is built facing
  // the aisle, not along the seam of the generic pail.
  axis.rotation.order='YXZ';axis.rotation.y=-turn;axis.position.set(0,0,0);
  axis.position.add(V(0,0,-foot).applyAxisAngle(Y,-turn));shell.position.z=foot;
  return {root,axis,shell,cap,lever,meshes:[shell,cap,lever]};
}
export function motion(age){
  const t=Math.max(0,age??0),ramp=(a,b)=>T.MathUtils.smoothstep(t,a,b);
  const lever=11*pi/180*ramp(0,5)*(1-ramp(8,19));
  const cap=34*pi/180*ramp(1,9)*(1-ramp(10,21));
  const s=T.MathUtils.clamp((t-2)/(strike-2),0,1);
  // Contact at the rear edge. Two smaller rebounds around the same
  // edge keep the lower tread from ever moving underneath the floor.
  const bounce=(a,n)=>t>a&&t<a+n?Math.sin(pi*(t-a)/n):0;
  const roll=pi/2*s*(.36+.64*s)-(5*bounce(strike,12)+1.2*bounce(strike+12,6))*pi/180;
  return {roll,cap,lever};
}
export function position(model,home,age){
  assert(Math.abs(home.rot-turn)<1e-8);
  const p=motion(age),{root,axis,cap,lever}=model;
  root.position.set(home.x,home.y,home.z);root.rotation.y=home.rot;
  axis.rotation.x=-p.roll;cap.rotation.x=-p.cap;lever.rotation.x=p.lever;
  model.press?.(age);
  root.updateWorldMatrix(true,true);return p;
}
export function ageOf({session,b},fraction=0){
  const hit=session.story.findLast(e=>e.type==='bump'&&e.what==='N33');
  return hit?Math.max(0,b.steps-1-hit.t*hz+fraction):null;
}
// Limit the swap to the observer, even if its inspection throws. Never
// touch the other four copies or use the drawing as a source of events.
export function substitute(q,model,inspect){
  const {pool:{api},things}=q,stock=api.copyAt('N33'),age=ageOf(q);
  assert(stock.kind==='clang'&&stock.room==='rest'&&stock.shown&&!model.root.parent);
  assert.equal(age===null,stock.turn[2]===0);
  try{
    assert(api.showCopy('N33',false));assert(!api.copyAt('N33').shown);
    things.group.add(model.root);
    return inspect({...q,model,stock,age,...position(model,stock.home,age)});
  }finally{
    model.root.removeFromParent();api.showCopy('N33',true);
  }
}
