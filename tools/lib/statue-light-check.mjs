// Lead 924 / QA 13. Offline verification, one study per argument.
// Strict exit 2: the observed figure moved between adjacent lit poses.
// Strict exit 3: no such proof AND missing positive or negative controls.
// Neither a zero exit in read mode nor a local non-finding clears QA 13.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {archive,pair,response,sha} from './statue-light-pixels.mjs';
import {replay} from './statue-light-replay.mjs';
import {roof} from './statue-light-roof.mjs';

const cfg=JSON.parse(read('config/showcase.json'));
const rev='8ecbec4b6e2a602e7b6b7004517f0bd011d29b61';
const js='9ea3fde9a5f0eab9fcae31549ddb1899a27aa925804a6592d36c22c253ac0232';
const round=v=>+v.toFixed(8);
const norm=(a,b,sign=1)=>Math.hypot(...a.map((x,i)=>x-sign*b[i]));
const eps=1e-8;
export function movement(a,b){
  const p=a.pose,q=b.pose;
  const delta=q.drawn.map((v,j)=>v-p.drawn[j]);
  const yaw=Math.abs(Math.atan2(Math.sin(p.yaw-q.yaw),Math.cos(p.yaw-q.yaw)));
  // Opposite quaternion signs still describe the same orientation.
  const joints=p.joints.filter((v,i)=>Math.min(norm(v,q.joints[i]),norm(v,q.joints[i],-1))>eps).length;
  const moved=Math.hypot(...delta)>eps || yaw>eps || joints>0;
  const step=q.step-p.step;
  return {from:p.step,to:q.step,step,delta:delta.map(round),horizontal:round(Math.hypot(delta[0],delta[2])),
    yaw:round(yaw),joints,moved,litFlags:[p.lit,q.lit],both:a.positive && b.positive,
    crowns:[a.crown.clear,b.crown.clear]};
}

function identity(s,geometry){
  // Only this direct path has the tested mapping between a display
  // pixel and its receiving surface. Do not apply it through bloom.
  assert.deepEqual([s.rev,s.bundle,s.loaded,s.tier,s.path,s.width,s.height,s.court,s.shadow],
    [rev,js,js,'quest','direct',1280,720,geometry.controls.court,cfg.tiers.quest.draw.moonShadowSize]);
  assert.deepEqual(s.title,[true,'statue',true,0]);
  assert.deepEqual([s.errors,s.network],[[],[]]);
  assert(s.card && typeof s.card==='string');
}

function verifyFrame(row,study,store,base){
  const {pose,frames,delta}=row,{which,width,shadow}=study;
  const [a,b,c]=frames;
  assert.equal(pose.shadow,shadow);
  assert.equal(a.source,which);
  assert.equal(new Set(a.targets).size,a.targets.length);
  const type={beam:'spotLights',room:'pointLights',moon:'directionalLights'}[which];
  for(const key of a.targets){
    assert(key.startsWith(type+'[') && key.endsWith('].color'));
    if(which!=='room')assert.equal(key,type+'[0].color');
  }
  pair(frames.map(f=>({...f,pose})));
  const original=store.read(a,base);
  const muted=store.read(b,original);
  const restored=store.read(c,original);
  assert(restored.equals(original),'failed restoration');
  const measured=response(original,muted,pose.bounds,width);
  assert.deepEqual(delta,measured,'recorded response');
  assert.equal(measured.outside.changed,0,'response outside the skin bounds');
  if(!a.targets.length)assert(muted.equals(original),'disabled source changed the image');
  return [original,muted,restored];
}

// Which screen pixels went from a strong contribution by this source
// to absolutely none, or the opposite? No background subtraction across
// time. Compare normal vs muted AT EACH POSE, then match screen positions.
// Exclude the union of the two padded head regions. This is not a score
// for recognition or a replacement for the decoded movement comparison.
function footprint(a,b,w){
  const p=a.pose,q=b.pose;
  assert.deepEqual(p.camera,q.camera);
  assert.deepEqual(p.view,q.view);
  const parts=Object.values(p.bounds).concat(Object.values(q.bounds));
  const [x0,y0,x1,y1]=[0,1,2,3].map(i=>(i<2?Math.min:Math.max)(...parts.map(t=>t[i])));
  const contains=([l,t,r,u],x,y)=>x>=l && x<r && y>=t && y<u;
  const responseAt=([on,off],k)=>{
    const r=on[k]-off[k],g=on[k+1]-off[k+1],z=on[k+2]-off[k+2];
    return Math.max(r,g,z)>=8 ? 2 : r||g||z ? 1 : 0;
  };
  let lost=0,gained=0,shared=0;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
    if(contains(p.bounds.head,x,y)||contains(q.bounds.head,x,y))continue;
    const k=3*(w*y+x),v=responseAt(a.images,k),u=responseAt(b.images,k);
    if(v===2 && u===0)lost++;
    if(v===0 && u===2)gained++;
    if(v===2 && u===2)shared++;
  }
  return {from:p.step,to:q.step,lost,gained,shared};
}

export async function studyAt(dir,geometry,keep=()=>{}){
  const bytes=read(join(dir,'study.json')),s=JSON.parse(bytes);
  identity(s,geometry);
  const motion=replay(s);
  const {width:w,height:h,which}=s,store=archive(dir,w,h);
  const held=[],summary=[],surface=[];
  let base,previous;
  for(const row of s.rows){
    const {pose:p,frames,delta:d,moonNode}=row;
    const images=verifyFrame(row,s,store,base);
    const [untouched,removed]=images;
    base??=untouched;
    const crown=geometry.verify(p,w,h);
    const witness=which==='moon'?geometry.witness(p,untouched,removed,w,h):null;
    const directed=frames[0].targets.length>0;
    const positive=directed && d.receiver.up>0 && (which!=='moon'||!!witness);
    const rec={...row,crown,witness,directed,positive};
    const current={pose:p,images};
    if(previous)surface.push(footprint(previous,current,w));
    previous=current;
    held.push(rec);
    summary.push({step:p.step,t:p.t,mode:p.mode,drawn:p.drawn.map(round),lit:p.lit,beam:p.beam,
      torch:p.torch,room:p.room,moonNode,changed:d.all.changed,peak:d.all.peak,head:d.head.up,
      receiver:d.receiver.up,eight:d.receiver.eight,down:d.all.down,positive,crown,witness});
    await keep(rec,images,s);
  }
  const spans=held.slice(1).map((b,i)=>movement(held[i],b));
  const adjacent=spans.filter(e=>e.step===1 && e.both),fail=adjacent.filter(e=>e.moved);
  const uncovered=held.filter(r=>r.directed && !r.positive).map(r=>r.pose.step);
  const blocked=held.filter(r=>!r.crown.clear).map(r=>r.pose.step);
  const controls={identicalRestores:held.length,withSource:held.filter(r=>r.directed).length,
    unlitControl:held.filter(r=>!r.directed).map(r=>r.pose.step),uncovered,blocked};
  const check=s.segment==='return'?held.every(r=>r.pose.torch) && spans.every(e=>e.step===1):
    which==='beam'?controls.unlitControl.length===3 && held.at(-1).positive:
    which==='moon'?blocked.length>0 && blocked.length<held.length:held.every(r=>r.pose.room);
  const incomplete=!check||uncovered.length>0||adjacent.length===0;
  const verdict=fail.length?'movement in light':incomplete?'insufficient evidence':'not reproduced in sampled pairs';
  return {which:s.segment??which,sha:sha(bytes),rev,card:s.card,samples:s.end.samples,motion,controls,verdict,incomplete,
    failed:fail.map(e=>[e.from,e.to]),spans,surface,rows:summary};
}

// Revisit the flashlight recovery without changing any inputs. Both
// prior endpoints must match, not just the night seed or rule clock.
export function sameBeam(originalDir,returnDir){
  const [a,b]=[originalDir,returnDir].map(d=>JSON.parse(read(join(d,'study.json'))));
  assert.equal(a.which,'beam');assert.equal(a.segment,undefined);
  assert.equal(b.segment,'return');assert.deepEqual(a.route,b.route);
  const common=[];
  for(const row of a.rows){
    const twin=b.rows.find(r=>r.pose.step===row.pose.step);
    if(!twin)continue;
    const hashes=r=>r.frames.map(f=>f.rgb);
    assert.deepEqual(hashes(twin),hashes(row),'different light return at '+row.pose.step);
    assert.deepEqual(twin.delta,row.delta);
    assert(norm(twin.pose.drawn,row.pose.drawn)<eps);
    assert(norm(twin.pose.camera,row.pose.camera)<eps);
    assert.deepEqual(twin.pose.view,row.pose.view);
    for(const [k,q] of twin.pose.joints.entries())assert(norm(q,row.pose.joints[k])<eps);
    for(const key of ['lit','torch','beam','room','rule','t'])assert.equal(twin.pose[key],row.pose[key]);
    common.push(row.pose.step);
  }
  assert.deepEqual(common,[3391,3406]);return common;
}

// Mutate copies in memory. Verify the actual reader, not a weaker
// facsimile of it. Leave the first captured files and hashes in place.
export function negatives(dir,geometry){
  const s=JSON.parse(read(join(dir,'study.json'))),store=archive(dir,s.width,s.height);
  identity(s,geometry);
  const one=s.rows[0],reject=[];
  assert(one.frames[0].targets.length>0);
  verifyFrame(one,s,store);
  const attempt=(label,fn,pattern)=>{
    assert.throws(fn,pattern,label);reject.push(label);
  };
  const change=(label,edit,pattern)=>{
    const row=structuredClone(one);edit(row);
    attempt(label,()=>verifyFrame(row,s,store),pattern);
  };
  change('substituted RGB',r=>r.frames[1].rgb='0'.repeat(64),/strictly equal/);
  change('wrong base',r=>r.frames[1].from='0'.repeat(64),/strictly equal/);
  change('wrong light',r=>r.frames[1].targets=['bad'],/deep-equal/);
  change('another source changed',r=>{
    const b=r.frames[1];
    const other=Object.keys(b.colors).find(k=>!b.targets.includes(k));
    assert(other);
    b.colors[other][0]+=.25;
  },/deep-equal/);
  change('muting did not reach GPU',r=>r.frames[1].verified=false,/falsy/);
  change('one more pixel',r=>r.delta.all.changed++,/recorded response/);
  change('changed restore',r=>r.frames[2].png='1'.repeat(64),/PNG did not restore/);
  // The browser checks all three poses before storing one shared copy.
  // Exercise that check before collapsing them, not just the disk reader.
  const shiftedView=one.frames.map(f=>({...f,pose:structuredClone(one.pose)}));
  pair(shiftedView);
  shiftedView[1].pose.camera[12]+=.001;
  attempt('camera moved only for removal',()=>pair(shiftedView),/deep-equal/);
  const missing=structuredClone(s);missing.rows.splice(1,1);
  attempt('skipped pose',()=>replay(missing),/incomplete or reordered/);
  const shifted=structuredClone(s);shifted.rows[0].pose.drawn[0]+=.01;
  attempt('shifted root',()=>replay(shifted),/root/);
  const swapped=structuredClone(s);swapped.rows[0].pose.lit=!one.pose.lit;
  attempt('changed freeze flag',()=>replay(swapped),/game state/);
  return reject;
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2),dirs=args.filter(s=>!s.startsWith('--'));
  const strict=args.includes('--require-still'),test=args.includes('--negatives');
  assert(dirs.length && new Set(dirs).size===dirs.length && args.length===dirs.length+(+test)+(+strict));
  const geometry=await roof(),studies=[];
  for(const dir of dirs)studies.push(await studyAt(dir,geometry));
  assert.equal(new Set(studies.map(s=>s.which)).size,studies.length);
  const find=name=>dirs[studies.findIndex(s=>s.which===name)];
  const shared=find('return') && find('beam')?sameBeam(find('beam'),find('return')):undefined;
  const rejected=test?negatives(dirs[0],geometry):undefined;
  console.log(JSON.stringify({roof:geometry.controls,studies,shared,rejected}));
  if(strict){
    if(studies.some(s=>s.failed.length))process.exitCode=2;
    else if(studies.some(s=>s.incomplete))process.exitCode=3;
  }
}
