// R402/R410. Check *uninterrupted* hands and keyboard on A and B. Use after
// both per-build readers. The between-grips route, which MUST differ, has
// its own reader (valve-handoff-compare). These are staged jobs, not chases.
// node tools/lib/valve-parity-read.mjs A B LEFT_A LEFT_B RIGHT_A RIGHT_B KEY_A KEY_B
// Default: also require identical presentation ordinals. --steps: report those
// separately. A held XR picture can run zero steps (src/xr/index.js); a game
// step, a hand read, an eye buffer or a sound is never dropped for either mode.
import q from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,readdirSync,lstatSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {isDeepStrictEqual as same} from 'node:util';
import sharp from 'sharp';
const [pathA,pathB,...tags]=process.argv.slice(2),sha=b=>createHash('sha256').update(b).digest('hex');
const byStep=tags.at(-1)==='--steps';
if(byStep)tags.pop();
q(pathA&&pathB&&tags.length===6&&new Set(tags).size===6);
q(tags.every(s=>/^[A-Za-z0-9-]+$/.test(s)));
const inspect=path=>{
 const root=resolve(path);
 const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
 const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
 const run=['src','config','data','public','pipeline','index.html','package.json','package-lock.json','vite.config.js'];
 q.equal(git('status','--porcelain','--',...run),'');
 const files=git('ls-tree','-r','HEAD','--',...run).split('\n');
 const load=p=>read(root+'/'+p);
 const script=load('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
 return {rev,tree,script,bundle:sha(load('dist/'+script)),files,load};
};
const A=inspect(pathA),B=inspect(pathB);
for(const k of ['rev','tree','bundle'])q.notEqual(A[k],B[k]);
q.equal(A.files.length,B.files.length);
const changes=A.files.flatMap((f,i)=>f===B.files[i]?[]:[[f.split('\t')[1],B.files[i].split('\t')[1]]]);
q.deepEqual(changes,[['src/xr/fix.js','src/xr/fix.js']]);
const mismatches=[];
const digest=createHash('sha256');
const note=(role,where,k)=>{mismatches.push([role,where,k]);};
async function readOne(tag,build,role){
 const d='out/work/tablet-warning-'+tag+'/',bytes=read(d+'report.json'),r=JSON.parse(bytes);
 const {rev,tree,script,bundle,...measurements}=r;
 for(const [k,v] of Object.entries({rev,tree,script,bundle}))q.equal(v,build[k]);
 const key=role==='keyboard';
 q.deepEqual([r.complete,r.network,r.errors,r.test,r.kind,r.seed],[true,[],[],key?'valve keyboard':'free wheel',key?'jobs':'xr',1]);
 q.equal(key?r.tier:r.trial.hand,key?'desktop':role);
 q.equal(r.rows.at(-1).work,6);
 q.equal(r.asset,r.payload['props/valve_wheel.glb']);
 for(const [k,h] of Object.entries(r.payload)){
  q(!k.includes('..')&&!k.startsWith('/'));q.equal(sha(build.load('public/'+k)),h,k);
 }
 const ids=Object.keys(r.shots);
 q.equal(ids.length,key?5:13);const files=['report.json'];
 for(const [id,s] of Object.entries(r.shots)){
  const name=id.replace(/\d/g,n=>'abcdefghij'[n])+'.webp';
  q.equal(s.name,name);files.push(name);
  const f=d+name;q(lstatSync(f).isFile());const encoded=read(f);
  q.equal(sha(encoded),s.digest);
  const {info,data}=await sharp(encoded).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
  q.deepEqual([info.width,info.height,info.channels,s.width,s.height],[1280,key?720:640,3,1280,key?720:640]);
  q.equal(sha(data),s.rgb);q(/^[0-9a-f]{64}$/.test(s.png));
  digest.update(tag+' '+id+' '+s.rgb+'\n');
 }
 q.deepEqual(readdirSync(d).sort(),files.sort());
 console.log('Recording',role,tag,rev,sha(bytes));
 return measurements;
}
function compare(a,b,role){
 const keys=[...new Set([...Object.keys(a),...Object.keys(b)])];
 for(const k of keys){
  if(same(a[k],b[k]))continue;
  if(Array.isArray(a[k])&&Array.isArray(b[k])){
   if(a[k].length!==b[k].length)note(role,k,'length');
   for(let i=0;i<Math.min(a[k].length,b[k].length);i++){
    const m=a[k][i],n=b[k][i];
    if(same(m,n))continue;
    if(m&&n&&typeof m==='object'&&typeof n==='object'){
     const changed=[...new Set([...Object.keys(m),...Object.keys(n)])].filter(p=>!same(m[p],n[p]));
     note(role,k+'['+i+']',changed.join(','));
    }else note(role,k,i);
   }
  }else note(role,k,k==='shots'?Object.keys(a.shots).filter(p=>!same(a.shots[p],b.shots[p])).join(','):'value');
 }
}
let pictures=0,rows=0,ticks=0,counterDifferences=0;
function onSteps(r){
 const rest=r.rows.map(({frame,...observation},i)=>{
  q(Number.isSafeInteger(frame)&&frame>0);
  q(Number.isSafeInteger(observation.n)&&observation.n>0);
  if(i){
   q(frame>r.rows[i-1].frame);
   q(observation.step-r.rows[i-1].step>=observation.n);
  }
  return observation;
 });
 return {...r,rows:rest};
}
for(const [index,role] of ['left','right','keyboard'].entries()){
 let a=await readOne(tags[2*index],A,role),b=await readOne(tags[2*index+1],B,role);
 if(role!=='keyboard'){
  q.equal(a.rows.length,b.rows.length);
  const delta=a.rows.map((r,i)=>b.rows[i].frame-r.frame);
  const changed=delta.filter(n=>n!==0).length;
  console.log(role,'XR display ordinals differing',changed,'range B-A',Math.min(...delta),Math.max(...delta),
    'by row',JSON.stringify(delta));
  counterDifferences+=changed;
  const prior=a,steps=onSteps(a),other=onSteps(b);
  // This projection may drop exactly one key and must be lossless given its separate counter.
  q.deepEqual(steps.rows.map((s,i)=>({...s,frame:prior.rows[i].frame})),a.rows);
  q.deepEqual(other.rows.map((s,i)=>({...s,frame:b.rows[i].frame})),b.rows);
  if(byStep){a=steps;b=other;}
 }
 compare(a,b,role);
 const n=Object.keys(a.shots).length,t=a.events??a.ticks;
 pictures+=n;rows+=a.rows.length;ticks+=t.length;
 console.log(role,a.rows.length,'observations,',t.length,'tick records and',n,'whole pictures; identical',same(a,b));
 if(!same(a,b))q(mismatches.some(x=>x[0]===role));
}
console.log('Comparison',JSON.stringify({mode:byStep?'by fixed step':'raw',rows,ticks,pictures,counterDifferences,digest:digest.digest('hex'),differences:mismatches.length,first:mismatches.slice(0,12)}));
if(mismatches.length)process.exitCode=2;
else console.log(byStep?'UNINTERRUPTED FIXED STEP PARITY PASS':'UNINTERRUPTED RAW PARITY PASS');
