// Four production visits. Matching a pose on a fresh page is not enough:
// require the original defect, each clean control and every saved screen.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import {statueReset,lampReset} from './comfort-release.mjs';
import {releases,traffic,count} from './statue-reset-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {comparison} from './lamp-restart-check.mjs';
import {samples,base,wake,stop,cut,report,photos,leadPhotos,dark} from './lamp-restart-route.mjs';

const eq=assert.deepEqual,zero=[0,0],pair=[statueReset,lampReset];
const serialize=v=>Buffer.from(JSON.stringify(v,null,2)+'\n');
const priorChecks={title:false,press:false,dormant:false,patrol:false,chase:false,catch:true,
  beforeWake:true,unlitPatrol:false,unlitChase:false};
const allPass=Object.fromEntries(Object.keys(priorChecks).map(k=>[k,true]));
const sample=(v,k)=>v.rows.find(r=>r.k===k);
const oldAngles=v=>v.frames.find(f=>f.offset===cut-1).turns;

// Use a separate reconstruction of the OLD model. Swap only the local
// rotations already proven unequal. These are projected centres, not
// an edited screenshot or evidence from the corrected distribution.
async function factors(pkg,visits){
  const {buildCreatures}=await pkg.site.load('src/creatures/standins.js');
  const a=visits.restart.r,b=visits.fresh.r,model=actorOf(buildCreatures,1),nodes=[];
  model.r.root.traverse(o=>nodes.push(o));
  eq(a.joints,[nodes.indexOf(model.r.n2),nodes.indexOf(model.r.n3)]);
  const from=o=>new Vector3().setFromMatrixPosition(o.matrixWorld);
  const rows=[];
  for(const [i,f] of a.frames.entries()){
    const k=f.k-base,g=b.frames[i];
    if(k>=stop||!f.source)continue;
    const inv=new Matrix4().fromArray(f.pose.camera).invert();
    const proj=new Matrix4().fromArray(f.pose.view);
    const toPixel=v=>{
      const pt=v.clone().applyMatrix4(inv).applyMatrix4(proj);
      return [a.size.width*(1+pt.x)/2,a.size.height*(1-pt.y)/2];
    };
    const fresh=new Vector3(...g.source.bulb),[u,v]=toPixel(fresh);
    const p=[0,1,2,3].map(mask=>{
      const poses=f.pose.transforms.slice();
      for(const [j,idx] of a.joints.entries())if(mask&(1<<j))poses[idx]=g.pose.transforms[idx];
      model.at(poses);
      const bulb=from(model.r.glow),[x,y]=toPixel(bulb);
      if(!mask)assert(bulb.distanceTo(new Vector3(...f.source.bulb))<1e-10);
      if(mask===3)assert(bulb.distanceTo(fresh)<1e-10);
      const head=from(model.r.head).distanceTo(new Vector3(...g.pose.head));
      return [round(1000*head),round(1000*bulb.distanceTo(fresh)),round(Math.hypot(x-u,y-v))];
    });
    const m=sample(visits.result,k).motion;
    eq(p[0],[m.headMM,m.bulbMM,m.lampPx]);eq(p[3],[0,0,0]);
    assert(p[1][1]>0&&p[2][1]>0);rows.push([k,p]);
  }
  eq(rows.length,99);
  return {steps:rows.length,history:digest(rows),order:['neither','middle','last','both'],
    units:['headMM','bulbMM','lampPx'],photos:rows.filter(([k])=>photos.includes(k)&&dark(k))};
}

// The title event is observable just before reset. The next rendered title
// must already have neutral angles. Do not waive any other field here.
function title(l,r){
  const last=oldAngles(l);
  assert(last.every(n=>n!==0));eq(last,oldAngles(r));
  const a=l.frames.filter(f=>f.phase==='title'),b=r.frames.filter(f=>f.phase==='title');
  eq(a.map(f=>f.offset),[report,report+1,report+2]);
  for(const f of a)eq(f.turns,last);
  eq(a.map(f=>({...f,turns:zero})),b);
}
function history(u,v,restart){
  const {identity,requests,photos,prior,frames,start,history,...rest}=u;
  const {identity:i,requests:q,photos:p,prior:o,frames:f,start:t,history:h,...other}=v;
  eq(rest,other);
  const changes=restart?[4,5]:[];
  const seams=history.seams.map(([phase,n,turns],index)=>{
    if(!changes.includes(index))return [phase,n,turns];
    eq(turns,oldAngles(prior));return [phase,n,zero];
  });
  eq({...history,seams},h);
  eq({...start,turns:zero},t);
  eq(start.turns,restart?oldAngles(prior):zero);
  title(u,v);
  if(restart){
    title(prior,o);
    const neutral=prior.frames.map(f=>f.phase==='title'?{...f,turns:zero}:f);
    eq({...prior,frames:neutral},o,'first walk, catch, blackout and report');
  }else{
    eq(prior,null);eq(o,null);
    eq(frames.map(f=>f.phase==='title'?{...f,turns:zero}:f),f,'all fresh-page observations');
  }
}
function sameStep(a,b,c,k){
  eq([a.k,b.k,c.k],[base+k,base+k,base+k]);
  // Page-seeded beam and dust can change encoded frame length. The
  // archive reader checks each image; the same-page comparisons below
  // check every RGB triple. Do not compare an earlier report to none.
  const live=({screen:{last,...screen},synced,night,...rest})=>({...rest,screen,full:!!synced});
  eq(live(b),live(c),'new restart differs from its clean control at '+k);
  if(a.phase==='title')return;
  if(k>=stop){eq(a,b,'lunge changed at '+k);return;}
  const world=({pose,draw,source,turns,synced,...frame})=>{
    const {head,xyz,distance,centre,minDepth,bounds,transforms,...lens}=pose;
    return {frame,lens,full:!!synced,submitted:!!draw,glow:draw?.glow,target:source?.target};
  };
  eq(world(a),world(b),'different player, lens or light at '+k);
}
function poses(x,y){
  eq(x.joints,y.joints);eq(x.joints,[5,7]);
  eq([x.commands,x.grid,x.parts,x.reports],[y.commands,y.grid,y.parts,y.reports]);
  eq(x.checks,priorChecks);eq(y.checks,allPass);
  const total={asleep:7,patrol:9,chase:90,caught:87};
  for(const [name,n] of Object.entries(total)){
    const a=x.counts[name],b=y.counts[name];
    eq([a.samples,a.different],[n,name==='caught'?0:n]);
    eq(b,{...a,different:0});
  }
  eq(x.rows.map(t=>t.k),y.rows.map(t=>t.k));
  for(const [i,l] of x.rows.entries()){
    const r=y.rows[i];
    eq([l.state,l.lens,l.facts,l.pose[1]],[r.state,r.lens,r.facts,r.pose[0]]);
    eq(r.pose[0],r.pose[1]);eq(r.joints,[]);
    if(l.k>=stop){eq(l,r);continue;}
    eq(l.joints,x.joints);
    if(l.k<wake){eq(r.motion,undefined);continue;}
    const a=l.motion,b=r.motion;
    eq([a.mouth,a.target,a.candela,a.bulb[1],a.lampCentre[1],a.centre[1]],
      [b.mouth,b.target,b.candela,b.bulb[0],b.lampCentre[0],b.centre[0]]);
    eq([b.headMM,b.jawMM,b.bulbMM,b.screenPx,b.lampPx,b.axisDeg],[0,0,0,0,0,0]);
  }
}
export async function compare(old,trial,before,after,replayA,replayB){
  const {a,b}=releases(old,trial,...pair);
  const l=await comparison(a,before),r=await comparison(b,after);
  const x=l.result,y=r.result;
  const replays=[x,y].map((v,i)=>{
    const bytes=serialize(v);
    assert(read([replayA,replayB][i]).equals(bytes),'replay does not match visit archive');
    return sha(bytes);
  });
  poses(x,y);
  const pixels={},archives={};
  for(const key of ['restart','fresh']){
    const left=l[key],right=r[key],u=left.r,v=right.r;
    traffic(u,v,...pair);history(u,v,key==='restart');
    if(key==='restart'){
      for(const [i,k] of samples.entries())sameStep(u.frames[i],v.frames[i],r.fresh.r.frames[i],k);
    }
    const ids=[...key==='restart'?leadPhotos.map(k=>'prior'+k):[],...photos.map(k=>'step'+k)];
    eq(Object.keys(left.images),ids);eq(Object.keys(right.images),ids);
    archives[key]=[left.record.archive,right.record.archive];
    pixels[key]=ids.map(id=>({id,...count(left.images[id],right.images[id])}));
    const changes=pixels[key].filter(t=>t.n!==0).map(t=>t.id);
    eq(changes,key==='restart'?photos.filter(k=>k>=wake&&k<stop).map(k=>'step'+k):[]);
  }
  const unlit=photos.filter(dark).map(k=>{
    const id='step'+k,photo=pixels.restart.find(t=>t.id===id);
    const p=sample(x,k),q=sample(y,k);
    eq([photo.n,photo.peak,photo.extent],[p.rgb.changed,p.rgb.peak,p.rgb.extent]);
    eq(q.rgb.changed,0);
    for(const v of [l.fresh,r.fresh])assert(r.restart.images[id].equals(v.images[id]));
    return {k,before:photo.n,after:q.rgb.changed,outside:p.rgb.outside.changed,
      centrePx:[p.motion?.lampPx??null,q.motion?.lampPx??null],lightDeg:[p.motion?.axisDeg??null,q.motion?.axisDeg??null]};
  });
  const result={games:[a.summary,b.summary],replays,archives,checks:[x.checks,y.checks],counts:[x.counts,y.counts],
    factors:await factors(a,l),
    grid:y.grid,commands:y.commands,reports:y.reports,keys:r.restart.r.history.keys,
    first:digest(r.restart.r.prior),fresh:digest(r.fresh.r.frames),unlit,pixels};
  a.site.clean();b.site.clean();
  return {l,r,result};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [mode,...paths]=process.argv.slice(2);
  eq(paths.length,7);assert(['store','read'].includes(mode));
  for(const p of paths)eq(dirname(resolve(p)),resolve('out/work'));
  const file=paths.pop(),{result}=await compare(...paths),bytes=serialize(result);
  if(mode==='store')write(file,bytes,{flag:'wx',flush:true});
  assert(read(file).equals(bytes));
  console.log('Recorded visits',JSON.stringify(result.archives));
  console.log('Replays',...result.replays);
  console.log('First and fresh controls',result.first,result.fresh);
  console.log('Original angle controls',JSON.stringify(result.factors));
  console.log('Unlit',JSON.stringify(result.unlit));
  for(const [k,v] of Object.entries(result.pixels))console.log('Screen changes',k,v.length,JSON.stringify(v.filter(t=>t.n)));
  console.log('LAMP RELEASE',sha(bytes),bytes.length);
}
