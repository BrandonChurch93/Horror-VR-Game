// R595. Replay the game’s unmodified VR rule inputs, not a prescribed
// monster path. The extension holds at the desk, then stays in the locker
// instead of pressing to leave. It is a rule replay, not a headset run.
// node tools/lib/locker-carry-route.mjs OLD_GAME_DIR NEW_GAME_DIR OLD_VISIT NEW_VISIT
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {load} from './cover-audit.mjs';
import {hash} from './listener-walk.mjs';
import {loadWorld} from './world-node.mjs';
import {BODY_HZ as rate,BODY_PER_RULE as per,RULES_DT as dt} from '../../src/core/time.js';
const eq=assert.deepEqual,clock=step=>step/rate;
const tracked=['hunt','hide','thrown','caught','giveup','unhide'];
const clean=o=>JSON.parse(JSON.stringify(o));
const list=a=>a.map(e=>[e.t,e.type,e.who??e.hide??e.what]);

export async function player(root){
  const local=f=>new URL(pathToFileURL(resolve(root,f)));
  const {createSim}=await import(local('src/sim/night.js'));
  const world=loadWorld(resolve(root,'data'),{losTable:false,keep:1500});
  const sim=createSim(world),rules=JSON.parse(readFileSync(local('config/rules.json')));
  delete rules._from;
  return (seed,inputs,record=null)=>{
    const night=sim.openNight(structuredClone(rules),null,seed,{tell:true,wish:false});
    const ear=night.C.find(c=>c.id==='listener'),events=[],changes=[],log=[];
    let previous;
    for(const [i,input] of inputs.entries()){
      assert(!night.done);
      // A terminal tick scores the current step but does not schedule
      // the next one. Count it in the log, not on the simulation clock.
      const next=night.tick(structuredClone(input));
      eq([night.done,night.step,night.t,night.result.steps],[!next,i+Number(next),i*dt,i+1]);
      const row=[i*per,night.t,clean(night.told),clean(night.sounds)];
      if(record){
        const q=record[i];
        eq(row,[q.step,q.t,q.ev,q.noise],'rule packet '+i);
      }
      log.push(row);
      for(const e of night.told)if(tracked.includes(e.type))events.push({t:night.t,...e});
      const now=[ear.mode,ear.last,ear.heardHide];
      if(ear.awake&&JSON.stringify(now)!==JSON.stringify(previous)){
        changes.push([night.t,...now]);previous=now;
      }
      if(night.done)break;
    }
    if(record)eq(record.length,log.length);
    return {story:list(events),end:night.t,result:night.done?night.result.reason:null,hidden:night.P.hidden,
      changes,packets:log.length,tape:hash(inputs.slice(0,log.length)),checks:hash(log)};
  };
}

export function evidence(v){
  const {events,config,visits}=v;
  eq([config.suite,config.seed,config.hand,visits.length,v.stop],['toss',1,'left',1,null]);
  const [visit]=visits,commands=events.map(q=>q.input);
  const q=events.find(e=>e.step===visit.entry.finish-1);
  assert(q.ev.some(e=>e.type==='hide'&&e.hide==='H22'));
  const first=commands[0];
  const hold=events.find(e=>e.step>visit.entry.finish&&e.phase==='hidden'&&!e.input.leave);
  assert(hold&&first);
  for(const a of [first,hold.input]){
    eq([a.pace,a.hide,a.leave,a.sw,a.fix,a.tablet,a.bumps,a.lures,a.throws],
      ['still',-1,false,-1,-1,false,[],[],[]]);
  }
  eq([first.x,first.y],[23,37.4]);
  const until=hold.rule;
  return {commands,until,start:first,rest:hold.input,t:clock(visit.entry.finish-1)};
}

export function delayed(tape,wait,stay=15){
  assert(Number.isInteger(wait/dt)&&Number.isInteger(stay/dt));
  return [...Array(wait/dt).fill(tape.start),...tape.commands.slice(0,tape.until),...Array(stay/dt).fill(tape.rest)];
}
const reported=(a,what,who)=>a.story.find(e=>e[1]===what&&e[2]===who)?.[0]??null;

export async function survey(oldDir,newDir,visits){
  eq([per,rate,dt,visits.length],[15,60,.25,2]);
  const replay=await Promise.all([player(oldDir),player(newDir)]);
  const tapes=visits.map(evidence);
  const verify=visits.map(({events,config},i)=>replay[i](config.seed,tapes[i].commands,events));
  eq(tapes[0].until,tapes[1].until);
  const disarmed=t=>t.commands.slice(0,t.until).map(({throws,...rest})=>rest);
  eq(disarmed(tapes[0]),disarmed(tapes[1]));
  eq(tapes.map(t=>t.commands.slice(0,t.until).flatMap(h=>h.throws).length),[0,1]);
  const rows=[];
  for(let wait=58;wait<=68;wait+=dt){
    const sides=tapes.map((t,i)=>replay[i](visits[i].config.seed,delayed(t,wait)));
    const pair=sides.map(s=>[reported(s,'hunt','listener'),reported(s,'hide','H22'),reported(s,'thrown','N31'),
      reported(s,'caught','listener'),reported(s,'giveup','listener')]);
    const [[a,b,c,d,k],[e,f,g,h,j]]=pair;
    eq(c,null);
    for(const u of [b,f])if(u!==null)eq(u,wait+tapes[0].t);
    const caught=s=>s.result==='caught'&&reported(s,'caught','listener')!==null;
    const quiet=s=>s.result===null&&s.hidden===21&&reported(s,'giveup','listener')!==null;
    const difference=caught(sides[0])&&quiet(sides[1])?'escaped':
      quiet(sides[0])&&caught(sides[1])?'attracted':
      d!==null&&h!==null?(d===h?'same catch':'changed catch'):'other';
    if(difference==='attracted'){
      assert(a!==null&&a===e&&b!==null&&b===f&&g!==null&&g<f&&h>f&&k>h&&j===null);
    }
    rows.push({wait,pair,difference,sides});
  }
  const examples=rows.filter(r=>r.wait===60||r.wait===61.5||r.wait===64);
  const totals=Object.fromEntries(['escaped','attracted','changed catch','same catch','other'].map(
    k=>[k,rows.filter(r=>r.difference===k).length]));
  eq(Object.values(totals).reduce((a,b)=>a+b,0),rows.length);
  return {verify,rows:rows.map(({sides,...sample})=>sample),examples,totals,signature:hash(rows)};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [before,now,...dirs]=process.argv.slice(2);
  const report=await survey(before,now,dirs.map(dir=>load(dir).v));
  console.log('Replays',JSON.stringify(report.verify));
  for(const row of report.rows)console.log('Window',JSON.stringify(row));
  for(const row of report.examples)console.log('Pair',JSON.stringify(row));
  console.log('Patrol sweep',report.rows.length,JSON.stringify(report.totals),report.signature);
}
