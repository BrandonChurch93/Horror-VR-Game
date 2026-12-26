// R743. Read back the actual mounted buffers. Never call rig.pose() here:
// doing that would conceal a one-picture delay, stuck pins or a stale win.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hash} from './listener-walk.mjs';
import {links,lock} from './redial-metal.mjs';
import {fall,place,catches,pinTest} from './shackle-model.mjs';
import {M,V,phase,mm,epsilon,begin,stop,span} from './shackle-contact.mjs';
import {finishes} from './shackle-object.mjs';

const eq=assert.deepStrictEqual;
const names=['metal','plates','pins'];
export const pose=rig=>hash(rig.group.children.map(o=>o.matrixWorld.elements));
const close=(a,b)=>a.every((x,i)=>Math.abs(x-b[i])<1e-10);
export const ages=[...Array.from({length:span+1},(_,i)=>i),240,300,360,389];

// Read each face in the original indexed order. Compare the submitted
// triangle corners against an independently posed centreline model.
// The two end fittings use the same pivot but account for separate pins.
export function mounted({env,rig,tags},age,won){
  const e=phase(age,won),frame=fall(e);
  const pieces=place(env.study.parts,e),pins=catches(env.doors,age,won);
  const bearing=pinTest(pins,pieces);
  eq(bearing[0],bearing[1]);
  eq(bearing[0].contact,!won||age<=begin-3);
  assert(close(rig.metal.matrixWorld.elements,frame.elements));
  const first=new Map(),vertices=new Map(),seen=[];
  for(const p of [...pieces,...pins]){
    first.set(p.k,{faces:p.faces,j:0});vertices.set(p.k,new Set());
  }
  let worst=0;
  eq(rig.group.children.map(o=>o.name),names);
  for(const name of names){
    const o=rig[name],g=o.geometry,{position:P,color:C}=g.attributes;
    assert(o.parent===rig.group&&o.visible&&o.material===rig.metal.material&&o.material.visible);
    assert(o.material.vertexColors&&o.material.depthTest&&o.material.depthWrite&&!o.material.transparent);
    eq(g.index.count,tags[name].length*3);
    const points=Array.from({length:P.count},(_,i)=>o.getVertexPosition(i,V()).applyMatrix4(o.matrixWorld));
    for(const [i,label] of tags[name].entries()){
      const {part,name:finish}=label,slot=first.get(part),face=slot.faces[slot.j++];
      assert(face.name===finish&&face.part===part);
      const tri=[];
      for(let j=0;j<3;j++){
        const index=g.index.getX(3*i+j),v=points[index];
        const c=new T.Color().fromBufferAttribute(C,index);
        assert(c.getHex()===finishes[finish]);
        worst=Math.max(worst,v.distanceTo(face.tri[j]));
        vertices.get(part).add(v);tri.push(v);
      }
      seen.push({...label,tri});
    }
  }
  for(const o of first.values())eq(o.j,o.faces.length);
  eq(seen.length,4193);assert(worst<1e-7,'check the attachment and clock: '+worst);
  const rear=Math.min(...env.doors.map(d=>d.aabb.min.z)),landed=[],heights=[],gaps=[];
  for(const k of links){
    const pts=[...vertices.get(k)];
    const y=Math.min(...pts.map(p=>env.floor.clearance(p)));
    const d=rear-Math.max(...pts.map(p=>p.z));
    assert(y>=-epsilon&&d>epsilon);
    if(Math.abs(y)<epsilon)landed.push(k);
    heights.push(mm(y));gaps.push(mm(d));
  }
  eq(landed,e===1?links:[]);
  const tip=Math.min(...seen.filter(f=>f.name==='pin').flatMap(f=>f.tri.map(v=>v.z)));
  const travel=mm(rear-.008-tip);
  const pin=mm((1-bearing[0].release)*.141+.001);
  assert(Math.abs(travel-pin)<.0002);
  return {rig,read:()=>seen,row:{age,e,pin:travel,contact:bearing[0].contact,
    lock:heights[links.indexOf(lock)],ground:Math.min(...heights),landed:landed.length,
    gap:Math.min(...gaps),pose:pose(rig),drift:worst}};
}

export function motion(rows,won){
  eq(rows.map(x=>x.age),ages);
  const first=rows[0],rest=rows.at(-1);
  for(const [i,r] of rows.entries()){
    if(!won||r.age<=begin-12)eq(r.pose,first.pose);
    if(r.age>=stop)eq(r.pose,rest.pose);
    if(won&&r.age>begin-12&&r.age<=begin)assert(r.pin<rows[i-1].pin);
    if(won&&r.age>begin&&r.age<=stop)assert(r.lock<rows[i-1].lock);
    if(!won||r.age<=begin)eq(r.lock,first.lock);
  }
  const at=f=>rows.find(f)?.age??null;
  const steps=[at(r=>r.pin<first.pin),at(r=>!r.contact),at(r=>r.lock<first.lock),at(r=>r.landed===10)];
  eq(steps,won?[52,61,64,147]:[null,null,null,null]);
  eq([first.pin,rest.pin,rest.landed],[142,won?1:142,won?10:0]);
  return {checks:rows.length,steps,states:new Set(rows.map(r=>r.pose)).size,
    first,rest,maxMicrometres:+(Math.max(...rows.map(x=>x.drift))*1e6).toFixed(6),seal:hash(rows)};
}

// Reject the whole mounted assembly moving with the old marker, even
// if the model would happen to agree with the detached drawing at rest.
export function layout(game,rig){
  const {group,boxes:{all}}=game.things;
  const old=group.getObjectByName('front door chain');
  assert(old.parent===group&&!old.children.length&&all.parent===group);
  assert(group.matrixWorld.equals(M())&&all.matrixWorld.equals(M()));
  if(!rig){eq(all.count,337);return;}
  eq(all.count,327);
  assert(rig.group.parent===group&&rig.group.visible&&rig.group.matrixWorld.equals(M()));
  assert(rig.group===group.getObjectByName('Front doors • trial'));
}
