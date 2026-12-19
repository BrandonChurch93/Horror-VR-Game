// R449. Read checks of the shipped game without starting a browser.
// node tools/lib/packed-bank-read.mjs BEFORE AFTER HTTP_JSON ISOLATED_JSON
//   ROOT_D ROOT_Q NEST_D NEST_Q BEFORE_Q HTTP_Q ABSENT_Q THROWS_Q
//   [--controls] [--report NEW_FILE]
// node tools/lib/packed-bank-read.mjs --engines BEFORE AFTER ISOLATED_JSON
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {sha,digest} from './locker-night.mjs';
import {mounts,missing,worker} from './static-night-package.mjs';
import {inspectBuild,measured,packed} from './comfort-release.mjs';
import {graph} from './packed-bank-package.mjs';
import {bundled} from './packed-bank-observe.mjs';
import {validateBank} from './static-bank-read.mjs';
import {rulesFor,http,play,photos} from './static-night-read.mjs';

const eq=assert.deepEqual;
const cases=['native','native','native','native','before','http','absent','throws'];
const small=[320,180,320,180];
const refHash='b4b8f26f700764c8c11263acca192a492010c6a92fd85a638456881b56cf597c';
const rowHash='7e87e1514f44a407cebf0dd609448c7f5200ffc6a724a8673308cfefeddb77f7';

// Separate diagnostic, not a substitute for observing the production cache.
// Use the very same row format and hash as the Chromium observer. A changed
// value *within* the local runtime is an error; report rather than hide any
// differences *between* the runtimes.
async function compareEngines(previous,current,baseline){
  const bytes=read(baseline);eq(sha(bytes),refHash);
  const ref=JSON.parse(bytes),proof=validateBank(ref);
  const page=ref.visits[3].rows;
  eq(digest(page),rowHash);
  const local=[];
  for(const [i,dir] of [previous,current].entries()){
    const {site,summary}=inspectBuild(dir);
    eq(summary.game,[measured.game,packed.game][i]);
    const {makeBank,levelOf}=await site.load('src/audio/bank.js');
    const bank=makeBank(ref.seed);
    eq([bank.names,bank.rate,bank.count()],[ref.names,proof.rate,0]);
    const rows=bank.names.map(name=>{
      const cue=bank.get(name),channels=cue.ch.map(a=>{
        assert(a instanceof Float32Array&&a.length>0&&a.every(Number.isFinite));
        return [a.length,sha(a)];
      });
      assert(Number.isFinite(cue.gain)&&cue.gain>0);
      return [name,cue.loop,cue.gain,cue.seconds,channels];
    });
    eq(bank.count(),proof.names);
    local.push({rows,levels:bank.names.map(name=>levelOf(name))});
    site.clean();
  }
  eq(local[0],local[1]);
  const {rows}=local[0],gains=[],samples=[];
  for(const [i,[name,loop,gain,duration,channels]] of rows.entries()){
    const [key,repeat,scale,seconds,other]=page[i];
    eq([name,loop,duration,channels.map(x=>x[0])],[key,repeat,seconds,other.map(x=>x[0])]);
    if(gain!==scale)gains.push([name,gain,scale]);
    const changes=channels.map(([,h],j)=>h!==other[j][1]?j:null).filter(x=>x!==null);
    if(changes.length)samples.push([name,changes]);
  }
  return {node:process.version,v8:process.versions.v8,chromium:ref.chromium,seed:ref.seed,
    unchangedInNode:rows.length,nodeRows:digest(rows),browserRows:digest(page),
    gains:gains.length,gainOnly:gains.filter(([n])=>!samples.some(([k])=>k===n)).length,
    maxGainDelta:Math.max(0,...gains.map(([,a,b])=>Math.abs(a-b))),
    sampleCues:samples.length,sampleChannels:samples.reduce((n,[,v])=>n+v.length,0),
    differingGains:gains,differingChannels:samples};
}

function packageCheck(data,old,current){
  eq(data.shared,127);eq(data.rows.length,2);
  const seam=[
    {kind:'done',starts:1,ended:1,fallbacks:0},
    {kind:'error',starts:1,ended:1,fallbacks:1},
    {kind:'no worker',starts:0,ended:0,fallbacks:1},
    {kind:'throws',calls:1,posts:0,ends:0,fallbacks:1,completions:1},
    {kind:'double',calls:1,posts:1,ends:1,fallbacks:0,completions:1},
    {kind:'partial',calls:1,posts:1,ends:1,fallbacks:1,completions:1}
  ];
  for(const [i,g] of [old,current].entries()){
    const checks=mounts.map((mount,j)=>({mount,verified:g.files,manifest:g.manifest,directory:true,
      notFound:[missing,'data/dist.u16','tex/grime/grime_2k.jpg'].map(k=>mount+k)
        .concat(j?['/'+(i?packed:measured).asset]:[])}));
    eq(data.rows[i],{summary:g,checks,seam});
  }
}

// The coverage counts are for V8 entries, not branches guessed from a
// loading time or from the title's "ready" state. Match the exact code
// at each offset, even when that particular function was never entered.
function coverage(c,source,revision,mode,n){
  const old=mode==='before',ok=mode==='native',sent=ok||old||mode==='http';
  const start=source.indexOf(old?'put(e,t){n.has(e)||n.set(e,t)}':'put(e,t){r.has(e)||r.set(e,t)}');
  const center=source.indexOf('inWorker(',start);
  const end=source.indexOf('.postMessage({seed:e})',center);
  const ready=source.indexOf('.inWorker(n.Worker).then(')+'.inWorker(n.Worker).then('.length;
  assert(start>0&&start<center&&center<end&&end<ready);
  eq([c.hash,c.start,c.end,c.ready],[revision.js,start,end,ready]);
  const spans=new Map();
  for(const s of c.samples){
    const {a,b,count,head}=s;
    assert(Number.isInteger(a)&&Number.isInteger(b)&&b>a&&((a>=start&&a<end)||a===ready));
    assert(Number.isSafeInteger(count)&&count>=0);
    eq(head,source.slice(a,Math.min(b,a+50)));
    assert(!spans.has(a));spans.set(a,s);
  }
  function at(a,label,expected,body){
    const s=spans.get(a);assert(s,'missing coverage at '+a+': '+label);
    eq(s.name,label);eq(s.count,expected,label+' executions');
    if(body)eq(source.slice(a,s.b),body,label);
    spans.delete(a);
    return s.count;
  }
  const put=at(start,'put',ok?n:0,source.slice(start,source.indexOf(',async all(',start)));
  const all=at(source.indexOf('async all(',start),'all',+!ok,source.slice(source.indexOf('async all(',start),center-1));
  const inWorker=at(center,'inWorker',1);
  const fn='()=>this.all()',fallback=at(source.indexOf(fn,center),old?'n':'r',+!ok,fn);
  // With no constructor the worker Promise executor is never entered.
  // V8 records that fact, but not the inner closures it never created.
  // Check its exact zero count and require all inner entries to be absent.
  const executor=source.indexOf('new Promise(',center)+'new Promise('.length;
  const after=end+'.postMessage({seed:e})}'.length;
  assert(center<executor&&executor<end&&source[after-1]==='}');
  const construct=at(executor,'',+(mode!=='absent'),source.slice(executor,after));
  const wait='()=>new Promise(e=>setTimeout(e,0))',timer='e=>setTimeout(e,0)';
  if(!ok){
    at(source.indexOf(wait,start),'e',n,wait);
    at(source.indexOf(timer,start),'',n,timer);
  }
  const msg=old?'e=>{e.data.done?o(!0):this.put(e.data.name,e.data.cue)}':
    'e=>{e.data.done?s(!0):this.put(e.data.name,e.data.cue)}';
  const error=old?'()=>o(!1)':'()=>s(!1)';
  let workerMessages=null,onerror=null;
  if(construct){
    const finish=old?'e=>{if(!a){a=!0;try{i?.terminate()}catch{}r(e?void 0:n())}}':
      'e=>{if(!o){o=!0;try{a?.terminate()}catch{}i(e?void 0:r())}}';
    at(source.indexOf(finish,executor),old?'o':'s',1,finish);
    workerMessages=at(source.indexOf(msg,center),old?'i.onmessage':'a.onmessage',ok?n+1:0,msg);
    onerror=at(source.indexOf(error,center),old?'i.onerror':'a.onerror',+(sent&&!ok),error);
  }
  const completed=at(ready,'',1,'()=>{c=!0}');
  eq(spans.size,0,'unexpected V8 entries');
  return {put,all,inWorker,construct,fallback,workerMessages,onerror,completed};
}

function bank(r,env,revision,ref,mode){
  const ok=mode==='native',error=mode==='http'||mode==='before',sent=ok||error;
  const n=ref.names.length,got=r.bank;
  eq([got.mode,got.ready,got.size,got.takes,got.refused,got.sameObjects,got.workers],
    [sent?'native':mode,true,n,[],[],ok?n:0,+sent]);
  eq(got.events,{starts:sent?[{seed:ref.seed}]:[],terminated:+sent,errors:+error,
    badMessages:0,untrusted:0,afterDone:0,throws:mode==='throws'?[[mounts[1]+bundled,'module']]:[],
    done:+ok,doneAt:ok?[[n,n]]:[],order:ok?[...ref.names,'#done']:[],exceptions:[]});
  // Compare every cue's label, loop flag, gain, duration, channel count,
  // sample count and SHA-256 of actual Float32 bytes to a page-only visit.
  eq(digest(got.rows),rowHash);eq(got.rows,ref.visits[3].rows);
  const counts=coverage(r.coverage,env.source,revision,mode,n);
  return {posts:got.events.starts.length,replies:got.sameObjects,done:got.events.done,
    workerErrors:got.events.errors,terminations:got.events.terminated,cached:got.size,
    digest:digest(got.rows),...counts};
}

function title(r,env,revision){
  eq(r.samples.length,1);eq(r.pictures,[]);
  const [s]=r.samples;
  eq([s.label,s.title,s.phase,s.starts,s.night,s.step,s.mode,s.tier,s.commit,s.seed,s.three],
    ['start',true,'title',{click:true,key:true},0,undefined,'live','quest',revision.game.slice(0,7),env.seed,'187']);
  eq([s.loc,s.viewport,s.lost,s.locked,s.bots,s.tablet,s.words,s.gloves,s.speed],
    [mounts[1]+'?tier=quest',small,false,false,false,false,null,false,1]);
  eq(s.sound,{on:true,context:'not started',made:true,cues:env.cues,takesRead:true,steps:0,stopped:false,rate:null});
  eq(r.trace,{inputs:[],ticks:[],loss:0});
  return null;
}

function check(r,i,both,ref){
  const mode=cases[i],before=mode==='before',revision=before?measured:packed;
  const {p,env}=both[+!before],nested=i>=2,quest=i===1||i>=3,native=mode==='native';
  const policy={worker:before?worker:bundled,failure:before?missing:mode==='http'?bundled:null,
    sent:native||before||mode==='http',titleOnly:!native};
  const plan={game:revision.game,camera:quest?2:4,look:[146,-24],small,
    photos:nested?(quest?['moon','beam']:['camera','threshold']):[]};
  eq([r.game,r.manifest,r.version,r.scenario,r.where,r.mount,r.tier,r.query,r.key,r.complete,r.exception],
    [revision.game,revision.manifest,ref.chromium,mode,nested?'nested':'root',mounts[+nested],quest?'quest':'desktop',
      quest?'?tier=quest':'','Digit'+plan.camera,true,undefined]);
  return {scenario:mode,where:r.where,tier:r.tier,http:http(r,p,env,nested,quest,policy),
    audio:bank(r,env,revision,ref,mode),play:native?play(r,env,nested,quest,plan):title(r,env,revision)};
}

// Reject tampered copies without changing the evidence for the real visit.
function challenge(records,both,ref,data){
  const probes=[
    [0,x=>x.scenario='before'],[0,x=>x.complete=false],[1,x=>x.game=measured.game],
    [2,x=>x.mount='/'],[3,x=>x.query=''],[5,x=>x.manifest=measured.manifest],
    [1,x=>x.workers=[]],[3,x=>x.server.find(q=>q.key===bundled).hash='bad'],
    [0,x=>x.server.find(q=>q.key===bundled).type='text/html'],
    [5,x=>x.network.find(q=>q.url.endsWith(bundled)).status=200],
    [5,x=>x.network.find(q=>q.url.endsWith(bundled)).failed='net::ERR_ABORTED'],
    [4,x=>x.network.find(q=>q.url.endsWith(missing)).failed='net::ERR_FAILED'],
    [4,x=>x.server.find(q=>q.key===missing).n++],[6,x=>x.allowed.pop()],
    [7,x=>x.network.push({})],[0,x=>x.network[0].viaSW=true],[0,x=>x.storage.cookies.push({})],
    [1,x=>x.stores.cache++],[2,x=>x.sockets.push('wss://example.invalid/')],
    [0,x=>x.blocked.push({})],[4,x=>x.errors.push('bad')],[6,x=>x.console.push('bad')],
    [3,x=>x.gloves.before=true],[3,x=>x.trace.ticks.at(-1).pitch++],
    [2,x=>x.trace.inputs[6].trusted=false],[3,x=>x.trace.ticks[17].cues.pop()],
    [3,x=>x.samples.find(t=>t.label==='moon').player.flashlight=true],
    [2,x=>x.samples[2].words.camera=5],[2,x=>x.pictures[0].after++],
    [4,x=>x.samples[0].sound.context='running'],[7,x=>x.samples[0].sound.made=false],
    [0,x=>x.bank.events.done++],[1,x=>x.bank.events.doneAt[0][1]--],
    [0,x=>x.bank.events.starts[0].seed++],[2,x=>x.bank.events.order.reverse()],
    [2,x=>x.bank.sameObjects--],[2,x=>x.bank.events.afterDone++],[0,x=>x.bank.events.untrusted++],
    [1,x=>x.bank.events.terminated--],[6,x=>x.bank.workers++],[5,x=>x.bank.events.errors--],
    [7,x=>x.bank.events.throws[0][1]='classic'],[0,x=>x.bank.rows[0][4][0][1]='other'],
    [5,x=>x.bank.rows.at(-1)[4][0][0]++],[2,x=>x.bank.rows[12][2]/=2],[4,x=>x.bank.rows.pop()],
    [0,x=>x.coverage.hash='bad'],[0,x=>x.coverage.samples[0].head='put'],
    [1,x=>x.coverage.samples.find(s=>s.name==='put').count--],
    [0,x=>x.coverage.samples.find(s=>s.name==='all').count++],
    [1,x=>x.coverage.samples.find(s=>s.head==='()=>this.all()').count++],
    [3,x=>x.coverage.samples.find(s=>s.name==='a.onmessage').count--],
    [4,x=>x.coverage.samples.find(s=>s.name==='i.onerror').count--],
    [6,x=>x.coverage.samples.find(s=>s.name==='all').count++],
    [6,x=>x.coverage.samples.find(s=>s.head.startsWith('i=>{let a')).count++],
    [6,x=>x.coverage.samples.find(s=>s.head==='e=>setTimeout(e,0)').count--],
    [7,x=>x.coverage.samples.splice(x.coverage.samples.findIndex(s=>s.name==='a.onerror'),1)],
    [7,x=>x.coverage.samples.find(s=>s.a===x.coverage.ready).count++]
  ];
  const before=digest([records,ref,data]);
  for(const [i,change] of probes){
    const copy=structuredClone(records[i]);change(copy);
    assert.throws(()=>check(copy,i,both,ref),{code:'ERR_ASSERTION'},String(change));
  }
  const tests=[x=>x.shared++,x=>x.rows[0].summary.faults=[],x=>x.rows[1].checks[1].verified--,
    x=>x.rows[1].seam[5].completions++];
  for(const change of tests){
    const copy=structuredClone(data);change(copy);
    assert.throws(()=>packageCheck(copy,both[0].g,both[1].g),{code:'ERR_ASSERTION'});
  }
  eq(before,digest([records,ref,data]));
  return probes.length+tests.length;
}

export async function readProduction(previous,current,staticFile,baseline,dirs,controls=false){
  eq(dirs.length,cases.length);eq(new Set(dirs.map(d=>resolve(d))).size,cases.length);
  const bytes=read(baseline);eq(sha(bytes),refHash);
  const ref=JSON.parse(bytes),proof=validateBank(ref);
  const {channels,samples,rate,names,chromium}=proof;
  eq([proof.digest,ref.seed,channels,samples,rate,names],[rowHash,1,246,30857960,48000,216]);
  const both=[];
  for(const [dir,revision] of [[previous,measured],[current,packed]]){
    const p=inspectBuild(dir),g=graph(p,revision),env=await rulesFor(p);
    eq([env.cues,env.rate,sha(env.source)],[names,rate,revision.js]);
    const {N}=await p.site.load('src/audio/numbers.js');
    const {makeBank}=await p.site.load('src/audio/bank.js');
    eq([N.seed,makeBank().names],[ref.seed,ref.names]);
    both.push({p,g,env});
  }
  const b=read(staticFile),data=JSON.parse(b);
  packageCheck(data,both[0].g,both[1].g);
  const results=[],records=[];
  for(const [i,d] of dirs.entries()){
    const buf=read(join(d,'record.json.gz')),r=JSON.parse(gunzipSync(buf));
    const result=check(r,i,both,ref);
    records.push(r);results.push({...result,hash:sha(buf),pictures:await photos(d,r)});
    const {audio:a,http:h}=result;
    console.log(i,result.scenario,r.where,r.tier,'GET',h.success,'of',h.requests,'+',h.lateCount,
      'gloves.',a.replies,'replies,',a.done,'done,',a.workerErrors,'errors,',a.fallback,'fallback,',a.completed,'ready');
  }
  for(const i of [0,1])eq(results[i].http,results[i+2].http);
  eq(results[0].http.responseBytes-results[1].http.responseBytes,
    both[1].env.big.reduce((n,key)=>n+both[1].p.files.get(key).b.length,0));
  const poses=i=>records[i].trace.ticks.map(t=>[t.x,t.z,t.yaw,t.pitch,t.flash]);
  eq(poses(2),poses(3));
  const shots=results.flatMap(x=>Object.values(x.pictures).map(([h])=>h));
  eq([shots.length,new Set(shots).size],[4,4]);
  const rejected=controls?challenge(records,both,ref,data):0;
  for(const {p} of both)p.site.clean();
  return {game:packed.game,tree:packed.tree,manifest:packed.manifest,previous:measured.game,
    localOnly:true,live:'UNKNOWN',audibility:'UNKNOWN',headset:'UNKNOWN',
    inventory:sha(b),reference:refHash,cues:{names,channels,samples,rate,seed:ref.seed,digest:rowHash},
    chromium,results,rejected};
}

const main=process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url;
if(main&&process.argv[2]==='--engines'){
  const args=process.argv.slice(3);eq(args.length,3);
  const evidence=await compareEngines(...args);
  console.log(JSON.stringify(evidence));
  console.log('Same-engine Node comparison SHA-256',digest(evidence));
}else if(main){
  const [previous,current,stat,ref,...rest]=process.argv.slice(2);
  const dirs=rest.splice(0,cases.length),controls=rest[0]==='--controls';
  if(controls)rest.shift();
  assert(!rest.length||(rest.length===2&&rest[0]==='--report'&&rest[1]));
  const report=await readProduction(previous,current,stat,ref,dirs,controls);
  const data=Buffer.from(JSON.stringify(report)+'\n');
  if(rest[1])write(rest[1],data,{flag:'wx'});
  console.log('Rejected',report.rejected,'altered copies. Report SHA-256',sha(data));
  console.log('R449 LOCAL PRODUCTION PASS. Live site, headset and audibility UNKNOWN.');
}
