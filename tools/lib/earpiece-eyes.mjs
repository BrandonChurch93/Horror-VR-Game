// R719. Measure live RGB, not captions, thumbprints or JPEGs. The
// absence passes each change one object and never advance the clock.
// AMBER=out/work/amber561 node tools/lib/earpiece-eyes.mjs out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {Matrix4,Vector4} from 'three';
import {hash} from './listener-walk.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {view} from './intercom-eyes.mjs';
import {order,schedule,ages,shared,contact,delay,receiver,paired} from './earpiece-live.mjs';
import {open} from './earpiece-run.mjs';
const eq=assert.deepStrictEqual,n=640,both=[0,1];
const hit=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const beyond=(a,b,i)=>Math.abs(a[i]+a[i+1]+a[i+2]-b[i]-b[i+1]-b[i+2])>9;


// Unlike R718 only the SECOND line changes: empty list or J2. Inspect
// the same strip in both eyes, also without the separate job prompt.
export function compareLCD(a,b){
  const d=a.s.draw,f=b.s.draw;
  eq([a.s.step,b.s.step,d.strip.length,f.strip.length],[21676,21676,2,2]);
  eq([d.strip[0],d.eyes,d.faces],[f.strip[0],f.eyes,f.faces]);
  eq([d.strip[1],f.strip[1]],['Nothing broken right now.','Broken: Phone (Staff room)']);
  const x=a.b.bare??a.b.live,y=b.b.bare??b.b.live;
  return both.map(e=>{
    const {inside}=plane(d.eyes[e],d.faces.strip,n);
    const rows=Array.from({length:4},()=>[0,0,0,0,0]);
    for(let v=0;v<n;v++)for(let u=0,i=(2*v+e)*3*n;u<n;u++,i+=3){
      const hitAt=inside(u,v);
      if(!hitAt)continue;
      const r=rows[Math.floor(4*hitAt[1])];
      r[0]++;r[1]+=hit(x,y,i);r[2]+=beyond(x,y,i);
      r[3]+=hit(a.b.live,b.b.live,i);r[4]+=beyond(a.b.live,b.b.live,i);
    }
    assert(rows[1][2]>0&&rows[1][4]>0,'missing job lettering in eye '+e);
    const diff=compareEye(a.b.live,b.b.live,n,e,[]);
    return {pixels:diff.changed,strong:diff.strong,rows};
  });
}


// Project the actual wall indicator's front face (not the handset).
// Use identical rays in the two runs. A colour from the scene graph
// alone would not detect a hand covering the light or a clipped edge.
export function signal(result){
  const {staff}=JSON.parse(readFileSync('data/rooms.json'));
  const mount=staff.own_things.find(x=>x.code==='J2');
  eq([mount.tell,mount.face],[[42.162,1.12,2.2],[1,0]]);
  const [x,y,z]=mount.tell;
  const face={size:[.12,.05],world:[0,0,-1,0,0,1,0,0,1,0,0,0,x+.012,y,z,1]};
  const colour=(rgb,i)=>{
    const r=rgb[i],g=rgb[i+1],b=rgb[i+2];
    return r>Math.max(g,b)+3?'red':g>Math.max(r,b)+3?'green':'other';
  };
  return result.open.observations.map(held=>{
    const k=held.s.step,tilt=result.wait.observations.find(q=>q.s.step===k);
    eq(tilt.s.draw.eyes,held.s.draw.eyes);eq(tilt.r.t,held.r.t);
    const a=held.b.live,b=tilt.b.live;
    const eyes=both.map(e=>{
      const p=plane(held.s.draw.eyes[e],face,n);
      const counts={centres:0,red:0,green:0,swapped:0,changed:0};
      for(let v=0;v<n;v++)for(let u=0,i=(2*v+e)*3*n;u<n;u++,i+=3){
        if(!p.inside(u,v))continue;
        counts.centres++;
        const r=colour(a,i)==='red',g=colour(b,i)==='green';
        counts.red+=r;counts.green+=g;counts.swapped+=r&&g;counts.changed+=hit(a,b,i);
      }
      assert(counts.swapped<=counts.changed);
      if(k===21331)eq(counts.changed,0);
      return {box:p.box.map(q=>+q.toFixed(3)),whole:p.worst<=1,...counts};
    });
    return {k,t:held.r.t,eyes};
  });
}


const compare=(b,other,e)=>{
  const {changed,strong,box,peakSum}=compareEye(b,other,n,e,[]);
  return {changed,strong,box,peakSum};
};
export function parts({s,b,r}){
  const k=s.step;eq([s.hands,s.partPose.length,!!b.noPhone,!!b.noGloves],[2,16,true,true]);
  const eyes=both.map(e=>{
    const phone=compare(b.live,b.noPhone,e),gloves=compare(b.live,b.noGloves,e);
    const words=b.bare?compare(b.live,b.bare,e):null;
    // The bounding quad is not its ink. Compare the renderer's corner
    // report with independent projection, then count changed samples.
    let corners=null;
    if(s.draw.board){
      const p=plane(s.draw.eyes[e],s.draw.board,n);
      const [x,y,u,v]=p.box.map(f=>Math.round(f/n*1000)/1000);
      corners={ahead:true,across:[x,u],down:[y,v],whole:p.worst<=1};
      eq(corners,r.inside[e]);
    }
    return {phone,gloves,words,corners};
  });
  return {k,t:r.t,eyes};
}

export function measure({store,result},verbose=false){
  const rows=[],layers={},partsByMode={};
  for(const m of order){
    const p=schedule(m),{observations,v}=result[m],hand=partsByMode[m]=[];
    eq(observations.map(q=>q.s.step),p.marks);
    for(const raw of observations){
      for(const f of raw.s.frames)layers[f.mode]=(layers[f.mode]??0)+1;
      const row=view(p,raw,v.beats);rows.push(row);
      if(receiver.includes(row.k))hand.push(parts(raw));
      else eq([raw.b.noGloves,raw.b.noPhone],[undefined,undefined]);
      if(verbose)console.log('View',JSON.stringify(row));
    }
    eq(hand.map(x=>x.k),m==='now'?[]:receiver);
  }
  const key=(m,k,age=0)=>[m,k,age].join(':'),index=new Map(rows.map(q=>[key(q.mode,q.k,q.age),q]));
  eq([rows.length,index.size],[37,37]);
  eq([layers.live,layers.held,layers.again,layers.pursuer,layers.clear,layers.clearPursuer,
    layers.noPhone,layers.noGloves],[37,37,37,37,2,2,12,12]);
  function at(...args){const q=index.get(key(...args));assert(q,key(...args));return q;}
  const brief=q=>q.eyes.map(e=>[e.strong,e.head]);
  const pairs=shared.map(k=>{
    const a=at('now',k),b=at('wait',k+delay);
    eq([a.projection,a.head,a.room,a.body],[b.projection,b.head,b.room,b.body]);
    eq([a.sees,b.sees,a.torch,b.torch,b.t-a.t],[true,true,false,false,15]);
    return [k,b.k,a.t,b.t,a.room,brief(a),brief(b)];
  });
  const lunge=[0,...ages].map(age=>{
    const q=at('now',contact,age);
    eq([q.t,q.phase,q.black],[328.25,'caught',age===85]);
    if(q.black)for(const e of q.eyes)eq([e.mean,e.pixels],[0,0]);
    return [age,brief(q)];
  });
  const find=(m,k)=>result[m].observations.find(o=>o.s.step===k);
  const grip=paired.map(k=>{
    const a=find('wait',k),b=find('open',k);
    eq([a.r.t,a.s.draw.eyes,a.r.head,a.r.grasp.grip],[b.r.t,b.s.draw.eyes,b.r.head,b.r.grasp.grip]);
    const same=receiver.includes(k)?hash(a.s.partPose)===hash(b.s.partPose):null;
    const delta=both.map(e=>compare(a.b.live,b.b.live,e));
    if(k===21331)assert(delta.every(x=>!x.changed));
    return {k,t:a.r.t,same,delta};
  });
  eq(grip.slice(0,6).map(x=>x.same),[true,true,false,false,false,true]);
  const strip=compareLCD(find('wait',21676),find('open',21676));
  return {store,rows,layers,pairs,lunge,strip,signal:signal(result),grip,partsByMode};
}

// A hunt can start behind the player. Locate the head bone against
// each saved eye, without using the hunt flag or the display mirror.
// A centre outside the frustum does not rule out a limb in frame.
function locate(lens,point){
  const m=a=>new Matrix4().fromArray(a),camera=m(lens.view).invert();
  const v=new Vector4(...point,1).applyMatrix4(camera);
  const angle=Math.atan2(v.x,-v.z)*180/Math.PI;
  const {x,y,z,w}=v.applyMatrix4(m(lens.proj));
  const edge=w<=0?'behind':x>w?'right':x< -w?'left':y>w?'above':y< -w?'below':
    Math.abs(z)>w?'depth':'inside';
  return {edge,yaw:+angle.toFixed(2)};
}

// Count the same pixel centres affected by two *separate* omissions.
// Fully opaque lettering can hide a part in both handset passes. We
// cannot infer the shape under it or a fraction of readable text.
function overlap({s,b,r},e){
  const lens=s.draw.eyes[e],panel=s.draw.board;
  eq(!!panel,!!b.bare);
  if(!panel)return null;
  const {inside}=plane(lens,panel,n);
  const count={phone:0,hands:0,text:0,bothPhone:0,bothHands:0};
  for(let v=0;v<n;v++)for(let u=0,i=(2*v+e)*3*n;u<n;u++,i+=3){
    if(!inside(u,v))continue;
    const text=beyond(b.live,b.bare,i);
    const phone=beyond(b.live,b.noPhone,i),hands=beyond(b.live,b.noGloves,i);
    count.phone+=phone;count.hands+=hands;count.text+=text;
    count.bothPhone+=phone&&text;count.bothHands+=hands&&text;
  }
  assert(count.bothPhone<=count.phone&&count.bothHands<=count.hands);
  assert(count.text>0);
  return count;
}

export function detail({store,result}){
  const bearing=[],board=[];
  for(const m of order)for(const raw of result[m].observations){
    const {s,b,r}=raw,k=s.step;
    if(m!=='open'&&shared.includes(k-(m==='now'?0:delay))&&!s.age){
      const eyes=both.map(e=>{
        const where=locate(s.draw.eyes[e],s.drawnPose.head.slice(12,15));
        const {strong,headStrong,projected}=compareEye(b.live,b.pursuer,n,e,s.head[e]);
        return {...where,projected,strong,headStrong};
      });
      bearing.push({m,k,t:r.t,eyes});
    }
    if(receiver.includes(k)){
      const eyes=both.map(e=>overlap(raw,e));
      board.push({m,k,t:r.t,eyes});
    }
  }
  eq(bearing.length,shared.length*2);eq(board.length,receiver.length*2);
  return {store,bearing,board};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [, ,dir,option,...extra]=process.argv;eq(extra,[]);
  assert(option===undefined||option==='--detail');
  const saved=await open(dir);
  if(option){
    const report=detail(saved);
    for(const row of report.bearing)console.log('Bearing',JSON.stringify(row));
    for(const row of report.board)console.log('Board',JSON.stringify(row));
    console.log('Checked detail',hash(report));
  }else{
    const result=measure(saved,true);
    const {store,rows,...readings}=result;
    console.log('Comparison',JSON.stringify(readings));
    console.log('Measured Earpiece',hash(result));
  }
}
