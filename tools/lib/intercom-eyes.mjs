// R718. Use the moving stereo pair for every result. All omissions
// are measurements between two identical-pose redraws, not gameplay.
// AMBER=out/work/amber561 node tools/lib/intercom-eyes.mjs out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,per,dt} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {sample} from './diorama-eyes.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {order,schedule,ages,shared} from './intercom-live.mjs';
import {contact,delay} from './intercom-route.mjs';
import {open} from './intercom-run.mjs';
const eq=assert.deepStrictEqual,n=640,both=[0,1];
const hit=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const beyond=(a,b,i)=>Math.abs(a[i]+a[i+1]+a[i+2]-b[i]-b[i+1]-b[i+2])>9;

// Map the four printed rows back to the left and right lenses. A screen
// region is not a text glyph. Report how many centres the prompt changes
// there, and how many change with the tablet omitted. Do not infer reading
// comfort, optical sharpness or headset performance from these counts.
function lcd({s,b},e,seen){
  const d=s.draw;
  if(!d.drawn){assert(!b.clear&&!b.clearPursuer&&!b.noTablet);return null;}
  const lens=d.eyes[e],strip=plane(lens,d.faces.strip,n);
  const whole=b.bare??b.live,empty=b.barePursuer??b.pursuer;
  const noBoard=compareEye(whole,empty,n,e,s.head[e]);
  const absent=compareEye(b.clear,b.clearPursuer,n,e,s.head[e]);
  const tablet=compareEye(b.live,b.noTablet??b.clear,n,e,[]);
  if(!b.bare)eq(noBoard,seen);
  eq(!!b.noTablet,!!b.bare);
  const rows=Array.from({length:4},()=>[0,0,0,0]);
  let gained=0,lost=0;
  for(let y=0;y<n;y++)for(let x=0,i=(2*y+e)*3*n;x<n;x++,i+=3){
    const a=hit(whole,empty,i),c=hit(b.clear,b.clearPursuer,i);
    if(a!==c){if(c)gained++;else lost++;}
    const uv=strip.inside(x,y);
    if(!uv)continue;
    const q=rows[Math.floor(4*uv[1])];
    q[0]++;q[1]+=hit(b.live,b.noTablet??b.clear,i);
    q[2]+=hit(b.live,whole,i);q[3]+=beyond(b.live,whole,i);
  }
  eq(gained-lost,absent.changed-noBoard.changed);
  assert(tablet.changed&&tablet.strong);
  return {pixels:tablet.changed,strong:tablet.strong,box:tablet.box,whole:strip.worst<=1,rows,
    through:noBoard.strong,without:absent.strong,headWithout:absent.headStrong,gained,lost};
}

export function view(p,raw,beats){
  const {s,r,b}=raw,k=s.step,w=beats[Math.floor((k-1)/per)].witness;
  eq(s.frames.map(f=>f.mode),Object.keys(b));
  for(const f of s.frames){
    const bytes=b[f.mode];
    eq([sha(bytes),both.map(e=>gl(bytes,n,e))],[f.rgb,f.gl],p.mode+' '+k+' '+f.mode);
  }
  const q=sample(p,raw);
  eq([q.t,q.t,q.mode],[dt*Math.floor((k-1)/per),w.t,w.mode]);
  const eyes=q.eyes.map(({state,mean,seen:x,grid:g,bare},e)=>{
    assert(x.strong<=x.changed);
    if(!x.changed)eq([x.strong,x.headStrong],[0,0]);
    return {state,mean,projected:x.projected,pixels:x.changed,strong:x.strong,head:x.headStrong,
      box:x.box,clears:g.clears,bare,tablet:lcd(raw,e,x)};
  });
  return {mode:q.m,k,age:q.a,t:q.t,phase:q.phase,body:q.cover,room:r.player.room,statue:q.mode,
    sees:w.sees,light:q.light,torch:r.game.torch,tablet:r.game.tablet,black:q.black,veil:q.dark,
    prompt:q.prompt,corners:q.corners,projection:q.lens,live:q.live,head:q.view,feet:q.heading.feet,eyes};
}

// At the second lift the two controller programs have rejoined. Compare
// the same camera geometry, the same time and the same strip surface.
// Remove *only* the separate prompt to disentangle it from fault ink.
export function compareLCD(a,b){
  const d=a.s.draw,f=b.s.draw;
  eq([a.s.step,b.s.step,d.strip.length,f.strip.length],[18965,18965,2,3]);
  eq([d.strip,d.eyes,d.faces],[f.strip.slice(0,2),f.eyes,f.faces]);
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
    const diff=compareEye(a.b.live,b.b.live,n,e,[]);
    return {pixels:diff.changed,strong:diff.strong,rows};
  });
}

// J9's light is on the wall, not on the moving door. Its colour in
// the game state is insufficient: inspect the same rays in the two
// live pictures. Use the front face of MARK.fault from things.js,
// in the installed room's local +X facing. Include occluded centres
// in the denominator. Report only red or green channel dominance,
// not whether a person recognised the light or read the prompt.
export function signal(result){
  const {sculpture}=JSON.parse(readFileSync('data/rooms.json'));
  const mount=sculpture.own_things.find(x=>x.code==='J9');
  eq([mount.tell,mount.face],[[.15,1.315,36.37],[1,0]]);
  const [x,y,z]=mount.tell;
  const face={size:[.12,.05],world:[0,0,-1,0,0,1,0,0,1,0,0,0,x+.012,y,z,1]};
  const colour=(rgb,i)=>{
    const r=rgb[i],g=rgb[i+1],b=rgb[i+2];
    return r>Math.max(g,b)+3?'red':g>Math.max(r,b)+3?'green':'other';
  };
  return result.still.observations.map(held=>{
    const k=held.s.step,pull=result.later.observations.find(q=>q.s.step===k);
    eq(pull.s.draw.eyes,held.s.draw.eyes);eq(pull.r.t,held.r.t);
    const a=held.b.live,b=pull.b.live;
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
      if(k===18814)eq(counts.changed,0);
      return {box:p.box.map(q=>+q.toFixed(3)),whole:p.worst<=1,...counts};
    });
    return {k,t:held.r.t,eyes};
  });
}

export function measure({store,result},verbose=false){
  const rows=[],layers={};
  for(const m of order){
    const p=schedule(m),{observations,v}=result[m];
    eq(observations.map(q=>q.s.step),p.marks);
    for(const raw of observations){
      for(const f of raw.s.frames)layers[f.mode]=(layers[f.mode]??0)+1;
      const row=view(p,raw,v.beats);rows.push(row);
      if(verbose)console.log('View',JSON.stringify(row));
    }
  }
  const key=(m,k,age=0)=>[m,k,age].join(':'),index=new Map(rows.map(q=>[key(q.mode,q.k,q.age),q]));
  eq([rows.length,index.size],[31,31]);
  eq([layers.live,layers.held,layers.again,layers.pursuer,layers.clear,layers.clearPursuer],[31,31,31,31,4,4]);
  function at(...args){const q=index.get(key(...args));assert(q,key(...args));return q;}
  const brief=q=>q.eyes.map(e=>[e.strong,e.head]);
  const pairs=shared.map(k=>{
    const a=at('early',k),b=at('later',k+delay);
    eq([a.projection,a.head,a.room,a.body],[b.projection,b.head,b.room,b.body]);
    eq([a.sees,b.sees],[k>=17296,false]);
    return [k,b.k,a.t,b.t,a.room,brief(a),brief(b)];
  });
  const lunge=[0,...ages].map(age=>{
    const q=at('early',contact,age);
    eq([q.t,q.phase,q.black],[288.75,'caught',age===85]);
    if(q.black)for(const e of q.eyes)eq([e.mean,e.pixels],[0,0]);
    return [age,brief(q)];
  });
  const lift=m=>result[m].observations.find(o=>o.s.step===18965);
  const strip=compareLCD(lift('later'),lift('still'));
  return {store,rows,layers,pairs,lunge,strip,signal:signal(result)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const result=measure(await open(process.argv[2]),true);
  const {store,rows,...readings}=result;
  console.log('Comparison',JSON.stringify(readings));
  console.log('Measured Intercom',hash(result));
}
