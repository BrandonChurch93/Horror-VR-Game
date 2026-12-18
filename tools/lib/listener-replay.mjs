// QA 14. Read archived corridor visits without launching a browser.
// node tools/lib/listener-replay.mjs SPARE EDGE INSIDE [EARLY LATE] [--negatives]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {isDeepStrictEqual} from 'node:util';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {visit,hz,per,program,hash,record,plain,sha,rules,play} from './listener-walk.mjs';
import {archive} from './statue-light-pixels.mjs';
import {near} from './listener-geometry.mjs';
import {audit} from './listener-memory.mjs';
import {boundary,hideCase,sameApproach} from './listener-controls.mjs';

const accepted='8ecbec4b6e2a602e7b6b7004517f0bd011d29b61';
const built='9ea3fde9a5f0eab9fcae31549ddb1899a27aa925804a6592d36c22c253ac0232';
// The retained first completed visit exited nonzero on two objects
// serialized with different key order. Never override an arbitrary false.
const original='79084c7d4e0a33eb7b348ba08e2598b98692d6e4a8c6fad5e53c02cb4913e20b';
const keys=['0','1','16','early','late'];
const round=(n,d=2)=>+n.toFixed(d);
const digest=/^[a-f0-9]{64}$/;

function identity(s,id,kind,expected){
  const {plan,steps,hiding}=expected;
  assert.equal(s.rev,accepted,'checkout');
  assert.equal(s.bundle,built,'bundle on disk');
  assert.equal(s.loaded,built,'bundle served');
  assert.deepEqual([s.errors,s.network],[[],[]],'browser or network error');
  assert.deepEqual([s.tier,s.width,s.height,s.hz,s.per,s.seed],['quest',1280,720,hz,per,1]);
  assert.equal(s.delay,hiding?kind:Number(kind),'visit identity');
  assert.deepEqual(s.title,[true,'statue',true,0],'unready title');
  assert.match(s.card,/SwiftShader/);
  assert.deepEqual(s.plan,JSON.parse(JSON.stringify(plan)),'route');
  assert.equal(s.commands,hash(program(plan)),'commands');
  assert.deepEqual(s.steps,steps,'recorded display times');
  assert.deepEqual(s.frames.map(f=>f.k),steps,'missing display');
  assert.equal(s.match,id!==original,'live equality flag');
  if(!s.match)assert.equal(kind,'0');
}
function equality(browser,reference){
  const a=plain(browser),b=plain(reference);
  // Object insertion order is not a different step. Array order is.
  for(const k of ['feet','rows']){
    assert.equal(a[k].length,b[k].length,k+' playback count');
    for(let i=0;i<a[k].length;i++){
      if(!isDeepStrictEqual(a[k][i],b[k][i]))assert.fail(k+' replay mismatch at '+i);
    }
  }
  assert(isDeepStrictEqual(a,b),'unknown stream');
}
function checkEnd(s,values,final){
  const {end,changes}=s,{phase,nights,result,clock}=end;
  assert.equal(clock.steps,s.plan.end,'end of display');near(clock.alpha,.5,'end fraction');
  assert.equal(end.t,values.end.t);
  assert.deepEqual(result,final.result,'outcome');
  const screens=[['night',0]];
  if(values.end.caught){
    const k=values.end.k+1;
    assert.equal(phase,'title');
    assert.equal(nights.length,1);
    const {caughtBy,reason,jobs,jobsFixed,endT,win}=final.result;
    const clock=final.clock;
    assert.deepEqual(nights[0],{night:1,seed:1,win,reason,caughtBy,endT,clock,jobs,jobsFixed,
      order:final.order,shut:final.hides.shut,
      line:'Night 1: The Listener caught you at '+clock+', with 0 of '+rules.jobs.count+' faults fixed.'},'title result');
    screens.push(['caught',k],['title',k]);
  }else{
    assert.deepEqual([phase,nights,result],['night',[],null]);
  }
  assert.deepEqual(changes,screens,'screen transitions');
}
function display(s,values,hiding){
  const snapshots=new Map(),needed=new Set(s.steps),fall=rules.stage.catch;
  const {s:session,b}=play(s.plan,undefined,({s,b})=>{
    if(!s.over && !needed.has(b.steps))return;
    const creature=s.creature(2,s.over?1:.5);
    snapshots.set(b.steps,{state:s.state(),creature,prompt:b.prompt});
  });
  const final=session.state(),last=snapshots.get(b.steps);
  checkEnd(s,values,final);
  let origin=null,previous=0;
  const distances=[];
  for(const f of s.frames){
    assert.equal(f.k,f.clock.steps,'display time');
    near(f.clock.alpha,.5,'display fraction');
    assert(f.clock.pictures>previous);previous=f.clock.pictures;
    assert.equal(f.body,Math.min(b.steps,f.k),'input after end');
    const caught=values.end.caught && f.k>=b.steps;
    const {state,creature,prompt}=caught?last:snapshots.get(f.k);
    assert.deepEqual([f.phase,f.t,f.player,f.result],[caught?'caught':'night',state.t,state.player,state.result],'display state');
    assert.equal(f.player.room,'corridor');
    assert.equal(f.drawn.length,3);assert(f.drawn.every(Number.isFinite));
    assert.deepEqual(f.pose,{name:'listener',shown:true,at:f.drawn.map(v=>round(v))},'rig readback');
    if(!caught || f.k===b.steps){
      near(f.drawn[0],creature.x,'render x');near(f.drawn[2],creature.z,'render z');
    }
    if(caught){
      const dt=(f.k-b.steps)/hz;
      const lunge=Math.min(1,Math.max(0,(dt-fall.turn/2)/(fall.face*fall.lunge)));
      const {x,z}=creature;
      origin??=Math.hypot(x-b.x,z-b.z);
      assert.deepEqual(f.caught,{who:'listener',name:'The Listener',from:[round(x),round(z)],
        far:round(origin),since:round(dt,3),k:round(lunge,3),beam:true,black:dt>fall.turn+fall.face},'catch phase');
    }else assert.equal(f.caught,null);
    if(hiding){
      assert.match(f.canvasPNG,digest);
      const hidden=caught?0:f.player.hidden?1:f.player.gettingIn ? .6 : 0;
      assert.deepEqual(f.overlay,{prompt:caught?'':prompt,hidden,black:0,dot:caught?0:1,said:''},'page overlay');
    }else assert(!f.overlay && !f.canvasPNG);
    const row=values.history[f.t/rules.dt];
    distances.push([f.k,row.mode,round(row.direct,4),round(Math.hypot(f.drawn[0]-f.player.x,f.drawn[2]-f.player.z),4)]);
  }
  assert.equal(origin!==null,values.end.caught);
  return {origin:origin===null?null:round(origin,6),distances};
}
// WebGL and full-page RGB are different evidence. Never use the bare
// canvas in place of the page for the cupboard's visibility mask.
function pixels(dir,s,hiding,keep){
  const store=archive(dir,s.width,s.height),saved=new Map();
  let base;
  for(const f of s.frames){
    assert.match(f.png,digest);
    const rgb=store.read(f,base);base??=rgb;
    if(hiding && f.overlay.hidden===1){
      const top=rgb.subarray(0,s.width*3*20);
      assert(!top.some(x=>x),'unmasked screenshot');
    }
    assert(rgb.some(x=>x>30),'empty view');
    if(keep)saved.set(f.k,rgb);
  }
  assert.equal(new Set(s.frames.map(f=>f.rgb)).size,s.frames.length,'repeated frame');
  return saved;
}
export function load(dir,kind,keep=false){
  assert(keys.includes(kind));
  const bytes=read(join(dir,'study.json')),id=sha(bytes),s=JSON.parse(bytes),v=visit(kind);
  identity(s,id,kind,v);
  const packed=read(join(dir,'trace.json.gz'));
  assert.equal(sha(packed),s.packed,'compressed trace');
  const raw=gunzipSync(packed,{maxOutputLength:4000000});
  assert.equal(sha(raw),s.raw,'trace');
  const data={plan:s.plan,commands:s.commands,trace:JSON.parse(raw)};
  const reference=record(v.plan);
  assert.equal(reference.commands,s.commands,'regenerated input');
  equality(data.trace,reference.trace);
  if(id===original){
    assert.deepEqual(Object.keys(data.trace),['feet','rows']);
    assert.deepEqual(Object.keys(reference.trace),['rows','feet']);
    assert.notEqual(hash(plain(data.trace)),hash(plain(reference.trace)));
  }
  const values=audit(data);
  assert.deepEqual(values.failures,[],'misclassified contact');
  const check=v.hiding?hideCase(values,kind==='late'):boundary(values,Number(kind));
  const drawn=display(s,values,v.hiding);
  const rgb=pixels(dir,s,v.hiding,keep);
  return {s,data,values,drawn,check,id,rgb,dir};
}

function rejectBad({data,s,id,dir},hidden){
  const kind=hidden?'late':'1',expected=visit(kind),caught=data.trace.rows.length-1;
  const checks=[];
  const change=(name,action,pattern)=>{assert.throws(action,pattern,name);checks.push(name);};
  const damage=(name,mutate,pattern)=>{
    const copy=structuredClone(data);
    mutate(copy.trace.rows,copy.trace.feet);
    change(name,()=>audit(copy),pattern);
  };
  if(hidden){
    damage('entry timer',r=>{r.find(x=>x.entering>0).entering-=.01;},/entry clock/);
    damage('spot',r=>{r[caught].heardHide=-1;},/memory place/);
    damage('entry source',r=>{r.find(x=>x.hidden>=0).events[0].byPlayer=false;},/hide event/);
    damage('hide movement',(r,f)=>{f.find(x=>x[4]==='entering')[1]+=.02;},/cupboard x/);
    const altered=structuredClone(s);altered.frames[0].overlay.hidden=0;
    change('page slit',()=>display(altered,audit(data),true),/page overlay/);
  }else{
    const pulse=data.trace.rows.findLastIndex(r=>r.events.some(e=>e.what==='run'));
    damage('forgotten sound',r=>{r[caught].heardAt-=.25;},/memory time/);
    damage('missing cue',r=>{r[pulse].cues=r[pulse].cues.filter(e=>e.what!=='steps');},/step cue/);
    damage('ownership',r=>{r[pulse].events[0].byPlayer=false;},/step event/);
    damage('player hop',r=>{r[pulse].guard[3][2]+=.01;},/player cell/);
    damage('motion',(r,f)=>{f[2][1]+=.01;},/body x/);
    damage('false mask',r=>{r[pulse].flags[0]=true;},/fault effects/);
    damage('range',r=>{r[caught].distance+=.1;},/post-move path/);
    damage('wake',r=>{r[pulse].grace=0;},/wake clock/);
    damage('count',r=>{r[pulse].count=0;},/pursuit accounting/);
    damage('hit',r=>{r[caught].cues.find(e=>e.what==='catch hit').after+=.1;},/hit/);
    const mixed=structuredClone(data.trace);
    mixed.feet[11][6]+=.00001;
    change('step replay',()=>equality(mixed,data.trace),/feet replay mismatch/);
    const empty=structuredClone(s);empty.changes.pop();
    change('title',()=>display(empty,audit(data),false),/screen transitions/);
    const clip=structuredClone(s);clip.frames[0].rgb='f'.repeat(64);
    change('changed RGB',()=>pixels(dir,clip,false),/strictly equal/);
    for(const [key,value,reason] of [['loaded','bad',/bundle served/],['commands','bad',/commands/],['match',false,/live equality/]]){
      change(key,()=>identity({...s,[key]:value},id,kind,expected),reason);
    }
  }
  return checks;
}

export function compare(records){
  const [spare,edge,inside,early,late]=records;
  for(const r of [edge,inside]){
    // These are common physical poses, not a claim that emitted sounds
    // or the two runs' full frames are identical.
    near(spare.values.touch.direct,r.values.touch.direct);
    near(spare.values.touch.path,r.values.touch.path);
    assert.deepEqual(spare.s.frames[2].player,r.s.frames[2].player);
    assert.deepEqual(spare.s.frames[2].drawn,r.s.frames[2].drawn);
  }
  assert.deepEqual(edge.s.frames.slice(2).map(f=>f.rgb),inside.s.frames.slice(2).map(f=>f.rgb));
  if(early){
    const pulse=sameApproach(early.s.plan,late.s.plan);
    assert.deepEqual(early.data.trace.feet.slice(0,pulse+1),late.data.trace.feet.slice(0,pulse+1));
    assert.deepEqual(early.data.trace.rows.slice(0,pulse/per+1),late.data.trace.rows.slice(0,pulse/per+1));
    assert.equal(early.values.touch.t,late.values.touch.t);
    assert.equal(early.values.touch.lastFoot,late.values.touch.lastFoot);
  }
}
function main(){
  const args=process.argv.slice(2),negative=args.at(-1)==='--negatives';
  if(negative)args.pop();
  assert([3,5].includes(args.length));
  const visits=args.map((dir,i)=>load(dir,keys[i]));
  compare(visits);
  let frames=0,feet=0,rows=0;
  for(const {s,id,check,drawn,data} of visits){
    console.log('delay',s.delay,id,s.raw);
    console.log(JSON.stringify({check,...drawn,match:s.match,fieldsMatch:true,phase:s.end.phase,
      frames:s.frames.length,body:data.trace.feet.length,rules:data.trace.rows.length}));
    frames+=s.frames.length;feet+=data.trace.feet.length;rows+=data.trace.rows.length;
  }
  const neg=negative?[...rejectBad(visits[1],false),...(visits[4]?rejectBad(visits[4],true):[])]:[];
  console.log('checked',visits.length,'visits,',frames,'pictures,',feet,'body steps,',rows,'rules, rejected',neg.length,JSON.stringify(neg));
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)main();
