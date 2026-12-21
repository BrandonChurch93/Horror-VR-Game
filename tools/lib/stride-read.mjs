// R446. Review closed, muted pages against fresh command streams,
// a separately advanced body, rule events, frame poses and local assets.
// node tools/lib/stride-read.mjs GAME TREE MANIFEST ROOT [--negatives]
// ROOT contains stride-dry, stride-wet, stride-early and stride-pause.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync,lstatSync,realpathSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash,play,plain,hz,per,meet,dt,rules} from './listener-walk.mjs';
import {near} from './listener-geometry.mjs';
import {audit} from './listener-memory.mjs';
import {verify} from './stride-window.mjs';
import {compile,input,marks,keep,runs,width,height,tier} from './stride-live.mjs';

const eq=assert.deepEqual,serial=v=>JSON.parse(JSON.stringify(v)),round=(v,n=2)=>+v.toFixed(n);
const valid=/^[a-f0-9]{64}$/;
function take(file){
  eq(realpathSync(file),resolve(file));
  const st=lstatSync(file);assert(st.isFile()&&st.nlink===1);
  return read(file);
}
function manifest(a,name,pkg){
  const [seed]=runs[name];
  eq([a.name,a.width,a.height,a.hz,a.per,a.query],[name,width,height,hz,per,{mode:'live',tier,seed,sound:0}]);
  eq(a.summary,pkg.summary,'different game');
  eq(a.script,pkg.summary.js,'script response');
  eq([a.errors,a.blocked,a.failed],[[],[],[]]);
  assert.match(a.card,/SwiftShader/);assert.match(a.version,/^[0-9.]+$/);
  eq(a.titleState,[true,'statue',true,0]);
  for(const r of a.requests){
    const resource=pkg.files.get(r.key);assert(resource);
    eq([r.method,r.status,r.rejected,r.hash,r.n,r.type],
      ['GET',200,null,resource.hash,resource.b.length,resource.type],'response');
    const want=r.key==='index.html'?'/?'+new URLSearchParams(a.query):'/'+r.key;
    eq(r.url,want,'requested path');
  }
  for(const key of [a.summary.asset,'index.html'])eq(a.requests.filter(q=>q.key===key).length,1);
}

// The time in the rules, the display step and the sound table are three
// different observations. Only the first of these selects a catch.
function replay(a,expected){
  const {s,reference}=expected,{rows,feet}=a.trace;
  eq(a.plan,serial(s.plan),'plan');
  eq(a.commands,s.commands,'inputs');
  eq(plain(feet),plain(reference.trace.feet),'movement');
  eq(plain(rows),plain(reference.trace.rows),'rules');
  const k=marks[0]-per,n=Math.ceil(k/per);
  eq(a.approach,{feet:k,rows:n,first:feet[0],t:rows[n-1].t});
  const v=audit(a);
  eq(v.failures,[],'hearing decisions');
  const got=verify(s,a);
  // A different object-key order on the page is not a moved body.
  const comparable=({trace,...r})=>r;
  eq(comparable(got),comparable(expected.expected),'requested strikes');
  return {v,got};
}
function display(a,v){
  const snapshots=new Map(),fall=rules.stage.catch;
  const {s,b}=play(a.plan,undefined,({s,b})=>{
    if(s.over||marks.includes(b.steps))snapshots.set(b.steps,{
      state:s.state(),actor:s.creature(2,s.over?1:.5),prompt:b.prompt
    });
  });
  const finished=s.state(),caught=v.end.caught;
  eq([a.end.t,a.end.phase,a.end.result,a.end.clock.steps],
    [finished.t,caught?'title':'night',serial(finished.result),a.plan.end],'end');
  near(a.end.clock.alpha,.5);
  const changes=[['night',0]],nights=[];
  if(caught){
    eq(b.steps,meet+1);
    changes.push(['caught',b.steps],['title',b.steps]);
    const {caughtBy,reason,jobs,jobsFixed,endT,win}=finished.result;
    eq([caughtBy,reason,jobsFixed],['listener','caught',0]);
    const clock=finished.clock;
    nights.push({night:1,seed:a.plan.seed,win,reason,caughtBy,endT,clock,jobs,jobsFixed,
      order:finished.order,shut:finished.hides.shut,
      line:'Night 1: The Listener caught you at '+clock+', with 0 of '+rules.jobs.count+' faults fixed.'});
  }
  eq(a.changes,changes,'screen changes');eq(a.end.nights,nights,'reports');
  eq(a.frames.map(q=>q.k),marks,'checkpoints');
  let before=0;
  for(const f of a.frames){
    const i=Math.min(b.steps,f.k),row=a.trace.rows[Math.floor((i-1)/per)];
    eq([f.clock.steps,f.body,f.t,f.mode,f.heard],[f.k,i,row.t,row.mode,row.heardAt],'rule time');
    near(f.clock.alpha,.5);assert(f.clock.pictures>before);before=f.clock.pictures;
    const {actor,state,prompt}=snapshots.get(i),lunge=caught&&f.k>=b.steps;
    eq([f.phase,f.t,f.player,f.result],[lunge?'caught':'night',state.t,serial(state.player),serial(state.result)],'page pose');
    eq(f.overlay,{prompt:lunge?'':prompt,said:'',hidden:0,black:0,dot:lunge?0:1,tablet:false},'overlay');
    eq(f.drawn.length,3);assert(f.drawn.every(Number.isFinite));
    eq(f.pose,{name:'listener',shown:true,at:f.drawn.map(p=>round(p))},'actor');
    if(!lunge||f.k===b.steps){
      near(f.drawn[0],actor.x,'actor x');near(f.drawn[2],actor.z,'actor z');
    }
    if(!lunge)eq(f.caught,null);
    else{
      const elapsed=(f.k-b.steps)/hz;
      const advance=Math.max(0,Math.min(1,(elapsed-fall.turn/2)/(fall.face*fall.lunge)));
      eq(f.caught,{who:'listener',name:'The Listener',from:[round(actor.x),round(actor.z)],
        far:round(Math.hypot(actor.x-b.x,actor.z-b.z)),since:round(elapsed,3),k:round(advance,3),
        beam:true,black:elapsed>fall.turn+fall.face},'lunge');
    }
    for(const key of ['png','canvas','rgb'])assert.match(f[key],valid);
  }
  assert(before<a.end.clock.pictures);
}
async function pixels(a,dir){
  const wanted=['visit.json.gz'],retained=new Map();
  eq(a.frames.filter(f=>f.storage).map(f=>f.k),keep[a.name]);
  for(const f of a.frames){
    if(!f.storage)continue;
    const key=f.k+'.webp',b=take(join(dir,key));
    eq(f.storage,{file:key,length:b.length,hash:sha(b)},'stored capture');
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,height,3,f.rgb],'stored pixel');
    assert(data.some(x=>x>30),'black screen');
    wanted.push(key);retained.set(f.k,data);
  }
  eq(readdirSync(dir).sort(),wanted.sort());
  return retained;
}
async function adverse(a,dir,pkg,expected,v){
  const bad=[];
  function changed(label,mutate,check,why){
    const b=structuredClone(a);mutate(b);assert.throws(()=>check(b),why);bad.push(label);
  }
  const identity=b=>manifest(b,a.name,pkg),test=b=>replay(b,expected),screen=b=>display(b,v);
  changed('script',b=>b.script='0'.repeat(64),identity,/script response/);
  changed('response',b=>b.requests[0].n++,identity,/response/);
  changed('input',b=>b.commands='0'.repeat(64),test,/inputs/);
  changed('movement',b=>b.trace.feet[9][1]+=.001,test,/movement/);
  changed('memory',b=>b.trace.rows.at(-1).heardAt-=dt,test,/rules/);
  changed('screen',b=>b.changes.pop(),screen,/screen changes/);
  changed('report',b=>b.end.nights[0].jobsFixed=1,screen,/reports/);
  changed('pose',b=>b.frames.at(-1).pose.shown=false,screen,/actor/);
  changed('lunge',b=>b.frames.at(-1).caught.k=0,screen,/lunge/);
  const copy=structuredClone(a);copy.frames.find(f=>f.storage).rgb='0'.repeat(64);
  await assert.rejects(pixels(copy,dir),/stored pixel/);bad.push('rgb');
  return bad;
}
export async function review(game,tree,pin,root,negatives=false){
  sharp.cache(false);sharp.concurrency(1);
  const pkg=await compile(game,tree);eq(pkg.summary.manifest,pin);
  const retained={},records={},observations={},rejected=[];
  for(const name of Object.keys(runs)){
    const dir=join(root,'stride-'+name),b=take(join(dir,'visit.json.gz'));
    const a=observations[name]=JSON.parse(gunzipSync(b,{maxOutputLength:8000000}));
    manifest(a,name,pkg);
    const expected=input(name),{v,got}=replay(a,expected);
    display(a,v);retained[name]=await pixels(a,dir);
    if(negatives&&name==='wet')rejected.push(...await adverse(a,dir,pkg,expected,v));
    records[name]={visit:sha(b),...got,requests:a.requests.length,unique:new Set(a.requests.map(r=>r.key)).size,
      changes:a.changes,end:a.end.phase,frames:a.frames.map(f=>({k:f.k,t:f.t,phase:f.phase,mode:f.mode,
        room:f.player.room,heard:f.heard,lunge:f.caught?.k??null,rgb:f.rgb,kept:!!f.storage}))};
  }
  const {wet,pause,dry,early}=observations;
  eq([wet.version,wet.card],[dry.version,dry.card]);eq([wet.version,wet.card],[pause.version,pause.card]);
  eq([wet.version,wet.card],[early.version,early.card]);
  eq(wet.commands,dry.commands);assert.notEqual(wet.commands,pause.commands);
  const k=input('wet').s.stop-7*per;
  eq(wet.trace.feet.slice(k+1),pause.trace.feet.slice(k+1));
  eq(wet.trace.rows.slice(k/per+1),pause.trace.rows.slice(k/per+1));
  eq(wet.end,pause.end);
  const same=(a,b)=>marks.filter((k,i)=>a.frames[i].rgb===b.frames[i].rgb);
  const matched={pause:same(wet,pause),early:same(wet,early),dry:same(wet,dry)};
  eq(matched.pause,marks,'changing just the walk should not change any later picture');
  assert(!matched.early.includes(meet+per+1),'no visible search vs lunge');
  pkg.site.clean();
  const summary={package:pkg.summary,version:wet.version,card:wet.card,records,matched,rejected,
    rgb:hash(Object.values(observations).map(a=>a.frames.map(f=>f.rgb)))};
  return {summary,retained};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [game,tree,pin,root,flag,...more]=process.argv.slice(2);
  eq(more,[]);assert(!flag||flag==='--negatives');
  const {summary}=await review(game,tree,pin,root,!!flag);
  console.log(JSON.stringify(summary));
}
