// R773. Compare the final live pose on the sprint to two voluntary
// tracking turns. A second comparison checks the delayed return.
// node tools/lib/reboot-plates.mjs survey|labels|eyes
// node tools/lib/reboot-plates.mjs write|read|delivered out/work/plates530
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {trace,load} from './reboot-route.mjs';
import {stereo,features} from './reboot-depth.mjs';

const eq=assert.deepStrictEqual;
const renderer='Seed 19, measured stereo depth from controller replays. Not lighting, camera imagery, catch animation or headset footage.';
export const spec=[
  [1712,'Turning toward the Listener while holding Restart on the same sprint in stereo depth',[
    ['ahead','Facing Restart   /   Last step','Stereo depth   ·   33165',true],
    ['side','60° right   /   Still pressing','Stereo depth   ·   33165',false],
    ['away','90° right   /   Timer stopped','Stereo depth   ·   33165',true]]],
  [1713,'Two presses on Restart and the Camera 3 request in stereo depth',[
    ['miss','After 5 mm   /   Still offline','Depth 4x   ·   35026',true],
    ['fixed','After 8 mm   /   Green signal','Depth 4x   ·   35026',false],
    ['check','Camera 3   /   Feed requested','Stereo depth   ·   35132',false]]]
];
const runs=[
  ['left','run',[[33165,'ahead']]],
  ['left','glance',[[33165,'side']]],
  ['left','turn',[[33165,'away']]],
  ['right','shallow',[[35026,'miss']]],
  ['right','wait',[[35026,'fixed'],[35132,'check']]]
];
const sample=[
  ['left','run',[33135,33149,33160,33165]],
  ['left','glance',[33135,33149,33150,33155,33160,33164,33165]],
  ['left','turn',[33135,33148,33149,33150,33155,33160,33164,33165]],
  ['right','shallow',[35025,35026,35132]],
  ['right','wait',[35025,35026,35132,35193]]
];
const sum=a=>Object.values(a).reduce((n,j)=>n+j,0);
function count(d){
  eq([d.phase,d.pace,d.n],['free','still',640]);
  for(const m of d.marks){
    eq(sum(m.count),640**2);eq(sum(m.seen),m.visible);
    eq(m.visible+sum(m.blocked),m.projected);
    assert(m.solo>=(m.seen.head??0));
    assert(m.rays.length>0);
  }
}
// Re-run each take from the title. Note which other surfaces hide the
// Listener even when the isolated mesh falls inside both lenses.
async function survey(){
  const pool=await load(),make=await stereo(),sets=[];
  for(const [hand,key,steps] of sample){
    const frame=make(),rows=[],wanted=new Set(steps);
    const r=await trace(pool,hand,key,(q,p,id)=>{
      if(!wanted.delete(q.b.steps))return;
      const {notes:d}=frame(q,p,id,{pixels:false});count(d);
      const pair=d.marks.map(m=>[m.mask,m.blocked,m.bounds.restart,m.bounds.lens,
        m.bounds['hand: left'],m.bounds[d.signal],m.bounds['ring J11'],m.seen,m.rays.length]);
      const row=[d.step,d.distance,d.yaw,d.pitch,d.at,d.pose,d.touch,d.job,d.signal,features(d),pair];
      rows.push(row);console.log('Look',hand,key,JSON.stringify(row));
    });
    eq(wanted.size,0);eq(rows.map(a=>a[0]),steps);
    const set=[hand,key,hash(r),rows.length,hash(rows)];
    sets.push(set);console.log('Span',JSON.stringify(set));
  }
  console.log('Views',sets.length,sets.reduce((s,a)=>s+a[3],0),hash(sets));
}
// A single rectangle in the two full-size buffers for both attempts.
// Only enlarge winning samples. Keep full-eye hashes and original bounds
// in the record so the close-up cannot be confused with a new projection.
const detail={x:288,y:310,w:160,h:160,zoom:4};
function enlarge(view){
  const {notes:d,pixels:original}=view,{x,y,w,h,zoom}=detail,n=d.n;
  eq([w*zoom,h*zoom,original.length],[n,n,6*n*n]);
  assert(x>=0&&x+w<=n&&y>=0&&y+h<=n);
  const pixels=Buffer.alloc(original.length);
  for(const [eye,m] of d.marks.entries()){
    for(const key of ['restart','lens',d.signal,...(d.job[2]?['ring J11']:[])]){
      const [a,b,c,e]=m.bounds[key];
      assert(m.count[key]>0&&a>=x&&c<x+w&&b>=y&&e<y+h,key);
    }
    const glove=m.bounds['hand: left'];
    assert(glove[0]>=x&&glove[2]<x+w&&glove[1]<y+h);
    for(let v=0;v<n;v++)for(let u=0;u<n;u++){
      const from=3*((y+Math.floor(v/zoom))*2*n+eye*n+x+Math.floor(u/zoom));
      const to=3*(v*2*n+eye*n+u);
      pixels[to]=original[from];pixels[to+1]=original[from+1];pixels[to+2]=original[from+2];
    }
  }
  d.crop=detail;d.full=sha(original);view.pixels=pixels;
}
function check(images){
  const row=k=>images.get(k).notes;
  eq([...images.keys()],spec.flatMap(s=>s[2].map(r=>r[0])));
  const a=row('ahead'),s=row('side'),t=row('away'),m=row('miss'),g=row('fixed'),r=row('check');
  for(const [u,v] of [[a,s],[a,t],[m,g]]){
    for(const k of ['hand','step','time','guard','at','pose','distance','mode','tip'])eq(u[k],v[k],k);
    eq(u.head.slice(0,3),v.head.slice(0,3));
    if(u===a)assert.notDeepEqual(u.lenses,v.lenses);
    else for(const k of ['lenses','head','pad','pitch','yaw'])eq(u[k],v[k],k);
  }
  eq([a,s,t].map(d=>[d.yaw,d.pitch,d.job[0],d.touch[2]]),
    [[6.283185,-.558505,.75,true],[5.235988,-.663225,.75,true],[4.712389,-.663225,.5,false]]);
  eq([a.distance,a.touch,s.touch,t.touch],[1.294918,['J11',0,true,.189247],a.touch,[null,-1,false,0]]);
  for(const d of [a,s,t]){
    eq([d.hand,d.signal,d.job[2],!!d.prompt],['left','red',true,d!==t]);
    for(const [i,b] of d.marks.entries()){
      assert(b.projected>0&&b.blocked.office_plaster>0&&b.blocked['hand: right']>0);
      if(d===a)eq([b.solo,b.visible],[0,0]);
      else{
        assert(b.seen.head>0&&b.seen.ear0>0&&b.seen.ear1>0&&b.seen.jaw>0);
        eq(b.visible,(d===s?[18904,21671]:[11204,12634])[i]);
      }
      eq(!!b.count.restart,d!==t);eq(!!b.count['ring J11'],d!==t);
    }
  }
  eq([m.job,g.job,r.job],[[0,-1,true],[8,583.75,false],g.job]);
  eq([m.signal,g.signal,r.signal],['dim','green','green']);
  eq([m.touch,g.touch],[['J11',-1,false,0],[null,-1,false,1.862366]]);
  for(const [i,b] of r.marks.entries()){
    const u=m.marks[i],v=g.marks[i];
    for(const key of ['lens','restart','hand: left'])eq(u.bounds[key],v.bounds[key]);
    eq(u.bounds.dim,v.bounds.green);assert(u.count['ring J11']>0&&!v.count['ring J11']);
    assert(b.count.feed>0&&b.count.strip>0&&b.count.tiles>0&&!b.count.warning);
  }
  eq([r.words.camera,r.words.name,r.words.clock,r.words.noPicture,r.words.jobs],
    [3,'Armour hall','4:52 AM',null,[]]);
  for(const id of ['miss','fixed'])enlarge(images.get(id));
}
async function replay(bounds=false){
  const pool=await load(),make=await stereo(),images=new Map(),sessions=[];
  for(const [hand,key,steps] of runs){
    const frame=make(),wanted=new Map(steps);eq(wanted.size,steps.length);
    const r=await trace(pool,hand,key,(q,p,id)=>{
      const k=q.b.steps,label=wanted.get(k);if(!label)return;
      eq(id,key);assert(!images.has(label));wanted.delete(k);
      const view=frame(q,p,id),d=view.notes;
      eq([d.key,d.step,d.hand],[key,k,hand]);count(d);
      console.log('Eyes',hand,key,k,label,d.mode,d.distance,JSON.stringify(features(d)));
      if(bounds)console.log('Bounds',label,JSON.stringify(d.marks.map(m=>[m.bounds,m.seen,m.blocked])));
      images.set(label,view);
    });
    eq(wanted.size,0);sessions.push([hand,key,hash(r)]);
  }
  check(images);
  return {images,evidence:{renderer,sessions,runs,detail,assets:pool.assets}};
}
export function plates(op,dest='out/work/plates530'){
  if(op==='survey')return survey();
  if(op==='labels'){for(const r of spec)console.log('Labels',r[0],labels(r).length);return;}
  if(op==='eyes')return replay(true);
  return assemble(op,dest,spec,replay);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
