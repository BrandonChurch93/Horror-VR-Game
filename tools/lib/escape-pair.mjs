// R463. Compare the two compiled visits. The interior test deliberately
// omits questionable edge pixels; here even those pixels are off limits.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector4} from 'three';
import {stickReturn,exitTrial} from './comfort-release.mjs';
import {digest,sha} from './locker-night.mjs';
import {hands,local,receipt} from './inset-saved.mjs';
import {eye} from './xr-shelter-screen.mjs';
import {loadNight} from './xr-shelter-stick.mjs';
import {audit,result} from './escape-audit.mjs';
import {inside,exposures} from './escape-live.mjs';
import {undoPrompt} from './escape-ink.mjs';

const eq=assert.deepEqual,prec=x=>+x.toFixed(6);
export function at(list,step){
  const a=list.filter(t=>t.step===step);eq(a.length,1);return a[0];
}
export const imageEye=(rgb,i)=>{
  eq(rgb.length,eye*eye*6);const b=Buffer.alloc(eye*eye*3);
  for(let j=0;j<eye;j++)rgb.copy(b,j*eye*3,(j*2+i)*eye*3,(j*2+i+1)*eye*3);
  return b;
};
function project(d){
  const matrix=a=>{eq(a.length,16);assert(a.every(Number.isFinite));return new Matrix4().fromArray(a);};
  const m=matrix(d.projection).multiply(matrix(d.view)).multiply(matrix(d.matrix));
  return (x,y,z)=>{
    const p=new Vector4(x,y,z,1).applyMatrix4(m);
    assert(p.w>0&&Math.abs(p.z)<p.w);
    return [(p.x/p.w+1)*eye/2,(1-p.y/p.w)*eye/2];
  };
}

// Convex handle vs prompt. The maximum projected gap on unit axes is
// a LOWER bound on separation, not an estimate from a bar's colour.
// Use every possible silhouette edge (all pairs of projected vertices).
// Extra axes cannot turn an intersection into a positive separation.
export function fit(draws,dimensions,i,changes=null){
  const list=draws.filter(d=>d.eye===i);eq(list.length,2);
  const [bar,board]=list;
  eq([bar.name,board.name,bar.order,board.order],['way edge inside','xr words prompt',998,1000]);
  eq([bar.view,bar.projection,bar.viewport,bar.step],[board.view,board.projection,[eye*i,0,eye,eye],board.step]);
  eq(board.viewport,bar.viewport);
  const a=project(bar),b=project(board),h=[],p=[],signs=[-1,1];
  for(const x of signs)for(const y of signs){
    for(const z of signs)h.push(a(x/2,y/2,z/2));
    p.push(b(x*dimensions[0]/2,y*dimensions[1]/2,0));
  }
  const inset=Math.min(...p.flatMap(v=>v.flatMap(c=>[c,eye-c])));
  const axes=[[1,0],[0,1]];
  for(const group of [p,h])for(const [k,u] of group.entries())for(const v of group.slice(k+1)){
    const x=v[1]-u[1],y=u[0]-v[0],m=Math.hypot(x,y);
    if(m>1e-9)axes.push([x/m,y/m]);
  }
  let gap=-Infinity,normal,base;
  for(const [a,b] of axes)for(const s of signs){
    const dot=([x,y])=>s*(a*x+b*y),top=Math.max(...h.map(dot));
    const margin=Math.min(...p.map(dot))-top;
    if(margin>gap){gap=margin;normal=[a*s,b*s];base=top;}
  }
  const center=b(0,0,0).map(prec);
  const v={center,inset:prec(inset),axisGap:prec(gap)};
  if(changes){
    assert(changes.length>0);
    const [u,w]=normal;let ink=Infinity;
    // Entire closed pixel square, including anti-aliased outlines.
    for(const {x,y} of changes)ink=Math.min(ink,x*u+y*w+Math.min(0,u)+Math.min(0,w)-base);
    v.inkGap=prec(ink);v.changed=changes.length;
  }
  return v;
}

const route=v=>v.trace.map(({render,...q})=>q);
function sameTrips(a,b){
  for(const key of ['test','query','eye','start','finish','margin','offset','iwer','errors','bad','plan'])eq(a[key],b[key],key);
  eq(route(a),route(b),'the visits used different inputs or produced different actions');
  const visits=v=>v.views.map(({label,step,head,rig,prompt})=>({label,step,head,rig,prompt}));
  eq(visits(a),visits(b));
  const served=(v,release)=>v.requests.map(r=>r.key===release.asset?'entry script':r.key).sort();
  eq(served(a,stickReturn),served(b,exitTrial));
}
function sameDraw(a,b){
  eq(a.edge,b.edge);eq(a.hide,b.hide);eq(a.rows,b.rows);eq(a.board,b.board);
  const A=a.words.at.prompt,B=b.words.at.prompt;
  // The front wall in H22 is axis aligned: only x may differ.
  eq({...B,x:A.x},A);eq([B.small,B.wall,B.fits],[1,'front',true]);
  eq(A.yaw,0);eq(a.hide.look,0);
  eq(a.words,{...b.words,at:{...b.words.at,prompt:A}});
  for(const [k,first] of a.draws.entries()){
    const second=b.draws[k];
    if(first.name==='way edge inside'){
      eq(first,second);eq(a.pairs[k],b.pairs[k]);
    }else{
      eq(first.name,'xr words prompt');
      const m=second.matrix.slice();m[12]=first.matrix[12];
      eq(first,{...second,matrix:m});eq(a.pairs[k].before,b.pairs[k].before);
    }
  }
  return prec(1000*(B.x-A.x));
}

export async function visits(dir,release,walk,root,path){
  const lab=await loadNight(dir,walk,release);
  try{
    const entries={};
    for(const h of hands)entries[h]=await audit(lab,root,h);
    const result1=result(release.game,hands.map(h=>entries[h].record));
    const bytes=read(path);eq(JSON.parse(bytes),result1);
    return {entries,groups:result1.groups,receipt:sha(bytes)};
  }finally{await lab.close();}
}

function compare(before,after){
  const {v:a,record:r}=before,{v:b,record:t}=after;
  sameTrips(a,b);
  for(const key of ['hand','light','device','inputs','commands','requests','steps','uses','plan','textures','negative'])eq(r[key],t[key],key);
  eq(a.served,stickReturn.js);eq(b.served,exitTrial.js);
  eq(r.uses,[307,442]);eq(r.commands,59);
  const outside=[],frames=[],hand=r.hand;
  for(const step of exposures){
    const A=at(a.views,step),B=at(b.views,step);
    const x=before.images.get(step),y=after.images.get(step);
    if(!inside.includes(step)){
      eq([A.stored,A.rgb],[B.stored,B.rgb]);assert(x.equals(y));outside.push([step,A.rgb]);continue;
    }
    const offset=sameDraw(A.render,B.render);
    const one=at(r.frames,step),two=at(t.frames,step);
    const strip=({eyes,...f})=>f;eq(strip(one),strip(two));
    const eyes=[];
    for(const i of [0,1]){
      function readout(view,img){
        const m=view.render,j=m.draws.findIndex(d=>d.eye===i&&d.name==='xr words prompt');
        const {bare,changes}=undoPrompt(img,i,m.pairs[j]);
        return {under:imageEye(bare,i),...fit(m.draws,m.board,i,changes)};
      }
      const {under:old,...first}=readout(A,x),{under:now,...second}=readout(B,y);
      assert(old.equals(now),'the picture itself changed before the text was drawn');
      const src=one.eyes[i],out=two.eyes[i];
      eq([src.full,src.bar,src.painted],[out.full,out.bar,out.painted]);
      eq(out.changed,0);
      eq(second.changed,out.bands.reduce((n,s)=>n+s.prompt,0));
      assert(first.inset>0&&second.inset>0&&second.axisGap>0&&second.inkGap>0,'not clear of silhouette');
      if(step===441)assert(first.axisGap<0&&src.bands.every(l=>l.pale>0));
      eyes.push({i,under:sha(now),first,second,opening:prec(out.openingPx)});
    }
    frames.push({step,offset,eyes});
  }
  eq(new Set(frames.map(t=>t.offset)).size,1);
  assert((hand==='left'?1:-1)*frames[0].offset>0);eq(outside.map(x=>x[0]),[307,496,526]);
  return {hand,trace:digest(route(a)),old:r.visit,trial:t.visit,offsetMM:frames[0].offset,outside,frames};
}

export async function paired(control,candidate,walk,base,trial,witness,ordinary){
  local(base,trial,witness,ordinary);
  const a=await visits(control,stickReturn,walk,base,witness);
  const b=await visits(candidate,exitTrial,walk,trial,ordinary);
  eq(a.groups.all,{views:60,touch:20,letters:18,both:16});
  eq(b.groups.all,{views:60,touch:0,letters:0,both:0});
  const matched=hands.map(h=>compare(a.entries[h],b.entries[h]));
  const all=matched.flatMap(h=>h.frames.flatMap(f=>f.eyes));
  const minima=Object.fromEntries(['axisGap','inkGap','opening','inset'].map(k=>[k,Math.min(...all.map(v=>k==='opening'?v.opening:v.second[k]))]));
  const summary={eyes:all.length,minima,offsets:matched.map(h=>h.offsetMM),outside:matched.reduce((n,h)=>n+h.outside.length,0)};
  eq(summary.eyes,60);assert(Object.values(minima).every(n=>n>0));
  const u=a.entries.left.v,v=b.entries.left.v;
  const z=structuredClone(v);at(z.trace,441).raw[0]+=.01;
  assert.throws(()=>sameTrips(u,z),assert.AssertionError);
  const x=at(u.views,441).render,y=at(v.views,441).render;
  for(const edit of [d=>d.words.at.prompt.wide-=.01,d=>d.draws[0].matrix[13]+=.01,d=>d.rows[1].text='']){
    const q=structuredClone(y);edit(q);assert.throws(()=>sameDraw(x,q),assert.AssertionError);
  }
  return {summary,record:{control:a.receipt,trial:b.receipt,summary,matched},original:a.entries,candidate:b.entries};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [control,candidate,walk,base,trial,witness,ordinary,mode,file,...rest]=process.argv.slice(2);
  eq(rest,[]);const {summary,record}=await paired(control,candidate,walk,base,trial,witness,ordinary);
  console.log('H22 matched eyes',JSON.stringify(summary));
  receipt(mode,file,record,'Two-handle comparison');
}
