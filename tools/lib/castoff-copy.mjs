// R752. A drawing layer on the returned, upright bottle carrier.
// Release still belongs to the actual grip, never to the visible hand.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {centre} from './caddy-object.mjs';
import {limits} from './unhook-copy.mjs';
import {copy as before,rate} from './drawbar-copy.mjs';
import {sha,hash} from './listener-walk.mjs';

const pin='99a5b4ef5b5eebdb3f6f7b1b948fdc3302925e5d6b0c16e982dcaf8919695410';
const V=()=>new T.Vector3(),smooth=T.MathUtils.smoothstep;

function mount({pool,b,o,i,source},under){
  const {mesh,state}=under,hand=pool.hands.left,child=hand.group;
  // At mount the piston is down. The high grip has a different cap.
  const lip=limits(mesh),inverse=new T.Matrix4(),hub=V(),up=V();
  const raw=V(),goal=V(),start=V(),shown=V(),travel=V();
  let held=null,arm=null,saved=null,closed=false;
  const pose=()=>({p:child.position.clone(),q:child.quaternion.clone(),...hand.state});
  function restore(){
    if(!saved)return;
    child.position.copy(saved.p);child.quaternion.copy(saved.q);
    hand.curl(saved.index,saved.rest,saved.thumb);saved=null;
  }
  function rest(){restore();under.rest();}
  function begin(parent,previous){
    const launch=source.thrown;
    if(!previous||previous.step+1!==b.steps||previous.parent!==parent||
       previous.side!==parent.scale.x||launch?.thing!==i||!launch.speed)return;
    // Positive x in this frame points OUT of the glove, even when
    // played with the physical right controller. A straight drop,
    // fore-aft throw or a pull away after release cannot arm this.
    if(Math.abs(raw.x)<.002||Math.abs(raw.x)<=Math.abs(raw.z))return;
    const across=raw.x>0;
    arm={side:parent.scale.x,parent,across,rise:across?lip.across:lip.back,
      offset:child.position.clone().sub(hub),first:Math.abs(raw.x),
      wrist:child.position.clone().applyMatrix4(parent.matrixWorld),
      release:b.steps,step:b.steps,open:0,progress:0,crown:null,free:false};
  }
  function advance(parent){
    const a=arm,elapsed=b.steps-a.step;
    if(!elapsed||a.free)return;
    // Convert the previous WRIST from the room, not from the falling
    // grip. Neither the throw nor gravity buys extra wrist travel.
    start.copy(a.wrist).applyMatrix4(inverse).sub(hub);
    if(!a.crown){
      // Run up the rubber over one band diameter of lateral travel.
      // A throw away from the palm need only slip past the thumb.
      // One toward the palm must clear the lowest open finger too.
      const apart=(a.across?raw.x:-raw.x)-a.first;
      a.progress=Math.min(1,Math.max(a.progress,apart/lip.diameter,raw.y/a.rise));
      const tip=smooth(a.progress,.7,1);
      goal.copy(a.offset);
      goal.y=Math.max(raw.y,a.progress*a.rise);
      goal.z=T.MathUtils.lerp(goal.z,raw.z,tip);
      if(!a.across)goal.x=T.MathUtils.lerp(goal.x,Math.min(-lip.pastPalm,raw.x),tip);
    }else{
      // From the crest return to the real wrist. Do not keep following
      // the bottles, even if the older drawing still holds its thumb.
      const t=smooth(b.steps-a.crown.step,0,a.crown.length);
      goal.copy(a.crown.wrist).applyMatrix4(inverse).sub(hub).lerp(raw,t);
      // On the way across, BOTH ends of the segment that passes over
      // the cap must be high. Only then is it safe to descend.
      if(a.across&&Math.min(start.x,goal.x)<lip.pastPalm)goal.y=Math.max(goal.y,a.rise);
    }
    shown.copy(start).add(travel.subVectors(goal,start).clampLength(0,rate*elapsed));
    a.wrist.copy(shown).add(hub).applyMatrix4(parent.matrixWorld);
    a.step=b.steps;
    // Roll the thumb out through the lift, rather than switching it
    // from fully hooked to straight on the first draw above the rim.
    // A falling wrist after that point must not hook the thumb again.
    a.open=Math.max(a.open,smooth(shown.y/a.rise,.4,1));
    if(!a.crown&&shown.y>=a.rise-1e-9){
      // The maximum slope of smoothstep is 1.5. Let the remaining
      // distance, not a fixed delay, choose the length of the return.
      a.crown={step:a.step,wrist:a.wrist.clone(),length:Math.max(2,Math.ceil(1.5*shown.distanceTo(raw)/rate))};
    }
    a.free=!!a.crown&&shown.distanceToSquared(raw)<1e-16;
  }
  function sync(){
    if(closed)throw new Error('Detached castoff');
    restore();
    const tracked=pose(),previous=held;
    under.sync();state.release=null;held=null;
    const parent=child.parent;
    if(!state.raw||!parent?.visible||!mesh.visible||o.broken||o.restSide){arm=null;return;}
    if(b.holding===i&&state.mode==='carrying'&&state.guide?.joined){
      held={parent,side:parent.scale.x,step:b.steps};
    }
    if(b.holding>=0||!o.air||state.riser||state.mode!=='over ring'||tracked.rest>.05||
       arm&&(arm.parent!==parent||arm.side!==parent.scale.x||b.steps<arm.step)){
      arm=null;return;
    }
    inverse.copy(parent.matrixWorld).invert();
    up.set(0,1,0).applyQuaternion(mesh.quaternion).transformDirection(inverse);
    if(up.y<1-1e-6){arm=null;return;}
    hub.set(0,centre,0).applyQuaternion(mesh.quaternion).add(mesh.position).applyMatrix4(inverse);
    raw.subVectors(tracked.p,hub);
    if(!arm)begin(parent,previous);
    // Keep the release draw exactly as it was, including a redraw.
    if(!arm||arm.release===b.steps)return;
    advance(parent);
    saved=pose();
    if(arm.free)child.position.copy(tracked.p);
    else child.position.copy(arm.wrist).applyMatrix4(inverse);
    child.quaternion.copy(tracked.q);
    hand.curl(tracked.index,tracked.rest,T.MathUtils.lerp(1,tracked.thumb,arm.open));
    const offset=child.position.distanceTo(tracked.p);
    state.release={offset,path:arm.across?'palm':'thumb',open:arm.open,free:arm.free,
      crown:arm.crown?.step??null};
    state.guide=arm.free?null:{offset,joined:false};
    state.mode=arm.free?'tracked':arm.crown?'off rim':'slip';
  }
  function remove(){
    if(closed)return;
    restore();under.remove();state.release=arm=held=null;closed=true;
  }
  return {...under,sync,rest,remove};
}

export async function copy(){
  const game=await before();
  assert.equal(hash(game.identity),pin);
  const identity={...game.identity,castoff:sha(read(new URL(import.meta.url)))};
  return {...game,identity,mount:q=>mount(q,game.mount(q))};
}
