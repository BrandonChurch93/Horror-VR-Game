// QA 20: explain recorded flat drawing counts without guessing a frame rate.
// node tools/lib/probe-load.mjs GAME SOFTWARE SHA256 [--controls]
// The eight positions are samples, not a lap. Nothing here measures a headset.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {check} from './probe-check.mjs';
import {plan} from './probe-plan.mjs';
import {digest,sha} from './locker-night.mjs';

const eq=assert.deepEqual,[root,dir,pin,controls,...rest]=process.argv.slice(2);
assert(!rest.length&&(!controls||controls==='--controls'));
const verified=await check(root,dir,pin,false,'software'),p=plan(root);
eq([verified.measured,verified.proof.count,verified.plan],[[],17,digest(p)]);
const input=readFileSync(join(dir,'software.json'));
eq(sha(input),pin);
const rows=JSON.parse(input).rows;
const json=name=>JSON.parse(readFileSync(join(root,name+'.json')));
const {tiers,look}=json('config/showcase'),a=json('data/statues'),b=json('data/light');
const ids=Object.keys(a);
eq(ids.toSorted(),Object.keys(b).toSorted());
eq(ids.length,9);

// Count each one-mesh GLB from the actual indexed triangle primitive, not
// its file size, a rough simplification ratio or a nominal polygon target.
function faces(file){
  const bytes=readFileSync(join(root,'dist',file.file));
  eq([bytes.length,sha(bytes)],[file.bytes,file.sha256]);
  eq([bytes.toString('ascii',0,4),bytes.readUInt32LE(4),bytes.readUInt32LE(8),
    bytes.toString('ascii',16,20)],['glTF',2,bytes.length,'JSON']);
  const g=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
  eq([g.scenes[g.scene??0].nodes,g.nodes.length,g.nodes[0].mesh,g.meshes.length,
    g.meshes[0].primitives.length],[[0],1,0,1,1]);
  const prim=g.meshes[0].primitives[0],acc=g.accessors[prim.indices];
  eq([prim.mode??4,acc.type,acc.count%3],[4,'SCALAR',0]);
  assert(acc.count>0);
  return acc.count/3;
}
const models=ids.map(id=>({id,full:faces(a[id]),light:faces(b[id])}));
// Test compatibility, not visibility. Several casts have identical counts.
// Preserve every matching subset instead of assigning a name by guesswork.
const options=new Map();
for(let mask=0;mask<2**ids.length;mask++){
  const subset=models.filter((_,i)=>mask&(1<<i));
  const saving=subset.reduce((n,m)=>n+m.full-m.light,0);
  if(!options.has(saving))options.set(saving,[]);
  options.get(saving).push(subset.map(m=>m.id));
}

function postPasses(){
  const d=tiers.desktop.draw,q=tiers.quest.draw;
  eq([d.path,d.shadowCopies,d.samples,q.path,q.lightCopies,q.samples],
    ['post',true,1,'direct',true,1]);
  assert(look.air.density>0&&(d.airTorchSteps>0||d.airMoonSteps>0));
  // src/core/pipeline.js on the pinned tree: each pass draws one triangle.
  // One air and one add per sample, reduction, expansion and final composite.
  let [w,h]=p.size,levels=0;
  for(;levels<7&&Math.min(w,h)>4;levels++){
    w=Math.max(1,w>>1);h=Math.max(1,h>>1);
  }
  return d.samples*2+levels+(levels-1)+1;
}
const post=postPasses();
function compare(r){
  const [pilot,desktop,quest]=r;
  eq(r.map(row=>[row.pilot,row.tier]),[[true,'desktop'],[false,'desktop'],[false,'quest']]);
  for(const row of [desktop,quest])eq(row.shots.map(s=>s.frame),p.sample);
  eq(pilot.shots[0].counts,desktop.shots[0].counts);
  eq([pilot.shots[0].sha,pilot.shots[0].jpeg],[desktop.shots[0].sha,desktop.shots[0].jpeg]);
  return p.views.map(({frame,room},i)=>{
    const d=desktop.shots[i].counts,q=quest.shots[i].counts;
    eq([d.shadowCalls,d.shadowTriangles],[q.shadowCalls,q.shadowTriangles]);
    eq(d.calls-q.calls,post);
    for(const c of [q,d])assert(c.calls>c.shadowCalls&&c.triangles>c.shadowTriangles);
    const remaining=d.triangles-q.triangles-post;
    const candidates=options.get(remaining);
    assert(candidates?.length,'unexplained geometry difference at '+frame);
    return {frame,room,desktop:[d.calls,d.triangles],quest:[q.calls,q.triangles],
      sharedCounts:[q.shadowCalls,q.shadowTriangles],remaining,candidates};
  });
}
const views=compare(rows);
if(controls){
  const tests=[
    r=>r[0].shots[0].sha='bad', r=>r[1].shots[0].counts.calls++, r=>r[2].shots[1].counts.calls++,
    r=>r[1].shots[2].counts.shadowCalls++,r=>r[2].shots[3].counts.shadowTriangles++,
    r=>r[2].shots[2].counts.triangles++,r=>r[1].shots[6].frame++,r=>r[1].shots.pop(),
    r=>r.reverse(),r=>r[1].shots[5].counts.triangles+=1000000
  ];
  for(const change of tests){
    const bad=structuredClone(rows);change(bad);
    assert.throws(()=>compare(bad),assert.AssertionError);
  }
  eq(compare(rows),views);
  console.log('Rejected',tests.length,'altered drawing comparisons.');
}
console.log('Expected extra desktop post passes:',post);
for(const v of views)console.log(v.frame,v.room,'flat calls/triangles',v.desktop,v.quest,
  'shadow',v.sharedCounts,'residual',v.remaining,'compatible subsets',v.candidates.length,
  v.candidates.length===1?v.candidates[0].join(','):'ambiguous');
console.log('No rate or stereo inference. Drawing comparison SHA-256',digest({pin,post,models,views}));

// A separate comparison of image detail. The centre strip runs through the
// distant sculpture above its plinth. Sample its immediate surroundings on
// BOTH sides at the same heights to reduce bias from a graded light field.
// These are code values on native JPEGs, not physical light or a player test.
const region={frame:1280,x:634,y:344,width:8,height:32,gap:16};
function strip(rgb,x,y) {
  const [w,h]=p.size;
  eq(rgb.length,w*h*3);
  assert(x>=0&&y>=0&&x+region.width<=w&&y+region.height<=h);
  let sum=0;
  for(let j=y;j<y+region.height;j++)for(let i=x;i<x+region.width;i++){
    const k=(j*w+i)*3;
    sum+=2126*rgb[k]+7152*rgb[k+1]+722*rgb[k+2];
  }
  return sum/(10000*region.width*region.height);
}
function sample(rgb,dx,dy){
  const x=region.x+dx,y=region.y+dy;
  const [left,centre,right]=[-1,0,1].map(i=>strip(rgb,x+i*region.gap,y));
  return {dx,dy,left,centre,right,difference:centre-(left+right)/2};
}
if(controls){
  const test=Buffer.alloc(p.size[0]*p.size[1]*3,45);
  eq(sample(test,0,0).difference,0);
  for(let y=region.y-2;y<region.y+region.height+2;y++)for(let x=600;x<=675;x++){
    const k=(p.size[0]*y+x)*3;
    test.fill(x-592,k,k+3);
  }
  eq(sample(test,2,-2).difference,0); // linear ramp
  for(let j=region.y;j<region.y+region.height;j++){
    const a=(p.size[0]*j+region.x)*3;
    test.fill(100,a,a+region.width*3);
  }
  eq(sample(test,0,0),{dx:0,dy:0,left:29.5,centre:100,right:61.5,difference:54.5});
  assert.throws(()=>strip(test,-1,0),assert.AssertionError);
  assert.throws(()=>strip(test.subarray(1),0,0),assert.AssertionError);
  console.log('Doorway controls: flat, slope, known target, bounds, short image.');
}
const at=p.sample.indexOf(region.frame),profiles=[];
eq(p.views[at].room,'Lobby');
for(const row of rows.slice(1)){
  const s=row.shots[at],jpg=readFileSync(join(dir,s.name));
  eq([sha(jpg),s.frame],[s.jpeg,region.frame]);
  const {data,info}=await sharp(jpg,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[...p.size,3]);
  const readings=[];
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)readings.push(sample(data,dx,dy));
  const centre=sample(data,0,0),values=readings.map(r=>r.difference);
  eq(readings[12],centre);
  console.log('Lobby',row.tier,JSON.stringify(centre),'range',Math.min(...values),Math.max(...values));
  profiles.push({tier:row.tier,jpeg:s.jpeg,readings});
}
const [d,q]=profiles;
const fewer=d.readings.filter((r,i)=>Math.abs(r.difference)<Math.abs(q.readings[i].difference)).length;
console.log('Smaller absolute desktop difference at',fewer,'of',d.readings.length,'matched positions.');
console.log('Doorway comparison SHA-256',digest({region,profiles}));
