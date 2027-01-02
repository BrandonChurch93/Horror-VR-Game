// Lead, QA 15. Nine nights, not nine animations. Use only ordinary inputs.
// From the repository root: node tools/lib/catch-routes.mjs
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {openSession} from '../../src/game/session.js';
import {makeBody} from '../../src/game/body.js';
import {PLAY} from '../../src/audio/table.js';
import {N} from '../../src/audio/numbers.js';
import {makeBank} from '../../src/audio/bank.js';
import {TAKES} from '../../src/audio/takes.js';
import {hz,per,active,nav,rules,map,sim,world,pathTo,look,program,foot,plain,hash,sha} from './listener-walk.mjs';
export {hz,per,active,rules,map,foot,plain,hash,sha};

export const cfg=JSON.parse(readFileSync('config/showcase.json'));
export const cast=['statue','lamp','listener'],C=rules.stage.catch;
export const seeds=Array.from({length:cfg.units.catches.length},(_,i)=>4+i);
export const keySteps={cut:(C.turn+C.face)*hz,return:(C.turn+C.face+C.black)*hz};
const free=new Uint8Array(readFileSync('data/free.u8'));
const bank=makeBank(); // Names only. Do not obtain, synthesize or load any sample.
assert.deepEqual(map.creatures.map(a=>a.id),cast);
assert.deepEqual([hz,per,keySteps.cut,keySteps.return,seeds.length],[60,15,84,180,9]);
export const hitTime=who=>+(C.turn*.5+C.face*(who==='statue'?C.gutter:C.lunge)).toFixed(3);

export function inventory(){
  const manifest=readFileSync(cfg.keys.manifest,'utf8').trim().split('\n');
  const kept=readdirSync('src/audio/kept').filter(k=>k.endsWith('.wav'));
  assert.equal(bank.count(),0);
  return cast.map((who,i)=>{
    const targets=cfg.units.catches.slice(i*3,i*3+3);
    const hashes=targets.map(name=>{
      const dig=sha(readFileSync(cfg.keys.catches+name+'.png'));
      assert(manifest.includes(dig+'  ./catches/'+name+'.png'));return dig;
    });
    const key='creature.'+who+'.scream';
    const plans=TAKES.filter(t=>t.replaces?.includes(key)).map(t=>t.id);
    const names=bank.names.filter(n=>n.startsWith(key)).sort();
    assert.deepEqual(plans,[1,2,3].map(n=>who+'.scream.'+n));
    assert.deepEqual(names,[key]);assert(bank.has('catch.hit'));
    return {who,targets,hashes,plans,names,files:kept.filter(k=>k.startsWith(key)||k.startsWith('catch.hit'))};
  });
}

// Call the same handlers as src/audio/core.js for the two catch messages in
// their actual order. The origin is the nominal start of their rules batch.
// This is NOT an AudioContext, output waveform, or a measurement of audibility.
export function routeSound(events,who){
  assert.deepEqual(events,[{what:'scream',who},{what:'catch hit',who,after:hitTime(who)}]);
  const calls=[],e={};
  for(const name of ['shot','end','setBus'])e[name]=(...a)=>calls.push([name,...a]);
  const c={e,when:0,mem:{}};
  for(const event of events)PLAY[event.what](c,event);
  assert(c.over&&c.mem.hushed);
  const shots=calls.filter(a=>a[0]==='shot').map(([,key,{bus,when}])=>[key,bus,when]);
  assert.deepEqual(shots,[['creature.'+who+'.scream','creatures',N.scream.clear],['catch.hit','creatures',hitTime(who)]]);
  assert(shots.every(([key])=>bank.has(key))&&shots[0][2]<shots[1][2]&&shots[1][2]<C.turn+C.face);
  assert.equal(bank.count(),0);
  return {calls,shots};
}

export function script(seed){
  assert(seeds.includes(seed));
  const i=sim.openNight(rules,null,seed).order[0],who=cast[i];
  // The night decides the first wake. The test picks where to walk, not who wakes.
  const point=[[13.9,33.9],[9,3.2],[25.8,4.9]][i];
  const plan=pathTo(point),node=nav.creatures[i].node;
  plan.seed=seed;plan.end=active+9*hz;
  const toward=i===2?[24.65,4.5]:[nav.x[node],nav.y[node]];
  const after=point.slice();
  if(i===2){
    const half=18;
    after[0]+=2*half*rules.player.run/hz;
    plan.moves.push([active-half,active+half,1,0,'run']);
  }
  look(plan,plan.arrive+1,after,toward,hz,[.14,-.04,-.23][i]);
  if(i===0)plan.off=active-hz;
  return {plan,i,who,after,seq:program(plan)};
}

// Plain observers also run in the compiled game. Keep every catch request,
// not just the last one, and count every step taken from the office.
export function listen(cues,told,s){
  const n=s.night,c=n.C[n.order[0]];
  return [s.body.state.steps,n.t,c.id,c.awake,c.mode,n.posOf(c),
    told.filter(e=>e.type==='caught'),cues.filter(e=>e.what==='scream'||e.what==='catch hit')];
}
export function fromLogs({feet,rows},who){
  assert(feet.length>0&&rows.length>0);
  assert(feet.every((r,j)=>r[0]===j&&r[4]==='free'));
  assert.deepEqual(feet[0].slice(1,3),[map.start.x,map.start.y]);
  assert(rows.every(([k,t,id],j)=>k===j*per&&t===j*rules.dt&&id===who));
  assert.equal(rows.at(-1)[0]+1,feet.length);
  assert.deepEqual(rows.flatMap(r=>r[6]),[{type:'caught',who}]);
  assert.deepEqual(rows.at(-1)[6],[{type:'caught',who}]);
  const messages=rows.flatMap(r=>r[7]);assert.deepEqual(messages,rows.at(-1)[7]);
  const {shots,calls}=routeSound(messages,who);
  return {body:feet.length,batches:rows.length,wake:rows.find(r=>r[3])[1],
    caught:rows.at(-1)[1],messages,shots,calls};
}

export function reference(seed){
  const {plan,i,who,after,seq}=script(seed),feet=[],rows=[];
  const body=makeBody({nav,sight:world.sight,map,rules,free}),b=body.state;
  const source={read(s){feet.push(foot(s));return seq[s.steps];}};
  const session=openSession({map,nav,sim,body,rules,seed,source});
  session.onStep((c,t,s)=>rows.push(listen(c,t,s)));
  let distance=0;
  while(!session.over&&b.steps<plan.end){
    const x=b.x,z=b.z;
    session.step();
    if(b.steps===plan.arrive)assert(Math.hypot(b.x-plan.at[0],b.z-plan.at[1])<1e-6);
    const ds=Math.hypot(b.x-x,b.z-z);
    assert(ds<=rules.player.run/hz+1e-6);
    distance+=ds;
  }
  const end=session.state(),trace=plain({feet,rows});
  assert.equal(end.result?.reason,'caught');
  assert.equal(end.result.caughtBy,who);
  assert.equal(session.catchRoom,map.rooms.find(r=>r.id===end.player.room).name);
  assert(Math.hypot(b.x-after[0],b.z-after[1])<1e-6);
  const log=fromLogs(trace,who),steps=log.body;
  assert.equal(log.caught,end.t);
  assert.equal(log.wake,rules.wakes[0]+rules.wakeWait);
  const meta={seed,who,room:end.player.room,clock:end.clock,order:end.order,plan,
    distance:+distance.toFixed(6),commands:hash(seq.slice(0,steps)),trace:hash(trace),...log};
  return {meta,trace,seq:seq.slice(0,steps),i};
}

export function times(who){
  const hit=Math.ceil(hitTime(who)*hz),b=keySteps.cut,a=keySteps.return;
  // Sample either side of impact, the picture cut and the title. Read the
  // discrete rules and the interpolated picture separately. The first frame
  // of the cut at alpha 0.5 can still have a false whole-step black flag.
  return [...new Set([-2*per,-per,-1,0,2,6,12,18,hit-2,hit-1,hit,hit+3,60,
    b-1,b,b+1,a-1,a,a+1])].sort((x,y)=>x-y);
}
export function planAll(){
  const inv=inventory(),visits=seeds.map(reference);
  for(const {who} of inv){
    const group=visits.map(v=>v.meta).filter(m=>m.who===who);
    assert.equal(group.length,3);
    for(const k of ['commands','body','batches','caught','room','distance','messages','shots'])
      assert.equal(new Set(group.map(g=>hash(g[k]))).size,1,k);
  }
  assert.equal(new Set(inv.flatMap(x=>x.hashes)).size,9);
  return {inv,visits};
}
if(fileURLToPath(import.meta.url)===resolve(process.argv[1]??'')){
  const {inv,visits}=planAll();
  for(const item of inv)console.log(item.who,item.targets,item.plans,item.names,'kept',item.files);
  for(const {meta:m} of visits)console.log('start',m.seed,m.room,m.distance,'m',m.body,m.batches,m.caught,m.who,m.commands,JSON.stringify(m.shots));
  console.log('metadata',hash(visits.map(v=>v.meta)),'audio samples made',bank.count());
}
