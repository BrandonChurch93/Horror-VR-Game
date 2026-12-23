// R639. Independent of the outer prompt bounds: locate solid ink samples
// over the nine physical input cells. Also count actual RGB changes in the
// saved unmodified stereo draws. Neither test simulates human recognition.
// node tools/lib/repair-line-ink.mjs DIRECTORY release full key left right
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {Matrix4,Vector4} from 'three';
import {inspect,compare} from './repair-line-pair.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const [root,...modes]=process.argv.slice(2);
assert(root&&modes.length&&new Set(modes).size===modes.length);
const lensMatrix=a=>new Matrix4().fromArray(a);
const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const perEye=f=>[f(0),f(1)],raw=new Map();
const empty=()=>Array(9).fill(0);
// The plate and the 3-D picking surface divide the row into nine equal
// cells in local space. Do the division after inverting the perspective.
const cell=(q,x,y)=>{
  const uv=q.inside(x,y);
  return uv?Math.min(8,Math.floor(uv[0]*9)):-1;
};
function each(box,n,fn){
  const [l,t,r,b]=box;
  for(let y=Math.max(0,Math.floor(t));y<Math.min(n,Math.ceil(b));y++)
    for(let x=Math.max(0,Math.floor(l));x<Math.min(n,Math.ceil(r));x++)fn(x,y);
}
function dimensions(d,n,e){
  const [w,h]=d.board.size,[W,H]=d.paint.size,eye=d.eyes[e];
  const P=lensMatrix(eye.proj).multiply(lensMatrix(eye.view).invert()).multiply(lensMatrix(d.board.world));
  return d.paint.parts.map(({box:[l,t,r,b],key})=>{
    function at(x,y){
      const v=new Vector4((x/W-.5)*w,(.5-y/H)*h,0,1).applyMatrix4(P);
      assert(v.w>0);return [(1+v.x/v.w)*n/2,(1-v.y/v.w)*n/2];
    }
    // Transformed lengths at the edges of the exact alpha extent.
    const A=at(l,t),B=at(r,t),C=at(r,b),D=at(l,b);
    return {key,px:[length(A,B),length(D,C),length(A,D),length(B,C)]};
  });
}
async function measure(dir,d,e,n){
  const [w,h]=d.paint.size,key=d.ink;
  if(!raw.has(key)){
    assert(/^[0-9a-f]{64}$/.test(key));
    const buf=readFileSync(join(dir,key+'.png'));eq(sha(buf),key);
    const {data,info}=await sharp(buf).raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[w,h,4]);raw.set(key,data);
  }
  const tex=raw.get(key),lens=d.eyes[e],board=plane(lens,d.board,n);
  const row=plane(lens,d.faces.tiles,n),buttons=empty();
  const present=d.calls.some(([k,i])=>i===e&&k==='tiles');
  eq(d.tiles,['1','2','3','4','5','6','7','8','9']);
  let pixels=0;
  each(board.box,n,(x,y)=>{
    const uv=board.inside(x,y);if(!uv)return;
    const u=Math.min(w-1,Math.floor(uv[0]*w)),v=Math.min(h-1,Math.floor(uv[1]*h));
    if(tex[4*(v*w+u)+3]<128)return;
    pixels++;
    const i=present?cell(row,x,y):-1;if(i>=0)buttons[i]++;
  });
  assert(pixels>0);
  return {pixels,buttons,extent:dimensions(d,n,e)};
}
async function rgb(a,s){
  const x=s.frames[0],buf=await sharp(a.frame(s)).removeAlpha().raw().toBuffer();
  eq(sha(buf),x.rgb);return buf;
}
function diff(a,b,d,e,n){
  const result={buttons:empty(),strip:0,picture:0};
  for(const name of ['tiles','strip','picture']){
    if(!d.calls.some(([k,i])=>k===name&&i===e))continue;
    const q=plane(d.eyes[e],d.faces[name],n);
    each(q.box,n,(x,y)=>{
      const p=3*(y*n*2+e*n+x);
      if(a[p]===b[p]&&a[p+1]===b[p+1]&&a[p+2]===b[p+2])return;
      if(name==='tiles'){const i=cell(q,x,y);if(i>=0)result.buttons[i]++;}
      else if(q.inside(x,y))result[name]++;
    });
  }
  return result;
}
const all=[];
for(const mode of modes){
  assert(['release','full','key','left','right'].includes(mode));
  const dir=side=>root.endsWith('-')?root+side+'-'+mode:join(root,side+'-'+mode);
  const a=await inspect(dir('base')),b=await inspect(dir('trial')),pair=compare(a,b);
  const n=a.v.eye,hero=a.summary.sample.step,rows=[],edges=[];
  for(const [i,s] of a.v.shots.entries()){
    const t=b.v.shots[i],d=s.frames[0].draw,h=t.frames[0].draw;
    if(!d.drawn||!d.board)continue;
    eq([d.paint,d.ink,d.font,d.tiles],[h.paint,h.ink,h.font,h.tiles]);
    const im=s.frames[0].image?[await rgb(a,s),await rgb(b,t)]:null;
    for(const e of [0,1]){
      const old=await measure(a.dir,d,e,n),trial=await measure(b.dir,h,e,n);
      for(const [j,part] of old.extent.entries()){
        const next=trial.extent[j];eq(part.key,next.key);
        for(const [k,px] of part.px.entries()){
          const value=next.px[k]/px;assert(value>0&&Number.isFinite(value));
          edges.push({step:s.step,eye:e,line:j,key:part.key,axis:k<2?'width':'height',value});
        }
      }
      rows.push({step:s.step,eye:e,old,trial,rgb:im&&diff(...im,d,e,n)});
    }
  }
  eq(rows.length,b.summary.checks);
  const stats=perEye(e=>{
    const eye=rows.filter(r=>r.eye===e),frame=eye.find(r=>r.step===hero);
    const occupied=k=>eye.filter(r=>r[k].buttons.some(p=>p>0)).length;
    const widths=axis=>edges.filter(x=>x.axis===axis&&x.eye===e).sort((a,b)=>a.value-b.value)[0]??null;
    const changed=eye.filter(r=>r.rgb);
    return {count:eye.length,before:occupied('old'),after:occupied('trial'),
      minWidth:widths('width'),minHeight:widths('height'),saved:changed.length,
      strip:changed.reduce((s,r)=>s+r.rgb.strip,0),picture:changed.reduce((s,r)=>s+r.rgb.picture,0),
      focus:frame?{old:frame.old.buttons,trial:frame.trial.buttons,change:frame.rgb}:null};
  });
  const info={mode,hero,stats,noSmaller:edges.every(m=>m.value>=1-1e-7),pair,hash:hash(rows)};
  all.push(info);
  console.log('Ink',mode,JSON.stringify(info));
}
console.log('Ink summary',hash(all));
