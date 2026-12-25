// R696. Everything up to and including letting go of the latch stays
// byte-identical to the level-gaze recording. No world state is an input.
import assert from 'node:assert/strict';
import {sprint} from './transom-live.mjs';
import {append,trim} from './crossing-route.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {shift} from './tree-xr-device.mjs';
import {nav,hash,hz,per,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,W=XR.way,door=nav.hides[18];
export const split=31712,count=950,dawn=(rules.night-rules.dt)*hz+1;
export const prefix='15b74721d806b896c7c1cfa4ee9aa192ac0e6e4bea2b66c3f7d2f9f03f9a8ed0';
eq([hz,per,dawn,XR.turn.mode,XR.turn.smooth,W.in,W.aside,W.high,W.pull],
   [60,15,43186,'smooth',90,.45,.18,1.05,.2]);
eq([door.code,door.entry,door.ex,door.ey,door.node],['H19','quiet',47.6,38.3,7770]);
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const offset=shift('left'),down=[-.19,1.14,-.24].map((x,i)=>x-offset[i]);
export const check=550*hz+1;
export function approach(pace,{mm=201,readAt=check,wait=0}={}){
  assert(['run','walk','sneak'].includes(pace));
  const p=sprint(true);
  eq([p.seed,p.rows.length,hash(p.rows),p.timeline.at(-1).k,p.rows.at(-1).left.rot],
    [9,count,prefix,split,[0,0,0,1]]);
  const {send,now,finish,rest}=append(p);
  const move=(n,label,u={})=>send(n,label,{pos:down,...u});
  // Lower the empty hand during a smooth turn west. Pass on the window
  // side of the bench, then turn back south to take the curtain edge.
  for(let j=1;j<=6;j++)move(10,j===6?'toCurtain':'',{stick:1,pos:mix(rest,down,j/6)});
  if(wait)move(wait,'byGlass');
  const tilt=pace==='sneak'?.5:1,scale=rules.player.run/rules.player[pace];
  const leave=now()+1;
  move(1,'breakAway',{axes:[tilt,0],click:pace==='run'});
  move(13*scale-1,'benchLane',{axes:[tilt,0]});
  move(78*scale,'alongBench',{axes:[0,-tilt]});
  move(78*scale,'byCurtain',{axes:[0,-tilt]});
  for(let j=1;j<=6;j++)move(10,j===6?'faceCurtain':'',{stick:-1,pitch:-4*j});
  // The controller's ray is not its grip. At yaw pi both horizontal
  // axes point away from their positive world axes. Do not use a body
  // move or a turn to contribute any of the required 200 mm of travel.
  const z=39.2-13*rules.player.run/hz;
  const pos=d=>[W.aside-d/1000,W.high,z-(door.ey+W.in)].map((x,i)=>x-offset[i]);
  for(let j=1;j<=6;j++)move(4,j===6?'reachCloth':'',{pitch:-24-3*j,pos:mix(down,pos(0),j/6)});
  for(const d of [0,20,40,60,80,100,120,140,160,180,199,201]){
    move(1,({0:'takeCloth',100:'halfCloth',199:'shortCloth',201:'slideCloth'})[d],
      {pitch:-42,grab:true,pos:pos(Math.min(d,mm))});
  }
  const slide=now(),enter=1+Math.ceil(slide/per)*per,hidden=enter+Math.ceil(rules.player.hideEnter/rules.dt)*per;
  move(1,'letCloth',{pitch:-42,pos:pos(mm)});
  for(let j=1;j<=6;j++)move(4,j===6?'lowerGlove':'',{pitch:-42+j*7,pos:mix(pos(mm),down,j/6)});
  const windows=p.windows.slice();
  if(readAt){
    move(readAt-1-now(),'beforeClear');
    move(1,'raiseClear',{x:true});
    move(20);move(20);move(hz-41,'readClear');
    move(1,'lowerClear',{x:true});
    windows.push([readAt,readAt+hz]);
  }
  move(dawn-1-now(),'lastSecond');move(1,'endNight');
  const q=finish({pace,leave,mm,readAt,wait,slide,enter,hidden,z});
  eq(q.timeline.filter(x=>q.rows[x.i].left.buttons[4]).map(x=>x.k),windows.flat());
  // The rig faces the opening after the first hidden frame, not inside
  // a frame. End an idle packet there even on a tape without pictures.
  // Otherwise sampling that instant would change the next few yaw reads.
  const timed=markPackets(q,[hidden]);
  return {...timed,mode:pace,fourth:door.code,last:now(),windows,marks:[]};
}
export function sample(p,mode,last,marks){
  const q=trim(p,last,marks);
  eq([q.timeline[count-1].k,hash(q.rows.slice(0,count)),q.timeline.at(-2).k],[split,prefix,last-1]);
  const windows=p.windows.filter(([a])=>a<=last);
  eq(q.timeline.filter(x=>q.rows[x.i].left.buttons[4]).map(x=>x.k),windows.flat());
  return {...q,mode,last,marks,windows,caught:last!==dawn,chase:false};
}
