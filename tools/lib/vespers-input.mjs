// R782. Look left while running east, then turn back. This creates
// ordinary controller inputs before play; it never reads the simulation.
// node tools/lib/vespers-input.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hz,per,hash} from './listener-walk.mjs';
import {swap} from './tins-route.mjs';
import {record,first,dawn} from './evensong-input.mjs';
import {pair} from './evensong-pair.mjs';

const eq=assert.deepStrictEqual;
const quarter=90*hz/XR.turn.smooth,hold=2*per;
export const back=dawn-quarter,begin=back-hold-quarter,end=begin+quarter-1;
eq([hz,XR.turn.mode,XR.turn.smooth,XR.stick.dead,begin,end,back,dawn],
   [60,'smooth',90,.15,43036,43095,43126,43186]);
export const axis=k=>k>=begin&&k<=end?-1:k>=back&&k<dawn?1:0;
export const degrees=k=>Math.max(0,Math.min(k-begin+1,quarter,dawn-1-k))*XR.turn.smooth/hz;
export const physical=p=>p.hand==='left'?p.rows:p.rows.map(swap);

// The pad drops small *components*, not small radii. Near a cardinal
// direction, take the nearer of that axis or the edge of the live arc.
// Keep the same tilt; leave room for float32 conversion at the edge.
// No accumulated correction from the player's position or the Listener.
function move([x,y],turn){
  const radius=Math.hypot(x,y);
  assert(radius>XR.stick.dead*Math.SQRT2&&radius<=1);
  const a=Math.atan2(y,x)+turn*Math.PI/180;
  const cardinal=Math.round(a/(Math.PI/2))*Math.PI/2;
  const offset=a-cardinal,edge=Math.asin((XR.stick.dead+1e-6)/radius);
  const clipped=Math.abs(offset)<edge;
  const chosen=!clipped?a:Math.abs(offset)<edge/2?cardinal:cardinal+Math.sign(offset)*edge;
  const axes=[Math.cos(chosen),Math.sin(chosen)].map(v=>Math.abs(v)<1e-12?0:Math.fround(radius*v));
  assert(axes.every(v=>v===0||Math.abs(v)>=XR.stick.dead));
  assert(Math.abs(Math.hypot(...axes)-radius)<1e-7);
  return {axes,clipped};
}
export function turnTape(hand,key){
  assert(pair.includes(key));
  const p=record(hand,key),rows=p.rows.slice(),changed=[];
  eq([p.marks.free,p.marks.end,p.marks.free+p.legs[0][0]+p.legs[1][0]+1],[42991,dawn,43133]);
  let yaw=0;
  for(let k=begin;k<dawn;k++){
    const i=p.prefixCount+k-first-1,original=rows[i],row=structuredClone(original);
    eq([row.n,row.right.axes,row.head],[1,[null,null,0,0],p.baseEye]);
    row.right.axes[2]=axis(k);
    yaw-=axis(k)*XR.turn.smooth/hz;
    eq(yaw,degrees(k));
    if(yaw){
      const {axes,clipped}=move(row.left.axes.slice(2),yaw);
      row.left.axes.splice(2,2,...axes);
      if(clipped)changed.push(k);
    }
    rows[i]=row;
  }
  eq(yaw,0);
  eq(hash(p.rows),p.commands);
  return {...p,rows,straight:p.commands,commands:hash(rows),changed};
}

// Compare the physical controllers, after the active-hand swap. Against
// R781 only the two sticks may differ. Between the new recordings only
// the click may differ, even in the unplayed tail of the losing night.
export function switches(hand){
  const tapes=pair.map(key=>turnTape(hand,key)),pads=tapes.map(physical);
  const prefixes=[],straight=[],edges=[],moves=[];
  for(const [i,tape] of tapes.entries()){
    const base=record(hand,tape.key),old=physical(base);
    eq([base.commands,base.marks,old.length],[tape.straight,tape.marks,pads[i].length]);
    const start=tape.prefixCount+begin-first-1;
    prefixes.push(hash(old.slice(0,start)));straight.push(hash(old));
    eq(hash(pads[i].slice(0,start)),prefixes[i]);
    const changed=[];
    for(let j=start;j<old.length;j++){
      const row=pads[i][j],k=j-start+begin,check=structuredClone(old[j]);
      eq([row.n,row.right.axes[2]],[1,axis(k)]);
      if(degrees(k)){
        const orig=check.left.axes.slice(2),tilt=row.left.axes.slice(2);
        assert(Math.abs(Math.hypot(...tilt)-Math.hypot(...orig))<1e-7);
        check.left.axes.splice(2,2,...tilt);changed.push(k);
      }
      check.right.axes[2]=axis(k);
      eq(row,check);
    }
    eq(changed,Array.from({length:dawn-begin-1},(_,j)=>begin+j));
    moves.push(changed.length);
  }
  eq(prefixes[0],prefixes[1]);eq(tapes[0].changed,tapes[1].changed);
  const [early,late]=pads;
  eq(early.length,late.length);
  for(let i=tapes[0].prefixCount;i<early.length;i++){
    const a=early[i],b=structuredClone(late[i]);
    if(a.left.buttons[3]!==b.left.buttons[3]){
      edges.push([i-tapes[0].prefixCount+first+1,a.left.buttons[3],b.left.buttons[3]]);
      b.left.buttons[3]=a.left.buttons[3];
    }
    eq(a,b);
  }
  eq(edges,[[43080,1,0],[43081,0,1]]);
  return {hand,begin,end,back,edges,moves,changed:tapes[0].changed,prefix:prefixes[0],
    straight,pads:pads.map(hash),commands:tapes.map(t=>t.commands)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const out=['left','right'].map(switches);
  for(const t of out)console.log('Switch',JSON.stringify(t));
  console.log('Tapes',hash(out));
}
