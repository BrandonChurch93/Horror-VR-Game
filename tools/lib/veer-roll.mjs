// R785. A removable alternative for N30, not a body or hearing rule.
// The five feet never change bearing. Steer just the forks and tyres
// about each kingpin, then run the wheels backwards for the east track.
import * as T from 'three';
import assert from 'node:assert/strict';
import {hash} from './listener-walk.mjs';
import {duration,when,radius} from './swivel-object.mjs';
import * as original from './caster-roll.mjs';
import {fit} from './caster-space.mjs';

const {travel,west,north,pitch,chord,heading}=original;
// At a sprint the first diagonal load can arrive on the sixth step.
// Finish steering before then, with separate roll and pivot intervals.
const eq=assert.deepStrictEqual,yaw=Math.PI-2*heading,stops=5,limit=.038;
const close=(x,y)=>assert(Math.abs(x-y)<1e-7,x+' vs '+y);
const cache=new WeakMap();

// The original mesh batches all five yokes with the star. Keep its
// indices, draw count, UV-free vertex colours and fixed portions.
// Always turn from the immutable source, not from last frame's floats.
function axle(model){
  const {feet,wheels}=model,g=feet.geometry;
  const {position:p,normal:n}=g.attributes,base=p.clone(),norm=n.clone();
  const sets=wheels.map(()=>[]),parts=feet.userData.parts;
  let index=-1;
  for(const part of parts){
    if(part.piece==='pin')index++;
    if(!['fork','axle'].includes(part.piece))continue;
    const {x,z}=wheels[index].position;
    for(let i=part.start;i<part.end;i++){
      assert(Math.hypot(p.getX(i)-x,p.getZ(i)-z)<limit-1e-6);
      sets[index].push(i);
    }
  }
  eq(index,4);assert(sets.every(a=>a.length===sets[0].length&&a.length));
  let current=0;
  return steer=>{
    if(steer===current)return;
    current=steer;
    const c=Math.cos(steer),s=Math.sin(steer);
    for(const [j,list] of sets.entries()){
      const o=wheels[j].position;
      for(const i of list){
        const x=base.getX(i)-o.x,z=base.getZ(i)-o.z,u=norm.getX(i),v=norm.getZ(i);
        p.setXYZ(i,o.x+c*x+s*z,base.getY(i),o.z+c*z-s*x);
        n.setXYZ(i,c*u+s*v,norm.getY(i),c*v-s*u);
      }
    }
    p.needsUpdate=n.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
  };
}

function stand(model,home,distance,turn,dir,steer){
  assert(dir===1||dir===-1);
  if(distance)eq(steer,dir===1?0:yaw);
  const v=original.setPose(model,home,distance,turn);
  if(!cache.has(model))cache.set(model,axle(model));
  cache.get(model)(steer);
  model.root.position.x=home.x-dir*west*distance;
  for(const wheel of model.wheels)wheel.rotation.set(-dir*v.roll,steer,0,'YXZ');
  model.root.updateWorldMatrix(true,true);
  return {...v,dir,steer,roll:dir*v.roll,support:dir*v.support};
}

function track(home){
  let last,pressed=0,drift,notch=0,target=0,dir=1;
  return function advance(b,q){
    const k=b.steps,x=b.x-home.x,z=b.z-home.z,age=when(q);
    if(last)eq(k,last.k+1);
    const free=age===null||age>=duration;
    // No pose choice based on a future step, the active hand or a
    // particular tape. Steer only while unloaded and at the origin.
    if(!pressed&&free){
      if(z>=.58||Math.abs(x)>=.48){
        target=x< -1e-6&&x> -1.19&&z>0&&z<=.86?stops:0;
      }
      notch+=Math.sign(target-notch);
      if(notch===0||notch===stops)dir=notch===0?1:-1;
    }
    const steer=yaw*T.MathUtils.smootherstep(notch,0,stops),side=x*dir;
    const clear=z>=.58||side>=.48||side<=-1.19||z<=-.71;
    if(clear){
      if(pressed>0){
        drift??={from:pressed,start:k-1};
        pressed=drift.from*(1-T.MathUtils.smootherstep(k-drift.start,0,duration));
      }
    }else if(pressed>0||side*west+z*north>0){
      drift=null;
      // Reserve the same rear tangent for a lateral brush. A guard
      // walking into the desk can instead push on either diagonal.
      const inward=last&&z<last.z&&Math.abs(x)<.422;
      const tangent=inward?Infinity:(.449-z)/north;
      const face=(.575-.65*side-z)/(north+.65*west);
      const push=Math.min(travel,(.422-side)/west,face,tangent);
      const straight=(notch===0||notch===stops)&&last?.steer===steer;
      if(push>1e-7&&straight)pressed=Math.max(pressed,push);
    }
    if(last&&last.steer!==steer)eq([last.pressed,pressed],[0,0]);
    last={k,x,z,pressed,dir,steer};
    return last;
  };
}

// Keep the original kick and the original try/finally restoration
// around each transient draw. Only the track and the rolling pose vary.
function inspect(q,model,body,see){
  return original.inspect(q,model,body,t=>{
    const v=stand(model,t.stock.home,t.distance,t.turn,body.dir,body.steer);
    return see({...t,...v});
  });
}

function test(model,home){
  const tire=model.wheels[0].geometry.attributes.position,foot=model.feet.geometry;
  const start=[foot.attributes.position,foot.attributes.normal].map(p=>p.array.slice());
  const v=new T.Vector3(),poses=[],turns=[];
  let contacts=0,worst=0;
  for(let j=0;j<tire.count;j++){
    assert(Math.hypot(tire.getX(j),tire.getY(j),tire.getZ(j))<limit);
  }
  for(const dir of [1,-1]){
    const steer=dir>0?0:yaw;
    // Check every polygon support transition, the centres and the
    // intermediate quarter-chords, now on both diagonals.
    for(let i=0;i<=Math.round(4*travel/chord);i++){
      const d=i*chord/4,t=original.square*T.MathUtils.smootherstep(d,.04,.36);
      const {support,roll,lift}=stand(model,home,d,t,dir,steer);
      const a=support*pitch;
      for(const w of model.wheels){
        let found=false,y=Infinity;
        for(let j=0;j<tire.count;j++){
          v.fromBufferAttribute(tire,j).applyMatrix4(w.matrixWorld);
          y=Math.min(y,v.y);
          if(Math.abs(tire.getY(j)+radius*Math.cos(a))>1e-8||Math.abs(tire.getZ(j)+radius*Math.sin(a))>1e-8)continue;
          const {x,z}=w.position,u=tire.getX(j),offset=-support*chord;
          // The anchor point on the floor comes from the fixed hub
          // and turned axle. Test both edges of the contact patch.
          const X=home.x+north*x+west*z+dir*north*u+west*offset;
          const Z=home.z-west*x+north*z-west*u+dir*north*offset;
          worst=Math.max(worst,Math.hypot(v.x-X,v.y,v.z-Z));found=true;
        }
        assert(found&&worst<1e-8);close(y,0);contacts++;
      }
      poses.push([dir,d,t,support,roll,lift]);
    }
  }
  // Steering in place can scrub the tread. Bound it separately; do
  // not claim non-slip rolling while the loaded direction changes.
  for(let i=0;i<=stops*2;i++){
    const a=yaw*T.MathUtils.smootherstep(stops-Math.abs(i-stops),0,stops);
    stand(model,home,0,0,1,a);
    for(const w of model.wheels){
      let y=Infinity;
      for(let j=0;j<tire.count;j++)y=Math.min(y,v.fromBufferAttribute(tire,j).applyMatrix4(w.matrixWorld).y);
      close(y,0);
      const hub=w.getWorldPosition(v),{x,z}=w.position;
      close(hub.x,home.x+north*x+west*z);close(hub.z,home.z-west*x+north*z);
    }
    turns.push([a,hash(foot.attributes.position.array),hash(foot.attributes.normal.array)]);
  }
  eq(start,[foot.attributes.position.array,foot.attributes.normal.array]);eq(turns,turns.slice().reverse());
  eq(contacts,poses.length*5);
  return {poses:poses.length,contacts,worst,path:hash(poses),steering:turns.length,yokes:hash(turns)};
}
export const driver={test,radius:limit,inspect,track,travel,sample:original.sample};
export const survey=(pool,model)=>fit(pool,model,driver);
