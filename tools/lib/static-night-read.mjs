// Independent re-read of QA 21 evidence on the specified, failing build.
// A successful evidence read is NOT a successful package. --strict exits
// 2 on the missing worker dependency. This tool never starts Chromium.
// node tools/lib/static-night-read.mjs GAME STATIC ROOT_D ROOT_Q NEST_D NEST_Q
//   [--controls] [--strict] [--report NEW_FILE]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {inspect,resources,checkLinks,admit,mounts,entry,worker,missing,sight,gloves} from './static-night-package.mjs';
import {game,tree,js,sha,digest,size,atBody} from './locker-night.mjs';

const eq=assert.deepEqual;
const manifest='6b28755026bc0bbaa810c6bcad999cee946377c5c4f11fe0c6d3edd7d38f322e';
const bytes=rows=>rows.reduce((n,r)=>n+r.n,0);
const near=(a,b,eps=1e-7)=>assert(Math.abs(a-b)<eps,a+' not near '+b);
const sorted=a=>a.slice().sort();
const fault={from:worker,kind:'module',spec:'./bank.js',path:missing,problem:'missing'};
const empty={cookies:[],origins:[]};

function packageTest(data,p){
  eq([p.summary.manifest,p.summary.game,p.summary.tree,p.summary.files],[manifest,game,tree,130]);
  eq(data.summary,p.summary);eq(data.list,p.list);
  eq(data.summary.faults,[fault]);
  eq(p.summary.edges.length,6);eq(p.summary.counts['model/gltf-binary'],69);
  eq(data.checks,mounts.map((mount,i)=>({
    mount,passed:p.list.length,manifest,folderIndex:true,
    controls:[missing,'missing.jpg','data/dist.u16','tex/grime/grime_2k.jpg'].map(k=>[mount+k,404])
      .concat(i?[[mounts[0]+entry,404]]:[])
  })));
  eq(sha(p.site.read('dist/'+entry)),js);assert(!p.files.has(missing));
  const imports=p.site.read('dist/'+worker).toString().match(/^import .+ from '(.+)';/gm);
  eq(imports,["import { makeBank } from './bank.js';"]);
  eq(p.files.get(worker).b.length,632);
}

// Counterfactual only: resolving the raw bank's imports from the missing
// URL neither modifies dist nor attributes these requests to the browser.
function bankOnly(p){
  const b=p.site.read('src/audio/bank.js'),refs=resources(missing,b);
  const {edges,faults}=checkLinks(refs,p.files);
  eq(edges,faults);assert(edges.every(e=>e.problem==='missing'));
  // The URL in the inWorker method is not another static import. No
  // recursive worker startup is implied by evaluating the source module.
  const other=edges.filter(e=>e.kind!=='module');
  eq(other,[{from:missing,kind:'URL',spec:'./bank-worker.js',path:'assets/bank-worker.js',problem:'missing'}]);
  const paths=sorted(edges.filter(e=>e.kind==='module').map(e=>e.path));
  eq(paths,sorted(['core/random.js','assets/synth.js','assets/numbers.js','assets/wav.js',
    ...['music','creatures','world','player','rooms'].map(n=>'assets/cues/'+n+'.js')]));
  return {hypothetical:true,source:sha(b),additionalMissing:paths,nonImport:other[0].path};
}

// Do not infer the lighter downloads from a URL prefix. In particular the
// mammoth's light copy lives beside rather than underneath its full model.
export async function rulesFor(p){
  const load=name=>JSON.parse(p.site.read(name));
  const light=load('data/light.json'),full=load('data/statues.json');
  eq(sorted(Object.keys(light)),sorted(Object.keys(full)));
  const big=[],small=[];
  for(const id of Object.keys(full)){
    for(const [version,out] of [[full,big],[light,small]]){
      const model=version[id],asset=p.files.get(model.file);
      eq([asset.hash,asset.b.length,asset.type],[model.sha256,model.bytes,'model/gltf-binary']);
      out.push(model.file);
    }
  }
  eq([big.length,new Set([...big,...small]).size],[9,18]);
  const show=load('config/showcase.json');
  assert(show.tiers.quest.draw.lightCopies&&show.tiers.desktop.draw.shadowCopies);
  const map=load('data/map.json'),rules=load('config/rules.json');
  const b=(await p.site.load('src/audio/bank.js')).makeBank();
  const time=await p.site.load('src/core/time.js');
  eq([time.BODY_PER_RULE,time.BODY_HZ,time.RULES_DT],[15,60,rules.dt]);
  eq(new Set(b.names).size,b.names.length);
  return {big,small,seed:show.seed,map,rules,bps:time.BODY_HZ,ratio:time.BODY_PER_RULE,
    cues:b.names.length,rate:b.rate,source:p.files.get(p.site.asset).b.toString()};
}

function coverage(c,{source,cues}){
  eq(c.hash,js);eq(sha(source),js);eq(c.samples.length,9);
  const begin=source.indexOf('inWorker(t=globalThis.Worker)');
  assert(begin>0&&begin===source.lastIndexOf('inWorker(t=globalThis.Worker)'));
  eq(c.start,source.lastIndexOf('async all(',begin));assert(c.start>0&&c.start<begin);
  eq(c.end,source.indexOf('i.postMessage({seed:e})',begin)+24);
  eq(c.samples.map(s=>s.name),['all','e','','inWorker','n','','o','i.onmessage','i.onerror']);
  eq(c.samples.map(s=>s.count),[1,cues,cues,1,1,1,1,0,1]);
  const heads=new Set();
  for(const {a,b,head} of c.samples){
    assert(Number.isInteger(a)&&Number.isInteger(b)&&b>a&&a>=c.start&&a<c.end&&b<=c.end+6);
    eq(head,source.slice(a,Math.min(b,a+48)));heads.add(a);
  }
  eq(heads.size,c.samples.length);
  const fn=i=>source.slice(c.samples[i].a,c.samples[i].b);
  eq(c.samples[0].a,c.start);eq(c.samples[3].a,begin);
  eq(fn(4),'()=>this.all()');eq(source.split(fn(4)).length,2);
  eq(fn(7),'e=>{e.data.done?o(!0):this.put(e.data.name,e.data.cue)}');eq(fn(8),'()=>o(!1)');
  assert(fn(3).includes('i.onerror='+fn(8))&&fn(3).includes('i.onmessage='+fn(7)));
  return {inWorker:c.samples[3].count,workerMessages:c.samples[7].count,
    error:c.samples[8].count,fallback:c.samples[4].count,all:c.samples[0].count,
    yieldCount:c.samples[1].count};
}

export function http(r,p,env,nested,quest,policy=null){
  const mount=mounts[+nested],query=quest?'?tier=quest':'';
  const module=policy?.worker??worker,failed=policy?policy.failure:missing;
  const sent=policy?.sent??true,lateKeys=policy?.titleOnly?[]:gloves;
  const omit=new Set([...gloves,...(quest?env.big:[])]);
  if(!sent)omit.add(module);
  const keys=[...p.files.keys()].filter(key=>!omit.has(key)).concat(sight);
  if(failed===missing)keys.push(missing);
  const url=k=>mount+(k==='index.html'?query:k);
  const plan=keys.concat(lateKeys);
  eq(r.normalEnd,{requests:keys.length,network:keys.length,allowed:keys.length});
  for(const name of ['blocked','errors','console','sockets','service'])eq(r[name],[],name);
  eq(r.workers,sent?[url(module)]:[]);eq(r.originCount,1);eq(r.fresh,empty);eq(r.storage,empty);
  eq(r.stores,{local:0,session:0,idb:0,cache:0});
  eq(r.gloves,policy?.titleOnly?undefined:{before:false,left:true,right:true,after:true});
  const origin='http://127.0.0.1';
  const asset=k=>k===failed?{type:'text/plain',n:0,status:404,hash:sha(Buffer.alloc(0))}:
    {type:p.files.get(k).type,n:p.files.get(k).b.length,status:200,hash:p.files.get(k).hash};
  const urls=new Map(plan.map(k=>[url(k),k]));
  for(const t of [r.server,r.allowed,r.network])eq(t.length,plan.length);
  for(const [part,start,end] of [['play',0,keys.length],['gloves',keys.length,plan.length]]){
    const expected=sorted(plan.slice(start,end).map(url));
    const observed=r.server.slice(start,end);
    eq(sorted(observed.map(q=>q.url)),expected);
    eq(sorted(r.network.slice(start,end).map(q=>q.url)),expected);
    eq(sorted(r.allowed.slice(start,end).map(q=>q[2])),expected);
    for(const [scope,method,path] of r.allowed.slice(start,end)){
      eq([scope,method],[part,'GET']);eq(admit(origin+path,origin,mount,method),null);
    }
    for(const q of observed){
      const k=urls.get(q.url),a=asset(k);
      eq([q.key,q.status,q.method,q.rejected,q.type,q.hash,q.n],[k,a.status,'GET',null,a.type,a.hash,a.n]);
      if(k===missing||k===module)eq(q.dest,'worker');
    }
    for(const q of r.network.slice(start,end)){
      const k=urls.get(q.url),a=asset(k);
      eq([q.part,q.method,q.status,q.type,q.n,q.viaSW],[part,'GET',a.status,a.type,a.n,false]);
      const kind=k==='index.html'?'document':k.endsWith('.js')?'script':/\.(?:jpg|png)$/.test(k)?'image':'fetch';
      eq(q.kind,kind);
      if(k===failed){
        // Chromium 159 distinguishes failure to fetch the worker itself
        // from aborting an import inside a worker that already loaded.
        eq(q.failed,k===module?'net::ERR_FAILED':'net::ERR_ABORTED');assert(!q.finished);
      }else{eq(q.finished,true);assert(!q.failed);}
    }
  }
  const play=r.server.slice(0,keys.length);
  eq(play[0].key,'index.html');
  eq(play.filter(q=>q.status!==200).map(q=>q.key),failed?[failed]:[]);
  const got=play.filter(q=>q.status===200);
  const late=r.server.slice(keys.length);
  eq(sorted(late.map(q=>q.key)),sorted(lateKeys));
  return {requests:play.length,distinct:new Set(keys).size,success:got.length,
    responseBytes:bytes(got),lateCount:late.length,lateBytes:bytes(late),failed,
    rejected:r.blocked.length,multiset:digest(sorted(keys))};
}

// The R449 production retest supplies a fixed, independent shot plan.
// No expectation may be taken from a recorded (potentially bad) visit.
export function play(r,env,nested,quest,plan=null){
  const {map,rules,bps,ratio}=env,door=map.doors.find(d=>d.code==='D20'),start=map.start;
  eq([door.a,door.b],[start.room,'sculpture']);
  const yaw=Math.atan2(start.x-door.x,start.y-door.y);
  const run=atBody(17)-atBody(11),v=rules.player.run/bps;
  const distance=step=>Math.max(0,Math.min(run,step-atBody(11)))*v;
  function pose(x,z,step,eps){
    const d=distance(step);
    near(x,start.x-d*Math.sin(yaw),eps);near(z,start.y-d*Math.cos(yaw),eps);
  }
  const n=plan?.camera??(quest?6:3),key='Digit'+n,last=nested?23:11;
  const look=plan?.look??[210,-47];
  const camera=map.cams[n-1];eq(r.key,key);
  const labels=['start','office','camera','lowered',...(nested?['threshold','door','moon','beam']:[]),'glove-check'];
  const boundaries=[undefined,0,6,11,...(nested?[14,17,20,23]:[]),last];
  eq(r.samples.map(s=>s.label),labels);eq(r.samples.map(s=>s.step),boundaries);
  const base=r.samples[1].page.steps;
  const photos=plan?.photos??(nested?[...(quest?[]:['lowered','threshold']),'camera','moon','beam']:[]);
  eq(sorted(r.pictures.map(s=>s.label)),sorted(photos));
  const small=plan?.small??[480,270,480,270],large=[size.width,size.height,size.width,size.height];
  for(const s of r.samples){
    const title=s.label==='start',tablet=s.label==='camera',after=s.label==='glove-check';
    eq([s.tier,s.mode,s.commit,s.seed,s.three,s.loc,s.lost,s.bots,s.speed,s.gloves],
      [r.tier,'live',(plan?.game??game).slice(0,7),env.seed,'187',r.mount+r.query,false,false,1,after]);
    eq(s.viewport,photos.includes(s.label)?large:small);
    eq([s.title,s.starts,s.phase,s.locked,s.night,s.tablet],[title,{click:title,key:title},title?'title':'night',!title,title?0:1,tablet]);
    const a=s.sound;
    eq([a.on,a.made,a.cues,a.takesRead,a.stopped],[true,true,env.cues,true,false]);
    // screen() returns null when the tablet is absent. The recorder maps
    // tabletTiles?.map(...); JSON therefore omits "buttons" in that state.
    if(!tablet){eq(s.words,null);eq(Object.hasOwn(s,'buttons'),false);}
    if(title){eq([a.context,a.steps,a.rate],['not started',0,null]);continue;}
    assert(Number.isInteger(s.page.steps));eq(s.page.steps-base,atBody(s.step));
    eq([a.context,a.steps,a.rate],['running',s.step,env.rate]);
    eq(s.time,Math.max(0,s.step-1)*rules.dt);
    const p=s.player;pose(p.x,p.z,atBody(s.step),0.00051);
    eq([p.hidden,p.holding,p.fixing,p.crouch,p.tablet],[null,null,null,false,tablet]);
    if(s.step<=11)eq(p.room,start.room);
    if(s.step>=17)eq(p.room,door.b);
    if(s.step===14)assert(Math.hypot(p.x-door.x,p.z-door.y)<0.01);
    if(s.step>0)eq(p.flashlight,s.label!=='moon');
    if(tablet){
      eq([p.cam,s.words.camera,s.words.cameras,s.words.name,s.words.noPicture],[n-1,n,map.cams.length,camera.name,null]);
      eq(s.words.clock,'12:00 AM');eq(s.words.jobs,[]);
      eq(s.buttons,map.cams.map((_,i)=>[i+1,i===n-1]));
    }
  }
  const {inputs,ticks,loss}=r.trace;eq(loss,0);eq(ticks.length,last);
  const down=(v,s)=>['keydown',v,s],up=(v,s)=>['keyup',v,s],keyPair=(v,s)=>[down(v,s),up(v,s)];
  const keys=[...keyPair('Enter',0),...keyPair(key,0),...keyPair('Tab',6)];
  if(nested)keys.push(down('ShiftLeft',11),down('KeyW',11),up('KeyW',17),up('ShiftLeft',17),
    ['mousemove',look,17],...keyPair('KeyF',17),...keyPair('KeyF',20));
  for(const e of inputs){
    assert(e.trusted&&!e.repeat);if(e.value!=='Enter')assert(e.locked&&e.phase==='night');
  }
  eq(inputs.map(e=>[e.type,e.value,e.step-base]),keys.map(([op,val,t])=>[op,val,atBody(t)]));
  for(const [i,t] of ticks.entries()){
    eq([t.step,t.t,t.body,t.brain,t.locked],[i+1,i*rules.dt,i*ratio,false,true]);
    pose(t.x,t.z,t.body,1e-7);
    const moved=t.body>atBody(11)&&t.body<=atBody(17);
    eq(t.pace,moved?'run':'still');
    // Body pace is instantaneous. The rules, however, receive the fastest
    // pace since the preceding tick (body.js). The final moving step falls
    // just after one callback. A 'steps' request is not an audible footfall.
    const travelled=distance(t.body)>distance(t.body-ratio);
    eq(t.cues,travelled?['music','steps']:['music']);
    eq(t.tablet,t.step>1&&t.step<=6);
    eq(t.flash,t.step<=17||t.step>20);
    if(t.step<=17){near(t.yaw,yaw);near(t.pitch,0);}
  }
  if(nested){
    const end=ticks.at(-1);near(end.yaw,yaw-0.0022*look[0]);near(end.pitch,-0.0022*look[1]);
    for(const t of ticks.slice(17)){near(t.yaw,end.yaw);near(t.pitch,end.pitch);}
  }
  for(const f of r.pictures){
    const s=r.samples.find(x=>x.label===f.label);
    eq([f.rule,f.before,f.after,f.room,f.pixels],[s.step,s.page.steps,s.page.steps,s.player.room,large]);
  }
  return {camera:camera.name,number:n,inputs:keys.length,rules:last,steps:atBody(last),
    movementRequests:ticks.filter(t=>t.cues.includes('steps')).map(t=>t.step),
    runSteps:nested?run:0,metres:distance(atBody(last)),cues:env.cues,gloves:r.gloves.after,
    lastRoom:r.samples.at(-1).player.room};
}

function test(r,index,p,env){
  const nested=index>=2,quest=!!(index%2);
  eq([r.game,r.manifest,r.where,r.mount,r.tier,r.query,r.complete,r.exception],
    [game,manifest,nested?'nested':'root',mounts[+nested],quest?'quest':'desktop',quest?'?tier=quest':'',true,undefined]);
  if(nested)eq(r.coverage,null);
  return {where:r.where,tier:r.tier,version:r.version,http:http(r,p,env,nested,quest),
    play:play(r,env,nested,quest),coverage:nested?null:coverage(r.coverage,env)};
}

export async function photos(folder,r){
  const out={};
  for(const f of r.pictures){
    const data=read(join(folder,f.label+'.jpg'));
    eq([data.length,sha(data)],[f.bytes,f.hash]);
    const s=await sharp(data).metadata();eq([s.format,s.width,s.height],['jpeg',size.width,size.height]);
    out[f.label]=[f.hash,f.bytes];
  }
  return out;
}

function rejectCopies(records,data,p,env){
  const probes=[
    [0,r=>r.complete=false],[2,r=>r.mount='/'],[1,r=>r.tier='desktop'],
    [0,r=>r.server.find(x=>x.key===missing).status=200],
    [0,r=>r.network.find(x=>x.url.endsWith(missing)).type='text/html'],
    [1,r=>r.network.find(x=>x.url.endsWith(worker)).finished=false],
    [1,r=>r.coverage.samples.find(x=>x.name==='i.onerror').count=0],
    [0,r=>r.coverage.samples.find(x=>x.name==='n').count=0],
    [0,r=>r.coverage.samples.find(x=>x.name==='i.onmessage').count=1],
    [1,r=>r.coverage.samples[0].count=2],[1,r=>r.coverage.hash='other'],
    [0,r=>r.storage.cookies.push({})],[3,r=>r.stores.cache++],
    [3,r=>r.blocked.push({})],[2,r=>r.sockets.push('wss://example.invalid/')],
    [0,r=>r.allowed.shift()],[2,r=>r.network[0].url='/'],[2,r=>r.service.push({})],
    [3,r=>r.server[1].hash='0'],[0,r=>r.server[2].n++],
    [3,r=>r.server.find(x=>x.key===sight).url=r.mount+env.big[0]],
    [2,r=>r.normalEnd.requests++],[2,r=>r.gloves.before=true],
    [0,r=>r.samples[0].sound.made=false],[3,r=>r.samples[2].sound.cues--],
    [1,r=>r.samples[2].words.camera=4],[3,r=>r.samples[3].player.tablet=true],
    [0,r=>r.samples[3].buttons=r.samples[2].buttons],
    [2,r=>r.trace.ticks[14].x--],[2,r=>r.trace.inputs[6].trusted=false],
    [2,r=>r.trace.ticks[17].cues.pop()],[3,r=>r.trace.ticks[18].cues.push('steps')],
    [3,r=>r.trace.ticks.at(-1).pitch=0],[3,r=>r.trace.loss++],
    [2,r=>r.samples.find(s=>s.label==='moon').player.flashlight=true],
    [2,r=>r.pictures[1].after++],[3,r=>r.pictures.shift()]
  ];
  for(const [i,mutate] of probes){
    const x=structuredClone(records[i]);mutate(x);
    assert.throws(()=>test(x,i,p,env),{code:'ERR_ASSERTION'},String(mutate));
  }
  const changes=[d=>d.list[0][1]++,d=>d.summary.faults=[],d=>d.checks[1].controls.pop()];
  for(const mutate of changes){
    const x=structuredClone(data);mutate(x);assert.throws(()=>packageTest(x,p),{code:'ERR_ASSERTION'});
  }
  const origin='http://127.0.0.1',m=mounts[1];
  eq(admit('https://example.invalid/a',origin,m),'outside origin');
  eq(admit(origin+'/a',origin,m),'outside mount');
  eq(admit(origin+m,origin,m,'POST'),'not GET');
  const negative=['/bank.js','https://example.invalid/a','../../x','bank.js','./fake.js','./'+sight.slice(7)];
  eq(checkLinks(negative.map(k=>[worker,'module',k]),p.files).faults.map(f=>f.problem),
    ['outside mount','outside mount','outside mount','not relative','missing','not JS']);
  return {mutations:probes.length+changes.length,paths:negative.length+3};
}

export async function audit(dir,staticFile,folders,{controls=false}={}){
  eq(folders.length,4);eq(new Set(folders.map(f=>resolve(f))).size,4);
  const p=inspect(dir),buffer=read(staticFile),data=JSON.parse(buffer);
  packageTest(data,p);const env=await rulesFor(p),records=[],results=[];
  for(const [i,path] of folders.entries()){
    const b=read(join(path,'record.json.gz')),r=JSON.parse(gunzipSync(b));
    const result=test(r,i,p,env);
    records.push(r);results.push({...result,hash:sha(b),pictures:await photos(path,r)});
  }
  eq(new Set(results.map(s=>s.version)).size,1);
  for(const i of [0,1])eq(results[i].http,results[i+2].http);
  const saved=env.big.reduce((a,k)=>a+p.files.get(k).b.length,0);
  eq(results[0].http.responseBytes-results[1].http.responseBytes,saved);
  for(const i of [2,3]){
    const a=records[i].trace.ticks;
    eq(a.map(t=>[t.x,t.z,t.yaw,t.pitch,t.flash]),records[2].trace.ticks.map(t=>[t.x,t.z,t.yaw,t.pitch,t.flash]));
  }
  const hashes=results.flatMap(s=>Object.values(s.pictures).map(([hash])=>hash));
  eq(new Set(hashes).size,hashes.length);
  if(controls){
    const before=digest([data,records]);
    const n=rejectCopies(records,data,p,env);
    eq(before,digest([data,records]));
    console.log('Rejected',n.mutations,'altered copies and',n.paths,'path controls; original unchanged.');
  }
  p.site.clean();
  return {game,tree,js,manifest,inventory:sha(buffer),localOnly:true,packageOK:false,dependency:fault,
    rawBankOnly:bankOnly(p),omitted:env.big,bytesSaved:saved,results};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,staticFile,...args]=process.argv.slice(2);
  const folders=args.splice(0,4);
  const pos=args.indexOf('--report'),report=pos===-1?null:args.splice(pos,2)[1];
  assert(args.every(k=>['--controls','--strict'].includes(k)));
  const a=await audit(dir,staticFile,folders,{controls:args.includes('--controls')});
  for(const row of a.results)console.log(row.where,row.tier,JSON.stringify(row.http),JSON.stringify(row.play),JSON.stringify(row.coverage));
  console.log('If only the raw bank were copied, additional unresolved imports:',a.rawBankOnly.additionalMissing.length);
  const b=Buffer.from(JSON.stringify(a)+'\n');
  if(report)write(report,b,{flag:'wx'});
  console.log('Report SHA-256',sha(b));
  console.log('R449 local package FAIL:',a.dependency.path,'is not emitted. No hosted verdict.');
  if(args.includes('--strict'))process.exitCode=2;
}
