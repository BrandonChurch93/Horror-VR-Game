// R750. Visual test for the open glove withdrawing sideways from an
// upright, falling handle and returning after a missed squeeze. Keep
// R749's complete game and visual control.
// In particular the *real* grip, even while the hand is sliding over
// the ring, determines reach, presses, launch position and velocity.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {copy as previous} from './regrip-copy.mjs';
import {centre} from './caddy-object.mjs';
import {hz,sha,hash} from './listener-walk.mjs';

const base='acc7cec33f931cb19d4f7d6b742c02f8890eca04d6016c94f342104dc2803dfd';
const hand=JSON.parse(read('data/hands.json')).left;
const V=()=>new T.Vector3(),smooth=T.MathUtils.smoothstep;

// Above the shoulder there is only the shaft, its rings and the cap.
// Use their actual envelope. The old fixed return time is not a measure
// of clearance: an open palm and a hooked thumb need different paths.
export function limits(mesh){
  const pos=mesh.geometry.attributes.position;
  let top=-Infinity,radius=0,other=-Infinity;
  for(const {piece,start,end} of mesh.userData.parts){
    for(let j=start;j<end;j++){
      if(piece!=='grip'){other=Math.max(other,pos.getY(j));continue;}
      top=Math.max(top,pos.getY(j));
      radius=Math.max(radius,Math.hypot(pos.getX(j),pos.getZ(j)));
    }
  }
  const cap=top-centre,low=hand.box[0],margin=.004;
  assert(other<centre+low[1]&&radius>0&&cap>radius);
  return {
    diameter:2*radius,
    // Over the palm: lift even the lowest fingertip above the cap.
    across:cap-low[1]+margin,
    // Toward the knuckles: the palm remains on its own side of the
    // shaft. Only the bent thumb must clear the top. Keep one ring
    // radius above the cap; the swept skin is checked independently.
    back:cap+radius,
    pastPalm:radius-low[0]+margin,
    pastThumb:radius+.072+margin // includes the bent thumb, not just the bind pose
  };
}

function wrap(setup,under){
  const {mesh,state}=under,{pool,b,o}=setup;
  const glove=pool.hands.left,child=glove.group,guard=limits(mesh);
  const centreInGrip=V(),up=V(),toLocal=new T.Matrix4(),raw=V(),shown=V(),goal=V(),delta=V(),start=V();
  const pose=()=>({p:child.position.clone(),q:child.quaternion.clone(),...glove.state});
  let arm=null,saved=null,closed=false;
  function restore(){
    if(!saved)return;
    child.position.copy(saved.p);child.quaternion.copy(saved.q);
    glove.curl(saved.index,saved.rest,saved.thumb);saved=null;
  }
  function rest(){restore();under.rest();}
  function toward(goal){
    start.copy(arm.wrist).applyMatrix4(toLocal).sub(centreInGrip);
    const budget=3.6*(b.steps-arm.last)/hz;
    shown.copy(start).add(delta.subVectors(goal,start).clampLength(0,budget));
  }
  function remember(parent){
    arm.last=b.steps;
    arm.wrist.copy(child.position).applyMatrix4(parent.matrixWorld);
  }
  function approach(parent,tracked){
    // After an empty squeeze R749 starts reaching on the first open
    // sample. If the wrist is still crossing the shaft, the remaining
    // sideways motion can push the palm through the flange on descent.
    // Thread it back along the same line from which it came out.
    if(!arm.inbound){
      if(raw.y<=guard.across||Math.hypot(raw.x,raw.z)<.002){arm=null;return;}
      arm.inbound={join:1-guard.across/raw.y,aligned:false};
    }
    const lane=arm.inbound,t=state.guide.t;
    const u=smooth(t,0,lane.join);
    goal.copy(child.position).sub(centreInGrip);
    // Once lined up, leave the old finger curls and final transition
    // from the wide flange to the narrow rubber alone.
    if(!lane.aligned){
      const y=Math.max(goal.y,guard.across);
      goal.lerpVectors(raw,arm.entry,u).setY(y);
    }else{
      goal.x-=raw.x*(1-t);goal.z-=raw.z*(1-t);
    }
    toward(goal);
    // This is a one-way transition. The narrowing sleeve changes the
    // final grip offset. Never climb back up when that happens. The
    // instance matrix also rounds the centre to float32 on landing;
    // use the same two-micrometre tolerance as the support check.
    const epsilon=2e-6;
    lane.aligned||=u===1&&Math.hypot(shown.x-arm.entry.x,shown.z-arm.entry.z)<epsilon;
    shown.add(centreInGrip);
    if(lane.aligned&&shown.y-centreInGrip.y<guard.across&&shown.distanceTo(child.position)<epsilon){
      arm=null;return;
    }
    saved=pose();child.position.copy(shown);remember(parent);
    state.guide.offset=tracked.p.distanceTo(shown);
    state.inbound={aligned:lane.aligned,offset:state.guide.offset};
    state.mode=lane.aligned?'down sleeve':'line up';
  }
  function sync(){
    if(closed)throw new Error('Detached unhook');
    // The input reader and the older layers are always allowed to see
    // their own poses. Only the last child transform is substituted.
    restore();
    const tracked=pose();
    under.sync();
    state.withdraw=state.inbound=null;
    const parent=child.parent;
    const back=arm?.free&&['on deck','reaching'].includes(state.mode);
    if(!parent?.visible||!state.raw||!mesh.visible||b.holding>=0||o.broken||
       (!back&&state.mode!=='uncurl'&&state.mode!=='over ring')){
      arm=null;return;
    }
    // Work in the mirrored grip frame: positive x faces out of the
    // palm on either controller. Do not steer a tilted or rolling grip.
    toLocal.copy(parent.matrixWorld).invert();
    up.set(0,1,0).applyQuaternion(mesh.quaternion).transformDirection(toLocal);
    if(up.y<1-1e-6){arm=null;return;}
    centreInGrip.set(0,centre,0).applyQuaternion(mesh.quaternion).add(mesh.position).applyMatrix4(toLocal);
    raw.subVectors(tracked.p,centreInGrip);
    if(state.mode==='uncurl'){
      // A straight drop arms the guide. A swing, a stationary re-grip
      // or an unrelated throw must not acquire a second correction.
      arm=o.air&&tracked.rest<.05&&Math.hypot(raw.x,raw.z)<.001?
        {last:b.steps,side:parent.scale.x,entry:child.position.clone().sub(centreInGrip),
          wrist:child.position.clone().applyMatrix4(parent.matrixWorld),
          d:0,crest:false,free:false,dir:0}:null;
      return;
    }
    if(!arm||parent.scale.x!==arm.side||b.steps<arm.last){arm=null;return;}
    if(back){
      if(state.mode==='on deck'){arm.inbound=null;remember(parent);}
      else approach(parent,tracked);
      return;
    }
    const d=Math.hypot(raw.x,raw.z);
    if(!arm.dir){
      if(!o.air||tracked.rest>.05||d<.002||Math.abs(raw.x)<=Math.abs(raw.z)){arm=null;return;}
      arm.dir=Math.sign(raw.x);
      shown.copy(arm.entry);
    }
    const crossing=arm.dir>0;
    const rise=crossing?guard.across:guard.back;
    const beyond=crossing?guard.pastPalm:guard.pastThumb;
    if(!arm.free){
      if(!arm.crest){
        // Lead the motion by the measured change in separation. Slow
        // movement stays near the sleeve; a fast pull lifts right away.
        const lead=d+Math.max(0,d-arm.d);
        goal.copy(arm.entry);
        goal.y=Math.max(shown.y,raw.y,rise*smooth(lead,0,guard.diameter));
      }else{
        goal.copy(raw);
        // Both endpoints of the crossing must clear the ring. Lower
        // the wrist only after the *previous* pose also cleared it.
        if(shown.x*arm.dir<beyond||raw.x*arm.dir<beyond)goal.y=Math.max(rise,goal.y);
        // Don't straighten the thumb back into the rubber if the hand
        // pauses just as it leaves the sleeve. Reserve a whole palm
        // thickness until the heel clears as well.
        if(!crossing&&Math.min(shown.y,goal.y)<guard.across)goal.x=Math.min(-guard.pastPalm,goal.x);
      }
      // A travel budget in metres, not a blend over a fixed number
      // of draws or a teleport to a distant, collision-free endpoint.
      // The previous displayed point is fixed in the room, not on the
      // falling object. Otherwise gravity adds to the downward stroke.
      toward(goal);
      if(shown.y>=rise-1e-9)arm.crest=true;
      arm.free=arm.crest&&shown.distanceToSquared(raw)<1e-16;
    }
    arm.d=d;
    const weight=arm.free?0:!arm.crest?1:1-Math.max(
      smooth(arm.dir*(shown.x-arm.entry.x),0,beyond-arm.dir*arm.entry.x),
      smooth(shown.y,rise,rise+guard.diameter));
    saved=pose();
    if(arm.free)child.position.copy(tracked.p);
    else child.position.addVectors(shown,centreInGrip);
    remember(parent);
    child.quaternion.copy(tracked.q);
    glove.curl(tracked.index*(1-weight),tracked.rest*(1-weight),T.MathUtils.lerp(tracked.thumb,1,weight));
    const offset=tracked.p.distanceTo(child.position);
    state.mode=arm.free?'tracked':arm.crest?'clear rim':'up sleeve';
    state.guide={offset,joined:false};
    state.withdraw={direction:crossing?'across':'back',offset,weight,free:arm.free};
  }
  function remove(){
    if(closed)return;
    restore();under.remove();arm=null;closed=true;
  }
  return {mesh,state,rest,sync,remove};
}

export async function copy(){
  const g=await previous();
  assert.equal(hash(g.identity),base);
  const identity={...g.identity,withdraw:sha(read(new URL(import.meta.url))),glove:sha(read('data/hands.json'))};
  return {...g,identity,mount:q=>wrap(q,g.mount(q))};
}
