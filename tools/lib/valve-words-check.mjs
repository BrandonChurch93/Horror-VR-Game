// R402a. Use the two actual source files from a reviewed Git revision without
// merging them. A body intent here is not a tracked grip, a click or a draw.
// Run from the build checkout with Node 20: node tools/lib/valve-words-check.mjs <commit>
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {createHash} from 'node:crypto';
import {loadWorld} from './world-node.mjs';
import {createSim} from '../../src/sim/night.js';
import {openSession} from '../../src/game/session.js';
import {BODY_HZ, BODY_PER_RULE, RULES_DT} from '../../src/core/time.js';

const [ref,...more]=process.argv.slice(2);
const base='68c7803ebc7179a281dc82d66d9046e33608d91c';
assert(/^[0-9a-f]{40}$/.test(ref) && !more.length);
const get=(id,p)=>execFileSync('git',['show',id+':'+p],{maxBuffer:8e6});
const eq=assert.deepEqual;
const root=new URL('../../',import.meta.url);
const files=['src/core/time.js','src/game/body.js','src/game/input.js'];
const unchanged=['config/rules.json','data/map.json','src/game/session.js','src/sim/night.js','src/sim/paths.js',files[0]];
for(const name of unchanged) {
  const b=get(base,name);eq(get(ref,name),b,name);eq(readFileSync(new URL(name,root)),b,name);
}
const sources={},url=(id,p)=>new URL('./.r402-read/'+id+'/'+p,import.meta.url).href;
for(const id of [base,ref])for(const name of files)sources[url(id,name)]=get(id,name).toString();
// These are the complete module sources. Resolve only this small closed graph;
// the literal relative imports inside the two modules are unmodified.
register('data:text/javascript,'+encodeURIComponent([
  'let table; export function initialize(data){table=data}',
  'export function resolve(path,c,next){',
  ' const u=Object.hasOwn(table,c.parentURL)?new URL(path,c.parentURL).href:path;',
  ' if(Object.hasOwn(table,u))return {url:u,shortCircuit:true};',
  ' if(Object.hasOwn(table,c.parentURL))throw Error("unexpected import "+u);',
  ' return next(path,c);}',
  'export function load(u,c,next){return Object.hasOwn(table,u)?',
  ' {format:"module",source:table[u],shortCircuit:true}:next(u,c)}'
].join('\n')),{data:sources});
const read=p=>readFileSync(new URL(p,root));
const map=JSON.parse(read('data/map.json')),rules=JSON.parse(read('config/rules.json'));
const W=loadWorld(new URL('data',root).pathname,{losTable:false,keep:1500});
const sim=createSim(W), nav=W.nav, free=new Uint8Array(read('data/free.u8'));
const a=map.jobs.find(j=>j.code==='J4'), old=a.fix, now='Turn the wheel valve shut';
eq([map.jobs.length,old,a.secs,a.loud],[12,now+' with both hands',6,true]);
const modes=['keys','keys, drag','headset','headset, flashlight left','hand left','hand right','change source'];
// Isolate the fault's time from a pursuit in this measurement. No on-disk rules
// changed. Real session, simulator, job, use/hold, pause and completion.
const initial=structuredClone(rules);
rules.wakes=rules.wakes.map(()=>initial.night+1);
rules.jobs.times=nav.jobs.map((_,i)=>2+i);rules.jobs.jitter=0;
const tickCount=a.secs/RULES_DT;
async function run(id){
  const {makeBody}=await import(url(id,files[1]));
  const {WORDS,blankIntent,fixWords}=await import(url(id,files[2]));
  const next=id!==base;
  const build=()=>makeBody({nav,map,free,sight:W.sight,rules});
  const jobs=build().jobs;eq(jobs.length,map.jobs.length);
  for(const m of map.jobs){
    const j=jobs.find(o=>o.code===m.code);
    eq([j.what,j.secs,j.fix],[m.what,m.secs,next&&m.code==='J4'?now:m.fix]);
    if(next)eq(fixWords(m.code,undefined),m.code==='J4'?now:'Fix it');
  }
  const text=next?now:old, records=[], notes=[];
  for(const route of modes) {
    const b=build(),s=b.state,lines=[],trace=[];
    let held=false,mode,byHand,key,message,spent=0,loud=0,step=0;
    function take(name){
      mode=name;byHand=name.startsWith('hand ');key=name.startsWith('keys');
      const kind=byHand?(mode==='hand left'?'headset':'headset, flashlight left'):mode;
      message=WORDS[kind];assert(message);b.words(message,byHand?code=>code==='J4':null);
    }
    take(route==='change source'?'keys':route);
    const source={read:()=>({...blankIntent(),keep:key,use:held})};
    const game=openSession({sim,nav,map,rules,seed:1,body:b,source});
    for(let i=0;i<15*BODY_HZ;i++)game.step();
    const j=game.night.jobs.find(o=>o.code==='J4');
    assert(j && j.fixedAt<0 && j.loud && j.prog===0);eq(j.secs,a.secs);
    assert(b.put(a.x,a.y,a.wx,a.wy,1.25));
    game.onStep((sounds,told)=>{
      const count=sounds.filter(e=>e.what==='fixing'&&e.job===j.code&&e.loud).length;
      eq(count,Number(j.prog>spent));loud+=count;
      if(j.prog>spent)eq(j.prog-spent,RULES_DT);
      spent=j.prog;
    });
    function sample(use,n){
      held=use;
      for(let i=0;i<n;i++){
        game.step();step++;
        assert(!game.over);
        if(j.fixedAt<0){
          eq(s.focus?.o.code,j.code);
          const prefix=byHand?'':(key&&held?message.keep:message.hold)+': ';
          eq(s.prompt,prefix+text+' ('+(j.secs-j.prog).toFixed(1)+' s)');
          assert(s.prompt.length>0);
        } else {
          assert(s.focus?.o.code!==j.code && !s.prompt.includes('valve') && !s.prompt.includes('0.0 s'));
        }
        const line=s.prompt.replace(old,now);
        trace.push([step,mode,held,j.prog,j.fixedAt,s.focus?.o.code,line]);
        if(lines.at(-1)!==line)lines.push(line);
      }
    }
    sample(false,BODY_PER_RULE);
    eq(spent,0);
    sample(true,BODY_HZ*3+1);eq(spent,a.secs/2);
    sample(false,BODY_HZ);eq(spent,a.secs/2);
    const pause=lines.at(-1);
    if(route==='change source'){
      take('hand right');sample(false,BODY_PER_RULE);take('headset');sample(false,BODY_PER_RULE);
      take('keys, drag');sample(false,BODY_PER_RULE);take('hand left');
    }
    eq(spent,a.secs/2);
    sample(true,BODY_HZ*3);eq(j.prog,a.secs);assert(j.fixedAt>=0);
    sample(false,BODY_PER_RULE);eq(loud,tickCount);
    eq(game.story.filter(e=>e.type==='fixed'&&e.job==='J4').length,1);
    const progress=new Set(trace.filter(r=>r[4]<0).map(r=>r[3]));
    eq(progress.size,tickCount);eq(Math.max(...progress),j.secs-RULES_DT);
    records.push({route,trace,inputs:game.inputs,events:game.story,loud});
    notes.push({route,focus:lines[0],pause,final:lines.at(-1),steps:step,loud});
  }
  return {records,notes,jobs:jobs.map(j=>({...j,fix:j.fix.replace(old,now)}))};
}
const before=await run(base),after=await run(ref);
eq(after,before);
const digest=createHash('sha256').update(JSON.stringify(after)).digest('hex');
console.log('R402a fixture',base,ref);
for(const n of after.notes)console.log(JSON.stringify(n));
console.log('R402a paired input and events',after.jobs.length,'jobs',after.records.length,'routes',
  after.notes.reduce((a,b)=>a+b.steps,0),'steps per version',digest);
console.log('No controller, drawing, pursuit or real Quest claim.');
