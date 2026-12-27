// R754. Continue the same Workshop visit. No actor input, waypoints
// given to the game, clock edits or checkpoint spawn. The held visit
// never lets go of the stack: its free button is the trigger.
import assert from 'node:assert/strict';
import * as T from 'three';
import {crossing,tape} from './tins-input.mjs';
import {map,hz,per,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p),half=Math.PI/2;
const rot=(pitch,yaw)=>new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,0,'YXZ'));
const smooth=t=>T.MathUtils.smoothstep(t,0,1);
const offset=V(...tape.offset);
const booth=map.hides.find(h=>h.code==='H5'),job=map.jobs.find(j=>j.code==='J8');
eq([booth.kind,booth.x,booth.y,booth.ex,booth.ey,job.what,job.x,job.y],
  ['soft',31.3,8.9,31.3,7.4,'A window bangs in the wind',58,39.2]);
eq([hz,per,XR.way.inside.push],[60,15,.15]);

// Cardinal legs line up at both paces. Pass through D3, D12 and D17
// in that order, to the west of the colossal head and east of the ropes.
export const path=[
  ['door',35.9,7.4],['lane',35.9,11.6],['east',51.5,11.6],
  ['jackals',51.5,18.6],['west',49.5,18.6],['relief',49.5,23.6],
  ['aisle',51.5,23.6],['gallery',51.5,32],['ropes',55.1,32],
  ['panels',55.1,38.6],['near',58.1,38.6],['sill',58.1,job.y]
];
function locate(p,grip,q){
  p.rot=q.toArray();
  p.pos=grip.clone().sub(offset.clone().applyQuaternion(q)).toArray();
}

export function leave({hand='left',hold=false,pace='run',test='fresh',wait=0,look=true,watch=true}={}){
  assert(['left','right'].includes(hand)&&['run','walk','sneak','burst','break','cross'].includes(pace));
  assert(['fresh','early','open','forward','short','retry'].includes(test));
  assert(Number.isInteger(wait)&&wait>=0);
  const base=crossing({hand,hold,tuck:.135}),t=base.marks;
  eq([t.slide,t.end],[4207,4508]);
  let k=0;
  // Draw every step at the booth. Split long packets without moving
  // the edge that closes the grip, or the one that opens it again.
  const rows=[];
  for(const [j,r] of base.rows.entries()){
    if(j<2){rows.push(r);continue;}
    if(k===t.slide+1)break;
    if(k+r.n<=t.face)rows.push(r);
    else for(let i=0;i<r.n;i++)rows.push({...r,n:1});
    k+=r.n;
  }
  eq(k,t.slide+1);
  const rest=rows.at(-1),side=hand==='left'?1:-1,I=XR.way.inside;
  const marks={enter:t.slide-1},prefix=hash(rows);
  const hit=name=>marks[name]=k;
  function still(n){
    assert(Number.isSafeInteger(n)&&n>=0);
    for(let i=0;i<n;i++)rows.push({...rows.at(-1),n:1});
    k+=n;
  }
  still(4291-k);hit('hidden');
  // H5 looks north. With the recorded head yaw +90 degrees, the
  // game's face() leaves a -90 degree rig. Convert world offsets
  // back into local grips, including the standing eye adjustment.
  const height=rest.head[1],lift=height-rules.hand.eye;
  const start=V(...rest.left.pos).add(offset.clone().applyQuaternion(new T.Quaternion(...rest.left.rot)));
  const handAt=(x,y,z)=>V(z,y+lift,-x);
  const edge=handAt(-side*I.aside,rules.hand.eye-I.under,-I.far);
  const idle=handAt(-side*.19,1.12,-.23);
  let at=start,yaw=half,pitch=-.65,closed=false,wrist=half;
  function next(dx=0,dz=0,click=false){
    const row=structuredClone(rest);
    row.n=1;row.head=[0,height,0,...rot(pitch,yaw).toArray()];
    locate(row.left,at,rot(0,wrist));
    const lamp=V(.275*side,height-.35,-.33).applyQuaternion(rot(0,wrist));
    locate(row.right,lamp,rot(-.65+.31*smooth((k+1-marks.hidden)/21),wrist+.18*side));
    row.left.buttons[0]=+(hold&&closed);
    row.left.buttons[1]=+(hold||closed);
    row.left.buttons[3]=+click;
    const a=yaw-half,cos=Math.cos(a),sin=Math.sin(a);
    row.left.axes[2]=dx*cos-dz*sin;row.left.axes[3]=dx*sin+dz*cos;
    rows.push(row);k++;
  }
  function blend(n,to,y=yaw,p=pitch,handYaw=wrist){
    const from=at,a=yaw,b=pitch,w=wrist;
    for(let j=1;j<=n;j++){
      const u=smooth(j/n);
      at=V().lerpVectors(from,to,u);yaw=a+(y-a)*u;pitch=b+(p-b)*u;wrist=w+(handYaw-w)*u;next();
    }
  }
  // Look right towards the Workshop doors. Use the very same glance
  // without the throw. No aim computed from the Listener's coordinates.
  blend(21,idle,look?.04:half,-.23);hit('glance');
  still(10+wait);hit('wait');
  closed=test==='early'||test==='retry';
  blend(28,edge,half+.32*side,-.56);hit('reach');
  if(test==='retry'){
    closed=false;next();hit('reset');
  }
  closed=test!=='open';next();hit('press');
  const front=test==='forward',dir=front?V(-1,0,0):V(0,0,side);
  const slide=mm=>edge.clone().addScaledVector(dir,mm/1000);
  blend(10,slide(149));hit('short');
  at=slide(test==='short'?149:151);next();hit('push');
  closed=false;next();hit('letGo');
  const success=test==='fresh'||test==='retry';
  if(!success){
    blend(19,idle,half,-.25);still(hz);hit('end');
    return {rows,marks,prefix};
  }
  const exit=Math.ceil(marks.push/per)*per+1;
  const free=exit+(Math.ceil(rules.player.hideExit*hz/per)-1)*per;
  const low=y=>V(-.2*side,1.26,-.33).applyQuaternion(rot(0,y));
  const startYaw=watch?-.48:0;
  blend(free-k,low(startYaw),startYaw,-.27,startYaw);hit('free');
  const legs=[];
  let x=booth.ex,z=booth.ey;
  function leg(key,u,v,speed){
    const dx=Math.sign(u-x),dz=Math.sign(v-z),len=Math.hypot(u-x,v-z);
    eq(Math.abs(dx)+Math.abs(dz),1);
    const tilt=speed==='sneak'?.42:.9,n=Math.round(len*hz/rules.player[speed]);
    assert(Math.abs(n*rules.player[speed]/hz-len)<1e-8);
    const click=speed==='run'&&(legs.at(-1)?.speed!=='run'||legs.at(-1).end!==k);
    legs.push({key,start:k+1,end:k+n,x,z,u,v,speed,click});
    // The player can keep moving east with the left stick while
    // turning toward the door. The turn is keyed to metres travelled,
    // not a detectability test or the position of any creature.
    const turn=yaw,head=pitch;
    for(let i=0;i<n;i++){
      if(watch&&(key==='door'||key==='lane')){
        const a=key==='door',s=smooth((i+1)/n*(a?1.25:1));
        yaw=turn+((a?(speed==='run'?-1.38:-1.13):-.48)-turn)*s;
        pitch=head+((a?-.52:-.18)-head)*s;
        wrist=yaw;at=low(wrist);
        assert(Math.min(Math.abs(Math.cos(yaw)),Math.abs(Math.sin(yaw)))*tilt>XR.stick.dead);
      }
      next(dx*tilt,dz*tilt,i===0&&click);
    }
    x=u;z=v;hit(key);
  }
  for(const [key,u,v] of path){
    if(key==='jackals')blend(42,low(-half),-half,-.19,-half);
    const j=legs.length;
    const speed=pace==='burst'?(j===0?'sneak':j<3?'run':'sneak'):
      pace==='break'?(j===0?'sneak':'run'):
      pace==='cross'?(j<2?'sneak':'walk'):pace;
    leg(key,u,v,speed);
  }
  // Stop the sprint and line up the final 100 mm in six quiet steps.
  next();leg('window',job.x,job.y,'sneak');next();still(hz-1);hit('end');
  return {rows,marks,prefix,legs};
}
