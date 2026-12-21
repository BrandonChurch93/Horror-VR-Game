// R509. Rebuild a fresh game and feed it the controller tapes only.
// No eye pictures, no mutation of a step, creature, clock or result.
// node tools/lib/amphora-replay.mjs WALK SNEAK [FAST FAST204 FAST205]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,per,hash,sim,rules} from './listener-walk.mjs';
import {base} from './sarcophagus-route.mjs';
import {engine} from './egress-controls.mjs';
import {record} from './egress-read.mjs';
import {follow} from './dock-handoff.mjs';
import {modes,route} from './amphora-live.mjs';
import {ears} from './amphora-pair.mjs';

const eq=assert.deepEqual,plain=x=>JSON.parse(JSON.stringify(x));
const first=Math.ceil(base/per);
const leaf=b=>[b.step,b.rule,b.phase,b.awake,b.caught,b.events,b.holding,b.broken,
  b.witness.t,b.witness.mode,b.witness.node,b.witness.last,b.witness.player,b.witness.air,
  b.witness.heard,b.witness.hide,b.witness.at,b.witness.hidden,b.witness.entering,b.witness.sound,
  b.sounds.map(s=>[s.what,s.who,s.thing,s.pace,s.how,s.spot,s.why,s.job,s.kind])];

// As in egress-controls, the J7 stance straddles two navigation cells.
// Replay both from the title. Independently require the cell, exact
// sound source, graph range and guard coordinates on every disputed
// update. The only unequal source is the first quiet step at 114.75.
function stance(beats,seed,node){
  const n=sim.openNight(structuredClone(rules),null,seed,{tell:true}),rows=[];
  for(const [i,b] of beats.entries()){
    if(i>736)break;
    n.tick(structuredClone(b.input));
    if(i<459)continue;
    const c=n.C[2],w=b.witness;
    eq([n.t,n.P.node,c.dP,n.P.px,n.P.py,plain(n.sounds)],
      [w.t,node,w.dist,...w.guard,w.sound]);
    assert(Math.hypot(n.P.px-58.5,n.P.py-23.2)<1e-6);
    if(i===459)eq([n.t,w.sound],[114.75,[{node,r:2.5,loud:false,byPlayer:true,hide:-1,what:'sneak',self:true}]]);
    if(i<=528){
      const [music,heart]=b.sounds,far=+c.dP.toFixed(2),within=n.musicR(c);
      eq([music.what,music.near,heart.what,heart.near],
         ['music',[{who:'listener',far,within}],'heartbeat',+(1-far/within).toFixed(2)]);
    }
    rows.push([n.t,node,w.guard,w.dist,w.sound,b.sounds.slice(0,2)]);
  }
  eq(rows.length,278);
  return {node,first:rows[0][0],last:rows.at(-1)[0],updates:rows.length,hash:hash(rows)};
}

// Match controller-derived rule inputs, down to floats. As in R508,
// allow the small quaternion round trip on explicitly identified leaves,
// never on buttons, object / hide IDs, events, times or AI decisions.
export function compareBody(s,v,p){
  const a=plain(s.beats),errors={};
  eq([v.mode,v.commands,v.beats.length],[p.mode,s.commands,a.length]);
  function visit(x,y,path,i){
    if(x===y)return;
    if(x&&y&&typeof x==='object'&&typeof y==='object'){
      eq([Array.isArray(x),Object.keys(x).sort()],[Array.isArray(y),Object.keys(y).sort()]);
      for(const k of Object.keys(x))visit(x[k],y[k],path+'.'+k,i);
      return;
    }
    const jar=/^input\.throws\.0\.[xy]$/.test(path);
    if(jar)eq(i,131);
    else assert(['input.x','input.y','input.fx','input.fy','input.fup','input.fh'].includes(path),path);
    const d=Math.abs(x-y);assert(Number.isFinite(x)&&Number.isFinite(y)&&d<(jar?1.3e-7:1e-5),path+' '+i);
    const e=errors[path]??={count:0,max:0};e.count++;
    if(d>e.max)Object.assign(e,{max:d,decision:i});
  }
  eq(v.query.seed,1);
  const edge={offline:stance(a,1,4583),xr:stance(v.beats,1,4582),max:0};
  let body=0,flight=0,range=0;
  for(const [i,x] of a.entries()){
    const y=v.beats[i];
    visit(x.input,y.input,'input',i);
    const noSource=b=>leaf({...b,witness:{...b.witness,sound:[]}});
    const fields=i===459?noSource:leaf;
    eq(fields(x),fields(y),'rule or sound '+i);
    const distance=(a,b)=>Math.hypot(...a.map((q,j)=>q-b[j]));
    body=Math.max(body,distance(x.witness.guard,y.witness.guard));
    flight=Math.max(flight,distance(x.jar,y.jar));
    const delta=Math.abs(x.witness.dist-y.witness.dist);
    if(i>=459&&i<=736)edge.max=Math.max(edge.max,delta);
    else range=Math.max(range,delta);
  }
  assert(body<1e-5&&flight<2e-7&&range<1e-5);
  const q=v.log.at(-1).game;
  eq([s.end,s.result?.caughtBy??null],[[q.steps,v.final.t,q.phase,q.holding,q.torch],v.final.result?.caughtBy??null]);
  return {errors,body,flight,range,edge,decisions:hash(a.map(leaf)),browser:hash(v.beats.map(leaf)),ticks:a.length};
}
export function compare(s,v,p){
  const match=compareBody(s,v,p);
  const withoutPositions=({close,objects,...e})=>({...e,objects:objects.map(({post,...o})=>o)});
  const cues=ears(v,p);
  eq(withoutPositions(ears({beats:plain(s.beats)},p)),withoutPositions(cues));
  return {...match,alert:hash(cues)};
}

// One omitted squeeze on the walk, and two strokes either side of the
// predicted threshold given the walking grip's actual starting point.
// Keep all later packets, including the release, byte-for-byte identical.
function alternate(p,what){
  eq(p.mode,'slow');
  const rows=structuredClone(p.payload.rows);
  const i=p.timeline.findIndex(t=>t.k===p.request),first=i-12;
  eq([p.timeline[first].k,rows[i+1].left.buttons[1]],[p.grasp,0]);
  if(what==='open'){
    for(let j=first;j<=i;j++){
      eq(rows[j].left.buttons[1],1);rows[j].left.buttons[1]=0;
    }
  }else{
    assert([194,195].includes(what));
    const from=rows[first].left.pos,to=rows[i].left.pos;
    const distance=point=>Math.hypot(...point.map((x,j)=>x-from[j]))*1000;
    eq(Math.round(distance(to)),201);
    rows[i].left.pos=to.map((x,j)=>Math.fround(from[j]+(x-from[j])*what/distance(to)));
    assert(Math.abs(distance(rows[i].left.pos)-what)<.001);
  }
  const changed=rows.flatMap((row,j)=>hash(row)===hash(p.payload.rows[j])?[]:[p.timeline[j].k]);
  eq(changed,what==='open'?Array.from({length:13},(_,j)=>p.grasp+j):[p.request]);
  return {rows,changed};
}

export async function replay(dirs){
  assert([2,5].includes(dirs.length));
  const seen=new WeakSet(),records=[],tests=[];
  async function run(rows){
    const env=await engine();
    for(const name of ['case_door@J7','case_key@J7']){
      const object=env.api.propBody(name);assert(object&&!seen.has(object));seen.add(object);
    }
    const s=follow(env,rows);eq(hash(rows),s.commands);return s;
  }
  const flag=s=>s.beats.slice(first).filter(b=>b.input.hide>=0).map(b=>[b.step,b.input.hide]);
  const summary=s=>({commands:s.commands,inputs:s.inputs,track:s.track,rules:hash(s.beats),
    phases:s.phases.filter(x=>x[0]>base),end:s.end,issued:flag(s),caught:s.result?.caughtBy??null});
  let walking;
  for(const [i,dir] of dirs.entries()){
    const p=route(modes[i]),s=await run(p.payload.rows),{data:v,record:observations}=record(dir,'observations');
    const q={mode:p.mode,observations,...summary(s),match:compare(s,v,p)};
    if(!i)walking={p,s};
    records.push(q);console.log('Independent',JSON.stringify(q));
  }
  const {p,s}=walking,decision=p.startIn-1;
  const before=s=>hash(s.beats.filter(t=>t.step<decision));
  eq(flag(s),[[decision,16]]);
  for(const change of ['open',194,195]){
    const {rows,changed}=alternate(p,change),trial=await run(rows);
    const q={change,changed,...summary(trial),prefix:before(trial)};
    eq(before(trial),before(s));
    eq(q.issued,change===195?flag(s):[]);
    eq(q.end,[p.end,(p.end-1)/hz,change===195?'hidden':'free',-1,false]);
    if(change===195)eq(q.rules,hash(s.beats));
    const events=trial.beats.slice(first).flatMap(b=>b.events.map(e=>[b.witness.t,e.type,e.who??e.what??e.hide]));
    q.events=events;q.nearest=trial.beats.filter(b=>b.step>=decision).reduce((a,{witness:w})=>
      a&&a.dist<=w.dist?a:{t:w.t,dist:w.dist,heard:w.heard,mode:w.mode,hidden:w.hidden},null);
    tests.push(q);console.log('ChangedController',JSON.stringify(q));
  }
  eq(tests[0].rules,tests[1].rules);
  console.log('Replay',hash([records,tests]));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await replay(process.argv.slice(2));
