// R768. Use the same two submitted lenses and R767's H21 mask.
// Tag the paper and the flexible hem only at their frontmost samples.
// This is geometry and depth, not game lighting or a headset recording.
// node tools/lib/foldout-sight.mjs left|right west|east walk|sprint hit|miss [ahead]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {sha,hash} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {seed,route,readout,label,trials} from './foldout-input.mjs';
import {foldout,spring,slot} from './foldout-object.mjs';
import {reader as original} from './pamphlet-sight.mjs';
import {tools,paint,parts} from './scuttle-scene.mjs';
import {capture} from './strips-depth.mjs';
import {id} from './riser-depth.mjs';
import {distances} from './parallax-depth.mjs';

const eq=assert.deepStrictEqual,eye=640,person=new Set(parts.map(k=>id[k]));
const M=()=>new T.Matrix4();
// R767's near-plane clipping, overlap and identical-world tests.
// A possible change in either direction gets the full room comparison.
function faces(lens,list){
  const clip=new T.Frustum().setFromProjectionMatrix(M().fromArray(lens.proj).multiply(M().fromArray(lens.view).invert()));
  return list.filter(f=>clip.intersectsBox(f.box)).flatMap(f=>f.faces);
}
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

const dye={rack:[209,136,72],frame:[60,183,149],map:[244,224,156],hem:[255,91,73]};
function marked(item,mesh){
  assert(item.g===mesh.geometry&&item.world.equals(mesh.matrixWorld));
  const groups=mesh.userData.parts,ink=[];
  for(const [i,p] of groups.entries()){
    const name=i<404?'rack':p.piece==='hem'?'hem':/^(room |map print|paper|map door|crease)/.test(p.piece)?'map':'frame';
    eq(ink.length,p.first/3);
    for(let j=0;j<p.count;j+=3)ink.push({tri:item.faces[ink.length].tri,name});
  }
  eq(ink.length,item.faces.length);return ink;
}

export async function reader(){
  const base=await original(),f=await tools(),painted=await paint();
  eq(painted.palette.other,'54657b');
  function sample(q,cache,arrival,edge,visit){
    const a=base.take(q,cache,arrival),stock=q.pool.api.copyAt('N28');
    const result=edge.draw(q,t=>{
      const rows=[];
      const shot=capture(f,t,(m,w,name,i)=>{
        const item=cache(m,w,name,i);
        if(m===q.pool.old[0]&&i===slot||m===t.mesh)rows.push(item);
        return item;
      },()=>a.pane,arrival);
      eq(rows.length,1);
      const [item]=rows;
      assert(shot.world.includes(item)&&item.g===t.mesh.geometry);
      eq([item.faces.length,item.g.index.count/3],[12854,12854]);
      const b={...shot,item};match(a,b);
      return visit(a,b,t);
    });
    eq(q.pool.api.copyAt('N28'),stock);return result;
  }
  function frame(t,s,n){
    const {b,session,mesh,contact}=t,images=[],marks=[];
    const pose=hash(s.actor.map(o=>o.world.elements)),ink=marked(s.item,mesh);
    for(const [e,lens] of s.lenses.entries()){
      const scan=f.readEye(s,e,n),{depth,out,mask}=scan;
      const pixels=n===eye?painted.eyePixels(scan):null,actor=Buffer.alloc(mask.length);
      const solo=distances(lens,ink,null,n),visible={rack:0,frame:0,map:0,hem:0},alone={...visible};
      for(let i=0;i<mask.length;i++){
        if(person.has(mask[i]))actor[i]=mask[i];
        const tag=solo.names[solo.owner[i]];
        if(!tag)continue;
        alone[tag]++;
        if(mask[i]===id.mask||mask[i]===id['way edge inside'])continue;
        assert(solo.depth[i]<=depth[i]);
        if(solo.depth[i]!==depth[i])continue;
        eq(mask[i],id.other);visible[tag]++;
        // Colour by part, retaining the depth shading in the diagnostic.
        if(pixels)for(let c=0;c<3;c++)pixels[i*3+c]=Math.min(255,Math.round(pixels[i*3+c]*dye[tag][c]/[84,101,123][c]));
      }
      eq(sha(mask),out.mask);
      if(s.pane)assert(out.opening&&out.count.mask);
      marks.push({...out,visible,alone,actor:sha(actor)});
      if(pixels)images.push(pixels);
    }
    const notes={step:b.steps,time:session.night.t,phase:b.phase,mode:session.night.C[2].mode,hand:t.hand,
      guard:[b.x,b.z],head:t.row.head,lenses:s.lenses,pose,band:s.pane?hash(s.pane):null,
      trial:true,age:t.age,contact,n,marks};
    return {notes,pixels:n===eye?painted.together(...images):null};
  }
  function compare(a,b,t,n=eye){
    const before=base.frame({...t,mesh:null},a,n),now=frame(t,b,n);
    for(const k of ['lenses','pose','head','step','band'])eq(before.notes[k],now.notes[k]);
    const info=o=>o.notes.marks.map(m=>[m.actor,m.through,m.count.head??0,m.count.jaw??0,m.opening]);
    eq(info(before),info(now),'changed actor mask at '+t.b.steps);
    return [before,now];
  }
  return {sample,compare,batches:base.batches};
}
export const summary=m=>[m.visible.rack,m.visible.frame,m.visible.map,m.visible.hem,m.through,
  m.count.head??0,m.count.ear0??0,m.count.ear1??0,m.opening,m.count['way edge inside']??0];

export async function sweep(hand,p){
  const pool=await prepare('N29',true),mesh=foldout(),view=await reader(),cache=view.batches();
  const edge=spring(mesh,pool.api.copyAt('N28').home);
  const {rows,mark}=route(p,hand),index=[],focus=[],fast=trials[p.key].run;
  const knock=mark.go+(fast?15:30),start=mark.go+(fast?14:28);
  let arrival=null;
  const record=await run(pool,rows,{seed,hand,each:edge.each,observe:q=>{
    const {b,session}=q,k=b.steps;
    if(k<mark.go-12||session.over)return;
    if(b.phase==='hidden'&&arrival===null)arrival=k;
    view.sample(q,cache,arrival,edge,(a,b,t)=>{
      const result=[0,1].map(e=>overlap(a,b,e)),c=t.contact;
      index.push([k,result,c.pressing,c.travel]);const r=k-mark.go;
      const risk=result.some(([,x,y])=>x+y>0);
      // Exact full-size evidence at first reach, sound and first drawn fall,
      // plus every possible actor change. All other overlaps still at 640.
      const full=risk||[start,knock,knock+1].includes(k);
      if(!full&&r%12!==0&&k!==mark.slide&&k!==arrival&&k!==mark.brake&&k!==3150&&k!==2985&&
        !(r<105&&r%6===0)&&!(k>=(arrival??Infinity)))return;
      const [old,now]=view.compare(a,b,t,full?eye:160);
      const value=now.notes.marks.map((m,e)=>[old.notes.marks[e].rack,...summary(m)]);
      focus.push([k,now.notes.n,c.pressing,now.notes.mode,value]);
    });
  }});
  const play=readout(record,p);
  eq(index[0][0],mark.go-12);eq(index.at(-1)[0],play.caught?play.steps-1:play.steps);
  const moments=focus.filter(([k])=>[start,knock,knock+1].includes(k));
  eq(moments.map(([k,n,c])=>[k,n,c]),[start,knock,knock+1].map(k=>[k,eye,p.hit]));
  const census=index.flatMap(([,m])=>m),sum=i=>census.reduce((v,row)=>v+row[i],0);
  const report={route:label(p),hand,frames:index.length,eyes:census.length,first:index[0][0],last:index.at(-1)[0],
    arrival,overlap:[sum(0),sum(1),sum(2)],inspected:focus.length,hi:focus.filter(v=>v[1]===eye).length,
    moments,full:play.seal,proof:hash([index,focus])};
  console.log('Sight',hash(report),JSON.stringify(report));
  console.log('Spots',JSON.stringify(focus.filter(([k])=>k<=mark.brake+15||k===mark.slide||k===arrival||
    k%30===0||k===3150||k===2985||k===3724)));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,dir,key,direct,axis,...args]=process.argv.slice(2);eq(args,[]);
  assert(['left','right'].includes(hand)&&['west','east'].includes(dir)&&['walk','sprint'].includes(key));
  assert(['hit','miss'].includes(direct)&&[undefined,'ahead'].includes(axis));
  await sweep(hand,{key,hit:direct==='hit',east:dir==='east',look:axis!=='ahead'});
}
