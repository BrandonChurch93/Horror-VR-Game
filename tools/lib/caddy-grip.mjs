// The controller's grip is in the middle of the palm, not in the
// space between the fingers. Fit only the glove, after hands.frame.
// The physical right glove uses the same coordinates; its parent
// already carries the mirror. No body, item, ray or pad is moved.
import * as T from 'three';
const V=(...p)=>new T.Vector3(...p),smooth=T.MathUtils.smoothstep;
export function grasp({pool,rig,hands,b,i,o},mesh){
  const g=pool.hands.left,glove=g.group;
  const here=V(),prev=V(),relative=V(),reach=V(),travel=V(),axis=V(0,1,0);
  let before=null,step=-1,release=-1,last=false,yaw=0;
  function rest(){
    if(!before)return;
    const {pos,q,index,rest,thumb}=before;
    glove.position.copy(pos);glove.quaternion.copy(q);
    g.curl(index,rest,thumb);before=null;
  }
  function fit(){
    rest();
    const {hand,offer}=hands.state,held=b.holding===i;
    if(!hand||!mesh.visible||b.holding>=0&&!held||!glove.parent?.visible){
      step=release=-1;last=false;yaw=0;return;
    }
    if(last&&!held&&o.air)release=b.steps;
    const age=release>=0?b.steps-release:Infinity;
    const follow=age>=0?1-smooth(age,2,12):0;
    here.fromArray(hand);
    const d=reach.set(0,.3,0).applyQuaternion(mesh.quaternion).add(mesh.position).distanceTo(here);
    const near=!o.air&&offer===i?1-smooth(d,.105,.19):0;
    const weight=held?1:Math.max(follow,near);
    relative.copy(here).sub(rig.position);
    if(held&&last&&b.steps>step){
      // Let the palm open slightly to the side on a straight, fast
      // forward swing. Subtract stick travel before measuring speed.
      const n=b.steps-step,dv=travel.subVectors(relative,prev).divideScalar(n);
      const m=glove.parent.matrixWorld.elements;
      const forward=-(m[8]*dv.x+m[9]*dv.y+m[10]*dv.z);
      const aim=forward<.20?smooth(forward,.045,.095)*.21:0;
      yaw+=T.MathUtils.clamp(aim-yaw,-.06*n,.06*n);
    }else if(!held&&!follow)yaw=0;
    if(held)release=-1;
    prev.copy(relative);step=b.steps;last=held;
    if(weight<=0)return;
    before={...g.state,pos:glove.position.clone(),q:glove.quaternion.clone()};
    // In the original left model, +x faces out of the palm and -z
    // runs to the fingertips. This offset places the 28.5 mm rubber
    // sleeve between them rather than inside the palm's solid core.
    const q=new T.Quaternion().setFromAxisAngle(axis,yaw*weight);
    // Let the palm clear the wider end ring before it settles onto
    // the rubber. Do not change the controller's reach or accept a
    // smaller squeeze. The release follows the swing, not this slide.
    const lip=!held&&near?smooth(d,.003,.014):0;
    glove.position.lerp(reach.set(-.029-.003*lip,0,.022+.008*lip).applyQuaternion(q),weight);
    glove.quaternion.multiply(q);
    const finger=held?.64:0;
    const mix=(a,v)=>T.MathUtils.lerp(a,v,weight);
    g.curl(mix(before.index,finger),mix(before.rest,finger),mix(before.thumb,held||near?1:0));
  }
  return {rest,fit};
}
