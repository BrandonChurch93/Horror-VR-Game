// R753. Check both physical grips at the actual display samples. For
// the flight, bound the entire straight segment between each successive
// pair of floor points. The prop neither spins nor bounces on this path.
// node tools/lib/tins-contact.mjs left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash} from './listener-walk.mjs';
import {triangles} from './pass-room.mjs';
import {collider} from './caddy-contact.mjs';
import {inputs,outcome,shape} from './tins-check.mjs';
import {mount} from './tins-object.mjs';
import {prepare,run} from './tins-route.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p),M=()=>new T.Matrix4();
const mm=x=>Math.round(x*1e6)/1e3;
const edges=b=>[b.min,b.max].map(q=>q.toArray().map(mm));
const low=p=>p.box.max.y===0&&p.box.min.y===0;
export function doors(pool){
  const list=[];
  for(const index of pool.door)for(const leaf of pool.leaves){
    const m=M();leaf.getMatrixAt(index,m);m.premultiply(leaf.matrixWorld);
    assert(leaf.visible&&Math.abs(m.determinant()-1)<1e-6);
    list.push({leaf,index,m,name:'D3 '+index+' '+leaf.userData.part});
  }
  return list;
}
const signature=leaves=>hash(leaves.map(({name,m})=>[name,m.elements]));
function objects(pool,mesh){
  const walls=[],floor=[],leaves=doors(pool),door=signature(leaves),jamb=[new T.Box3(),new T.Box3()];
  pool.room.group.traverse(m=>{
    if(!m.isMesh)return;
    assert(m.visible);
    const all=triangles(m,m.matrixWorld,m.name);
    if(m.name.endsWith('_floor')){
      assert(all.every(low));floor.push(...all);
    }else walls.push(...all);
  });
  const fixed=walls.length;
  for(const {leaf,index,m,name} of leaves){
    const faces=triangles(leaf,m,name);
    for(const f of faces)jamb[pool.door.indexOf(index)].union(f.box);
    walls.push(...faces);
  }
  const geometry=[floor.length,fixed,walls.length-fixed];
  eq(geometry,[142,5668,296]);
  // Project once at the constant Y rotation. Do not transform the
  // corners of the local AABB: they lie well outside the curved sides.
  const base=mesh.matrixWorld.clone().setPosition(0,0,0);
  const p=mesh.geometry.attributes.position,foot=[],box=new T.Box3();
  for(let j=0;j<p.count;j++){
    const v=V().fromBufferAttribute(p,j).applyMatrix4(base);
    box.expandByPoint(v);if(v.y===0)foot.push(v);
  }
  assert(foot.length>0&&box.min.y===0);
  return {walls,floor,foot,box,jamb,base,door,geometry};
}

function inspect(pool){
  let room,last,probe,first,previous,lastStep;
  const contact=[],floor=[],crossings=[],clips=[],samples=[],stamps=[],list=new Map();
  const keys=[1018,1020,1021,1030,1049,1050,1075,3579,3580,3581,3613,3614,3615,3766,4191];
  const mark={},involved=new Map(),stats={sweeps:0,flightSteps:0,static:0,poses:0};
  let west=Infinity,east=Infinity;
  const points=new Map();
  function record(hit,s){
    for(const [part,n] of Object.entries(hit.parts)){
      if(!involved.has(part))involved.set(part,{first:s,last:s,max:0,at:0});
      const p=involved.get(part);p.last=s;
      if(n>p.max){p.max=n;p.at=s;}
    }
  }
  function observe(q){
    const {trial:{mesh},b,o,state,copy,i}=q,s=b.steps;
    if(!room){
      room=objects(pool,mesh);probe=collider(mesh);
      eq(probe.nonzero,shape(mesh).triangles);
    }
    const {walls,box,base,jamb,door}=room;
    eq(signature(doors(pool)),door,'D3 moved at '+s);
    const p=V().setFromMatrixPosition(mesh.matrixWorld);
    assert(mesh.matrixWorld.clone().setPosition(0,0,0).equals(base));
    assert(p.y>=0);eq(p.toArray(),copy.at);
    if(o.air)eq(p.toArray(),[o.x,o.y,o.z]);
    const here=box.clone().translate(p);
    if(!last||!last.equals(here)){
      const span=here.clone();if(last)span.union(last);
      if(o.air||previous){
        assert(first===undefined||first+1===s);first=s;
        // The first saved display after the still drop spans three
        // steps. The vertical descent stays inside this same envelope.
        if(s-lastStep!==1){
          eq([lastStep,s],[1049,1052]);eq([here.min.x,here.min.z],[last.min.x,last.min.z]);
          assert(last.min.y>here.min.y);
        }
        stats.sweeps++;stats.flightSteps+=s-lastStep;
      }
      const blocked=new Set();
      for(const {t,box:w,name} of walls){
        if(span.intersectsBox(w)&&span.intersectsTriangle(t))blocked.add(name);
      }
      if(blocked.size)clips.push([s,...blocked]);
      if(span.max.z>=jamb[0].min.z&&span.min.z<=jamb[0].max.z){
        west=Math.min(west,span.min.x-jamb[0].max.x);
        east=Math.min(east,jamb[1].min.x-span.max.x);
        crossings.push([s,edges(here)]);
      }
      stats.static++;last=here;
    }
    previous=o.air;lastStep=s;
    // Verify the floor actually exists under the base of the stack.
    // The test is of all bottom vertices, not of a room rectangle.
    if(!p.y){
      const key=p.toArray().join('/');
      if(!points.has(key)){
        const hits={},v=V(),tmp=V();
        for(const u of room.foot){
          v.addVectors(u,p);
          const f=room.floor.find(({t})=>t.closestPointToPoint(v,tmp).distanceTo(v)<1e-7);
          assert(f,'no floor at '+v.toArray());
          hits[f.name]=(hits[f.name]??0)+1;
        }
        const proof=[s,p.toArray(),hits];points.set(key,proof);floor.push(proof);
      }
      stamps.push(s);
    }
    const h=pool.hands.left.mesh;
    // Reuse an answer only for exactly equal matrices and bones.
    // Validate independently at the grip, release and landing marks.
    const inv=mesh.matrixWorld.clone().invert();
    const pose=hash([mesh.matrixWorld.elements,h.matrixWorld.elements,h.skeleton.bones.map(j=>j.matrixWorld.elements)]);
    const was=list.get(pose);
    let hit=was;
    if(!was||keys.includes(s)){
      hit=probe.glove(h,inv);stats.poses++;
      if(was)eq(was,hit);
      list.set(pose,hit);
    }
    if(hit.hits){record(hit,s);contact.push([s,hit]);}
    if(keys.includes(s))mark[s]={hit,holding:b.holding===i,air:o.air,offer:state.offer,
      at:p.toArray().map(mm),box:edges(here),curl:q.hands.curls().left};
    samples.push([s,pose,hit,copy.room]);
  }
  function finish(){
    const {jamb,door,geometry,box}=room;
    const opening=crossings.length?{first:crossings[0],last:crossings.at(-1),west:mm(west),east:mm(east)}:null;
    return {geometry,jamb:jamb.map(edges),door,bounds:edges(box),opening,stats,mark,floor,
      poses:list.size,steps:samples.length,samples:hash(samples),rests:hash(stamps),clips,
      contact:hash(contact),touches:contact.length,firstHit:contact[0]?.[0],lastHit:contact.at(-1)?.[0],
      involved:Object.fromEntries(involved)};
  }
  return {observe,finish};
}

export async function check(hand){
  const pool=await prepare(),all={};
  for(const [k,hold] of [['recorded',false],['stride',false],['stride',true],['quiet',true]]){
    const name=k+(hold?'Held':''),test=inspect(pool),rows=inputs(k,hand,hold);
    const r=await run(pool,rows,{hand,mount,observe:test.observe}),proof=outcome(r,k,hold);
    const a=test.finish();
    const record=all[name]={hand,k,hold,full:hash(r),tape:hash(rows),proof,...a};
    console.log('Fit',hand,name,hash(record),JSON.stringify(record));
    eq(a.steps,r.frames);eq(a.floor[0][0],0);
    if(!hold){
      const {at,step}=proof.flight;
      eq(a.clips,[]);eq(a.stats.flightSteps,at-step+1);
      eq(a.floor.at(-1).slice(0,2),[at,r.landings[0].slice(1)]);
      if(k==='stride'){
        assert(a.opening.west>0&&a.opening.east>0);
        eq([a.lastHit,a.mark[3581].hit.hits,a.mark[3614].hit.hits],[3580,0,0]);
      }
    }
  }
  const {stride:t,strideHeld:h,quietHeld:q}=all;
  eq([t.mark[1021],t.mark[3579]],[h.mark[1021],h.mark[3579]]);
  eq([h.mark[1021],h.mark[3579]],[q.mark[1021],q.mark[3579]]);
  eq(t.mark[1020].at,t.mark[1021].at);eq(t.mark[1021].holding,true);
  eq([t.mark[3580].air,h.mark[3580].holding],[true,true]);
  console.log('Clearance',hand,hash(all));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [hand,...other]=process.argv.slice(2);eq(other,[]);await check(hand);
}
