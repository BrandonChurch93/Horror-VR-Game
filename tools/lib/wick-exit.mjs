// R694. Continue the *successful* R693 walk. No player, alarm or
// creature placement. Each trial starts from the title on seed nine.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,per,hash,map,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {route,watch} from './bolt-route.mjs';
import {play} from './bolt-play.mjs';
import {append} from './crossing-route.mjs';
import {shift} from './tree-xr-device.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual;
export const first=667,start='737df688b3c304dd7d7ec4a38491de1b90f866d6478eac3f22b208e9b5b391a0';
export const fault=30391,job=map.jobs.find(o=>o.code==='J8');
export const order=['early','wait','short','open'];
const grip=XR.way.inside,offset=shift('left');
const mix=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f);
const hand=d=>[-grip.aside,rules.hand.eye-grip.under,-grip.far-d].map((v,i)=>v-offset[i]);
export function extend(mode='wait'){
  assert(order.includes(mode));
  const p=route('dash'),{send,finish,rest,now}=append(p);
  eq([p.seed,p.rows.length,hash(p.rows),p.last,p.third,now(),grip.push],[9,first,start,watch,'H6',watch,.15]);
  const early=mode==='early',grab=mode!=='open',delay=5*hz;
  // The same length and sampling in both visits. Swap just the
  // first two X edges between the two one-second windows.
  const windows=[];
  function read(name,on){
    if(on)windows.push([now()+1,now()+hz+1]);
    send(1,name+'Up',{x:on});send(hz-1,name+'Screen');send(1,name+'Down',{x:on});
  }
  read('firstPeek',early);
  send(watch+delay-now(),'waitForPatrol');
  read('lastPeek',!early);
  send(fault-now(),'nextFault');
  read('alarmPeek',true);
  const pitch=-30;
  for(let j=1;j<=5;j++)send(4,j===5?'insideEdge':'',{pos:mix(rest,hand(0),j/5),pitch:pitch*j/5});
  send(1,'takeEdge',{pos:hand(0),pitch,grab});
  for(const [j,d] of [.05,.10,grip.push-.001].entries())send(1,'pushEdge'+(j+1),{pos:hand(d),pitch,grab});
  const end=hand(grip.push+(mode==='short'?-.001:.001));
  send(1,'finishPush',{pos:end,pitch,grab});
  const accepted=1+Math.ceil(now()/per)*per;
  send(1,'releaseEdge',{pos:end,pitch});
  send(accepted-now(),'exitStarts',{pos:end,pitch});
  for(let j=1;j<=5;j++)send(4,j===5?'gloveDown':'',{pos:mix(end,rest,j/5),pitch:pitch*(1-j/5)});
  const exitSteps=(Math.ceil(rules.player.hideExit/rules.dt)-1)*per;
  send(accepted+exitSteps-now()-1,'outsideEdge');
  send(1,'firstFree');send(hz,'outAndClear');
  return {...finish(),mode,windows:[...p.windows,...windows],last:now(),caught:early};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const k of process.argv.length>2?process.argv.slice(2):order){
    const p=extend(k),r=await play(api,p),{summary:s}=r;
    console.log(k,p.rows.length,p.commands,p.windows,p.last,s.t,s.steps,s.uses.slice(-2),s.changes.slice(-3));
    console.log('events',r.events.filter(q=>q.t>330));
    console.log('edge',r.frames.filter(q=>q.k>watch&&q.label).map(q=>
      [q.k,q.label,q.phase,q.tablet,q.z,q.cur?.d,q.cur?.held,q.cur?.spent,q.inner,q.pulses]));
  }
}
