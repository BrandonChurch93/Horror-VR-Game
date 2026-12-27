// R770. Keep the original title, coat, sprint and repair inputs intact.
// All decisions below are recorded before starting a night. The tape
// contains pose, stick and button data only. No game or creature state.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hz,per,hash,map,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {tape} from './tins-input.mjs';
import {journey} from './thaw-input.mjs';

const eq=assert.deepStrictEqual,H=map.hides[9],W=XR.way,I=W.inside;
const V=(...p)=>new T.Vector3(...p),offset=V(...tape.offset);
const ease=t=>T.MathUtils.smoothstep(t,0,1);
const yq=(y,p=0)=>new T.Quaternion().setFromEuler(new T.Euler(p,y,0,'YXZ'));
const seals={
  left:'41070c414253572a471ce99213c86f0a72923759a8e1b6bb3c23fa31eb994a7d',
  right:'601de7de063d1fddd6cd0aa57506e3ca000ffa5a05b2728de66d28f2a1f9da40'
};
eq([H.code,H.ex,H.ey,H.x,H.y,H.kind,H.entry,H.look],['H10',48.95,11.65,48.95,12.5,'shut','quiet',[56.95,11.5]]);
eq([hz,per,rules.player.run,rules.player.sneak,XR.turn.mode,XR.turn.smooth,W.pull,I.push],
  [60,15,4,1,'smooth',90,.2,.15]);
export const start=8259;
export function record(hand,{pace='sneak',east=pace,look=false,wait=0,pause=0,brake=0,grip='retry',listen=0,
  alarm=false,exit='push'}={}){
  assert(Object.hasOwn(seals,hand)&&[pace,east].every(s=>['run','walk','sneak'].includes(s)));
  assert([wait,pause,brake,listen].every(n=>Number.isSafeInteger(n)&&n>=0));
  assert(!brake||east==='run'&&brake<=776&&brake%rules.player.run===0);
  assert(['short','retry','open','clean'].includes(grip)&&['push','short','open'].includes(exit));
  const prior=journey(hand,{wait:960,pace:'sneak',look:true,burst:'table'});
  const {rows,marks:before}=prior,prefix={steps:before.end,rows:rows.length,hash:hash(rows)};
  eq(prefix,{steps:start,rows:4699,hash:seals[hand]});eq([before.turned,before.resultRead],[8041,8118]);
  const base=rows.at(-1),height=base.head[1],sign=hand==='left'?1:-1;
  const legs=[],marks={start},rest=V(-sign*.22,1.19,-.31),light=V(sign*.24,height-.28,-.24);
  let k=start,at=rest,pitch=-.18,yaw=0;
  const hit=name=>{assert(!Object.hasOwn(marks,name),name);marks[name]=k;};
  const set=(pad,point,q)=>{
    pad.rot=q.toArray();pad.pos=point.clone().sub(offset.clone().applyQuaternion(q)).toArray();
  };
  function send({n=1,turn=0,dx=0,dz=0,click=false,hold=false,show=false}={}){
    assert(Number.isInteger(n)&&n>0&&n<=per);
    assert(!turn||Math.abs(turn)>=XR.stick.dead&&Math.abs(turn)<=1&&n===1);
    const row=structuredClone(base);
    row.n=n;row.head=[0,height,0,...yq(yaw,pitch).toArray()];
    set(row.left,at,yq(0));set(row.right,light,yq(.16*sign,pitch));
    row.left.axes.splice(2,2,dx,dz);row.right.axes[2]=turn;
    row.left.buttons[1]=+hold;row.left.buttons[3]=+click;row.left.buttons[4]=+show;
    rows.push(row);k+=n;
  }
  function still(n,chunk=per){
    assert(Number.isSafeInteger(n)&&n>=0);
    while(n){const d=Math.min(n,chunk);send({n:d});n-=d;}
  }
  function reach(n,to,p){
    const a=at,b=pitch;
    for(let i=1;i<=n;i++){
      const t=ease(i/n);at=a.clone().lerp(to,t);pitch=b+(p-b)*t;send();
    }
  }
  // Axis-aligned walks. Express distances in sixtieths of a metre so
  // all three speeds can take exactly the same line, including bends.
  let x=2412,z=60,heading=0;
  function turn(dir){
    for(let i=1;i<=64;i++)send({turn:dir*Math.min(1,i/5,(65-i)/5)});
    heading=(heading+dir+4)%4;
  }
  function leg(name,u,v,speed=pace){
    const dx=Math.sign(u-x),dz=Math.sign(v-z),n=Math.hypot(u-x,v-z)/rules.player[speed];
    assert(Math.abs(dx)+Math.abs(dz)===1&&Number.isSafeInteger(n));
    const prev=legs.at(-1);
    if(prev?.end===k&&prev.speed!==speed)send(); // release sprint
    const [c,s]=[[1,0],[0,-1],[-1,0],[0,1]][heading],tilt=speed==='sneak'?.42:.9;
    const run=speed==='run'&&prev?.end!==k;
    legs.push({name,start:k+1,end:k+n,x:x/hz,z:z/hz,u:u/hz,v:v/hz,speed});
    for(let i=0;i<n;i++)send({dx:(c*dx-s*dz)*tilt,dz:(s*dx+c*dz)*tilt,click:run&&!i});
    x=u;z=v;hit(name);
  }
  still(wait);hit('leave');turn(1);turn(1);hit('south');
  leg('beside',2376,z);leg('kiln',x,412);leg('table',2160,z);leg('lane',x,700);
  // Turn on the stick to face along the escape or back down the lane.
  // The left stick compensates. Both tapes turn back to the handle.
  const direction=look?1:-1;
  turn(direction);hit('view');still(pause);hit('go');
  if(brake<776)leg('east',2936-brake,z,east);
  if(brake)leg('brake',2936,z,'sneak');
  turn(-direction);hit('stop');eq([x,z,heading],[2936,700,2]);
  still(listen);hit('ready');
  // South-facing. Hinge width is fixed; mirror the circular grip
  // path across the centre of the door, not across the controller.
  const edge=d=>V(x/hz-H.ex+sign*(W.aside-Math.sqrt((2*W.aside)**2-d*d)),W.high,z/hz-H.ey-W.in+d);
  function pull(name,down,full){
    send({hold:down});hit(name+'Grip');
    for(let j=1;j<=12;j++){at=edge(.199*ease(j/12));send({hold:down});}
    hit(name+'Under');
    at=edge(full?.201:.199);send({hold:down});hit(name+'Pull');
    send();hit(name+'Open');
  }
  reach(24,edge(0),-.68);hit('edge');
  pull('first',true,grip==='clean');
  if(grip!=='clean'){
    reach(24,edge(0),-.68);hit('again');
    pull('second',grip!=='open',grip!=='short');
  }
  reach(30,rest,-.18);hit('rest');
  still(90,1);hit('settled');
  // Keep both arms low while the guard looks each way, then straight
  // out the vent. Do not aim at the moving patrol or change the shell.
  for(let i=1;i<=120;i++){
    yaw=.54*Math.sin(i*Math.PI/60);send();
    if(i%30===0)hit(['left','centre','right','forward'][i/30-1]);
  }
  yaw=0;still(14*hz,per);hit('clear');
  if(alarm){
    // A pose once per rules tick missed the nearest pass in both
    // the successful pull and the outside control. Split only rests;
    // the next X press, footsteps and every 60 Hz step stay put.
    still(11945-k);still(150,1);
    // Wait through the actual rule tick, never advance the clock.
    still(284*hz+1-k);hit('listen');
    reach(15,V(-sign*.045,height-XR.tablet.up-.03,-.41),-.13);
    send({show:true});hit('up');still(2*hz,1);hit('read');
    send({show:true});hit('down');reach(24,rest,-.18);hit('lower');
    const back=d=>V(-sign*I.aside,height-I.under,-I.far-d);
    reach(20,back(0),-.56);hit('inside');
    for(const name of ['probe','push']){
      const down=name==='probe'||exit!=='open',full=name==='push'&&exit!=='short';
      send({hold:down});hit(name+'Grip');
      for(let i=1;i<=12;i++){at=back(.149*ease(i/12));send({hold:down});}
      hit(name+'Under');at=back(full?.151:.149);send({hold:down});hit(name+'Out');
      send();hit(name+'Open');
      reach(24,back(0),-.56);
    }
    reach(25,rest,-.18);still(hz,1);hit('outside');
  }
  hit('end');eq(hash(rows.slice(0,prefix.rows)),seals[hand]);
  return {hand,pace,east,look,wait,pause,brake,listen,grip,alarm,exit,prefix,marks,before,legs,rows,commands:hash(rows)};
}
