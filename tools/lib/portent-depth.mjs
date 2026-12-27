// R776. Look for the first surviving sample of the approaching Listener.
// node tools/lib/portent-depth.mjs left window glance straight
// node tools/lib/portent-depth.mjs right late back quiet
// Geometry only. No through-wall outlines, fake HUD or camera correction.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {Matrix4,Frustum,Box3} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {distances} from './parallax-depth.mjs';
import {lab,play} from './matins-room.mjs';
import {stereo,mark} from './matins-depth.mjs';
import {recipe,start,cue,leave} from './portent-input.mjs';
const eq=assert.deepStrictEqual,N=640;

// Read the identical batches that feed the full unculled comparison.
// The extra exports do not modify the earlier test or the game.
async function readers(){
  const url=new URL('./redial-depth.mjs?portent',import.meta.url),source=readFileSync(url,'utf8');
  eq(sha(source),'f46f5863284482a0c7223ccd28eb263962b67dcdbe7d7c18371f0f2b2aa6cb5b');
  const hook='let a;export function initialize(x){a=x}export function load(u,c,n){return u===a.url?{format:"module",shortCircuit:true,source:a.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:url.href,code:source+'\nexport {snapshot,batches};'}});
  return import(url.href);
}
// Keep face order; only skip blocks entirely outside the rays through
// the padded pixel rectangle. Bound the far plane by the farthest
// vertex of the creature. No lower bound except the game's near plane.
function narrow(){
  const groups=new WeakMap(),V=new Matrix4(),P=new Matrix4(),clip=new Frustum();
  function blocks(item){
    if(groups.has(item))return groups.get(item);
    const out=[];
    for(let i=0;i<item.faces.length;i+=32){
      const a=item.faces.slice(i,i+32),box=new Box3();
      for(const f of a)for(const p of f.tri)box.expandByPoint(p);
      out.push({box,a});
    }
    groups.set(item,out);return out;
  }
  return (raw,eye)=>{
    const actors=raw.actor.flatMap(b=>b.faces);
    const a=distances(eye,actors),[x,y,r,b]=a.bounds;
    if(x>r||y>b)return [0,0,0,0,0];
    const p=eye.proj,n=p[14]/(p[10]-1);
    V.fromArray(eye.view).invert();
    let far=n;
    for(const f of actors)for(const v of f.tri)far=Math.max(far,-v.clone().applyMatrix4(V).z);
    const span=t=>n*(2*t/N-1);
    P.makePerspective(span(x-1),span(r+2),-span(y-1),-span(b+2),n,far+.01);
    clip.setFromProjectionMatrix(P.multiply(V));
    const faces=[];
    for(const item of raw.world)if(clip.intersectsBox(item.box)){
      if(item.faces.length<128)faces.push(...item.faces);
      else for(const g of blocks(item))if(clip.intersectsBox(g.box))faces.push(...g.a);
    }
    const scene=distances(eye,faces,a.bounds);
    let projected=0,seen=0,heads=0,ears=0,jaws=0;
    for(let v=y;v<=b;v++)for(let u=x;u<=r;u++){
      const i=N*v+u;
      if(!a.owner[i])continue;
      projected++;
      if(a.depth[i]<=scene.depth[i])continue;
      seen++;
      const part=a.names[a.owner[i]];
      if(part==='head')heads++;if(part.startsWith('ear'))ears++;if(part==='jaw')jaws++;
    }
    return [projected,seen,heads,ears,jaws];
  };
}
export const counts=d=>d.marks.map(m=>[m.projected,m.visible,m.seen.head??0,
  (m.seen.ear0??0)+(m.seen.ear1??0),m.seen.jaw??0]);
export function summary(rows){
  const first=[],peak=[],ranges=[];
  for(const i of [0,1])for(const j of [1,2]){
    let top=null,last=false,end=null;
    const spans=[];
    for(const [s,...v] of rows){
      const n=v[i][j];
      if(!top||n>top[1])top=[s,n];
      if(!!n!==last){if(n)spans.push([s]);else spans.at(-1).push(end);}
      end=s;last=!!n;
    }
    if(last)spans.at(-1).push(end);
    first.push(spans[0]?.[0]??null);peak.push(top);ranges.push(spans);
  }
  return {first,peak,ranges};
}
export async function scan(f,hand,key,from=cue){
  const p=recipe(hand,key),{snapshot,batches}=await readers(),batch=batches(),sample=narrow();
  const rows=[],measure=(await stereo())(),checked=[],seen=new Set();
  let continuous=cue-1;
  const r=await play(f,p,ctx=>{
    const {k,phase,elapsed,state:s}=ctx;
    if(k<from||k>42010||phase==='caught'&&elapsed>12||!['night','caught'].includes(phase))return;
    if(k>=cue&&(phase==='night'||!elapsed))eq(k,++continuous);
    const id=mark(ctx),raw=snapshot(ctx,batch,false);
    eq([raw.overlay.length,raw.pane,raw.grip.length,s.veil.dark],[0,null,0,0]);
    const v=raw.lenses.map(eye=>sample(raw,eye));
    const gained=[];
    for(let i=0;i<2;i++)for(const j of [1,2]){
      const name=i+':'+j;
      if(v[i][j]&&!seen.has(name)){gained.push(name);seen.add(name);}
    }
    if(gained.length||[cue,leave,41955].includes(k)&&phase==='night'||id==='c0'){
      const {notes:d}=measure(ctx,key);
      eq(counts(d),v,id);
      checked.push([id,v,hash(d)]);
      console.log('Cross',hand,key,id,gained.join(','),JSON.stringify(v),d.distance,d.yaw);
    }
    rows.push([id,...v]);
  });
  eq(continuous,Math.min(r.stop,42010));
  eq(rows[0][0],String(from));
  const independent=rows.filter(([m])=>+m>=cue&&+m<=leave);
  eq(independent.length,leave-cue+1);
  const full=summary(rows),before=summary(independent);
  const result={hand,key,from,stop:r.stop,finish:r.finish,total:rows.length,full,before,
    checked:checked.length,proof:hash(checked),measurements:hash(rows),replay:hash(r),rules:r.rules,next:r.next};
  console.log('Sweep',JSON.stringify(result));
  return {result,rows,r};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...keys]=process.argv.slice(2),f=await lab(),all=[];
  for(const key of keys){
    const v=await scan(f,hand,key,key==='late'?start:cue);
    all.push(v.result);
  }
  console.log('Swept',all.length,hash(all));
}
