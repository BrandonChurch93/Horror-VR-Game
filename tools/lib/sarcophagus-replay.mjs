// R508. Independent controller-to-rules replay, two missing actions
// and a pull just short of entry. Not a rendered view or a Quest test.
// node tools/lib/sarcophagus-replay.mjs [DASH HUSH]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,per,hz,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {engine} from './egress-controls.mjs';
import {follow} from './dock-handoff.mjs';
import {record} from './egress-read.mjs';
import {paired,count,base} from './sarcophagus-route.mjs';

const eq=assert.deepEqual,plain=x=>JSON.parse(JSON.stringify(x));
const first=Math.ceil(base/per);
const stamp=q=>({commands:q.commands,inputs:q.inputs,track:q.track,rules:hash(q.beats),
  ticks:q.beats.length,phases:q.phases,end:q.end,caught:q.result?.caughtBy??null});
const extract=b=>[b.step,b.rule,b.phase,b.awake,b.caught,b.events,b.holding,b.broken,
  b.witness.t,b.witness.mode,b.witness.node,b.witness.last,b.witness.player,
  b.witness.heard,b.witness.hide,b.witness.at,b.witness.hidden,b.witness.entering,
  b.sounds.map(s=>[s.what,s.who??null])];

export function hearing(beats,pace){
  const foot=[],stepCue=[],noise=[],heard=[],events=[];
  const dash=pace==='run';
  for(const b of beats.slice(first)){
    const {witness:w}=b;
    if(w.heard===w.t)heard.push(w.t);
    for(const s of w.sound){
      if(s.self){
        eq([s.what,s.byPlayer,s.loud,s.hide,s.r],
          [pace,true,dash,-1,dash?rules.listener.hearRun:rules.listener.hearSneak]);
        foot.push(w.t);
      }else noise.push([w.t,s]);
    }
    for(const s of b.sounds){
      if(s.what==='steps')stepCue.push(w.t);
      if(['hunt starts','sting'].includes(s.what)&&s.who==='listener')events.push([w.t,s.what]);
    }
  }
  eq(stepCue,foot);
  eq(heard,dash?foot:[]);
  eq(foot[0],124.25);
  if(dash){
    eq(foot,[124.25,124.5,124.75,125]);eq(noise,[]);
    eq(events.map(r=>r[1]).sort(),['hunt starts','sting']);assert(events.every(r=>r[0]===foot[0]));
  }else{
    eq(events,[]);
    eq(noise.map(([t,s])=>[t,s.hide,s.byPlayer,s.r]),[[139,16,true,rules.noise.hideEntry]]);
    assert(beats.slice(first).every(b=>b.witness.mode==='patrol'&&!b.witness.player&&b.witness.heard===34.25));
  }
  return {foot:foot.length,start:foot[0],through:foot.at(-1),heard,events,noise};
}

// Never compare rounded camera positions to a navigational distance.
// The exact replay of those distances is in night() on browser inputs.
// Here compare every controller-derived input leaf, AI decisions, event
// sequence, lifecycle, carried object and cue identities. A Float32
// round trip can affect positions, not a click, cue, event or result.
export function compare(s,v){
  const inner=plain(s.beats),delta={};
  eq([v.commands,inner.length],[s.commands,v.beats.length]);
  function check(x,y,key,i){
    if(x===y)return;
    if(x&&y&&typeof x==='object'&&typeof y==='object'){
      eq(Array.isArray(x),Array.isArray(y));eq(Object.keys(x).sort(),Object.keys(y).sort());
      for(const k of Object.keys(x))check(x[k],y[k],key+'.'+k,i);
      return;
    }
    const jar=/^input\.throws\.0\.[xy]$/.test(key);
    if(jar)eq(i,131);
    else assert(['input.x','input.y','input.fx','input.fy','input.fup','input.fh'].includes(key),key+' '+i);
    const error=Math.abs(x-y);
    assert(Number.isFinite(x)&&Number.isFinite(y)&&error<(jar?1.3e-7:1e-5),key+' '+i+': '+x+' / '+y);
    const d=delta[key]??={count:0,max:0};
    d.count++;if(error>d.max)Object.assign(d,{max:error,i});
  }
  for(const [i,a] of inner.entries()){
    const b=v.beats[i];
    check(a.input,b.input,'input',i);
    eq(extract(a),extract(b),'decision, event or cue mismatch at '+i);
    const distance=Math.hypot(...a.witness.guard.map((x,k)=>x-b.witness.guard[k]));
    assert(distance<1e-5,'different body at rule '+i);
    const jar=Math.hypot(...a.jar.map((x,k)=>x-b.jar[k]));
    assert(jar<2e-7,'different jar at rule '+i);
  }
  eq(hash(v.log.slice(0,count).map(r=>r.controls)),'b8f60a98d316d41fc921783d11ee5dcecf5d1efe24d7bbc801e7122990de3ac2');
  eq(s.end,[v.log.at(-1).game.steps,v.final.t,v.log.at(-1).game.phase,v.log.at(-1).game.holding,
    v.log.at(-1).game.torch]);
  eq(s.result?.caughtBy??null,v.final.result?.caughtBy??null);
  eq(hearing(inner,v.mode==='dash'?'run':'sneak'),hearing(v.beats,v.mode==='dash'?'run':'sneak'));
  return {delta,decisions:hash(inner.map(extract)),inputs:hash(v.beats.map(b=>b.input))};
}

// Open: let the palm travel but never squeeze. Still: keep the squeeze
// but hold the palm at the grip. Short: alter only the last held pose,
// not the release, the earlier arc or any game-side distance.
export function remove(p,what){
  eq(p.mode,'hush');assert(['open','still','short'].includes(what));
  const rows=structuredClone(p.payload.rows),open=what==='open',short=what==='short';
  const grip=p.timeline.findIndex(q=>q.k===p.grasp);
  const origin=rows[grip].left.pos,changed=[];
  const extension=r=>Math.hypot(...r.left.pos.map((x,j)=>x-origin[j]));
  const last=p.timeline.findIndex(q=>q.k===p.request);
  const reach=extension(rows[last]),stop=XR.way.pull-.001;
  eq(XR.way.pull,.2);assert(Math.abs(reach-XR.way.pull-.001)<1e-6);
  for(const [i,r] of rows.entries()){
    const k=p.timeline[i].k;
    if(k<p.grasp||k>p.request)continue;
    eq([r.n,r.left.buttons[1]],[1,1]);
    if(open)r.left.buttons[1]=0;
    else{
      eq(r.left.rot,rows[grip].left.rot);eq(r.head,rows[grip].head);
      if(!short)r.left.pos=structuredClone(origin);
      else if(i===last){
        r.left.pos=r.left.pos.map((x,j)=>Math.fround(origin[j]+(x-origin[j])*stop/reach));
        assert(Math.abs(extension(r)-stop)<1e-6);
      }else assert(extension(r)<stop);
    }
    if(hash(r)!==hash(p.payload.rows[i]))changed.push(k);
  }
  eq([changed.length,changed[0],changed.at(-1)],short?[1,p.request,p.request]:[open?13:12,p.grasp+Number(!open),p.request]);
  const span=extension(rows[last]);
  assert(Math.abs(span-(short?stop:open?reach:0))<1e-6);
  return {rows,changed,span};
}

export async function replay(dirs=[]){
  assert(!dirs.length||dirs.length===2);
  const [a,b]=paired(),seen=new WeakSet();
  async function run(rows){
    // The GLB pivots move, so use fresh bodies even when every input
    // before the pull is identical. Never reuse a repaired case.
    const env=await engine();
    for(const name of ['case_door@J7','case_key@J7']){
      const mesh=env.api.propBody(name);assert(mesh&&!seen.has(mesh));seen.add(mesh);
    }
    const s=follow(env,rows);eq(hash(rows),s.commands);return s;
  }
  const out={},real=[];
  for(const [i,p] of [a,b].entries()){
    const s=await run(p.payload.rows);real.push(s);
    eq(s.commands,p.commands);
    const proof=out[p.mode]={...stamp(s),hearing:hearing(s.beats,p.pace)};
    eq(proof.end,i?[b.end,144,'hidden',-1,false]:[7501,125,'free',-1,false]);
    eq(proof.caught,i?null:'listener');
    if(dirs.length){
      const visit=record(dirs[i],'observations');eq(visit.data.mode,p.mode);
      proof.observations=visit.record;proof.match=compare(s,visit.data);
    }
    console.log('Body',p.mode,JSON.stringify(proof));
  }
  eq(hash(real[0].beats.slice(0,first)),hash(real[1].beats.slice(0,first)));
  const through=b.begin-1;eq(through%per,0);
  const same=q=>hash(q.beats.filter(r=>r.step<through));
  const at=q=>q.beats.filter(r=>r.step>=base&&r.input.hide>=0).map(r=>[r.step,r.input.hide]);
  eq(at(real[1]),[[through,16]]);
  for(const what of ['open','still','short']){
    const {rows,changed,span}=remove(b,what),s=await run(rows);
    eq(same(s),same(real[1]));eq(at(s),[]);
    eq(s.end,[b.end,(b.end-1)/hz,'free',-1,false]);
    eq(s.beats.slice(first).flatMap(r=>r.events.filter(e=>e.type==='hide'||e.type==='caught')),[]);
    eq(s.phases,real[1].phases.filter(([k])=>k<base));
    eq(s.beats.at(-1).witness.hidden,-1);
    const result=out[what]={...stamp(s),changed,span,common:same(s),requests:at(s)};
    console.log('Missing',what,JSON.stringify(result));
  }
  for(const q of [out.still,out.short]){
    eq(q.rules,out.open.rules);eq(q.track,out.open.track);
  }
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const result=await replay(process.argv.slice(2));
  console.log('Replayed',hash(result));
}
