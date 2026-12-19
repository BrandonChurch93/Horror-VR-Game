// Offline reader. No service calls and no new page visits. The receipt hash
// comes from the waiter, not a new hash of the potentially altered folder.
// node tools/lib/probe-check.mjs GAME RESULT_DIR RESULT_SHA [--controls] [--strict] [--write NEW_REPORT]
//   --timing-only: verify raw hardware timings, NOT local JPEGs. Never a full strict pass.
//   --software: read a separate probe-local capture. No hardware numbers can come from it.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync,lstatSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {plan} from './probe-plan.mjs';
import {recount,fixture} from './probe-time.mjs';
import {sha,digest} from './locker-night.mjs';
import {missing,worker,entry,sight,gloves} from './static-night-package.mjs';

const eq=assert.deepEqual,hashRE=/^[0-9a-f]{64}$/;
export const gpu=card=>typeof card==='string'&&/\bnvidia\b/i.test(card)&&/\bT4\b/i.test(card)
  && !/swiftshader|software|subzero|llvmpipe|softpipe|lavapipe/i.test(card);
const precise='1b50417113df512488a74a123d246f6784a6bc8d98f11d88948a29b3b57ce9f7';
const inventory=name=>Object.values(JSON.parse(read(new URL('../../data/'+name+'.json',import.meta.url))));
const models=inventory('statues'),light=inventory('light');

export function requests(row,p){
  const assets=new Map(p.list.map(([name,len])=>[name,len])), keys=new Set(), failures=[];
  let bytes=0;
  for(const [path,status,length] of row.requests) {
    if(path===missing) { failures.push(path); eq([status,length],[404,0]); continue; }
    assert(assets.has(path),path);eq([status,length],[200,assets.get(path)],path);
    keys.add(path);bytes+=length;
  }
  for(const key of ['index.html',entry])assert(keys.has(key),key);
  eq(failures,keys.has(worker)?[missing]:[]);
  // The light mammoth sits beside the full model, not inside light/.
  // Check both sets against the actual model data instead of path prefixes.
  eq([models.length,light.length,new Set([...models,...light].map(m=>m.file)).size],[9,9,18]);
  for(const m of [...models,...light])eq(p.list.find(t=>t[0]===m.file),[m.file,m.bytes,m.sha256,'model/gltf-binary']);
  const omit=new Set([...gloves,...(row.tier==='quest'?models.map(m=>m.file):[])]);
  const required=p.list.map(r=>r[0]).filter(name=>!omit.has(name));
  eq([...keys].sort(),required.sort());
  // makeGame reads the sight table. The second GET on a live page belongs
  // to installXR, which src/main.js does NOT call on ?mode=probe.
  eq(row.requests.filter(r=>r[0]===sight).length,1);
  eq(row.requests.map(r=>r[0]).sort(),[...required,missing].sort());
  const full=models.filter(m=>keys.has(m.file)).length;
  return {gets:row.requests.length,successfulNames:keys.size,full,bytes,failures};
}

export function shots(row,p) {
  const [w,h]=p.size,expected=row.pilot?[p.pilot]:p.sample;
  eq(row.shots.map(s=>s.frame),expected);
  for(const s of row.shots){
    const name=(row.pilot?'pilot':row.tier)+'-'+s.frame+'.jpg';
    eq([s.name,s.frames,s.quality,s.w,s.h,s.error,s.lost,s.opaque],[name,p.frames,p.quality,w,h,0,false,w*h]);
    assert(hashRE.test(s.sha)&&hashRE.test(s.jpeg)&&s.length>0);
    assert(s.hi>s.lo&&s.hi<=255&&s.lo>=0&&s.nonzero>0&&s.black>=0&&s.nonzero+s.black===w*h);
    const c=s.counts;
    for(const [key,data] of Object.entries(c))assert(Number.isSafeInteger(data)&&data>=0,key);
    assert(c.calls>0&&c.triangles>0&&c.shadowCalls<=c.calls&&c.shadowTriangles<=c.triangles);
  }
  eq(new Set(row.shots.map(s=>s.sha)).size,expected.length);
  eq(new Set(row.shots.map(s=>s.jpeg)).size,expected.length);
}

function pageFacts(row,p,card,pilot,tier,cold=false){
  eq([row.pilot,row.tier,row.outside,row.sockets,row.errors],[pilot,tier,0,0,[]]);
  eq(row.console,[]);
  const {info,facts,trace,words,focus,rawCard,drawn,page,webgl2,lost,maxTexture}=row.observed;
  eq([words,focus,webgl2,lost,trace.lost,trace.hidden],[true,'visible',true,false,0,false]);
  eq([info.mode,info.tier,info.gl.webgl2,info.gl.lost,info.gl.losses,facts.setting],
     ['probe',tier,true,false,0,tier]);
  eq([info.gl.card,rawCard,facts.card],[card,card,card]);
  eq([facts.drew,drawn,page,maxTexture],[p.size,p.size,[...p.size,1],info.gl.maxTexture]);
  eq([info.commit,info.three,info.name],[facts.commit,'187','Horror VR Game']);
  assert(info.commit.length>=7&&p.game.startsWith(info.commit));
  assert(facts.text.startsWith('PROBE   setting '+tier)&&facts.text.endsWith('COMMIT  '+info.commit));
  assert(facts.text.includes('CARD    '+card));
  const net=requests(row,p);
  shots(row,p);
  if(pilot||cold)eq([facts.loaded,facts.displayMs],[null,null]);
  else {
    assert(facts.loaded.ran&&!facts.loaded.lost&&facts.loaded.passes>0&&facts.loaded.ms>=0);
    assert(facts.displayMs>0&&Number.isFinite(facts.displayMs));
  }
  assert(facts.programs.length===3&&facts.programs.every(v=>Number.isSafeInteger(v)&&v>0));
  eq(facts.budget.eyes,tier==='quest'?2:1);
  return {net,facts,trace};
}
function walk(row,p,card,pilot,tier){
  assert(gpu(card));
  eq(row.query,'?mode=probe&tier='+tier+(pilot?'&warm=0&frames=2':'&warm=1'));
  assert(!('softwareFrames' in row));
  const {net,facts,trace}=pageFacts(row,p,card,pilot,tier);
  const laps=recount(trace.stamps,facts,pilot?2:p.frames);
  if(pilot)return {pilot,tier,net,frames:row.shots.map(s=>s.frame)};
  return {pilot,tier,net,trace:digest(trace.stamps),target: facts.pace,
    displayMs:+facts.displayMs.toFixed(3),laps,programs:facts.programs,warmMs:facts.loaded.ms,
    peakFlat:{calls:facts.second.mostCalls,triangles:facts.second.mostTriangles},
    frames:row.shots.map(s=>s.frame)};
}

function verify(report,p) {
  assert(!('kind' in report));
  eq([report.game,report.manifest,report.plan],[p.game,p.manifest,precise]);eq(digest(p),precise);
  eq(report.playwright,'1.55.0');
  eq(report.gpu.length,1);assert(/\bT4\b/.test(report.gpu[0]));
  assert(report.elapsed>0&&report.checks.length>0&&report.checks.length<=3);
  const chosen=report.checks.filter(c=>gpu(c.output?.card)&&c.output.valid&&
    c.output.pixel?.join(',')==='255,0,255,255');
  const common={game:p.game,manifest:p.manifest,plan:report.plan,allocated:report.gpu,
    checks:report.checks.map(c=>({version:c.version??null,render:c.output?.card??null,
      valid:c.output?.valid??false,problem:c.error??null})),vulkan:report.vulkan??null};
  if(report.status==='error'){
    assert(typeof report.error==='string'&&report.error.length>0);
    if(!chosen.length){
      eq([report.rows,report.stoppedAfter],[[],'initial']);
      eq(report.error,'RuntimeError: No verified T4 WebGL2 context; no game timings accepted');
    }
    return {...common,result:'UNKNOWN',error:report.error,stoppedAfter:report.stoppedAfter,measured:[]};
  }
  eq(report.status,'recorded');
  eq(chosen.length,1);eq(chosen[0],report.checks.at(-1));
  const card=chosen[0].output.card;
  eq(report.rows.length,3);
  const pilot=walk(report.rows[0],p,card,true,'desktop');
  const measured=p.names.map((name,i)=>walk(report.rows[i+1],p,card,false,name));
  return {...common,result:'MEASURED flat cloud browser only',pilot,measured};
}

async function pictures(dir,report,p,filename){
  const files=[filename], frames=[];
  for(const row of report.rows) for(const s of row.shots) {
    assert(/^(desktop|quest|pilot)-\d+\.jpg$/.test(s.name)&&!files.includes(s.name));
    const path=join(dir,s.name);assert(lstatSync(path).isFile());
    const b=read(path); eq([b.length,sha(b)],[s.length,s.jpeg]);
    const img=sharp(b,{failOn:'warning'}),{format,width,height}=await img.metadata();
    eq([format,width,height],['jpeg',...p.size]);
    const {channels}=await img.stats();
    assert(channels.some(c=>c.max>c.min));
    files.push(s.name);frames.push([s.name,s.jpeg,s.sha]);
  }
  eq(readdirSync(dir).sort(),files.sort());
  return {count:frames.length,inventory:digest(frames)};
}
function software(report,p){
  const card=report.rows[0].observed.rawCard;
  assert(!gpu(card)&&/swiftshader/i.test(card));
  eq([report.kind,report.game,report.manifest,report.plan,digest(p),report.rows.length],
    ['software-only',p.game,p.manifest,precise,precise,3]);
  assert(!('gpu' in report)&&!('status' in report)&&typeof report.cold==='boolean');
  const {cold}=report;
  const visits=report.rows.map((row,i)=>{
    const pilot=i===0,tier=pilot?'desktop':p.names[i-1],n=(pilot||cold)?2:8;
    eq(row.query,'?mode=probe&tier='+tier+'&warm='+Number(!pilot&&!cold)+'&frames='+n);
    eq(row.softwareFrames,n);
    const {net,facts,trace}=pageFacts(row,p,card,pilot,tier,cold);
    recount(trace.stamps,facts,n);
    return {pilot,tier,net,callbacks:trace.stamps.length,frames:row.shots.map(s=>s.frame)};
  });
  return {game:p.game,manifest:p.manifest,plan:precise,version:report.version,card,cold,visits,
    result:'Software only. Hardware frame rates UNKNOWN.',measured:[]};
}

export async function check(root,dir,pin,controls=false,mode='full'){
  assert(['full','software','timing'].includes(mode));
  const local=mode==='software',filename=local?'software.json':'result.json',file=join(dir,filename);
  assert(lstatSync(file).isFile());
  const data=read(file);assert(hashRE.test(pin));eq(sha(data),pin,'receipt');
  const p=plan(root),report=JSON.parse(data),validate=local?software:verify,r=validate(report,p);
  let proof;
  if(mode==='timing'){
    eq(readdirSync(dir),[filename]);
    proof={count:0,result:'No image bodies received. Local JPEG verification UNKNOWN.'};
  }else proof=await pictures(dir,report,p,filename);
  const result={pin,...r,proof};
  if(controls) {
    const tests=[a=>a.plan='bad',a=>a.game='bad',a=>a.manifest='bad'];
    if(local){
      assert.throws(()=>verify(report,p),assert.AssertionError);
      tests.push(a=>a.kind='hardware',a=>a.rows[2].softwareFrames=p.frames,a=>a.cold=!a.cold,
        a=>a.rows[2].query=a.rows[2].query.split('&frames=')[0],a=>a.status='recorded');
    }else tests.push(a=>a.gpu.push('T4'),
      a=>a.gpu[0]='other',a=>a.checks=[],a=>a.playwright='unknown',a=>a.elapsed=-1);
    if(local||report.status==='recorded')tests.push(
      a=>a.rows[1].observed.trace.stamps.pop(),a=>a.rows[1].observed.trace.hidden=true,
      a=>a.rows[2].observed.trace.lost++,a=>a.rows[1].observed.rawCard='NVIDIA T4 SwiftShader',
      a=>a.rows[2].observed.info.gl.card='llvmpipe',a=>a.rows[2].observed.facts.pace=60,
      a=>a.rows[1].observed.facts.loaded=local&&report.cold?{ran:true}:{ran:false},a=>a.rows[1].shots[0].counts.calls=0,
      a=>a.rows[1].outside++,a=>a.rows[2].sockets++,a=>a.rows[1].errors.push('error'),
      a=>a.rows[1].observed.facts.second.hitches++,a=>a.rows[0].shots[0].hi=a.rows[0].shots[0].lo,
      a=>a.rows[1].shots.pop(),a=>a.rows[2].requests.push(['unlisted',200,0]),a=>a.rows.reverse(),
      a=>a.rows[0].requests.push(a.rows[0].requests.find(t=>t[0]===sight)),
      a=>a.rows[2].requests=a.rows[2].requests.filter(t=>t[0]!==missing));
    else tests.push(a=>a.error='',a=>a.status='recorded');
    for(const alter of tests){
      const a=structuredClone(report);alter(a);
      assert.throws(()=>validate(a,p),assert.AssertionError);
    }
    for(const name of ['quest','desktop'])fixture(name);
    const rejected=['NVIDIA T4 SwiftShader','T4','NVIDIA T40','NVIDIA T4 llvmpipe','NVIDIA T4 Subzero',
      'NVIDIA T4 softpipe','NVIDIA T4 lavapipe','NVIDIA T4 software',null];
    assert(!rejected.some(gpu));
    console.log('Rejected',tests.length,'altered reports plus',rejected.length,'invalid card names.');
    eq(validate(report,p),r);eq(sha(read(file)),pin);
  }
  return result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [root,dir,pin,...args]=process.argv.slice(2);
  assert(!(args.includes('--software')&&args.includes('--timing-only')));
  const mode=args.includes('--software')?'software':args.includes('--timing-only')?'timing':'full';
  const r=await check(root,dir,pin,args.includes('--controls'),mode);
  if(args.includes('--write'))write(args[args.indexOf('--write')+1],JSON.stringify(r)+'\n',{flag:'wx'});
  console.log('QA 20',JSON.stringify(r));console.log('Read SHA-256',digest(r));
  if(args.includes('--strict')&&(!r.measured.length||mode!=='full'))process.exitCode=2;
}
