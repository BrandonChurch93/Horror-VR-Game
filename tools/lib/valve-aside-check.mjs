// R436, lead 905. An isolated lateral prompt trial, not a pass on visibility.
// node tools/lib/valve-aside-check.mjs TRIAL REFERENCE LIVE BARE EMPTY NEITHER
// REFERENCE is the tag of the *original* valve-target-check report.
// An empty pair from the other pose is allowed only on proof of equality.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {hash} from './tablet-warning-fixture.mjs';
import {polygons,near} from './valve-sight-pixels.mjs';
import {sensor,sight} from './valve-target-pixels.mjs';

const [root,prior,...tags]=process.argv.slice(2),w='out/work/',eq=assert.deepEqual;
const valid=s=>/^[a-z0-9-]+$/i.test(s);
eq(tags.length,4);eq(new Set(tags).size,4);assert(tags.every(valid)&&valid(prior));
const archive=t=>{
  const a=read(w+'valve-target-'+t+'.json');
  const r=JSON.parse(a);
  eq(r.rev,'e3b5d9af6204a77e497ccde9e2446c23684a304b');
  eq(hash(a),new Map([[8029,'c4b7fb22dfa63fa9d24aecd8ba592b608af383e62c5a15b4dbf0c2cac7e8bf20'],
    [6007,'76444a13bfd03fd5a0f5a8a2531d96a304c806d0826dbd4632ecb87a348f568f']]).get(r.subject.node));
  return r;
};
const base=archive(prior),git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
eq(git('status','--porcelain','--','src','config','data','public','tools','package.json','index.html'),'');
eq(git('diff','--name-only',base.rev,rev,'--','src','config','data','public'), 'src/xr/index.js\nsrc/xr/words.js');
const script=read(root+'/dist/index.html','utf8').match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
const bundle=hash(read(root+'/dist/'+script));
const dir=t=>w+'tablet-warning-'+t+'/',report=t=>read(dir(t)+'report.json');
const get=(tag,ref)=>{
  const b=report(tag),digest=hash(b),r=JSON.parse(b);
  if(ref)eq(digest,ref.reports[tag]);
  return {tag,r,digest};
};
const history=ref=>Object.keys(ref.reports).slice(2).map(t=>get(t,ref));
const old=history(base),current=tags.map(t=>get(t)),node=base.subject.node;
const shared=current[2].r.subject.node!==node;
const compare=old.slice();
if(shared){
  eq([node,current[2].r.subject.node],[6007,8029]);
  const reference=history(archive('295first'));
  for(const i of [2,3]){
    compare[i]=reference[i];
    const a=old[i].r,b=compare[i].r;
    eq(a.rows,b.rows);eq(a.passes,b.passes);eq(a.observed.mips,b.observed.mips);
    eq(a.observed.sensors,b.observed.sensors);
    for(const [id,shot] of Object.entries(a.shots))eq(b.shots[id].rgb,shot.rgb);
  }
}
const active=['valve','grasp','turn','lower'],at=(r,id)=>r.rows.find(q=>q.id===id);
const shift=at(current[0].r,'turn').panel.world[12]-at(old[0].r,'turn').panel.world[12];
assert(shift>0);
function inspect(r,i){
  const pre=compare[i].r,copy=structuredClone(pre);
  eq([r.rev,r.tree,r.script,r.bundle,r.sight,r.complete,r.errors,r.network],
    [rev,tree,script,bundle,i%2?'action':'live',true,[],[]]);
  eq(r.subject.visibility,i<2?'shown':'absent');
  eq(r.rows.length,13);eq(Object.keys(r.shots),Object.keys(pre.shots));
  for(const [k,v] of copy.rows.entries()){
    if(!active.includes(v.id))continue;
    const trial=r.rows[k];
    near(trial.panel.world[12],v.panel.world[12]+shift,1e-12);
    v.panel.world[12]=trial.panel.world[12];
    for(const eye of [0,1]){
      const q=polygons(trial,eye);
      assert(q.panel.p.every(p=>p.every(x=>x>0&&x<640)));
    }
    v.board=trial.board;
  }
  for(const [k,v] of copy.passes.entries())if(k){
    near(r.passes[k].world[12],v.world[12]+shift,1e-12);
    v.world[12]=r.passes[k].world[12];
  }
  // Nothing except these pads, the entry point and the eye images may
  // differ. Includes the raw camera hashes, gain, skin, controls and poses.
  Object.assign(copy,{rev,tree,script,bundle,shots:r.shots});
  for(const k of Object.keys(copy))eq(r[k],copy[k],'changed '+k+' on '+tags[i]);
  eq(Object.keys(r),Object.keys(copy));
}
for(const [i,{r}] of current.entries())inspect(r,i);
for(const [p,sha] of Object.entries(current[0].r.payload))eq(hash(read(root+'/public/'+p)),sha);
eq(current[0].r.rows,current[2].r.rows);eq(current[1].r.rows,current[3].r.rows);
const bad=[r=>r.passes[5].hash='',r=>r.observed.mips[2].pass--,r=>at(r,'turn').panel.world[12]+=.001,
  r=>at(r,'grasp').grips[0].down=false,r=>at(r,'lower').board[0].whole=false,r=>at(r,'lower').draw.paint.parts.pop(),
  r=>at(r,'turn').job.worked+=.25,r=>r.rows[0].step++,r=>r.observed.sensors[0].raw='',r=>r.subject.node--];
for(const edit of bad){
  const test=structuredClone(current[0].r);edit(test);assert.throws(()=>inspect(test,0),{code:'ERR_ASSERTION'});
}
async function image({r,tag},id){
  const s=r.shots[id];eq(s.name,id+'.webp');eq(s.step,at(r,id).step);
  assert(!s.reuse||valid(s.reuse));
  const b=read(dir(s.reuse??tag)+s.name);eq(hash(b),s.digest);
  const {data,info}=await sharp(b).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,hash(data)],[1280,640,3,s.rgb]);
  return data;
}
const recorded=new Map(),out={rev,tree,bundle,node,shared,shift,damaged:bad.length,
  reports:Object.fromEntries(current.map(t=>[t.tag,t.digest])),sensors:[],rows:[]};
for(const [k,step] of [194,212].entries()){
  const raw=current.map(({r,tag})=>{
    const s=r.observed.sensors[k],b=read(dir(tag)+s.file);eq([s.step,s.file,hash(b)],[step,'sensor-'+step+'.rgba32f.gz',s.digest]);
    const bytes=gunzipSync(b);eq(hash(bytes),s.raw);return bytes;
  });
  assert(raw[0].equals(raw[1])&&raw[2].equals(raw[3]));
  const r=current[0].r;
  const record=sensor(r.passes.find(p=>p.step===step),r.observed.sensors[k].geometry,raw[0],raw[2]);
  eq(record.summary,base.sensors[k]);recorded.set(step,record);out.sensors.push(record.summary);
}
const delta=(a,b,k)=>Math.max(...[0,1,2].map(j=>Math.abs(a[k+j]-b[k+j])));
function changes(before,after,a,b,eye){
  const pre=polygons(before,eye),post=polygons(after,eye);
  const result=()=>({picture:0,tiles:0,strip:0,slab:0,outside:0,strongOutside:0,newOutside:0});
  const from=result(),to=result();
  let total=0,upper=0,lost=0,gained=0,any=0;
  for(let y=0;y<640;y++)for(let x=0,k=1920*(2*y+eye);x<640;x++,k+=3){
    const u=x+.5,v=y+.5;
    const d=delta(a[0],a[1],k),e=delta(b[0],b[1],k);
    const d0=delta(a[0],a[2],k),d1=delta(a[1],a[3],k);
    const e0=delta(b[0],b[2],k),e1=delta(b[1],b[3],k);
    // An omission must be local to the appropriate projected board. A
    // moving timer or notice can also change pixels, but nowhere else.
    if(d)assert(pre.panel.inside(u,v));
    if(e)assert(post.panel.inside(u,v));
    for(let i=0;i<4;i++)if(delta(a[i],b[i],k))assert(pre.panel.inside(u,v)||post.panel.inside(u,v));
    if(d1!==e1)assert(pre.panel.inside(u,v)||post.panel.inside(u,v));
    any+=+(d0!==e0);lost+=+(d0>8&&e0<=8);gained+=+(d0<=8&&e0>8);
    if(!d&&!e)continue;
    if(pre.slab.inside(u,v))total++;else upper++;
    for(const [q,z,c] of [[pre,d,from],[post,e,to]])if(z){
      for(const name of ['picture','tiles','strip','slab'])if(q[name].inside(u,v))c[name]++;
      if(!q.slab.inside(u,v)){
        c.outside++;if(z>8)c.strongOutside++;
        if(c===to&&!d)c.newOutside++;
      }
    }
  }
  assert(total+upper>0);
  return {from,to,any,lost,gained};
}
for(const id of Object.keys(old[0].r.shots)){
  const pair=await Promise.all([...old,...current].map(t=>image(t,id)));
  const before=pair.slice(0,4),after=pair.slice(4);
  if(!active.includes(id)){
    for(const i of before.keys())assert(before[i].equals(after[i]),'inactive image changed: '+id);
    continue;
  }
  const l=at(old[0].r,id),r=at(current[0].r,id);
  for(const eye of [0,1]){
    const item={id,step:r.step,eye:r.views[eye].eye,...changes(l,r,before,after,eye)};
    if(id!=='valve'){
      const samples=recorded.get(current[0].r.passes[r.draw.camera].step);
      const a=sight(l,eye,before,samples),b=sight(r,eye,after,samples);
      eq(a,base.eyes.find(t=>t.eye===item.eye&&t.id===id));
      eq(b.box,a.box);eq(b.figure.n,a.figure.n);eq(b.head.n,a.head.n);
      item.was=a.figure.thresholds[1];item.now=b.figure.thresholds[1];
      item.headBefore=a.head.thresholds[1];item.headAfter=b.head.thresholds[1];item.figure=b.figure;
    }
    console.log(id,item.eye,'action on screen / buttons / outside',...['from','to'].map(k=>{
      const c=item[k];return [c.picture,c.tiles,c.outside].join('/');
    }),'strong figure before → trial',item.was?.on,item.now?.on,'whole eye gained / lost',item.gained,item.lost);
    out.rows.push(item);
  }
}
eq(out.rows.length,8);
for(const t of [...old,...current])eq(hash(report(t.tag)),t.digest);
const payload=JSON.stringify(out)+'\n';
if(process.env.ASIDE_REPORT){
  assert(valid(process.env.ASIDE_REPORT));
  write(w+'valve-aside-'+process.env.ASIDE_REPORT+'.json',payload,{flag:'wx'});
}
console.log('R436 paired readback',node,shared?'matched shared empty pair':'own empty pair','shift',shift,
  'negative controls',bad.length,hash(payload));
if(out.rows.some(r=>r.to.slab||r.lost||r.now?.lost))process.exitCode=2;
