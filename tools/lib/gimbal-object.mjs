// R766. A ball-ended telescopic link takes the weight of the same
// stitched handle. The hand never follows the prop. This is a removable
// drawing for the N29 input replay, not a rule or a hand correction.
import * as T from 'three';
import {height} from './alms-input.mjs';
import {alms,mount as replace} from './alms-object.mjs';
import {arch,grip,radius} from './spindle-object.mjs';

const V=(...v)=>new T.Vector3(...v),Q=()=>new T.Quaternion();
const {clamp,smoothstep}=T.MathUtils;
const up=V(0,1,0),heel=V(0,.179,0),crown=V(0,height,0);
const brass=0xc48e47,gold=0xf3cf85,bronze=0x80502d,iron=0x293540,red=0x8e3033;
export const stroke=.095,seat=.2455;
const lip=d=>.007*smoothstep(d,.004,.064);
const flare=d=>lip(d)+.012*smoothstep(d,.060,.097);

// Millimetres. Socket and lower ball stay on the arch. The moving tube
// is authored straight up, then aimed between the two ball centres.
function hardware(kit){
  const {rod,add,name}=kit;
  const post=(lo,hi,r,c,metal=true)=>rod([0,lo,0],[0,hi,0],r,c,metal,20);
  const ball=(x,y,r,c)=>add(new T.SphereGeometry(r,20,12).translate(x,y,0),c);
  arch(kit,60);
  name('socket');
  post(151,165,15,bronze);post(154,157,16,gold);post(157,165,15.4,red,false);
  post(165,170,16,brass);post(168,170,16.5,gold);post(170,173,13,iron);
  ball(0,179,12,bronze);
  name('sleeve');
  post(179,207,7.5,brass);post(189,193,8.5,bronze);
  post(191,192,8.9,gold);post(201,205,7.85,red,false);
  post(205,208,8.5,bronze);post(207,209,8.6,gold);
  name('piston');
  post(179,245.5,4.9,gold);
  name('knuckle');
  ball(1000*radius,1000*seat,10.3,bronze);
  grip(kit);
}

// A single indexed draw. Do not accumulate rotations by using the last
// frame's float buffer as input. Only the telescoping cylinder changes
// length; its normals are either radial or axial.
function linkage(mesh){
  const g=mesh.geometry,{position:p,normal:n}=g.attributes;
  const first=s=>mesh.userData.parts.find(a=>a.piece===s).start;
  const start=first('sleeve'),rod=first('piston'),hand=first('knuckle');
  const p0=p.array.slice(3*start),n0=n.array.slice(3*start);
  const anchor=new T.Box3(),v=V(),aim=V(),turn=Q(),last=Q();
  for(let j=0;j<start;j++)anchor.expandByPoint(v.fromBufferAttribute(p,j));
  for(const a of [p,n])a.setUsage(T.DynamicDrawUsage);
  let previous;
  return ({rotation:r,extension:d})=>{
    if(d===previous&&r.equals(last))return;
    last.copy(r);previous=d;
    aim.set(radius+d,seat-height,0).applyQuaternion(r).add(crown).sub(heel);
    const scale=aim.length()/(seat-heel.y);
    turn.setFromUnitVectors(up,aim.normalize());
    g.boundingBox.copy(anchor);
    for(let j=start;j<p.count;j++){
      const k=(j-start)*3;
      v.fromArray(p0,k);
      if(j<hand){
        v.sub(heel);
        if(j>=rod)v.y*=scale;
        v.applyQuaternion(turn).add(heel);
      }else{
        v.sub(crown);v.x+=d;
        v.applyQuaternion(r).add(crown);
      }
      p.setXYZ(j,v.x,v.y,v.z);
      g.boundingBox.expandByPoint(v.fromBufferAttribute(p,j));
      v.fromArray(n0,k).applyQuaternion(j<hand?turn:r);
      n.setXYZ(j,v.x,v.y,v.z);
    }
    g.boundingBox.getBoundingSphere(g.boundingSphere);g.boundingSphere.radius+=1e-8;
    for(const a of [p,n]){
      a.clearUpdateRanges();a.addUpdateRange(3*start,3*(p.count-start));a.needsUpdate=true;
    }
  };
}

function build(){
  const mesh=alms(hardware),pose=linkage(mesh),joint={rotation:Q(),extension:0};
  pose(joint);
  return {mesh,pose,joint};
}
export const gimbal=()=>build().mesh;

export function mount(ctx,{short=false}={}){
  const {pool,hands,b,i,o}=ctx,{mesh,pose,joint}=build();
  const tray=replace(ctx,()=>mesh);
  const m=new T.Matrix4(),basis=new T.Matrix4(),target=Q(),x=V(),y=V(),z=V(),offset=V();
  const approach=V();
  let nearby=false,previous=-1,pressing=false;
  function sync(){
    tray.sync();
    if(!mesh.visible||!hands)return;
    const dt=previous<0?0:Math.max(0,b.steps-previous);
    previous=b.steps;
    const glove=pool.hands.left.group,held=b.holding===i;
    let want=0,inward=0;
    const continued=pressing;
    pressing=false;
    if(hands.state.hand&&glove.parent?.visible&&(held||b.holding<0)){
      mesh.updateWorldMatrix(true,false);
      m.copy(mesh.matrixWorld).invert().multiply(glove.matrixWorld);
      offset.setFromMatrixPosition(m).sub(crown);
      const distance=offset.length();
      if(held)nearby=true;
      else if(!o.air)nearby=hands.state.offer===i&&distance<.30;
      else if(distance>.21)nearby=false;
      if(nearby){
        // The parent of the right-hand glove reflects local X. A
        // quaternion cannot represent that reflection. Take palm and
        // wrist directions from the drawn glove and rebuild the third.
        x.set(1,0,0).transformDirection(m);
        y.set(0,1,0).transformDirection(m);
        z.crossVectors(x,y).normalize();y.crossVectors(z,x);
        target.setFromRotationMatrix(basis.makeBasis(x,y,z)).normalize();
        if(held)joint.rotation.copy(target);
        else if(!o.air)joint.rotation.rotateTowards(target,.245*dt);
        if(!held){
          // Stop following the wrist once released. A sliding jaw still
          // yields along the last palm normal as the hand pulls away.
          x.set(1,0,0).applyQuaternion(joint.rotation);
          z.set(0,0,1).applyQuaternion(joint.rotation);
          // The cuff flares beyond the palm. A short slide cleared
          // the fingers but put the bottom ferrule inside the cuff
          // when a steeply pitched or rolled wrist pulled away.
          const along=Math.abs(offset.dot(z));
          // At rest the palm can compress the slide along the guide.
          // It can also move sideways off the wider part of the cuff.
          // Project both positions in the SAME basis: rotation alone
          // is not pressure. Never infer a push across a tracking gap.
          if(!o.air&&!short){
            if(continued){
              const taper=flare(Math.abs(approach.dot(z)))-flare(along);
              inward=Math.max(0,approach.sub(offset).dot(x))+Math.max(0,taper);
            }
            approach.copy(offset);pressing=true;
          }
          // Keep the first, rejected setting for the failure control.
          want=short?clamp(offset.dot(x)+lip(along),0,.052)*(1-smoothstep(distance,.105,.19)):
            clamp(offset.dot(x)+flare(along),0,stroke)*(1-smoothstep(distance,.114,.16));
        }
      }
    }else nearby=false;
    joint.extension=held?0:Math.max(want,joint.extension-.003*dt-inward,0);
    pose(joint);
  }
  return {...tray,joint,sync};
}
