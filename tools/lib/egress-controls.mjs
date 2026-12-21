// R498. Read the actual controls through the body and the rules, not
// through a scripted win. No changes to simulation, sight or hearing.
// node tools/lib/egress-controls.mjs [STAY RUN SNEAK | --still]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {Texture,TextureLoader} from 'three';
import {pathToFileURL} from 'node:url';
import {ownThings} from '../../src/game/own.js';
import {follow} from './dock-handoff.mjs';
import {hz,per,rules,hash,sha,sim} from './listener-walk.mjs';
import {expanded} from './doorway-route.mjs';
import {record} from './egress-read.mjs';
import {modes,route,opening,press,push,begin,free} from './egress-route.mjs';
const eq=assert.deepEqual;
const first='f8d2f86ea7d78d2388acd8acf515ed200ddd732a40bcc733fbbe8f629d04b06c';
const asJSON=x=>JSON.parse(JSON.stringify(x));
// The jar-only replay has no way to take the two parts in the real
// room. Give buildThings the same ownership table as game.js, and feed
// the *unmodified* project loader the four GLBs used by these actions.
// No textures, renderer, Chromium, CDN or scene coordinates from a log.
let modules;
async function source(){
  register('data:text/javascript,'+encodeURIComponent('export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
  return Promise.all(['world/props','game/things','xr/fix','xr/way','xr/hide','xr/hands']
    .map(k=>import('../../src/'+k+'.js')));
}
export async function engine(){
  const libs=await (modules??=source());
  const api=Object.assign({},...libs),all=JSON.parse(read('data/props.json'));
  const only=['shatter','shatter_broken','case_door','case_key'];
  const bag=Object.fromEntries(only.map(k=>[k,all[k]]));
  const rooms=JSON.parse(read('data/rooms.json')),finished=['antiq'];
  const base='https://fixture.invalid/';
  const pending=new Map(Object.values(bag).map(p=>[base+p.file,p]));
  const proto=TextureLoader.prototype,restore=proto.loadAsync;
  const {fetch,ProgressEvent}=globalThis;
  let props;
  try{
    globalThis.fetch=async request=>{
      const data=pending.get(request.url);assert(data);pending.delete(request.url);
      const x=read('public/'+data.file);eq(sha(x),data.sha256);
      return new Response(x);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o);}};
    proto.loadAsync=async()=>new Texture();
    props=await api.loadProps(bag,base);
    eq([pending.size,props.standIns],[0,[]]);
  }finally{
    proto.loadAsync=restore;globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;
  }
  const build=opts=>{
    const own=ownThings(rooms,finished,opts.map,opts.rules.stage.switchAt);
    eq(own.refused,[]);
    const names=own.by.get('J7').move.map(m=>m.name);
    eq(names,['case_door@J7','case_key@J7']);
    for(const name of names)assert(api.propBody(name)?.parent);
    return api.buildThings({...opts,own,finished});
  };
  return {props,api:{...api,buildThings:build}};
}
function row(s){
  const {beats}=s;
  eq(hash(beats.slice(0,opening/per)),first);
  const later=beats.filter(b=>b.step>=opening);
  const actions=later.flatMap(b=>b.events.map(e=>[b.witness.t,e.type,e.who??e.job??null]));
  const work=later.filter(b=>b.input.fix>=0);
  const repairs=work.map(b=>[b.witness.t,b.input.fix]);
  // h.fix indexes the night's list of broken jobs, not the map.
  // The first fault here is job zero even though its map code is J7.
  eq(beats.flatMap(b=>b.events.filter(e=>e.type==='break').map(e=>[e.job,b.witness.t])),[['J7',35.75]]);
  assert(work.every(b=>b.input.fix===0&&b.input.pace==='still'));
  const fixed=actions.filter(e=>e[1]==='fixed').map(e=>[e[0],e[2]]);
  const heard=later.filter(b=>b.witness.t===b.witness.heard);
  const last=beats.at(-1).witness;
  return {commands:s.commands,ticks:beats.length,beats:hash(beats),track:s.track,end:s.end,
    phases:s.phases,actions,repairs,fixed,heard:heard.length,start:heard[0]?.witness.t??null,
    caught:s.result?.caughtBy??null,at:last.guard,hidden:last.hidden};
}

// Same packet count, timing, orientations, wrist and target position
// except for the one channel named in each control. For a stationary
// wrist retain the whole initial pose, including the controller offset.
export function without(p,which){
  const rows=structuredClone(p.payload.rows);
  const start=label=>p.timeline.findIndex(q=>q.label===label);
  const last=which==='lock'?'release-key':'release-handle';
  const a=start(which+'-take'),b=start(last);assert(a>0&&b>a);
  for(let j=a;j<b;j++){
    if(which==='shut')rows[j].left.buttons[1]=0;
    else rows[j].left=structuredClone(rows[a].left);
  }
  assert(hash(rows)!==p.commands);
  return rows;
}

// Both inputs at the end of the sneak are within a micrometre of the
// stance, but on opposite sides of the map's nearest-point decision.
// Replay each stream from the title and independently compute the
// disputed values. Never replace a recorded node or round a position.
const firstAtKey=459;
function stance(beats,seed,expectedNode){
  const n=sim.openNight(structuredClone(rules),null,seed,{tell:true}),rows=[];
  for(const [i,b] of beats.entries()){
    n.tick(b.input);
    if(i<firstAtKey)continue;
    const c=n.C[2],w=b.witness,[music,heart]=b.sounds;
    const far=+c.dP.toFixed(2),within=n.musicR(c);
    const near=+(1-far/within).toFixed(2);
    eq([n.t,n.P.node,n.P.hop[0],n.P.px,n.P.py],
      [w.t,expectedNode,expectedNode===4583?4483:4583,...w.guard]);
    assert(Math.hypot(n.P.px-58.5,n.P.py-23.2)<1e-6);
    eq([w.dist,b.events,w.sound],[c.dP,n.told,n.sounds]);
    eq([music.what,music.near,heart.what,heart.near],
      ['music',[{who:'listener',far,within}],'heartbeat',near]);
    if(i===firstAtKey)eq([n.t,w.sound[0].node,w.sound[0].what],[114.75,expectedNode,'sneak']);
    else eq(w.sound,[]);
    rows.push([w.t,c.dP,far,near]);
  }
  eq(rows.length,25);
  return {node:n.P.node,hop:n.P.hop,at:[n.P.px,n.P.py],first:rows[0],last:rows.at(-1),hash:hash(rows)};
}

// Compare ALL leaves. Keep verified path-dependent differences separate
// from sub-pixel arithmetic. No exceptions for choices or outcomes.
export function compare(expected,actual,mode,seed){
  const a=asJSON(expected),max={},noisy=[];
  eq(a.length,actual.length);
  const edge=mode==='sneak'?{node:stance(a,seed,4583),browser:stance(actual,seed,4582),fields:{}}:null;
  const derived=['witness.dist','sounds.0.near.0.far','sounds.1.near','witness.sound.0.node'];
  const small=new Set(['input.x','input.y','input.fx','input.fy','input.fup','input.fh',
    'input.throws.0.x','input.throws.0.y','witness.guard.0','witness.guard.1','witness.dist',
    'jar.0','jar.1','jar.2']);
  function same(x,y,key,i){
    if(x===y)return;
    if(x&&y&&typeof x==='object'&&typeof y==='object'){
      eq(Array.isArray(x),Array.isArray(y));eq(Object.keys(x).sort(),Object.keys(y).sort(),key);
      for(const k of Object.keys(x))same(x[k],y[k],key?key+'.'+k:k,i);
      return;
    }
    const err=Math.abs(x-y);
    const path=edge&&i>=firstAtKey&&derived.includes(key);
    assert(Number.isFinite(x)&&Number.isFinite(y)&&(path||small.has(key)&&err<1e-5),
      'rules '+i+' '+key+': '+x+' vs '+y);
    const f=(path?edge.fields:max)[key]??={count:0,delta:0};f.count++;
    f.delta=Math.max(f.delta,err);
    if(noisy.at(-1)!==i)noisy.push(i);
  }
  for(let i=0;i<a.length;i++)same(a[i],actual[i],'',i);
  if(edge)eq(derived.map(k=>edge.fields[k]?.count),[25,25,20,1]);
  return {updates:a.length,differing:noisy.length,first:noisy[0]??null,max,edge};
}
export async function trial(dirs=[]){
  assert(dirs.length===0||dirs.length===modes.length);
  const cases={},traces={},checks={},seen=new WeakSet();
  // Like a new document for each IWER session. buildThings takes home
  // poses from the current bodies. Reusing the props of a finished
  // night would apply its hinge angle *again* on the next open case.
  const take=async(name,rows)=>{
    const env=await engine();
    for(const key of ['case_door@J7','case_key@J7']){
      const b=env.api.propBody(key);assert(b&&!seen.has(b));seen.add(b);
      const h=Math.PI/4;
      eq(b.quaternion.toArray(),[0,-Math.sin(h),0,Math.cos(h)]);
    }
    const s=follow(env,rows);
    cases[name]=row(s);console.log('Test',name,JSON.stringify(cases[name]));return s;
  };
  for(const [j,mode] of modes.entries()){
    const p=route(mode),s=await take(mode,p.payload.rows);
    if(dirs.length){
      const {data:v}=record(dirs[j]);
      eq([v.mode,v.commands],[mode,p.commands]);
      eq(v.query.seed,1);
      checks[mode]=compare(s.beats,v.beats,mode,v.query.seed);
    }
    traces[mode]=s;
  }
  eq(traces.stay.beats.slice(0,(begin-1)/per),traces.run.beats.slice(0,(begin-1)/per));
  eq(traces.run.beats.slice(0,(free-1)/per+1),traces.sneak.beats.slice(0,(free-1)/per+1));
  const a=expanded(route('stay').payload.rows),b=expanded(route('sneak').payload.rows);
  const c=expanded(route('run').payload.rows);
  eq(c.slice(0,free),b.slice(0,free));
  for(let j=press-1;j<push;j++){eq(a[j].left.buttons[1],0);a[j].left.buttons[1]=1;}
  eq(a.slice(0,free),b.slice(0,free));
  for(const mode of ['run','sneak']){
    const p=route(mode,{direction:'west'}),s=await take(mode+'West',p.payload.rows);
    eq(s.phases,traces[mode].phases);
  }
  const idle=await take('noStick',route('sneak',{direction:'still'}).payload.rows);
  eq(idle.phases,traces.sneak.phases);
  const path=route('sneak');
  for(const key of ['shut','lock']){
    const changed=await take(key==='shut'?'openGlove':'noWrist',without(path,key));
    const k=path.caseAt[key==='shut'?'ready':'turn'];
    eq(changed.beats.slice(0,k/per),traces.sneak.beats.slice(0,k/per));
  }
  assert(cases.run.start===53.5&&cases.sneak.start===null&&cases.run.caught==='listener');
  assert(cases.runWest.caught==='listener'&&cases.sneakWest.caught===null);
  eq([cases.stay.caught,cases.stay.hidden,cases.noStick.caught,cases.noStick.hidden],[null,7,null,-1]);
  const seconds=traces.sneak.beats.filter(b=>b.input.fix===0).length*rules.dt;
  eq(seconds,3,'Full time on the real door and key');
  eq(cases.sneak.fixed,[[cases.sneak.repairs.at(-1)[0],'J7']]);
  // The wrist has a permissible lag. Keep any initial partial work in
  // the report, and require the latch NOT to finish on a still hand.
  const count=cases.noWrist.repairs.length;
  assert(count>=seconds/2/rules.dt&&count<cases.sneak.repairs.length);
  eq(cases.noWrist.repairs,cases.sneak.repairs.slice(0,count));
  for(const [name,test] of Object.entries(cases)){
    if(name!=='sneak')eq(test.fixed,[],name);
    if(!['sneak','noWrist'].includes(name))eq(test.repairs,[],name);
  }
  eq([hz,per,rules.dt],[60,15,.25]);
  return {hash:hash(cases),checks,cases};
}
// Follow-up to the one-grip control. Replay the same night through the
// actual open hand at the key. Match both time at the key and total time
// gripping it. Only change the left squeeze pattern after that point.
export function stillPlan(path,n,repeat){
  assert([3,5].includes(n)&&per%n===0);
  const i=path.timeline.findIndex(t=>t.label==='lock-take');
  eq(path.timeline[i-1].k,path.caseAt.turn);
  const rows=structuredClone(path.payload.rows.slice(0,i)),packet=path.payload.rows[i];
  eq(packet.left.buttons[1],1);
  const span=path.caseAt.stop-path.caseAt.turn;
  eq(span,6*per);
  for(let j=0;j<2*span;j+=n){
    const next=structuredClone(packet);next.n=n;
    next.left.buttons[1]=+(repeat?j%(2*per)<per:j<span);
    rows.push(next);
  }
  const tail=rows.slice(i);
  eq(tail.reduce((t,r)=>t+r.n*r.left.buttons[1],0),span);
  return {rows,tail};
}
export async function still(){
  const p=route('sneak'),{turn}=p.caseAt,tests=[],k0=turn/per;
  let reference;
  for(const n of [3,5]){
    const a=stillPlan(p,n,false),b=stillPlan(p,n,true);
    const control=structuredClone(b.rows);
    for(let j=0;j<a.rows.length;j++)control[j].left.buttons[1]=a.rows[j].left.buttons[1];
    eq(control,a.rows);
    for(const {rows,tail} of [a,b]){
      const env=await engine(),make=env.api.makeFix,frames=[];
      // Observe only after the unmodified frame handler has run. Never
      // use state observations to drive the next squeeze or the night.
      env.api.makeFix=opts=>{
        const f=make(opts);
        return {...f,frame(...args){
          const result=f.frame(...args),k=opts.game.body.state.steps;
          if(k>turn){
            const {pieces,hand}=f.state(),q=pieces.J7,[door,key]=q.parts;
            eq([door.body,key.body,door.value],['case_door@J7','case_key@J7',0]);
            assert(Math.abs(key.turned)<1e-6);
            frames.push([k,hand.grip,key.takes,key.lets,key.turned,key.value,q.target]);
          }
          return result;
        }};
      };
      const s=follow(env,rows),r=row(s),past=s.beats.slice(0,k0);
      reference??=past;eq(past,reference);
      eq(frames.length,tail.length);
      for(const [j,f] of frames.entries()){
        eq(f[0],turn+(j+1)*n);eq(f[1],frames[0][1]);eq(f[4],0);
      }
      eq(r.repairs.filter(([t])=>t<=turn/hz).length,6);
      const end=frames.at(-1),grips=tail.filter((t,j)=>t.left.buttons[1]&&!tail[j-1]?.left.buttons[1]);
      eq(grips.length,tail===a.tail?1:6);
      eq(end[2],end[3]);
      const outcome={n,squeezes:grips.length,commands:r.commands,beats:r.beats,grip:end[1],
        drawn:frames.length,rotation:end[4],takes:end[2],lets:end[3],degrees:end[5],
        work:r.repairs.filter(([t])=>t>turn/hz).map(([t])=>t),fixed:r.fixed,
        history:hash(frames),end:r.end};
      console.log('Still',JSON.stringify(outcome));tests.push(outcome);
    }
  }
  const clean=({n,commands,history,drawn,...s})=>s;
  const agrees=[0,1].map(i=>hash(clean(tests[i]))===hash(clean(tests[i+2])));
  const extra=[0,2].map(i=>(tests[i+1].work.length-tests[i].work.length)*rules.dt);
  // Report defects as observations. A later fix should not have to
  // reintroduce a defect to make an evidence harness terminate normally.
  return {prefix:hash(reference),tests:hash(tests),agrees,extra};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(process.argv.length===3&&process.argv[2]==='--still'){
    console.log('Grip',JSON.stringify(await still()));
  }else{
    const {hash,checks}=await trial(process.argv.slice(2));
    console.log('Control',JSON.stringify({hash,checks}));
  }
}
