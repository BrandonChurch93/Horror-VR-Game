// Offline QA: compare the actual desktop pixels, not just a grip's report.
// node tools/lib/repair-view-check.mjs <prior tag> <test tag> [J3 J7 J8]
// Requires ImageMagick 7 and the untouched repair-key-check outputs. No page.
import assert from 'node:assert/strict';
import {execFileSync as exec} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync as read} from 'node:fs';
import {Matrix4,PerspectiveCamera,Quaternion,Vector3} from 'three';

const [before,after,...chosen]=process.argv.slice(2);
for(const tag of [before,after])assert(tag&&/^[a-z0-9-]+$/i.test(tag));
assert.notEqual(before,after);
const codes=chosen.length?chosen:['J3','J7','J8'];
assert.equal(new Set(codes).size,codes.length);
const hash=b=>createHash('sha256').update(b).digest('hex');
const same=(a,b)=>assert(Math.abs(a-b)<1e-7,`${a} != ${b}`);
const report=[];
for(const code of codes){
  assert(['J3','J7','J8'].includes(code));
  function load(tag,old){
    const dir='out/work/repair-key-'+tag+'/'+code+'/';
    const r=JSON.parse(read(dir+'trace.json'));
    assert.equal(r.code,code);assert.equal(r.old,old);assert(r.pass&&!r.failure);
    assert(!r.errors.length&&!r.requests.length);
    assert.match(r.revision,/^[0-9a-f]{40}$/);
    const rules=JSON.parse(exec('git',['show',r.revision+':config/rules.json']));
    assert.equal(r.dt,rules.dt);
    const {width:w,height:h}=r.size,cam=new PerspectiveCamera(rules.hand.fov,w/h);
    const [x,z]=r.placed.node,{yaw,pitch}=r.placed.look;
    cam.position.set(x,rules.hand.eye,z);cam.rotation.set(pitch,yaw,0,'YXZ');cam.updateMatrixWorld(true);
    const pixels={},marks={},angles={};
    assert.deepEqual(Object.keys(r.photos),old?['start','idle']:['start','idle','turn','fixed']);
    for(const [label,photo] of Object.entries(r.photos)){
      const file=dir+label+'.png',buf=read(file);
      assert.equal(hash(buf),photo.sha);assert.equal(buf.length,photo.bytes);
      assert.equal(buf.readUInt32BE(16),w);assert.equal(buf.readUInt32BE(20),h);
      const row=r.rows.find(t=>t.step===photo.step);
      assert.deepEqual(row.real,photo.angles);assert.equal(row.worked,photo.worked);
      assert.deepEqual(row.at,r.placed.node);assert.deepEqual(row.look,r.placed.look);
      const m=row.meshes[1],world=new Matrix4().fromArray(m.world);
      const p=new Vector3().setFromMatrixPosition(world),mount=new Quaternion().fromArray(m.home,3);
      const local=mount.invert().multiply(new Quaternion().setFromRotationMatrix(world));
      same(local.x,0);same(local.y,0);
      angles[label]=Math.atan2(local.z,local.w)*360/Math.PI;
      same(angles[label],row.real[1]);
      const uv=p.project(cam);
      assert([uv.x,uv.y,uv.z].every(u=>Math.abs(u)<1));
      marks[label]=[Math.round((1+uv.x)*w/2),Math.round((1-uv.y)*h/2)];
      if(label==='start'||label==='idle'){
        pixels[label]=exec('magick',[file,'-alpha','off','-depth','8','rgb:-'],
          {maxBuffer:w*h*4,env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
        assert.equal(pixels[label].length,w*h*3);
      }
    }
    return {r,pixels,marks,angles};
  }
  const a=load(before,true),b=load(after,false);
  assert.equal(a.r.revision,b.r.control.revision);assert.equal(a.r.sha,b.r.control.sha);
  assert.notEqual(a.r.sha,b.r.sha);
  for(const k of ['size','tier','placed','seed','keys','parts','s','edge','dt','settings'])assert.deepEqual(a.r[k],b.r[k],k);
  assert(a.pixels.start.equals(b.pixels.start),'different starting pixels');
  assert.deepEqual(a.marks.idle,b.marks.idle);
  const [cx,cy]=b.marks.idle, old=a.angles.idle-a.angles.start, test=b.angles.idle-b.angles.start;
  same(old,a.r.result.oldPrediction);same(test,0);assert(old>0);
  const {width:w,height:h}=b.r.size;
  let n=0,outside=0,peak=0,x0=w,x1=-1,y0=h,y1=-1;
  let nearPeak=0;
  const outlyingDeltas={};
  const p=a.pixels.idle,q=b.pixels.idle;
  for(let i=0;i<p.length;i+=3){
    const delta=Math.max(Math.abs(p[i]-q[i]),Math.abs(p[i+1]-q[i+1]),Math.abs(p[i+2]-q[i+2]));
    if(!delta)continue;
    const x=i/3%w,y=Math.floor(i/3/w);
    n++;peak=Math.max(peak,delta);
    // Keep the original window. A one-level difference is still a difference;
    // retain its magnitude so the reviewer can separate it from the main change.
    if(Math.abs(x-cx)>=80||Math.abs(y-cy)>=60){
      outside++;
      outlyingDeltas[delta]=(outlyingDeltas[delta]??0)+1;
    }else nearPeak=Math.max(nearPeak,delta);
    x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
  }
  report.push({code,old,test,degrees:b.angles,pivot:[cx,cy],startIdentical:true,
    idlePixelsChanged:n,boxInclusive:n?[x0,y0,x1,y1]:null,peakChannelChange:peak,
    outsidePivotWindow:outside,insidePivotWindow:n-outside,insidePeak:nearPeak,outlyingDeltas,
    states:b.r.control.equalStates,keys:b.r.keys.length,earned:b.r.s,elapsed:b.r.result.secondsElapsed});
}
console.log(JSON.stringify(report,null,2));
// A numerical pose match is not evidence of legibility. Report every spatial
// difference, including none, before flagging an empty or displaced change.
if(report.some(r=>r.idlePixelsChanged===0||r.outsidePivotWindow>0))process.exitCode=2;
