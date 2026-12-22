// R589. Keep the two subjects separate. The Statue and the Restart
// marker are never omitted together. A live monitor is deliberately
// not evaluated as a direct line of sight to either.
import assert from 'node:assert/strict';
import {Matrix4,Vector3,TorusGeometry} from 'three';
import {inventory,measurements,headBox,both} from './statue-return-pixels.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {hash} from './listener-walk.mjs';
import {checks} from './desk-ward-live.mjs';
import {eye as n} from './desk-ward-route.mjs';
import {lamp} from './desk-ward-trace.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepEqual;
eq(n,640);
function space(s,m){
  eq(s.clearance.length,2);
  for(const [e,x] of s.clearance.entries()){
    eq([x.inside,x.cut,x.cutPart,x.lines,x.parts,s.parts],[[],0,null,144,8,11],s.label+' eye '+e);
    eq(x.joints,{meshes:1,triangles:436,corners:389,inside:'skin',shapes:8});
    assert(x.near>0&&x.nearest>x.near);
    if(x.nearest<m.closest){m.closest=x.nearest;m.at=[s.label,e,x.part];}
    m.lines+=x.lines;
  }
  m.groups++;
}


// Compare each changed pixel with a projected torus in that eye.
// The 24 samples are the centres of the ring's cross sections, not
// 24 attempts to guess an occluded edge from the colour of the cap.
function wire(s,r,e,full,without){
  const {view,projection,viewport}=s.eyes[e],q=r.recorder.panel;
  eq(viewport,[e*n,0,n,n]);
  const m=new Matrix4().fromArray(projection).multiply(new Matrix4().fromArray(view))
    .multiply(new Matrix4().fromArray(s.center));
  const at=point=>{
    const {x,y,z}=point.applyMatrix4(m);
    assert(z>-1&&z<1,'ring behind near or far plane');
    return [(1+x)*n/2,(1-y)*n/2];
  };
  const geometry=new TorusGeometry(q.ringR,XR.fix.ring,6,24);
  const vertices=geometry.attributes.position;
  const xy=Array.from({length:vertices.count},(_,i)=>at(new Vector3().fromBufferAttribute(vertices,i)));
  geometry.dispose();
  const xs=xy.map(a=>a[0]),ys=xy.map(a=>a[1]);
  const box=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  const inView=box[0]>=0&&box[1]>=0&&box[2]<=n&&box[3]<=n;
  let count=0,strong=0,level=0,outside=0;
  const bounds=[n,n,-1,-1],changed=new Set();
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+e)*n+x);
    const a=full[i]-without[i],b=full[i+1]-without[i+1],c=full[i+2]-without[i+2];
    if(!a&&!b&&!c)continue;
    count++;const delta=Math.abs(a+b+c);
    if(delta<=9)continue;
    strong++;level+=delta;
    bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
    bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
    if(x+1<box[0]||x>box[2]||y+1<box[1]||y>box[3])outside++;
    changed.add(n*y+x);
  }
  const centres=Array.from({length:24},(_,i)=>{
    const a=i*Math.PI/12;
    const [u,v]=at(new Vector3(q.ringR*Math.cos(a),q.ringR*Math.sin(a),0));
    const x=Math.floor(u),y=Math.floor(v);
    for(let l=y-1;l<=y+1;l++)for(let j=x-1;j<=x+1;j++)
      if(j>=0&&j<n&&l>=0&&l<n&&changed.has(l*n+j))return true;
    return false;
  });
  return {eye:e,box,inView,count,strong,mean:strong?level/strong:0,changed:strong?bounds:null,
    outside,sections:centres.filter(Boolean).length,missing:centres.flatMap((hit,i)=>hit?[]:[i])};
}

// Project the whole instruction board with the actual two lens matrices.
// A positive gap rules out overlap even with the transparent margins of
// the instruction. A non-positive gap alone does NOT prove an occlusion.
export function instruction(s,r,before,e,ringBox){
  const {board:b,prompt,lines}=r,{projection,view}=s.eyes[e],observed=r.inside[e];
  eq([lines,b.fits,observed.ahead],[[prompt],true,true]);
  const lens=new Matrix4().fromArray(projection).multiply(new Matrix4().fromArray(view));
  const up=new Vector3(0,1,0),corners=[-1,1].flatMap(a=>[-1,1].map(d=>{
    const p=new Vector3(a*b.wide/2,d*b.high/2,0).applyAxisAngle(up,b.yaw).add(b).applyMatrix4(lens);
    assert(p.z>-1&&p.z<1,'instruction outside lens depth');
    return [(1+p.x)*n/2,(1-p.y)*n/2];
  }));
  const xs=corners.map(v=>v[0]),ys=corners.map(v=>v[1]);
  const box=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  const coords=[box[0],box[2],box[1],box[3]];
  const actual=coords.map(x=>Math.round(x*1000/n)/1000);
  eq(actual,[...observed.across,...observed.down],'two-eye instruction position '+s.step);
  eq(coords.every(x=>x>=0&&x<=n),observed.whole,'instruction clipped '+s.step);
  const gap=b=>Math.max(box[0]-b[2],b[0]-box[2],box[1]-b[3],b[1]-box[3]);
  const head=headBox(before.head[e]).box;
  return {box,inside:observed.whole,ringGap:gap(ringBox),
    headGap:head?gap([head[0],head[1],head[2]+1,head[3]+1]):null};
}

// Identical restores store no delta file. A ring group starts with the
// same draw, but as its base it carries the original WebP hash.
export function sharedDraw(before,s){
  const {webp,...image}=s.frames[0].image;
  eq(webp,before.frames[0].image.webp,s.label+' shared file');
  eq([before.index,before.label,before.frames[2]],
    [s.index,'step-'+s.step,{...s.frames[0],image}],s.label+' shared draw');
}

export function ring(s,r,before,imgs){
  const [a,b,c]=s.frames,part=r.recorder.panel.parts[0];
  eq([s.index,s.clock,s.step,s.eyes.length,part.ring,part.looks],
    [r.i,r.clock,r.game.steps,2,true,[0,0,1]]);
  eq(s.center.slice(12,15),part.face,s.label+' ring position');
  eq([a.mask,b.mask,c.mask,b.layer>>>0,c.layer],[false,true,false,2**31,1]);
  sharedDraw(before,s);
  eq(a.draws,c.draws,s.label+' restored draws');
  for(const [i,f] of s.frames.entries()){
    eq([f.frame,f.head,f.rig,f.torch,f.veil,f.catch,f.hide,f.edge,f.words,f.feed],
      [r.count+i+3,r.head,r.rig,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines,r.recorder.feed],s.label+' held');
  }
  eq(a.image.rgb,c.image.rgb);assert(imgs[0].equals(imgs[2]));
  const eyes=both(e=>{
    const stats=wire(s,r,e,imgs[0],imgs[1]);
    return {...stats,board:instruction(s,r,before,e,stats.box)};
  });
  return {label:s.label,k:s.step,t:r.t,rgb:a.image.rgb,without:b.image.rgb,eyes,
    draws:a.draws.canvas-b.draws.canvas,head:before.head.map(runs=>headBox(runs).count)};
}
function tablet(s,r,images){
  const [f]=s.frames;
  eq([r.phase,r.game.tablet,images.length,f.mask,s.clock,s.step,f.frame],
    ['night',true,1,false,r.clock,r.game.steps,r.count+1]);
  eq([f.head,f.rig,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],[r.head,r.rig,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines]);
  assert(f.feed.drawn>=r.recorder.feed.drawn&&f.feed.calls>0&&f.feed.triangles>0);
  assert(!images[0].every(x=>x===0));
  return {label:s.label,k:null,step:s.step,phase:r.phase,black:false,rgb:f.image.rgb,beam:r.torch.on,
    camera:r.climate.words.camera,feed:f.feed,projected:s.head.map(runs=>headBox(runs).count)};
}

export async function pixels({dir,v,part,plan}){
  const files=inventory(dir,v),list=[],rings=[],clearance={closest:Infinity,at:null,lines:0,groups:0};
  for(const [i,s] of v.shots.entries()){
    const r=v.log[s.index],imgs=await unpack(s,part,n);
    if(s.label.startsWith('ring-')){
      const previous=v.shots[i-1];eq(previous.label,'step-'+s.step);
      rings.push(ring(s,r,previous,imgs));continue;
    }
    assert(!s.absentRing);
    if(r.game.tablet){list.push(tablet(s,r,imgs));continue;}
    const obs=measurements(s,r,imgs);
    if(obs.eyes){
      space(s,clearance);
      const [a,b,c]=s.frames;
      assert(imgs[0].equals(imgs[2]));
      eq(a.image.rgb,c.image.rgb);
      eq([!!a.mask,!!b.mask,!!c.mask],[false,true,false]);
      eq([r.game.tablet,r.veil.dark],[false,0]);
      // The flashlight has a shadow map. Offscreen draws with it on
      // are not evidence of a tablet update. Read the actual feed
      // counter and check the draw deltas for the one skinned mesh.
      for(const f of s.frames)eq(f.feed,r.recorder.feed,s.label+' stationary feed');
      eq(a.draws,c.draws,s.label+' restored draws');
      const hidden=a.draws.canvas-b.draws.canvas,shadow=a.draws.other-b.draws.other;
      assert(hidden===0||hidden===2,s.label+' stereo draw delta');
      if(r.torch.on){
        assert(a.draws.other>0&&(shadow===0||shadow===1),s.label+' shadow pass');
      }else eq([a.draws.other,b.draws.other],[0,0],s.label+' dark pass');
      obs.without=b.image.rgb;
      obs.whole=obs.eyes.every(e=>e.signal&&!e.clipped);
    }
    list.push(obs);
  }
  eq(list.map(s=>s.label),[...plan.payload.marks.map(k=>'step-'+k),
    'interrupted','end-50','end-85','end-240']);
  eq(list.slice(-4).map(s=>[s.phase,s.k,s.black]),
    [['caught',0,false],['caught',50,false],['caught',85,true],['title',null,false]]);
  const play=list.filter(s=>s.phase==='night');
  eq(play.at(-1).step+1,v.interruption.step);
  eq(rings.map(t=>t.k),checks(plan));
  eq(play.map(s=>s.beam),plan.payload.marks.map(lamp));
  eq(play.filter(s=>s.camera).map(s=>s.camera),[4,5]);
  const direct=play.filter(a=>a.eyes),steps=fn=>direct.filter(fn).map(s=>s.step);
  const strikes=list.filter(s=>s.phase==='caught'&&s.eyes);
  eq(strikes.map(s=>s.k),[0,50]);
  eq([direct.length,clearance.groups],[play.length-2,direct.length+strikes.length]);
  const signal=steps(s=>s.eyes.every(e=>e.signal)),whole=steps(s=>s.whole);
  const one=steps(s=>s.eyes.filter(e=>e.signal).length===1);
  const none=steps(s=>!s.eyes.some(e=>e.signal));
  const overlap=rings.map(a=>{
    const b=direct.find(f=>f.step===a.k);
    eq(a.rgb,b.rgb);eq(a.head,b.eyes.map(e=>e.count));
    const paired=both(i=>a.eyes[i].strong>0&&b.eyes[i].signal);
    return [a.k,...paired];
  });
  eq(signal.length+one.length+none.length,direct.length);
  return {files,signal,whole,one,none,overlap,clearance,list,rings,sha:hash({list,clearance,rings})};
}
