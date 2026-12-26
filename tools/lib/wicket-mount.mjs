// R745. Only in the isolated Service corridor replay. Substitute meshes
// for one XR submission, after the game has aimed the light. No edits to
// a material, shared buffer, joint, hand, camera or game update function.
import assert from 'node:assert/strict';
import {Group,Mesh} from 'three';
import {hash,hz} from './listener-walk.mjs';
import {seed} from './riser-route.mjs';
import {M,cupboard,west,east,front,parts} from './scuttle-scene.mjs';
import {scuttle} from './scuttle-motion.mjs';

const eq=assert.deepStrictEqual;
const lastPose='d2e6019828c4967e4f5a37f43754c4a54190b4d21099d3c6152f9d0c495a787a';
const metal='corridor_metal',name='H10: isolated catch';
const visible=scene=>{
  const list=[];scene.traverseVisible(o=>{if(o.isMesh)list.push(o);});return list;
};
const same=(a,b)=>assert(a.length===b.length&&a.every((m,i)=>m===b[i]),'mesh order changed');
function mesh(source,g,label){
  const m=new Mesh(g,source.material);
  m.name=name+' / '+label;
  m.matrixAutoUpdate=false;m.layers.mask=source.layers.mask;
  for(const k of ['castShadow','receiveShadow','frustumCulled','renderOrder'])m[k]=source[k];
  return m;
}
// The scene fixture uses the original unjoined GLB, identity room and
// scene roots, and the unmodified nine-part Listener. Reject other rigs.
function prepare(scene,rig,batch){
  const sheet=scene.getObjectByName(metal),cast=[];
  rig.root.traverse(o=>{if(o.isMesh)cast.push(o);});
  eq(cast.length,parts.length);assert(cast[1]===rig.head);
  assert(sheet.isMesh&&!sheet.isInstancedMesh&&sheet.visible&&!scene.getObjectByName(name));
  sheet.updateWorldMatrix(true,false);
  assert(sheet.matrixWorld.equals(M())&&scene.matrixWorld.equals(M()));
  const shell=batch(sheet,sheet.matrixWorld,metal,-1);
  const {set,rest,id}=cupboard({world:[shell]});
  const index=new Map(shell.faces.map((f,j)=>[f,j])),g=sheet.geometry;
  eq(g.groups,[]);eq([g.drawRange.start,g.drawRange.count],[0,Infinity]);
  const group=new Group(),owned=[],wall=[],actor=[],fixed=[...set.west,...set.east,...set.back,...set.top];
  const seen=new Set(),events=[];
  group.name=name;
  function subset(label,faces,lining=false){
    const copy=g.clone(),ix=[],normals=copy.getAttribute('normal');
    assert(normals!==g.attributes.normal&&normals.array!==g.attributes.normal.array);
    for(const f of faces){
      const j=index.get(f);assert(Number.isInteger(j));
      if(!lining){assert(!seen.has(j));seen.add(j);}
      for(const k of lining?[2,1,0]:[0,1,2])ix.push(g.index.getX(3*j+k));
    }
    copy.setIndex(ix);
    if(lining)for(let j=0;j<normals.count;j++)
      normals.setXYZ(j,-normals.getX(j),-normals.getY(j),-normals.getZ(j));
    const o=mesh(sheet,copy,label);wall.push(o);group.add(o);owned.push(copy);
    copy.addEventListener('dispose',()=>events.push(label));
    return o;
  }
  subset('room',rest.faces);
  subset('shell',fixed);subset('lining',fixed,true);
  const left=subset('west',set.left),right=subset('east',set.right);
  eq(seen.size,shell.faces.length);
  eq(wall.map(m=>m.geometry.index.count/3),[1210,8,8,124,124]);
  for(const [j,s] of cast.entries()){
    assert(!s.isSkinnedMesh&&!s.isInstancedMesh&&!s.children.length);
    for(const k of j<7?['world']:['world','lower']){
      const m=mesh(s,s.geometry,parts[j]+' / '+k);
      group.add(m);actor.push({m,j,k});
    }
  }
  const originals=[sheet,...cast],borrowed=new Set(originals.flatMap(o=>[o.material,o.geometry]));
  const warn=()=>events.push('borrowed');
  for(const b of borrowed)b.addEventListener('dispose',warn);
  const place=(m,x,a)=>m.matrix.makeTranslation(x,0,front)
    .multiply(M().makeRotationY(a)).multiply(M().makeTranslation(-x,0,-front));
  let disposed=false;
  return {group,wall,actor,originals,id,events,
    submit(pose,draw){
      assert(!disposed&&!group.parent&&events.length===0);
      const before=visible(scene),keep=before.filter(m=>!originals.includes(m));
      eq(before.length-keep.length,10);
      place(left,west,-pose.angle);place(right,east,pose.angle);
      for(const {m,j,k} of actor){
        assert(m.geometry===pose.actor[j].g&&m.material===cast[j].material);
        m.matrix.copy(pose.actor[j][k]);
      }
      try{
        for(const m of originals)m.visible=false;
        scene.add(group);
        same(visible(scene),[...keep,...group.children]);
        return draw();
      }finally{
        group.removeFromParent();
        for(const m of originals)m.visible=true;
        same(visible(scene),before);
      }
    },
    dispose(){
      if(disposed)return;
      assert(!group.parent&&events.length===0);
      for(const g of owned)g.dispose();
      for(const b of borrowed)b.removeEventListener('dispose',warn);
      eq(events,['room','shell','lining','west','east']);disposed=true;
    }
  };
}

// This path is only defined for the measured approach. Never select it
// by caller's route name, by time alone, or for another Listener catch.
export function mount(scene,game,batch){
  const rig=game.creatures.rigs[2],b=game.body.state;
  const log={armed:0,starts:0,ages:[],removed:[],selection:null};
  let last=null,live=null,disabled=false;
  const entry=()=>game.session?.seed===seed&&b.hidden===9&&b.phase==='entering'&&
    game.body.hides[b.hidden]?.code==='H10';
  function drop(reason){
    last=null;
    if(!live)return;
    live.dispose();live.dispose();
    log.removed.push([reason,...live.events]);live=null;
  }
  function draw(submit){
    assert(!scene.getObjectByName(name));
    if(disabled)return submit(null);
    if(game.phase==='night'&&b.steps===16065&&entry()){
      rig.root.updateWorldMatrix(true,true);
      const skin=[];rig.root.traverse(m=>{if(m.isMesh)skin.push(m.matrixWorld.toArray());});
      if(hash(skin)===lastPose){
        last={session:game.session,animate:scuttle(rig,'C')};log.armed++;
      }
      return submit(null);
    }
    const c=game.phase==='caught'?game.caught():null;
    if(!last||last.session!==game.session||!entry()||b.steps!==16066||
       c?.who!=='listener'||c.from[0]!==47.31||c.from[1]!==11.43||c.black){
      drop(c?.black?'black':'outside');return submit(null);
    }
    const age=Math.round(c.since*hz);
    if(!live){
      if(age!==0){drop('missed contact');return submit(null);}
      live=prepare(scene,rig,batch);log.starts++;log.selection=live.id;
    }
    assert(age>=0&&age<85&&c.beam);
    const pose=last.animate(age,rig.jaw.rotation.x);
    log.ages.push(age);
    return live.submit(pose,()=>submit({live,pose,age}));
  }
  return {log,draw,remove(reason='leave'){
    disabled=true;drop(reason);assert(!scene.getObjectByName(name));
  }};
}
