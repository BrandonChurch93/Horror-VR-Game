// R784. An isolated alternative drawing for N30. The guard never
// receives a correction and the night still owns every knock.
import * as T from 'three';
import {duration,radius,sides,instead,pose,when} from './swivel-object.mjs';

export const pitch=2*Math.PI/sides,chord=2*radius*Math.sin(pitch/2);
// Let the five casters point along a single diagonal. Keep the wood
// facing its map bearing, independent of the base at all times.
// The 72° track cleared the body but failed the mug bounds check
// during the windup. A box overlap alone does not prove contact.
export const heading=T.MathUtils.degToRad(64),west=Math.sin(heading),north=Math.cos(heading);
export const travel=60*chord,square=Math.PI/6;

// One track per chair per night. Step on the body clock, not on each
// eye, draw call or camera pass. A silent approach can push, too.
export function track(home,{twoWayControl=false}={}){
  let last=null,pressed=0,drift=null;
  return function advance(b){
    const k=b.steps,x=b.x-home.x,z=b.z-home.z;
    if(last&&k!==last.k+1)throw Error('Skipped or repeated body step');
    const inward=last&&z<last.z&&Math.abs(x)<.32;
    // Keep the rear stops tangent on the side passes. The oblique
    // face gives a direct approach some lead without moving the guard.
    // Do not spring back across the occupied lane on a pause or turn.
    const clear=z>=.58||x>=.48||x<=-1.19||z<=-.71;
    if(clear){
      if(pressed>0){
        drift??={from:pressed,start:k-1};
        pressed=drift.from*(1-T.MathUtils.smootherstep(k-drift.start,0,duration));
      }
    }else if(pressed>0||twoWayControl||x*west+z*north>0){
      // A free caster can be pushed away, not pulled towards someone
      // walking ahead of it. Test the half-plane only on first contact:
      // crossing the axle with a load must not release the seat early.
      // twoWayControl retains the original failing sidestep for replay.
      drift=null;
      const tangent=inward?Infinity:(.449-z)/north;
      const side=(.422-x)/west,oblique=(.575-.65*x-z)/(north+.65*west);
      const push=Math.min(travel,side,oblique,tangent);
      if(push>1e-7)pressed=Math.max(pressed,push);
    }
    last={k,x,z,pressed};
    return last;
  };
}

// Invert polygonal roll, not distance / radius. The nearest support
// vertex stays planted as its axle traces an arc between two flats.
export function setPose(model,home,distance,turn){
  if(!(distance>=0&&distance<=travel&&turn>=0&&turn<=47*Math.PI/180+1e-12))
    throw Error('N30 beyond its rails');
  const support=Math.round(distance/chord);
  const delta=Math.asin((distance-support*chord)/radius);
  const roll=support*pitch+delta,lift=radius*(Math.cos(delta)-1);
  const {root,upper,wheels}=model;
  root.rotation.y=heading;
  root.position.set(home.x-west*distance,home.y+lift,home.z-north*distance);
  upper.rotation.y=home.rot-heading+turn;
  for(const w of wheels)w.rotation.x=-roll;
  root.updateWorldMatrix(true,true);
  return {distance,turn,support,roll,lift};
}

function combine({pressed},kick){
  // The loose saddle squares itself to the desk under a steady push.
  // A sharp knock can still overshoot; never sum the two impulses.
  return {distance:Math.max(pressed,kick.distance),
    turn:Math.max(square*T.MathUtils.smootherstep(pressed,.04,.36),kick.turn)};
}
export function sample(q,model,home,body){
  const age=when(q),kick=pose(model,home,age??0);
  return {...body,age,...combine(body,kick)};
}
export function inspect(q,model,body,see){
  if(q.b.steps!==body.k)throw Error('Old chair sample');
  return instead(q,model,s=>{
    const {distance,turn}=combine(body,s);
    const now=setPose(model,s.stock.home,distance,turn);
    return see({...s,...now,pressed:body.pressed});
  });
}
