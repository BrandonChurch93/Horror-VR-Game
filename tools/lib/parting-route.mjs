// R700. Same Night 1 from the title through the quiet curtain entry and
// the tablet check. Only a wait changes before the glove and stick move.
import assert from 'node:assert/strict';
import {schedule} from './bezel-live.mjs';
import {append,trim} from './crossing-route.mjs';
import {shift} from './tree-xr-device.mjs';
import {hash,hz,per,rules,nav} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,p=schedule('sneak');
export const stop=33081,size=1018;
export const prefix='b45b961a92aa2222061a5b7daacaf95476e73f8dc772bf81e6163501eee5ded2';
const {code,kind,ex,ey}=nav.hides[18],G=XR.way.inside,origin=shift('left');
const row=p.rows.slice(0,size),timeline=p.timeline.slice(0,size);
eq([p.seed,code,kind,ex,ey,p.fourth,hz,per,G.push],[9,'H19','soft',47.6,38.3,'H19',60,15,.15]);
eq([hash(row),timeline.at(-1).k,p.labels.lowerClear],[prefix,stop,33061]);
// Do not inherit the old observation program, end at dawn or its trigger inputs.
const {query,seed,watchRail,watchSheets,cover,next,third,fourth,hand,windows}=p;
const initial={query,seed,watchRail,watchSheets,cover,next,third,fourth,hand,windows,
  chase:false,rows:row,timeline,commands:prefix,last:stop,
  labels:Object.fromEntries(Object.entries(p.labels).filter(([,k])=>k<=stop))};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const pos=d=>[-G.aside-d/1000,rules.hand.eye-G.under,-G.far].map((v,i)=>v-origin[i]);
export function plan(t,mm,grab,pace){
  assert(Number.isSafeInteger(t*hz)&&t*hz>stop&&t<rules.night);
  assert([149,151].includes(mm)&&typeof grab==='boolean'&&['run','walk','sneak'].includes(pace));
  const {send,rest,now,finish}=append(initial),pitch=-30;
  const start=hz*t+1;
  send(start-now(),'waitInside');
  // Move away from the tablet, reach the cloth, and slide to the left.
  for(let i=1;i<=5;i++)send(4,i===5?'closeToGrip':'',{pitch:pitch*i/5,pos:mix(rest,pos(0),i/5)});
  for(const d of [0,25,50,75,100,125,149,151])send(1,'grip'+d,{pitch,grab,pos:pos(Math.min(mm,d))});
  const exit=1+Math.ceil(now()/per)*per,free=exit+per*(Math.ceil(rules.player.hideExit/rules.dt)-1);
  send(1,'releaseGrip',{pitch,pos:pos(mm)});
  send(exit-now(),'tryExit',{pitch,pos:pos(mm)});
  for(let i=1;i<=5;i++)send(4,i===5?'dropGlove':'',{pitch:pitch*(1-i/5),pos:mix(pos(mm),rest,i/5)});
  send(free-now()-1,'insideEnd');send(1,'freeStep');
  const speed=pace==='sneak'?.5:1,axes=[speed,0];
  send(1,'east',{axes,click:pace==='run'});
  send(14,'pastEdge',{axes});send(30,'headToBench',{axes});
  send(30,'pastBench',{axes});send(15,'endOfDash',{axes});
  send(1,'stopOutsideH19');send(hz-1,'lookOutsideH19');
  const q=finish({t,mm,grab,pace,exit,free});
  eq(hash(q.rows.slice(0,size)),prefix);
  eq(q.timeline.filter(x=>q.rows[x.i].left.buttons[4]).map(x=>x.k),p.windows.flat());
  eq([q.timeline.length,hash(q.rows),q.labels.grip151+2,q.labels.freeStep,now()],[q.rows.length,q.commands,exit,free,free+150]);
  const tail=q.rows.slice(size);
  eq(tail.filter(r=>r.left.buttons[1]).length,grab?8:0);
  eq(tail.filter(r=>r.left.buttons[3]).length,pace==='run'?1:0);
  for(const r of tail){
    eq(r.right,row.at(-1).right);eq(r.head.slice(0,3),row.at(-1).head.slice(0,3));
    eq(r.left.rot,row.at(-1).left.rot);
    eq(r.left.buttons.map((d,i)=>i===1||i===3?0:d),[0,0,0,0,0,0,0]);
    assert(r.n>0&&r.n<=hz);
  }
  return {...q,last:now()};
}

export const times={near:631,passed:635,clear:640},order=Object.keys(times);
export const contacts={near:37936,passed:38326};
export const motion='d3ac681b79bd61c05d668af2ab33c32c9177bd0afeca4513f6182882d8fd5cfb';
export const handles=['closeToGrip','grip0','grip75','grip149','grip151'];
// Add display boundaries without altering a single 60 Hz controller read.
// Packet n is a length, not a position. markPackets checks the inverse.
export function route(mode){
  assert(order.includes(mode));
  const q=plan(times[mode],151,true,'run'),{labels:L}=q;
  const ix=q.timeline.find(x=>x.k===L.waitInside).i;
  eq(hash(q.rows.slice(ix+1)),motion);
  const last=contacts[mode]??q.last,caught=Object.hasOwn(contacts,mode);
  const hands=handles.map(k=>L[k]);
  const watch=mode==='near'?[L.waitInside]:[37861,37891,37936,37981,38071,L.waitInside];
  const dash=mode==='near'?[]:[L.east,L.freeStep+6,L.pastEdge,L.headToBench,L.pastBench,
    L.endOfDash,L.stopOutsideH19,last-45,last-30,last-15,last-1,last];
  const marks=[stop,...watch,...hands,L.releaseGrip,L.tryExit,L.dropGlove,L.insideEnd,L.freeStep,...dash];
  const a=trim(q,last,marks);
  eq(hash(a.rows.slice(0,size)),prefix);eq(a.timeline.at(-2).k,last-1);
  eq(a.timeline.filter(x=>x.k>=L.grip0&&x.k<=L.grip151).length,8);
  return {...a,last,caught,mode,hands,watch};
}
