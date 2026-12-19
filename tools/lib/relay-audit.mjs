// node tools/lib/relay-audit.mjs OLD NEW write|read out/work/witness340.json
// Use OLD - baseline to recheck the original visits on their own.
// OLD NEW replay [OUT] is for a fresh checkout without the earlier scratch files.
// It enforces the same reference hashes but cannot certify the old archives.
import q from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync,readdirSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import * as builds from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {route} from './mist-route.mjs';
import {replies} from './mist-check.mjs';
import {decode} from './mist-save.mjs';
import {inputs,sequence,updates,visit,hands,places} from './relay-check.mjs';
import {checkTitle} from './relay-title.mjs';
import {checkHide} from './relay-hide.mjs';

const [oldDir,dir,mode,path,...extra]=process.argv.slice(2),eq=q.deepEqual,w='out/work/';
const baseline=mode==='baseline',replay=mode==='replay';
q(!extra.length&&['baseline','write','read','replay'].includes(mode));
if(baseline)eq([dir,path],['-',undefined]);
const paths=baseline?[oldDir]:replay&&!path?[oldDir,dir]:[oldDir,dir,path];
for(const p of paths)eq(dirname(resolve(p)),resolve(w));
const old=await route(oldDir,builds.cased.game);
const next=baseline?null:await route(dir,builds.relayed.game);
if(next){
  for(const k of ['facts','main','open','hide','reference'])eq(next[k],old[k],k);
  eq(next.m.pkg.site.git('diff','--name-only',builds.cased.game,builds.relayed.game,'--','src','config','data','public').split('\n'),
    ['src/game/game.js','src/game/input.js','src/xr/input.js']);
}
const controller=sha(read('node_modules/iwer/build/iwer.min.js'));
const guards=[],visits={},archive={},pictures={},titles={},boundaries={};
let version,card;
function record(path){
  const bytes=read(path);
  return {data:JSON.parse(gunzipSync(bytes,{maxOutputLength:16e6})),pin:sha(bytes)};
}
function reject(label,f){
  q.throws(f,{code:'ERR_ASSERTION'},label+' must fail');guards.push(label);
}
function machine(a){
  card??=a.card;version??=a.version;
  eq([a.card,a.version,a.device==='Meta Quest 3'?a.iwer:a.device],[card,version,controller]);
  q(card.includes('SwiftShader'));
}
async function get(key,location,plan,kind,hand){
  const v=await visit(w+location,plan,kind,hand);
  machine(v.a);visits[key]=v.metadata;return v;
}

// Pin the two rejected no-press visits and the repeats with an intentional
// pull. Byte-check all their lossless frames; use only the unoccupied
// gallery image at 2251. An old hidden frame has the entry cut still up.
const original={
  open:['60ecfd42f9b3a5cccba6bbc5c2dadaf2e1fa083d4ad4c02412099bb9f2a1a20f','655fcac65603be719fa6ce6f3fa344606f56a2bbe69078b72544f5117c9011e0'],
  hide:['70f148e82e486674ca9b2c0f2cddb6259a0d2b5ddb889a66fe2687e84f94d7c5','d577eae31f376fd464a52ec9d15411896727c25647ad11631e5169f100dd3b78']
};
// Controls are separate measurements, not switch inputs for the test.
// Old build's settled pixels, then the rule history, state and pixels at
// the same mark in lead 956's intentional one-pull repeat.
const reference={
  open:{
    old:'4f2daddca195bf3c9d943dfd7be5186a33e2cf63225876f50102df149c610d54',
    rules:'c88cae9cbe740369da62db754f4b7267ec9e0cf4f43bbff164c2df0da446a2f4',
    state:'ec9801461e910dde631363371af751da914edd8a60ac0ef49c9e11b136e7016d',
    off:'95e5b3399339b4767980576abba70695e7e12eb85b83af3f2cf2af579294031e'
  },
  hide:{
    old:'777d7e24daa7e9808a5a7ab3ca2a8a8a748080aa0d5862fc41f1a9fe6280896f',
    rules:'9dd9c9144bdc77a0fbf3e0bec4a7c0c5ec6c01862a82367a92641051f8c79f96',
    state:'ce1594c9fa89ae424be73146609a296269a034ce3244eefea29ff818d0cd46b9',
    off:'b9e2530b7fdccd7e9f1f699238870bfc1a3e1372a7759328527b62f0a26f5ecd'
  }
};
async function historical(kind,correction,base){
  const dir=w+'mist338-new-xr-'+kind+(correction?'B':'');
  const {pin,data:a}=record(join(dir,'session.json.gz'));eq(pin,original[kind][Number(correction)]);
  machine(a);
  eq([a.release,a.served,a.view,a.kind,a.errors,a.size],[builds.misty,builds.misty.js,'stereo',kind,[],base.a.size]);
  for(const k of ['route','walk','fixture','query','title'])eq(a[k],base.a[k]);
  eq(a.history.geometry,base.a.history.geometry);
  eq(a.frames.length,19);eq(a.history.moves,2221);
  eq(a.frames.every(f=>f.state.torch===!correction&&f.eyes.beam===!correction&&f.state.spot.on===+!correction),true);
  const first=a.frames[0];
  eq([first.tag,first.state.k,first.state.t,first.eyes.veil.dark],['empty',2251,37.5,+(!correction&&kind==='hide')]);
  eq([first.eyes.head,first.state.pose],[base.by.settled.eyes.head,base.by.settled.state.pose]);
  if(correction){
    eq(a.entry.switch,[[2221,0,true,false,false,false],[2222,0,true,true,true,false],
      [2223,1,false,false,false,false],[2251,0,false,false,false,false]]);
    eq(a.history.steps.slice(-3).map(r=>r[5]),[false,false,false]);
  }else{
    eq(a.entry.switch,undefined);eq(a.history.steps,base.a.history.steps);
    eq(first.state,base.by.settled.state);
    eq(first.raw===base.by.settled.raw,kind==='open');
  }
  const cache=new Map();
  eq(readdirSync(dir).sort(),['session.json.gz',...Object.values(a.files).map(f=>f.path)].sort());
  for(const id of Object.keys(a.files))await decode(dir,a.files,id,cache);
  const rgb=cache.get(first.raw);
  eq(first.gl,[gl(rgb,800,0),gl(rgb,800,1)]);
  archive[kind+(correction?'B':'')]={dir,pin,frames:a.frames.length,files:cache.size,first:first.raw,
    cut:first.eyes.veil.cut,light:first.state.torch,switch:a.entry.switch??null,history:digest(a.history.steps)};
  return {a,first,rgb};
}
function difference(a,b,n){
  eq([a.length,b.length],[n*n*6,n*n*6]);
  const rows=[];
  for(let eye=0;eye<2;eye++){
    let changed=0,brighter=0,darker=0,delta=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((y*2+eye)*n+x);
      const d=a[i]-b[i],e=a[i+1]-b[i+1],f=a[i+2]-b[i+2],g=d+e+f;
      if(d||e||f)changed++;if(g>0)brighter++;if(g<0)darker++;delta+=g;
    }
    q(changed>0&&brighter>darker&&delta>0,'missing light difference in eye '+eye);
    rows.push({eye:eye?'right':'left',area:n*n,changed,brighter,darker,meanGain:delta/(3*n*n)});
  }
  return rows;
}
function challenge(v,hand,kind){
  const {a,mist}=v,prefix=kind+' '+hand+': ';
  const check=(name,mutate)=>{
    const copy=structuredClone(a);
    mutate(copy,Object.fromEntries(copy.frames.map(f=>[f.tag,f])));
    reject(prefix+name,()=>{
      inputs(copy,hand,false);updates(copy.history.steps,false);sequence(copy,hand,kind,false,mist);
    });
  };
  check('extra entry press',r=>r.history.inputs.unshift(['trigger',hand,1,2221,true]));
  check('held taken as fresh',(_,f)=>{f['lit-held'].eyes.wish=false;});
  check('first request on',(_,f)=>{f.joined.eyes.wish=true;});
  check('one step flash',(_,f)=>{f.first.state.torch=true;});
  check('stale mist',(_,f)=>{f.second.state.spot.on=1;});
  check('beam without a pull',(_,f)=>{f.settled.eyes.beam=true;});
  check('rules see light',r=>{r.history.steps[149][5]=true;});
  check('missed release',(_,f)=>{f['dark-up'].eyes.trigger=1;});
  check('false desktop reset',r=>{r.flat[1].state.torch=true;});
  check('wrong stick',(_,f)=>{f.walk.eyes.pad[1]=0;});
  check('scripted F',r=>{r.history.keys[0][2]=false;});
  check('missing eye',(_,f)=>{f.on.eyes.views=1;});
  check('entry still black',(_,f)=>{f.settled.eyes.veil.dark=1;});
}

for(const kind of places){
  const base=await get('old-'+kind,'base340-'+kind,old,kind,'right');
  const ref=reference[kind];
  eq(base.by.settled.raw,ref.old);
  let manual;
  if(!replay){
    await historical(kind,false,base);
    manual=await historical(kind,true,base);
    eq([digest(manual.a.history.steps),digest(manual.first.state),manual.first.raw],
      [ref.rules,ref.state,ref.off]);
  }
  if(!next)continue;
  const current=[];
  for(const hand of hands){
    const key=hand+'-'+kind,v=await get(key,'relay340-'+key,next,kind,hand);
    challenge(v,hand,kind);
    eq(v.a.before,base.a.before);
    eq(v.a.history.steps.slice(0,149),base.a.history.steps.slice(0,149));
    eq(digest(v.a.history.steps.slice(0,151)),ref.rules);
    if(manual)eq(v.a.history.steps.slice(0,151),manual.a.history.steps);
    const {settled:s,on}=v.by,was=base.by.settled;
    eq([s.eyes.head,s.state.pose,s.state.camera,s.eyes.veil],[was.eyes.head,was.state.pose,was.state.camera,was.eyes.veil]);
    eq([on.eyes.head,on.state.camera,on.state.actors],[s.eyes.head,s.state.camera,s.state.actors]);
    const n=v.a.size.height,off=v.pixels.settled;
    const observed={pull:difference(v.pixels.on,off,n)};
    // world/mist.js updates these two uniforms only while the spotlight is
    // visible. The historical manual correction followed one lit picture.
    // Here even that flash would be a failure. Check the untouched defaults
    // at every sample before the first pull, not just the final dark pixels.
    const unlit={pos:[0,0,0],dir:[0,0,-1]};
    for(const tag of ['joined','first','second','rule','settled']){
      const {on,pos,dir}=v.by[tag].state.spot;
      eq([on,pos,dir],[0,unlit.pos,unlit.dir],key+' inactive beam '+tag);
    }
    if(hand==='right'){
      // The old lit view gives the pose retained after the manual pull.
      // Preserve the original complete state digest. Require the new
      // state to match it except for the two independently checked vectors.
      const switched={...was.state,torch:false,beam:false,spot:{...was.state.spot,on:0}};
      eq([s.raw,digest(switched)],[ref.off,ref.state]);
      eq(s.state,{...switched,spot:{...switched.spot,...unlit}});
      q.notDeepEqual(s.state.spot.pos,switched.spot.pos);
      q.notDeepEqual(s.state.spot.dir,switched.spot.dir);
      if(manual){
        eq(s.raw,manual.first.raw);q(off.equals(manual.rgb));eq(s.gl,manual.first.gl);
        eq(switched,manual.first.state);
      }
      observed.neverLit=digest(s.state);
      observed.afterFlash=digest(switched);
      observed.entry=difference(base.pixels.settled,off,n);
      observed.manual=ref.off;
      reject('equal entry pictures '+kind,()=>difference(off,off,n));
    }
    pictures[key]=observed;current.push(v);
    console.log('LIGHT',key,JSON.stringify(observed),'MOTION',JSON.stringify(v.metadata.motion));
  }
  eq(current[0].a.history.steps,current[1].a.history.steps);
  eq(current[0].metadata.motion,current[1].metadata.motion);
}
for(const [n,p] of [[339,old],[340,next]]){
  if(!p)continue;
  for(const side of hands){
    const file=w+'title'+n+'-'+side+'.json.gz',{pin,data:a}=record(file);
    machine(a);replies(a.requests,p);
    const frames=checkTitle(a,p.release,side);
    if(p===next){
      eq(frames,titles['339-'+side].frames);
      const bad=structuredClone(a);bad.frames[3].beam=false;
      reject('new night dark '+side,()=>checkTitle(bad,p.release,side));
    }
    titles[n+'-'+side]={pin,file,frames,requests:a.requests.length};
  }
  for(const way of ['keys','enter','bounce']){
    const file=w+'edge'+n+'-'+way+'.json.gz',{pin,data:a}=record(file);
    machine(a);replies(a.requests,p);eq(a.route,p.hide.stats.commands);
    const edge=checkHide(a,p.release,way);
    boundaries[n+'-'+way]={file,pin,...edge,requests:a.requests.length};
    const ref=boundaries['339-keys'];
    eq(edge.before,ref.before);
    if(p===old&&way!=='keys'){
      q.notEqual(edge.history,ref.history);
      if(way==='bounce')eq(edge.history,boundaries['339-enter'].history);
    }else eq(edge.history,ref.history);
    if(p===next){
      const bad=structuredClone(a);bad.rows.at(-3).torch=true;
      reject('ignored first hidden read '+way,()=>checkHide(bad,p.release,way));
    }
    console.log('H20',n,way,edge.history);
  }
}
old.m.pkg.site.clean();next?.m.pkg.site.clean();
if(baseline)console.log('BASELINE CHECKED',Object.keys(visits),Object.keys(archive));
else{
  const prev=replay?null:record(w+'newPlan337.json.gz'),press=record(w+'press340.json.gz');
  const {cases,boundary,guards:controls,hash}=press.data;
  eq(digest({cases,boundary,guards:controls,hash}),'ea0771df6e1bda0748dee7f6e27c1dde6ed5e0006a18581a707e9abc190abc53');
  eq([press.data.summary.game,press.data.hash],[next.release.game,'1b7889195001f441d6ba7fc2c77db29d503c36340c9f0be0cfc626c6630e091a']);
  if(prev){
    eq(prev.pin,'1a8e1e6daa701a9d018e052d40bbd1db889da1185f0fdcbfd9feff140706e312');
    for(const k of ['cases','boundary','guards','hash'])eq(press.data[k],prev.data[k],k);
  }
  const result={old:old.release.game,game:next.release.game,tree:next.release.tree,version,card,controller,
    visits,archive,pictures,titles,boundaries,press:{control:prev?.pin??null,current:press.pin,rows:press.data.hash},guards};
  const rows=Object.values(visits);
  const totals=result.totals={sessions:rows.length,pictures:Object.keys(pictures).length,guards:guards.length,
    starts:Object.keys(titles).length,edges:Object.keys(boundaries).length};
  for(const metric of ['draws','flat','rules','requests'])totals[metric]=rows.reduce((a,r)=>a+r[metric],0);
  eq([totals.sessions,totals.pictures,totals.guards,totals.starts,totals.edges],[6,4,59,4,6]);
  const bytes=Buffer.from(JSON.stringify(result,null,2)+'\n');
  if(mode==='write'||(replay&&path)){
    const stat=statfsSync('.');q(stat.bavail*stat.bsize>2101248*1024+bytes.length+65536);
    write(path,bytes,{flag:'wx'});
  }
  if(path)q(read(path).equals(bytes));
  console.log('TOTALS',JSON.stringify(totals));
  console.log(replay?'REPLAY PASSED against pinned controls, old archives not read':'Measurement SHA-256',sha(bytes));
}
