// R747. A reversible visual constraint, on the R746 mesh and on the
// skinned child of the controller ONLY. No writes to the two grip spaces,
// hand readings, offered slot, held thing, body, throw or night.
import * as T from 'three';
import {mount as carrier,centre,support} from './caddy-object.mjs';
import {handReach} from '../../src/xr/numbers.js';
import {rules} from './listener-walk.mjs';

const V=(...a)=>new T.Vector3(...a),Q=()=>new T.Quaternion();
const smooth=T.MathUtils.smoothstep,mix=T.MathUtils.lerp;
const Y=V(0,1,0),rubber=V(0,centre,0);
const handle=m=>rubber.clone().applyQuaternion(m.quaternion).add(m.position);
const at=m=>({foot:m.position.clone(),turn:m.quaternion.clone(),grip:handle(m)});
const put=(m,p)=>{m.position.copy(p.foot);m.quaternion.copy(p.turn);};
const gap=(a,b)=>Math.max(a.min.x-b.max.x,b.min.x-a.max.x,a.min.z-b.max.z,b.min.z-a.max.z);
const planar=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z);
// Cruise in the middle, not a peak in speed at the middle of the reach.
function glide(d,near,far){
  const x=T.MathUtils.clamp((far-d)/(far-near),0,1),r=.135;
  if(x<r)return x*x/(2*r*(1-r));
  if(x>1-r)return 1-(1-x)*(1-x)/(2*r*(1-r));
  return (x-r/2)/(1-r);
}

// Keep the mirror in the palm's parent. A world translation added
// straight to the child would shift in the opposite direction with the
// other hand, or toward a wall when turning the body.
function fingers(g){
  const child=g.group,local=new T.Matrix4(),world=new T.Matrix4();
  const point=V(),turn=Q(),scale=V();
  let saved;
  function rest(){
    if(!saved)return;
    child.position.copy(saved.p);child.quaternion.copy(saved.q);
    g.curl(saved.index,saved.rest,saved.thumb);saved=null;
  }
  function fit(centre,rotation,weight,held,lip=0,path,missed=false){
    const parent=child.parent;
    if(weight<=0||!parent?.visible)return;
    if(saved)throw new Error('Unrestored hand');
    saved={p:child.position.clone(),q:child.quaternion.clone(),...g.state};
    const side=parent.scale.x;
    // Sleeve and flared end ring use the clearances from R746. Curl
    // into the sleeve at the actual squeeze, not at the approach.
    point.set(side*(-.029-.003*lip),0,.022+.008*lip).applyQuaternion(rotation).add(centre);
    // 'path' has already been eased in metres. Ease the roll, fingers
    // and the small local sleeve offset, not the whole path a second time.
    if(path)point.sub(centre).multiplyScalar(weight).add(path);
    world.compose(point,rotation,scale.set(side,1,1));
    local.copy(parent.matrixWorld).invert().multiply(world).decompose(point,turn,scale);
    child.position.lerp(point,path?1:weight);child.quaternion.slerp(turn,weight);
    if(!missed){
      const curl=held ? .64 : 0;
      g.curl(mix(saved.index,curl,weight),mix(saved.rest,curl,weight),mix(saved.thumb,1,weight));
    }
  }
  function above(y){
    const parent=child.parent;
    if(!parent?.visible||saved)return;
    saved={p:child.position.clone(),q:child.quaternion.clone(),...g.state};
    point.copy(saved.p).applyMatrix4(parent.matrixWorld);
    point.y=Math.max(y,point.y);
    child.position.copy(point.applyMatrix4(local.copy(parent.matrixWorld).invert()));
  }
  return {rest,fit,above};
}

export function mount(setup){
  const {b,i,o,hands,up,down,pool,body}=setup;
  const base=carrier(setup),{mesh}=base,g=pool.hands.left,palm=fingers(g);
  const state={mode:'free',offset:0,weight:0,raw:null,deck:null};
  let closed=false,previous=false,home,carrying,placed,last,lowGrip=false,released=false;
  const reach=handReach(o.take,rules.hand.use);
  let missedAt=-Infinity;
  const bounds=new T.Box3(),box=new T.Box3(),raw=V(),rot=Q(),scratch=V(),scale=V();
  function rest(){palm.rest();base.rest();}
  function frame(){
    const cart=down.visible?down.children.find(m=>m.isMesh):up;
    cart.updateWorldMatrix(true,false);
    bounds.setFromObject(cart,true);
    state.deck=bounds.max.y;
    g.group.parent.matrixWorld.decompose(scratch,rot,scale);
  }
  function wrist(q){
    // Preserve the controller's yaw for a standing grip. A fallen
    // handle needs a roll even if the controller remained vertical.
    const axis=Y.clone().applyQuaternion(q),facing=Y.clone().applyQuaternion(rot);
    return axis.dot(facing)>1-1e-8?rot:q;
  }
  function hint(target,q,w,held,lip=0){
    state.offset=target.distanceTo(raw)*w;state.weight=w;
    palm.fit(target,wrist(q),w,held,lip);
  }
  function low(p){
    const depth=p.grip.y-raw.y;
    return smooth(depth,.002,.055);
  }
  function open(){
    const h=home,deficit=low(h);
    if(!deficit||b.holding>=0||body.takeable()!==i&&!placed)return;
    const d=planar(raw,h.origin);
    const cart=h.top>0;
    // An out-of-reach palm can touch the cart before its controller
    // enters the offer circle. Stop the glove at the shelf, not at the
    // handle, until this item is the one the game actually offers.
    const edge=Math.max(raw.x-bounds.max.x,bounds.min.x-raw.x,raw.z-bounds.max.z,bounds.min.z-raw.z);
    const protect=cart?1-smooth(edge,.104,.18):0;
    const offered=hands.state.offer===i||!!placed;
    const axis=Y.clone().applyQuaternion(h.turn);
    const fallen=Math.abs(axis.y)<.5;
    if(!cart){
      if(!offered)return;
      const ease=1-smooth(d,.15,reach);
      if(ease>0){state.mode='reach';hint(h.grip,h.turn,deficit*ease,false);}
      return;
    }
    // Ignore a high entry that's still climbing over the spouts. On
    // the floor the first contact can be just below the sleeve.
    const lowEntry=fallen?deficit:smooth(h.grip.y-raw.y,.08,.16);
    const guide=offered?glide(d,.224,reach)*lowEntry:0;
    // Clear the near edge before steering toward the grip. The palm may
    // lift over the cart here, but cannot reach in until there is an offer.
    const deck=Math.max(raw.y,mix(raw.y,h.top+.065,protect));
    const clearance=fallen?.188:.106;
    const high=h.grip.y+clearance;
    const lowPath=fallen?smooth(h.grip.y-raw.y,-.015,.032):smooth(h.grip.y-raw.y,.195,.266);
    const y=mix(deck,high,glide(d,fallen?.285:.27,fallen?.41:.49)*lowPath);
    if(guide<=0){
      if(y>raw.y){
        state.mode='ledge';state.offset=y-raw.y;palm.above(y);
      }
      return;
    }
    // Travel round the end ring before threading the palm onto the
    // rubber, along the actual shaft even when the cart has rolled.
    // A missed squeeze stays closed OUTSIDE that ring. Opening the hand
    // releases this stop. It does not send a second grip to the game.
    const missed=g.state.rest>.9;
    if(missed)missedAt=b.steps;
    const stop=1-smooth(b.steps-missedAt,1,6);
    const along=.106*Math.max(stop,smooth(d,.151,fallen?.181:.21));
    const sweep=glide(d,fallen?.202:.21,reach);
    const end=h.grip.clone().addScaledVector(axis,along);
    const approach=raw.clone().lerp(end,sweep*lowEntry);
    const down=fallen?glide(d,.181,.24):1-smooth(d,.21,.27);
    approach.y=mix(y,end.y,down*lowEntry);
    state.mode=missed?'miss':'reach';state.weight=guide;state.offset=approach.distanceTo(raw);
    palm.fit(h.grip,wrist(h.turn),guide,false,smooth(along,.003,.014),approach,missed);
  }
  function carry(){
    if(!previous){
      placed=null;carrying=null;released=false;
      lowGrip=!!home&&low(home)>0;
      if(lowGrip){
        carrying={p:home,start:raw.clone(),bias:home.grip.clone().sub(raw),travel:0};
      }
    }
    if(!carrying)return;
    const c=carrying;
    // A still hand must never slide just because another frame passed.
    // Spend the initial wrist-to-sleeve error as the hand moves, and do
    // not wind the correction back up when reversing the motion.
    c.travel=Math.max(c.travel,raw.distanceTo(c.start));
    const t=smooth(c.travel,0,Math.min(.48,c.bias.length()+.15));
    const grasp=raw.clone().addScaledVector(c.bias,1-t);
    if(t===0)put(mesh,c.p);
    else{
      mesh.quaternion.slerpQuaternions(c.p.turn,baseQ,t);
      mesh.position.copy(grasp).sub(scratch.copy(rubber).applyQuaternion(mesh.quaternion));
      mesh.updateMatrix();
      box.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrix);
      const edge=gap(box,bounds);
      const level=c.p.top*(1-smooth(edge,0,.17));
      // Use the true foot for the wrist roll; the bottom outside corner
      // of the bounding box is not necessarily part of the model.
      const bottom=support(mesh,mesh.quaternion);
      mesh.position.y=Math.max(mesh.position.y,level+bottom);
      // Removing the translation does not mean the wrist roll is done.
      if(t===1&&mesh.position.y<=baseY+1e-7&&wrist(mesh.quaternion)===rot){
        mesh.position.copy(baseP);mesh.quaternion.copy(baseQ);carrying=null;return;
      }
    }
    state.mode='lift';hint(handle(mesh),mesh.quaternion,1,true);
  }
  function letGo(){
    // A straight drop needs room for the flared end ring. A throw back
    // toward the wrist can instead hit the cuff on its first sample.
    // Never move the released item, the controller or the throwing arm.
    const delta=handle(mesh).sub(raw),d=delta.length();
    if(d>=.19){released=false;return;}
    const w=1-smooth(d,.105,.19);
    const local=delta.clone().applyQuaternion(rot.clone().invert());
    if(Math.hypot(local.x,local.z)<.001&&local.y<0){
      state.mode='uncurl';hint(raw,rot,w,false,1);
    }else if(local.z>.10){
      const move=V(0,0,Math.min(0,local.z-.18)).applyQuaternion(rot);
      state.mode='cuff';hint(raw.clone().add(move),rot,1,false);
    }
  }
  const baseP=V(),baseQ=Q();let baseY;
  function sync(){
    if(closed)throw new Error('Detached trestle');
    palm.rest();base.sync();
    Object.assign(state,{mode:'free',offset:0,weight:0,raw:hands.state.hand?.slice()??null,deck:null});
    const held=b.holding===i;
    if(!mesh.visible||!state.raw||!g.group.parent?.visible){
      home=carrying=placed=last=null;lowGrip=released=previous=false;missedAt=-Infinity;return;
    }
    raw.fromArray(state.raw);frame();
    baseP.copy(mesh.position);baseQ.copy(mesh.quaternion);baseY=baseP.y;
    if(held)carry();
    else{
      if(previous){
        // A zero-speed release straight through a solid cart is an
        // impossible physical drop. Keep the model on the real support
        // only for that column. The body still falls to y=0 and remains
        // untakeable in flight; log that disagreement in the check.
        placed=carrying&&last&&carrying.p.top>0&&
          planar(raw,last.raw)<1e-6&&planar(raw,baseP)<1e-6&&
          Math.abs(last.foot.y-support(mesh,last.turn)-state.deck)<1e-6?
          {...last,column:baseP.clone()}:null;
        released=lowGrip&&!placed&&o.air;lowGrip=false;carrying=null;
      }
      if(placed&&planar(baseP,placed.column)>1e-6)placed=null;
      if(placed)put(mesh,placed);
      if(!o.air||placed){
        home={...at(mesh),origin:V(o.x,0,o.z),top:!o.moved||placed?state.deck:0};
        open();
        if(placed)state.mode=o.air?'early support':'supported';
      }else{
        home=null;
        if(released)letGo();
      }
    }
    if(![state.offset,...mesh.position,...mesh.quaternion,...g.group.position,...g.group.quaternion]
      .every(Number.isFinite))throw new Error('Invalid fit at '+b.steps);
    previous=held;last=held?{...at(mesh),raw:raw.clone()}:null;
  }
  function remove(){
    if(closed)return;
    palm.rest();base.remove();closed=true;
  }
  return {mesh,state,sync,rest,remove};
}
