// R605. The controller planner by itself does not load the loose J1
// mesh, so it tests the fallback lever. Replay the same two tapes with
// the installed breaker_lever@J1. Sample the live grip and each rule
// callback independently. No picture, no sound output, no game writes.
// node tools/lib/trolley-repair-check.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Texture,TextureLoader} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {hash,sha,per,dt,hz,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {plans} from './trolley-leave.mjs';
import {from} from './trolley-breaker.mjs';
import {repair,lever} from './trolley-repair.mjs';
import {run} from './trolley-pass-play.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(5);
const part='breaker_lever@J1',asset=JSON.parse(read('data/props.json')).breaker_lever;
const first=[lever.x,lever.low,lever.z],end=[lever.x,lever.top,lever.z];
const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const fault='J1';

// A forward-facing contrast for the same route. Keep the original stick
// turn. Walk the first step and click once on the second, then halve
// cumulative travel time, not each leg separately. An odd-length leg can
// end one walking step early or late. Measure the actual drift at every
// corner. The entire reach and lift following the stop stay untouched.
export function rush(walk){
  const {settled,corner9}=walk.labels;
  eq([hash(walk.rows),settled,corner9,rules.player.run/rules.player.walk],
     ['84479ea451987f5b4f30bc60456511f3e94939e702c749a68c0f42a5ce3744ec',6386,7333,2]);
  const rows=[],timeline=[],labels={};
  let k=0;
  function add(q,label){
    k+=q.n;timeline.push({i:rows.length,k,label});rows.push(q);
    if(label){assert(!(label in labels));labels[label]=k;}
  }
  for(const {i,k:step,label} of walk.timeline){
    const r=walk.rows[i];
    if(step<=settled){rows.push(r);timeline.push(walk.timeline[i]);if(label)labels[label]=step;k=step;continue;}
    if(step>corner9){add(r,label);continue;}
    const goal=settled+Math.ceil((step-settled)/2);
    if(k===settled){
      add({...r,n:1},'firstStride');
      const q=structuredClone(r);q.n=1;q.left.buttons[3]=1;add(q,'runClick');
    }
    assert(goal>k);add({...r,n:goal-k},label);
  }
  eq([labels.runClick,labels.corner9,labels.doneLever],[settled+2,6860,7300]);
  eq(rows.slice(-walk.rows.filter((q,i)=>walk.timeline[i].k>corner9).length),walk.rows.slice(walk.timeline.findIndex(q=>q.k>corner9)));
  const {corners,ends,...common}=walk; // Those predictions describe the walk only.
  return {...common,rows,timeline,labels,commands:hash(rows),opts:{...walk.opts,until:k}};
}

// Use the game's normal GLB loader and surface conventions, apart
// from texture decoding. Start with a newly placed mesh on each tape.
async function load(api){
  const root='https://fixture.invalid/',raw=read('public/'+asset.file);
  eq(sha(raw),asset.sha256);
  const {fetch,ProgressEvent}=globalThis,proto=TextureLoader.prototype,restore=proto.loadAsync;
  let requests=0;
  try{
    globalThis.fetch=async r=>{eq(r.url,root+asset.file);requests++;return new Response(raw);};
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o,{type});}};
    proto.loadAsync=async()=>new Texture();
    const models=await api.loadProps({breaker_lever:asset},root);
    eq([requests,models.ids,models.standIns],[1,['breaker_lever'],[]]);
    const b=api.propBody(part);eq(b.parent,models.group);
    eq(b.position.toArray(),[59.74,1.25,2.6]);
    return models;
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=restore;}
}

function trace(api,p,models){
  const rows=[],poses=[],grabs=[];
  const makeFix=opts=>{
    const fix=api.makeFix(opts);
    if(models)opts.scene.add(models.group);
    const piece=()=>{
      const f=fix.state().pieces[fault];
      eq([f.real,f.drawn,f.kind],[!!models,!models,'lever']);
      if(models)eq([f.body,f.told],[part,true]);
      return f;
    };
    return {...fix,frame(args){
      fix.frame(args);
      const k=opts.game.body.state.steps;
      if(k<p.labels.corner9)return;
      const f=piece();
      poses.push({k,handle:f.handle,progress:f.local,broken:f.broken,target:f.target});
    },step(b,h,flags){
      const k=b.steps+1,used=fix.step(b,h,flags);
      if(k<p.labels.corner9||b.focus?.o?.code!==fault)return used;
      const f=piece(),hand=h.left.grip;
      eq(used,f.held&&f.under<=XR.fix.slack);
      assert(Math.abs(f.under-(f.handle[1]-hand[1]))<1e-8);
      if(flags.closed)grabs.push(k);
      rows.push({k,closed:flags.closed,grip:flags.grab,hand:[...hand],held:f.held,use:used,
        handle:f.handle,far:f.far,off:f.off,under:f.under,takes:f.takes,lets:f.lets});
      return used;
    }};
  };
  const x=run({...api,makeFix},p);
  const {steps,beats,summary:s}=x;
  assert(rows.length&&poses.length);
  eq(grabs,p.grab?[p.labels.reachLever+1]:[]);
  const take=rows.find(q=>q.k===p.labels.reachLever+1);
  eq([take.held,take.use],[p.grab,p.grab]);assert(take.far<XR.fix.grip);
  if(models)assert(dist(take.handle,first)<1e-5);
  for(const q of rows)eq(steps[q.k-1][9],q.use);
  const span=rows.filter(q=>q.grip&&q.held),pauses=span.filter(q=>!q.use);
  const events=x.events.filter(e=>e.step>=from);
  // Body.human forwards the final step's intent, not a majority
  // vote over the previous fifteen. Check even the unpaid ticks.
  const seen=beats.filter(q=>q.step>=take.k).map(q=>{
    const group=steps.slice(q.step-per,q.step);
    eq(group.length,per);
    const used=group.filter(r=>r[9]).length;
    const did=group.at(-1)[9];
    eq(q.input.fix,did?0:-1);
    const done=q.sounds.some(e=>e.what==='fault fixed'&&e.job===fault);
    eq(done,q.events.some(e=>e.type==='fixed'&&e.job===fault));
    return [q.step,q.t,used,done?'fixed':did?'working':'idle'];
  });
  const ticks=seen.filter(t=>t[3]!=='idle');
  const fixed=events.find(e=>e.type==='fixed'),final=poses.at(-1);
  eq([s.result,!!fixed,final.broken],[null,p.grab,!p.grab]);
  eq(ticks.length,p.grab?3/dt:0);
  if(p.grab){
    eq([fixed.job,fixed.step,ticks.at(-1)[3]],[fault,ticks.at(-1)[0],'fixed']);
    assert(span.every(q=>q.takes===1&&q.lets===0&&q.off<=XR.fix.hold));
    assert(pauses.every(q=>q.under>XR.fix.slack));
  }else eq(rows.filter(q=>q.use||q.held),[]);
  if(models)assert(dist(final.handle,p.grab?end:first)<.0002);
  const senses=beats.filter(q=>q.step>=from).flatMap(q=>q.actors
    .filter(c=>c.awake&&(c.sees||c.heard===q.t)).map(c=>[q.t,c.id]));
  eq(senses,[]);
  const summary={real:!!models,grab:p.grab,tape:s.tape,steps:s.steps,body:s.body,rules:s.rules,
    events,reach:take.k,hand:take.hand.map(round),handle:take.handle.map(round),miss:round(take.far),
    end:final.handle.map(round),use:rows.filter(q=>q.use).length,held:span.length,gaps:pauses.length,
    maxUnder:span.length?round(Math.max(...span.map(q=>q.under))):null,ticks,
    partial:seen.filter(t=>t[3]==='idle'&&t[2]),readings:hash({poses,rows,seen}),senses};
  return {x,rows,summary};
}
async function withLever(api,p){
  const models=await load(api);
  return run({...api,makeFix(opts){
    const f=api.makeFix(opts);opts.scene.add(models.group);return f;
  }},p);
}
async function speedControl(api,walk){
  const p=rush(walk.plan),sprint=await withLever(api,p);
  const {steps,beats,events,summary:s}=sprint,L=p.labels,begin=L.settled;
  eq(steps.slice(0,begin+1),walk.steps.slice(0,begin+1));
  eq(beats.filter(q=>q.step<=begin),walk.beats.filter(q=>q.step<=begin));
  const raced=steps.slice(begin+1,L.corner9);
  const walkStep=rules.player.walk/hz;
  for(const [j,r] of raced.entries()){
    const prev=steps[begin+j];
    eq([r[4],r[5],r[7],r[8]],['run','free',false,false]);
    assert(Math.abs(dist(r.slice(0,2),prev.slice(0,2))-2*walkStep)<1e-6);
  }
  const corners=Array.from({length:9},(_,i)=>'corner'+(i+1)).filter(key=>L[key]<=s.steps).map(key=>{
    const before=walk.steps[walk.plan.labels[key]-1].slice(0,2),after=steps[L[key]-1].slice(0,2);
    return [key,L[key],...after.map(round),round(dist(before,after))];
  });
  const senses=beats.filter(q=>q.step>begin).flatMap(q=>q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t))
    .map(c=>[q.step,q.t,c.id,c.sees?'sight':'sound',c.mode]));
  return {tape:s.tape,rows:p.rows.length,start:L.runClick,steps:s.steps,t:s.t,running:raced.length,corners,
    events:events.filter(q=>q.step>begin),senses,result:s.result,body:s.body,rules:s.rules};
}

// The smooth turn plus settle took 146 body steps. Take the nearest
// whole number of night ticks off the idle wait AFTER the head returns.
// Do not skip time in the simulation or reuse a frame of game state.
export function early(p){
  const trim=Math.round((p.labels.settled-p.labels.after)/per)*per;
  eq([p.commands,p.labels.end,trim],['62c4ec07309ef305b22a8574c493cae3bcb7f8b4098cdc900182007747ad42e2',6015,150]);
  eq(hash(p.rows),p.commands);
  const i=p.timeline.findIndex(q=>q.label==='end'),last=p.rows[i];
  eq(i,325);eq([last.n,p.timeline[i-3].k],[57,5838]);
  for(const j of [i-1,i-2]){
    eq(p.timeline[j].label,'');eq(p.rows[j],{...last,n:60});
  }
  const rows=[...p.rows.slice(0,i-2),{...last,n:last.n+120-trim},...p.rows.slice(i+1)];
  const timeline=[...p.timeline.slice(0,i-2),...p.timeline.slice(i).map(q=>({...q,i:q.i-2,k:q.k-trim}))];
  const labels=Object.fromEntries(timeline.filter(q=>q.label).map(q=>[q.label,q.k]));
  eq([rows.length,timeline.length,labels.end,labels.doneLever],[448,448,5865,7150]);
  eq(Object.keys(labels),Object.keys(p.labels));
  for(let j=i+1;j<p.rows.length;j++)assert(p.rows[j]===rows[j-2]);
  return {...p,rows,timeline,labels,commands:hash(rows),opts:{...p.opts,until:labels.doneLever}};
}

export async function compareStarts(){
  const {api}=await engine(),p=rush(repair((await plans()).out)),q=early(p);
  const late=await withLever(api,p),soon=await withLever(api,q);
  eq(late.summary.body,'eef40860cebfd77d7490e971fa1d1eb5de0120a1248439315a1658fd396312c1');
  eq(late.summary.rules,'bfd14901f168d7f9322ca95bd010b4a4f09474ea951b9b4112b7b93eeebb90ed');
  eq(soon.steps.slice(0,q.labels.end),late.steps.slice(0,q.labels.end));
  eq(soon.beats.filter(v=>v.step<=q.labels.end),late.beats.filter(v=>v.step<=q.labels.end));
  const strip=x=>x.steps.slice(x.plan.labels.end,x.plan.labels.corner9).map(s=>s.slice(0,9));
  const matched=strip(soon);eq(matched,strip(late).slice(0,matched.length));
  const result=x=>{
    const {steps,tape,body,rules,result}=x.summary;
    return {tape,body,rules,steps,exit:x.plan.labels.takeOut,click:x.plan.labels.runClick,arrive:x.plan.labels.corner9,
      events:x.events.filter(e=>e.step>x.plan.labels.end),caught:result?.tCatch??null};
  };
  const sense=soon.summary.result?.caughtBy==='lamp'?(await import('./trolley-breaker-sight.mjs')).observe(soon):null;
  return {early:result(soon),late:result(late),sameTravel:matched.length,sense};
}

// Split only the first two steps after the early sprint. Compare one or
// two more steps right before settling, not a different turn or a jump.
export function sidestep(p,n){
  eq(hash(p.rows),'563e7e818d38a2b3cd9707587fe9e51d1b17298e90e968516a1ad3f829cd5210');
  assert(n===1||n===2);
  const i=p.timeline.findIndex(q=>q.label==='atLever'),q=p.rows[i],a=p.labels.corner9;
  eq([a,q.n,q.left.axes],[6710,30,[null,null,0,0]]);
  const shift=(on)=>{const r=structuredClone(q);r.n=1;r.left.axes[2]=+on;return r;};
  const rows=[...p.rows.slice(0,i),shift(true),shift(n===2),{...q,n:28},...p.rows.slice(i+1)];
  const timeline=[...p.timeline.slice(0,i),{i,k:a+1,label:''},{i:i+1,k:a+2,label:''},
    ...p.timeline.slice(i).map(r=>({...r,i:r.i+2}))];
  return {...p,rows,timeline,commands:hash(rows)};
}
export async function compareSide(){
  const {api}=await engine(),p=early(rush(repair((await plans()).out)));
  const a=sidestep(p,1),b=sidestep(p,2),k=p.labels.corner9+2;
  eq(a.timeline,b.timeline);
  const changed=a.rows.flatMap((v,i)=>JSON.stringify(v)===JSON.stringify(b.rows[i])?[]:[i]);
  eq(changed,[a.timeline.findIndex(v=>v.k===k)]);
  const left=await withLever(api,a),right=await withLever(api,b);
  eq(left.steps.slice(0,k-1),right.steps.slice(0,k-1));
  eq(left.beats.filter(v=>v.step<k),right.beats.filter(v=>v.step<k));
  const gap=dist(left.steps[k-1].slice(0,2),right.steps[k-1].slice(0,2));
  assert(Math.abs(gap-rules.player.run/hz)<1e-8);
  const previous=x=>x.beats.find(v=>v.step===6720).actors.find(r=>r.id==='lamp');
  const check=x=>x.beats.find(v=>v.step===6735);
  eq(previous(left).at,previous(right).at);
  eq(check(left).guardNode,check(right).guardNode);
  const distances=[left,right].map(x=>round(dist(previous(x).at,check(x).guard)));
  assert(distances[0]>rules.lamp.lampR&&distances[1]<rules.lamp.lampR);
  const {observe}=await import('./trolley-breaker-sight.mjs');
  const measure=x=>{
    const {tape,body,rules,steps,result}=x.summary;
    const stop=x.beats.filter(v=>v.step<=(result?.caughtBy?steps:p.labels.reachLever));
    const senses=observe({...x,beats:stop,events:x.events.filter(v=>v.step<=stop.at(-1).step)});
    return {tape,body,rules,steps,stance:x.steps[k-1].slice(0,5),events:x.events.filter(v=>v.step>=k),
      near:senses.near,first:senses.first,caught:senses.caught};
  };
  const one=measure(left),two=measure(right);
  eq([one.first,one.caught,one.events],[null,null,[{step:6990,t:116.5,type:'fixed',job:'J1'}]]);
  eq([two.first.k,two.first.clear,two.caught.k,two.caught.t],[6735,true,6795,113.25]);
  return {k,gap,distances,one,two};
}
export async function check(){
  const {api}=await engine(),base=(await plans()).out;
  const a=repair(base),b=repair(base,{grab:false});
  eq(a.rows.length,448);eq(a.timeline,b.timeline);
  const changed=a.rows.flatMap((r,i)=>{
    const other=b.rows[i];
    if(r===other||JSON.stringify(r)===JSON.stringify(other))return [];
    eq([r.left.buttons[1],other.left.buttons[1]],[1,0]);
    eq({...r,left:{...r.left,buttons:other.left.buttons}},other);
    return [i];
  });
  assert(changed.length>0);
  const fallback=trace(api,a,null),actual=trace(api,a,await load(api)),open=trace(api,b,await load(api));
  for(const q of [fallback,open]){
    eq(q.x.steps.slice(0,actual.summary.reach-1),actual.x.steps.slice(0,actual.summary.reach-1));
    eq(q.x.beats.filter(x=>x.step<actual.summary.reach),actual.x.beats.filter(x=>x.step<actual.summary.reach));
  }
  return {asset:asset.sha256,gripOnly:changed.length,slack:XR.fix.slack,grip:XR.fix.grip,
    fallback:fallback.summary,installed:actual.summary,open:open.summary,sprint:await speedControl(api,actual.x)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(process.argv[2]==='side'){
    const q=await compareSide();console.log('Last stride',JSON.stringify(q));console.log('Stride contrast',hash(q));
  }else if(process.argv[2]==='starts'){
    const q=await compareStarts();console.log('Forward starts',JSON.stringify(q));console.log('Departure contrast',hash(q));
  }else{
    const q=await check();console.log('Lever test',JSON.stringify(q));console.log('Lever poses',hash(q));
  }
}
