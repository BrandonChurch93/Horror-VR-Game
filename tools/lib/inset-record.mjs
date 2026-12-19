// R454. Read back the two skinned meshes. The game already tests grip
// centres. Here check the actual indexed gloves and both moving controls,
// without assuming the palm is a solid box or using the bind-pose mesh.
import assert from 'node:assert/strict';
import {Matrix4} from 'three';
import {gloveLayout} from './curtain-contact.mjs';
import {digest} from './locker-night.mjs';
import {faces} from './repair-grasp-geometry.mjs';

const eq=assert.deepEqual;
export const axis=[.48,1.55,37.05],mm=x=>Math.round(x*1e6)/1000;
export const xyz=m=>m.slice(12,15);
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
export function close(a,b,eps=2e-6){
  eq(a.length,b.length);
  assert(distance(a,b)<eps,'difference '+distance(a,b)+' > '+eps);
}
export const gripAt=f=>[axis[0]+.25*Math.sin(f*Math.PI/2),axis[1],axis[2]-.25*Math.cos(f*Math.PI/2)];
export const turnAt=f=>new Matrix4().makeRotationY(-Math.PI*f/2).setPosition(...axis);
export function points(mesh){
  return Array.from({length:mesh.xyz.length/3},(_,j)=>mesh.xyz.slice(3*j,3*j+3));
}
export function triangles(skin,k){
  const mesh=skin.shapes[k],{index,name}=skin.models[mesh.id];
  return faces({points:points(mesh),index,name});
}
export function envelope(mesh,ref){
  const p=points(mesh);
  return [0,1,2].map(j=>{
    const values=p.map(v=>v[j]-ref[j]);
    return [Math.min(...values),Math.max(...values)].map(mm);
  });
}
export function gloves(a,plan,{trial=false,dip=false}={}){
  const {skin,history,view}=a,{models,rows,shapes}=skin;
  const count=dip?65:37;
  eq([rows.length,history.hand.length],[count,count]);
  if(dip)eq([a.test,trial],['dip',false]);
  eq(rows.map(t=>t.k),history.hand.map(t=>t.k));
  const facts=JSON.parse(plan.m.pkg.site.read('data/hands.json'));
  for(const id of ['left','right']){
    const item=facts[id],g=plan.m.pkg.files.get(item.file);
    eq(a.requests.filter(q=>q.key===item.file).map(q=>q.hash),[item.sha256]);
    const layout=gloveLayout(g.b,item);
    eq(models[id],{name:'hand: '+id,index:layout.indices,count:layout.vertices});
  }
  for(const x of shapes){
    eq(x.xyz.length,models[x.id].count*3);
    assert(x.xyz.every(Number.isFinite));
    const m=new Matrix4().fromArray(x.matrix);
    assert(Math.abs(m.determinant()-(view==='left'?1:-1))<1e-5);
  }
  const eyes=a.frames[0].state.views.map(v=>v.world),ids=new Set(),labels={},sweep=[];
  let gripError=0;
  for(const [i,r] of rows.entries()){
    const t=history.hand[i],f=t.travel[0],goal=gripAt(f);
    eq(r.eyes,eyes);
    const working=shapes[r.working],torch=shapes[r.light];
    eq([working.id,torch.id,r.old],['left','right',!trial]);
    ids.add(r.working);ids.add(r.light);
    close(xyz(working.matrix),t.grip);
    close(xyz(r.swing),axis);
    close(xyz(r.bar[0]),goal);
    close(xyz(r.slide[0]),[.43+.12*t.travel[1],1.55,36.95]);
    close(xyz(r.plate[0]),[.435,1.55,36.95]);
    for(const [obj,size] of [[r.bar,[.03,.12,.07]],[r.slide,[.05,.05,.06]],[r.plate,[.1,.1,.01]]]){
      eq(obj.slice(1),[true,...size]);
    }
    close(t.at[0],goal);
    if(['grip','park','swing1','swing2','retake','swing3','swing4','socket','out2','out4'].includes(t.tag)){
      const control=t.travel[0]===1&&t.tag!=='swing4'?1:0;
      gripError=Math.max(gripError,distance(t.grip,t.at[control]));
      labels[t.tag]={k:t.k,f,grip:t.grip,working:envelope(working,t.grip),torch:envelope(torch,axis)};
    }
    if(['park','swing1','swing2','swing3','swing4'].includes(t.tag)){
      // This is the game reading the same fixed wrist orientation at
      // five different grip locations. Check every vertex, not only the
      // transform, before using a translated shape between samples.
      const relative=points(working).map(v=>v.map((n,j)=>n-t.grip[j]));
      if(sweep.length)relative.forEach((p,j)=>close(p,sweep[0].relative[j]));
      sweep.push({f,relative});
    }
  }
  eq(sweep.map(x=>x.f),[0,.25,.5,.75,1]);
  eq(ids.size,shapes.length);assert(gripError<2e-6);
  return {rows:rows.length,distinct:ids.size,hand:view,mesh:digest(skin),gripErrorMm:gripError*1000,
    eyes:eyes.map(xyz),labels};
}

// Compare original inputs, sampled hands, stationary player, clock, beam,
// lights and prompts. Only the draw accounting may change in a trial.
export function compareReadings(keep,candidate,{trial=false}={}){
  const a=keep.a,b=candidate.a;
  for(const k of ['release','view','query','size','version','card','served','row','device','commands','errors',
    'title','entry','hand','test','path','inputs'])eq(b[k],a[k],k);
  const history=({geometry,...rest})=>trial?rest:{geometry,...rest};
  eq(history(b.history),history(a.history),'walk, rules and controller history');
  eq(b.frames.length,a.frames.length);
  const readState=({calls,programs,triangles,...rest})=>rest;
  for(const [i,f] of b.frames.entries()){
    const g=a.frames[i];
    eq([f.tag,readState(f.state)],[g.tag,readState(g.state)]);
    if(!trial)eq(f,g,'read-only sample changed '+f.tag);
  }
}
