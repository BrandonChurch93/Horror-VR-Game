// R441: run with node tools/lib/dock-handoff-test.mjs [--records DIR].
// --before is only for the untouched 1e0ea44 control. No saved recording,
// browser, assist, action injection or write access needed for normal use.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {rules,hash} from './listener-walk.mjs';
import {routes,follow} from './dock-handoff.mjs';
import {recordings,verifyPath} from './dock-handoff-records.mjs';
import {dispatch} from './dock-handoff-dispatch.mjs';

const eq=assert.deepEqual;
const who='listener';
const personal=b=>b.witness.player;
const heard=b=>b.witness.t===b.witness.heard;
const time=b=>b.witness.t;
const times=(v,f)=>v.beats.filter(f).map(time);
const hunt=e=>e.type==='hunt'&&e.who===who;
const sting=e=>e.type==='sting'&&e.who===who;
const notice=e=>hunt(e)||sting(e);
const cue=s=>s.who===who&&['hunt starts','sting'].includes(s.what);
const music=b=>b.sounds.filter(s=>s.what==='music').flatMap(s=>s.near).filter(c=>c.who===who);
const warning=s=>({what:s,who});
// First personal step, previous mode, sounds selected as personal, end of
// the visit, action at the catch (null if still alive). Same route prefixes
// are several checks of one moment, NOT independent player encounters.
const cases={
  wait:     [null,null,0,72,null],
  decoy:    [null,null,0,72,null],
  patrol:   [55.5,'patrol',8,72,null],
  outside:  [null,null,0,82,null],
  sprint:   [55.5,'hunt',8,72,null],
  brake:    [55.5,'hunt',6,59.25,'getting in'],
  carry:    [55.5,'patrol',5,59.5,'getting in'],
  walk:     [57.25,'hunt',8,59.25,'idle'],
  holdWalk: [null,null,0,72,null],
  sneak:    [58.5,'hunt',1,58.5,'travel'],
  quiet:    [null,null,0,72,null],
  turn:     [55.5,'hunt',8,76.25,null],
  stop:     [55.5,'hunt',8,59.25,'idle'],
  search:   [59.5,'search',2,59.75,'travel'],
  again:    [70.5,'patrol',2,70.75,'travel']
};

export function check(k,v,before=false,root=null){
  const [at,from,updates,end,caught]=cases[k],promotion=from==='hunt'||from==='search';
  const on=at!==null&&(!before||!promotion);
  const b=v.beats,i=b.findIndex(personal),q=b[i],prev=b[i-1];
  eq([q?.witness.t??null,prev?.witness.mode??null,times(v,heard).length],[at,from,updates],k+' threat');
  eq([v.end[1],v.result.catchWhile,v.result.caughtBy],[end,caught,caught?who:null],k+' outcome');
  eq(v.result.chases,[0,0,+(at!==null)]);
  eq(b.filter((t,j)=>personal(t)&&!b[j-1]?.witness.player).map(time),at===null?[]:[at]);
  // A game-only sting notice accompanies promotions. From patrol the
  // existing player timer issues the sting instead; never allow both.
  const events=b.flatMap(t=>t.events.filter(notice).map(e=>[time(t),e]));
  const sounds=b.flatMap(t=>t.sounds.filter(cue).map(s=>[time(t),s]));
  const messages=promotion?['hunt','sting']:['hunt'];
  eq(events,on?messages.map(type=>[at,{type,who}]):[],k+' hunt event');
  eq(sounds,on?[[at,warning('sting')],[at,warning('hunt starts')]]:[],k+' warning pair');
  if(q){
    assert(heard(q));
    eq(q.sounds.filter(s=>s.what==='heartbeat').map(s=>s.hunted),[true]);
    eq(q.sounds.filter(s=>s.what==='breath').map(s=>s.how),['fast']);
    eq(v.state[i].ep.t0,promotion?55.25:at);
    eq(v.state[i-1].ep?.player??null,promotion?false:null);
    if(promotion)eq(v.state[i].brain.sting[2],-1,'do not inform the scripted brain');
  }
  if(promotion&&at===55.5){
    eq(prev.events.filter(e=>e.type==='thrown').map(e=>e.what),['N3']);
    eq([prev,q].map(t=>music(t).map(m=>[m.far,m.within])),[[[15.41,rules.music]],[[14.37,rules.music]]]);
    eq(prev.sounds.filter(s=>s.what==='heartbeat').map(s=>s.hunted),[false]);
  }
  if(k==='outside'){
    const run=b.filter(t=>time(t)>=65.5&&t.witness.sound.some(s=>s.what==='run'));
    eq(run.length,8);assert(run.every(t=>t.witness.dist>rules.listener.hearRun));
  }
  if(k==='sprint'||k==='turn'){
    eq(v.phases.slice(0,2),[[3466,57.75,'entering',1],[3541,59,'hidden',1]]);
    eq(times(v,t=>t.events.some(e=>e.type==='giveup'&&e.who===who)),[69.5]);
  }
  if(k==='decoy'||k==='again')eq(times(v,t=>t.events.some(e=>e.type==='giveup'&&e.who===who)),[69]);
  if(k==='sneak')eq(time(q),v.result.tCatch);
  // Remove ONLY those four entries. The old sound stream includes heart,
  // breath, music, all other actors, the original awareness event and catch.
  let stripped=b;
  if(on&&promotion){
    stripped=b.slice();
    stripped[i]={...q,events:q.events.filter(e=>!notice(e)),sounds:q.sounds.filter(s=>!cue(s))};
  }
  verifyPath(k,v,stripped);
  const routed=dispatch(b,on?at:null);
  eq(routed.simultaneous,k==='sneak'&&on);
  if(stripped!==b)eq(dispatch(stripped,null).music,routed.music);
  return {k,from,at,promotion,warnings:events.filter(([,e])=>hunt(e)).length,updates,end,caught,steps:v.end[0],rules:b.length,
    beats:hash(b),saved:recordings(root,k,v,stripped),routed};
}

export async function run(before,root){
  const lab=await engine(),paths=routes(),seen=[];
  eq(Object.keys(paths),Object.keys(cases));
  for(const [k,rows] of Object.entries(paths)){
    const r=check(k,follow(lab,rows),before,root);
    console.log(JSON.stringify(r));seen.push(r);
  }
  const sum=k=>seen.reduce((n,t)=>n+t[k],0),saved=seen.flatMap(q=>q.saved);
  const stats={paths:seen.length,steps:sum('steps'),rules:sum('rules'),updates:sum('updates'),
    promotions:seen.filter(t=>t.promotion).length,warnings:sum('warnings'),saved:saved.length,
    recorded:saved.reduce((n,r)=>n+r.steps,0)};
  eq(stats,{paths:15,steps:61117,rules:4081,updates:56,promotions:7,warnings:before?3:10,
    saved:root?6:0,recorded:root?1615:0});
  console.log(JSON.stringify(stats));
  console.log(before?'R441: old control reproduced (missing warnings).':'R441: one warning per personal start; gameplay and other requests unchanged.');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),before=args[0]==='--before';
  if(before)args.shift();
  if(args.length){eq(args.length,2);eq(args[0],'--records');assert(args[1]);}
  await run(before,args[1]);
}
