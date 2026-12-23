// R625B. Compare the observed trial on three of R624's controller tapes.
// The old game, substituted module and actual two-parent build each have
// different entry bytes. See verifyStamp in between-build for the third.
// node tools/lib/between-crane.mjs ORIGINAL_PREFIX REPORT TRIAL write|read OUT
import fs from 'node:fs';
import {join,resolve,basename,dirname} from 'node:path';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {load} from './between-live.mjs';
import {hash,sha} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {compare} from './between-report.mjs';
import {inspect} from './between-aim.mjs';
import {heading} from './second-xr-stills.mjs';
import {unpack} from './van-xr-pixels.mjs';
const [prefix,report,trial,op,out,...extra]=process.argv.slice(2);
const eq=assert.deepStrictEqual,work=resolve('out/work');
eq(extra,[]);assert(['write','read'].includes(op));
for(const f of [prefix,report,trial,out])eq(dirname(resolve(f)),work);
function read(f){
  eq(fs.realpathSync(f),resolve(f));assert(fs.lstatSync(f).isFile());
  return fs.readFileSync(f);
}
const pin=read(join(trial,'pin.json')),bytes=read(report);
eq(sha(pin),'3e7a5bb4e41307985cf4b2a10917e7187291083df3536c26587435ae4415a79b');
const {summary,id}=JSON.parse(pin),original=JSON.parse(bytes);
eq([original.game,original.manifest],[summary.game,id.stock.manifest]);
const cases={
  west:[17085,[168,168],[129,129],0,0,['step-17085','interrupted','end-1','end-12']],
  shoulder:[17100,[21,0],[154,154],0,0,['step-17100','end-1']],
  dark:[17145,[null,null],[null,null],6,9,[]]
};
// Distinguish head signal from a head fully clear of all borders.
const measure=s=>s.lamp.eyes.map(e=>[e.changed,e.headStrong,e.frame.inset,e.passes]);
const index=v=>v.views.map(q=>[q.label,q.step,q.clock,q.phase,q.age,q.index]);
const results={},pixels=new Map();
const item=(d,k)=>JSON.parse(read(join(d,k+'.json')));
sharp.cache(false);sharp.concurrency(1);
for(const [mode,[last,stride,contact,first,inset,proof]] of Object.entries(cases)){
  const prev=load(prefix+'-'+mode,mode),{v:a,p}=prev,base=original.records[mode];
  eq([prev.visit,prev.observations,compare(base.audit,base.eyes,p)],
    [base.audit.visit,base.audit.observations,base.read]);
  const d=join(trial,mode),b=read(join(d,'visit.json.gz'));
  const v=JSON.parse(gunzipSync(b,{maxOutputLength:25000000}));
  const visit=sha(b),observations=sha(packed(strip(v))),audit=item(d,'audit'),eyes=item(d,'eyes');
  eq(v.summary,summary);eq(v.script,summary.js);assert(b.equals(packed(v)));
  for(const k of ['version','card','iwer','query','eye','mode','commands','program','errors','failed',
    'blocked','device','before','first','beats','stop','final'])eq(v[k],a[k],mode+' '+k);
  const requests=(q)=>q.requests.map(r=>{
    eq([r.method,r.status,r.rejected],['GET',200,null]);
    if(r.key===q.summary.asset){
      eq([r.url,r.hash],['/'+r.key,q.summary.js]);return 'script';
    }
    if(r.key==='index.html'){eq(r.hash,q.summary.html);return 'document';}
    return JSON.stringify(r);
  }).sort();
  eq(requests(v),requests(a));eq(v.requests.length,123);
  eq([audit.visit,audit.observations],[visit,observations]);
  eq(audit,{...base.audit,visit,observations,timing:{...base.audit.timing,totals:audit.timing.totals}});
  eq(index(eyes),index(base.eyes));eq(eyes.summary.matched,eyes.views.length);
  eq(v.log.length,a.log.length);
  for(const [i,row] of v.log.entries()){
    const old=a.log[i];
    for(const k of ['head','rig','controls','clock','nightSteps','rule','game','phase','player',
      'actors','result','intent','veil','held','hide','pulses','requested','t'])eq(row[k],old[k],mode+' '+i+' '+k);
    if(row.phase==='night'&&row.nightSteps>0)eq(row.torch,old.torch);
  }
  const readout=compare(audit,eyes,p);
  const aim=inspect({p,v,visit,observations},{audit,eyes,read:readout}).summary;
  eq([readout.timing.last,readout.timing.contact,aim.head,aim.inset],[last,last+1,first,inset]);
  const changed=[];
  for(const [i,s] of v.shots.entries()){
    const e=eyes.views[i],f=s.frames[0];
    eq([s.label,s.index,s.step,s.clock,s.display.frame,s.display.identical],
      [e.shown,e.index,e.step,e.clock,v.log[e.index].count,true]);
    eq([s.display.gl,e.liveRGB,f.mask,e.matches],[f.gl,f.image.rgb,0,true]);
    eq([f.image.raw,f.image.rgb],[s.frames.at(-1).image.raw,s.frames.at(-1).image.rgb]);
    if(e.liveRGB!==base.eyes.views[i].liveRGB){
      assert(e.phase==='night'||(e.phase==='caught'&&e.age<12));
      changed.push(e.label);
    }
    if(!proof.includes(e.label))continue;
    const [rgb]=await unpack({label:s.label,frames:[f]},name=>read(join(d,name)),v.eye);
    eq(sha(rgb),e.liveRGB);pixels.set(mode+'/'+s.label,rgb);
  }
  const [before,after]=[base.read,readout].map(q=>[q.last,q.hit].map(measure));
  eq(after.map(row=>row.map(e=>e[2])),[stride,contact]);
  if(mode==='shoulder'){
    for(const row of before)assert(row.every(x=>x[1]===0));
    for(const row of after)assert(row.every(x=>x[1]>0&&x[3]));
    const label='step-'+last,s=a.shots.find(s=>s.label===label),f=s.frames[0];
    eq([s.display.identical,s.display.gl,f.mask],[true,f.gl,0]);
    const [rgb]=await unpack({label,frames:[f]},name=>read(join(prev.dir,name)),a.eye);
    eq(sha(rgb),base.read.last.liveRGB);pixels.set('before/'+label,rgb);
  }
  const captures=proof.map(key=>[key,sha(pixels.get(mode+'/'+key))]);
  results[mode]={visit,observations,original:prev.visit,frames:v.shots.length,reads:eyes.summary.readings,
    callbacks:v.beats.length,packets:v.log.length,contact:audit.contact,changed,before,after,aim,captures};
  console.log(mode,JSON.stringify(results[mode]));
}
eq(pixels.size,7);
const rows=[
  ['before/step-17100','Before: head below view','Last stride',true],
  ['shoulder/step-17100','Neck lifts as it closes','Same stride',false],
  ['shoulder/end-1','After contact','One step into the lunge',false]
];
const width=1280,height=2100,channels=3,n=1219;
const name='Horror VR Game - '+n+' - Lamplighter stand-in before and after the neck lift on the look-back sprint in emulated VR - '+width+'x'+height+'.jpg';
eq(basename(name),name);
const frames=rows.map(([key,...labels])=>Buffer.concat([heading(...labels),pixels.get(key)]));
const raw=Buffer.concat(frames);eq(raw.length,width*height*channels);
const cfg=JSON.parse(read('config/showcase.json')).status,quality=cfg.jpgQuality;
assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
const jpg=await sharp(raw,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();
const metrics=frames.map((frame,i)=>{
  const shown=rgb.subarray(i*frame.length,(i+1)*frame.length);let total=0;
  for(let k=0;k<frame.length;k++)total+=Math.abs(frame[k]-shown[k]);
  return {sample:rows[i][0],original:sha(pixels.get(rows[i][0])),rgb:sha(shown),mean:total/frame.length};
});
const picture={n,name,width,height,quality,rows,metrics,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb)};
const record=Buffer.from(JSON.stringify({report:sha(bytes),pin:sha(pin),results,picture},null,2)+'\n');
if(op==='write'){
  const free=fs.statfsSync(work);assert(free.bavail*free.bsize>2101248*1024+4*jpg.length+record.length);
  fs.mkdirSync(out);
  for(const [key,content] of [[name,jpg],['record.json',record]])fs.writeFileSync(join(out,key),content,{flag:'wx',flush:true});
}
assert(jpg.equals(read(join(out,name)))&&record.equals(read(join(out,'record.json'))));
console.log('Checked stereo originals and R625B',sha(record),sha(jpg));
