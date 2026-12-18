// Rough player, QA 12. No browser, outside calls, user input or game edits.
// node tools/lib/creature-check.mjs GAME CATCH_STUDY NEW_REPORT.gz
// Add --verify to compare instead of saving. Add --strict for the verdict.
// --shoulders runs the separate wrong-sign control on copies only.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join,resolve,dirname} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {Matrix4,REVISION} from 'three';
import {checkout,game,tree,js} from './locker-night.mjs';
import {cast,map,cfg,hz,per,hash,sha} from './catch-routes.mjs';
import {motion} from './catch-poses.mjs';
import {contact,review} from './catch-review.mjs';
import {actor,hands,jaw,round} from './creature-geometry.mjs';
import {cameraView,studio} from './creature-camera.mjs';

const eq=assert.deepEqual,starts=[5,7,4],near=-2*per;
const digest='4f8ced93865446a7bca87ac071398c6e4d47dc34bc1b0e75e2b49831a3d9db38';
const manifest='b121640bc328b248c6617a13e58d6daa2fa12b914a6989f91cd62514ab00f0b6';
const study='f6a453878092bc13153c9c21f3040b68277e05ec1cd39d41588082708446b8d0';
const references=['S22','M47','L7'];
const distinct=arr=>new Set(arr).size;
const range=arr=>[Math.min(...arr),Math.max(...arr)];
const part=(f,name)=>f.stats.find(p=>p.name===name);
const still='still',run='approach',close='catch';
const head=['head'],mouth=['head','jaw'],ears=[...mouth,'ear 0','ear 1'];
// Approximate the *view*, never move the joints to match a reference.
// A and D are not synonyms for front and back across the three sets.
const angles=[
  [['Front',still,0,0],['Head tilt',still,-18,3,head,.25],
    ['Open mouth',close,0,-13,head,.17],['Reach',close,9,-9,['head','hands 0','hands 1','body']],
    ['Stride',run,-65,5]],
  [['Neck arch',still,60,6],['Three-quarter',still,-42,2,[...mouth,'bulb']],
    ['Front',still,0,-8,[...mouth,'bulb']],['Neck leading',run,60,6],['From behind',still,-143,6]],
  [['On all fours',still,65,10],['Open mouth',close,0,22,ears],
    ['At rest',still,-30,6,ears],['Back',still,180,72]]
];
export function plan(i){
  return angles[i].map(([what,pose,yaw,pitch,focus=null,pad=.065],k)=>({
    id:references[i]+'-'+'ABCDE'[k],what,pose,yaw,pitch,focus,pad,
    width:i===2?350:280,height:i===2?262:374
  }));
}
function validateNames(names){
  eq(names.length,14);eq(new Set(names).size,14);
  eq(names.slice().sort(),references.flatMap((id,i)=>Array.from('ABCDE'.slice(0,i===2?4:5),l=>id+'-'+l)).sort());
}
function inputFiles(site){
  const ref=read(cfg.keys.manifest),files={};
  eq(sha(ref),manifest);eq(REVISION,'187');
  for(const file of ['src/creatures/standins.js','src/game/game.js','src/core/time.js','src/core/play.js',
    'data/map.json','config/rules.json','config/showcase.json','package-lock.json']){
    const b=read(file);assert(b.equals(site.read(file)),file);
    files[file]=sha(b);
  }
  assert(read('src/game/game.js','utf8').includes('buildCreatures(map, live)'));
  const names=cast.flatMap((_,i)=>plan(i).map(v=>v.id));validateNames(names);
  const pins={};
  for(const line of ref.toString().trim().split('\n')){
    const [,value,folder,id]=line.match(/^([0-9a-f]{64})  \.\/(catches|creatures)\/([A-Z0-9-]+)\.png$/);
    assert(!pins[id]);const p=cfg.keys[folder]+id+'.png';
    eq(sha(read(p)),value);eq(sha(site.read(p)),value);pins[id]=value;
  }
  eq(Object.keys(pins).sort(),[...names,...cfg.units.catches].sort());
  // The checklists classify details. No draft picture enters the evidence.
  const lists=cfg.units.creatures.map(name=>{
    const file='references/drafts/phase4/'+name+'/CHECKLIST.md',b=read(file);
    assert(b.equals(site.read(file)));return {file,sha:sha(b)};
  });
  return {game,tree,js,manifest,three:REVISION,files,pins,lists};
}
function measure(a,transforms,eye){
  a.at(transforms);
  return a.i?jaw(a):hands(a,eye);
}
function surface(a){
  const pieces=a.parts.map(p=>({name:p.name,type:p.kind,colour:p.color,
    vertices:p.vertices.length,triangles:p.tri.length,indices:hash(p.tri)}));
  const h=a.geometry('head',[a.piece('head')])[0];
  const radii=['x','y','z'].map(k=>Math.max(...h.values.map(p=>Math.abs(p[k]))));
  // Check every vertex, including the skinned Statue head, against a
  // single ellipsoid. The intervening faces are the indexed triangles.
  const maxError=Math.max(...h.values.map(p=>Math.abs(
    Math.hypot(p.x/radii[0],p.y/radii[1],p.z/radii[2])-1)));
  assert(maxError<2e-6);
  return {meshes:a.meshes.length,parts:pieces,radii:radii.map(round),maxError,
    triangles:pieces.reduce((s,p)=>s+p.triangles,0),nominalHeight:map.creatures[a.i].tall};
}
function subject(i,archived){
  const a=actor(i),who=cast[i],seed=starts[i];
  const route=archived.nights.find(n=>n.meta.seed===seed);
  const path=motion(seed);
  eq([route.meta.who,path.info.who],[who,who]);eq(path.ids,a.ids);
  const snapshots=route.frames.filter(f=>f.pose&&!f.screen.black);
  eq(snapshots.length,14);
  const idle=a.idle(),stillStep=hz/2;
  const poses={still:idle[stillStep-1]};
  a.at(poses.still);const inventory=surface(a);
  const atRest=i?idle.map(t=>measure(a,t)):null;
  const lunge=path.frames.map(f=>({offset:f.offset,full:f.u>=1-1e-10,
    ...measure(a,f.transforms,path.info.eye)}));
  const frames=[],pages=[];
  for(const f of snapshots){
    const {offset,pose,width,height}=f;
    eq([pose.calls,pose.shown],[1,true]);
    const metric=measure(a,pose.transforms,pose.eye);
    if(offset>=0){
      const {offset:k,full,...cpu}=lunge[offset];
      eq(k,offset);eq(metric,cpu,'browser and CPU geometry '+who+' '+k);
    }
    const {marked,data}=cameraView(a,f);
    const row={offset,width,height,pose:hash(pose),metric,original:f.page?.rgb??null,...data};
    frames.push(row);
    if(offset===near||offset===contact(who)){
      eq([width,height],[1280,720]);
      const name=offset===near?run:close;
      poses[name]=pose.transforms;
      const rgb=archived.pixels.read(f.page,null);
      eq(sha(rgb),row.original);
      pages.push({row,rgb,marked});
    }
  }
  eq(pages.length,2);
  const studies=plan(i).map(spec=>{
    a.at(poses[spec.pose]);
    const {rgb,box,mask,pixels}=studio(a,spec,2*spec.width,2*spec.height);
    return {spec,rgb,data:{...spec,box,mask,pixels,transform:hash(poses[spec.pose])}};
  });
  const pursuit=frames.filter(f=>f.offset<0).map(f=>f.metric);
  const hits=frames.filter(f=>f.offset>=0),full=hits.filter(f=>lunge[f.offset].full);
  const hit=pages[1].row;
  const score={shots:frames.length,full:full.map(f=>f.offset),rays:frames.reduce((s,f)=>s+f.check.samples,0),
    approach:pages[0].row.area,contact:hit.area,blockers:hit.blockers,
    framing:hit.targets.map(name=>({name,...part(hit,name).framing})),
    fullVisible:full.filter(f=>f.area.front>0).length};
  if(i===0){
    const extended=lunge.filter(s=>s.full),tips=extended.flatMap(s=>s.tips);
    score.reach={steps:extended.length,alignment:range(extended.map(s=>s.alignment)),
      local:range(tips.map(t=>t.forward)),world:range(tips.map(t=>t.world)),
      toPlayer:range(tips.map(t=>t.toPlayer)),towardEye:tips.filter(t=>t.toPlayer>0).length,
      closer:tips.filter(t=>t.endDistance<t.shoulderDistance).length,
      nearestCorner:Math.max(...tips.map(t=>t.closestCorner)),
      hands:pursuit.map(v=>v.tips.map(t=>t.forward))};
  }else{
    const all=[...atRest,...pursuit,...lunge];
    eq(distinct(all.map(v=>v.head)),1);
    score.mouth={samples:all.length,shapes:distinct(all.map(v=>v.shape)),
      rest:distinct(atRest.map(v=>v.shape)),chasing:distinct(pursuit.map(v=>v.shape)),
      lunging:distinct(lunge.map(v=>v.shape)),tilt:range(all.map(s=>s.tilt)),initial:atRest[stillStep-1],
      contact:pages[1].row.metric,visible:frames.filter(f=>part(f,'jaw').visible>0).map(f=>f.offset),
      projected:frames.filter(f=>part(f,'jaw').projected>0).length};
  }
  const result={who,seed,inventory,stillStep,idleSteps:idle.length,idle:hash(idle),atRest,
    lunge,frames,studies:studies.map(s=>s.data),score};
  return {a,poses,pages,studies,result,snapshots};
}

// R461: never accept an earlier glimpse or the union of the two hands.
// Exposed geometry in the selected contact view is a necessary condition,
// not a judgement of size, lighting, eye clearance or recognisability.
function exposedHands(row){
  return ['hands 0','hands 1'].map(name=>part(row,name).visible);
}
function bothShown(row){
  return exposedHands(row).every(count=>count>0);
}

// Why a positive forward distance is NOT a sufficient retest for R461.
// Keep the camera, root, scale, head, body and timing exactly as recorded.
// Neither this synthetic pose nor its images enter a sheet or a game file.
function opposite(t,rig){
  const reversed=structuredClone(t);
  for(const name of ['arms 0','arms 1']){
    const j=rig.ids.findIndex(([,label])=>label===name);assert(j>0);
    const q=reversed[j];
    assert(q[3]<0&&q[4]===0&&q[5]===0); // a pure X rotation
    q[3]*=-1;
  }
  return reversed;
}
function shoulders({a,result,snapshots,poses}){
  eq(result.who,'statue');
  const before=hash(snapshots),full=result.score.full;
  const at=k=>result.frames.find(f=>f.offset===k);
  // Three real cases: one hand, two hands early, no hands at contact.
  // The first two would both pass a test of combined area at any time.
  const evidence=[near,18,contact(result.who)].map(offset=>{
    const row=at(offset);
    return {offset,visible:exposedHands(row),both:bothShown(row)};
  });
  assert(at(near).area.front>0&&at(18).area.front>0);
  eq(evidence.map(e=>e.both),[false,true,false]);
  console.log('R461 exposed hands',JSON.stringify(evidence));
  const keep=[18,full[0]-1,...full];
  const rows=snapshots.filter(f=>keep.includes(f.offset)).map(f=>{
    const {offset,pose}=f;
    const inv=new Matrix4().fromArray(pose.camera).invert();
    function sample(t){
      a.at(t);
      const {data}=cameraView(a,f);
      const pieces=data.targets.map(name=>a.piece(name));
      const depths=a.geometry('world',pieces).flatMap(p=>p.values.map(v=>-v.clone().applyMatrix4(inv).z));
      const forward=hands(a,pose.eye).tips.map(t=>t.forward);
      const corners=data.targets.map(name=>part(data,name).framing);
      return {forward,depth:range(depths).map(round),corners,area:data.area};
    }
    const original=sample(pose.transforms),reversed=sample(opposite(pose.transforms,a));
    const source=result.frames.find(s=>s.offset===offset);
    eq(source.area,original.area);eq(source.metric.tips.map(t=>t.forward),original.forward);
    assert(original.forward.every(f=>f<0)&&reversed.forward.every(f=>f>0));
    return {offset,original,reversed};
  });
  eq(rows.map(r=>r.offset),keep);
  assert(rows[0].reversed.area.front>0);
  const reaches=rows.filter(r=>full.includes(r.offset));
  for(const {original,reversed} of reaches){
    assert(original.corners.every(c=>c.inside===8)&&original.area.behind>0&&original.area.front===0);
    assert(reversed.corners.every(c=>c.near===8)&&reversed.depth[1]<0);
    eq(reversed.area,{front:0,behind:0});
  }
  a.at(poses.catch);eq(hash(snapshots),before);
  return {rows,full,contact:rows.find(r=>r.offset===contact('statue'))};
}

// These controls operate on copies. Verify that the readout is invariant
// to body translation/heading/loom but responds to genuine articulation.
function controls(groups){
  const [statue,lamp,listener]=groups;
  let rejected=0;
  const reject=fn=>{assert.throws(fn,assert.AssertionError);rejected++;};
  const names=groups.flatMap(g=>g.studies.map(s=>s.spec.id));
  reject(()=>validateNames(names.slice(1)));
  reject(()=>validateNames([...names.slice(1),names[1]]));
  reject(()=>validateNames(['C6',...names.slice(1)]));
  const pose=structuredClone(lamp.poses.catch);
  reject(()=>lamp.a.at(pose.slice(1)));
  const jawIndex=lamp.a.ids.findIndex(([kind,,parent,t])=>
    kind==='Mesh'&&parent===lamp.a.ids[8][2]&&t==='BoxGeometry');
  assert(jawIndex>0);
  const fixed=measure(lamp.a,pose);
  pose[0]=[3,-2,7,0,Math.sin(.42),0,Math.cos(.42),1,1,1];
  eq(measure(lamp.a,pose),fixed);
  pose[jawIndex][1]-=.03;
  const shifted=measure(lamp.a,pose);
  assert.notEqual(shifted.shape,fixed.shape);
  eq(shifted.clearance.map((g,k)=>round(g-fixed.clearance[k])),[.03,.03,.03]);
  reject(()=>eq(shifted,fixed));
  reject(()=>eq(measure(listener.a,listener.poses.still).shape,measure(listener.a,listener.poses.catch).shape));
  const actual=statue.result.frames.find(f=>f.offset===contact('statue')).metric;
  const reverse=opposite(statue.poses.catch,statue.a);
  // A sign-reversed shoulder is just a sensitivity test, not a candidate
  // fix: there is no test of eye clearance, motion or room here.
  const inverted=measure(statue.a,reverse,[0,0,0]);
  reject(()=>eq(actual.tips.map(t=>Math.sign(t.forward)),inverted.tips.map(t=>Math.sign(t.forward))));
  assert(inverted.tips.every(t=>t.forward>0));
  // Two counterexamples to "the whole part fits": at the edge of the
  // image, and through the near plane despite the retained vertices fitting.
  const side=part(statue.pages[1].row,'body').framing;
  const clipped=part(listener.pages[1].row,'jaw').framing;
  assert(side.inside>0&&side.edge>0&&side.near===0);
  assert(clipped.inside>0&&clipped.near>0&&clipped.edge===0);
  reject(()=>eq(side.inside,side.points));
  reject(()=>eq(clipped.inside,clipped.points));
  for(const g of groups)g.a.at(g.poses.catch);
  return {rejected,rigidInvariant:true,dropMetres:.03,signControl:true,side,clipped};
}

export function check(sitePath,dir){
  const site=checkout(sitePath),pin=inputFiles(site);
  eq(sha(read(join(dir,'study.json'))),study);
  const archived=review(dir);
  eq(archived.summary.study,study);eq(archived.digest,digest);
  const groups=cast.map((_,i)=>subject(i,archived)),tests=controls(groups);
  const [s,m,l]=groups.map(g=>g.result.score);
  assert(l.mouth.shapes>1&&l.mouth.visible.length>0);
  const failures=[];
  if(s.reach.local[0]<=0||s.reach.toPlayer[0]<=0)failures.push('Statue reaches behind its shoulders');
  if(m.mouth.shapes===1)failures.push('Lamplighter jaw does not articulate');
  if(!m.mouth.visible.length)failures.push('Lamplighter jaw covered in every sampled view');
  for(const g of groups){
    const {score,who}=g.result;
    if(!score.fullVisible)failures.push(who+': '+g.pages[1].row.targets.join(', ')+' not visible at sampled full reach');
    else if(who==='statue'&&!bothShown(g.pages[1].row))
      failures.push('Statue needs both hands exposed together in the contact view');
  }
  // Preserve the human comparison alongside, never turn a changed mesh or
  // a positive area into an automatic acceptance of a reference picture.
  const report={pin,study,digest,tests,subjects:groups.map(g=>g.result),failures};
  site.clean();
  return {report,groups};
}
export function savedReport(file,expected){
  const b=read(file),body=gunzipSync(b,{maxOutputLength:2e6});
  eq(sha(body),hash(expected));eq(JSON.parse(body),expected);
  return sha(b);
}
if(fileURLToPath(import.meta.url)===resolve(process.argv[1]??'')){
  const [site,dir,file,...flags]=process.argv.slice(2);
  assert(site&&dir&&file&&flags.every(v=>['--verify','--strict','--shoulders'].includes(v)));
  eq(dirname(resolve(file)),resolve('out/work'));assert(file.endsWith('.gz'));
  const {report,groups}=check(site,dir);
  if(!flags.includes('--verify'))writeFileSync(file,gzipSync(JSON.stringify(report)),{flag:'wx'});
  const packed=savedReport(file,report);
  for(const s of report.subjects){
    const {score,inventory}=s;
    console.log(s.who,'mesh/part/tri',inventory.meshes,inventory.parts.length,inventory.triangles);
    console.log('checks',JSON.stringify(score));
  }
  console.log('controls',JSON.stringify(report.tests));
  console.log('compressed',packed);
  console.log('QA 12 evidence',hash(report));
  if(flags.includes('--shoulders')){
    const test=shoulders(groups[0]);
    for(const row of test.rows)console.log('shoulders',JSON.stringify(row));
    console.log('R461 control',hash(test));
  }
  if(report.failures.length){
    console.log('QA 12 FAIL on the pinned player. See the visual comparison too.',report.failures.join('; '));
    if(flags.includes('--strict'))process.exitCode=2;
  }else console.log('No measured geometry failure. QA 12 still requires visual comparison.');
}
