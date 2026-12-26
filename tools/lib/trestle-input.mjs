// R747. Additional controller recordings, never a patch to the earlier
// recordings. A pose is specified in the headset's floor space, not in
// the world. The game, not this writer, places the rig, cart and item.
import assert from 'node:assert/strict';
import * as T from 'three';
import {offset,pair} from './caddy-route.mjs';
import {tape,options} from './caddy-check.mjs';
import {hz,rules} from './listener-walk.mjs';
import {handReach} from '../../src/xr/numbers.js';

const V=(...v)=>new T.Vector3(...v),eq=assert.deepStrictEqual;
const smooth=t=>T.MathUtils.smoothstep(t,0,1);
function aim(row,p){
  row.left.pos=p.clone().sub(V(...offset).applyQuaternion(new T.Quaternion(...row.left.rot))).toArray();
}
function at(row){
  return V(...row.left.pos).add(V(...offset).applyQuaternion(new T.Quaternion(...row.left.rot)));
}
export const extra=['sampled','edge','side','over','stay','retry','short','tile','tileside'];
export function reel(key){
  if(Object.hasOwn(options,key))return tape(key);
  assert(extra.includes(key),key);
  if(key==='tile'||key==='tileside'){
    // The previous throw, crouch and approach. Keep lowering the hand by
    // another 18 cm through the previous end of the reach, then come up.
    const {marks,rows}=tape(key==='tile'?'upright':'fallen');
    const open=marks.open.row,back=marks.again.row+1;
    eq([rows[back].n,marks.retaken.row-back],[5,42]);
    for(let j=open-13;j<=marks.retaken.row;j++){
      const row=rows[j],p=at(row);
      p.y-=.18*(j<=open?smooth((j-open+14)/14):1-smooth((j-back)/42));
      aim(row,p);
    }
    return {rows,marks};
  }
  eq(hz,60);
  const original=pair.cart,rows=structuredClone(original.slice(0,93)),marks={};
  const sum=()=>rows.slice(2).reduce((n,r)=>n+r.n,0);
  function mark(k){marks[k]={step:sum(),row:rows.length-1};}
  eq(sum(),947);
  if(key==='sampled'){
    // Hold the same poses, but feed the input reader on every step.
    // This exposes the first accepted step. It is a different cadence:
    // the velocity estimator sees a different dt at release. Never use
    // it as a replacement for the saved drop or its zero-speed result.
    for(const row of original.slice(93)){
      for(let i=0;i<row.n;i++)rows.push({...structuredClone(row),n:1});
    }
    eq(sum(),1065);return {rows,marks};
  }
  const tipped=key==='side',shift=tipped?rules.player.walk/hz:0;
  if(tipped){
    // Brush with one walking step at 871. Same total duration. Never
    // set the knocked flag, lower a cart mesh or change a maker by hand.
    const step=structuredClone(rows[87]);
    step.n=1;step.left.axes[2]=.85;rows[87].n--;rows.splice(87,0,step);
  }
  let grip=at(rows.at(-1)),closed=0;
  function pad(n=1){
    for(let j=0;j<n;j++){
      const r=structuredClone(original[92]);
      r.n=1;r.left.buttons[1]=closed;aim(r,grip);
      rows.push(r);
    }
  }
  function move(n,to){
    const from=grip;
    for(let j=1;j<=n;j++){
      grip=from.clone().lerp(to,smooth(j/n));pad();
    }
  }
  mark('start');
  const low=at(original[93]);
  if(tipped){
    // Controller remains vertical and comes in below the fallen ledge.
    // Do not pre-turn it to match the sideways handle.
    low.x-=shift;low.y=.682;
  }
  if(key==='short'){
    // Just outside the reach circle, a squeeze, then move in still
    // closed. Opening and a *new* squeeze are necessary to take N12.
    const edge=handReach(rules.hand.use,rules.hand.use);
    move(25,V(0,low.y,-.70+edge+.001));mark('outside');
    closed=1;pad(4);mark('miss');
    move(23,low);mark('latched');closed=0;pad(6);
  }else move(46,low);
  mark('open');closed=1;pad();mark('take');pad(17);mark('held');
  if(key==='side'||key==='edge'||key==='short'){
    // Pull up and back in one continuous sweep. At release the nearest
    // face of the carrier is only just past the edge of the cart.
    move(46,V(-.086-shift,1.39,tipped?.027:-.273));mark('lift');
    pad(14);mark('last');
  }
  closed=key==='stay'?1:0;
  pad();mark('release');pad(48);mark('end');
  if(key==='retry'){
    closed=1;pad();mark('again');pad(4);
    move(46,V(-.086,1.39,-.273));mark('lift');
  }
  return {rows,marks};
}
