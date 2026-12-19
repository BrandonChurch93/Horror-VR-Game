// R469. Match the controller stream, not just the outcomes. No state
// from the first visit is supplied to the second. No time resampling.
// node tools/lib/press-match.mjs out/work out/work/witness337.json [read]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {audit} from './press-audit.mjs';
import {hinged,triggered} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';

const [w,file,mode,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(['read',undefined].includes(mode)&&!extra.length);
eq(resolve(w),resolve('out/work'));eq(dirname(resolve(file)),resolve(w));
const input='src/xr/input.js',hashes={};
function load(key,limit=4e6){
  const bytes=read(join(w,key)),hash=sha(bytes);
  if(hashes[key])eq(hash,hashes[key]);hashes[key]=hash;
  return JSON.parse(key.endsWith('.gz')?gunzipSync(bytes,{maxOutputLength:limit}):bytes);
}
const changed=(a,b)=>{
  eq(Object.keys(a),Object.keys(b));
  return Object.keys(a).filter(k=>digest(a[k])!==digest(b[k]));
};
const plans=['old','new'].map((k,i)=>{
  const plan=load(k+'Plan337.json.gz'),release=i?triggered:hinged;
  const {game,tree,manifest,files}=release;
  eq(plan.summary,{game,tree,manifest,files});eq(plan.hash,digest(plan.cases.map(c=>c.row)));
  for(const [f,h] of Object.entries(plan.pin))eq(sha(read(join(w,i?'trial337':'trial336',f))),h);
  eq([plan.cases.length,plan.boundary.length,plan.guards.length],[12,30,28]);
  return plan;
});
eq(changed(...plans.map(p=>p.pin)),[input]);
eq(plans[0].guards,plans[1].guards);
eq(plans[0].hash,'2415272ec8abae2e3834936e3ee003a570c93b81469db90c966ab02222048ee6');
const counts=[];
for(const k of ['cases','boundary']){
  const a=plans[0][k],b=plans[1][k];
  const failures=[],edges=[],changes=[];
  for(const [i,x] of a.entries()){
    const y=b[i],{hand,gap,extra}=x.row;
    eq([hand,gap,extra,x.sample],[y.row.hand,y.row.gap,y.row.extra,y.sample]);
    eq([x.row.missed,y.row.missed],[!!extra&&gap===1,false]);
    const diff=x.row.held.flatMap((v,j)=>v===y.row.held[j]?[]:[j]);
    eq(diff,extra?[0]:[]);
    if(extra)changes.push(i);
    if(x.row.missed){
      failures.push([hand,gap,extra]);
      eq(x.commands,[[41,13],[110,13]]);eq(y.commands,[...x.commands,[111,13]]);
      eq(x.last.slice(0,-1),y.last.slice(0,-1));
      eq(changed(x.last.at(-1),y.last.at(-1)),['sw','events','sounds']);
    }else{
      eq([x.commands,x.last,x.row.trace],[y.commands,y.last,y.row.trace]);
    }
    if(gap>=13){
      const rule=gap===13?111:112;
      eq(y.commands.at(-1),[rule,13]);
      edges.push([hand,extra,1637+gap,rule]);
    }
  }
  eq([failures.length,edges.length,changes.length],k==='cases'?[2,0,6]:[4,12,20]);
  counts.push({set:k,total:a.length,was:a.length-failures.length,now:b.length,failures,edges,changes});
}

// An input change must not move the hinge or turn one of the failed,
// stationary-hand controls into a pass by silently discarding a route.
function handles(){
  const before=load('after336.json'),after=load('hinge337.json');
  eq(hashes['after336.json'],'a2a1068ef38a5f36141b387652eecbd9952a10bb4d17d3f71e096e0ef9b9ebd0');
  // xr-shelter-check hashes the complete route packet *including* the
  // identity of the game. Recompute each one with the same locked rows.
  const matrix=load('grips324-a.json');
  eq(hashes['grips324-a.json'],'088ecae78fbdec3491bea14e6c7c52083f1ae63d1fc3638cd37dce6b2600ecee');
  for(const [i,report] of [before,after].entries()){
    const {game,tree,js,manifest}=i?triggered:hinged;
    const id=report.identity;
    eq([id.game,id.tree,id.js,id.manifest,id.sources[input],report.outcome.game],
      [game,tree,js,manifest,plans[i].pin[input],game]);
    eq(report.historical[0],hashes['grips324-a.json']);
    eq(report.outcome.measured,digest({...matrix,identity:id}));
  }
  eq(changed(before.identity,after.identity),['game','tree','js','manifest','sources']);
  eq(changed(before.identity.sources,after.identity.sources),[input]);
  eq([before.identity.grid,before.identity.walk],[after.identity.grid,after.identity.walk]);
  eq(changed(before,after),['identity','outcome']);
  eq(changed(before.outcome,after.outcome),['game','measured']);
  const old=load('afterPaired336.json'),now=load('regrip337.json');
  eq(hashes['afterPaired336.json'],'730ebed5c85ecd24daf5d1780f3f8d25d0ee87d20052cd31e26e7c611a7581d9');
  eq([old.report.game,now.report.game],[hinged.game,triggered.game]);
  eq(changed(old.report,now.report),['game']);eq(digest(old.rows),digest(now.rows));
  const {caught,readings,offAxis,wrong}=now.report,{normal,controls,falseEntries}=after.outcome;
  eq([caught,readings,offAxis,wrong,normal.routes,controls.routes,falseEntries],[24,2208,192,0,184,38,38]);
  return {caught,readings,offAxis,wrong,normal,controls,falseEntries};
}

// Check the entire stored traces, not just the suite totals. Some probes keep
// a tail of each run, so the number of saved samples is NOT a step count.
// The original four probes run unchanged in each of the clean checkouts.
function previousInputs(){
  const tests=[
    ['near',18,7,0,0,'e627c36deeb2b36a94a680afd3a66f8d8be27e09642701bf737ec85e6de89c15'],
    ['held',1466,46,16,56966,'a658390d25ee40421e0279560135b54515874c0a60eba6c6f6763508f1e87a90'],
    ['edge',2274,81,19,62206,'026b90befd64b3c7e8c7377775dfdfd8e7fb82f0e688bfe4bd57cc76c4c8eff8'],
    ['join',324,18,3,8604,'c0305354a6d1e583feb4fe17b1290043aec6df3a92f4857bb56125130150ed83']
  ];
  return tests.map(([id,runs,checks,notes,samples,rowsHash])=>{
    const test='tools/xr'+id+'.mjs';
    const reader=sha(read(test));
    const records=['old','new'].map((tag,i)=>{
      eq(sha(read(join(w,i?'trial337':'trial336',test))),reader);
      const p=load(tag+'337-xr'+id+'.json.gz',24e6),rows=p.rows??p.runs;
      eq(rows.length,runs);eq(digest(rows),rowsHash,id+' recorded inputs and outcomes');
      eq(rows.reduce((n,r)=>n+(r.pictures?.length??0),0),samples);
      if(id==='near'){
        eq(p.things,9);
        for(const r of rows){
          for(const key of ['one','two','three','four','five','six'])eq(r[key],true);
          eq(r.throwsToldTheRules,0);
        }
        return digest(p);
      }
      const {base,xr,...record}=p,game=i?triggered.game:hinged.game;
      eq([base,xr,p.dirty],[game,game,false]);
      eq([p.lines.length,p.lines.filter(l=>l.ok===true).length,p.lines.filter(l=>l.ok===null).length],
        [checks+notes,checks,notes]);
      return digest(record);
    });
    eq(records[0],records[1],id+' full report excluding only commit IDs');
    return {id,runs,checks,notes,samples,rowsHash,reader,full:records[0]};
  });
}

async function pair(hand){
  const take=async (tag,release,dir)=>{
    const name='press337-'+tag+'-'+hand;
    const result=await audit(join(w,dir),release.game,hand,join(w,name));
    const key=join(name,'visit.json.gz');
    eq(digest(load(key)),digest(result.r));eq(hashes[key],result.data.sha);
    for(const v of result.r.views.filter(v=>v.image)){
      const path=join(name,v.label+'.webp');
      hashes[path]=sha(read(join(w,path)));eq(hashes[path],v.image.lossless);
    }
    return result;
  };
  const {r:a,data:old}=await take('old',hinged,'trial336');
  const {r:b,data:now}=await take('new',triggered,'trial337');
  for(const k of ['device','version','card','eye','query','use','light','before','first','start','offset','presses','gaps'])
    eq(a[k],b[k],k);
  eq(old.input,now.input);eq(old.images,now.images);
  const resources=(requests,release)=>requests.map(({key,hash})=>
    key===release.asset?'script':key==='index.html'?'html':key+':'+hash).sort();
  eq(resources(a.requests,hinged),resources(b.requests,triggered));
  const changedAt=[];
  eq(a.feed.length,b.feed.length);
  for(const [n,f] of a.feed.entries()){
    const next=b.feed[n],diff=changed(f,next);
    if(!diff.length)continue;
    eq(diff,['intent']);eq([f.button,f.pressed,f.intent,next.intent],[false,false,true,false]);
    changedAt.push(f.step);
  }
  eq(changedAt,[1637,1652,1667]);
  const updates=[];
  for(const [i,prev] of a.beats.entries()){
    const v=b.beats[i],diff=changed(prev,v);
    if(!diff.length)continue;
    eq(diff,['sw','events','sounds']);
    eq([prev.sw,prev.events,v.sw,v.events,v.sounds],[-1,[],13,[{type:'click',room:'office',why:'breaker'}],
      [...prev.sounds,{what:'dead switch',room:'office',why:'breaker'}]]);
    updates.push(v.t);
  }
  eq(updates,[27.5]);
  for(const [i,v] of a.views.entries()){
    eq(changed(v,b.views[i]),v.label==='click'?['events','sounds']:[]);
  }
  const totals=[old,now].map(x=>x.log.reduce((n,v)=>n+v.response,0));
  eq(totals,[5,6]);eq([old.rejected,now.rejected],[14,14]);
  return {hand,steps:now.steps,beats:now.beats,input:now.input,old,now,changedAt,updates,totals};
}
const report={old:hinged.game,game:triggered.game,tree:triggered.tree,counts,
  guards:plans[1].guards.length,guardHash:digest(plans[1].guards),handles:handles(),controls:previousInputs(),
  pairs:[await pair('left'),await pair('right')],hashes};
eq(report.pairs[0].now.log,report.pairs[1].now.log);
eq(report.pairs[0].old.log,report.pairs[1].old.log);
const body=JSON.stringify(report)+'\n';
if(!mode)write(file,body,{flag:'wx'});
eq(read(file,'utf8'),body);
console.log('S14 same deadline and extended cases',counts.map(k=>[k.was,k.now,k.total]));
console.log('Matched controls',report.guards,report.guardHash,'Hiding checks',JSON.stringify(report.handles));
for(const t of report.controls)console.log('Unchanged',t.id,t.runs,t.checks,t.notes,t.samples,t.full);
for(const p of report.pairs)
  console.log(p.hand,p.steps,p.beats,p.changedAt,p.updates,p.totals,'identical stereo pairs',Object.keys(p.now.images).length);
console.log('Pair SHA-256',sha(read(file)));
