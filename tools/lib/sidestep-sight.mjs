// R683. What the guard is actually shown in the last six running
// steps, at the first flash, and as the player comes to a stop.
// These are recorded eyes, not a projection onto a blank background.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4,Triangle} from 'three';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {score} from './van-xr-pixels.mjs';
import {skin} from './dusk-exposure.mjs';
import {impact,replay,size as n} from './dusk-replay.mjs';
import {shoulder} from './dusk-posture.mjs';
import {pair} from './sidestep-check.mjs';
import {added} from './sidestep-tape.mjs';

const eq=assert.deepStrictEqual;
const ticks=[...added.map(step=>step-impact),-1,0,1];
const parts=['head','hands 0','hands 1'];
const round=x=>+x.toFixed(6)||0,r2=x=>+x.toFixed(2)||0;
const perEye=n*n;
// One eye within the original side-by-side readback. RGB comparisons
// below never run a colour transform or use a presentation JPEG.
const index=(x,y,i)=>3*((2*y+i)*n+x);
const changed=(a,b,p)=>a[p]!==b[p]||a[p+1]!==b[p+1]||a[p+2]!==b[p+2];
const y8=(b,p)=>.2126*b[p]+.7152*b[p+1]+.0722*b[p+2];
function median(a){
  return a.length?r2(a.sort((x,y)=>x-y)[Math.floor((a.length-1)/2)]):null;
}
export function point(r,name){
  const part=r.shapes.find(t=>t.name===name);
  const p=new Vector3().fromArray(part.at);
  // The same landmarks used by dusk-posture: the centre of
  // the head and the middle of each hand's distal end.
  if(name!=='head')p.y-=part.box[1]/2;
  return p.applyMatrix4(part.on.matrixWorld);
}
function project(v,e){
  const q=v.clone().applyMatrix4(new Matrix4().fromArray(e.view).invert());
  const z=-q.z;
  if(z<=0)return null;
  q.applyMatrix4(new Matrix4().fromArray(e.proj));
  return [(1+q.x)*n/2,(1-q.y)*n/2,z].map(round);
}
const length=(p,q)=>round(p.distanceTo(q));
const travel=(p,q)=>p&&q?r2(Math.hypot(p[0]-q[0],p[1]-q[1])):null;
// World-space distance to the actual hand surface, independent of
// foreshortening. Work from the skinned triangles, including the
// scale and wrist rotation used at contact, not a ball round the tip.
export function clearance(e,geometry){
  const camera=new Matrix4().fromArray(e.view);
  const origin=new Vector3().setFromMatrixPosition(camera),local=camera.clone().invert();
  const near=e.proj[14]/(e.proj[10]-1);
  return geometry.map(({pts,tri,values})=>{
    eq(tri.length,12);
    const closest=new Vector3();
    const metres=Math.min(...tri.map(([a,b,c])=>{
      const t=new Triangle(pts[a],pts[b],pts[c]);
      assert(t.getArea()>0);t.closestPointToPoint(origin,closest);
      return origin.distanceTo(closest);
    }));
    const depth=Math.min(...values.map(p=>-p.clone().applyMatrix4(local).z));
    assert(Number.isFinite(metres)&&Number.isFinite(depth));
    // This is an axial margin. It can be negative for a hand outside
    // the field of view. It is not a count of lost samples.
    return {metres:round(metres),axial:round(depth-near)};
  });
}
const rbox=a=>a[2]<0?null:a;
const extend=(a,x,y)=>{
  a[0]=Math.min(a[0],x);a[1]=Math.min(a[1],y);
  a[2]=Math.max(a[2],x);a[3]=Math.max(a[3],y);
};
function sample(c,i,name,last){
  const id=c.names.indexOf(name);assert(id>=0);
  const {live,removed,front,cover}=c;
  const fg=[],bg=[],diff=[],box=[n,n,-1,-1],lit=[n,n,-1,-1];
  let area=0,hits=0,strong=0,middle=0,closest=Infinity,xsum=0,ysum=0,same=0,both=0,axis=0;
  for(let j=0;j<perEye;j++){
    if(cover[j]&(1<<id))hits++;
    if(front[j]!==id)continue;
    const x=j%n,y=(j-x)/n,p=index(x,y,i);
    extend(box,x,y);area++;
    // Track a part crossing the central two columns, separately
    // from actually covering the optical centre (four samples).
    if(Math.abs(x+.5-n/2)<1){
      axis++;if(Math.abs(y+.5-n/2)<1)middle++;
    }
    if(last&&last.front[j]===id)same++;
    if(!changed(live,removed,p))continue;
    if(last&&last.front[j]===id&&changed(last.live,last.removed,p))both++;
    const u=y8(live,p),v=y8(removed,p);
    fg.push(u);bg.push(v);diff.push(Math.abs(u-v));extend(lit,x,y);
    xsum+=x+.5;ysum+=y+.5;
    closest=Math.min(closest,(x+.5-n/2)**2+(y+.5-n/2)**2);
    if(Math.abs(live[p]+live[p+1]+live[p+2]-removed[p]-removed[p+1]-removed[p+2])>9)strong++;
  }
  const count=fg.length,centre=count?[r2(xsum/count),r2(ysum/count)]:null;
  assert(both<=count&&both<=same);
  return {hits,area,changed:count,strong,box:rbox(box),rgbBox:rbox(lit),axis,middle,
    nearest:count?r2(Math.sqrt(closest)):null,centre,overlap:last?same:null,overlapRGB:last?both:null,
    luma:median(fg),without:median(bg),delta:median(diff)};
}
// Did B actually replace a dark coat sample with a brighter chin?
// The empty room alone cannot answer that. Compare the two fully
// drawn frames as well as the intact head/coat seam in B.
function replacement(a,b,i){
  assert(a.removed.equals(b.removed));eq(a.names,b.names);eq(a.id,b.id);
  const coat=b.names.indexOf('body'),id=b.id;
  const was={},seam=[],gains=[],previous=[],now=[];
  let touches=0,bright=0,altered=0,all=0,newHead=0,lostHead=0;
  for(let j=0;j<perEye;j++){
    const x=j%n,y=(j-x)/n,p=index(x,y,i);
    const differs=changed(a.live,b.live,p);
    if(differs)all++;
    if(b.front[j]!==id){lostHead+=+(a.front[j]===id);continue;}
    if(y<n-1&&b.front[j+n]===coat){
      const q=index(x,y+1,i);
      touches++;
      if(changed(b.live,b.removed,p)&&changed(b.live,b.removed,q))seam.push(y8(b.live,p)-y8(b.live,q));
    }
    if(a.front[j]===id)continue;
    const key=a.names[a.front[j]]??'none';
    was[key]=(was[key]??0)+1;
    newHead++;altered+=+differs;
    if(a.front[j]!==coat||!differs)continue;
    const u=y8(a.live,p),v=y8(b.live,p);
    previous.push(u);now.push(v);gains.push(v-u);bright+=+(v>u);
  }
  return {all,was,newHead,lostHead,altered,coat:gains.length,bright,oldY:median(previous),newY:median(now),
    signed:median(gains),touches,both:seam.length,seam:median(seam)};
}
// Screen overlap of two different times. This is not a physical
// movement of the camera, nor an estimate of the guard's comfort.
function handoff(before,now,i){
  const pairs={};
  for(let j=0;j<perEye;j++){
    const from=before.names[before.front[j]]??'empty',to=now.names[now.front[j]]??'empty';
    if(from===to||!(parts.includes(from)||parts.includes(to)))continue;
    const key=from+' -> '+to;
    pairs[key]=(pairs[key]??0)+1;
  }
  return {i,pairs};
}
export function look(m,capture,k,last,interval=1){
  const {s,r,b}=capture,{a,saved}=m,q=saved.get(k);
  eq([r.night,s.step,s.age,r.phase,r.player.room,r.player.hidden,r.game.phase,r.game.tablet,r.game.torch,r.veil.dark],
     [1,q.step,k>0?k:undefined,k<0?'night':'caught','antiq',null,'free',false,false,0]);
  eq([r.game.pace,r.torch.on,r.figures[0].name,r.figures[0].at,r.figures[0].shown],
     ['run',q.beam,'statue',q.actor,true]);
  if(k<0)eq([q.lit,q.folded,q.mode,r.catch],[false,false,'chase',null]);
  else eq([r.catch.steps,r.caught.who,r.caught.black],[k,'statue',false]);
  const observed=k<0?[r.head.x,r.head.z]:[r.head.x,r.head.y,r.head.z];
  eq(observed.map(round),q.centre.map(round));
  if(last){
    const elapsed=k-last.row.k;
    assert(elapsed>0);eq(elapsed,interval);
    eq([last.clock+elapsed,last.frame+4],[r.clock,r.count]);
  }
  a.at(q.pose);
  const tips=parts.map(name=>point(a.r,name));
  const palms=a.geometry('world',parts.slice(1).map(name=>a.piece(name)));
  eq(q.head.map(round),tips[0].toArray().map(round));
  const whole=score(b.live,b.pursuer,b.again,n,s.head);
  const masks=[];
  const eyes=s.draw.eyes.map((e,i)=>{
    eq(e.vp,[n*i,0,n,n]);
    const d=skin(a,e,s.head[i]),{id,front,cover,names,edge,blocked}=d;
    const tipPx=tips.map(t=>project(t,e));
    const c={id,front,cover,names,tipPx,live:b.live,removed:b.pursuer};
    masks.push(c);
    const prior=last?.masks[i];
    if(prior)eq(prior.names,names);
    const [head,h0,h1]=parts.map(name=>sample(c,i,name,prior));
    eq([head.hits,head.area],[d.check.surface.projected,d.check.surface.front]);
    // A moving world point can project outside the submitted eye.
    // Keep the motion of the *visible* changed samples separate. It is
    // a centroid, not an optical flow or a continuous path between ticks.
    const tipTravel=tipPx.map((p,j)=>travel(p,prior?.tipPx[j]));
    const before=last?.row.eyes[i],was=before?[before.head,...before.hands]:[];
    const centreTravel=[head,h0,h1].map((m,j)=>travel(m.centre,was[j]?.centre));
    // All of the disputed rays in the final stride, with a second,
    // independent Three.js raycaster. Keep the smooth bounds as
    // extra test rays; never call them visible samples.
    const rays=k===-1?d.inspect():null;
    if(rays)eq([rays.head,rays.exposed],[head.hits,head.area]);
    const shift=k===0?handoff(last.masks[i],c,i):null;
    return {i,head,hands:[h0,h1],rays,blocked,edge,shift,nearLoss:d.check.summary.lost,
      mask:sha(front),figure:whole[i].changed,tipPx,tipTravel,centreTravel,clearance:clearance(e,palms)};
  });
  const row={k,step:s.step,frame:r.count,beam:r.torch.on,live:sha(b.live),removed:sha(b.pursuer),
    hip:round(a.r.body.rotation.x),motion:last?tips.map((t,j)=>length(t,last.tips[j])):null,eyes};
  return {clock:r.clock,frame:r.count,tips,masks,row};
}
export async function measure(tell){
  const {a,b,proof}=pair(true);
  const base=await replay(),test=await replay(await shoulder());
  eq(base.trace,test.trace);
  for(const [k,q] of base.saved)if(k>=0||k<-4)eq(q,test.saved.get(k));
  const visits=[a,b],runs=[base,test],prev=[],rows=[];
  const take=(v,k)=>v.shots.findIndex(s=>s.step===impact+Math.min(k,0)&&s.age===(k>0?k:undefined));
  eq([hz,ticks],[60,[-6,-5,-4,-3,-2,-1,0,1]]);
  for(const k of ticks){
    const views=[];
    for(const [j,lib] of visits.entries()){
      const at=take(lib.v,k);assert(at>=0);
      const capture=await lib.get(at);
      views.push(look(runs[j],capture,k,prev[j]));
    }
    const [x,y]=views;
    eq(x.row.removed,y.row.removed);
    const change=x.masks.map((d,i)=>replacement(d,y.masks[i],i));
    if(k<-4||k>=0){
      eq(x.row.live,y.row.live);
      for(const [i,m] of x.masks.entries())eq(m.front,y.masks[i].front);
      assert(change.every(s=>!s.all&&!s.newHead&&!s.lostHead));
    }
    const row={k,installed:x.row,trial:y.row,change};
    rows.push(row);tell?.(row);prev.splice(0,2,...views);
  }
  return {visits:visits.map(t=>t.visit),proof:hash(proof),trace:base.trace,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);sharp.concurrency(1);sharp.cache(false);
  const out=await measure(row=>console.log('Tick',JSON.stringify(row)));
  console.log('Sight',hash(out));
}
