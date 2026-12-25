// R705. Only for the middle bay in the Security office. No camera,
// hand, controller or room transform is an input to the actor.
// u is the game's fraction of the Statue's dark pulses, NOT wall time.
export function bow(T,r,from,u,C){
  const v=(...xyz)=>new T.Vector3(...xyz),Q=()=>new T.Quaternion();
  const blend=(a,b,t)=>a+(b-a)*t;
  const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  const approach=ease(u/.45),fold=ease(u/.78),reach=ease((u-.14)/.60);
  const {sin,cos,PI}=Math,at=u*C.face*C.gutter;
  const width=C.weaveHeadset*fold;
  const hip=r.body.position.y,stance=blend(.215,.43,fold);
  // Roll the straight legs apart. Place the outside bottom corners
  // on the floor instead of pushing the legs under the floor.
  const foot=r.shapes.find(s=>s.name==='legs 0').box;
  const height=hip*cos(stance)+foot[0]*.5*sin(stance);
  const targetX=21.2,targetZ=39.5;
  const yaw=Math.atan2(targetX-from[0],targetZ-from[1]);
  const tilt=blend(.05,.19,fold)+.024*fold*sin(at*13);
  const bend=blend(.04,1.555,fold)+.016*fold*sin(at*9.7);
  const fore=r.neck.position.y*sin(1.555)+r.head.position.y*sin(.19);
  const distance=.307; // eye to centre, not the permitted surface clearance
  // Wind up on the room side. The shoulder-width part of the motion
  // finishes there. Only the last dark pulse drives into the opening.
  const wind=.68,drive=ease((u-.68)/.32);
  r.root.position.set(blend(from[0],targetX,approach)+sin(at*7.3)*width*(1-drive),height-hip,
    blend(from[1],targetZ-fore-distance-wind,ease(u/.55))+wind*drive);
  r.root.rotation.set(0,PI+yaw*(1-approach),0);
  r.root.scale.setScalar(1);
  r.legs.forEach((leg,j)=>leg.rotation.set(0,0,(j?1:-1)*stance));
  r.body.rotation.set(-bend,0,0);
  r.neck.rotation.set(bend-tilt,0,.01*fold*sin(at*40));
  r.body.updateMatrix();
  // Fingers rise outside the cheeks and *inside* the steel. Pivot the
  // existing wrist joint, as in reachOut, retaining full hand length.
  const hand=r.shapes.find(s=>s.name==='hands 0');
  const wrist=hand.at[1]+hand.box[1]/2,down=v(0,-1,0);
  const toBody=r.body.matrix.clone().invert();
  r.arms.forEach((arm,j)=>{
    const side=j?1:-1,palm=arm.children[0];
    const out=v(side*.196,1.295-r.root.position.y,-fore-.028);
    // Aim later than the stoop so fingers do not hit the top rail.
    const at=out.applyMatrix4(toBody).sub(arm.position);
    const goal=v(0,wrist,0).lerp(at,reach),span=goal.length();
    const factor=Math.min(1,span/-wrist);
    arm.quaternion.setFromUnitVectors(down,goal.normalize());
    arm.scale.setScalar(factor);
    // Present the thin edge to the hinge as the fingers turn up. No
    // scaling the palms or moving a tracked glove out of their way.
    const turn=Q().setFromAxisAngle(v(0,1,0),side*PI*.5*reach)
      .multiply(Q().setFromAxisAngle(v(1,0,0),PI*reach));
    palm.quaternion.copy(arm.quaternion).invert()
      .multiply(Q().copy(r.body.quaternion).invert()).multiply(turn);
    palm.scale.setScalar(1/factor);
    palm.position.set(0,wrist,0).applyQuaternion(palm.quaternion).multiplyScalar(-1/factor);
    palm.position.y+=wrist;
  });
  r.root.updateWorldMatrix(true,true);
}

// The normal grip has already swung through this angle by 'use'.
// Continue from that angle rather than closing steel over a glove.
export function pulled(t,XR){
  const W=XR.way,start=Math.asin(Math.min(1,W.pull/(2*W.aside)));
  const u=Math.max(0,Math.min(1,t/XR.dark.cut));
  return start+(Math.PI*104/180-start)*u*u*(3-2*u);
}
