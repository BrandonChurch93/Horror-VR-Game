// R725. Attribute the live/removed differences in each eye to separate
// hand, head and other triangles. Compute poses independently of the head
// runs. There is no old capture at the five additional instants.
// AMBER=out/work/amber561 CLASP=out/work/clasp569 BRONZE=out/work/bronze571 \
//   node tools/lib/taper-eyes.mjs [out/work/taper572]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import sharp from 'sharp';
import {sha,hash,hz,rules} from './listener-walk.mjs';
import {advance,freeze,skin,target} from './crypt-depth.mjs';
import {clearance} from './crypt-approach.mjs';
import {interrupted} from './crypt-source.mjs';
import {load,split} from './crypt-trial.mjs';
import {fixed,distances,checkHead} from './parallax-depth.mjs';
import {sampleCover} from './daybreak-eyes.mjs';
import {gl} from './xr-edge-pair.mjs';
import {score} from './van-xr-pixels.mjs';
import {order,ends} from './clasp-live.mjs';
import {local} from './bronze-check.mjs';
import {current,pair,schedule,added} from './taper-run.mjs';
import {angles} from './taper-motion.mjs';
import {catchFit,source} from './taper-source.mjs';
import {times,compare} from './taper-check.mjs';

const eq=assert.deepStrictEqual,n=640,c=rules.stage.catch,round=x=>+x.toFixed(9);
export function fittedPose(f,r,fit){
  const {actors,at,pose,eye,spot}=f,rig=actors.rigs[0],root=rig.root;
  const age=r.catch.steps,time=age/hz,{k,t,beam}=advance(time);
  const [yaw,face]=angles(f,r),aim=target(r),from=[at.x,at.z];
  eq([r.caught.from,r.caught.k,r.caught.beam],[from.map(x=>+x.toFixed(2)),+k.toFixed(3),beam]);
  const box=interrupted(r.phase,r.game,spot,r.caught);assert(box===spot.piece);
  actors.place([at]);
  actors.lunge(0,from,eye,yaw+Math.PI,k,t,beam,c.weaveHeadset??c.weave,Math.min(1,2*time/c.turn),pose);
  root.updateMatrix();
  new Matrix4().makeRotationY(face).setPosition(...eye).invert().multiply(root.matrix)
    .premultiply(aim).decompose(root.position,root.quaternion,new Vector3());
  const scale=fit.apply(rig,box,aim,time,c,yaw,face),mesh=skin(rig);
  const err=new Vector3().setFromMatrixPosition(mesh.head).distanceTo(new Vector3(...r.catch.head));
  assert(err<1e-6,'centre +'+age+' error '+err);
  eq(root.position.toArray().map(x=>+x.toFixed(2)),r.figures[0].at);
  fit.clear();
  return {scale,mesh,err};
}

// The depth test is an estimate at pixel centres. A shadow away from
// the mesh or an exposed part of the case is never counted as a hand.
// Keep the whole-eye contrast grid and separately count complete 4x4
// cells from ONE joint to avoid relying on an edge or an isolated pixel.
function attribute(e,cam,room,mesh,{live,pursuer},runs,metric){
  eq(checkHead(cam,mesh.head,runs),metric.projected);
  const actor=distances(cam,mesh.faces),names=['head','hands 0','hands 1','body','blocked','outside'];
  const group=names.map(()=>({pixels:0,changed:0,strong:0,white:0,full:0,contrast:0}));
  let cells=0;
  for(let y=0;y<n;y+=4)for(let x=0;x<n;x+=4){
    let joint=-1,luma=0;
    for(let dy=0;dy<4;dy++)for(let dx=0;dx<4;dx++){
      const j=(y+dy)*n+x+dx,i=3*((y+dy)*2*n+e*n+x+dx);
      const part=actor.names[actor.owner[j]],block=room.depth[j]>actor.depth[j];
      const id=!part?5:block?4:part==='head'?0:part==='hands 0'?1:part==='hands 1'?2:3;
      if(joint===-1)joint=id;else if(joint!==id)joint=-2;
      const g=group[id],r=live[i]-pursuer[i],a=live[i+1]-pursuer[i+1],b=live[i+2]-pursuer[i+2];
      g.pixels++;g.changed+=+(!!(r||a||b));g.strong+=+(Math.abs(r+a+b)>9);
      g.white+=+(live[i]+live[i+1]+live[i+2]===765);
      luma+=.2126*r+.7152*a+.0722*b;
    }
    const changed=+(Math.abs(luma)>12*16);
    cells+=changed;
    if(joint>=0){group[joint].full++;group[joint].contrast+=changed;}
  }
  for(const [key,total] of [['pixels',n*n],['strong',metric.strong],['changed',metric.changed]])
    eq(group.reduce((s,g)=>s+g[key],0),total);
  eq(cells,metric.grid.changed);
  return Object.fromEntries(names.map((name,i)=>[name,group[i]]));
}

export async function measure({stock,prev,trial}){
  eq(sha(source()),current.trial);
  const common=order.map(m=>compare(m,prev.result[m],trial.result[m]));
  const room=await fixed({recording:false}),{g}=await load(),open=split(g,'left',true);
  eq(open.fingerprint,'e44cb9d61754e1a9a7b8f466e502e8177822e21d3d18e235ef4d6cf3d8cee9e7');
  const solids=room.faces.filter(q=>q.name!=='sarcophagus').concat(open.faces);
  eq(solids.length-room.faces.length,58);
  const f=await freeze(),fit=catchFit(),p=schedule('sneak'),cache=new Map(),rows=[];
  let ticks=0,prior=1;
  const atAge=(v,age)=>v.result.sneak.observations.find(q=>local('sneak',q.r)&&q.r.catch.steps===age);
  for(const age of times){
    const a=atAge(stock,age),o=atAge(trial,age),{s,r,b}=o;
    eq(!!a,!added.includes(age));
    if(a)eq(s.draw.eyes,a.s.draw.eyes);
    const view=await sampleCover(p,s,r,b,'entering',false);
    const {k,beam}=advance(age/hz);
    eq([view.k,view.age,view.phase,view.night,view.seed,view.room,view.actor,view.exposure,view.same,
      view.redraw,view.black,view.cut,r.caught.beam,r.torch.on,s.frames.map(f=>f.mode)],
      [ends.sneak.last,age,'caught',1,7,'antiq','statue',9,true,null,false,view.dark,beam,beam,['live','held','pursuer','again']]);
    for(const d of s.frames)eq([sha(b[d.mode]),[0,1].map(e=>gl(b[d.mode],n,e))],[d.rgb,d.gl]);
    while(ticks<age)f.actors.step([{...f.at,lit:advance(++ticks/hz).beam,vx:0,vz:0}],null);
    const {scale,mesh,err}=fittedPose(f,r,fit),gaps=clearance(mesh,s.draw.eyes);
    assert(gaps[0]>=c.clear&&scale<=prior+1e-10&&scale>=.965604585-1e-9);
    if(age>=12)assert(gaps.slice(3).every((d,i)=>d>s.draw.eyes[i].proj[14]/(s.draw.eyes[i].proj[10]-1)));
    prior=scale;
    const counts=score(b.live,b.pursuer,b.again,n,s.head);
    const eyes=s.draw.eyes.map((cam,e)=>{
      const metric=counts[e],id=hash(cam);
      for(const [key,v] of Object.entries(view.eyes[e].body))eq(metric[key],v);
      if(!cache.has(id))cache.set(id,distances(cam,solids));
      const parts=attribute(e,cam,cache.get(id),mesh,b,s.head[e],metric);
      return {metric,parts};
    });
    rows.push({age,frame:r.count,stockFrame:a?.r.count??null,veil:view.dark,beam,k:round(k),
      scale:round(scale),gaps:gaps.map(round),err:round(err),lens:view.lens,
      stock:a?sha(a.b.live):null,live:view.live,without:sha(b.pursuer),eyes});
  }
  const first=fn=>rows.find(q=>q.eyes.every(fn))?.age??null;
  const visible={head:first(e=>e.parts.head.strong>0),
    oneHand:first(e=>e.parts['hands 0'].strong+e.parts['hands 1'].strong>0),
    bothHands:first(e=>e.parts['hands 0'].strong>0&&e.parts['hands 1'].strong>0),
    grid:first(e=>e.metric.grid.clears),wholeHeadCells:first(e=>e.parts.head.contrast>0)};
  eq([visible.head,visible.oneHand,visible.bothHands],[22,42,42]);
  const late=rows.filter(q=>q.age>=50);
  eq(late.map(q=>q.age),[50,72,84]);
  for(const q of late){
    eq([q.live,q.without,q.gaps,q.lens,q.scale,q.k,q.beam],
      [late[0].live,late[0].without,late[0].gaps,late[0].lens,late[0].scale,1,true]);
  }
  return {trial:hash(trial.store),previous:hash(prev.store),code:current.trial,room:room.stamp,lining:open.fingerprint,
    matched:common.reduce((s,t)=>s+t.matched,0),reads:common.reduce((s,t)=>s+t.reads,0),
    outside:common.reduce((s,t)=>s+t.outside,0),lenses:cache.size,visible,rows};
}
export function report(out){
  const {rows,...rest}=out;
  for(const q of rows)console.log('Pair',JSON.stringify(q));
  console.log('Stereo',JSON.stringify(rest));
  console.log('Measured Taper',hash(out),rows.length);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  report(await measure(await pair(process.argv[2])));
}
