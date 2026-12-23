// R627, QA only. Controller packets for the seed 425 H9 approach with
// a deliberate grip miss or the right hand. Input generator only: it
// plays nothing, reads no game state and changes no game file.
// See trolley-ink-live.mjs plan for the three stereo visits.
// Base: samples('early') of tools/lib/between-two.mjs, the 361 packets
// through body step 18600 that after-cover-route.mjs keeps unchanged.
// Sticks, head, packet lengths, seed and step numbers are never changed.
import assert from 'node:assert/strict';
import * as T from 'three';
import {metaQuestTouchPlus as pad} from 'iwer/lib/device/configs/controller/meta.js';
import {hash,hz,rules} from './listener-walk.mjs';
import {samples} from './between-two.mjs';
import {route} from './trolley-pass.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,f=x=>Math.fround(x)||0,rad=Math.PI/180;
export const prefix='2414ff878b2d762a11bd39d31a5ec0f64a37577ed7b900ff209d51c7a4a93209';
export const hands=['left','right'];
// clean: one squeeze at the original step.
// retry: closed out of reach (take-15..take-6), open (take-5..take-1),
//        squeeze again at the original step. A miss, then the same entry.
// held:  closed out of reach and never opened before the edge. A miss.
// short: one squeeze at the original step with the hand stopped at the
//        fourth of six reach packets, short of the edge. A miss.
export const modes=['clean','retry','held','short'];
const shift=h=>pad.layout[h].gripOffsetMatrix.slice(12,15);
const pose=(hand,at,q)=>{
  const o=new T.Vector3(...shift(hand)).applyQuaternion(q);
  return {rot:q.toArray().map(f),pos:at.map((v,i)=>f(v-o.getComponent(i)))};
};
const blend=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
const far=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
// Where the game reads the hand: the controller's grip space, in rig space.
export const gripOf=(hand,p)=>{
  eq(p.rot,[0,0,0,1]);
  return p.pos.map((v,i)=>v+shift(hand)[i]);
};

// base: a left-hand plan whose packets around 'take' are the original
// six 5-step reach packets and three 1-step packets (take, held, let).
// For the right hand it must end with the low wait (label 'end'): later
// left-hand gestures of the longer tapes are not converted here.
export function variant(base,hand='left',mode='clean'){
  assert(hands.includes(hand)&&modes.includes(mode));
  eq([base.hand,base.seed,base.cover,base.query.xrlight,hash(base.rows)],
    ['left',425,'H9','right',base.commands]);
  eq([hz,XR.way.grip,rules.hand.eye,rules.hand.crouch],[60,.14,1.62,1]);
  const {timeline,labels}=base,take=labels.take,i=timeline.findIndex(t=>t.label==='take');
  const ref=route({seed:425}),target=ref.grip,low=ref.low;
  eq(timeline.slice(i-3,i+3).map(t=>t.k),[-11,-6,-1,0,1,2].map(k=>take+k));
  eq(base.rows.slice(i-6,i+3).map(q=>q.n),[5,5,5,5,5,5,1,1,1]);
  eq(base.rows.map(q=>q.left.buttons[1]).reduce((a,b)=>a+b,0),2);
  if(hand==='right')eq(timeline.at(-1).k,labels.end);
  const side=hand==='left'?-1:1,light=hand==='left'?'right':'left';
  const rest=[.2*side,1.21,-.24],down=[.2*side,1.21+low-rules.hand.eye,-.24];
  const stop=blend(rest,target,4/6),aimAt=mode==='short'?stop:target;
  const lamp=pose(light,[-.24*side,1.31,-.30],
    new T.Quaternion().setFromEuler(new T.Euler(-7*rad,-6*side*rad,0,'YXZ')));
  const rows=base.rows.map(q=>structuredClone(q)),changed=[],closed=[];
  for(const [j,q] of rows.entries()){
    const old=base.rows[j],k=j-i,end=timeline[j].k;
    const back=Math.ceil((end-take-2)/4);
    const aim=k< -6?rest:k<0?blend(rest,target,Math.min(mode==='short'?4:6,k+7)/6):
      k<=2?aimAt:blend(aimAt,down,Math.min(1,back/6));
    const use=pose(hand,aim,new T.Quaternion());
    if(hand==='right'){
      // Swap the roles' trigger and grip. Sticks stay on their own pads.
      Object.assign(q.left,structuredClone(lamp));Object.assign(q.right,use);
      for(const x of [0,1])[q.left.buttons[x],q.right.buttons[x]]=[q.right.buttons[x],q.left.buttons[x]];
    }else{
      // The left base must already be this construction when not 'short'.
      if(mode!=='short'||k< -2)eq([q.left.pos,q.left.rot],[use.pos,use.rot]);
      else Object.assign(q.left,use);
      eq([q.right.pos,q.right.rot],[lamp.pos,lamp.rot]);
    }
    const hold=q[hand];
    if(mode==='retry'&&(k===-3||k===-2))hold.buttons[1]=1;
    if(mode==='held'&&k>=-3&&k<=-1)hold.buttons[1]=1;
    assert(far(gripOf(hand,hold),aim)<2e-7);
    eq([q.n,q.head,q.left.axes,q.right.axes,q.left.buttons.slice(2),q.right.buttons.slice(2)],
      [old.n,old.head,old.left.axes,old.right.axes,old.left.buttons.slice(2),old.right.buttons.slice(2)]);
    eq([q[light].buttons[0],q[light].buttons[1],hold.buttons[0]],[old.right.buttons[0],0,0]);
    if(hold.buttons[1])closed.push(k);
    const what=['left','right'].flatMap(h=>['pos','rot','buttons'].filter(n=>
      hash(q[h][n])!==hash(old[h][n])).map(n=>h+'.'+n));
    if(what.length)changed.push({row:j,from:end-q.n+1,to:end,what});
  }
  eq(closed,{clean:[0,1],retry:[-3,-2,0,1],held:[-3,-2,-1,0,1],short:[0,1]}[mode]);
  // Distance of the hand from the planned edge at the end of the last
  // four packets through 'take' (take-11, take-6, take-1, take).
  const gaps=rows.slice(i-3,i+1).map(q=>far(gripOf(hand,q[hand]),target));
  assert(gaps[0]>XR.way.grip);
  if(mode==='short')assert(gaps.every(g=>g===gaps[0]));
  else assert(gaps[1]<XR.way.grip&&gaps[2]<1e-6&&gaps[3]<1e-6);
  eq(hash(base.rows),base.commands);
  const commands=hash(rows);
  if(hand==='left'&&mode==='clean')eq(commands,base.commands);
  return {...base,hand,query:{...base.query,xrlight:light},rows,mode,target,gaps,changed,
    original:base.commands,commands,enters:mode==='clean'||mode==='retry'};
}

export function early(hand='left',mode='clean'){
  const base=samples('early');
  eq([base.commands,base.rows.length,base.labels.take,base.labels.inside,base.labels.end],
    [prefix,361,16840,16926,18600]);
  return variant(base,hand,mode);
}

// A steeper look at the same grip. Keep head position (including the
// crouch), sticks, both hand transforms, buttons and sample times fixed.
export function down(){
  const p=early(),rows=p.rows.map(q=>structuredClone(q));
  const pitch=[-6,-12,-18,-24,-31,-38,-38,-38,-38,-31,-24,-18,-12,-6];
  const start=p.timeline.findIndex(t=>t.k===16814);
  eq([start,p.timeline[start+pitch.length].k],[310,16866]);
  for(const [i,d] of pitch.entries()){
    const u=rows[start+i],angle=d*rad/2;
    u.head.splice(3,4,f(Math.sin(angle)),0,0,f(Math.cos(angle)));
  }
  eq(rows.map((u,i)=>({...u,head:[...u.head.slice(0,3),...p.rows[i].head.slice(3)]})),p.rows);
  return {...p,rows,commands:hash(rows)};
}
