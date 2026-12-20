// Four production visits. Matching a pose on a fresh page is not enough:
// require the original defect, each clean control and every saved screen.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {lampReset,listenerReset} from './comfort-release.mjs';
import {releases,traffic,count} from './statue-reset-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {comparison} from './listener-restart-check.mjs';
import {samples,base,wake,stop,cut,report,photos,leadPhotos,dark} from './listener-restart-route.mjs';

const eq=assert.deepEqual,zero=0,pair=[lampReset,listenerReset];
const serialize=v=>Buffer.from(JSON.stringify(v,null,2)+'\n');
const priorChecks={title:false,press:false,dormant:false,patrol:false,hunt:false,catch:true,
  beforeWake:true,unlitPatrol:false,unlitHunt:false};
const allPass=Object.fromEntries(Object.keys(priorChecks).map(k=>[k,true]));
const sample=(v,k)=>v.rows.find(r=>r.k===k);
const last=v=>v.frames.find(f=>f.offset===cut-1).roll;
const neutral=f=>f.phase==='title'?{...f,roll:0,neck:[...f.neck.slice(0,2),0,f.neck[3]]}:f;
function title(l,r){
  const roll=last(l);assert(roll!==0);eq(roll,last(r));
  const a=l.frames.filter(f=>f.phase==='title'),b=r.frames.filter(f=>f.phase==='title');
  eq(a.map(f=>f.offset),[report,report+1,report+2]);
  for(const f of a)eq(f.roll,roll);
  eq(a.map(neutral),b);
}
// A title callback precedes the reset but a picture follows it. Keep the
// callback as well. A changed lunge must not be mistaken for a fixed reset.
function history(u,v,restart){
  const {identity,requests,photos,prior,frames,start,history,...rest}=u;
  const {identity:i,requests:q,photos:p,prior:o,frames:f,start:t,history:h,...other}=v;
  eq(rest,other);
  const changes=restart?[4,5]:[];
  const seams=history.seams.map(([phase,n,roll],index)=>{
    if(!changes.includes(index))return [phase,n,roll];
    eq(roll,last(prior));return [phase,n,0];
  });
  eq({...history,seams},h);eq({...start,roll:0},t);
  eq(start.roll,restart?last(prior):zero);
  title(u,v);
  if(restart){
    title(prior,o);
    eq({...prior,frames:prior.frames.map(neutral)},o,'first walk, catch, blackout and report');
  }else{
    eq(prior,null);eq(o,null);
    eq(frames.map(neutral),f,'all fresh-page observations');
  }
}
function sameStep(a,b,c,k){
  eq([a.k,b.k,c.k],[base+k,base+k,base+k]);
  // The current and previous report lines have different night numbers
  // on a fresh page. Compare actual pixels separately from encoded length.
  const live=({screen:{last,...screen},synced,night,...rest})=>({...rest,screen,full:!!synced});
  eq(live(b),live(c),'new restart differs from its clean control at '+k);
  if(a.phase==='title')return;
  if(k>=stop){eq(a,b,'lunge changed at '+k);return;}
  const world=({pose,draws,neck,roll,synced,...frame})=>{
    const {head,xyz,distance,centre,minDepth,bounds,transforms,clipped,...lens}=pose;
    return {frame,lens,full:!!synced,axis:neck.slice(0,2),
      trunkAndLegs:[draws[0],...draws.slice(5)],other:transforms.filter((_,i)=>i!==3)};
  };
  eq(world(a),world(b),'other joints, player, lens or light at '+k);
}
const names=['head','jaw','ear 0','ear 1'];
function poses(x,y){
  eq(x.neck,y.neck);eq(x.neck,3);
  eq([x.commands,x.grid,x.parts,x.reports],[y.commands,y.grid,y.parts,y.reports]);
  eq(x.checks,priorChecks);eq(y.checks,allPass);
  const total={asleep:7,patrol:30,hunt:30,caught:87};
  for(const [name,n] of Object.entries(total)){
    const a=x.counts[name],b=y.counts[name];
    eq([a.samples,a.different],[n,name==='caught'?0:n]);
    eq(b,{...a,different:0});
  }
  eq(x.rows.map(t=>t.k),y.rows.map(t=>t.k));
  for(const [i,l] of x.rows.entries()){
    const r=y.rows[i];
    eq([l.state,l.lens,l.hinges,l.facts,l.pose[1]],[r.state,r.lens,r.hinges,r.facts,r.pose[0]]);
    eq(r.pose[0],r.pose[1]);eq(r.joints,[]);
    if(l.k>=stop){eq(l,r);continue;}
    eq(l.joints,[x.neck]);eq(r.roll,[0,0]);
    if(l.k<wake){eq(r.motion,undefined);continue;}
    eq(Object.keys(l.motion),Object.keys(r.motion));
    for(const name of Object.keys(r.motion)){
      const a=l.motion[name],b=r.motion[name];
      eq([b.mm,b.px,b.centres[0],b.centres[1]],[0,0,a.centres[1],a.centres[1]]);
      eq(b.inside,[a.inside[1],a.inside[1]]);
    }
    if(!l.rgb)continue;
    // The screen must show a movement of a projected surface, not just a
    // body submitted by Three or an off-screen centre.
    const [p,q]=r.rgb.projection;eq(p,q);eq(q,l.rgb.projection[1]);
    for(const name of names)eq(r.rgb.parts[name].differentMask,0);
    if(l.k===wake){
      eq(l.calls,[0,0]);eq(l.motion,{});eq(p.pixels.map(x=>x.n),[0,0,0,0]);
    }else{
      eq(l.calls,[1,1]);assert(l.motion.head.mm>0);
      assert(names.some(n=>l.rgb.parts[n].changedEdge>0),'no changed edge at '+l.k);
    }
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
    eq(changes,key==='restart'?photos.filter(k=>k>wake&&k<stop).map(k=>'step'+k):[]);
  }
  const unlit=photos.filter(dark).map(k=>{
    const id='step'+k,photo=pixels.restart.find(t=>t.id===id);
    const p=sample(x,k),q=sample(y,k);
    eq([photo.n,photo.peak,photo.extent],[p.rgb.changed,p.rgb.peak,p.rgb.extent]);
    eq(q.rgb.changed,0);
    for(const v of [l.fresh,r.fresh])assert(r.restart.images[id].equals(v.images[id]));
    return {k,before:photo.n,after:q.rgb.changed,outside:p.rgb.outside.changed,
      centres:names.map(n=>[n,p.motion?.[n]?.px??null,q.motion?.[n]?.px??null]),
      edge:names.map(n=>p.rgb.parts[n].changedEdge)};
  });
  const result={games:[a.summary,b.summary],replays,archives,checks:[x.checks,y.checks],counts:[x.counts,y.counts],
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
  console.log('Unlit',JSON.stringify(result.unlit));
  for(const [k,v] of Object.entries(result.pixels))console.log('Screen changes',k,v.length,JSON.stringify(v.filter(t=>t.n)));
  console.log('LISTENER RELEASE',sha(bytes),bytes.length);
}
