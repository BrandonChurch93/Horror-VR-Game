// R753. Hand and stick samples only. The existing N7 approaches are
// unmodified. In the new pair the pads agree until one grip opens.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {readPair} from './floor-replay.mjs';
import {hz,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
export const tape=JSON.parse(readFileSync('tools/lib/floor-inputs.json'));
export const pair=readPair(tape,'N7');
const q=(pitch,yaw)=>new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,0,'YXZ'));
const V=(...p)=>new T.Vector3(...p);
function pose(p,grip,rotation){
  p.rot=rotation.toArray();
  p.pos=grip.clone().sub(V(...tape.offset).applyQuaternion(rotation)).toArray();
}
export function crossing({hand='left',hold=false,release=3580,wait=50,pace='sneak',pull=.215,aim='pass',low=true,stride=0,tuck=0}={}){
  const rows=structuredClone(pair.tins.slice(0,111)),base=rows.at(-1);
  let step=rows.slice(2).reduce((n,r)=>n+r.n,0);
  const marks={take:step},s=hand==='left'?1:-1;
  eq([hz,step,base.left.buttons[1]],[60,1030,1]);assert(['run','walk','sneak'].includes(pace));
  const half=Math.PI/2;
  // The rig faces west. A positive local X travels north. Turn the
  // same swing in the horizontal plane without changing its speed.
  const angle={north:0,aisle:90,pass:122}[aim]*Math.PI/180;
  // Straight through D3, draw the hand in to the shoulder rather
  // than throwing from the edge of the table into the south wall.
  const side=aim==='pass'?-.05:-.44;
  const turn=p=>p.applyAxisAngle(V(0,1,0),angle);
  assert(Number.isFinite(angle));
  let grip=V(...base.left.pos).add(V(...tape.offset)),yaw=0,pitch=0,closed=true,trigger=false;
  const hit=name=>marks[name]=step;
  function add(n,tilt=0,click=false){
    assert(Number.isInteger(n)&&n>0);
    const row=structuredClone(base);row.n=n;
    row.head=[0,base.head[1],0,...q(pitch,yaw).toArray()];
    pose(row.left,grip,q(0,yaw));
    const lamp=V(.275*s,-.35,-.33).applyQuaternion(q(0,yaw));lamp.y+=row.head[1];
    pose(row.right,lamp,q(pitch,yaw+.18*s));
    row.left.buttons[1]=+closed;row.left.buttons[0]=+trigger;
    row.left.axes[3]=-tilt;row.left.buttons[3]=+click;
    rows.push(row);step+=n;
  }
  function still(n){
    assert(n>=0);
    while(n){const len=Math.min(n,30);add(len);n-=len;}
  }
  function move(n,to,y=yaw,p=pitch){
    const from=grip.clone(),a=yaw,b=pitch;
    for(let j=1;j<=n;j++){
      const u=T.MathUtils.smoothstep(j/n,0,1);
      grip.lerpVectors(from,to,u);yaw=a+(y-a)*u;pitch=b+(p-b)*u;add(1);
    }
  }
  move(36,V(-.16*s,1.19,-.43),0,-.56);hit('lift');
  still(release-step-48);
  move(42,turn(V(-.26,1.02,side)),angle-half,-.29);hit('ready');
  for(let j=1;j<=6;j++){
    turn(grip.set(-.26+j*.12,1.02+j*.025,side));
    if(j===6)closed=hold;
    add(1);
  }
  hit('release');eq(step,release);
  move(10,turn(V(.53,1.2,side+.06)),angle-half,-.29);
  move(20,turn(V(.39,1.11,-.24*s)),angle-half,-.32);
  for(let j=0;j<20;j++)add(1);
  hit('look');still(wait-50);
  move(32,V(-.19*s,1.11,-.39),0,-.24);hit('face');
  // 8.1 m west, stop by the hanging strips. Keep clear of the N6
  // trolley. Move one frame at a time so catches cannot be skipped.
  // One brief walk in an otherwise quiet approach. On the control
  // run the same increase in tilt, at the same time, betrays the guard.
  // Walk twice as fast for those samples; do not overshoot the turn.
  if(stride){
    eq([pace,rules.player.walk/rules.player.sneak],['sneak',2]);
    assert(Number.isInteger(stride)&&stride>step&&stride+30<step+6.6*hz/rules.player.sneak);
  }
  const trim=stride?hz/4:0;
  const distance=8.1,n=Math.round(hz*distance/rules.player[pace])-trim;
  const corner=Math.round(6.6*hz/rules.player[pace])-trim;
  // Separate control: draw the wrist in while still approaching the
  // corner. No skipped frames or changes in speed, head or trigger.
  assert(tuck>=0&&tuck<.35);
  for(let j=0;j<n;j++){
    if(tuck)grip.x=s*(-.19+.17*T.MathUtils.smoothstep(j,corner-56,corner-24));
    if(j===corner){
      hit('corner');
      for(let k=0;k<12;k++){add(1);rows.at(-1).left.axes[2]=.42;}
      add(1);
    }
    const walk=stride&&step+1>=stride&&step+1<stride+trim;
    add(1,pace==='sneak'&&!walk ? .42 : .9,(j===0||j===corner)&&pace==='run');
  }
  hit('stop');
  const w=XR.way,rest=V(-.35+tuck,w.high,-s*w.aside);
  move(32,rest,half,-.65);hit('reach');
  // The real control when the other grip is occupied is the trigger.
  // Press the trigger in both visits, closing the free grip only here.
  closed=true;trigger=true;add(2);hit('grip');
  move(12,rest.clone().add(V(0,0,s*pull)));hit('slide');
  trigger=false;closed=hold;add(1);
  still(300);hit('end');
  return {rows:low?stoop(rows):rows,marks};
}

// A second approach. Keep the recorded miss with the first squeeze.
// Bend from the headset, not a rig offset. Move the controller to the
// top of N7 at the end of the open reach and close it there. In this
// stance the floor point is 700 mm directly west of the guard. Rejoin
// the original motion before the turn; don't shift the patrol by a tick.
function stoop(rows){
  const out=rows.slice(0,105),base=out.at(-1),offset=V(...tape.offset);
  let step=out.slice(2).reduce((n,r)=>n+r.n,0);
  eq([step,base.left.buttons[1]],[970,0]);
  const start=V(...base.left.pos).add(offset),low=V(0,.3377,-.7);
  const top=rows[110+36],end=V(...top.left.pos).add(offset);
  const ramp=(a,b)=>T.MathUtils.smoothstep((step-a)/(b-a),0,1);
  for(const r of rows.slice(105,147))for(let k=0;k<r.n;k++){
    step++;
    const row=structuredClone(r),down=ramp(970,1018),up=ramp(1030,1066);
    row.n=1;
    const v=step<=1030?V().lerpVectors(start,low,ramp(1000,1018)):V().lerpVectors(low,end,up);
    const height=base.head[1]-.71*(down-up);
    row.head=[0,height,0,...q(-.88*down+.32*up,0).toArray()];
    pose(row.left,v,q(0,0));
    // Lower the other arm with the head, keeping the lamp out of the way.
    row.right.pos[1]-=.71*(down-up);
    out.push(row);
  }
  eq(step,1066);
  return out.concat(rows.slice(147));
}
