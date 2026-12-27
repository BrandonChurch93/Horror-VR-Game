// R787. Second and third fittings for N33. A slim oval can stands against the
// skirting. A sprung brass floor grille releases the tread and lid.
// This is a replay-only model; no game state, event or input writes.
import assert from 'node:assert/strict';
import * as T from 'three';
import {rules} from './listener-walk.mjs';
import {binModel,turn,foot,form} from './treadle-bin.mjs';

const pi=Math.PI,R=1000*rules.hand.bump,r=1000*rules.hand.body;
assert.deepEqual([R,r],[450,40]);
const bronze=0x744127,brass=0xbf8340,light=0xe4b25d,nickel=0xbfc3b0;
const old=0x465657,iron=0x263438,rubber=0x11191c,jade=0x205251;
export const wall=-195,flatten=.43,edge=-110;

// A corner of the 80 mm walking square, not its centre, touches the
// lip. Inset the round boundary by one half-width on each axis. At
// the axes the square has a flat, so the curved rule cannot be an
// exact fit. Keep the old 409 mm tip and measure the error separately.
function perimeter(radius){
  const a=Math.asin(r/radius),b=pi/2-a,q=[];
  for(let j=0;j<=64;j++){
    const t=a+(b-a)*j/64;
    q.push(j===0?[0,409]:j===64?[409,0]:[radius*Math.sin(t)-r,radius*Math.cos(t)-r]);
  }
  const side=[];
  for(let x=edge;x<0;x+=10)side.push([x,Math.sqrt(radius*radius-(r-x)**2)-r]);
  const front=[...side,...q];
  return [...front,...front.slice(0,-1).reverse().map(([x,z])=>[x,-z])];
}
// Right-handed, indexed extrusion in mm. The top and the
// skirts do not share normals. No paint fills a hole in the test.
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
      // The three unchanged toe flats interrupt the arc. Fan out from
      // the hub and check every wedge instead of assuming convexity.
      assert((x-55)*Z-(X-55)*z<0);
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
function grille({add,bar,pin},outer){
  // B put the vertices on the specified radius, leaving each straight
  // chord a fraction inside it. C gives the rolled lip a 0.04 mm crown.
  // This exceeds the sag of an 11 mm chord on this circle. Leave the
  // axial tips at 409 so the forward stop cannot change. The separate
  // rim test measures contact on the Float32 triangles, not this arc.
  const rim=perimeter(outer?R+.04:R);
  if(outer)assert(R-Math.sqrt(R*R-5.5**2)<.04);
  // Shallow mouldings and the raised anti-slip ribs are entirely
  // within the metal lip. The heel runs under the release post.
  const inset=s=>rim.map(([x,z])=>[55+(x-55)*s,z*s]);
  add(casting(rim,0,4,outer),bronze,'lip');
  add(casting(inset(.991),4,5,outer),light,'reveal');
  add(casting(inset(.969),5,6,outer),iron,'channel');
  add(casting(inset(.95),6,7,outer),brass,'border');
  add(casting(inset(.925),7,8,outer),rubber,'mat');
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
export function wallBin(fitting='wall'){
  assert(['wall','lip'].includes(fitting));
  const m=binModel(),{root,axis,shell}=m,frame=new T.Group();
  frame.name='N33 wall bracket';frame.rotation.y=-turn;root.add(frame);frame.add(axis);
  axis.rotation.y=0;axis.position.set(wall/1000,0,-foot);axis.scale.x=flatten;
  const add=(name,f)=>form(name,shell.material,[0,0,0],f);
  const plate=add('grille',ctx=>grille(ctx,fitting==='lip')),link=add('release',plunger);
  frame.add(plate,link);
  // The sole of the post stays on the heel. It withdraws under the
  // tread before the lid swings up; the spring resets after release.
  function press(age){
    const t=age??0;
    const amount=T.MathUtils.smoothstep(t,0,2)*(1-T.MathUtils.smoothstep(t,5,12));
    plate.scale.y=link.scale.y=1-.44*amount;
  }
  return {...m,fitting,plate,link,press,extra:['plate','link'],meshes:[...m.meshes,plate,link]};
}
