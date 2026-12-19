// Lead 945. Compare the report with elapsed rule ticks, never a second
// invocation of the game's own clock formatter. See FLOWS, R450.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {BODY_HZ as hz,RULES_HZ as rate,BODY_PER_RULE as per} from '../../src/core/time.js';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {script,keySteps} from './catch-routes.mjs';
import {world,nav,rules,map,sim,blank} from './listener-walk.mjs';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual;
const free=new Uint8Array(read('data/free.u8'));
const perMinute=rules.night*rate/(6*60);
eq([hz,rate,per,perMinute,rules.dt,rules.jobs.count,keySteps.return],[60,4,15,8,.25,3,180]);
export {hz,rate,per,map,rules,keySteps};
export const seed=5;
export const tests={early:{offset:-1,key:'Enter'},edge:{offset:0,key:'Space'},late:{offset:1,key:'Click'}};
export const wide={width:1280,height:720},small={width:320,height:180};
export function minute(t,dawn=false){
  const tick=t*rate;
  assert(Number.isInteger(tick)&&tick>=0&&tick<rules.night*rate);
  if(dawn){eq(tick,rules.night*rate-1);return '6:00 AM';}
  const n=Math.floor(tick/perMinute);
  return (Math.floor(n/60)||12)+':'+String(n%60).padStart(2,'0')+' AM';
}
export function expected(row){
  const {night,reason,endT,jobsFixed,caughtBy}=row,clock=minute(endT,reason!=='caught');
  const fixed=jobsFixed+' of '+rules.jobs.count+' faults fixed';
  const start='Night '+night+': ';
  if(reason==='caught'){
    const actor=map.creatures.find(c=>c.id===caughtBy).name;
    return {clock,line:start+actor+' caught you at '+clock+', with '+fixed+'.'};
  }
  if(reason==='dawn'){
    assert(row.win&&jobsFixed===rules.jobs.count);
    return {clock,line:start+'you made it to 6 AM with all '+jobsFixed+' faults fixed. The chain dropped from the front doors.'};
  }
  eq(reason,'jobs left broken');
  const jobs=row.faultsAtEnd.map(code=>map.jobs.find(f=>f.code===code).what);
  eq(jobs.length,rules.jobs.count-jobsFixed);
  return {clock,line:start+'6 AM came with '+fixed+'. Still broken: '+
    jobs.map(w=>w[0].toLowerCase()+w.slice(1)).join(', ')+'. The doors stayed chained.'};
}

// Same office start, westward walk and first wake every time. No spatial
// shortcuts. The three trials differ only in start input and when F is hit.
export function route(key){
  assert(Object.hasOwn(tests,key));
  const {offset,key:button}=tests[key],{plan,who,seq}=script(seed);
  eq([who,plan.at,plan.arrive],['statue',[13.9,33.9],378]);
  const moves=plan.moves.map(([from,to,dx,dz,pace])=>{
    assert(!!dx!==!!dz&&[0,-1].includes(dx)&&[0,-1].includes(dz)&&pace==='walk');
    const [x,y]=seq[from].move;
    return {from,to,code:dx?'KeyW':'KeyD',axes:[x,-y]};
  });
  const off=60.5*hz+offset*per,stop=off+1.5*hz+1;
  return {key,seed,button,off,stop,moves,arrive:plan.arrive,first:[15,0],aim:[-55,-64]};
}
export const round=x=>Math.round(x*1e6)/1e6;
// This observer also runs in the packaged game, which receives no
// forecast. Compare the rule sequence and motion to 1 micrometre.
export function beat(cues,told,s){
  const {steps,x,z,yaw,pitch,torch}=s.body.state,n=s.night,c=n.C[0];
  return [steps,n.t,...[x,z,yaw,pitch].map(v=>Math.round(v*1e6)/1e6),torch,c.awake,c.lit,c.mode,
    n.jobs.map(j=>j.code),told.filter(e=>e.type==='caught'),cues.filter(e=>e.what==='scream')];
}
export function forecast(key){
  const p=route(key),body=makeBody({nav,sight:world.sight,map,rules,free}),rows=[];
  const source={read(b){
    const k=b.steps,move=p.moves.find(c=>c.from<=k&&k<c.to)?.code;
    const delta=k===0?p.first:k===p.arrive?p.aim:[0,0];
    return {...blank,move:[Number(move==='KeyD'),Number(move==='KeyW')],
      turn:delta.map(n=>-n*.0022),flashlight:k<p.off};
  }};
  const s=openSession({map,nav,sim,body,rules,seed,source});
  s.onStep((...a)=>rows.push(beat(...a)));
  while(!s.over&&body.state.steps<p.stop+per)s.step();
  const {t,player,result,clock,order,faults}=s.state();
  eq([body.state.steps,t,player.room,result?.caughtBy,result.jobsFixed,order[0],faults.map(f=>f.code)],
    [p.stop,(p.stop-1)/hz,'sculpture','statue',0,'statue',['J8']]);
  eq(rows.length,t*rate+1);
  eq(rows.at(-1)[11],[{type:'caught',who:'statue'}]);
  return {p,rows,t,clock,correct:minute(t),player,result,order};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  for(const key of Object.keys(tests)){
    const {p,rows,t,clock,correct}=forecast(key);
    console.log(key,p.off,p.stop,t,clock,correct,rows.length,digest(rows));
  }
}
