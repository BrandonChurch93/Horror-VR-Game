// R455: replay the *same* 42 patrol windows in two production checkouts.
// Then test native Web Audio starts, including isolated order controls.
// No new recording, offline rendering, or replacement audio code.
import assert from 'node:assert/strict';
import {isDeepStrictEqual as same} from 'node:util';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {sha,digest} from './locker-night.mjs';
import {packed,rung} from './comfort-release.mjs';
import {lab,distance,origin,plan,player,calibrate} from './noise-route.mjs';
import {test} from './noise-hearing.mjs';
import {speakers,probe,checkPCM,relevant} from './noise-speakers.mjs';

const eq=assert.deepEqual,hash=p=>sha(read(p)),parse=p=>JSON.parse(read(p));
const [build,dir,first,baseSound,stem,op,option]=process.argv.slice(2);
const release=({packed,rung})[build];
assert([packed,rung].includes(release)&&['route','audio','order'].includes(op));
assert(!option||['read','strict'].includes(option));
eq(dirname(resolve(stem)),resolve('out/work'));
eq(hash(first),'034fd92e7c9e0ad53acf13709f36c7efd4e6a252dfdc2f2f7c55a89f16b0c6f1');
eq(hash(baseSound),'2969ff3162914f160c5279be05cca9b42300727d6c7bc26dbeedaa38b9fe994a');
const saved=parse(first),old=parse(baseSound),paths=stem+'-route.json',sound=stem+'-audio.json';
eq(saved.pin,old.pin);eq(old.pairs,hash(first));eq([saved.rows.length,old.rows.length],[42,84]);
const bell='lure.N27.start',radio='lure.N8',button=radio+'.start';
const fixed=release===rung;
const save=(tag,data)=>{
  const b=Buffer.from(JSON.stringify(data)+'\n'),p=stem+'-'+tag+'.json';
  if(!option)write(p,b,{flag:'wx'});
  const original=hash(p);
  if(option&&sha(b)!==original&&(tag==='order'||tag==='audio')){
    // Module fetches may arrive in a different order in a new browser.
    // Require the entire request objects to match, then put only that
    // list back into the saved order. Never sort starts or game events.
    const saved=parse(p),actual=tag==='order'?data.raw:data,prior=tag==='order'?saved.raw:saved;
    const ordered=v=>v.requests.map(r=>JSON.stringify(r)).sort();
    eq(ordered(actual),ordered(prior));
    assert(!same(actual.requests,prior.requests));
    const aligned={...actual,requests:prior.requests};
    const normalized=tag==='order'?{...data,raw:aligned}:aligned;
    eq(sha(Buffer.from(JSON.stringify(normalized)+'\n')),original);
    console.log('Identical except HTTP arrival order; fresh SHA-256',sha(b),actual.requests.map(r=>r.key));
  }else eq(sha(b),original);
  console.log(tag.toUpperCase()+' SHA-256',original);
};
const baseline=[{id:'N27-lure',on:true,played:{[bell]:2},want:{[bell]:1}}];
eq(old.faults,baseline);

if(op==='route'){
  const m=await lab(dir,release);
  eq(m.pin.grid,saved.pin.grid);
  const rows=await test(m,{pin:m.pin,rows:saved.rows});
  eq(JSON.parse(JSON.stringify(rows.rows)),saved.rows);
  save(op,rows);
  const sum=key=>rows.rows.reduce((s,r)=>s+r.active[key]+r.control[key],0);
  console.log('EXACT PATROLS',rows.rows.length,'pairs;',sum('commands'),'commands;',sum('callbacks'),'callbacks');
}else if(op==='audio'){
  const data=await speakers(dir,paths);
  eq(data.pin.game,release.game);eq(data.pairs,hash(paths));eq(data.index,old.index);
  eq(data.faults,fixed?[]:baseline);
  // Compare every individual input, expected voice and quiet run, not
  // absolute voice IDs which shift by one when the duplicate disappears.
  function stable(v){return v.rows.map(({id,on,frames,steps,loop,want})=>({id,on,frames,steps,loop,want}));}
  eq(stable(data),stable(old));
  const keys=Object.keys(data.index);eq(keys.length,43);
  eq(data.starts.length,fixed?43:44);
  for(const k of keys){
    const all=data.starts.filter(a=>a.cue===k);
    eq(all.length,k===bell&&!fixed?2:1);
  }
  eq(data.rows.filter(a=>!a.on&&a.first!==a.last),[]);
  eq(data.rows.filter(a=>a.on&&a.id==='N8-lure').map(x=>x.loop.length),[60]);
  // Offline contexts are never rendered. Starts/stops therefore have no
  // wall-clock input. Compare the complete receipt on a second invocation.
  save(op,data);
  console.log('SCHEDULES',data.rows.length,'same inputs; silent 42; starts',data.starts.length,'faults',data.faults.length);
  if(option==='strict'&&data.faults.length)process.exitCode=2;
}else{
  const m=await lab(dir,release),{dt,hand}=m.data.rules;
  const schedule=parse(sound),study=parse(paths);
  eq([study.pin,schedule.pin,schedule.pairs],[m.pin,m.pin,hash(paths)]);
  eq(study.rows,saved.rows);eq(schedule.index,old.index);
  const pick=k=>study.rows.find(x=>x.f.how==='lure'&&x.f.code===k);
  const row=pick('N27'),other=pick('N8');
  const [fallback,strike]=row.route.cues,[loop,switchOn]=other.route.cues;
  eq([fallback.what,strike.what,strike.thing],['lure','lure starts','N27']);
  eq([origin(fallback),origin(strike)],[row.snap,row.source]);
  const gap=distance(row.source,row.snap);
  assert(gap>0);
  const wait=(hand.lure.N27+hand.lureRest)/dt;
  assert(Number.isInteger(wait));
  // Press on arrival, at the last *refused* quarter second and at
  // the first eligible step. This is a real body and rules session.
  const route=plan(m,row.f),p=player(m,row.f,2,true);
  assert(p.c.wakeAt>row.cal.time+wait*dt);
  eq(calibrate(m,route),row.cal);p.reach(route);
  const rolls=[],t0=p.n.t+dt;
  for(let i=0;i<=wait;i++){
    const press=i===0||i>=wait-1;
    if(press)eq([p.b.focus?.kind,p.b.focus?.i],['lure',row.f.i]);
    for(const cmd of press?route.action:route.control)p.step(cmd);
    const heard=p.n.sounds.filter(s=>s.what==='lure');
    const cues=p.s.sounds.filter(s=>s.what==='lure'||s.thing);
    const active=i===0||i===wait;
    eq(p.n.t,t0+i*dt);eq(cues,active?row.route.cues:[]);eq(heard,active?[row.cal.event]:[]);
    if(press)rolls.push({time:p.n.t,signals:heard.length,cues});
  }
  eq(p.events.length,4);
  const a=[fallback,strike],b=[strike,fallback];
  const ear={x:p.b.x,z:p.b.z,yaw:p.b.yaw};
  const trials=[],inputs=[];
  const trial=(id,sets,expect)=>{
    const frames=Array.from({length:1+Math.max(...Object.keys(sets).map(Number))},(_,i)=>
      ({list:sets[i]??[],n:i,when:(i+1)*dt,...(i?{}:{listener:ear})}));
    trials.push({id,expect});inputs.push({id,on:true,frames,placement:true});
  };
  const mark=(cue,at,step=0)=>({cue,point:[step,...origin(at)]});
  const explicit=mark(bell,strike),bare=mark(bell,fallback),flip=mark(button,switchOn),play=mark(radio,loop);
  const standard=fixed?[explicit]:[bare,explicit];
  trial('as listed',{0:a},standard);
  trial('reversed',{0:b},[explicit]);
  trial('start alone',{0:[strike]},[explicit]);
  trial('bare alone',{0:[fallback]},[bare]);
  trial('quiet',{0:[]},[]);
  trial('radio with bare bell',{0:[fallback,loop,switchOn]},[bare,play,flip]);
  trial('both starts last',{0:[loop,fallback,switchOn,strike]},fixed?[play,flip,explicit]:[play,bare,flip,explicit]);
  trial('both starts first',{0:[switchOn,strike,loop,fallback]},[flip,explicit,play]);
  trial('remembered bare pulse',{0:[strike],12:[fallback]},[explicit]);
  trial('independent bare pulse',{0:[strike],13:[fallback]},[explicit,mark(bell,fallback,13)]);
  trial('fresh night interval',{0:rolls[0].cues,[wait-1]:rolls[1].cues,[wait]:rolls[2].cues},
    [...standard,...standard.map(v=>({...v,point:[wait,...v.point.slice(1)]}))]);
  const raw=await probe(m,inputs),rows=[];
  eq(raw.results.length,trials.length);eq(raw.stops,[]);
  for(const [j,r] of raw.results.entries()){
    const {id,expect}=trials[j];eq([r.id,r.dropped,r.missing,r.unknown],[id,0,[],[]]);
    const count={},starts=raw.starts.slice(r.first,r.last);
    for(const e of starts){
      const pcm=raw.buffers[e.buffer];checkPCM(pcm);eq(pcm,schedule.index[e.cue]);
      eq([e.state,e.loop,e.rate,e.args[0]],['suspended',e.cue===radio,1,(e.step+1)*dt]);
      count[e.cue]=(count[e.cue]??0)+1;
    }
    eq(count,relevant(r.played));eq(starts.length,r.points.length);
    const actual=starts.map((e,i)=>{eq(e.step,r.points[i][0]);return {cue:e.cue,point:r.points[i]};});
    eq(actual,expect,id);
    rows.push({id,actual});console.log(id,JSON.stringify(actual));
  }
  m.pkg.site.clean();
  const summary={pin:m.pin,source:hash(paths),audio:hash(sound),gap,rolls,rows,raw};
  save(op,summary);
  // Require the same contract from both releases. The historical code
  // must reproduce its defect, but reproducing it is not a passing grade.
  const wanted=[[explicit],[explicit],[explicit],[bare],[],[bare,play,flip],
    [play,flip,explicit],[flip,explicit,play],[explicit],[explicit,mark(bell,fallback,13)],
    [explicit,mark(bell,strike,wait)]];
  eq(wanted.length,rows.length);
  const failures=rows.filter(({actual},i)=>!same(actual,wanted[i])).map(r=>r.id);
  const passed=failures.length===0;
  eq(failures,fixed?[]:['as listed','both starts last','fresh night interval']);
  console.log('PRESS BOUNDARY',rolls.map(r=>[r.time,r.signals]),'separation',gap,'m');
  console.log('SPATIAL ORDERS',rows.length,'paired counts',rows.slice(0,2).map(r=>r.actual.length),'strict',passed);
  console.log('WRONG PLACEMENTS OR COUNTS',JSON.stringify(failures));
  if(option==='strict'&&!passed)process.exitCode=2;
}
