// R645. Compare same-camera held draws, not frames a game step apart.
// Project the light fill of the real canvas before it is filtered into the
// eyes. An empty margin outside the view doesn't mean a word was clipped.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector4,Box3,Vector3,Ray} from 'three';
import sharp from 'sharp';
import {verify} from './valve-glance-cloud.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {map,hash,sha} from './listener-walk.mjs';
import {line} from './valve-glance-route.mjs';

const eq=assert.deepStrictEqual,eyes=f=>[f(0),f(1)],M=a=>new Matrix4().fromArray(a);
const clip=lens=>M(lens.proj).multiply(M(lens.view).invert());
const project=(P,n,x,y,z=0)=>{
  const v=new Vector4(x,y,z,1).applyMatrix4(P);
  return [(1+v.x/v.w)*n/2,(1-v.y/v.w)*n/2,v.z/v.w,v.w];
};
const different=(x,y,k)=>x[k]!==y[k]||x[k+1]!==y[k+1]||x[k+2]!==y[k+2];
const red=(x,i)=>x[i]>=128&&x[i]>=2*x[i+1]&&x[i]>=2*x[i+2];
const shelf=map.furn.find(o=>o.id==='rack_n1');
const rack=new Box3(new Vector3(shelf.x0,0,shelf.y0),new Vector3(shelf.x1,shelf.h,shelf.y1));
const rounded=v=>+v.toFixed(3);

export async function readInk(s){
  if(!s.letters)return null;
  const {png,width:w,height:h}=s.letters;
  assert(png.startsWith('data:image/png;base64,'));
  const buf=Buffer.from(png.slice(png.indexOf(',')+1),'base64');
  const {data:rgba,info}=await sharp(buf).raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[w,h,4]);
  const light=[],rows=[];
  for(let y=0;y<h;y++){
    const row=[];
    for(let x=0;x<w;x++){
      const k=4*(y*w+x);
      // Black stroke, transparent padding and soft edges are not the fill.
      if(rgba[k+3]<128||Math.min(rgba[k],rgba[k+1],rgba[k+2])<128)continue;
      row.push([x,y]);light.push([x,y]);
    }
    if(!row.length)continue;
    if(rows.at(-1)?.end!==y)rows.push({end:y,pts:[]});
    const r=rows.at(-1);r.end++;r.pts.push(...row);
  }
  eq(rows.length,s.draw.prompt.length,s.label+' lines');
  assert(light.length);
  return {w,h,rows,light:light.length,seal:sha(buf)};
}

export function crop(d,lens,n,ink){
  if(!ink)return null;
  const [w,h]=d.board.size,P=clip(lens).multiply(M(d.board.world));
  const runs=ink.rows.map(({pts},j)=>{
    let left=0,right=0,top=0,foot=0,out=0,x0=Infinity,x1=-Infinity;
    for(const [x,y] of pts){
      const [u,v,z,r]=project(P,n,((x+.5)/ink.w-.5)*w,(.5-(y+.5)/ink.h)*h);
      assert(r>0&&Math.abs(z)<1);
      if(u<0)left++;if(u>=n)right++;if(v<0)top++;if(v>=n)foot++;
      if(u<0||u>=n||v<0||v>=n)out++;
      x0=Math.min(x0,u);x1=Math.max(x1,u);
    }
    return {row:d.prompt[j],all:pts.length,out,left,right,top,foot,extent:[rounded(x0),rounded(x1)]};
  });
  return {margin:plane(lens,d.board,n).worst>1,all:ink.light,out:runs.reduce((a,v)=>a+v.out,0),runs};
}

// A centre is assigned to a submitted face only. Do not count differences
// on another part of the view against Camera 1 or any of the nine buttons.
function covered(b,s,n,e){
  const d=s.draw;
  if(!d.drawn||!d.board||!b.held)return null;
  const lens=d.eyes[e],counts={picture:0,strip:0,tiles:0,buttons:Array(9).fill(0)};
  const exact={picture:0,strip:0,tiles:0};
  const shown=[];
  for(const name of Object.keys(exact)){
    if(!d.calls.some(([k,i])=>name===k&&e===i))continue;
    shown.push(name);
    const q=plane(lens,d.faces[name],n),[l,t,r,f]=q.box;
    for(let y=Math.max(0,Math.floor(t));y<Math.min(n,Math.ceil(f));y++)
      for(let x=Math.max(0,Math.floor(l));x<Math.min(n,Math.ceil(r));x++){
        const uv=q.inside(x,y);if(!uv)continue;
        exact[name]++;
        const k=3*((y*2+e)*n+x);
        if(!different(b.held,b.bare,k))continue;
        counts[name]++;
        if(name==='tiles')counts.buttons[Math.min(8,Math.floor(uv[0]*9))]++;
      }
  }
  eq(counts.tiles,counts.buttons.reduce((a,v)=>a+v,0));
  return {...counts,shown,exact};
}

// Only red samples within the enclosing rectangle of the eight projected
// corners of the actual warning box. A colour test, not a lamp object ID.
function warning(lamp,lens,n,e,b){
  const P=clip(lens).multiply(M(lamp.matrix)),corners=[];
  for(const x of [-.5,.5])for(const y of [-.5,.5])for(const z of [-.5,.5])
    corners.push(project(P,n,x,y,z));
  if(corners.some(p=>p[3]<=0))return {front:false};
  const axis=i=>corners.map(v=>v[i]),xs=axis(0),ys=axis(1);
  const [l,t,r,f]=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  let pixels=0,source=0,withoutWords=0,actual=0,byTablet=0,byPrompt=0,underWords=0;
  for(let y=Math.max(0,Math.ceil(t-.5));y<Math.min(n,Math.ceil(f-.5));y++)
    for(let x=Math.max(0,Math.ceil(l-.5));x<Math.min(n,Math.ceil(r-.5));x++){
      pixels++;const k=3*((y*2+e)*n+x),a=b.bare??b.held,c=b.clear??a;
      const plain=red(c,k),noType=red(a,k),seen=red(b.held,k);
      source+=+plain;withoutWords+=+noType;actual+=+seen;
      if(plain&&!noType)byTablet++;
      if(noType&&!seen)byPrompt++;
      if(noType&&different(a,b.held,k))underWords++;
    }
  return {front:true,box:[l,t,r,f].map(rounded),pixels,source,withoutWords,actual,byTablet,byPrompt,underWords};
}

// The first and last aims can be outside the display. When X.headIn
// puts the Listener in the view, trace those exact rays through the map
// volume of N1 shelving. It is not a test of individual planks.
function obstacle(lens,n,runs,point){
  const un=M(lens.view).multiply(M(lens.proj).invert()),origin=new Vector3().setFromMatrixPosition(M(lens.view));
  const target=new Vector3(...point),delta=target.clone().sub(origin),out=new Vector3();
  const ray=new Ray(origin,delta.clone().normalize());
  const center=!!ray.intersectBox(rack,out)&&origin.distanceTo(out)<delta.length();
  let hit=0;
  for(const [a,len] of runs)for(let k=a;k<a+len;k++){
    const x=k%n,y=Math.floor(k/n);
    ray.direction.set(2*(x+.5)/n-1,1-2*(y+.5)/n,.5).applyMatrix4(un).sub(origin).normalize();
    if(ray.intersectBox(rack,out)&&origin.distanceTo(out)<delta.length())hit++;
  }
  const [x,y,z,w]=project(clip(lens),n,...point);
  return {center,hit,root:[rounded(x),rounded(y)],in:w>0&&Math.abs(z)<=1&&x>=0&&x<n&&y>=0&&y<n};
}

export function subject(b,key,n,e,runs){
  const diff=(a,h)=>{
    const {changed,strong,projected,inside,headStrong,box,peakSum}=compareEye(a,h,n,e,runs);
    return {changed,strong,projected,inside,headStrong,box,peakSum};
  };
  const seen=diff(b.held,b[key.toLowerCase()]),plain=b.bare?diff(b.bare,b['bare'+key]):seen;
  const clean=b.clear?diff(b.clear,b['clear'+key]):plain;
  // Equal counts need not describe the same pixels. Check the actual
  // contribution at each pixel before calling a view unobstructed.
  const changes=(before,without,after,removed)=>{
    const c={lost:0,gained:0,different:0};
    for(let y=0;y<n;y++){
      const i=3*(2*y+e)*n;
      for(let k=i;k<i+3*n;k+=3){
        const a=different(before,without,k),z=different(after,removed,k);
        if(a&&!z)c.lost++;
        if(!a&&z)c.gained++;
        if(a&&z&&(different(before,after,k)||different(without,removed,k)))c.different++;
      }
    }
    return c;
  };
  const a=b.bare??b.held,w=b['bare'+key]??b[key.toLowerCase()];
  const tablet=b.clear?changes(b.clear,b['clear'+key],a,w):null;
  const prompt=b.bare?changes(a,w,b.held,b[key.toLowerCase()]):null;
  if(tablet)eq(clean.changed-tablet.lost+tablet.gained,plain.changed);
  if(prompt)eq(plain.changed-prompt.lost+prompt.gained,seen.changed);
  return {seen,plain,clean,tablet,prompt};
}

export async function measure(p,s,q,b){
  const {draw:d,step:k}=s,n=p.eye,ink=await readInk(s);
  const actor=q.figures[2],listener=q.actors[2];
  const root=actor.at,background=p.rail?null:line(q.game.x,q.game.z,[listener.x,listener.z]);
  if(d.board)eq(d.prompt.join(' '),q.lines.join(' '));
  const sample={mode:p.mode,k,n,phase:q.phase,grip:q.wheel.left.held,worked:q.wheel.work,
    torch:q.game.torch,tab:q.game.tablet,draw:d.drawn,text:q.prompt,said:q.said,ink:ink?.seal??null,
    same:b.held?b.live.equals(b.held):null,root,background,yaw:rounded(-q.game.yaw),angle:rounded(q.wheel.angle)};
  sample.eyes=eyes(e=>{
    const lens=d.eyes[e];
    let outside=0,drift=0,onFeed=0;
    const face=d.drawn?plane(lens,d.faces.picture,n):null;
    if(b.held&&!sample.same)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+e)*n+x);
      if(!different(b.live,b.held,i))continue;
      drift++;
      if(face?.inside(x,y))onFeed++;else outside++;
    }
    const geom={crop:crop(d,lens,n,ink),over:covered(b,s,n,e),drift,onFeed,outside};
    if(!b.held||p.rail)return geom;
    assert(actor.shown);
    const rays=s.head[e],enemy=subject(b,'Enemy',n,e,rays);
    return {...geom,wall:obstacle(lens,n,rays,root),enemy,rim:subject(b,'Rim',n,e,[]),
      lamp:warning(s.lamp,lens,n,e,b)};
  });
  return sample;
}

function compare(a,b,sameHand){
  eq(a.shots.map(s=>s.step),b.shots.map(s=>s.step));
  for(const [i,s] of a.shots.entries()){
    const t=b.shots[i],r=a.log[s.index],q=b.log[t.index],id=a.mode+'/'+b.mode+' '+s.step;
    eq([s.draw.eyes,s.head,s.lamp,r.figures,r.actors],[t.draw.eyes,t.head,t.lamp,q.figures,q.actors],id);
    eq([r.game.x,r.game.z,r.game.yaw,r.game.pitch,r.wheel.work,r.wheel.left.held],
       [q.game.x,q.game.z,q.game.yaw,q.game.pitch,q.wheel.work,q.wheel.left.held],id);
    if(sameHand){
      eq([s.wheel,r.wheel,r.message],[t.wheel,q.wheel,q.message],id);
      assert(!q.game.tablet&&!t.draw.drawn);
    }
  }
  return [a.mode,b.mode,a.shots.length];
}

export async function study(stage,folder){
  const {visits:v,receipt,totals,views}=await verify(stage,folder,measure);
  const pairs=[compare(v.tablet,v.left,true),compare(v.swap,v.right,true),compare(v.rail,v.closed,true),
    compare(v.tablet,v.swap,false),compare(v.left,v.right,false)];
  const table={receipt,totals,pairs,views};
  console.log('Pairs',JSON.stringify(pairs));
  console.log('Pixel table',hash(table),views.length);
  return table;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [stage,folder,out]=process.argv.slice(2);assert(out);
  const t=await study(stage,folder);
  writeFileSync(out,JSON.stringify(t)+'\n',{flag:'wx'});
}
