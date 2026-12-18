// QA 15. Read the saved nights, not another browser run.
// node tools/lib/catch-review.mjs out/work/catches-TAG [--negatives] [--centres] [--require-nine]
// Exit 1: damaged evidence / wrong revision. Exit 2 with --require-nine:
// the checked rough build does not supply nine independent catches.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {Matrix4,Vector3} from 'three';
import {archive} from './statue-light-pixels.mjs';
import {hz,per,C,cast,seeds,times,planAll,hitTime,keySteps,fromLogs,plain,
  hash,sha,rules,map} from './catch-routes.mjs';
import {motion,inventory,progress} from './catch-poses.mjs';

const {cut,return:back}=keySteps;
const w=1280,h=720,blackRGB=sha(Buffer.alloc(3*w*h));
const decimal=(n,p=6)=>+n.toFixed(p);
const hex=/^[a-f0-9]{64}$/;
const distinct=a=>new Set(a.map(x=>hash(plain(x)))).size;
export const contact=who=>Math.ceil(hz*hitTime(who))+3;
function checkNear(actual,expected,id){
  if(Array.isArray(expected)){
    assert(Array.isArray(actual)&&actual.length===expected.length,id);
    for(let i=0;i<expected.length;i++)checkNear(actual[i],expected[i],id+'['+i+']');
    return;
  }
  assert(Number.isFinite(actual)&&Math.abs(actual-expected)<1e-6,id+': '+actual+' vs '+expected);
}

function readVisit(dir,v,i){
  const file='start-'+seeds[i]+'.json.gz';
  assert.equal(v.file,file);
  const packed=readFileSync(join(dir,file));
  assert.equal(sha(packed),v.gz);
  const bytes=gunzipSync(packed,{maxOutputLength:4*1024*1024});
  assert.equal(sha(bytes),v.raw);
  const r=JSON.parse(bytes);
  assert.deepEqual([v.seed,v.who,v.match],[seeds[i],r.meta.who,true]);
  return r;
}
function pageCheck(f,pixels,keep,black){
  const p=f.page;
  assert(p&&Number.isInteger(f.synced)&&f.synced>22);
  assert.match(p.png,hex);assert.match(p.rgb,hex);
  assert(Number.isInteger(p.peak)&&p.peak>=0&&p.peak<=255);
  assert(Number.isInteger(p.nonblack)&&p.nonblack>=0&&p.nonblack<=w*h);
  assert.equal(p.nonblack===0,black);assert.equal(p.peak===0,black);assert.equal(p.rgb===blackRGB,black);
  assert.equal('pack' in p,keep);
  if(!keep)return;
  // Nine entire RGB views are retained. For the rest, compare the scan
  // and digests captured before PNG disposal, not a reconstruction.
  const buf=pixels.read(p,null);
  let count=0,peak=0;
  for(let k=0;k<buf.length;k+=3){
    const v=Math.max(buf[k],buf[k+1],buf[k+2]);
    if(v)count++;
    peak=Math.max(peak,v);
  }
  assert.deepEqual([count,peak],[p.nonblack,p.peak]);
}
function projected(p,ref,eye,id){
  assert.equal(p.calls,1,id);assert.equal(p.shown,true);
  checkNear(p.transforms,ref.transforms,id+' pose');
  checkNear(p.head,ref.head,id+' head');checkNear(p.eye,eye,id+' eye');
  checkNear(p.distance,ref.distance,id+' distance');
  const world=new Matrix4().fromArray(p.camera);
  checkNear(new Vector3().setFromMatrixPosition(world).toArray(),eye,id+' camera');
  const v=new Vector3().fromArray(ref.head).applyMatrix4(world.invert());
  checkNear(p.xyz,v.toArray(),id+' view');
  v.applyMatrix4(new Matrix4().fromArray(p.view));
  checkNear(p.centre,[(1+v.x)/2,(1-v.y)/2],id+' centre');
  assert.equal(p.beam,ref.lit);
  assert.equal(p.spill,ref.lit?C.spill.candela:0);
  assert(Number.isFinite(p.minDepth)&&p.near>0);
  if(ref.u>=1-1e-10){
    assert(p.clipped===0&&p.minDepth>p.near,id+' through near plane');
    const [x,y]=p.centre,[l,t,r,b]=p.bounds;
    assert(l<=x&&x<=r&&t<=y&&y<=b&&x>=0&&x<=1&&y>=0&&y<=1,id+' centre outside picture');
  }
}

function checkNight(v,route,rig,entry,previous,primary,pixels){
  const {meta:m,i,trace}=route,{body,seed,who,caught,clock}=m;
  const {number:n,base}=entry,name=map.creatures[i].name;
  assert.deepEqual(v.entry,entry);
  assert.deepEqual([v.start,v.stopped,v.match],[seed,true,true]);
  assert.deepEqual(v.meta,JSON.parse(JSON.stringify(m)));
  assert.equal(hash(plain(v.trace)),m.trace);
  assert.deepEqual(plain(v.trace),trace);
  const audit=fromLogs(v.trace,who);
  for(const [k,val] of Object.entries(audit))assert.deepEqual(m[k],val);
  assert.deepEqual([rig.info.who,rig.info.body,rig.info.at],[who,body,caught]);
  const transitions=[['night',n,0],['caught',n,body],['title',n,body]];
  assert.deepEqual(v.transitions,transitions);
  const line='Night '+n+': '+name+' caught you at '+clock+', with 0 of '+rules.jobs.count+' faults fixed.';
  const r=v.result;
  assert.deepEqual([r.night,r.seed,r.win,r.reason,r.caughtBy,r.endT,r.clock,r.jobsFixed,r.order,r.line],
    [n,seed,false,'caught',who,caught,clock,0,m.order,line]);
  assert.deepEqual(v.frames.map(f=>f.offset),times(who));
  let last=-1;
  const visible=[];
  for(const f of v.frames){
    const a=f.offset,k=base+body+a,night=a<0,title=a>=back,black=!title&&a>=cut;
    const id='start '+seed+' at '+a,phase=night?'night':title?'title':'caught';
    assert.deepEqual([f.night,f.seed,f.k,f.phase,f.body],[n,seed,k,phase,body+Math.min(0,a)],id);
    assert(f.clock.steps===k&&Math.abs(f.clock.alpha-.5)<1e-7&&f.clock.pictures>last,id);
    last=f.clock.pictures;
    const elapsed=night?Math.floor((body+a-1)/per)*rules.dt:caught;
    assert.equal(f.t,elapsed);
    assert.deepEqual(f.screen,{title,last:title?line:previous,starts:{click:title,key:a>back},
      black:+black,hidden:0,dot:+night,closing:false},id);
    const exposure=primary&&a===-2*per,close=a===contact(who);
    const full=exposure||close||[cut-1,cut,cut+1,back-1,back,back+1].includes(a);
    const keep=exposure||(primary&&close)||(seed===seeds.at(-1)&&[cut-1,cut,back+1].includes(a));
    assert.deepEqual([f.width,f.height],[w/(full?1:4),h/(full?1:4)]);
    if(full)pageCheck(f,pixels,keep,black);
    else assert(!f.page&&f.synced===0);
    if(night||title){
      assert.equal(f.caught,null);assert.equal(f.pose===null,title);
      if(night)assert.equal(f.pose.spill,0);
      continue;
    }
    const discrete=progress(i,a/hz),from=rig.info.from;
    assert.equal(f.caught.who,who);assert.equal(f.caught.name,name);
    assert.deepEqual(f.caught.from,from.map(x=>decimal(x,2)));
    assert.deepEqual([f.caught.since,f.caught.k,f.caught.beam,f.caught.black],
      [decimal(a/hz,3),decimal(discrete.u,3),discrete.lit,a>cut],id);
    if(black){assert.equal(f.pose.spill,0);continue;}
    projected(f.pose,rig.frames[a],rig.info.eye,id);
    const {transforms,head,centre,distance,clipped,bounds,beam,spill}=f.pose;
    visible.push({a,transforms,head,centre,distance,clipped,bounds,beam,spill});
  }
  return {seed,who,body,batches:audit.batches,inputs:m.commands,shots:audit.shots,observed:visible.length,
    signature:hash(plain(visible)),pages:v.frames.filter(f=>f.page).length,transitions};
}

function rejectChanges(check,v){
  const at=(t,k)=>t.frames.find(f=>f.offset===k);
  const changes=[
    t=>t.entry.history++,t=>t.start++,t=>t.stopped=false,t=>t.match=false,
    t=>t.trace.feet[50][1]+=1,t=>t.trace.rows.at(-1)[7].shift(),
    t=>t.trace.rows.at(-1)[7][1].after+=.1,t=>t.transitions.splice(1,1),
    t=>t.result.caughtBy='wrong',t=>t.result.line='old result',t=>t.frames.pop(),
    t=>at(t,0).pose.transforms[0][0]+=.01,t=>at(t,0).pose.head[0]+=.1,
    t=>at(t,0).pose.centre[0]+=.1,t=>at(t,cut-1).pose.calls=0,
    t=>at(t,cut-1).pose.clipped++,t=>at(t,cut).caught.black=true,
    t=>at(t,cut).screen.black=0,t=>at(t,cut).page.nonblack=1,
    t=>at(t,cut+1).page.rgb='f'.repeat(64),t=>at(t,back-1).pose.spill=1,
    t=>at(t,back).screen.title=false,t=>at(t,back).screen.starts.key=true,
    t=>at(t,back+1).screen.starts.key=false,t=>at(t,back+1).clock.steps++,
    t=>at(t,back+1).page.pack='a'.repeat(64)
  ];
  for(const [i,change] of changes.entries()){
    const t=structuredClone(v);
    change(t);
    assert.throws(()=>check(t),err=>err.code==='ERR_ASSERTION'||err.code==='ENOENT','accepted change '+i);
  }
  return changes.length;
}

// The 80 x 80, four-pixel-square comparison in lead 922, applied to the
// retained, lossless, composed pages. This is screen detail, NOT an object
// mask or a measure of whether the player recognises a face.
function square(rgb,x,y){
  const left=x-40,top=y-40,grid=[],peak=[0,0,0];
  assert.equal(rgb.length,w*h*3);
  assert(left>=0&&top>=0&&left+80<=w&&top+80<=h);
  let white=0,black=0,above=0,max=0,pairs=0;
  for(let j=0;j<20;j++)for(let i=0;i<20;i++){
    let sum=0;
    for(let dy=0;dy<4;dy++)for(let dx=0;dx<4;dx++){
      const k=((top+4*j+dy)*w+left+4*i+dx)*3;
      const a=rgb[k],b=rgb[k+1],c=rgb[k+2];
      for(let z=0;z<3;z++)if(rgb[k+z]===255)peak[z]++;
      if(a===255&&b===255&&c===255)white++;
      if(a===0&&b===0&&c===0)black++;
      sum+=2126*a+7152*b+722*c;
    }
    // Compare integer sums before rounding; a difference of exactly 8
    // must not count. Left and above give each shared boundary only once.
    for(const next of [i?1:0,j?20:0])if(next){
      const delta=Math.abs(sum-grid[grid.length-next]);
      pairs++;max=Math.max(max,delta);
      if(delta>8*16*10000)above++;
    }
    grid.push(sum);
  }
  assert.equal(pairs,760);
  return {x,y,peak,white,black,pairs,above,max:decimal(max/(16*10000))};
}
export function centres({nights,pixels}){
  const rows=[];
  for(const v of nights)for(const f of v.frames)if(f.page?.pack){
    const rgb=pixels.read(f.page,null),view=square(rgb,w/2,h/2);
    const row={seed:f.seed,offset:f.offset,phase:f.phase,view};
    if(f.phase==='caught'&&!f.screen.black){
      const [x,y]=f.pose.centre;
      row.head=square(rgb,Math.floor(w*x),Math.floor(h*y));
    }
    rows.push(row);
  }
  assert.equal(rows.length,9);assert.equal(rows.filter(r=>r.head).length,4);
  const [cutPage,titlePage]=rows.slice(-2);
  assert.deepEqual([cutPage.offset,cutPage.view.black,cutPage.view.max],[cut,6400,0]);
  assert.equal(titlePage.phase,'title');assert(titlePage.view.above>0);
  return rows;
}

export function review(dir,negatives=false){
  const bytes=readFileSync(join(dir,'study.json')),b=JSON.parse(bytes),pixels=archive(dir,w,h);
  const {inv,visits}=planAll(),rigs=seeds.map(motion),poses=inventory(rigs);
  assert.equal(b.rev,'8ecbec4b6e2a602e7b6b7004517f0bd011d29b61');
  assert.equal(b.bundle,'9ea3fde9a5f0eab9fcae31549ddb1899a27aa925804a6592d36c22c253ac0232');
  assert.deepEqual([b.loaded,b.scripts,b.errors,b.network,b.title],[b.bundle,1,[],[],[true,'statue',true,0]]);
  assert.deepEqual([b.width,b.height,b.seed,b.tier,b.hz,b.per,b.C,b.inv],[w,h,seeds[0],'quest',hz,per,C,inv]);
  assert.deepEqual(b.visits.map(v=>v.seed),seeds);
  const nights=b.visits.map((v,i)=>readVisit(dir,v,i));
  const used=new Set(),stats=[];
  let base=0,rejected=0;
  for(const [i,v] of nights.entries()){
    const route=visits[i],rig=rigs[i],actor=b.actors[route.i],primary=!used.has(route.meta.who);
    assert.deepEqual(actor.nodes,rig.ids);assert(actor.headVertices>0);
    const entry={base,number:i+1,history:i};
    const check=r=>checkNight(r,route,rig,entry,nights[i-1]?.result.line??'',primary,pixels);
    stats.push(check(v));
    if(negatives&&i===nights.length-1)rejected=rejectChanges(check,v);
    base+=route.meta.body+back+1;used.add(route.meta.who);
  }
  const frames=nights.flatMap(v=>v.frames);
  assert.deepEqual(b.end.nights,nights.map(v=>v.result));
  assert.deepEqual(b.end.transitions,[['title',0,0],...stats.flatMap(s=>s.transitions)]);
  assert.deepEqual(b.end.clock,frames.at(-1).clock);
  const packed=frames.filter(f=>f.page?.pack);
  const files=['study.json',...b.visits.map(v=>v.file),...packed.map(f=>f.page.pack+'.rgbz')];
  assert.deepEqual(readdirSync(dir).sort(),[...new Set(files)].sort());
  const sum=k=>stats.reduce((n,s)=>n+s[k],0);
  const totals={body:sum('body'),rules:sum('batches'),poses:poses.samples,frames:frames.length,visible:sum('observed'),
    pages:sum('pages'),black:frames.filter(f=>f.page?.rgb===blackRGB).length,retained:packed.length,
    titles:frames.filter(f=>f.screen.title).length,shots:stats.flatMap(s=>s.shots).length,end:base};
  assert.deepEqual([totals.frames,totals.pages,totals.retained,totals.black,totals.titles],[171,66,9,27,18]);
  const groups=cast.map((who,i)=>{
    const group=stats.filter(s=>s.who===who),p=poses.rows[i];
    const frames=nights.find(n=>n.meta.who===who).frames;
    const f=frames.find(f=>f.offset===contact(who));
    const {distance,centre,bounds,minDepth}=f.pose;
    const [l,t,r,b]=bounds;
    // Only describe the entire displayed page at the projected head centre.
    // Do not assign visible pixels to a particular material from bounds alone.
    const rgb=pixels.read(f.page,null),x=Math.floor(w*centre[0]),y=Math.floor(h*centre[1]);
    const sample=(y*w+x)*3,centreRGB=[...rgb.subarray(sample,sample+3)];
    assert(centreRGB.some(v=>v>0));
    // Only the discrete sample positions below, not a continuous duration.
    // An off-screen pivot is not a vanishing head; record the overlap too.
    const outside=frames.filter(f=>f.offset>=0&&f.offset<cut&&f.pose.centre.some(k=>k<0||k>1))
      .map(({offset,pose:{centre,bounds:[l,t,r,b]}})=>({offset,centre:centre.map(v=>decimal(v)),
        overlaps:l<1&&r>0&&t<1&&b>0}));
    const approach=[0,6].map(k=>decimal(frames.find(f=>f.offset===k).pose.distance));
    return {who,starts:p.starts,targets:inv[i].targets,commands:distinct(group.map(s=>s.inputs)),
      outside,approach,
      soundRoutes:distinct(group.map(s=>s.shots)),centreRGB,
      sampled:distinct(group.map(s=>s.signature)),whole:p.distinct,jaw:p.posesVsHead,
      contact:f.offset,distance:decimal(distance),centre:centre.map(x=>decimal(x)),minDepth:decimal(minDepth),
      bounds:bounds.map(x=>decimal(x)),cropped:{left:l<0,top:t<0,right:r>1,bottom:b>1},
      shotKeys:inv[i].names,planned:inv[i].plans,files:inv[i].files};
  });
  const missing=groups.filter(g=>g.whole<g.targets.length||g.sampled<g.targets.length);
  const failures=missing.map(g=>g.who+': '+g.whole+' motion for '+g.targets.join('/'));
  if(groups[1].jaw===1)failures.push('Lamplighter jaw fixed to head, including rest');
  const summary={study:sha(bytes),routes:hash(visits.map(v=>v.meta)),rigs:poses.digest,
    browser:hash(stats),totals,groups,failures};
  return {summary,digest:hash(summary),nights,pixels,rejected};
}
if(fileURLToPath(import.meta.url)===resolve(process.argv[1]??'')){
  const [dir,...options]=process.argv.slice(2);
  assert(dir&&options.every(k=>['--negatives','--centres','--require-nine'].includes(k)));
  const evidence=review(dir,options.includes('--negatives'));
  const {summary,digest,rejected}=evidence;
  console.log('verified',JSON.stringify(summary.totals),'rejected',rejected);
  for(const key of ['study','routes','rigs','browser'])console.log(key,summary[key]);
  for(const row of summary.groups)console.log(JSON.stringify(row));
  console.log('summary',digest);
  if(options.includes('--centres')){
    const rows=centres(evidence);
    for(const row of rows)console.log('patch',JSON.stringify(row));
    console.log('patches',hash(rows));
  }
  console.log('No audio output tested; variant count is not approval of the art.');
  if(summary.failures.length){
    console.log('QA 15 FAIL:',summary.failures.join('; '));
    if(options.includes('--require-nine'))process.exitCode=2;
  }
}
