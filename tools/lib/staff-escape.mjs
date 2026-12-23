// R620. Controller samples from the office to H6, via the actual N10.
// No stage commands. The player steers back to north at the table and
// stays there until the game's own normal turn on entering the locker.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {plan} from './staff-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {times} from './cover-plan.mjs';
import {hz,per,rules,hash} from './listener-walk.mjs';
import {mix} from './throw-line.mjs';

const eq=assert.deepStrictEqual,rad=Math.PI/180;
const base=plan('left','staff-h6');
const start=base.rows.filter(r=>r.step<=1014);
const tilt=start.at(-1).pitch;
eq([start.at(-1).label,start.at(-1).step,base.query.xrlight,base.seed],['lift',1014,'right',425]);
eq([hz,per,XR.turn.smooth,XR.stick.walkAt,rules.player.run,rules.player.sneak],[60,15,90,.7,4,1]);
const spot=5;
const lead=1050;
const stride=XR.turn.smooth/hz;
const ready=[.075,1.31,-.16],follow=[-.245,1.39,-.16],travel=[-.24,1.14,-.23];
const still=[0,0],east=[1,0],north=[0,-1];
export const fade=Math.ceil(XR.dark.cut*hz);
export const accept=k=>1+Math.ceil(k/per)*per;
export function tape({pace,drop=false,depart=lead,leave,watch=0,dark=false,name='h6-test',extra=[]}){
  assert(['run','sneak'].includes(pace)&&typeof drop==='boolean'&&typeof dark==='boolean');
  assert(Number.isInteger(depart)&&depart>=lead&&depart%per===0);
  const rows=start.slice(),marks={lift:1014},sprint=pace==='run',speed=rules.player[pace];
  let step=marks.lift,pose=rows.at(-1).pose,pitch=tilt,grip=true;
  const push=(label,n=1,opt={})=>{
    if(!n)return;
    assert(Number.isInteger(n)&&n>0,label);
    const {way=still,steer=0,click=false,trigger=false,light=false}=opt,moving=way!==still;
    const axes=way.map(x=>x*(sprint?1:.45));
    step+=n;
    rows.push({label,n,step,click,axes,grip,pose,pitch,pace:moving?pace:'still',steer,trigger,light});
    if(label!=='wait')marks[label]=step;
  };
  const go=(label,k,opt)=>push(label,k-step,opt);
  const yaw=-Math.atan2(.65,1.25)/rad;
  pitch=-.07;push('north',19,{steer:yaw/(stride*19)});
  pose=ready;push('wind',7);push('flash',1,{light:dark});push('steady',5);
  go('wait',depart-4);
  for(let i=1;i<=4;i++){
    pose=mix(ready,follow,i/4);
    if(i===4)grip=!drop;
    push('swing'+i);
  }
  eq(step,depart);
  // Equal distances. The last step before the corner is clear of the
  // south-east leg. Keep the stick displaced right through the turn.
  pose=travel;
  const eastSteps=3.8*hz/speed,northSteps=4.8*hz/speed;
  push('past',9,{way:east,click:sprint});
  push('corner',eastSteps-9,{way:east});
  push('aisle',northSteps/2,{way:north});
  push('stand',northSteps/2,{way:north});
  eq(step,depart+eastSteps+northSteps);
  // Room-space controller positions for the head at the stand and in
  // cover. Verify these against the live way, not a chosen focus index.
  const door=inside=>{
    const prefix=inside?'out':'in';
    const rest=inside?[-.15,1.32,-.35]:[-.13,1.05,-.45];
    const need=inside?XR.way.inside.push:XR.way.pull,sign=inside?-1:1;
    eq(need,inside?.15:.20);
    const initial=pose,look=pitch;
    for(let k=1;k<=5;k++){
      pose=mix(initial,rest,k/5);pitch=look+((inside?-16:-33)*rad-look)*k/5;
      push(prefix+'reach'+k,2);
    }
    const take={trigger:!drop};
    grip=true;push(prefix+'close',1,take);
    for(let i=1;i<=5;i++){
      pose=[...rest];pose[2]+=sign*(need+.002)*i/5;
      push(prefix+'pull'+i,1,take);
    }
    const receipt=accept(step),done=receipt+times[prefix];
    grip=!drop;pitch=0;pose=travel;
    go(prefix+'start',receipt);
    go(prefix+'last',done-1);push(prefix+'arrive');
    for(let k=1;k<=fade+1;k++)push(prefix+'fade'+k);
  };
  door(false);
  const clear=step;
  if(leave===undefined)leave=clear+4*hz;
  assert(leave===null||Number.isInteger(leave)&&leave>=clear);
  if(leave!==null){
    go('listen',leave);door(true);
    push('outside',hz);
  }
  if(watch>step)go('end',watch);
  // Mark additional ordinary pictures without ever splitting a gesture
  // or re-clicking a stick. A long hold already repeats the same inputs.
  const cuts=extra.slice().sort((a,b)=>a-b),split=[];
  let j=0;
  for(const r of rows){
    let k=r.step-r.n;
    while(j<cuts.length&&cuts[j]<r.step){
      const at=cuts[j++];assert(at>k&&Number.isInteger(at)&&!r.steer&&!r.click);
      split.push({...r,step:at,n:at-k,label:'at'+at});k=at;
    }
    split.push({...r,n:r.step-k});
    if(cuts[j]===r.step)j++;
  }
  eq(j,cuts.length);
  return {...base,suite:'staff-escape',name,rows:split,marks,photos:[],pace,drop,dark,depart,leave,spot};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const pace of ['run','sneak'])for(const drop of [false,true]){
    const a=tape({pace,drop});
    console.log(pace,drop,'commands',a.rows.length,hash(a.rows),'landmarks',
      ['swing4','stand','inpull5','instart','inarrive','listen','outpull5','outstart','outarrive'].map(k=>a.marks[k]));
  }
}
