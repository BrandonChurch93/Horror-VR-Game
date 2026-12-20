// R471. node tools/lib/grip-relay-check.mjs out/work/PREFIX
//   [out/work/old337-xredge.json.gz out/work/new337-xredge.json.gz]
// Read only. No imports from the producer or the old/modified drivers.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {sha,digest} from './locker-night.mjs';
import {BODY_PER_RULE as period,RULES_DT} from '../../src/core/time.js';

const [prefix,...archives]=process.argv.slice(2),eq=assert.deepEqual;
assert(/^out\/work\/[a-z0-9-]+$/.test(prefix)&&(archives.length===0||archives.length===2));
const read=p=>readFileSync(p);
const cfg=JSON.parse(read('config/rules.json'));
const entering=1+period,inside=entering+period*Math.ceil(cfg.player.hideEnter/RULES_DT);
const code=JSON.parse(read('data/nav.json')).hides.findIndex(h=>h.code==='H20');
eq([code,entering,inside,cfg.stage.hide.lightOff],[19,16,91,true]);
const file=id=>prefix+'-'+id+'.json.gz',receipts=[];
function load(name){
  const bytes=read(name),raw=gunzipSync(bytes,{maxOutputLength:30e6}),r=JSON.parse(raw);
  eq([r.dirty,r.paired,r.replaced,r.xr],[false,true,[],r.base]);
  assert(/^[a-f0-9]{40}$/.test(r.base));
  receipts.push({name,base:r.base,gzip:sha(bytes),bytes:raw.length,raw:sha(raw)});
  return {raw,r};
}

// Compare every byte except the two revision values at the very start.
// Keep line results, stories, omissions, identities, and order in scope.
function normal(raw,id){
  const b=Buffer.from('{"base":"'+id+'","xr":"'+id+'",');
  assert(raw.subarray(0,b.length).equals(b));return raw.subarray(b.length);
}
let baseline,head;
const count=(xs,k)=>xs.reduce((s,x)=>s+x[k].length,0);
for(const name of [file('old'),file('current'),...archives]){
  const {raw,r}=load(name),all=r.runs,items=all.filter(x=>x.run.startsWith('thing: '));
  eq([r.lines.filter(l=>l.ok===true).length,r.lines.filter(l=>l.ok===null).length,r.lines.length],[81,19,100]);
  eq([all.length,count(all,'pictures'),items.length,count(items,'pictures')],[2274,62206,452,12012]);
  eq(digest(all),'026b90befd64b3c7e8c7377775dfdfd8e7fb82f0e688bfe4bd57cc76c4c8eff8');
  eq(digest(items),'69cd1e38fa8f0126e7ec0a15e3832945600fd9dfba51f4e63d2a16834264c8b0');
  const rest=normal(raw,r.base);
  if(!baseline){baseline=rest;head=r.base;}
  if(!archives.includes(name))eq(r.base,head);
  assert(rest.equals(baseline),'report mismatch beyond base/xr: '+name);
  console.log('full report',name,'matches after base/xr',rest.length,sha(rest));
}
const cases=mode=>{
  const {r}=load(file(mode+'-light'));
  eq([r.base,r.lines,r.runs],[head,[],[]]);return r.cases;
};
const old=cases('old'),now=cases('current');
const tagged=(rows,t)=>rows.find(r=>r.tag===t);
const byTag=(rows,t)=>rows.filter(r=>r.tag===t);
const changed=['leave','enter'],newNight=['night','restart'];

// Reconstruct each start from what the last source actually got to
// read, not the phase that the body moved into during that step.
function history(c,current){
  let source='vr',lastRead='free',seed=c.kind?1:83,prev,readCount=0,handoffs=0;
  for(const r of c.rows){
    const join=changed.includes(r.tag),night=newNight.includes(r.tag);
    if(night){
      if(prev){eq(r.tag,'restart');seed++;}else eq(r.tag,'night');
      lastRead='free';
      eq([r.at,r.phase,r.hidden,r.holding,r.torch,r.rule,r.ruleStep],[0,'free',-1,-1,true,false,0]);
    }else if(join){
      eq(r.tag,source==='vr'?'leave':'enter');
      source=source==='vr'?(current?'keys':'blank'):'vr';
      for(const key of ['at','phase','hidden','holding','torch','rule','ruleStep'])eq(r[key],prev[key],key);
      handoffs++;
    }
    eq(r.source,source);
    if(night||join){
      const args=[seed];
      if(join&&current)args.push({flashlight:prev.torch,phase:prev.phase,phaseWas:lastRead});
      eq(r.starts,source==='blank'?undefined:[{name:source,args}]);
      eq([r.reads,r.steps],[undefined,undefined]);
      if(source==='vr')eq(r.wish,night||!current||prev.torch);
    }else{
      assert(r.steps===0||r.steps===1);
      eq([r.starts,r.at,r.ruleStep],[undefined,prev.at+r.steps,Math.ceil(r.at/period)]);
      eq(r.rule,r.ruleStep!==prev.ruleStep?prev.torch:prev.rule,'wrong rule light '+r.tag);
      if(!r.steps){
        eq([r.reads,r.torch,r.holding,r.source],[undefined,prev.torch,prev.holding,'vr']);
      }else{
        eq(r.reads.length,1);const [i]=r.reads;
        eq(i.before,[prev.at,prev.phase,prev.torch,prev.holding]);
        eq(i.light,r.torch);lastRead=prev.phase;readCount++;
        if(source==='vr'){
          eq([i.grab,!!i.drop,i.use,r.wish],[r.grab,r.drop,r.use,r.torch]);
          if(i.drop)eq(i.drop,{dir:[0,-1,0],speed:0});
        }else{
          eq([i.grab,i.drop,i.use],[false,false,r.code==='KeyE']);
          if(source==='blank')eq([r.torch,r.code],[true,undefined]);
        }
      }
    }
    prev=r;
  }
  return [readCount,handoffs];
}

function checkPull(rows){
  const j=rows.findIndex(r=>r.tag==='pull'),up=rows[j-1];
  eq(byTag(rows,'pull').length,1);
  eq(rows.slice(j,j+3).map(r=>[r.tag,r.trigger,r.torch,r.at,r.steps]),[
    ['pull',true,!up.torch,up.at+1,1],['still down',true,!up.torch,up.at+2,1],
    ['released',false,!up.torch,up.at+3,1]]);
  eq(up.trigger,false);
  if(!tagged(rows,'held')){eq(up.source,'vr');return;}
  eq([up.tag,up.steps,up.eighths,up.wish],['up between steps',0,0,up.torch]);
  eq(rows.slice(j-4,j-1).map(r=>[r.tag,r.trigger,r.at,r.torch]),
    [2,1,0].map(k=>['held',true,up.at-k,up.torch]));
  eq(rows[j-5].tag==='enter'||rows[j-5].trigger,true);
}

function shelter(c,current){
  const {rows,origin,path,auto,dark}=c,free=path==='free'||path==='restart';
  const stats=history(c,current);
  const before=tagged(rows,'before'),first=tagged(rows,'first');
  eq([before.source,before.torch,byTag(rows,'off').length],[origin,!dark,+dark]);
  if(dark)eq(origin==='keys'?tagged(rows,'off').code:tagged(rows,'off').trigger,origin==='keys'?'KeyF':true);
  const j=rows.indexOf(first);
  const out=origin==='vr'?'leave':'enter',back=origin==='vr'?'enter':'leave';
  const expected=path==='stay'?[]:path==='bounce'?[out,back]:[out];
  eq(rows.slice(rows.indexOf(before)+1,j).filter(r=>changed.includes(r.tag)).map(r=>r.tag),expected);
  if(!free){
    if(origin==='keys')eq(tagged(rows,'use').code,'KeyE');
    else for(const k of ['grip','stroke'])eq(tagged(rows,k).closed,true);
    const edge=rows.find(r=>r.phase==='hidden');
    eq([edge.at,edge.torch,edge.reads[0].before[1],edge.hidden],[inside,!dark,'entering',code]);
    eq(rows.find(r=>r.phase==='entering').at,entering);
    for(const r of rows.slice(rows.indexOf(before),rows.indexOf(edge)))eq(r.torch,!dark);
    for(const r of rows.slice(rows.indexOf(edge)))eq([r.phase,r.hidden,r.holding],['hidden',code,-1]);
    if(path==='relit'){
      eq([tagged(rows,'auto').torch,tagged(rows,'relight').torch,tagged(rows,'manual').torch],[false,true,true]);
      eq(tagged(rows,'relight').code,origin==='keys'?'KeyF':undefined);
    }
    eq(first.at,inside+(path==='relit'?4:1));
    const settle=byTag(rows,'settle');eq(settle.length,2*period);
    for(const r of settle)eq([r.source,r.torch,r.trigger],[first.source,first.torch,first.trigger]);
    eq(settle.at(-1).rule,first.torch);
    if(first.source==='vr')eq(first.trigger,rows[j-1].tag==='enter');
  }else{
    eq(rows.every(r=>r.phase==='free'&&r.holding===-1),true);
    if(path==='restart')eq([tagged(rows,'fresh night').at,tagged(rows,'fresh night').torch],[1,true]);
  }
  const expectedLight=current?(path==='relit'||(!dark&&(free||!auto))):(path!=='stay'||!dark);
  eq(first.torch,expectedLight,[origin,path,auto,dark].join(' '));
  const hold=tagged(rows,'held');
  if(hold)eq(hold.torch,path==='restart'||!current||expectedLight);
  checkPull(rows);return stats;
}

function carried(c,current){
  const {rows,kind,gap,closed,dark,item}=c,stats=history(c,current);
  eq(stats[1],2);
  const pickup=kind==='owed'?'take open':'take',taken=tagged(rows,pickup);
  const held=tagged(rows,'held'),due=kind!=='kept'&&gap===0&&!closed;
  const finish=due?held:tagged(rows,'open again');
  eq([taken.holding,taken.grab,taken.steps],[item,true,1]);
  eq(rows.filter(r=>r.grab).length,1);eq(rows.filter(r=>r.drop).length,1);
  eq([finish.drop,finish.speed,finish.holding],[true,0,-1]);
  eq([byTag(rows,'flat').length,byTag(rows,'rise').length,byTag(rows,'after').length],[gap,6,3]);
  const between=rows.filter(r=>r.eighths===4).map(r=>[r.tag,r.steps,r.closed]);
  eq(between,kind==='kept'?[]:kind==='owed'?[['close between',0,true],['take open',1,false]]:[['open between',0,false]]);
  eq([held.closed,held.at,held.trigger,held.torch],[closed,tagged(rows,'leave').at+gap+1,true,!current||!dark]);
  eq(byTag(rows,'close again').length,+(!closed&&!due));
  const start=rows.indexOf(taken),end=rows.indexOf(finish),leave=rows.indexOf(tagged(rows,'leave'));
  const before=rows.indexOf(tagged(rows,'before')),pull=rows.indexOf(tagged(rows,'pull'));
  for(const [j,r] of rows.entries()){
    eq([r.phase,r.hidden,r.holding],['free',-1,j>=start&&j<end?item:-1]);
    if(j>=before){
      // A seed-only start can set the VR wish immediately. Until a
      // source is actually read the body still holds its previous light.
      const light=!dark||(!current&&r.at>rows[leave].at);
      eq(r.torch,j>=pull?!light:light);
    }
  }
  checkPull(rows);
  return {stats,due};
}

// Require the full cartesian product, not just the right number of rows.
const sides=['left','right'],bool=[false,true],items=[2,6,9,11,15,20,25,28,30];
const hideId=c=>[c.hand,c.origin,c.path,c.auto,c.dark].join('/');
const itemId=c=>[c.hand,c.code,c.item,c.kind,c.gap,c.closed,c.dark].join('/');
const project=c=>c.rows.map(r=>[r.tag,r.steps,r.eighths,r.trigger,r.at,r.phase,r.hidden,r.holding,r.closed,r.grab,r.drop,r.speed,r.use]);
function audit({hide,carry},current){
  const hs=new Set(),cs=new Set();
  let reads=0,switches=0,due=0;
  for(const hand of sides)for(const dark of bool){
    for(const origin of current?['vr','keys']:['vr']){
      for(const auto of bool)for(const path of ['stay','switch','bounce'])hs.add(hideId({hand,origin,path,auto,dark}));
      for(const path of ['free','restart',...current&&!dark?['relit']:[]])hs.add(hideId({hand,origin,path,auto:true,dark}));
    }
    for(const item of items)for(const kind of ['kept','owed','waits'])for(const gap of [0,1,5])for(const closed of bool)
      cs.add(itemId({hand,code:'N'+(item+1),item,kind,gap,closed,dark}));
  }
  for(const c of hide){assert(hs.delete(hideId(c)));const [n,k]=shelter(c,current);reads+=n;switches+=k;}
  for(const c of carry){
    assert(cs.delete(itemId(c)));
    const r=carried(c,current);reads+=r.stats[0];switches+=r.stats[1];due+=+r.due;
  }
  eq([hs.size,cs.size],[0,0]);
  const hidden=hide.filter(c=>!['free','restart'].includes(c.path));
  return {hide:hide.length,hidden:hidden.length,carry:carry.length,rows:count(hide,'rows')+count(carry,'rows'),
    reads,switches,due,deliberate:carry.length-due,items:items.length,projection:digest(carry.map(project))};
}
const prior=audit(old,false),actual=audit(now,true);
eq(prior.projection,actual.projection);
for(const [i,c] of now.carry.entries()){eq(itemId(c),itemId(old.carry[i]));eq(project(c),project(old.carry[i]));}
const differing={enteredLit:0,enteredDark:0,freeDark:0,beforeRestart:0};
let distinct=0,carryLight=0;
for(const c of old.hide){
  const current=now.hide.find(r=>hideId(r)===hideId(c));
  const a=tagged(c.rows,'first').torch,b=tagged(current.rows,'first').torch;
  if(a===b)continue;
  eq([a,b],[true,false]);distinct++;
  const k=c.path==='free'?'freeDark':c.path==='restart'?'beforeRestart':c.dark?'enteredDark':'enteredLit';
  differing[k]++;
}
for(const [i,c] of old.carry.entries()){
  const a=tagged(c.rows,'held').torch,b=tagged(now.carry[i].rows,'held').torch;
  eq([a,b],[true,!c.dark]);carryLight+=+(a!==b);
}
eq(differing,{enteredLit:6,enteredDark:8,freeDark:2,beforeRestart:2});
eq([distinct,carryLight],[18,324]);
console.log('seed-only',prior,'current',actual,'different first light on matched stands',distinct);
console.log('first light by circumstance',differing,'different at first returned grip read',carryLight);

// Reject altered copies by the same predicates used above, not an
// all-purpose stored checksum. Never rewrite even the scratch reports.
const rejects=[];
function reject(c,name,change){
  const copy=structuredClone(c);change(copy.rows);
  assert.throws(()=>c.kind?carried(copy,true):shelter(copy,true),{code:'ERR_ASSERTION'},name);rejects.push(name);
}
const bounce=now.hide.find(c=>c.path==='bounce'&&c.auto&&!c.dark&&c.origin==='keys');
const due=now.carry.find(c=>c.kind==='owed'&&!c.gap&&!c.closed&&c.dark);
reject(bounce,'lost previous read',r=>{tagged(r,'enter').starts[0].args[1].phaseWas='hidden';});
reject(bounce,'lost read on return',r=>{byTag(r,'leave').at(-1).starts[0].args[1].phaseWas='hidden';});
reject(bounce,'no auto-off',r=>{tagged(r,'first').torch=tagged(r,'first').reads[0].light=true;});
reject(bounce,'early rule',r=>{tagged(r,'first').rule=false;});
reject(bounce,'unobserved release',r=>{tagged(r,'up between steps').trigger=true;});
reject(bounce,'missing fresh pull',r=>{tagged(r,'pull').trigger=false;});
reject(now.hide.find(c=>c.path==='restart'&&c.dark),'dark new night',r=>{tagged(r,'restart').torch=false;});
reject(now.hide.find(c=>c.path==='relit'),'double auto-off',r=>{tagged(r,'first').torch=false;});
reject(now.hide.find(c=>c.path==='stay'&&!c.auto&&!c.dark),'ignored option',r=>{tagged(r,'first').torch=false;});
reject(due,'swung pending drop',r=>{tagged(r,'held').reads[0].drop.speed=1;});
reject(due,'lost pending drop',r=>{tagged(r,'held').drop=false;});
reject(due,'doubled drop',r=>{tagged(r,'open again').drop=true;});
reject(now.carry.find(c=>c.kind==='waits'&&c.gap===1&&!c.closed),'stale drop after keys',r=>{tagged(r,'held').holding=-1;});
reject(now.carry.find(c=>c.kind==='kept'&&c.closed),'early open',r=>{tagged(r,'held').closed=false;});
console.log('rejected',rejects.length,rejects.join(', '));
console.log('PASS',JSON.stringify({receipts,prior,actual,distinct,differing,carryLight,rejects}));
