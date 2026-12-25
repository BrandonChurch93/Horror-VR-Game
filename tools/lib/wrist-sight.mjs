// R684. Submitted stereo colours at ten instants; skinned geometry at
// every intervening body tick. Never infer brightness from geometry.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {PerspectiveCamera,Raycaster,Vector2} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {proof} from './wrist-check.mjs';
import {playback,contrast,tags} from './wrist-motion.mjs';
import {sampled,end,size as n,impact,lensAt} from './dusk-replay.mjs';
import {coverage} from './dusk-exposure.mjs';
import {look,clearance} from './sidestep-sight.mjs';

const eq=assert.deepStrictEqual;
const instants=[-1,...sampled];
const limbNames=['arms 0','hands 0','arms 1','hands 1'];
const lens=(v,k)=>v.shots[k===-1?3:k===0?4:5].draw.eyes;
const close=(xs,ys)=>{
  eq(xs.length,ys.length);
  const d=Math.max(...xs.map((x,j)=>Math.abs(x-ys[j])));
  assert(d<1e-6,'emulator lens error '+d);
  return d;
};
const rgb=(b,x,y,i)=>b.readUIntBE(3*((2*y+i)*n+x),3);
// Check which skinned triangle is in front independently of the triangle
// rasterizer. Always check the four central pixels. When a part covers the
// head, also check a spread through the disputed area, in BOTH poses.
export function trace(actor,lens,d,points){
  const c=new PerspectiveCamera(),ray=new Raycaster(),uv=new Vector2();
  c.matrixWorld.fromArray(lens.view);
  c.projectionMatrix.fromArray(lens.proj);
  c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
  const m=lens.proj,near=m[14]/(m[10]-1),far=m[14]/(m[10]+1);
  const toEye=c.matrixWorld.clone().invert(),first={};
  for(const j of points){
    const x=j%n,y=(j-x)/n;
    ray.setFromCamera(uv.set(2*(x+.5)/n-1,1-2*(y+.5)/n),c);
    const hits=ray.intersectObjects(actor.meshes,false).filter(hit=>{
      const depth=-hit.point.applyMatrix4(toEye).z;
      return depth>=near&&depth<=far;
    }).map(hit=>actor.meshIds.get(hit.object)[hit.face.a]);
    eq(hits[0]??-1,d.front[j],'first surface at '+x+','+y);
    eq(hits.reduce((mask,id)=>mask|(1<<id),0),d.cover[j]);
    const name=d.names[hits[0]]??'gap';
    first[name]=(first[name]??0)+1;
  }
  return first;
}
// Use the two-by-two optical centre because the centre is between
// pixels. Retain the nearest sample as a separate, continuous measure.
function compareMask(a,b,i,actors,lens,clipped){
  eq(a.names,b.names);eq(a.id,b.id);
  const seen=!!a.live;
  if(seen)assert(a.removed.equals(b.removed));
  const ids=limbNames.map(name=>a.names.indexOf(name));assert(ids.every(x=>x>=0));
  const parts=new Set(ids);
  const fresh=()=>({head:0,arms:[0,0,0,0],core:0,axis:0,nearest2:null});
  const old=fresh(),test=fresh(),blocked={},centre=[],disputed=[];
  const draw=seen?{different:0,headChange:0,onLostHead:0,vanished:0,roomMismatch:0,core:0}:null;
  let lost=0,gained=0,projected=0,nowAcross=0,outOfWay=0,newClip=0;
  for(const mask of clipped)eq(mask.length,n*n);
  for(let j=0;j<n*n;j++){
    const l=a.front[j],r=b.front[j],h=a.id,la=parts.has(l),ra=parts.has(r);
    if(!clipped[0][j]&&clipped[1][j])newClip++;
    // An arm may not gain credit for hiding a head that moved or shrank.
    if((a.cover[j]^b.cover[j])&(1<<h))assert.fail('head projection changed');
    if(a.cover[j]&(1<<h))projected++;
    if(l===h)old.head++;
    if(r===h)test.head++;
    if(l===h&&r!==h){
      lost++;assert(ra);
      disputed.push(j);
      const id=b.names[r];blocked[id]=(blocked[id]??0)+1;
    }
    if(l!==h&&r===h){assert(la);gained++;disputed.push(j);}
    const x=j%n,y=(j-x)/n;
    const dx=x+.5-n/2,dy=y+.5-n/2,axis=Math.abs(dx)<1,core=axis&&Math.abs(dy)<1;
    if(core)centre.push(j);
    if(la){
      old.arms[ids.indexOf(l)]++;old.axis+=+axis;old.core+=+core;
      old.nearest2=Math.min(old.nearest2??Infinity,dx*dx+dy*dy);
    }
    if(ra){
      test.arms[ids.indexOf(r)]++;test.axis+=+axis;test.core+=+core;
      test.nearest2=Math.min(test.nearest2??Infinity,dx*dx+dy*dy);
    }
    if(!la&&ra&&core)nowAcross++;
    if(la&&!ra&&core)outOfWay++;
    if(!seen)continue;
    const u=rgb(a.live,x,y,i),v=rgb(b.live,x,y,i);
    if(u===v)continue;
    draw.different++;draw.core+=+core;
    if(l===h&&r===h){
      draw.headChange++;
      if(v===rgb(b.removed,x,y,i))draw.vanished++;
    }
    if(l===h&&r!==h)draw.onLostHead++;
    if(!ra&&!la)draw.roomMismatch++;
  }
  eq(old.head-lost+gained,test.head);
  eq(centre.length,4);
  const spread=disputed.filter((_,j)=>j%Math.ceil(disputed.length/64)===0);
  const rays=[a,b].map((d,j)=>({centre:trace(actors[j],lens,d,centre),
    disputed:trace(actors[j],lens,d,spread)}));
  return {i,old,test,lost,gained,blocked,projected,nowAcross,outOfWay,newClip,draw,rays};
}
const paired=[['A','B'],['S','C']];
const digest=t=>[sha(t.front),sha(t.cover)];
function examine(a,e){
  const d=coverage(a,e);
  const space=clearance(e,a.geometry('world',limbNames.map(name=>a.piece(name))));
  return {d,space};
}
// Screen the head, optical centre and motion, not the palms themselves.
// The companion wrist-palms check is also required. Do not net one eye
// against the other or a gained sample against a different lost sample.
// A moving limb can reduce contrast against the room without moving
// the head outline, so test that readback separately from the geometry.
export function screen([x,y],index,motion,rows,frames){
  const flags=[];
  const mark=(kind,k,eye,n)=>{if(n>0)flags.push({kind,k,eye,n});};
  const {base,test}=motion;
  eq([base.tag,test.tag],[x,y]);
  for(const i of [1,2,3,4]){
    const joint=['head','wrist0','tip0','wrist1','tip1'][i];
    if(test.flash[i]>=base.flash[i])flags.push({kind:'flash',k:0,joint});
    const [k,step]=test.peakAfter[i];
    if(step>=test.flash[i])flags.push({kind:'later',k,joint});
  }
  for(const r of rows){
    if(r.k<0)continue;
    for(const e of r.pairs[index]){
      mark('centre',r.k,e.i,e.nowAcross);
      mark('head',r.k,e.i,e.lost);
      mark('near',r.k,e.i,e.newClip);
      if(e.draw)mark('contrast',r.k,e.i,e.draw.vanished);
    }
  }
  for(const {k,versions:v} of frames){
    if(k<0)continue;
    for(const i of [0,1]){
      const a=v[x].eyes[i].head,b=v[y].eyes[i].head;
      mark('readback',k,i,a.changed-b.changed);
    }
  }
  return {x,y,flags,clear:flags.length===0};
}
// Exercise each guard alone. These cases are synthetic, never scored
// as observed failures. An equal number of gains must not mask a loss.
function challenge(){
  const x='A',y='B',base={tag:x,flash:[0,4,4,4,4]};
  const test={tag:y,flash:[0,2,2,2,2],peakAfter:base.flash.map(()=>[1,1])};
  const eyes=[0,1].map(i=>({i,nowAcross:0,lost:0,gained:1,newClip:0,draw:{vanished:0}}));
  const head=()=>({eyes:[0,1].map(()=>({head:{changed:4}}))});
  const versions={A:head(),B:head()};
  const run=()=>screen([x,y],0,{base,test},[{k:7,pairs:[eyes]}],[{k:7,versions}]);
  eq(run().clear,true);
  const failures=[];
  for(const e of eyes){
    const i=e.i;
    for(const [kind,o,key] of [['centre',e,'nowAcross'],['head',e,'lost'],['near',e,'newClip'],
      ['contrast',e.draw,'vanished'],['readback',versions.B.eyes[i].head,'changed']]){
      const old=o[key];o[key]+=kind==='readback'?-1:1;
      const v=run();eq(v.clear,false);eq(v.flags,[{kind,k:7,eye:i,n:1}]);
      failures.push(...v.flags);o[key]=old;
    }
  }
  for(const i of [1,2,3,4]){
    for(const peak of [[1,2],[36,3]]){
      test.peakAfter[i]=peak;
      const v=run();eq(v.flags.length,1);eq([v.flags[0].kind,v.flags[0].k],['later',peak[0]]);
      failures.push(...v.flags);
    }
    test.peakAfter[i]=[1,1];test.flash[i]=4;
    const v=run();eq(v.flags.length,1);eq(v.flags[0].kind,'flash');
    failures.push(...v.flags);test.flash[i]=2;
  }
  eq(run().clear,true);console.log('Screen controls',failures.length,hash(failures));
}
// Build one time row at a time. Identical poses may share a mask ONLY
// after a complete pose and lens match, never by silhouette or by age.
async function measure(){
  const {libs,report}=proof(),runs={};
  for(const tag of tags)runs[tag]=await playback(tag);
  const motion=paired.map(([x,y])=>contrast(runs[x],runs[y]));
  const {v}=libs.A;
  for(const [j,k] of instants.entries()){
    const s=v.shots[j+3];
    eq([s.step,s.age],[impact+Math.min(k,0),k>0?k:undefined]);
    eq(s.draw.eyes,lens(v,k));
  }
  const frames=[],rows=[],previous={};
  let raster=0,err=0;
  for(let k=-1;k<=end;k++){
    const j=instants.indexOf(k),taps={},cache=new Map(),models={},space={},near={};
    const lenses=lens(v,k);
    for(const tag of tags){
      const lib=libs[tag],run=runs[tag],{m}=run,t=m.saved.get(k);
      if(j>=0){
        const capture=await lib.get(j+3);
        eq(capture.s.draw.eyes,lenses);
        if(k>=0){
          const {r}=capture;
          eq([r.caught.since,r.caught.k,r.caught.from,r.caught.beam],[t.seconds,t.u,m.trace.turnFrom,t.beam]);
          close(r.catch.head,t.head);close([r.catch.aim.yaw,r.catch.aim.pitch],t.aim);
        }
        const prior=previous[tag];
        const frame=look(m,capture,k,prior,prior?k-prior.row.k:1);
        taps[tag]=frame;previous[tag]=frame;
      }
      const key=run.rows[k+2].pose;
      const centre=k<0?[t.centre[0],m.height,t.centre[1]]:t.centre;
      for(const [i,e] of lenses.entries()){
        const q=lensAt(centre,m.yaw,m.pitch,i);
        eq(q.vp,e.vp);err=Math.max(err,close(e.view,q.view),close(e.proj,q.proj));
      }
      m.a.at(t.pose);
      if(!cache.has(key)){
        raster++;
        cache.set(key,{pose:t.pose,views:lenses.map(e=>examine(m.a,e))});
      }
      const item=cache.get(key);eq(item.pose,t.pose);
      models[tag]=item.views.map(({d})=>d);
      space[tag]=item.views.map(({space})=>space);
      near[tag]=item.views.map(({d})=>d.check.summary.lost);
      if(j>=0)for(const [i,{d,space}] of item.views.entries()){
        const q=taps[tag].row.eyes[i];
        eq([digest(d),d.check.summary.lost,d.blocked,d.edge,space[1],space[3]],
           [digest(taps[tag].masks[i]),q.nearLoss,q.blocked,q.edge,...q.clearance]);
      }
    }
    const pairs=paired.map(([x,y])=>{
      const a=j<0?models[x]:taps[x].masks,b=j<0?models[y]:taps[y].masks;
      return a.map((d,i)=>compareMask(d,b[i],i,[runs[x].m.a,runs[y].m.a],lenses[i],
        [models[x][i].check.removed,models[y][i].check.removed]));
    });
    const r={k,recorded:j>=0,beam:runs.A.m.saved.get(k).beam,poses:cache.size,space,near,pairs};
    rows.push(r);
    if(j>=0){
      const frame={k,versions:Object.fromEntries(tags.map(t=>[t,taps[t].row]))};
      console.log('View',JSON.stringify(frame));frames.push(frame);
    }
    console.log('Pose',JSON.stringify(r));
  }
  eq(frames.map(f=>f.k),instants);
  const summary=paired.map(([x,y],p)=>{
    const active=rows.slice(1);
    const times=test=>active.filter(r=>r.pairs[p].some(test)).map(r=>r.k);
    const minimum=(t,part)=>active.map(r=>({k:r.k,m:Math.min(...r.space[t].flatMap(
      eye=>eye.filter((_,i)=>part(i)).map(d=>d.metres)))})).reduce((a,b)=>a.m<=b.m?a:b);
    const nearest=t=>({hand:minimum(t,i=>i%2===1),arm:minimum(t,i=>i%2===0)});
    const near=t=>active.filter(r=>r.near[t].some(Boolean)).map(r=>r.k);
    const {test,reduced,late}=motion[p];
    const arms=[1,2,3,4];
    const nextJump=arms.filter(i=>test.next[i]>=test.flash[i]);
    const largerLater=arms.filter(i=>test.peakAfter[i][1]>=test.flash[i]);
    return {x,y,reduced:arms.every(i=>reduced[i]),delayed:arms.some(i=>late[i]),nextJump,largerLater,
      headLost:times(e=>e.lost),gained:times(e=>e.gained),
      centre:times(e=>e.nowAcross),clear:times(e=>e.outOfWay),
      headColour:times(e=>e.draw?.headChange),near:[near(x),near(y)],minimum:[nearest(x),nearest(y)]};
  });
  const checks=paired.map((pair,i)=>screen(pair,i,motion[i],rows,frames));
  for(const [i,c] of checks.entries()){
    const s=summary[i];
    const flagged=kind=>[...new Set(c.flags.filter(f=>f.kind===kind).map(f=>f.k))];
    eq(flagged('head'),s.headLost);eq(flagged('centre'),s.centre);
    eq(!flagged('flash').length,s.reduced);
    eq(!!flagged('later').length,!!s.largerLater.length);
    console.log('Screen',JSON.stringify(c));
  }
  const result={visits:report.visits,calibration:err,raster,submitted:frames.length,rows:rows.length,summary,
    checks:hash(checks),
    motion:hash(motion),views:hash(frames),poses:hash(rows)};
  console.log('Measured',JSON.stringify(result));console.log('Sight',hash(result));
  return {result,rows,frames,motion};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);
  if(args.length)eq(args,['challenge']);
  challenge();
  if(!args.length){sharp.concurrency(1);sharp.cache(false);await measure();}
}
