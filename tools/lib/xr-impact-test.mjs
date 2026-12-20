// Diagnostics for xr-impact-read. No browser or runtime, and never
// mix the archived part with the new candidate's reports.
// node tools/lib/xr-impact-test.mjs [--archives]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {inspect,stills,coverage} from './xr-impact-read.mjs';
import {sha} from './xr-split-evidence.mjs';

const eq=assert.deepEqual,refused=[];
function reject(name,run){
  assert(!refused.includes(name));
  assert.throws(run,{name:'AssertionError'},name);
  refused.push(name);
}
// Enumerate all pairs of four equal-size disjoint blocks. This
// independently checks the overlap bounds, including their tightness.
const sizes=new Map(),bits=k=>k.toString(2).split('1').length-1;
const none={n:0,lit:null,mean:null,meanDark:null};
const q={oneStep:true,shown:true,leftOut:true,dark:0,left:0,anyLeft:1,right:0,anyRight:0,head:[none,none]};
let pairs=0;
for(let i=0;i<16;i++)for(let j=0;j<16;j++){
  const a=bits(i),b=bits(j);
  const head={n:6400,lit:b/4,mean:200,meanDark:50};
  const [one,two]=coverage({...q,left:a/4,head:[head,none]});
  eq(two,{changed:0,any:0,head:0,lit:0,common:[0,0]});
  eq([one.changed,one.head,one.lit],[a*1600,6400,b*1600]);
  const key=a+':'+b;
  if(!sizes.has(key))sizes.set(key,{want:one.common,count:[]});
  const s=sizes.get(key);eq(s.want,one.common);s.count.push(bits(i&j)*1600);pairs++;
}
for(const {count,want} of sizes.values())eq(want,[Math.min(...count),Math.max(...count)]);
for(const [key,value] of Object.entries({oneStep:false,shown:false,leftOut:false,dark:1,
  left:.0001,right:.1,anyRight:-1,anyLeft:1.1,head:[none,{...none,lit:1}]}))
  reject('sample:'+key,()=>coverage({...q,[key]:value}));
console.log(JSON.stringify({kind:'synthetic only',pairs,sizes:sizes.size,rejected:refused.length}));

if(process.argv[2]==='--archives'){
  const store='out/work/coldmetrics343',root='out/work/accept301',index=read(store+'.json.gz');
  eq(sha(index),'da412444af5a027e47f9a83ea9ad66f6b78db396de9e8856eecdd8d154646742');
  const entries=JSON.parse(gunzipSync(index));
  const i=entries.findIndex(r=>r.p===root+'/out/work/xrtest-part-2-of-3.json');assert(i>=0);
  const k=i-i%24,offset=entries.slice(k,i).reduce((a,r)=>a+r.z,0),item=entries[i];
  const z=read(store+'/'+k+'.block').subarray(offset,offset+item.z);
  eq(sha(z),item.digest);
  const bytes=gunzipSync(z,{maxOutputLength:item.b});
  eq([bytes.length,sha(bytes)],[item.b,'6cef4c62540a332deb2171775c32ec883ba300d8426f2a6b2bf3bfae5a795012']);
  const r=JSON.parse(bytes);
  assert(r.commit.length>=7&&'8ecbec4b6e2a602e7b6b7004517f0bd011d29b61'.startsWith(r.commit));
  const check=inspect(r);
  eq(check.results.map(x=>[x.who,x.firstStep,x.lastStep,x.shotAt,x.sampleCount]),
    [['statue',1,84,53,21],['lamp',0,84,28,22],['listener',0,84,28,22]]);
  const hashes=['e7a1fbac84f2bd03b8e03e71d5cf2bc0872cfa11e98e5956592c7b1ef8835a04',
    '18479136151dbba637316a690207d3f523ef79f455ee0ba486a83b91e65b32e3',
    'e21e1af7ac3cbb81648edcd07fbde6a55c20674da94ead9004e42d66c44e4f18',
    '3ab89da31b764272ae448d5350a42eafa91d3d89c611f6b0945996869498895c'];
  const frames=await stills(root,r.pictures.map((p,i)=>({path:p.file,sha256:hashes[i]})));
  const change=(name,fn)=>{
    const j=structuredClone(r);fn(j);assert.notDeepEqual(j,r);
    reject(name,()=>inspect(j));
  };
  change('not final',j=>j.verdict='NOT JUDGED');
  change('moved row',j=>j.checks.reverse());
  change('skipped',j=>j.checks[2].judged=false);
  change('single eye',j=>j.joints.eyes.pop());
  change('incorrect IPD',j=>j.joints.eyes[1][0]+=.002);
  change('missing pose',j=>j.joints.poses.pop());
  change('joint rotated',j=>j.joints.poses[2].deg+=1);
  change('wrong distance',j=>j.joints.poses[0].want[0].nearest+=.001);
  change('correlated wrong',j=>{
    const p=j.joints.poses[2];for(const a of [p.want,p.closed,p.open])a[1].nearest+=.002;
  });
  change('inside absent',j=>j.joints.poses[1].open[1].inside=[]);
  change('changed skin',j=>j.joints.poses[1].closed[0].joints.inside='shapes');
  change('clip hidden',j=>j.joints.poses[2].closed[0].cut=0);
  change('two left images',j=>j.pictures[2].tag=j.pictures[1].tag);
  change('wrong picture time',j=>j.pictures[1].catchStep--);
  change('stale picture',j=>j.pictures[2].step=j.pictures[1].step);
  for(const index of [0,1,2]){
    const edit=(label,fn)=>change(index+':'+label,j=>fn(j.catchFills[index]));
    edit('role',f=>f.by='wrong actor');
    edit('clock',f=>f.walk[10][0]++);
    edit('arc',f=>f.walk[9][3]=40);
    edit('end changed',f=>f.lungeOff.end.off+=1);
    edit('gapped',f=>f.near.steps.splice(17,1));
    edit('eye through',f=>f.near.steps[13][5]='|head');
    edit('right too close',f=>f.near.steps[4][2]=.049);
    edit('left cut',f=>f.near.steps[23][3]=1);
    edit('summary cut',f=>f.near.cut=[23]);
    edit('nearest',f=>f.near.least.d+=.002);
    edit('missing sample',f=>f.series.splice(4,1));
    edit('off-grid',f=>f.series[3].steps++);
    edit('second pose',f=>f.series[6].oneStep=false);
    edit('held flashlight',f=>f.series[7].leftOut=false);
    edit('noisy repeat',f=>{f.noise=f.noiseAny=.01;});
    edit('wrong peak',f=>f.most.leftAtStep++);
    edit('mistimed endpoint',f=>f.atLungeEnd.steps++);
    edit('wrong lighting',f=>f.lightOnHead.aimOff=10);
  }
  console.log(JSON.stringify({kind:'earlier archived catches only; not the candidate',commit:r.commit,
    report:sha(bytes),...check,frames,rejectedIncludingSynthetic:refused.length,tests:sha(JSON.stringify(refused))}));
}else eq(process.argv.length,2);
