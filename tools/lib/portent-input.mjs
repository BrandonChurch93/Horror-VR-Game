// R776. Move the first three metres west to BEFORE the last retreat
// from the recorder. No query of a creature, event or guard position.
// Use only an ordinary thumbstick, a fixed head turn and the H22 grip.
import assert from 'node:assert/strict';
import {Euler,Quaternion,MathUtils} from 'three';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {take,start,dawn,second,seed} from './matins-input.mjs';
import {XR} from '../../src/xr/numbers.js';
export {start,dawn,second,seed};
const eq=assert.deepStrictEqual;
export const cue=41520,leave=41884,begin=cue+30,shift=180;
const wall=map.wallmarks.find(m=>m.name==='Office window onto the lobby');
eq([seed,hz,per,wall.x0,wall.x1,wall.y0,wall.y1,XR.stick.walkAt,rules.player.sneak],
   [19,60,15,21.5,24.5,35,35,.7,1]);
export const paths={
  late:{base:'late'},back:{base:'back'},quiet:{},glance:{look:true},
  window:{side:true,look:true},straight:{side:true},dash:{side:true,look:true,base:'late'},
  neutral:{pulse:'still'},walk:{pulse:'walk'},tap:{pulse:'run'},
  risk:{side:true,look:true,pulse:'run'},step:{side:true,look:true,pulse:'walk'}
};
export function recipe(hand,key,plan=paths[key]){
  assert(plan,key);
  const {base='escape',side=false,look=false,pulse=null}=plan;
  const p=take(hand,base),{marks:m,prefix:[a,n,seal]}=p;
  eq([a,m.leave,m.end],[start,leave,dawn]);
  const rows=p.rows.slice(0,n),ranges=[],old=p.commands;
  const speed=rules.player[p.pace],west=shift/speed;
  assert(Number.isInteger(west)&&west<m.desk-m.west);
  let k=start;
  function step(row){
    const u=++k;
    if(side&&u>begin&&u<=begin+shift){
      // Head and right stick stay still during the westward strafe.
      row.left.axes[2]=-.42;
    }
    if(look&&u>begin+shift&&u<leave){
      const f=MathUtils.smoothstep(Math.min(u-begin-shift,leave-u),0,36);
      const aim=new Euler(-.18,-35*Math.PI/180*f,0,'YXZ');
      row.head.splice(3,4,...new Quaternion().setFromEuler(aim).toArray());
    }
    if(side&&u>m.west&&u<=m.west+west){
      // Spend these same idle beats by the desk instead of at the rack.
      row.left.axes[3]=0;row.left.buttons[3]=0;
    }
    if(side&&p.pace==='run'&&u===m.west+west+1)row.left.buttons[3]=1;
    // Same head, same one metre retreat. Cancel one, or three,
    // subsequent sneaking steps to account for the noisy first step.
    if(pulse){
      eq(p.pace,'sneak');
      if(u===leave&&pulse==='still')row.left.buttons[3]=1;
      if(u===leave+1){
        if(pulse==='walk')row.left.axes[3]=.9;
        if(pulse==='run')row.left.buttons[3]=1;
      }
      if(u>leave+1&&u<=leave+(rules.player[pulse]??0))row.left.axes[3]=0;
    }
    rows.push(row);
  }
  for(const r of p.rows.slice(n)){
    if(k+r.n>=cue-per&&k<=m.desk){
      if(r.n>1)eq([r.left.axes.slice(2),r.right.axes.slice(2)],[[0,0],[0,0]]);
      for(let j=0;j<r.n;j++)step({...structuredClone(r),n:1});
    }else{rows.push(r);k+=r.n;}
  }
  eq([k,hash(rows.slice(0,n)),hash(p.rows)],[dawn,seal,old]);
  // Archive the exact edges. Turning is never computed from a target.
  let q=start;
  for(const row of rows.slice(n)){
    q+=row.n;
    if(q<=cue-per||q>m.west+west+1)continue;
    const state=[...row.left.axes.slice(2),row.left.buttons[3]];
    if(!ranges.length||state.some((v,i)=>v!==ranges.at(-1)[i+1]))ranges.push([q,...state]);
  }
  return {...p,key,rows,plan,old,ranges,commands:hash(rows)};
}
