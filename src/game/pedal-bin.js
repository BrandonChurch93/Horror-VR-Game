// The west-wall bin tips north, along the skirting. Its brass tread
// extends into the aisle over the actual walk/run detection area.
import * as T from 'three';
import { BODY_HZ as hz } from '../core/time.js';
import { form, finish } from './pressed-metal.js';

const pi=Math.PI,foot=.174;
const iron=0x292c2d,rubber=0x111718,nickel=0xbac2b6,steel=0x586971;
const brass=0xc88639,gold=0xe9bc72,bronze=0x784825,dark=0x11262c;
const jade=0x195354,raised=0x2c6764,ink=0x123638,liner=0x1d2326;
const strike=hz*.5;
const capAxis=[0,468,-164],pedalAxis=[0,77,166];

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

function motion(age){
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

const wall=-195,flatten=.43,edge=-110;
const light=0xe4b25d,old=0x465657;

// Inset by half the walking square on each axis. A toe can touch the
// plate before the centre of the guard reaches the edge of the circle.
function perimeter(radius,r){
  const tip=Math.floor(radius-r)-1;
  const a=Math.asin(r/radius),b=pi/2-a,q=[];
  for(let j=0;j<=64;j++){
    const t=a+(b-a)*j/64;
    q.push(j===0?[0,tip]:j===64?[tip,0]:[radius*Math.sin(t)-r,radius*Math.cos(t)-r]);
  }
  const side=[];
  for(let x=edge;x<0;x+=10)side.push([x,Math.sqrt(radius*radius-(r-x)**2)-r]);
  const front=[...side,...q];
  return [...front,...front.slice(0,-1).reverse().map(([x,z])=>[x,-z])];
}
// Right-handed, indexed extrusion in mm. The top and the
// skirts do not share normals.
function casting(path,bottom,top,hub=false){
  const g=new T.BufferGeometry(),p=[],ix=[];
  function face(...v){
    const i=p.length/3;
    for(const a of v)p.push(...a);
    ix.push(i,i+1,i+2);if(v.length===4)ix.push(i+2,i+3,i);
  }
  const n=path.length;
  for(let j=0;j<n;j++){
    const [x,z]=path[j],[X,Z]=path[(j+1)%n];
    const a=[x,top,z],b=[X,top,Z],c=[X,bottom,Z],d=[x,bottom,z];
    face(d,c,b,a);
    if(hub){
      face([55,top,0],a,b);
      face([55,bottom,0],c,d);
    }else if(j>0&&j<n-1){
      face([path[0][0],top,path[0][1]],a,b);
      face([path[0][0],bottom,path[0][1]],c,d);
    }
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setIndex(ix);g.computeVertexNormals();return g;
}
function grille({add,bar,pin},radius,bodyRadius){
  // A slight crown on the rolled lip keeps the straight chords
  // between the samples from falling inside the contact circle.
  const rim=perimeter(1000*radius+.04,1000*bodyRadius);
  // Shallow mouldings and the raised anti-slip ribs are entirely
  // within the metal lip. The heel runs under the release post.
  const inset=s=>rim.map(([x,z])=>[55+(x-55)*s,z*s]);
  add(casting(rim,0,4,true),bronze,'lip');
  add(casting(inset(.991),4,5,true),light,'reveal');
  add(casting(inset(.969),5,6,true),iron,'channel');
  add(casting(inset(.95),6,7,true),brass,'border');
  add(casting(inset(.925),7,8,true),rubber,'mat');
  bar('heel',bronze,(edge+wall-26)/2,2,330,edge-wall+26,4,42);
  bar('heel',brass,(edge+wall-24)/2,4.5,330,edge-wall+24,1,36);
  for(const s of [-1,1]){
    for(let j=0;j<3;j++){
      const z=s*(295-34*j);
      pin('screw',light,[-91,8,z],[-91,10,z],6,16);
      bar('slot',bronze,-91,10.25,z,8,.5,1.5);
    }
  }
  // The rib ends follow the fan, leaving a continuous border.
  for(let j=-12;j<=12;j++){
    const t=j*pi/25,dx=Math.cos(t),dz=Math.sin(t);
    const len=339-32*Math.abs(dz),inner=j%2?90:66;
    const pt=(d,k)=>[d*dx-k*dz,d*dz+k*dx];
    add(casting([pt(inner,4),pt(len,9),pt(len,-9),pt(inner,-4)],8,10),j%2?old:brass,'reed');
    add(casting([pt(inner+3,1),pt(len-4,2),pt(len-4,-2),pt(inner+3,-1)],10,10.6),j%2?iron:light,'ridge');
  }
  for(const [from,to,radius,c] of [[8,9,61,bronze],[9,10,57,light],[10,10.8,52,jade],[10.8,11.4,18,brass]])
    pin('sun',c,[0,from,0],[0,to,0],radius,48);
  for(let j=0;j<12;j++){
    const t=j*pi/6;
    bar('ray',j%3?brass:light,0,11,33,j%3?3:5,.4,j%3?18:24,t);
  }
  pin('boss',nickel,[0,11.4,0],[0,12,0],11,20);
}
function plunger({pin,bar}){
  for(const [lo,hi,r,c] of [[5,9,17,light],[9,15,15,bronze],[15,51,10,rubber],[51,56,14,brass],[56,59,13,nickel]])
    pin('plunger',c,[wall,lo,330],[wall,hi,330],r,24);
  for(let i=0;i<6;i++){
    const y=16+i*6;pin('bellows',iron,[wall,y,330],[wall,y+3,330],13,24);
  }
  bar('hinge',brass,wall+39,6,330,40,2,20);
}

// Keep the original placement bearing on the parent. Align the
// rear pivot and release plate to the skirting, not the pail seam.
export function buildPedalBin(parent,maker,bearing,bodyRadius){
  const root=new T.Group(),frame=new T.Group(),axis=new T.Group();
  root.name='N33 pedal bin';root.userData.room='rest';
  root.position.set(maker.x,0,maker.z);
  root.rotation.y=T.MathUtils.degToRad(bearing);
  frame.name='N33 wall bracket';frame.rotation.y=-root.rotation.y;
  axis.name='N33 rear edge';axis.position.set(wall/1000,0,-foot);
  axis.scale.x=flatten;
  parent.add(root);root.add(frame);frame.add(axis);
  const material=finish(.46,.31);
  const shell=form('N33 drum',material,[0,0,0],casing);
  const cap=form('N33 lid',material,capAxis,lid);
  const lever=form('N33 pedal',material,pedalAxis,pedal);
  shell.position.z=foot;
  axis.add(shell);shell.add(cap,lever);
  const plate=form('N33 grille',material,[0,0,0],ctx=>{
    grille(ctx,maker.knock,bodyRadius);
    plunger(ctx);
  });
  frame.add(plate);

  function pose(age){
    const p=motion(age);
    axis.rotation.x=-p.roll;
    cap.rotation.x=-p.cap;
    lever.rotation.x=p.lever;
    // The sole stays on the tile. The post drops before the pedal
    // and springs back without clipping through it on the return.
    const dip=T.MathUtils.smoothstep(age,0,2)*(1-T.MathUtils.smoothstep(age,5,12));
    plate.scale.y=1-.44*dip;
  }
  const state=()=>({tilt:-axis.rotation.x,lid:-cap.rotation.x,pedal:lever.rotation.x,
    compression:1-plate.scale.y});
  return {pose,state,duration:strike+18,tall:cap.position.y+cap.geometry.boundingBox.max.y};
}
