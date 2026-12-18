// The matched R436 recordings. See FLOWS.md for order and controls.
// A *completed* comparison can and should expose a failure.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import sharp from 'sharp';
import {hash} from './tablet-warning-fixture.mjs';
import {sensor,sight} from './valve-target-pixels.mjs';
import {near} from './valve-sight-pixels.mjs';

const [game,prior,...tags]=process.argv.slice(2);
const eq=assert.deepEqual,ok=tag=>/^[a-z0-9-]+$/i.test(tag);
assert(game&&ok(prior)&&tags.every(ok)&&tags.length===6&&new Set(tags).size===6);
const w='out/work',dir=tag=>join(w,'tablet-warning-'+tag);
const baseline=read(join(w,'valve-sight-'+prior+'.json')),archive=JSON.parse(baseline);
const git=(...args)=>execFileSync('git',args,{cwd:game,encoding:'utf8'}).trim();
const json=path=>JSON.parse(read(join(game,path)));
const map=json('data/map.json'),nav=json('data/nav.json'),feed=json('config/rules.json').stage.feed;
const lens=map.cams[0],job=map.jobs.find(j=>j.code==='J4');
const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
eq(git('status','--porcelain','--','src','data','config','tools','public','index.html',
  'package.json','package-lock.json','vite.config.js'),'');
eq([rev,tree],[archive.rev,archive.tree]);eq(archive.states,13);
eq(archive.modes,['live','camera','direct','action','seconds','notice']);
eq(archive.eyes.length,18);
const rawReport=t=>read(join(dir(t),'report.json'));
const reports=tags.map(t=>{const b=rawReport(t);return {tag:t,r:JSON.parse(b),digest:hash(b)};});
const [ref,control,live,bare,empty,neither]=reports.map(z=>z.r);
for(const {tag,digest} of reports.slice(0,2))eq(digest,archive.reports[tag]);
eq([ref.sight,control.sight],['live','action']);eq(ref.passes,control.passes);
const file=read(join(game,'dist/index.html'),'utf8').match(/src="\.\/(assets\/index-[-\w]+\.js)"/)?.[1];
eq(ref.script,file);eq(hash(read(join(game,'dist',file))),archive.bundle);
const files=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n'));
eq(Object.keys(ref.payload).length,archive.inputs);
for(const [p,sum] of Object.entries(ref.payload)){
  assert(files.has('public/'+p));eq(hash(read(join(game,'public',p))),sum);
}
const row=(r,k)=>r.rows.find(v=>v.id===k);
const details=({hash,lit,...rest})=>rest;
const subject=live.subject,node=subject.node;
assert(Number.isInteger(node)&&node>=0&&node<nav.N);
eq([nav.rooms[nav.room[node]].id,lens.name,lens.code],['lobby','Lobby','C1']);
assert(nav.cam[node]&1&&nav.indptr[node+1]>nav.indptr[node]);
const steps=[158,182,188,194,203,212],draws=steps.slice(1);
const stages=[['valve',184,182],['grasp',195,194],['turn',212,212],['lower',213,212]];
const ids=Object.keys(ref.shots);
eq(ids,['lift','rise','valve','grasp','turn','lower','both','last','expired']);
function inspect(r,i){
  const reference=i%2?control:ref,show=i<4;
  eq([r.rev,r.tree,r.bundle,r.seed,r.sight,r.tier,r.size,r.network,r.errors,r.complete],
    [rev,tree,archive.bundle,1,i%2?'action':'live','quest',[1280,640],[],[],true]);
  eq(r.passes.map(p=>p.step),steps);
  eq(r.rows.map(v=>v.step),[155,156,157,158,180,184,195,212,213,242,245,305,306]);
  // Includes the complete grip vectors, lens and eye matrices, wheel
  // angle, remaining time, warning, painted runs and every suppression.
  for(const [k,v] of Object.entries(reference)){
    if(!['shots','passes'].includes(k))eq(r[k],v,'unexpected '+k+' for '+tags[i]);
  }
  eq(Object.keys(r.shots),ids);
  eq(r.valveStand,[job.x,job.y,0,0]);
  eq(row(r,'turn').printed.join(' '),job.fix+' (5.5 s)');
  for(const [id,s,f] of stages){
    const v=row(r,id);
    eq([v.step,r.passes[v.draw.camera].step,v.drawn],[s,f,true]);
    eq(v.grips.map(h=>h.down),[id!=='valve',id!=='valve']);
    eq([v.wheel.left.held,v.wheel.right.held],[id!=='valve',id!=='valve']);
    eq(v.job.worked,id==='turn'||id==='lower'?.5:0);
  }
  for(const [j,p] of r.passes.entries()){
    eq(details(p),details(ref.passes[j]));
    eq(p.size,[feed.width,feed.height]);assert(p.lit>0&&p.lit<=p.size[0]*p.size[1]);
    eq(p.hash===ref.passes[j].hash,i<2||!j||!show,'unexpected camera difference at '+p.step);
  }
  if(i<2)return;
  eq(r.subject,{node,at:[nav.x[node],nav.y[node]],face:[lens.x,lens.y],visibility:show?'shown':'absent'});
  const o=r.observed;
  eq(o.draws,show?draws:[]);eq(o.passes.map(v=>v.step),steps);
  for(const [j,v] of o.passes.entries()){
    eq([v.placed,v.visible,v.awake],[j>0,!j||show,false]);
    for(const m of [v.pose,v.head])assert(m.length===16&&m.every(Number.isFinite));
    if(j){
      const [x,z]=r.subject.at,dx=lens.x-x,dz=lens.y-z,L=Math.hypot(dx,dz);
      eq(v.pose.slice(12,15),[x,0,z]);
      near(-v.pose[8],dx/L);near(-v.pose[10],dz/L);
      assert(Math.abs(v.head[13]-(map.creatures[0].tall-.2))<.01);
    }
  }
  eq(o.mips.map(({id,step,pass})=>[id,step,pass]),stages);
  for(const v of o.mips)assert(v.value.length===4&&v.value.every(Number.isFinite)&&v.value[3]>0);
  eq(o.mips[2].value,o.mips[3].value);
  eq(o.sensors.map(s=>s.step),[194,212]);
  for(const s of o.sensors){
    eq(!!s.geometry,show);eq(s.file,'sensor-'+s.step+'.rgba32f.gz');
    eq(s.raw,r.passes.find(p=>p.step===s.step).hash);
  }
}
function together(a,b){
  eq(a.passes,b.passes,'word omission changed the sensor');
  eq(a.observed,b.observed,'word omission moved the subject or changed the exposure');
}
function matched(a,b){
  const justPose=p=>p.map(({visible,...v})=>v);
  eq(justPose(a.observed.passes),justPose(b.observed.passes),'posed differently when hidden');
}
for(const [i,{r}] of reports.entries())inspect(r,i);
together(live,bare);together(empty,neither);matched(live,empty);matched(bare,neither);
const rejected=[];
function reject(name,fn){
  assert.throws(fn,{code:'ERR_ASSERTION'},'missed '+name);rejected.push(name);
}
for(const [label,edit] of [
  ['wrong game',r=>r.bundle=''],['failed load',r=>r.network.push('failure')],
  ['wrong target',r=>r.subject.at[0]+=.5],['woke up',r=>r.observed.passes.at(-1).awake=true],
  ['target not drawn',r=>r.observed.draws.pop()],['wrong pose',r=>r.observed.passes[2].pose[12]+=.1],
  ['stale feed',r=>row(r,'turn').draw.camera--],['different lens',r=>r.passes[5].proj[0]+=.01],
  ['wrong exposure',r=>r.observed.mips[2].pass--],['changed gain',r=>r.observed.mips[3].value[0]+=.1],
  ['timer omitted',r=>row(r,'turn').draw.paint.parts.pop()],['early credit',r=>row(r,'grasp').job.worked=.25],
  ['wrong grip',r=>row(r,'turn').grips[1].down=false],['late release',r=>row(r,'more').grips[0].down=true],
  ['lost hand',r=>row(r,'lower').grips[0].at[1]-=.02],['single eye',r=>row(r,'grasp').draw.eyes.pop()],
  ['substituted background',r=>r.passes[5].hash=ref.passes[5].hash],['wrong sensor',r=>r.observed.sensors[1].raw='']
]){
  const copy=structuredClone(live);edit(copy);reject(label,()=>inspect(copy,2));
}
function unpack(s,b){
  eq(hash(b),s.digest);
  const raw=gunzipSync(b);eq(hash(raw),s.raw);
  return raw;
}
function frameMeta(meta,data,id){
  eq([meta.name,meta.step,meta.width,meta.height],[id+'.webp',row(ref,id).step,1280,640]);
  eq(hash(data),meta.digest);
}
async function frame(i,id){
  const {tag,r}=reports[i],m=r.shots[id];
  if(m.reuse){
    eq(m.reuse,tags[i%2]);eq(m.digest,reports[i%2].r.shots[id].digest);
  }
  const encoded=read(join(dir(m.reuse??tag),id+'.webp'));
  frameMeta(m,encoded,id);
  const {data,info}=await sharp(encoded).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,hash(data)],[1280,640,3,m.rgb]);
  return data;
}
function gain({value:[r,g,b]}){
  const mean=.2126*r+.7152*g+.0722*b;
  return {mean,multiplier:Math.max(1,feed.level/Math.max(mean,.0001))};
}
const record={rev,tree,bundle:archive.bundle,prior:hash(baseline),inputs:archive.inputs,
  reports:Object.fromEntries(reports.map(r=>[r.tag,r.digest])),subject,states:ref.rows.length,
  rejected,exposures:steps,sensors:[],mips:[],eyes:[],pictures:[],issues:[]};
const measured=new Map();
for(const [j,step] of [194,212].entries()){
  const raw=[];
  for(const {r,tag} of reports.slice(2)){
    const s=r.observed.sensors[j],b=read(join(dir(tag),s.file));
    raw.push(unpack(s,b));
  }
  assert(raw[0].equals(raw[1])&&raw[2].equals(raw[3]));
  const p=live.passes.find(v=>v.step===step),g=live.observed.sensors[j].geometry;
  const value=sensor(p,g,raw[0],raw[2]);
  measured.set(step,value);record.sensors.push(value.summary);
  console.log('R436 sensor',JSON.stringify(value.summary));
  if(j===1){
    const bad=Buffer.from(raw[0]);bad.writeFloatLE(1+bad.readFloatLE(0));
    reject('extra sensor corner',()=>sensor(p,g,bad,raw[2]));
    reject('no sensor difference',()=>sensor(p,g,raw[0],raw[0]));
    reject('missing mesh',()=>sensor(p,{...g,indices:[]},raw[0],raw[2]));
    reject('bad sensor digest',()=>unpack(live.observed.sensors[j],bad));
  }
}
for(const id of ids){
  const rgb=[];
  for(const i of reports.keys())rgb.push(await frame(i,id));
  // Check both omitted and ordinary historical controls. A gain change,
  // subject or shadow outside its own live feed must not leak to the room.
  for(let i=0;i<2;i++){
    assert(rgb[i].equals(rgb[i+4]),'no-target does not match historical '+tags[i]+' '+id);
    eq(rgb[i].equals(rgb[i+2]),!stages.some(a=>a[0]===id),'unaccounted drawing '+id);
  }
  record.pictures.push(id);
  if(!['grasp','turn','lower'].includes(id))continue;
  const x=row(live,id),pass=live.passes[x.draw.camera].step;
  const m=r=>r.observed.mips.find(m=>m.id===id);
  const gains={id,pass,shown:gain(m(live)),absent:gain(m(empty))};
  record.mips.push(gains);
  console.log('R436 measured mip',JSON.stringify(gains));
  for(const eye of [0,1]){
    const frames=rgb.slice(2),view=sight(x,eye,frames,measured.get(pass));
    const old=archive.eyes.find(z=>z.id===id&&z.eye===view.eye);
    eq(view.picture,old.area);eq(old.seconds.picture,0);
    record.eyes.push(view);
    const {figure:f,head:h}=view,t=f.thresholds[1];
    console.log('R436 eye',id,view.eye,'box',view.box.join(','),'n',f.n,'ink',f.covered,
      'strong without/with words',t.off,t.on,'new/lost',t.new,t.lost,'to identical',f.zero,
      'head n/strong without/with',h.n,h.thresholds[1].off,h.thresholds[1].on,
      'sum peak-channel differences',f.off,f.on,'outside peak',view.peakBeyond);
    if(view.peakBeyond>8)record.issues.push([id,view.eye,'background changed strongly']);
    if(t.off===0)record.issues.push([id,view.eye,'no strong baseline target']);
    if(t.lost)record.issues.push([id,view.eye,'lost strong samples']);
    if(id==='turn'&&eye===0){
      const broken=Buffer.from(frames[0]);broken[0]^=255;
      reject('wrong eye digest',()=>frameMeta(live.shots[id],broken,id));
      reject('outside change',()=>sight(x,eye,[broken,...frames.slice(1)],measured.get(pass)));
    }
  }
}
for(const r of reports)eq(hash(rawReport(r.tag)),r.digest);
eq(record.eyes.length,6);
const text=JSON.stringify(record)+'\n',out=process.env.TARGET_REPORT;
if(out){
  assert(ok(out));
  write(join(w,'valve-target-'+out+'.json'),text,{flag:'wx'});
}
console.log('R436 subject complete',tags.length,'reports',record.pictures.length*tags.length,
  'stereo images',record.eyes.length,'eye comparisons',rejected.length,'damaged controls rejected',hash(text));
if(record.issues.length){
  console.log('R436 open',JSON.stringify(record.issues));process.exitCode=2;
}
