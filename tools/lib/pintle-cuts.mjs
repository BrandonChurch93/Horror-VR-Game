// R705. Check the actual step and the display trigger, separately from
// what the new model looks like. Reuse R704's full body and fade checks.
// node tools/lib/pintle-cuts.mjs
import './faceout-cuts.mjs';
import assert from 'node:assert/strict';
import {hash,map} from './listener-walk.mjs';
import {fixture,blob} from './faceout-source.mjs';
import {current,source} from './pintle-build.mjs';
const eq=assert.deepStrictEqual,code=source(),old=fixture()['xr/index'];
eq(blob(code),current.game);
const part=(text,a,b)=>{
  const i=text.indexOf(a),j=text.indexOf(b,i);
  assert(i>0&&j>i&&text.lastIndexOf(a)===i,a);
  return text.slice(i,j);
};
const step=t=>part(t,'      let galleryContact =','      if (fed >= 0) { for');
const fade=t=>part(t,'      const hiding = ph','      const r = body.rig(clock.alpha)');
const turn=t=>part(t,'      const finishEntry =','      if (hiding || lifted || sat)');
const original='body.face(hide.lookOut(gb.hides[gb.state.hidden]));';
const notify='{ '+original+" if (ph === 'caught' && lockerContact) pintle.arm(); }";
eq(step(code),step(old));eq(fade(code).replace(notify,original),fade(old));
eq(code.split('pintle.arm()').length,2);
// Exercise both enable flags, partial cuts and every actor at every hide.
// The observer, including its before/after sampling, comes from the
// package, not a JS approximation of the proposed predicate.
const run=new Function('hides','hidden','who','turn','allowed','cut','hidWas','changes',`
  "use strict";
  const gb={state:{phase:hidWas,hidden},hides};
  const G={phase:'night',caught:()=>({who})},body={state:{hideEye:null},after(){},idle(){}};
  const n={steps:0,nightSteps:0,titleSteps:0,caughtSteps:0},hands={rest(){}},wish={},source={};
  const spotNow=()=>null,handFloor=()=>0,lowered=()=>false,galleryExit=()=>false;
  const live={stage:{hide:{turn:allowed}}},XR={hide:{turn}};
  const turns=[],hide={lookOut:h=>h.code};
  let caughtFrom=null,armed=0;
  const pintle={arm:()=>armed++};
  body.face=x=>turns.push(x);
  ${step(code)}
  for(const [phase,ending] of changes){
    G.step=()=>{gb.state.phase=phase;G.phase=ending;};
    step1();
  }
  const ph=G.phase;
  ${turn(code)}
  return {turns,armed};
`);
const profiles=[
  ['entering',[['hidden','caught']]],
  ['entering',[['entering','night'],['hidden','caught'],['hidden','caught']]],
  ['entering',[['hidden','night']]],
  ['entering',[['hidden','night'],['hidden','caught']]],
  ['entering',[['hidden','dawn']]],
  ['entering',[['entering','caught']]],
  ['hidden',[['hidden','caught']]],
  ['exiting',[['free','caught']]],
  ['free',[['entering','night'],['hidden','caught']]],
];
const rows=[];let arms=0,disabled=0;
for(const [hidden,{code:id}] of map.hides.entries())for(const who of ['statue','lamp','listener'])
for(const turn of [false,true])for(const allowed of [false,true])for(const cut of [0,.99,1])
for(const [i,[before,steps]] of profiles.entries()){
  const effective=turn&&allowed;
  const expect=effective&&cut===1&&i<2&&who==='statue'&&id==='H22';
  const q=run(map.hides,hidden,who,turn,allowed,cut,before,steps);
  eq(q,{turns:expect||effective&&i===2?[id]:[],armed:+expect});
  if(!effective)disabled++;
  arms+=q.armed;rows.push([id,who,turn,allowed,cut,i,q]);
}
eq(arms,2);
console.log('Arming',JSON.stringify({rows:rows.length,disabled,arms,hash:hash(rows)}));
