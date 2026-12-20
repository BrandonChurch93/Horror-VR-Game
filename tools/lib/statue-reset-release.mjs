// R474. Compare two pairs of real starts. The fresh page and the ordinary
// first catch are negative controls for the *change* to the production game.
// The earlier restart must still reproduce the failure.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {isDeepStrictEqual as same} from 'node:util';
import {Matrix4} from 'three';
import {inspectBuild,clearance,statueReset} from './comfort-release.mjs';
import {digest,sha} from './locker-night.mjs';
import {hz,keySteps,per} from './catch-routes.mjs';
import {progress} from './catch-poses.mjs';
import {actorOf,hands,round} from './creature-geometry.mjs';
import {cameraView} from './creature-camera.mjs';
import {comparison} from './statue-restart-check.mjs';
import {marks,hit,base,photos,samples,leadPhotos} from './statue-restart-route.mjs';

const eq=assert.deepEqual,src='src/creatures/standins.js';
const serialize=x=>Buffer.from(JSON.stringify(x,null,2)+'\n');
export function releases(old,trial,from=clearance,to=statueReset){
  const a=inspectBuild(old),b=inspectBuild(trial);
  eq([a.summary.game,b.summary.game],[from.game,to.game]);
  const {git}=b.site;
  eq(git('diff','--name-only','HEAD^','HEAD'),src);
  eq(git('diff','--name-only',a.summary.game,'HEAD','--','src','data','public','config',
    'pipeline','package.json','package-lock.json','vite.config.js','index.html'),src);
  const common=p=>p.list.filter(([k])=>k!=='index.html'&&k!==p.site.asset);
  const page=p=>p.files.get('index.html').b.toString().replace(p.site.asset,'SCRIPT');
  eq(common(a),common(b));eq(common(a).length,128);eq(page(a),page(b));
  return {a,b};
}

// Each visit reader first validates individual requests against its own
// package. The script URL and the HTML that names it necessarily change.
// Network scheduling isn't gameplay: compare sorted sets with multiplicity.
export function traffic(x,y,from=clearance,to=statueReset){
  const keys=(r,b)=>{
    const {game,served,manifest,files,version,card}=r.identity;
    eq([game,served,manifest,files],[b.game,b.js,b.manifest,b.files]);
    return [card,version,r.requests.map(q=>{
      if(q.key===b.asset||q.key==='index.html'){
        const script=q.key===b.asset;
        eq(q.hash,script?b.js:b.html);
        return JSON.stringify([script?'js':q.url,q.type,q.method,q.status,q.rejected,q.dest]);
      }
      return JSON.stringify(q);
    }).sort()];
  };
  eq(keys(x,from),keys(y,to));
}
export function count(a,b){
  eq(a.length,1280*720*3);eq(a.length,b.length);
  let n=0,peak=0,x0=1280,x1=-1,y0=720,y1=-1;
  for(let i=0;i<a.length;i+=3){
    if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2])continue;
    const x=i/3%1280,y=Math.floor(i/3840);
    n++;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
    for(let j=i;j<i+3;j++)peak=Math.max(peak,Math.abs(a[j]-b[j]));
  }
  eq(n===0,a.equals(b));
  return {n,peak,extent:n?[x0,y0,x1,y1]:null};
}
// Check both tips relative to the shoulder and their distances from the
// real camera. Rebuild all sleeve and hand corners on every visible step.
export async function reach(pkg,frames,first){
  const a=actorOf((await pkg.site.load(src)).buildCreatures,0);
  const arm=a.parts.filter(p=>/^(hands|arms) [01]$/.test(p.name));
  const indices=arm.flatMap(p=>p.vertices);eq(indices.length,96);
  const out=[];
  for(const f of frames){
    if(f.phase!=='caught'||f.screen.black)continue;
    const k=f.offset,p=f.pose;
    eq([p.calls,p.shown,p.eye],[1,true,p.camera.slice(12,15)]);
    a.at(p.transforms);
    const {pts}=a.geometry()[0],inv=new Matrix4().fromArray(p.camera).invert();
    const near=round(Math.min(...indices.map(i=>-pts[i].clone().applyMatrix4(inv).z))-p.near);
    assert(near>0);
    const tips=hands(a,p.eye).tips,full=progress(0,(k+f.clock.alpha)/hz).u>=1-1e-10;
    let visible=null;
    if(full){
      const {data}=cameraView(a,f);
      visible=tips.map((_,i)=>data.stats.find(s=>s.name==='hands '+i).visible);
      assert(visible.every(n=>n>0),'hand hidden at '+k);
    }
    out.push({k,near,tips,visible});
  }
  eq(out.map(p=>p.k),first?Array.from({length:keySteps.cut},(_,j)=>j):[0,hit,keySteps.cut-1]);
  const contact=out.find(t=>t.k===hit),held=out.filter(t=>t.visible);
  const advance=contact.tips.map((v,i)=>{
    const start=out[0].tips[i];
    assert(v.forward>start.forward&&v.endDistance<start.endDistance);
    return [round(v.forward-start.forward),round(start.endDistance-v.endDistance)];
  });
  if(first)eq([held.length,contact.visible],[35,[57241,89148]]);
  return {steps:out.length,held:held.length,closest:Math.min(...out.map(t=>t.near)),
    advance,atContact:contact.visible,history:digest(out)};
}
function control(f){
  // No image size, head measurement, or local pose is taken for granted:
  // the poses are compared to the fresh page, and the file sizes are not
  // a measure of the screen changes. Compare the decoded pixels instead.
  const {neck,pixel,synced,pose:p,...fixed}=f;
  const {head,xyz,distance,centre,minDepth,bounds,transforms,...view}=p;
  return {fixed,view,photographed:!!synced};
}
// game.toTitle() calls reset before the next startNight(). At that point
// pose is null, but the recorder still reads the neck quaternion. Require
// that precise transition, not an exception for unequal title frames.
function afterReset(left,right,first){
  const at=k=>left.find(f=>f.offset===k),zero=[0,0,0,1];
  const last=at(keySteps.cut);
  eq([last.screen.black,last.phase],[1,'caught']);
  assert(!same(last.neck,zero));
  const offsets=Array.from({length:first?3:2},(_,k)=>keySteps.return+k);
  for(const frames of [left,right])eq(frames.filter(f=>f.phase==='title').map(f=>f.offset),offsets);
  return left.map((f,i)=>{
    if(f.phase!=='title')return f;
    const g=right[i];
    eq([f.neck,f.pose,g.neck,g.pose],[last.neck,null,zero,null]);
    const expected={...f,neck:zero};
    eq(g,expected,'only the recorded neck resets on the title');
    return expected;
  });
}
function compareSteps(left,right,cold){
  const changed=[];
  eq(left.frames.length,samples.length);eq(right.frames.length,samples.length);
  const expected=afterReset(left.frames,right.frames,false);
  for(const [i,k] of samples.entries()){
    const l=expected[i],r=right.frames[i],fresh=cold.frames[i];
    eq([l.k,r.k,fresh.k],[base+k,base+k,base+k]);
    // Including observations not saved as photographs, both titles, and
    // the long lit hold. Do not ignore a change just because it's small.
    eq([r.pose,r.neck,r.pixel,r.corners],[fresh.pose,fresh.neck,fresh.pixel,fresh.corners],k+' cold pose');
    if(k>=marks.wake){eq(l,r,k+' after waking');continue;}
    eq(control(l),control(r),k+' same world and lens');
    const joints=left.parts.ids.flatMap((node,j)=>same(l.pose.transforms[j],r.pose.transforms[j])?[]:[node[1]]);
    eq(joints,['neck','legs 0','legs 1']);
    changed.push(k);
  }
  eq(changed.length,8);
  return changed;
}
export async function compare(old,trial,before,after){
  const {a,b}=releases(old,trial);
  const l=await comparison(a,before),r=await comparison(b,after);
  const x=l.result,y=r.result;
  const pass={arms:true,asleep:true,moving:true,moonlight:true,unlitMotion:true};
  eq(x.checks,{...pass,asleep:false,moonlight:false});eq(y.checks,pass);
  eq(x.carry.map(j=>j.name),['neck','legs 0','legs 1']);eq(y.carry,[]);
  eq([x.commands,x.ticks,x.reports],[y.commands,y.ticks,y.reports]);
  const imageRows={},archives={},reaches=[];
  let steps;
  for(const key of ['restart','fresh']){
    const oldVisit=l[key],now=r[key],u=oldVisit.r,v=now.r;
    traffic(u,v);
    const rest=({identity,requests,photos,frames,prior,end,...state})=>state;
    eq(rest(u),rest(v));eq(digest(u.end),digest(v.end));
    if(key==='restart'){
      const first=afterReset(u.prior.frames,v.prior.frames,true);
      eq({...u.prior,frames:first},v.prior);
      steps=compareSteps(u,v,r.fresh.r);
      for(const [vis,pkg] of [[u,a],[v,b]]){
        reaches.push([await reach(pkg,vis.prior.frames,true),await reach(pkg,vis.frames,false)]);
      }
      eq(reaches[0],reaches[1]);
    }else{
      eq([u.prior,v.prior],[null,null]);
      eq(afterReset(u.frames,v.frames,false),v.frames);
    }
    const ids=[...key==='restart'?leadPhotos.map(k=>'prior'+k):[],...photos.map(k=>'step'+k)];
    eq(Object.keys(oldVisit.images),ids);eq(Object.keys(now.images),ids);
    archives[key]=[oldVisit.record.archive,now.record.archive];
    imageRows[key]=ids.map(id=>({id,...count(oldVisit.images[id],now.images[id])}));
    const changed=imageRows[key].filter(t=>t.n).map(t=>t.id);
    eq(changed,key==='restart'?photos.filter(k=>k<marks.wake).map(k=>'step'+k):[]);
  }
  const unlit=imageRows.restart.find(t=>t.id==='step'+marks.dark);
  const prev=x.rows.find(t=>t.k===marks.dark),fixed=y.rows.find(t=>t.k===marks.dark);
  eq([unlit.n,unlit.peak,unlit.extent],[prev.rgb.changed,prev.rgb.peak,prev.rgb.extent]);
  eq([fixed.headMM,fixed.legMM,fixed.screenPx,fixed.rgb.changed],[0,0,0,0]);
  eq([prev.rgb.changed,prev.rgb.outside],[1420,454]);
  const lit=photos.filter(k=>k>=marks.wake&&k<marks.loss+keySteps.cut);
  for(const k of lit)eq(x.rows.find(v=>v.k===k),y.rows.find(v=>v.k===k));
  const result={games:[a.summary,b.summary],replays:[x,y].map(t=>sha(serialize(t))),
    checks:[x.checks,y.checks],archives,reports:y.reports,keys:r.restart.r.history.keys,
    first:digest(r.restart.r.prior),fresh:digest(r.fresh.r.frames),changedSteps:steps,
    inputs:[r.restart.r.prior.end,r.restart.r.end].map(q=>[q.trace.feet.length,q.trace.rows.length,digest(q)]),
    changedPixels:imageRows,reach:reaches[1]};
  a.site.clean();b.site.clean();
  return {l,r,result};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [mode,old,trial,before,after,file,...args]=process.argv.slice(2);
  eq(args,[]);assert(['store','read'].includes(mode));
  for(const p of [old,trial,before,after,file])eq(dirname(resolve(p)),resolve('out/work'));
  const {result}=await compare(old,trial,before,after);
  const bytes=serialize(result);
  if(mode==='store')write(file,bytes,{flag:'wx',flush:true});
  assert(bytes.equals(read(file)));
  console.log('Same first night, same fresh start',result.first,result.fresh);
  console.log('Visit records',JSON.stringify(result.archives));
  console.log('Before / after',...result.replays,JSON.stringify(result.checks));
  console.log('Corrected steps',result.changedSteps.join(','));
  for(const [key,rows] of Object.entries(result.changedPixels))console.log('Pixels',key,JSON.stringify(rows));
  console.log('Reach',JSON.stringify(result.reach));
  console.log('RESET RELEASE',sha(bytes));
}
