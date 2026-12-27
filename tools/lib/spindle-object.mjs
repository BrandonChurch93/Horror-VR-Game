// R765. Trial upper assembly for the Lobby coin tray. Only the brass
// bearing and the through-slide move. No changes to the instanced copy's
// path, picking point, player, fingers, controller poses or game state.
import * as T from 'three';
import {alms,mount as replace} from './alms-object.mjs';
import {height} from './alms-input.mjs';

const V=(...p)=>new T.Vector3(...p),{clamp,smoothstep:smooth}=T.MathUtils;
const brass=0xc48e47,bright=0xf3cf85,bronze=0x80502d,iron=0x293540;
const ruby=0x8e3033,wine=0x471923,hide=0x44261e;
export const radius=.029,stroke=.032;

// All distances in this pattern are millimetres. Leave the arch below
// the little finger even with the grip pointing along the long axis.
export function arch({rod,name},lower=0){
  const post=(x,lo,hi,r,c,metal=true,k=20)=>rod([x,lo,0],[x,hi,0],r,c,metal,k);
  name('bail');
  for(const s of [-1,1]){
    const path=[[145,42],[145,141],[143,161],[137,177],[126,192],
      [111,204],[91,213],[70,219],[48,222],[9,222]].map(([x,y],j)=>V(s*x,y-(j?lower:0),0));
    for(let j=1;j<path.length;j++){
      const a=path[j-1].clone(),b=path[j].clone(),v=b.clone().sub(a).normalize();
      rod(a.addScaledVector(v,-.95).toArray(),b.addScaledVector(v,.95).toArray(),4.6,brass);
    }
    for(const y of [74-lower/3,133-lower]){
      post(s*145,y-5,y+5,4.8,bronze,true,12);
      post(s*145,y-3,y+3,5,bright,true,12);
    }
    for(const [lo,hi,r,c] of [[19,31,7,bronze],[23,28,8,brass],[18,22,9,bright],[13,18,8,iron]])
      rod([s*lo,222-lower,0],[s*hi,222-lower,0],r,c,true,16);
  }
}

function hardware(kit){
  const {rod,box,name}=kit;
  const post=(x,lo,hi,r,c,metal=true,k=20)=>rod([x,lo,0],[x,hi,0],r,c,metal,k);
  arch(kit);
  name('socket');
  post(0,211,232,15,bronze);post(0,213,216,16,bright);post(0,216,227,15.4,wine,false);
  post(0,227,234,16,brass);post(0,231,233,16.55,bright);post(0,233,237,9,iron);
  // Rotate about the pin. The two cheeks leave a real opening for the
  // sliding square bar; don't scale or stretch the leather to reach it.
  name('bearing');
  post(0,235,238.5,14,bronze);post(0,237,240,13,brass);
  for(const side of [-1,1]){
    box(20,14,4,0,246,side*7.5,brass);
    rod([0,246,side*9],[0,246,side*10.5],4.4,bronze);
    rod([0,246,side*10],[0,246,side*11.5],3.1,bright);
  }
  box(20,2.5,19,0,252.25,0,brass);
  post(0,253,255,8,bright);post(0,254,256,5,ruby,false);
  name('slide');
  box(74,9.5,10,-7,245.5,0,bronze);
  for(const side of [-1,1])box(72,2.5,.6,-7,245.5,5*side,bright);
  box(4,14,14,-45,245.5,0,brass);box(1,10,10,-47,245.5,0,wine);
  grip(kit);
}

// Shared turned ferrules, wound leather and two raised seams.
export function grip({add,rod,name}){
  const post=(x,lo,hi,r,c,metal=true,k=20)=>rod([x,lo,0],[x,hi,0],r,c,metal,k);
  const x=radius*1000;
  name('ferrules');
  post(x,238,255,9,iron);post(x,240,251,10,brass);
  post(x,252,261,10.5,bronze);post(x,256,259,11,bright);
  post(x,260,268,14,brass);post(x,263,266,14.45,ruby,false);
  post(x,268,273,13.7,bronze);post(x,271,273.5,14,bright);
  name('handle');
  post(x,272,333,12.65,hide,false,24);
  for(let j=0;j<9;j++){
    const y=273.5+6.5*j;
    post(x,y,y+5.98,13.32-.05*Math.abs(4-j),j%2?0x693724:0x573024,false,24);
  }
  // Raised linen thread on the two long seams.
  name('stitch');
  for(const s of [-1,1])for(let j=0;j<9;j++){
    const y=274+6.5*j;
    rod([x-.85,y,13.1*s],[x+.85,y+4.6,13.1*s],.46,0xd4a56d,false,6);
  }
  name('ferrules');
  post(x,331.5,335,13.2,bronze);post(x,332.4,334.4,13.5,bright);
  post(x,335,336.6,12.8,brass);post(x,336,337,10,wine,false);
  add(new T.BoxGeometry(11,.8,11).rotateY(Math.PI/4).translate(x,337.3,0),bright);
  post(x,337.2,337.7,3.8,ruby,false,8);
}

export const spindle=()=>alms(hardware);

// Keep one draw. Compute the mobile vertices directly from their rest
// coordinates, even when the same input is repeated for a long hold.
function linkage(mesh){
  const {position:p,normal:n}=mesh.geometry.attributes,parts=mesh.userData.parts;
  const first=key=>parts.find(q=>q.piece===key).start;
  const start=first('bearing'),bar=first('slide'),v=V();
  const p0=p.array.slice(3*start),n0=n.array.slice(3*start);
  for(const a of [p,n])a.setUsage(T.DynamicDrawUsage);
  let yaw=0,travel=0;
  return (angle,extension)=>{
    if(yaw===angle&&travel===extension)return;
    yaw=angle;travel=extension;
    const c=Math.cos(yaw),s=Math.sin(yaw);
    for(let j=start;j<p.count;j++){
      const k=3*(j-start);
      v.fromArray(p0,k);
      if(j>=bar)v.x+=travel;
      p.setXYZ(j,c*v.x+s*v.z,v.y,c*v.z-s*v.x);
      v.fromArray(n0,k);n.setXYZ(j,c*v.x+s*v.z,v.y,c*v.z-s*v.x);
    }
    for(const a of [p,n]){
      a.clearUpdateRanges();a.addUpdateRange(start*3,(a.count-start)*3);a.needsUpdate=true;
    }
  };
}

// Project the outward normal of the active palm onto the turntable.
// The glove parent already mirrors the right hand. With no controllers
// (mouse), the peg stays in its mechanical rest position.
export function mount(ctx,{sliding=true}={}){
  const tray=replace(ctx,spindle),{mesh}=tray,{pool,b,i,o,hands}=ctx;
  const pose=linkage(mesh),local=new T.Matrix4(),out=V(),centre=V();
  const joint={angle:0,extension:0};
  let previous=-1,contact=false;
  function sync(){
    tray.sync();
    if(!mesh.visible||!hands)return;
    const delta=previous<0?0:Math.max(0,b.steps-previous);
    previous=b.steps;
    const glove=pool.hands.left.group,held=b.holding===i;
    const available=hands.state.hand&&glove.parent?.visible&&(held||b.holding<0);
    let target=0;
    if(available){
      mesh.updateWorldMatrix(true,false);
      local.copy(mesh.matrixWorld).invert().multiply(glove.matrixWorld);
      centre.setFromMatrixPosition(local);centre.y-=height;
      out.set(1,0,0).transformDirection(local);out.y=0;
      const d=centre.length();
      if(!o.air&&!held)contact=hands.state.offer===i&&d<.30;
      if(held)contact=true;
      if(d>.21&&o.air)contact=false;
      if(contact&&out.lengthSq()>1e-6){
        out.normalize();
        if(held||!o.air){
          const turn=Math.atan2(-out.z,out.x)-joint.angle;
          const limit=held?Math.PI:.245*delta;
          joint.angle+=clamp(Math.atan2(Math.sin(turn),Math.cos(turn)),-limit,limit);
        }
        if(sliding&&!held){
          // The square bar can run out through its cheeks as the hand
          // opens. Allow for the taper towards the open fingertips.
          const side=centre.dot(out),along=centre.x*out.z-centre.z*out.x;
          const lip=.007*smooth(Math.abs(along),.004,.064);
          target=clamp(side+lip,0,stroke)*(1-smooth(d,.105,.19));
        }
      }
    }else contact=false;
    // Spring return, not an instantaneous reset on losing the offer.
    joint.extension=Math.max(target,joint.extension-.003*delta,0);
    pose(joint.angle,joint.extension);
  }
  return {...tray,joint,sync};
}
