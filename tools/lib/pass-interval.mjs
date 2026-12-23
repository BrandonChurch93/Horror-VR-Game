// R643. Numerical control: step the *recorded intents* through the real
// session and animator. Verify the two browser roots at fixed-clock alpha 0.
// Also check .5 and 1, where neither an RGB image nor a live row is claimed.
// Run only on an isolated proposal, never import a trial in the game.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve,join} from 'node:path';
import {readFileSync as read} from 'node:fs';
import {Box3,Matrix4,Vector3} from 'three';
import {local} from './pass-pair.mjs';
import {scene,poses,triangles,contact} from './pass-room.mjs';
import {hash,sha,rules,nav,map} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const spans=steps=>steps.reduce((list,k)=>{
  if(list.length&&list.at(-1)[1]===k-1)list.at(-1)[1]=k;
  else list.push([k,k]);return list;
},[]);
function empty(){
  return {poses:0,roots:[],minY:0,wood:[],tent:[],other:[],guard:[],n16:[],pairs:0,parts:{},moved:[]};
}
function check(out,k,drawn,matrices,env,guard){
  const {models,room,gauntlet}=env;
  const faces=models.flatMap((m,j)=>triangles(m,new Matrix4().fromArray(matrices[j]),j));
  eq(faces.length,448);const b=new Box3();
  for(const f of faces)b.union(f.box);
  out.poses++;out.roots.push([k,...drawn]);
  out.minY=Math.min(b.min.y,out.minY);
  if(b.intersectsBox(guard)&&faces.some(f=>guard.intersectsTriangle(f.t)))out.guard.push(k);
  const possible=arr=>arr.filter(q=>b.intersectsBox(q.box)&&b.intersectsTriangle(q.t));
  const seen=new Set();
  const compare=(a,set,prop)=>{
    for(const q of set){
      if(!a.box.intersectsBox(q.box)||!a.box.intersectsTriangle(q.t)||!contact(a.t,q.t))continue;
      if(prop){
        seen.add('n16');out.pairs++;out.parts[a.name]=(out.parts[a.name]??0)+1;
      }else{
        const tent=q.name==='armour_plaster'&&q.box.min.x>=12.99999&&q.box.max.x<=16.20001&&
                   q.box.min.z>=26.39999&&q.box.max.z<=29.60001;
        seen.add(tent?'tent':q.name==='armour_wood'?'wood':'other');
      }
    }
  };
  const near=possible(room),item=possible(gauntlet);
  if(near.length||item.length)for(const a of faces){compare(a,near,false);compare(a,item,true);}
  for(const id of seen)out[id].push(k);
}
function compact({roots,moved,wood,tent,other,n16,guard,...counts}){
  eq(counts.poses,731);
  return {...counts,roots:hash(roots),moved:spans(moved),wood:spans(wood),tent:spans(tent),other:spans(other),
    guard:spans(guard),touching:guard.length,n16:spans(n16),steps:n16.length};
}
export function sweep(env,base,trial,makeAside){
  const alphas=[0,.5,1],frames=alphas.map(()=>[empty(),empty()]);
  const observed=trial?new Map(trial.log.filter(r=>r.now?.figure?.space).map(r=>[r.k,r.now.figure])):null;
  let compared=0,maxShift=0,maxRate=0,previous;
  const trace=poses(base,({session,body,rig,root,meshes})=>{
    const aside=makeAside({nav,body,map,rules});aside.reset();
    return (k,at,actual)=>{
      aside.step(at[2],false);
      if(k<2710)return;
      const {x,z,eye}=body.state,r=rules.hand.body;
      const guard=new Box3(new Vector3(x-r,0,z-r),new Vector3(x+r,eye,z+r));
      for(const [i,alpha] of alphas.entries()){
        const drawn=[0,1,2].map(j=>session.creature(j,alpha));
        const [ax,az]=aside.at(alpha);
        if(!alpha){
          if(previous)maxRate=Math.max(maxRate,Math.hypot(ax-previous[0],az-previous[1])*60);
          previous=[ax,az];maxShift=Math.max(maxShift,Math.hypot(ax,az));
          if(actual)compared++;
        }
        for(const j of [0,1]){
          const v=frames[i][j];
          if(j){
            drawn[2].x+=ax;drawn[2].z+=az;
            if(ax||az)v.moved.push(k);
          }
          rig.place(drawn);root.updateMatrixWorld(true);
          const shape=meshes.map(m=>m.matrixWorld.toArray()),pose=root.matrixWorld.toArray();
          if(!alpha&&actual&&(!j||observed)){
            const live=j?observed.get(k):actual;
            const near=(a,b)=>assert(Math.abs(a-b)<1e-8,'live root/shape disagreement '+k+' / '+a+' vs '+b);
            pose.forEach((u,n)=>near(u,live.root[n]));
            if(live.space.shape)shape.flat().forEach((u,n)=>near(u,live.space.shape.flat()[n]));
          }
          check(v,k,pose,shape,env,guard);
        }
      }
    };
  });
  eq(compared,trace.size);if(observed)eq(compared,observed.size);
  const samples=frames.map(([a,b],i)=>{
    const first=b.moved[0],last=b.moved.at(-1);
    assert(first&&last);eq(a.minY,b.minY);
    const active=k=>k>=first&&k<=last;
    const detail=['wood','tent','other','guard','n16'].map(key=>{
      const additions=b[key].filter(k=>!a[key].includes(k));
      return [key,b[key].filter(active).length,spans(additions)];
    });
    const sameOutside=v=>v.roots.filter(([k])=>!active(k));
    eq(sameOutside(a),sameOutside(b));
    const obs={alpha:alphas[i],base:compact(a),trial:compact(b),active:[first,last],detail};
    console.log('Contact sweep',JSON.stringify(obs));return obs;
  });
  const summary={compared,both:!!observed,maxShift,maxRate,samples:hash(samples)};
  console.log('Interval',JSON.stringify(summary));return {samples,summary};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,trial,pin,...extra]=process.argv.slice(2);eq(extra,[]);
  const src=resolve(trial,'src/game/aside.js');eq(sha(read(src)),pin);
  const [a,b]=local(dir);eq(a.v.ticks,b.v.ticks);
  const main=pin==='0a031ca4dadf256c34a4467dbc75124a7430a76ebe84065ab758e84f1fb5cba6';
  const {makeAside}=await import(pathToFileURL(src));
  const env=await scene(join(dir,'trial490'));
  const {samples,summary}=sweep(env,a.v,main?b.v:null,makeAside);
  if(main){
    for(const s of samples){eq(s.base.steps,0);assert(s.trial.steps>0);}
    eq(samples[2].trial.n16,[[3039,3043],[3382,3384],[3408,3415]]);
    eq(samples[2].trial.pairs,1951);
    console.log('Confirmed rejection A',summary.samples);
  }else{
    for(const t of samples)for(const [,inside,added] of t.detail)eq([inside,added],[0,[]]);
    assert(summary.maxRate<=2.5+1e-9&&summary.maxShift<=1.1+1e-10);
    console.log('No new contacts at sampled fractions',summary.samples);
  }
}
