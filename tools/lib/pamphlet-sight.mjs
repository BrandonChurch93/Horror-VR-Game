// R767. Only camera depth at the replayed poses, never a relit game,
// an x-ray, the catch animation, the soft fade or a headset measurement.
// node tools/lib/pamphlet-sight.mjs left|right sprint|walk|late|later hit|miss [ahead]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {sha,hash,rules} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {seed,crossing} from './pamphlet-input.mjs';
import {stand,instead,slot} from './pamphlet-object.mjs';
import {outcome} from './pamphlet-check.mjs';
import {tools,paint,parts} from './scuttle-scene.mjs';
import {capture} from './strips-depth.mjs';
import {id} from './riser-depth.mjs';
import {distances} from './parallax-depth.mjs';

const eq=assert.deepStrictEqual,eye=640,person=new Set(parts.map(k=>id[k]));
const V=(...p)=>new T.Vector3(...p),M=()=>new T.Matrix4();

// The pad-only test has no compositor. Rebuild its H21 shell using
// the game's makeHide, in a second scene, and measure its actual two
// centre triangles. The guard never gets an unmasked view from hiding.
function slit(){
  let hide;
  return q=>{
    if(q.b.phase!=='hidden'||q.session.over)return null;
    const {pool,h}=q;
    eq([h.code,h.i,h.eye,q.b.hidden],['H21',20,1.62,20]);
    hide??=pool.api.makeHide({scene:new T.Scene(),view:()=>({...rules.stage.hide,upright:false,fov:rules.hand.fov})});
    hide.frame({spot:h,eye:h.eye});
    const {mesh:m,state:s}=hide;m.updateMatrixWorld(true);
    eq([m.visible,m.renderOrder,m.material.depthTest,m.material.depthWrite],[true,997,false,false]);
    eq([s.on,s.i,s.look,s.byBand,s.dim,s.side,s.corner],[true,20,Math.PI/2,true,.25,null,null]);
    eq([s.place,s.at],[[33.4,1.62,35.85],[32.9,1.62,35.85]]);
    const g=m.geometry,ix=Array.from(g.index.array.slice(72,78));
    eq(ix,[14,15,20,15,21,20]);
    const v=ix.map(i=>{
      assert(Math.abs(g.attributes.color.getW(i)-s.dim)<1e-6);
      return m.getVertexPosition(i,V()).applyMatrix4(m.matrixWorld);
    });
    for(const [j,x,y] of [[0,-s.left,-s.under],[1,s.right,-s.under],[2,-s.left,s.over],[4,s.right,s.over]])
      assert(v[j].distanceTo(V(...s.at).add(V(0,y,-x)))<2e-6);
    const tri=[v.slice(0,3),v.slice(3)];
    return [...tri,...tri.map(t=>t.slice().reverse())].map(tri=>({name:'pane',tri}));
  };
}
function faces(lens,list){
  const clip=new T.Frustum().setFromProjectionMatrix(M().fromArray(lens.proj).multiply(M().fromArray(lens.view).invert()));
  return list.filter(f=>clip.intersectsBox(f.box)).flatMap(f=>f.faces);
}
export async function reader(){
  const f=await tools(),painted=await paint(),opening=slit();
  eq(painted.palette.other,'54657b');
  function take(q,cache,arrival){
    const items=[];
    const shot=capture(f,q,(m,w,name,i)=>{
      const o=cache(m,w,name,i);
      if((m===q.pool.old[0]&&i===slot)||m===q.mesh)items.push(o);
      return o;
    },opening,arrival);
    eq(items.length,1);const [item]=items;
    eq(item.faces.length,q.mesh?10514:200);assert(shot.world.includes(item));
    return {...shot,item};
  }
  function frame(q,shot,n=eye){
    const {b,session}=q,images=[],marks=[],pose=hash(shot.actor.map(o=>o.world.elements));
    for(const [e,lens] of shot.lenses.entries()){
      const scan=f.readEye(shot,e,n),{depth,out,mask}=scan;
      const pixel=n===eye?painted.eyePixels(scan):null,actor=Buffer.alloc(mask.length);
      const t=faces(lens,[shot.item]),solo=t.length?distances(lens,t,null,n):null;
      let projected=0,seen=0;
      for(let i=0;i<mask.length;i++){
        if(person.has(mask[i]))actor[i]=mask[i];
        if(!solo?.owner[i])continue;
        projected++;
        if(mask[i]===id.mask||mask[i]===id['way edge inside'])continue;
        assert(solo.depth[i]<=depth[i]);
        if(solo.depth[i]!==depth[i])continue;
        eq(mask[i],id.other);seen++;
        // One amber silhouette for the stand only. No ink through
        // the shell, grip, actor, glove, wall or bench.
        if(pixel)for(let c=0;c<3;c++)pixel[i*3+c]=Math.min(255,Math.round(pixel[i*3+c]*[214,132,70][c]/[84,101,123][c]));
      }
      eq(sha(mask),out.mask);
      if(shot.pane)assert(out.opening&&out.count.mask);
      marks.push({...out,projectedRack:projected,rack:seen,actor:sha(actor)});
      if(pixel)images.push(pixel);
    }
    const notes={step:b.steps,time:session.night.t,phase:b.phase,mode:session.night.C[2].mode,hand:q.hand,
      guard:[b.x,b.z],head:q.row.head,lenses:shot.lenses,pose,band:shot.pane?hash(shot.pane):null,
      trial:!!q.mesh,age:q.age??null,n,marks};
    return {notes,pixels:n===eye?painted.together(...images):null};
  }
  return {take,frame,batches:f.batches};
}

// Test for new occlusion at every sampled instant, not just the ones
// on the sheets. Where the actor and object do not overlap, the other
// triangles have exactly the same order. Resolve the full room on any
// possible loss or gain, and at selected poses for the picture counts.
function overlap(a,b,e){
  const lens=a.lenses[e],figure=faces(lens,a.actor);
  const items=[a,b].map(s=>faces(lens,[s.item]));
  if(!figure.length||items.every(t=>!t.length))return [0,0,0];
  const actor=distances(lens,figure,null,eye);
  const [x,y,X,Y]=actor.bounds;
  if(X<x||Y<y)return [0,0,0];
  const [u,v]=items.map(t=>t.length?distances(lens,t,actor.bounds,eye).depth:null);
  let same=0,loss=0,gain=0;
  for(let j=y;j<=Y;j++)for(let i=j*eye+x;i<=j*eye+X;i++){
    const d=actor.depth[i],old=u?.[i]??0,test=v?.[i]??0;
    if(!d||(!old&&!test))continue;
    if(d>old&&d<=test)loss++;
    else if(d<=old&&d>test)gain++;
    else same++;
  }
  return [same,loss,gain];
}
function match(a,b){
  eq([a.lenses,a.pane],[b.lenses,b.pane]);
  const others=s=>s.world.filter(w=>w!==s.item).concat(s.actor,s.grip);
  const x=others(a),y=others(b);eq(x.length,y.length);
  for(const [i,w] of x.entries()){
    const v=y[i];if(w===v)continue;
    assert(v.g===w.g&&v.name===w.name&&v.world.equals(w.world));eq(v.faces,w.faces);
  }
}
export function compare(view,cache,q,mesh,arrival,n=eye){
  const before=view.take(q,cache,arrival),a=view.frame(q,before,n);
  const b=instead(q,mesh,t=>{
    const after=view.take(t,cache,arrival);match(before,after);
    return view.frame(t,after,n);
  });
  const info=o=>o.notes.marks.map(m=>[m.actor,m.through,m.count.head??0,m.count.jaw??0,m.opening]);
  eq(info(a),info(b),'actor mask changed at '+q.b.steps);
  return [a,b];
}
export async function sweep(hand,key,hit,look=true){
  const pool=await prepare('N29',true),mesh=stand(),view=await reader(),cache=view.batches();
  const {rows,mark}=crossing(key,hit,{hand,look}),index=[],focus=[];
  let arrival=null;
  const record=await run(pool,rows,{seed,hand,observe:q=>{
    const {b,session}=q,k=b.steps;
    if(k<mark.go-12||session.over)return;
    if(b.phase==='hidden'&&arrival===null)arrival=k;
    const a=view.take(q,cache,arrival);
    const result=instead(q,mesh,t=>{
      const b=view.take(t,cache,arrival);match(a,b);
      return [0,1].map(e=>overlap(a,b,e));
    });
    index.push([k,result]);const r=k-mark.go;
    const risk=result.some(([,x,y])=>x+y>0);
    if(!risk&&r%12!==0&&k!==mark.slide&&k!==arrival&&k!==mark.brake&&k!==3150&&k!==2985&&
      !(r<105&&r%6===0)&&!(k>=(arrival??Infinity)))return;
    const [old,now]=compare(view,cache,q,mesh,arrival,risk?eye:160);
    const value=now.notes.marks.map((m,e)=>[old.notes.marks[e].rack,m.rack,m.through,m.count.head??0,m.count['way edge inside']??0]);
    focus.push([k,now.notes.n,now.notes.mode,value]);
  }});
  const play=outcome(record,{key,hit,look});
  eq(index[0][0],mark.go-12);eq(index.at(-1)[0],play.caught?play.steps-1:play.steps);
  const census=index.flatMap(([,m])=>m),sum=i=>census.reduce((v,row)=>v+row[i],0);
  const report={key,hit,look,hand,frames:index.length,eyes:census.length,first:index[0][0],last:index.at(-1)[0],
    arrival,overlap:[sum(0),sum(1),sum(2)],inspected:focus.length,full:play.seal,proof:hash([index,focus])};
  console.log('Sight',hash(report),JSON.stringify(report));
  console.log('Spots',JSON.stringify(focus.filter(([k,,mode,v])=>k<=mark.brake+70||k===mark.slide||k===arrival||
    k%15===0||v.some(r=>r[2])||k===3150||k===2985)));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [side,key,direct,axis,...args]=process.argv.slice(2);eq(args,[]);
  assert(['left','right'].includes(side)&&['hit','miss'].includes(direct)&&[undefined,'ahead'].includes(axis));
  await sweep(side,key,direct==='hit',axis!=='ahead');
}
