// R781. The night is recorded *before* the game starts. Keep the original
// title, three fixes, throw and locker entry. Only the wait, grip stroke
// and left stick change. No steering from simulation or camera state.
import assert from 'node:assert/strict';
import {Vector3,MathUtils} from 'three';
import {hash,map,hz,per,rules} from './listener-walk.mjs';
import {plan,H,dawn,seed} from './clink-input.mjs';
import {XR} from '../../src/xr/numbers.js';
import {tape} from './tins-input.mjs';
export {H,dawn,seed};
const eq=assert.deepStrictEqual,W=XR.way.inside,V=(...x)=>new Vector3(...x);
const offset=V(...tape.offset),exit=map.doors.find(d=>d.code==='D21');
const lobby=map.rooms.find(r=>r.id==='lobby').rects.find(r=>r[3]===40);
export const door=[(lobby[0]+lobby[2])/2,lobby[3]-1.5];
export const first=42316,duration=(Math.ceil(rules.player.hideExit/rules.dt)-1)*per;
eq([H.code,H.ex,H.ey,exit.x,exit.y,door,hz,per,duration,dawn,seed],
   ['H22',21.2,38.7,26,37.5,[30,38.5],60,15,45,43186,19]);
eq([W.aside,W.far,W.under,W.push,rules.hand.eye,XR.stick.walkAt],[.15,.35,.3,.15,1.62,.7]);
export const routes={
  search:{push:42799},patrol:{push:43099},quiet:{push:42799,pace:'sneak'},
  west:{push:42904},late:{push:dawn-165-duration-12},early:{push:42889},
  earlyLine:{push:42934,line:'direct'},middle:{push:42949,line:'direct'},
  across:{push:42964,line:'direct'},edge:{push:42979,line:'direct'},
  soft:{push:42964,line:'direct',pace:'sneak',tilt:.42},
  firm:{push:42964,line:'direct',pace:'sneak',tilt:.66},
  break:{push:42934,line:'direct',lead:75},
  // "before" also moves the tilt and turn. Compare onBeat to after to
  // change only the button edge, on the same continuous axes tape.
  before:{push:42934,line:'direct',lead:88},
  onBeat:{push:42934,line:'direct',lead:89,advance:1},
  after:{push:42934,line:'direct',lead:89},
  last:{push:42934,line:'direct',lead:78},
  stay:{push:null},short:{push:42799,grip:'short'},open:{push:42799,grip:'open'}
};
export function record(hand,key,options=routes[key]){
  assert(['left','right'].includes(hand)&&options);
  const {push,pace='run',grip='full',line='square',tilt=pace==='sneak'?.42:.9,lead=0}=options;
  assert(tilt>=XR.stick.dead&&tilt<=1);
  eq(tilt<XR.stick.walkAt,pace==='sneak');
  assert(['direct','square'].includes(line));
  assert(['sneak','walk','run','still'].includes(pace)&&['full','short','open'].includes(grip));
  const p=plan(hand,'cast'),m={...p.marks};
  eq([m.release,m.pull,m.hidden,m.outlook,m.end],[41805,42169,42256,first,dawn]);
  let k=dawn,n=p.rows.length;
  while(k>first)k-=p.rows[--n].n;
  eq(k,first);
  const rows=p.rows.slice(0,n),base=rows.at(-1),prefixToHide=hash(rows);
  eq([base.n,base.left.rot],[1,[0,0,0,1]]);
  for(const s of [base.left,base.right])assert([...s.axes,...s.buttons].every(x=>!x));
  const home=V(...base.left.pos).add(offset);
  const reach=d=>V(hand==='left'?-W.aside:W.aside,rules.hand.eye-W.under,-W.far-d);
  const out=push===null||grip!=='full'?null:Math.ceil(push/per)*per+1;
  const free=out===null?null:out+duration;
  if(push!==null)assert(Number.isInteger(push)&&push>first+54&&push<dawn);
  const stride=pace==='still'?0:rules.player[pace]/hz;
  const advance=options.advance??0;
  assert(Number.isInteger(advance)&&advance>=0&&advance<=lead);
  assert(Number.isInteger(lead)&&lead>=0);
  if(lead)eq([line,pace,grip],['direct','run','full']);
  const legs=[H.ey-exit.y,door[0]-H.ex,door[1]-exit.y].map(x=>stride?Math.round(x/stride):0);
  const through=[exit.x-H.ex,exit.y-H.ey],after=[door[0]-exit.x,door[1]-exit.y];
  // Stay on the same two lines through the centre of the doorway.
  // Quantise to whole body steps. No adjustment to the played position.
  const planLegs=(line==='direct'?[through,after]:[[0,-1],[1,0],[0,1]]).map(([x,z],i)=>{
    const d=Math.hypot(x,z);
    const rest=d-(i===0?lead*rules.player.sneak/hz:0);
    assert(rest>0);
    return [line==='square'?legs[i]:stride?Math.round(rest/stride):0,x/d,z/d];
  });
  // Walk the first part of the very same line at a low tilt. Click
  // into the sprint in motion. No braking or resetting the stick.
  if(lead)planLegs.unshift([lead,...planLegs[0].slice(1)]);
  const moving=push!==null&&grip==='full'&&stride>0;
  const arrive=moving?free+planLegs.reduce((a,b)=>a+b[0],0):null;
  const begin=push===null?null:push-54,close=push===null?null:push-24;
  const target=W.push+(grip==='short'?-.001:.001);
  while(k<dawn){
    k++;
    const r=structuredClone(base);
    if(begin!==null&&k>=begin&&k<push+33){
      let pos;
      if(k<=close)pos=home.clone().lerp(reach(0),MathUtils.smoothstep(k,begin,close));
      else if(k<push)pos=reach((W.push-.001)*MathUtils.smoothstep(k,close,close+18));
      else pos=reach(target).lerp(home,MathUtils.smoothstep(k,push+3,push+33));
      r.left.pos=pos.sub(offset).toArray();
      r.left.buttons[1]=+(grip!=='open'&&k>=close&&k<=push+2);
    }
    if(moving&&k>free&&k<=arrive){
      let t=k-free;
      const [,dx,dz]=planLegs.find(([steps])=>(t-=steps)<=0);
      const a=k<=free+lead?.66:tilt;
      r.left.axes.splice(2,2,a*dx,a*dz);
      r.left.buttons[3]=+(pace==='run'&&k===free+lead+1-advance);
    }
    rows.push(r);
  }
  const suffix=rows.slice(n);
  for(const row of suffix){
    eq([row.n,row.head,row.right],[1,base.head,base.right]);
    eq([row.left.buttons[0],row.left.buttons[4],row.left.buttons[5]],[0,0,0]);
  }
  eq(hash(rows.slice(0,n)),prefixToHide);
  return {...p,key,rows,commands:hash(rows),prefixToHide,original:p.commands,
    marks:{...m,officeStart:m.out,begin,close,push,out,free,arrive},legs:planLegs,baseEye:base.head,
    request:{push,grip,pace,line,tilt,lead,...(advance?{advance}:{})},prefixCount:n};
}
