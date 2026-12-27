// R783. Depth of the office furniture, hands and Listener during the
// actual input replay. No lighting, prompts, fades or catch animation.
// node tools/lib/swivel-sight.mjs left|right brush|clear|sneak|early
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {sha,hash} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {seed,crossing,tests} from './swivel-input.mjs';
import {chair,instead,slot} from './swivel-object.mjs';
import {outcome} from './swivel-check.mjs';
import {tools,paint,parts} from './scuttle-scene.mjs';
import {capture} from './strips-depth.mjs';
import {id} from './riser-depth.mjs';
import {distances} from './parallax-depth.mjs';

const eq=assert.deepStrictEqual,eye=640,person=new Set(parts.map(k=>id[k])),M=()=>new T.Matrix4();
function faces(lens,list){
  const clip=new T.Frustum().setFromProjectionMatrix(M().fromArray(lens.proj).multiply(M().fromArray(lens.view).invert()));
  return list.filter(f=>clip.intersectsBox(f.box)).flatMap(f=>f.faces);
}
export async function reader(){
  const f=await tools(),painted=await paint();
  eq(painted.palette.other,'54657b');
  function take(q,cache){
    const items=[];
    eq(q.b.phase,'free');assert(!q.session.over);
    const shot=capture(f,q,(m,w,name,i)=>{
      const o=cache(m,w,name,i);
      if((m===q.pool.old[0]&&i===slot)||(q.model&&m.parent===q.model.root))items.push(o);
      return o;
    },()=>null,null);
    eq(items.map(o=>o.faces.length),q.model?[3104,8152,624,624,624,624,624]:[200]);
    assert(items.every(o=>shot.world.includes(o))&&!shot.pane&&!shot.grip.length);
    return {...shot,items};
  }
  function frame(q,shot){
    const {b,session}=q,images=[],marks=[],pose=hash(shot.actor.map(o=>o.world.elements));
    for(const [e,lens] of shot.lenses.entries()){
      const scan=f.readEye(shot,e,eye),{depth,out,mask}=scan;
      const pixel=painted.eyePixels(scan),actor=Buffer.alloc(mask.length),prop=Buffer.alloc(mask.length);
      const t=faces(lens,shot.items),solo=t.length?distances(lens,t,null,eye):null;
      let footprint=0,seen=0;
      for(let i=0;i<mask.length;i++){
        if(person.has(mask[i]))actor[i]=mask[i];
        if(!solo?.owner[i])continue;
        footprint++;
        assert(solo.depth[i]<=depth[i]);
        if(solo.depth[i]!==depth[i])continue;
        eq(mask[i],id.other);seen++;prop[i]=1;
        // Only tint an actual nearest surface of the trial or original.
        // Never draw through the desk, gloves or the Listener.
        for(let c=0;c<3;c++)pixel[i*3+c]=Math.min(255,Math.round(pixel[i*3+c]*[214,132,70][c]/[84,101,123][c]));
      }
      eq(sha(mask),out.mask);
      marks.push({...out,footprint,seen,prop:sha(prop),actor:sha(actor)});images.push(pixel);
    }
    const notes={step:b.steps,time:session.night.t,phase:b.phase,mode:session.night.C[2].mode,hand:q.hand,
      guard:[b.x,b.z],head:q.row.head,lenses:shot.lenses,pose,trial:!!q.model,age:q.age??null,marks};
    return {notes,pixels:painted.together(...images)};
  }
  return {take,frame,batches:f.batches};
}

// All non-N30 triangles must be identical. Compare prop depths at
// every projected Listener sample. Only a possible change requires
// solving the rest of the world, in addition to the illustrated steps.
function overlap(a,b,e){
  const lens=a.lenses[e],figure=faces(lens,a.actor);
  const items=[a,b].map(s=>faces(lens,s.items));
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
  const others=s=>s.world.filter(w=>!s.items.includes(w)).concat(s.actor,s.grip);
  const x=others(a),y=others(b);eq(x.length,y.length);
  for(const [i,w] of x.entries()){
    const v=y[i];if(w===v)continue;
    assert(v.g===w.g&&v.name===w.name&&v.world.equals(w.world));eq(v.faces,w.faces);
  }
}

export function compare(view,cache,q,model){
  const before=view.take(q,cache),a=view.frame(q,before);
  const b=instead(q,model,t=>{
    const after=view.take(t,cache);match(before,after);return view.frame(t,after);
  });
  const info=o=>o.notes.marks.map(m=>[m.actor,m.through,m.count.head??0,m.count.jaw??0]);
  eq(info(a),info(b),'actor mask changed at '+q.b.steps);
  return [a,b];
}
export const summary=m=>[m.seen,m.through,m.count.head??0,m.count.ear0??0,m.count.ear1??0,m.count.jaw??0];
export async function sweep(hand,key){
  assert(['brush','clear','sneak','early'].includes(key));
  const pool=await prepare('N29',true),model=chair(),view=await reader(),cache=view.batches();
  const {rows,mark}=crossing(key,hand),index=[],focus=[],start=tests[key].step;
  const selected=new Set([start-12,start,start+1,start+20,start+29,mark.last,mark.last+28,mark.last+44,mark.last+70,3285]);
  const record=await run(pool,rows,{seed,hand,observe:q=>{
    const k=q.b.steps;
    if(k<mark.begin||k>mark.last+70||q.session.over)return;
    eq(k,mark.begin+index.length);
    const a=view.take(q,cache);
    const result=instead(q,model,t=>{
      const b=view.take(t,cache);match(a,b);
      return [0,1].map(e=>overlap(a,b,e));
    });
    index.push([k,result]);
    if(!result.some(([,x,y])=>x+y>0)&&!selected.has(k))return;
    const [old,now]=compare(view,cache,q,model);
    const item=[k,now.notes.time,now.notes.mode,old.notes.marks.map(m=>m.seen),now.notes.marks.map(summary)];
    console.log('Pair',JSON.stringify(item));
    focus.push([item,hash(old.notes),hash(now.notes),sha(old.pixels),sha(now.pixels)]);
  }});
  const play=outcome(record,key);
  eq(index.at(-1)[0],Math.min(mark.last+70,play.steps-1));
  const census=index.flatMap(([,m])=>m),sum=i=>census.reduce((v,row)=>v+row[i],0);
  const report={key,hand,frames:index.length,eyes:census.length,first:index[0][0],last:index.at(-1)[0],
    overlap:[sum(0),sum(1),sum(2)],inspected:focus.length,full:play.seal,proof:hash([index,focus])};
  console.log('Sight',hash(report),JSON.stringify(report));
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [side,key,...args]=process.argv.slice(2);eq(args,[]);
  assert(['left','right'].includes(side));
  await sweep(side,key);
}
