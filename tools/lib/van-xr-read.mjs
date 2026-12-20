// R493. Read a finished visit without a browser. Check what the headset
// actually supplied before comparing any game outcome to the older run.
// node tools/lib/van-xr-read.mjs GAME DIRECTORY sprint|run-walk [PAIR_LOG]
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,lstatSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {inspectBuild,breakerGame,vanProposal} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {schedule,query,eye,original} from './van-xr-route.mjs';
import {examine} from './van-xr-pixels.mjs';
import {hz,per,rules} from './listener-walk.mjs';

const eq=assert.deepEqual;
const ids=['statue','lamp','listener'];
const pair=v=>[v?.phase,v?.steps];
const source='VR sticks and hands';
const start={phase:'title',night:0};

export function assets(v,{site,files,summary}){
  const expected=v.mode==='right-new'?vanProposal:breakerGame;
  eq(summary.game,expected.game);
  eq([v.errors,v.failed,v.blocked],[[],[],[]]);
  eq([v.query,v.eye,v.served??v.script],[query,eye,expected.js]);
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  const count=new Map();
  for(const r of v.requests){
    const f=files.get(r.key);assert(f,r.key);
    const url=r.key==='index.html'?'/?'+new URLSearchParams(query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected,r.type,r.n,r.hash],[url,'GET',200,null,f.type,f.b.length,f.hash]);
    const n=(count.get(r.key)??0)+1;
    assert(n===1||(n===2&&/^assets\/sight-[-\w]+\.u8$/.test(r.key)),r.key);
    count.set(r.key,n);
  }
  const quest=k=>(!k.startsWith('statues/')||k==='statues/mammoth_play.glb')&&!k.startsWith('assets/bank-worker-');
  eq([...count.keys()].sort(),[...files.keys()].filter(quest).sort());
  eq(v.requests.filter(r=>r.key===site.asset).map(r=>r.hash),[expected.js]);
  return {responses:v.requests.length,distinct:count.size,twice:[...count].filter(([,n])=>n===2).map(([k])=>k)};
}

export function packets(v,route){
  eq(v.stop,null);
  eq([v.before,v.device],[start,'Meta Quest 3']);
  const {log,interruption:hit,shots}=v,{rows,after}=route.payload;
  const {first:f}=v;
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,1,0,0,null,'office',[],null]);
  const last=hit?.i??rows.length-1;
  assert(Number.isInteger(last)&&last>=3&&last<rows.length);
  const origin=log[2].clock;
  assert(Number.isSafeInteger(origin)&&origin>=hz);
  eq(log.slice(0,3).map(r=>[r.phase,r.clock-origin,r.game.steps]),[['title',-hz,0],['title',0,0],['night',0,0]]);
  const plan=[];
  if(hit){
    const batch=route.timeline[hit.i].k,a=hit.catch.steps;
    assert(Number.isInteger(a)&&a>=0&&a<rows[hit.i].n);
    eq([hit.phase,hit.clock,hit.step],[ 'caught',origin+batch,batch-a ]);
    const z=log[hit.i];
    eq(hit,{i:last,clock:z.clock,step:z.game.steps,phase:z.phase,t:z.t,result:z.result,catch:z.catch});
    eq([hit.t*hz+1,hit.result.endT,hit.result.caughtBy],[hit.step,hit.t,ids[hit.catch.who]]);
    let prev=a;
    for(const target of after)if(target>a){
      plan.push({n:target-prev,k:target});prev=target;
    }
  }else eq(hit,null);
  eq(log.length,last+1+plan.length);
  let count=log[0].count;
  assert(Number.isInteger(count)&&count>0);
  const wanted=[];
  for(const [i,r] of log.entries()){
    const extra=i>last?plan[i-last-1]:null;
    const at=extra?hit.step+extra.k:route.timeline[i].k;
    const ended=!!hit&&i>=last;
    const elapsed=ended?at-hit.step:null;
    const phase=i<2||elapsed>=3*hz?'title':ended?'caught':'night';
    const body=ended?hit.step:Math.max(at,0);
    const expected=extra?{...rows[last],n:extra.n}:rows[i];
    eq(r.controls,expected,'controller sample '+i);
    eq([r.i,r.phase,r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
      [extra?null:i,phase,source,'visible',true,2,2,'quest','right'],'headset '+i);
    eq([r.clock,r.game.steps,r.asked,r.nightSteps,r.count],[origin+at,body,body,body,count],'time '+i);
    if(i>=2){
      const ticks=body?Math.floor((body-1)/per)+1:0;
      // The terminating rules update ends the night before it advances
      // that counter. The body still consumes this one step.
      eq([r.rule,r.t],[ticks-Number(ended),Math.max(0,ticks-1)*rules.dt]);
      eq(r.actors.map(c=>c.id),ids);eq(r.jar.code,'N3');
      eq(r.result,ended?hit.result:null);
    }
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.black],
        [elapsed,hit.catch.who,hit.result.caughtBy,elapsed>Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz)]);
      eq(r.caught.since,+(elapsed/hz).toFixed(3));
    }else{eq(r.catch,null);assert(!r.caught);}
    if(!ended)eq(r.reports,[]);
    else{
      eq(r.reports,log[last].reports);eq(r.reports.length,1);
      const q=r.reports[0];eq([q.night,q.seed,q.endT,q.reason,q.caughtBy,q.win],[1,1,hit.t,'caught',hit.result.caughtBy,false]);
      if(phase==='title')eq(r.result,hit.result);
    }
    if(i>=3&&(ended||route.timeline[i]?.sample)){
      const label=extra?'end-'+elapsed:ended?'interrupted':'step-'+body;
      const frames=phase==='night'||(phase==='caught'&&!r.caught.black)?3:1;
      wanted.push([i,label,r.clock,body,frames]);count+=frames;
    }
    count++;
  }
  eq(shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length]),wanted,'retained checkpoints');
  const r=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [r.phase,r.rule,r.t,r.result,r.player,r.actors]);
  return {offset:origin,packets:last+1,after:plan.length,frames:wanted.reduce((n,t)=>n+t.at(-1),0),atEnd:r.clock,
    shots:wanted.length,interrupted:hit?{packet:hit.i,firstShown:hit.catch.steps,body:hit.step,ruleTime:hit.t,
      by:hit.result.caughtBy,report:r.reports[0].line}:null};
}

// All event times are from the body/rules boundary, never the nearest
// controller sample or the time at which a picture was encoded.
export function events(v){
  const {log,beats,interruption:hit}=v,last=log.at(-1),changes=[],prompts=[];
  eq(beats.length,Math.ceil(last.game.steps/per));
  for(const [i,b] of beats.entries()){
    const terminates=!!hit&&i===beats.length-1;
    eq([b.step,b.rule,b.witness.t],[i*per,i+1-Number(terminates),i*rules.dt]);
    eq(!!b.caught,terminates);
    assert(Array.isArray(b.events)&&Array.isArray(b.sounds)&&Array.isArray(b.witness.sound));
    if(terminates)eq(b.step+1,hit.step);
    if(b.events.length||b.input.hide>=0||b.input.throws.length||b.caught||
       b.witness.mode!==beats[i-1]?.witness.mode){
      changes.push({step:b.step,t:b.witness.t,mode:b.witness.mode,node:b.witness.node,last:b.witness.last,
        entering:b.witness.entering,hidden:b.witness.hidden,events:b.events,hide:b.input.hide,
        throws:b.input.throws,caught:b.caught});
    }
  }
  let pulses=0;
  for(const [i,r] of log.entries()){
    if(i<3)continue;
    eq(r.lines.join(' | ')||null,r.prompt);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2);
      for(const e of r.inside)assert(typeof e.whole==='boolean');
    }else eq([r.inside,r.board],[null,null]);
    if(r.cur?.code==='H2'||r.edge?.code==='H2'||r.pulses!==pulses){
      const q={step:r.game.steps,phase:r.game.phase,words:r.lines,inside:r.inside?.map(e=>e.whole)??null,
        fits:r.board?.fits??null,shown:r.edgeShown,near:r.near,mode:r.cur?.mode,held:r.cur?.held,pulses:r.pulses,
        last:r.last,holding:r.game.holding,squeeze:r.controls.left.buttons[1]};
      if(!prompts.length||digest({...prompts.at(-1),step:q.step})!==digest(q))prompts.push(q);
    }
    pulses=r.pulses;
  }
  const get=what=>beats.flatMap(b=>b.sounds.filter(a=>a.what===what).map(a=>[b.step,b.witness.t,a]));
  const chase=beats.filter(b=>b.witness.t>=55);
  const signature={inputs:digest(beats.map(b=>b.input)),rules:digest(chase.map(b=>b.witness))};
  const hand=log.find((r,i)=>r.pulses>0&&!log[i-1]?.pulses);
  const active=log.filter(r=>r.i!==null&&r.i>2);
  return {ticks:beats.length,signature,landings:get('landed'),hides:get('in hiding'),hand:hand?.game.steps??null,
    changes,prompts,end:pair(active.at(-1).game),lastRuleTime:last.t,
    consequence:hit?[hit.result.reason,hit.result.caughtBy,beats.at(-1).caught]:null};
}

export function prior(w,control){
  if(!control)return null;
  const {inputs,rules,hand,stop,outcome}=control.release;
  const checks={inputs:inputs===w.signature.inputs,listener:rules===w.signature.rules,hand:hand===w.hand,
    end:stop===w.lastRuleTime,result:digest(outcome)===digest(w.consequence)};
  return {checks,agrees:Object.values(checks).every(Boolean)};
}

function get(dir,name){
  const path=join(dir,name+'.json.gz');
  eq(realpathSync(path),resolve(path));assert(lstatSync(path).isFile());
  const bytes=read(path);
  return {value:JSON.parse(gunzipSync(bytes)),sha:sha(bytes)};
}

export async function inspect(game,dir,mode,file){
  const route=schedule(mode),saved=get(dir,'visit'),early=get(dir,'observations');
  const v=saved.value;
  const clean=s=>({...s,frames:s.frames.map(({image,...f})=>f)});
  eq({...v,shots:v.shots.map(clean)},early.value,'metadata changed during compression');
  eq([v.mode,v.tape,v.commands,v.script],[mode,route.tape,route.commands,breakerGame.js]);
  eq(v.iwer,sha(read('node_modules/iwer/build/iwer.min.js')));
  eq(v.iwer,'954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844');
  assert(v.card&&v.version);
  const pkg=inspectBuild(game);
  try{
    eq([pkg.summary,v.summary.game],[v.summary,breakerGame.game]);
    const network=assets(v,pkg),timing=packets(v,route),path=events(v);
    const photos=await examine(v,dir);
    const compared=prior(path,file?original(file).find(r=>r.name===mode):null);
    const report={mode,record:saved.sha,observations:early.sha,summary:v.summary,
      version:v.version,card:v.card,network,timing,path,photos,compared};
    return report;
  }finally{pkg.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [game,dir,mode,file,...rest]=process.argv.slice(2);assert(game&&dir&&mode&&!rest.length);
  const report=await inspect(game,dir,mode,file);
  console.log(JSON.stringify(report));
  if(report.compared&&!report.compared.agrees)process.exitCode=2;
}
