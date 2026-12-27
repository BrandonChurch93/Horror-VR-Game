// R755. Do the drawers or tools cover the Listener? Check both eyes
// throughout the run, using the same lenses and depth rules as R754.
// node tools/lib/castor-sight.mjs left|right [run|break|before|after]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,sha} from './listener-walk.mjs';
import {tools,paint,parts} from './scuttle-scene.mjs';
import {id} from './riser-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {museum} from './strips-route.mjs';
import {play} from './strips-check.mjs';
import {slot,fittings} from './castor-clearance.mjs';
import {trolley,instead} from './castor-object.mjs';
import {keys} from './castor-check.mjs';

const eq=assert.deepStrictEqual,eye=640;
const here=new Set(parts.map(k=>id[k]));
const V=(...p)=>new T.Vector3(...p),M=()=>new T.Matrix4();
function cameras({row,rig}){
  const at=V().fromArray(row.head),head=new T.Quaternion().fromArray(row.head,3);
  return ['left','right'].map((name,i)=>{
    const c=new T.PerspectiveCamera(90,1,.05,140);c.name=name;
    c.viewport=new T.Vector4(i*eye,0,eye,eye);
    c.position.set(i?.0315:-.0315,0,0).applyQuaternion(head).add(at).applyMatrix4(rig.matrixWorld);
    c.quaternion.multiplyQuaternions(rig.quaternion,head);c.updateMatrixWorld(true);
    return c;
  });
}

// Isolate only the active instance, not the entire clang batch.
function scene(f,q,cache,fit){
  eq([q.b.phase,q.hide.state.on,q.way.state().inner],['free',false,null]);
  const live={scene:q.scene,rig:q.actors.rigs[2],cameras:cameras(q),
    state:{hide:{on:false},way:{inner:false}}};
  const objects=[];
  const s=f.snapshot(live,(m,w,name,i)=>{
    const entry=cache(m,w,name,i);
    if((m===fit.pail&&i===slot)||m===q.mesh)objects.push(entry);
    return entry;
  });
  eq(objects.length,1);
  const [object]=objects;
  assert(s.world.includes(object));eq(object.faces.length,q.mesh?14936:624);
  return {...s,object};
}
function faces(lens){
  const matrix=M().fromArray(lens.proj).multiply(M().fromArray(lens.view).invert());
  const clip=new T.Frustum().setFromProjectionMatrix(matrix);
  return list=>list.filter(f=>clip.intersectsBox(f.box)).flatMap(f=>f.faces);
}
function solo(lens,object){
  const triangles=faces(lens)([object]);
  return triangles.length?distances(lens,triangles,null,eye):null;
}
const ink=[224,145,67];
export async function sight(){
  const f=await tools(),{eyePixels,together,palette}=await paint();
  eq(palette.other,'54657b');
  function frame(q,cache,fit){
    const shot=scene(f,q,cache,fit),images=[],marks=[];
    for(const [e,lens] of shot.lenses.entries()){
      const data=f.readEye(shot,e,eye),{mask,out,depth}=data;
      const rgb=eyePixels(data),item=solo(lens,shot.object),actor=Buffer.alloc(mask.length);
      let projected=0,seen=0;
      for(let i=0;i<mask.length;i++){
        if(here.has(mask[i]))actor[i]=mask[i];
        if(!item?.owner[i])continue;
        projected++;assert(item.depth[i]<=depth[i]);
        if(item.depth[i]!==depth[i])continue;
        eq(mask[i],id.other);seen++;
        // Amber identifies N6 only where it is the nearest surface.
        // The Listener retains all the original, separate part colours.
        for(let j=0;j<3;j++)rgb[3*i+j]=Math.min(255,Math.round(rgb[3*i+j]*ink[j]/[84,101,123][j]));
      }
      eq(sha(mask),out.mask);
      marks.push({...out,object:{projected,seen},actor:sha(actor)});images.push(rgb);
    }
    const {b,session}=q;
    const notes={step:b.steps,time:session.night.t,mode:session.night.C[2].mode,trial:!!q.mesh,
      guard:[b.x,b.z],head:q.row.head,lenses:shot.lenses,pose:hash(shot.actor.map(a=>a.world.elements)),marks};
    return {notes,pixels:together(...images)};
  }
  return {batches:f.batches,frame,sample:(q,c,fit)=>scene(f,q,c,fit)};
}

// Each view here uses one unchanged background for both objects. Test
// every sample at which either object can be in front of the actor.
// A head behind a booth wall cannot be an additional loss to the cart.
function compare(a,b,e){
  const lens=a.lenses[e],clip=faces(lens),p=solo(lens,a.object),t=solo(lens,b.object);
  const actor=distances(lens,clip(a.actor),null,eye);
  const mask=new Uint8Array(eye*eye);
  let projected=0,old=0,cart=0,over=0,loss=0,gain=0,visible=0,x=0,y=0;
  // Nothing outside the two projections can be lost. Only pay for
  // the rest of the room when the two silhouettes might overlap.
  const scene=p||t?distances(lens,clip(a.world.filter(o=>o!==a.object)),null,eye):null;
  for(let i=0;i<mask.length;i++){
    const d=actor.depth[i],base=scene?.depth[i]??0;
    const u=p?.depth[i]??0,v=t?.depth[i]??0;
    if(u&&u>=Math.max(base,d))old++;
    if(v&&v>=Math.max(base,d))cart++;
    if(!d)continue;
    projected++;
    if(!u&&!v)continue;
    over++;if(d<=base)continue;
    const before=d>u,after=d>v;
    if(before&&!after)loss++;
    if(after&&!before)gain++;
    mask[i]=1+Number(before)*2+Number(after)*4;
    if(d>u&&d>v)visible++;
    if(u>=d)x++;if(v>=d)y++;
  }
  return {projected,old,cart,over,visible,x,y,loss,gain,where:over?sha(mask):null};
}
const focus=q=>q.notes.marks.map(m=>[m.object.seen,m.through,m.count.head??0,
  m.count.ear0??0,m.count.ear1??0,m.count.jaw??0]);
export async function scan(hand='left',key='run'){
  eq(keys.includes(key),true);assert(['left','right'].includes(hand));
  const pool=await museum(),view=await sight(),fit=fittings(pool),cache=view.batches(),model=trolley();
  let first=0;
  const list=[],draws=[];
  const {info}=await play(pool,key,hand,false,(q,p)=>{
    const k=q.b.steps;
    if(k<p.marks.free||k>p.marks.door+60)return;
    if(!first)first=k;
    eq(k,first+list.length);
    const a=view.sample(q,cache,fit);
    const b=instead(q,model,t=>view.sample(t,cache,fit));
    eq(a.lenses,b.lenses);
    const other=s=>s.world.filter(o=>o!==s.object);
    const still=other(a),held=other(b);eq(still.length,held.length);
    for(const [j,v] of still.entries()){
      const w=held[j];eq(v.name,w.name);assert(v.world.equals(w.world)&&v.g===w.g);
      if(v!==w)eq(v.faces,w.faces);
    }
    for(const [j,v] of a.actor.entries())assert(v.g===b.actor[j].g&&v.world.equals(b.actor[j].world));
    const check=[0,1].map(e=>compare(a,b,e));
    list.push({k,check});
    if((k-first)%8===0||[4425,4433,4441,4462,4471,4651,4666,4725,4726].includes(k)){
      const s=view.frame(q,cache,fit),t=instead(q,model,r=>view.frame(r,cache,fit));
      for(const [j,v] of check.entries()){
        eq([v.old,v.cart],[s.notes.marks[j].object.seen,t.notes.marks[j].object.seen]);
        eq(s.notes.marks[j].through-v.loss+v.gain,t.notes.marks[j].through);
        if(!v.loss&&!v.gain)eq(s.notes.marks[j].actor,t.notes.marks[j].actor);
      }
      draws.push([k,focus(s),focus(t)]);
      console.log('Look',k,JSON.stringify([focus(s),focus(t)]));
    }
  });
  eq(first,info.free);
  const sum=k=>list.map(t=>t.check).flat().reduce((a,v)=>a+v[k],0);
  const active=key=>[0,1].map(e=>{
    const choices=list.filter(v=>v.check[e][key]>0),s=choices.map(t=>t.check[e][key]);
    return [choices.length,choices[0]?.k??null,choices.at(-1)?.k??null,Math.max(0,...s)];
  });
  const stock=active('old'),trial=active('cart');
  const stats={first,last:list.at(-1).k,frames:list.length,stock,trial,over:sum('over'),
    hidden:sum('y'),loss:sum('loss'),gain:sum('gain'),full:info.full,proof:hash({list,draws})};
  console.log('Sweep',hand,key,hash(stats),JSON.stringify(stats));return stats;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,key,...more]=process.argv.slice(2);eq(more,[]);await scan(hand,key);
}
