// R638. Compare two sealed compiled games from their own first title.
// node tools/lib/corner-pair.mjs out/work search patrol right statue desk
// Compare player pictures with player pictures; compare like diagnostic
// omissions separately. Never treat the shell-off image as the game.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4,FrontSide} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {trial as stock} from './shield-build.mjs';
import {readDesk} from './shield-desktop.mjs';
import {readVisit} from './box-live.mjs';
import {study,visits} from './box-search.mjs';
import {audit,decode} from './box-pixels.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {game,delivery} from './corner-id.mjs';
import {readCorner} from './corner-build.mjs';
import {route,load} from './corner-views.mjs';
const eq=assert.deepStrictEqual,n=640;
const fields=(a,b,keys)=>{for(const k of keys)eq(a[k],b[k],k);};
// A startup draw count can differ on the second, unsampled title input.
// Pin both raw values and both log hashes and reject any *other* drift:
// no clock, count, command or draw exception on any night callback.
function matchedLog(a,b){
  const at=1,was=a.log[at],now=b.log[at];
  if(was.draws.canvas===now.draws.canvas){eq(a.log,b.log);return null;}
  for(const [v,r] of [[a,was],[b,now]]){
    eq([r.i,r.k,r.phase,r.views,r.draws.error,r.draws.skipped,r.draws.omit],
      [at,0,'title',2,0,0,false]);
    assert(!v.shots.some(s=>s.index===at));
  }
  const counts=[was.draws.canvas,now.draws.canvas];
  eq(counts.slice().sort((x,y)=>x-y),[60,62]);
  const log=b.log.slice();
  log[at]={...now,draws:{...now.draws,canvas:was.draws.canvas}};
  eq(a.log,log);
  const title={at,counts,was:hash(a.log),now:hash(b.log)};
  console.log('Title only',JSON.stringify(title));return title;
}
const pin=(w,k)=>JSON.parse(read(join(w,'trial'+k+'.package')));
const counts=(a,b,runs=[[],[]])=>runs.map((run,e)=>{
  const m=compareEye(a,b,n,e,run);
  return [m.changed,m.strong,m.inside,m.headStrong,m.box];
});
function checks(w){
  const a=pin(w,483),b=pin(w,485);eq(a,stock);
  eq([b.game,b.tree,b.files,b.manifest],[game,delivery.expectedTree,134,
    '46305a1ff498e4e3decb76602331bee981351aa0ea7235066789d4c5677ac46e']);
  return [a,b];
}
export function open(w,mode){
  const [a,b]=checks(w),dir=join(w,'corner485-'+mode);
  if(visits.includes(mode))return [readVisit(join(w,'box484-'+mode),mode),readCorner(dir,mode,b)];
  assert(['right','statue'].includes(mode));
  const p=route(mode),old=join(w,'corner485-old-'+(mode==='right'?'mirror':mode));
  return [load(old,p,a),load(dir,p,b)];
}
// The new optional descriptor is the only allowed state difference.
// Lens pose, prompt, grip, torch, pose of the edge and fade must match.
function picture(a,b){
  const {image:i,gl:g,...x}=a,{image:j,gl:h,...y}=b;
  if(b.hide){
    const {corner,...old}=b.hide;
    if(b.hide.on){
      eq(old.i,10);
      const R=old.room;
      eq(corner,{x:[R-.2,R],fwd:[.2,.5],y:[-1.15,-.62],soft:.05});
    }else eq(corner,null);
    y.hide=old;
  }
  eq(y,x);
}
// For every sampled lens inside H11, every triangle of the actual
// sentry box must face away. A front-only surface cannot show its back
// to either player eye. Count degenerate gable triangles separately.
export function surfaces(v){
  const snapshots=v.log.filter(r=>r.oak&&r.now?.inside===10);
  assert(snapshots.length);
  const {faces,matrix,side,name,material}=snapshots[0].oak;
  eq([side,name,faces.length],[FrontSide,'armour_wood',16]);
  const map=new Matrix4().fromArray(matrix);
  const planes=faces.map(f=>{
    const [a,b,c]=f.map(x=>new Vector3(...x).applyMatrix4(map));
    const normal=b.sub(a).cross(c.sub(a));
    return normal.lengthSq()>0?{a,normal:normal.normalize()}:null;
  }).filter(Boolean);
  eq(planes.length,14);
  let farthest=-Infinity,views=0;
  for(const {oak} of snapshots){
    fields(oak,snapshots[0].oak,['faces','matrix','side','name','material']);eq(oak.eyes.length,2);
    for(const eye of oak.eyes){
      views++;
      for(const {a,normal} of planes){
        const d=new Vector3(...eye).sub(a).dot(normal);
        assert(d<0,'an exterior face is visible from inside the box');
        farthest=Math.max(farthest,d);
      }
    }
  }
  const check={name,material,side,faces:planes.length,degenerate:faces.length-planes.length,
    views,tests:views*planes.length,nearest:-farthest,shape:hash([faces,matrix])};
  console.log('Oak',JSON.stringify(check));return check;
}
export async function pair(w,mode){
  const [old,trial]=open(w,mode),a=old.v,b=trial.v;
  fields(a,b,['version','card','iwer','query','eye','mode','commands','program','device',
    'before','first','beats','interruption','stop','final','sceneReader']);
  const title=matchedLog(a,b);
  eq(a.shots.length,b.shots.length);
  console.log('Game match',mode,b.log.length,b.beats.length,hash(b.log),hash(b.beats),b.final.phase);
  const rows=[],masks=[],stats=[],grids=[],corners=[],state=[];
  const wall=mode==='right'?surfaces(b):null;
  const seen=new Set(['visit.json.gz']),again=new Set(seen);
  let outside=0,off=0,restores=0;
  for(const [i,s] of a.shots.entries()){
    const t=b.shots[i],step=t.step,r=b.log[t.index],l=t.label.split('-')[0];
    fields(s,t,['label','index','step','clock','part','parts','poses','head','corners','identical','restored']);
    const [before,after]=await Promise.all([decode(old.dir,s,seen),decode(trial.dir,t,again)]);
    eq(before.length,after.length);eq(s.frames.length,t.frames.length);
    for(const [p,q] of s.frames.entries())picture(q,t.frames[p]);
    const live=t.frames[0],hidden=!!live.hide.on;
    if(l==='shell'){
      eq(before.length,2);
      before.forEach((q,j)=>assert(q.equals(after[j]),'shell-off changed '+t.label+':'+j));
      off+=before.length;
    }
    if(!hidden){
      before.forEach((q,j)=>assert(q.equals(after[j]),'exterior changed '+t.label+':'+j));
      outside+=before.length;
    }
    if(l!=='step'&&l!=='end')continue;
    const frame=live.frame,delta=counts(before[0],after[0]).map(q=>q[0]);
    const row={label:t.label,step,frame,hidden,delta,was:sha(before[0]),now:sha(after[0])};
    const words=t.corners??r.corners;
    if(words?.length){
      eq(words.map(e=>e.whole),[true,true],mode+':'+step);
      corners.push(step);
    }
    if(t.head){
      const fixed=q=>q.restores.map(({gl,...item})=>item);
      eq(fixed(t),fixed(s));eq(t.restores.length,7);restores+=7;
      eq([t.identical,t.corners.length],[true,2]);
      masks.push(t.poses);state.push(live.hide.corner);
    }
    if(mode==='right'&&step===trial.p.labels.back){
      assert(before[0].equals(after[0]),'rear view changed');
      row.rear=true;
    }
    if(mode==='statue'&&after.length===2){
      const x=counts(...before),y=counts(...after);
      const effect=(p,i)=>p[0][i]-p[1][i];
      let altered=0;
      for(let j=0;j<after[0].length;j++)if(effect(before,j)!==effect(after,j))altered++;
      row.statue={was:x,now:y,altered};stats.push(row.statue);
    }
    console.log('Screen',mode,t.label,hidden,delta,row.statue??'');
    rows.push(row);
  }
  if(visits.includes(mode)){
    const oldReport=await audit(old),report=await audit(trial);
    eq(restores,study.length*7);
    for(const [i,x] of oldReport.samples.entries()){
      const y=report.samples[i];
      fields(x,y,['step','t','actor','shown','head','grip','words','corners','poses','restores','parts']);
      const compact=q=>q.map(m=>[m.changed,m.strong,m.inside,m.headStrong,m.grid.clears]);
      const was=compact(x.stats.live),now=compact(y.stats.live),shellOff=compact(x.stats.shell);
      eq(shellOff,compact(y.stats.shell));
      for(const key of ['grip','words'])eq(now,compact(y.stats[key]));
      const loss=now.map((m,e)=>m[0]<was[e][0]||m[2]<was[e][2]);
      const line={step:x.step,t:x.t,was,now,shellOff,loss};
      console.log('Listener',mode,JSON.stringify(line));grids.push(line);
    }
    eq(new Set(state.map(hash)).size,1);
    eq(grids.map(g=>g.step),study);
  }else if(mode==='right')assert(rows.some(r=>r.rear));
  else eq(stats.length,4);
  return {mode,old:old.visit,trial:trial.visit,inputs:b.commands,log:hash(b.log),events:hash(b.beats),
    packets:b.log.length,callbacks:b.beats.length,images:rows.length,outside,off,restores,corners,
    pose:hash(masks),end:b.final.phase,rows,grids,wall,...(title?{title}:{})};
}
export function desk(w){
  const [a,b]=checks(w);
  const x=readDesk(join(w,'desk483-trial-knock'),'knock',a),
    y=readDesk(join(w,'corner485-desk'),'knock',b);
  fields(x,y,['header','errors','frames','version','title','beats','keys','switches','read','pulses','gl','audio','end']);
  return {mode:'desk',frames:hash(y.frames),saved:y.frames.filter(f=>f.jpg).length,
    keys:hash(y.keys),beats:hash(y.beats),audio:y.audio,end:y.end};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,...keys]=process.argv.slice(2);assert(keys.length);
  for(const key of keys){
    const data=key==='desk'?desk(w):await pair(w,key);
    console.log('Result',JSON.stringify(data));
    console.log('Compared',key,hash(data));
  }
}
