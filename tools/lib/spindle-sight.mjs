// R765. Compare categorical masks, not just pixel counts. Same chase
// and eyes; no lighting, text, transparency or performance claims.
// node tools/lib/spindle-sight.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {prepare} from './tins-route.mjs';
import {sight} from './alms-plates.mjs';
import {mount as old} from './alms-object.mjs';
import {mount} from './spindle-object.mjs';
import {id} from './riser-depth.mjs';
import {parts} from './scuttle-scene.mjs';

const eq=assert.deepStrictEqual;
const cast=new Map(parts.map(p=>[id[p],p]));
eq([...cast.keys()],[1,2,3,4,5,6,7,8,9]);

function delta(a,b){
  eq([a.length,b.length],[640*640,640*640]);
  const lost={},gained={};
  for(let j=0;j<a.length;j++){
    if(a[j]===b[j])continue;
    const x=cast.get(a[j]),y=cast.get(b[j]);
    if(!x&&!y)continue;
    // A changed prop may hide or reveal an actor sample, but may
    // not replace one anatomical feature by a different one.
    assert(!(x&&y));
    const bucket=x?lost:gained,key=x||y;
    bucket[key]=(bucket[key]??0)+1;
  }
  return {lost,gained};
}

export async function compare(install=mount){
  const pool=await prepare('N29',true),saved=new Map(),rows=[];
  const a=await sight(pool,new Map(),old,(kind,t,eyes)=>{
    const key=kind+t;
    assert(!saved.has(key));eq(eyes.length,2);
    saved.set(key,eyes);
  });
  eq(hash(a),'d4710c6c406a2b0d288b7aebaaf96748806ac8c935a7f50f2ba5c75308cd1220');
  eq(saved.size,48);
  const b=await sight(pool,new Map(),install,(kind,t,eyes)=>{
    const key=kind+t,prior=saved.get(key);
    eq(eyes.length,2);assert(saved.delete(key));
    for(const [e,next] of eyes.entries()){
      const ref=prior[e];
      rows.push({kind,t,e,from:sha(ref),to:sha(next),...delta(ref,next)});
    }
  });
  eq(saved.size,0);eq(rows.length,96);
  const sum=p=>Object.values(p).reduce((s,n)=>s+n,0);
  for(const k of Object.keys(a)){
    const {frames:f,...before}=a[k],{frames:g,...after}=b[k];
    eq(before,after);
    for(const [j,frame] of f.entries()){
      const {eyes:left,...m}=frame,{eyes:right,...n}=g[j];eq(m,n);
      for(const [e,x] of left.entries()){
        const y=right[e],r=rows.find(r=>r.kind===k&&r.t===m.step&&r.e===e);
        eq([r.from,r.to],[x.mask,y.mask]);
        eq(y.through-x.through,sum(r.gained)-sum(r.lost));
        eq([x.head,x.covered,x.projected,x.beyond],[y.head,y.covered,y.projected,y.beyond]);
        eq([r.lost.head,r.gained.head],[undefined,undefined]);
        if(sum(r.gained)+sum(r.lost))console.log('Change',k,r.t,r.e,JSON.stringify([r.lost,r.gained]));
      }
    }
  }
  const result={before:hash(a),after:hash(b),rows};
  console.log('Comparison',hash(result),rows.length);
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await compare();
