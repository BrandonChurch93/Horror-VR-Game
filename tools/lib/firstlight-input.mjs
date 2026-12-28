// R797. A continuous seed 19 recording: midnight, the middle stall,
// both repairs, sentry box, recorder, middle locker and the last minute.
// Assemble controller packets only. Do not load a snapshot or steer
// from the outcome, the guard, a pursuer or a camera in the game.
import assert from 'node:assert/strict';
import {Euler,MathUtils,Quaternion} from 'three';
import {input as office} from './dialtone-check.mjs';
import {record as locker,start as older,dawn,H,seed} from './matins-input.mjs';
import {swap} from './tins-route.mjs';
import {hash,hz,per} from './listener-walk.mjs';

export {dawn,H,seed};
export const start=33859;
const eq=assert.deepStrictEqual;
eq([seed,hz,per,dawn,H.code,older-start],[19,60,15,43186,'H22',1425]);
const prefix={
  'run:right:same':'8448fdf56a011eb974979b7d6ce0e3271a283268233524accc26872282c06276',
  'shallow:right:same':'090874b62df02653d131a607556efc1a771e38943ff663bd8b4a9f64441c7b4a',
  'early:right:same':'e6b813a1f03906095a6f48d7fdc98c8ca2eecc09579ea183680aef207be70419',
  'dark:right:same':'d9c9ab242cca14ccaf97f95dcb5454f041b9d8459dc67241eed16bf5aabae964',
  'run:left:same':'3766b37ab9b0d31150c0ecf4b28e725c03ea5534acf7f2c712b96ad1ca55a43a',
  'run:left:switch':'24d270b9a9276de66d602368b71f63e8b2d5d8c98093a3db910449977928976d',
  'run:right:switch':'312cb00da9c627e80a32c5e3a6f6f7131a9e6bbf17e41c209e5aec420729edc5'
};
export const plans={
  run:{},walk:{pace:'walk'},quiet:{pace:'sneak'},shallow:{prior:'shallow'},
  early:{prior:'early'},dark:{prior:'dark'},short:{pull:'short'},
  open:{pull:'open'},again:{pull:'retry'},
  // The two sides of the first change in outcome in the rules survey.
  // Also try the same departure with a glance or a slower left stick.
  clear:{delay:1590},heard:{delay:1605},glance:{delay:1605,counter:105},
  hush:{delay:1605,pace:'sneak'},outside:{delay:2835},second:{delay:2850},
  turn:{delay:1605,side:45}
};
export function take(key,hand='right',action='same'){
  assert(Object.hasOwn(plans,key),key);
  return record({...plans[key],key,hand,action});
}
export function record({key='study',hand='right',action='same',prior='run',pace='run',
  delay=0,pull='full',counter=0,read=true,side=0}={}){
  assert(Number.isSafeInteger(delay)&&delay>=0&&delay%per===0);
  assert([0,45].includes(side));
  const base=office(prior,hand,action),{rows,out,times:t}=base;
  const first=rows.length,last=rows.at(-1),from=t.end;
  const seal=prefix[[prior,hand,action].join(':')];assert(seal);
  const extra=prior==='early'?45:0;
  eq([from,first,base.inputs,hash(rows),t.grip,t.push,t.free,t.touch],
    [start+extra,14481+extra,seal,seal,32136,32164,32221,33120]);
  // R774 uses logical hands. Only adapt the office packets that follow
  // the join. Left stick motion, its click and right stick turns stay
  // on physical pads. Require a pose-for-pose match at the join.
  const a=locker(out,{pace,pull,counter,read}),physical=row=>out==='right'?swap(row):row;
  eq(hash(last),hash(physical(a.rows[a.prefix[1]-1])));
  const shift=from+delay-older,m={};
  eq(shift%per===0,true);
  for(const [k,v] of Object.entries(a.marks))
    m[k]=k==='start'?from:v>=a.marks.raise?v:v+shift;
  const legs=a.legs.map(l=>({...l,start:l.start+shift,end:l.end+shift}));
  let k=from;
  function rest(until){
    // Submit all idle time too. End each idle chunk on or before
    // the next rules update so a catch cannot be skipped in a batch.
    assert(k<=until,'too late for the final tablet check');
    const stationary=rows.at(-1);
    for(const pad of [stationary.left,stationary.right]){
      assert(!pad.buttons.some(Boolean)&&!pad.axes.slice(2).some(Boolean));
    }
    while(k<until){
      const n=Math.min(until-k,per-(k-1)%per);
      rows.push({...structuredClone(stationary),n});k+=n;
    }
  }
  rest(m.leave);
  let step=older;
  for(const row of a.rows.slice(a.prefix[1])){
    step+=row.n;
    if(step>a.marks.outlook&&step<=a.marks.raise)continue;
    if(step===a.marks.raise+1)rest(m.raise);
    eq(row.n,1);k++;
    // A real head movement while the body enters the locker. No
    // movement on either pad, no compensation or change to the grip.
    // Stop after contact, as with every other controller recording.
    const age=k-m.hidden;
    if(side&&age>-16&&age<60){
      const f=MathUtils.smoothstep(age,-16,20)*(1-MathUtils.smoothstep(age,44,60));
      const rad=Math.PI/180,q=new Quaternion().fromArray(row.head,3);
      const prev=new Euler().setFromQuaternion(q,'YXZ');
      assert(Math.abs(prev.x+.18)<1e-8&&Math.abs(prev.y)<1e-8);
      for(const a of [row.left,row.right])assert(!a.buttons.some(Boolean)&&!a.axes.some(Boolean));
      const pan=new Euler(-.18-f*10*rad,-side*rad*f,0,'YXZ');
      row.head.splice(3,4,...q.setFromEuler(pan).toArray());
    }
    rows.push(physical(row));
    eq(k,step<=a.marks.outlook?step+shift:step);
  }
  eq([step,k,rows.slice(2).reduce((s,r)=>s+r.n,0),hash(rows.slice(0,first))],
     [dawn,dawn,dawn,seal]);
  return {key,prior,hand,out,action,pace,pull,delay,counter,read,side,m,t,legs,first,seal,
    rows,inputs:hash(rows),pass:base.marks.pass};
}
