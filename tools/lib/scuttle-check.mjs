// R744. Geometry only. The stock throw-through and a new way around.
// node tools/lib/scuttle-check.mjs [substeps] [C|B]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Box3,Triangle} from 'three';
import {hash,rules} from './listener-walk.mjs';
import {replay,swing,crossing,obstacle,batch,points,trial,V,round,xyz,props,
  parts,west,east,front,back,top} from './scuttle-scene.mjs';
import {scuttle} from './scuttle-motion.mjs';

const eq=assert.deepStrictEqual;
const tr=new Triangle(),closest=V();
const record=(o,k,d,t,tag)=>{if(!o[k]||o[k][0]>d)o[k]=[d,t,tag];};
const norm=o=>Object.fromEntries(Object.entries(o).map(([k,[d,...rest]])=>[k,[round(d),...rest]]));
function span(book,id,t,point){
  let row=book[id];
  if(!row)row=book[id]={first:t,last:t,count:0,point};
  row.count++;row.last=t;
}
function minView(actor,eyes,t,mins,hits){
  const [l,r,at]=eyes;
  let axis=Infinity,tag;
  for(const a of actor){
    for(const [i,p] of eyes.entries()){
      let near=Infinity;
      for(const f of a.faces){
        tr.set(...f.tri).closestPointToPoint(p,closest);
        near=Math.min(near,p.distanceTo(closest));
      }
      const name=['left','right','centre'][i];
      record(mins,name,near,t,a.name);
      if(near<rules.stage.catch.clear)span(hits,a.name+'/'+name+' eye',t);
    }
    // Clearance to the XZ projection of the whole triangle, not just
    // the box corners. Include the hand system's .04 m central column.
    for(const {tri} of a.faces){
      const pts=tri.map(p=>V(p.x-at.x,0,p.z-at.z));
      let best=Infinity,positive=true,negative=true;
      for(let j=0;j<3;j++){
        const a=pts[j],b=pts[(j+1)%3],d=V().subVectors(b,a);
        const v=d.lengthSq()?Math.max(0,Math.min(1,-a.dot(d)/d.lengthSq())):0;
        best=Math.min(best,closest.copy(a).addScaledVector(d,v).length());
        const side=a.x*b.z-a.z*b.x;
        positive&&=side>0;negative&&=side<0;
      }
      // A vertical face projects to a line. Do not divide by the
      // squared area of that line to compute its barycentric weights.
      if(positive||negative)best=0;
      assert(best+1e-7>=a.box.distanceToPoint(V(at.x,a.box.min.y,at.z)),a.name);
      if(best<axis){axis=best;tag=a.name;}
    }
  }
  record(mins,'axis',axis,t,tag);
  if(axis<rules.hand.body)span(hits,tag+'/guard axis',t);
  assert(l.distanceTo(r)>.062);
}
function bounds(a,t,mins,hits){
  for(const o of a){
    record(mins,'floor',o.box.min.y,t,o.name);
    if(o.box.min.y< -1e-7)span(hits,o.name+'/floor',t);
    record(mins,'plaster',back-o.box.max.z,t,o.name);
    if(o.box.max.z>back+1e-6)span(hits,o.name+'/beyond wall',t);
  }
}
function contacts(actor,blocks,t,hits){
  for(const a of actor)for(const b of blocks){
    const hit=crossing(a,b);
    if(hit)span(hits,a.name+'/'+b.name,t,hit.point);
  }
}
function barriers(q,c){
  const all=q.world.flatMap(o=>o===c.shell?[c.rest]:[o]).filter(o=>!props.includes(o.name));
  const area=new Box3(V(45.7,-.0001,10.5),V(49.8,2.4,13.2)),around=[];
  for(const a of all){
    if(!area.intersectsBox(a.box))continue;
    const fs=a.faces.filter(f=>area.intersectsBox(new Box3().setFromPoints(f.tri)));
    if(fs.length)around.push(batch(a.name,fs));
  }
  return {around,area};
}
function partsAt(q){return q.world.filter(o=>props.includes(o.name));}
function blend(from,to,f){
  if(f===1)return to;
  return from.map((a,j)=>{
    const b=to[j];eq([a.name,a.faces.length],[b.name,b.faces.length]);
    if(a.world.equals(b.world)&&!a.name.startsWith('hand'))return b;
    return batch(a.name,a.faces.map(({tri,name},k)=>({name,tri:tri.map((v,i)=>v.clone().lerp(b.faces[k].tri[i],f))})));
  });
}
export const control='7f913c44c0bf7d5c0854ae88b6876740295710dd671f7f0aa17f9654c33c15c2';
export async function check(n=1,save=()=>{},version='C'){
  eq([rules.hand.body,rules.stage.catch.clear],[.04,.11]);assert([1,2,4,8].includes(n));
  let animate,previous,fixed,old,last,sequence=0;
  const hits={},base={},mins={},stock={},cross={},samples=[],poses=[],views=[],clashes={};
  let gap=0;
  const outcome=await replay((ctx,q,c,readEye)=>{
    const {k,age,state,rig}=ctx;
    if(k<16065)return;
    const t=age??-1;
    eq(t,sequence++-1);
    if(t===85){eq([state.veil.dark,state.catch.aim],[1,null]);return;}
    const obs={eyes:points(q),gear:partsAt(q),jaw:rig.jaw.rotation.x};
    if(!animate){
      eq(t,-1);
      animate=scuttle(rig,version);fixed=barriers(q,c);old=obstacle(c.set);
      eq(old.map(b=>b.faces.length),[2,2,2,2,124,124]);
      eq(fixed.around.map(o=>[o.name,o.faces.length]),[
        ['corridor_floor',12],['corridor_plaster',19],...Array(3).fill(['night things: boxes',12])]);
    }
    const {gear,eyes,jaw}=obs;
    contacts([...q.actor,...gear],old,t,base);bounds(q.actor,t,stock,base);
    contacts(q.actor,[...fixed.around,...gear],t,base);
    minView(q.actor,eyes,t,stock,base);
    const count=t<0?1:n;
    for(let j=1;j<=count;j++){
      const u=j/count,s=t-1+u,props=blend(previous?.gear??gear,gear,u);
      const centres=eyes.map((v,i)=>previous?previous.eyes[i].clone().lerp(v,u):v);
      const pose=animate(s,previous?previous.jaw+(jaw-previous.jaw)*u:jaw);
      const {actor,skull,angle}=pose;
      const panels=swing(c,angle),sheets=obstacle(panels),leaves=sheets.slice(4);
      if(s===-1)eq(actor.map(o=>o.world.elements),q.actor.map(o=>o.world.elements));
      eq(actor.map(o=>o.name),parts);
      if(angle>0){
        // Hinges and the resting seam are intentional boundary contacts.
        // The pressing must not cross the fixed sides or either leaf.
        for(const door of leaves){
          const {min:a,max:b}=door.box;
          assert(a.z>=front-1e-5&&b.z<back&&a.x>=west-1e-5&&b.x<=east+1e-5);
          assert(a.y>=-1e-5&&b.y<=top+1e-5);
        }
        contacts(leaves.slice(0,1),leaves.slice(1),s,hits);
        contacts(leaves,fixed.around.filter(o=>o.name!=='corridor_floor'),s,hits);
      }
      for(const a of actor){
        if(a.box.min.x<fixed.area.min.x||a.box.min.z<fixed.area.min.z||
          a.box.max.x>fixed.area.max.x||a.box.max.y>fixed.area.max.y)span(hits,a.name+'/outside inspection',s);
        if(a.box.max.z>=front&&a.box.min.z<=front)span(cross,a.name,s);
      }
      contacts(actor,[...sheets,...fixed.around,...props],s,hits);
      contacts(props,sheets,s,hits);
      // Non-neighbour collisions are reported separately from the room.
      for(const [i,a] of actor.entries())for(const [j,b] of actor.entries()){
        if(j<=i||i===0&&j>=5||i===1&&j<=4)continue;
        contacts([a],[b],s,clashes);
      }
      bounds(actor,s,mins,hits);minView(actor,centres,s,mins,hits);
      if(s>=3)gap=Math.max(gap,...actor.slice(-2).map(a=>a.box.min.y));
      const head=actor[1].box;
      if(skull.z>=front)span(cross,'centre',s);
      if(head.min.z>front)span(cross,'whole head',s);
      if(last)record(mins,'negative speed',-last.distanceTo(skull)*60*n,s,'skull');
      last=skull;
      samples.push([s,angle,skull.toArray(),...actor.map(a=>[a.world.elements,a.lower?.elements])]);
      if(j===count){
        const alt=trial(q,c,actor,panels);
        eq(alt.lenses,q.lenses);eq(partsAt(alt),gear);
        const view=hash(q.lenses),fade=round(state.veil.dark);
        views.push([s,view,fade,hash(gear.map(a=>a.world.elements))]);
        const row={t:s,view,fade,angle:round(angle),skull:xyz(skull),z:[round(head.min.z),round(head.max.z)]};
        if(s<29||[42,60,84].includes(s))poses.push(row);
        save({ctx,q,alt,row,readEye,pose,panels,c});
      }
    }
    previous=obs;
  });
  eq(sequence,87);eq(hash(outcome),control);eq(samples.length,85*n+1);
  eq([base['head/west'].first,base['head/back'].first,base['jaw/left'].first,base['head/left'].first],[8,9,17,18]);
  eq(base['head/west'].point,[48.5,.777689,12.71651]);
  const report={control,outcome,base,hits,clashes,stock:norm(stock),mins:norm(mins),cross,
    n,total:samples.length,gap:round(gap),motion:hash(samples),lenses:hash(views),poses};
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const r=await check(Number(process.argv[2]??1),undefined,process.argv[3]);
  for(const k of ['hits','clashes','mins','stock','cross'])console.log(k,JSON.stringify(r[k]));
  console.log('Motion',hash(r),JSON.stringify(r));
}
