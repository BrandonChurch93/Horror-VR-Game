// R430: check a capture from repair-grasp-live, not an alternative game.
// node tools/lib/repair-grasp-check.mjs RIGHT_DIR [LEFT_DIR] [--record=NODE.json.gz] [--out=FILE]
// Passing means the observations agree, NOT a claim that a hand fits.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {parseArgs} from 'node:util';
import {Matrix4,Quaternion,Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {metaQuestTouchPlus} from 'iwer/lib/device/configs/controller/meta.js';
import {BODY_HZ,RULES_DT} from '../../src/core/time.js';
import {XR} from '../../src/xr/numbers.js';
import {gloveLayout} from './curtain-contact.mjs';
import {contact,controls,faces,sight} from './repair-grasp-geometry.mjs';

const {positionals:dirs,values}=parseArgs({allowPositionals:true,
  options:{record:{type:'string'},out:{type:'string'},controls:{type:'boolean'}}});
const sha=b=>createHash('sha256').update(b).digest('hex');
const json=f=>JSON.parse(read(f)),V=a=>new Vector3().fromArray(a),M=a=>new Matrix4().fromArray(a);
const dist=(a,b)=>V(a).distanceTo(V(b)),close=(a,b,eps=1e-7)=>{
  assert(Math.abs(a-b)<=eps,'difference '+(a-b)+' between '+a+' and '+b+' (allowed '+eps+')');
};
const delta=(a,b)=>{assert.equal(a.length,b.length);return Math.max(...a.map((v,i)=>Math.abs(v-b[i])));};
const vector=(a,b,eps=1e-7)=>close(delta(a,b),0,eps);
const origin=m=>new Vector3().setFromMatrixPosition(m).toArray();
const rad=Math.PI/180,mirror=side=>new Matrix4().makeScale(side==='right'?-1:1,1,1);
const rawInput=read(new URL('./repair-grasp-inputs.json',import.meta.url)),inputs=JSON.parse(rawInput);
const poses=inputs.takes.map(t=>Object.fromEntries(inputs.fields.map((k,i)=>[k,t[i]])));
const hands=json('data/hands.json'),props=json('data/props.json'),rooms=json('data/rooms.json'),map=json('data/map.json');
const bytes=read('public/'+hands.left.file),skin=gloveLayout(bytes,hands.left);
const posesOf=(code,hand)=>poses.filter(t=>t.job===code&&t.hand===hand);
const results={input:sha(rawInput),jobs:[],scans:[],reports:[],maxLocalErrorMm:0};
const local=new Map(),references=new Map(),eyesAt=new Map();

controls();
if(values.controls&&!dirs.length)process.exit(0);
assert(dirs.length===1||dirs.length===2);
assert.equal(poses.length,14);
// Use every nonzero bone weight on all three corners of each triangle.
// Only faces wholly on the palm can rule out a finger-only fix. A mixture
// is labelled with the entire set; do not assign it to the largest weight.
async function sources(){
  const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
  const list=[];scene.traverse(m=>{if(m.isSkinnedMesh)list.push(m);});
  assert.equal(list.length,1);
  const {geometry:g,skeleton:s}=list[0],{skinIndex:j,skinWeight:w}=g.attributes;
  assert.deepEqual(Array.from(g.index.array),skin.indices);
  assert.equal(j.count,skin.vertices);assert.equal(w.count,j.count);assert.equal(w.itemSize,j.itemSize);
  const sums=[],joints=Array.from({length:j.count},(_,i)=>{
    const group=[];let sum=0;
    for(let k=0;k<j.itemSize;k++){
      const v=w.getComponent(i,k);assert(v>=0);sum+=v;
      if(v>0)group.push(s.bones[j.getComponent(i,k)].name);
    }
    close(sum,1,1e-5);sums.push(sum);return group;
  });
  const influence=Array.from({length:skin.triangles},(_,n)=>
    [...new Set(skin.indices.slice(n*3,n*3+3).flatMap(i=>joints[i]))].sort().join('+'));
  const palm=joints.flatMap((names,i)=>names.length===1&&names[0]==='hand'?[i]:[]);
  assert(palm.length>0&&palm.length<skin.vertices&&influence.includes('hand'));
  return {influence,palm,sums};
}
const {influence,palm,sums}=await sources();
results.weights={min:Math.min(...sums),max:Math.max(...sums),nonUnit:sums.filter(s=>s!==1).length};
function get(dir,file){
  assert(file.name&&/^[a-z0-9][a-z0-9_.-]*$/i.test(file.name));
  const b=read(dir+'/'+file.name);
  assert.equal(sha(b),file.hash);assert.equal(b.length,file.bytes);
  return b;
}
function rayFrame(rig,ray,hand){
  const floor=new Matrix4().makeRotationY(rig.yaw*rad).setPosition(rig.x,rig.y,rig.z);
  const rayPose=new Matrix4().makeRotationFromQuaternion(new Quaternion().fromArray(ray.orientation).normalize())
    .setPosition(...ray.position);
  const world=floor.multiply(rayPose);
  // A glove starts at the controller grip but turns as the pointing ray.
  const palm=origin(world.clone().multiply(M(metaQuestTouchPlus.layout[hand].gripOffsetMatrix)));
  return world.setPosition(...palm).multiply(mirror(hand));
}
async function reference(code){
  const spec=map.jobs.find(j=>j.code===code),room=spec.room;
  const moves=rooms[room].own_things.find(g=>g.code===code).move;
  const [leaf,part]=moves,prop=props[part.body],place=prop.place.find(p=>p.code===code);
  const b=read('public/'+prop.file);assert.equal(sha(b),prop.sha256);assert.equal(b.length,prop.bytes);
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  const nodes=[];scene.updateMatrixWorld(true);scene.traverse(m=>{if(m.isMesh)nodes.push(m);});
  assert.equal(nodes.length,1);
  const node=nodes[0],geo=node.geometry,index=Array.from(geo.index.array);
  const verts=Array.from({length:geo.attributes.position.count},(_,i)=>
    new Vector3().fromBufferAttribute(geo.attributes.position,i).applyMatrix4(node.matrixWorld));
  const model=matrix=>({points:verts.map(v=>v.clone().applyMatrix4(matrix).toArray()),index,name:node.name});
  assert.equal(part.axis,'z');assert.equal(leaf.axis,'y');assert.equal(room,place.room);
  const home=new Matrix4().makeRotationY(place.rot*rad).setPosition(place.x,place.y,place.z);
  const world=angle=>home.clone().multiply(new Matrix4().makeRotationZ(angle*rad));
  // Room grip is given at the start of the turn, not at local zero.
  const point=angle=>V(part.grip).applyAxisAngle(new Vector3(0,0,1),(angle-part.from)*rad).applyMatrix4(home).toArray();
  const first=spec.secs*(leaf.share??1)/((leaf.share??1)+(part.share??1));
  return {code,spec,room,first,part,moves,leaf,point,world,model};
}
for(const code of ['J7','J8'])references.set(code,await reference(code));
function checkFileList(dir,report){
  if(!report.mount)return;
  const files=JSON.parse(get(dir,report.mount)),names=new Set();
  for(const [src,name,n,hash] of files){
    assert(['public','dist'].includes(src)&&!name.includes('..')&&!names.has(name));names.add(name);
    const bytes=get(dir+'/site/'+name.split('/').slice(0,-1).join('/'),{name:name.split('/').at(-1),hash,bytes:n});
    if(src==='public')assert(bytes.equals(read('public/'+name)),name);
  }
  assert(names.has('index.html')&&names.has(report.asset));
  assert.equal(files.find(f=>f[1]===report.asset)[3],report.bundle);
}
// Validate the bytes of the skin and the target, the stereo eye pair, the
// measured part motion and the actual grip centre, before checking crossings.
function readPose(dir,r,ref,frame){
  const {row,jpg,mesh}=frame,key=ref.code+'-'+row.place+'-'+row.key;
  assert.equal(jpg.name,key+'.jpg');assert.equal(mesh.name,key+'.json.gz');
  const photo=get(dir,jpg);assert.equal(photo.readUInt16BE(0),0xffd8);
  assert.equal(photo.readUInt16BE(photo.length-2),0xffd9);
  const scan=JSON.parse(gunzipSync(get(dir,mesh))),{glove,target,eyes}=scan;
  assert.equal(scan.serial,row.serial);assert.equal(scan.step,row.step);
  assert.equal(eyes.length,2);assert.notDeepEqual(eyes[0].view,eyes[1].view);
  // A comparison is not registered if head, field of view or eye spacing changes.
  if(!eyesAt.has(ref.code))eyesAt.set(ref.code,eyes);
  assert.deepEqual(eyes,eyesAt.get(ref.code),'different stereo view for '+ref.code);
  const origins=eyes.map(e=>origin(M(e.view).invert()));
  assert(dist(...origins)>0);
  for(const [i,e] of eyes.entries())assert.deepEqual(e.viewport,[i*r.width/2,0,r.width/2,r.height]);
  const matrix=ref.world(row.value),expected=ref.model(matrix);
  vector(scan.parent,matrix.elements);vector(target.matrix,scan.parent);
  assert.equal(target.name,expected.name);assert.deepEqual(target.index,expected.index);
  assert.equal(target.points.length,expected.points.length);
  target.points.forEach((v,i)=>vector(v,expected.points[i],1e-8));
  assert.equal(glove.name,'hand: left');assert.equal(glove.points.length,skin.vertices);
  assert.deepEqual(glove.index,skin.indices);
  const world=rayFrame(row.rig,row.ray,r.hand),id=row.curls.join(',');
  assert.equal(Math.sign(M(glove.matrix).determinant()),r.hand==='left'?1:-1);
  vector(origin(world),row.hand,2e-6);vector(origin(M(glove.matrix)),row.hand,2e-6);
  const drawn=M(glove.matrix),translation=new Vector3().setFromMatrixPosition(drawn);
  vector(world.elements,drawn.elements,2e-6);
  const inv=drawn.clone().invert();
  // getVertexPosition weights every bone's world translation, including
  // the common palm translation. The stored float weights do not all sum
  // to exactly 1. Remove just that extra translation for the local shape.
  // The contact and ray tests below always use the unmodified world points.
  const points=glove.points.map((p,i)=>V(p).addScaledVector(translation,1-sums[i]).applyMatrix4(inv).toArray());
  if(!local.has(id))local.set(id,{points,index:glove.index,name:glove.name,influence,sums});
  const prior=local.get(id);
  const err=Math.max(...points.map((v,i)=>dist(v,prior.points[i])));
  close(err,0,1e-9);results.maxLocalErrorMm=Math.max(results.maxLocalErrorMm,1000*err);
  prior.points.forEach((p,i)=>vector(V(p).applyMatrix4(drawn)
    .addScaledVector(translation,sums[i]-1).toArray(),glove.points[i],1e-9));
  return {scan,row,jpg,mesh};
}
function checkJob(dir,r,code){
  const ref=references.get(code),job=r.jobs[code],{prep,frames,motion}=job;
  const {spec,first,part,leaf}=ref,all=posesOf(code,r.hand),last=all.at(-1);
  const order=all.flatMap(p=>(p===last?['before','take','middle','end','open','rest']:['before','take','release'])
    .map(key=>p.place+'-'+key));
  assert.deepEqual(frames.map(f=>f.row.place+'-'+f.row.key),order);
  assert.deepEqual(job.move,ref.moves);assert.equal(job.room,ref.room);assert.equal(job.secs,spec.secs);
  assert.equal(job.body,part.body+'@'+code);assert.equal(job.leaf,leaf.body+'@'+code);
  assert(prep.took&&prep.earned===first&&prep.worked===first&&job.first===first);
  vector(prep.part,ref.point(part.from));vector(prep.values,[leaf.to,part.from]);
  const place=all[0];vector([prep.rig.x,prep.rig.y,prep.rig.z],place.rig,1e-5);
  close(prep.rig.yaw,place.yaw,1e-4);
  const stack=frames.map(f=>readPose(dir,r,ref,f));
  const [before,take,middle,end,open,rest]=stack.slice(-6).map(s=>s.row);
  assert(motion.length>0);assert.deepEqual(motion.at(-1),end);
  assert(motion.every(s=>s.place===last.place&&s.per===1&&['turn','middle','end'].includes(s.key)));
  assert.equal(motion.filter(s=>s.key==='end').length,1);
  assert.deepEqual(motion.filter(m=>m.key==='middle'),[middle]);
  assert(middle.value>=part.from+(part.to-part.from)/2);
  const full=stack.slice(0,-4).map(s=>s.row).concat(motion,open,rest);
  let prev={step:prep.settled,steps:prep.steps,serial:0,value:part.from,worked:first};
  let n=0,released=0,peak=0;
  for(const row of full){
    const {key,per,step,steps,serial,worked,rig,ray,value,hand}=row;
    const input=all.find(t=>t.place===row.place);
    assert(input&&serial>prev.serial&&per===(key==='rest'?r.hz/2:1));
    assert.equal(step-prev.step,per);assert.equal(steps-prev.steps,per);
    assert.deepEqual(rig,prep.rig);assert(row.torch&&!row.veil.cut&&!row.veil.dark);
    assert.equal(row.mirrors[0],r.hand==='left'?1:-1);
    const down=!['before','release','open','rest'].includes(key);
    assert.equal(row.grab,down);assert.deepEqual(row.curls,[Number(down&&input.trigger),Number(down)]);
    vector(origin(rayFrame(rig,ray,r.hand)),hand,2e-6);
    vector(row.gripPoint,ref.point(value));vector(row.at,row.gripPoint);
    close(row.handle,leaf.to);assert(value>=prev.value-1e-7&&value<=part.to+1e-7);
    assert([0,r.dt].includes(worked-prev.worked));
    if(key==='take')n++;
    if(key==='release'||key==='open')released++;
    if(step<=take.step||key==='release'){
      vector(ray.position,input.position,1e-6);vector(ray.orientation,input.orientation,2e-6);
      vector(row.gripPoint,input.gripPoint,1e-5);
      close(value,part.from);close(worked,first);
      if(key==='take'){assert(row.far<=XR.fix.grip&&row.held&&row.use);close(row.far,dist(hand,row.gripPoint),1e-6);}
    }
    if(step<=end.step){
      assert.equal(row.takes,n);assert.equal(row.lets,released);
      assert.equal(row.held,down);
      if(down)assert(row.far<=XR.fix.hold);
    }
    if(step<end.step){
      assert.equal(row.turn,1);
      assert.deepEqual(row.focus,{kind:'job',i:map.jobs.indexOf(spec)});
    }
    if(step<=end.step&&step>take.step){
      // The input follows the last picture, not the target in the new one.
      const m=ref.world(prev.value).multiply(ref.world(part.from).invert());
      const from=rayFrame(take.rig,take.ray,r.hand);
      vector(rayFrame(rig,ray,r.hand).elements,m.multiply(from).elements,3e-6);
      peak=Math.max(peak,Math.abs(row.turned-row.wanted));
    }
    if(!down)assert(!row.held&&!row.use);
    if(step<end.step)assert(row.fixedAt<0);
    else{
      close(row.fixedAt,end.fixedAt);assert(row.fixedAt>=0);
      close(worked,spec.secs);close(value,part.to);assert.equal(row.takes,n);
      if(step>end.step){assert.equal(row.lets,n);vector(hand,end.hand,2e-6);assert.deepEqual(ray,end.ray);}
    }
    prev=row;
  }
  assert.equal(n,all.length);assert.equal(n,released);assert.equal(take.step-before.step,1);
  const samples=stack.filter(s=>s.scan.around).map(s=>s.scan.around);
  assert.equal(samples.length,2);assert.deepEqual(samples[0],samples[1]);
  const {range,centre,parts}=samples[0];
  vector(centre,origin(ref.world(part.from)));
  const bodies=[job.room,job.leaf].map(parent=>parts.filter(p=>p.parent===parent).flatMap(faces));
  assert(bodies.every(g=>g.length)&&parts.every(p=>[job.room,job.leaf].includes(p.parent)));
  results.jobs.push({hand:r.hand,code,body:job.body,leaf:job.leaf,first,work:end.worked,
    eyeOrigins:stack[0].scan.eyes.map(e=>origin(M(e.view).invert())),
    startDegrees:take.value,endDegrees:end.value,openAfter:open.step-end.step,restAfter:rest.step-open.step,
    takes:n,lets:rest.lets,following:motion.length,used:motion.filter(v=>v.use).length,
    peakDegrees:peak,heldAtEnd:end.held,stepAtEnd:end.step,faces:bodies.map(g=>g.length),
    roomParts:parts.map(p=>[p.parent,p.name,p.face.length]),range,head:r.head,rig:prep.rig});
  for(const {scan,row,jpg,mesh} of stack){
    const {glove,target,eyes}=scan,h=faces({...glove,influence}),t=faces(target);
    // Verify the full glove lies strictly inside the neighbour search box.
    const margin=range-Math.max(...glove.points.map(p=>delta(p,centre)));assert(margin>0);
    const [control,room,leaf]=[t,...bodies].map(group=>contact(h,group));
    const rays=eyes.map(e=>sight(e,h,t,bodies.flat()));
    for(const a of rays){
      assert(a.either>=Math.max(a.localFirst,a.gloveFirst)&&a.either<=a.samples);
      assert(a.either<=a.localFirst+a.gloveFirst);
    }
    const item={code,hand:r.hand,place:row.place,key:row.key,jpg,mesh,serial:row.serial,
      held:row.held,step:row.step,work:row.worked,value:row.value,palmMm:1000*dist(row.hand,row.gripPoint),
      marginMm:margin*1000,control,room,leaf,rays};
    results.scans.push(item);
    console.log([code,r.hand,row.place,row.key,item.palmMm.toFixed(3),
      ...[control,room,leaf].map(g=>g.pairs||'gap:'+g.gapMm.toFixed(3)),
      ...rays.map(o=>o.gloveFirst+'/'+o.samples)].join(' '));
  }
}
const reports=dirs.map(dir=>json(dir+'/report.json'));
for(const [i,r] of reports.entries()){
  assert(r.complete&&!r.failure);assert.deepEqual(r.errors,[]);assert.deepEqual(r.network,[]);
  assert.equal(r.inputs,sha(rawInput));assert.equal(r.hz,BODY_HZ);assert.equal(r.dt,RULES_DT);
  assert.equal(r.seed,1);assert.equal(r.iwer,json('node_modules/iwer/package.json').version);
  assert.equal(r.start.phase,'night');assert.equal(r.start.views,2);assert.equal(r.start.light,r.light);
  assert.equal(r.hand,r.light==='right'?'left':'right');assert.deepEqual(Object.keys(r.jobs),r.only);
  if(i)assert.notEqual(r.hand,reports[0].hand);
  for(const k of ['rev','tree','bundle','iwer','inputs','seed','head','hz','dt','width','height'])assert.equal(r[k],reports[0][k]);
  assert.deepEqual(r.only,reports[0].only);
  results.reports.push({hand:r.hand,sha256:sha(read(dirs[i]+'/report.json')),mount:r.mount?.hash});
  checkFileList(dirs[i],r);
  for(const code of r.only)checkJob(dirs[i],r,code);
}
for(const k of ['rev','tree','bundle','iwer'])results[k]=reports[0][k];
assert.deepEqual([...local.keys()].sort(),['0,0','0,1','1,1']);
const still=local.get('0,0').points;
const palmChange=Math.max(...[...local.values()].map(g=>Math.max(...palm.map(i=>dist(still[i],g.points[i])))));
close(palmChange,0,2e-6);
results.palm={vertices:palm.length,faces:influence.filter(v=>v==='hand').length,changeMm:palmChange*1000};
console.log('Palm-only weights, vertices and faces; largest between-curl displacement (mm):',results.palm);
if(values.record){
  const raw=gunzipSync(read(values.record));assert.equal(sha(raw),inputs.source);
  const {replay}=await import('./repair-grasp-replay.mjs');
  results.replay=replay(JSON.parse(raw),references,local,inputs);
}
console.log('Verified',results.scans.length,'photos with their poses. Same-curl maximum difference in mm:',
  results.maxLocalErrorMm,'; palm mm, strict pairs or surface gap mm against control, room and leaf, glove-first rays per eye.');
console.log('Interaction and contact are different. No physical comfort or pixel visibility verdict.');
if(values.out)writeFileSync(values.out,JSON.stringify(results)+'\n',{flag:'wx'});
