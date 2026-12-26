// R745. Inspect the actual scene at the XR submit boundary. Keep the
// old rig live for the game's own light, then check the submitted
// triangles against the independent world-space path, not its UUIDs.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {hash,sha} from './listener-walk.mjs';
import {V,parts,props,cupboard,swing} from './scuttle-scene.mjs';
import {opening,scuttle} from './scuttle-motion.mjs';

const eq=assert.deepStrictEqual;
const metal='corridor_metal';
export const selected='32a05b63a61200f15bd54f3ee6c0345292b7f2bfaf85a592fd120be79cfd4950';
export const view=c=>[c.name,c.viewport.toArray(),c.matrixWorld.toArray(),c.projectionMatrix.toArray()];
// Include inactive objects, parent indices, order and skeleton pose.
// Read this on both branches after EVERY main request, once the scene
// is back in the game's hands. Flags alone would miss a second actor.
export function reader(){
  let buf=new Float64Array(65536),names=null;
  const keys=new Map();
  return scene=>{
    let n=0,end=0;
    const h=createHash('sha256');
    const walk=(o,parent)=>{
      const m=o.material,g=o.geometry;
      const key=[o.name,o.type,m?.type,g?.type,g?.index?.count,g?.attributes?.position?.count].join('|');
      let tag=keys.get(key);
      if(!tag){keys.set(key,tag=keys.size+1);names=null;}
      if(end+44>buf.length){
        const extra=new Float64Array(buf.length*2);extra.set(buf);buf=extra;
      }
      for(const x of [parent,tag,+o.visible,o.layers.mask,o.renderOrder,+o.castShadow,+o.receiveShadow,
        +o.frustumCulled,m?+m.visible:-1,m?.opacity??-1,m?.emissiveIntensity??0,o.intensity??0,
        o.isInstancedMesh?o.count:-1])buf[end++]=x;
      buf.set(o.matrixWorld.elements,end);end+=16;
      for(const c of [m?.color,m?.emissive,o.color]){
        buf[end++]=c?.r??0;buf[end++]=c?.g??0;buf[end++]=c?.b??0;
      }
      if(o.isInstancedMesh)for(const a of [o.instanceMatrix,o.instanceColor]){
        if(a)h.update(a.array.subarray(0,o.count*a.itemSize));
      }
      const i=++n;for(const child of o.children)walk(child,i);
    };
    walk(scene,0);
    return [n,names??=hash([...keys.keys()]),h.update(buf.subarray(0,end)).digest('hex')];
  };
}
// Hash the source buffers separately: a misplaced disposal, reversed
// source normal or edit in place must fail even if the pose is the same.
export function identity(scene,rig){
  const sheet=scene.getObjectByName(metal),roots=[sheet,rig.root];
  const all=[];for(const root of roots)root.traverse(o=>{if(o.isMesh)all.push(o);});
  eq(all.length,10);assert(all[2]===rig.head);
  const old=all.map(m=>[m.parent,m.material,m.geometry,m.geometry.index,...Object.values(m.geometry.attributes)]);
  const bytes=()=>hash(old.map(a=>a.slice(3).map(x=>sha(x.array))));
  const start=bytes();
  return (full=false)=>{
    for(const [j,m] of all.entries()){
      const [p,a,g,...b]=old[j];
      assert(m.parent===p&&m.material===a&&m.geometry===g&&g.index===b[0]);
      assert(Object.values(g.attributes).every((v,i)=>v===b[i+1]));
    }
    assert(scene.getObjectByName(metal)===sheet&&scene.getObjectByName('listener')===rig.root);
    assert(!scene.getObjectByName('H10: isolated catch'));
    if(full)eq(bytes(),start);
    return start;
  };
}

// Called BEFORE the try/finally restores the original meshes. The batch
// reader builds triangles from each live index and the renderer-updated
// matrixWorld. No camera, time or scene changes are made here.
export function submitted({live,pose,age},scene,batch,cameras){
  const {group,wall,actor,originals}=live;
  assert(group.parent===scene&&group.visible&&live.id===selected);
  const visible=new Set();scene.traverseVisible(o=>{if(o.isMesh)visible.add(o);});
  assert(originals.every(o=>!o.visible&&!visible.has(o)));
  eq([group.children.length,wall.length,actor.length],[16,5,11]);
  const get=(m,name,source)=>{
    assert(m.parent===group&&visible.has(m)&&m.material===source.material);
    assert(m.material.visible&&m.material.depthWrite&&m.material.depthTest&&!m.material.transparent);
    assert(m.matrixWorld.determinant()>0&&m.matrixWorld.equals(m.matrix));
    eq([m.layers.mask,m.renderOrder,m.castShadow,m.receiveShadow],
       [source.layers.mask,source.renderOrder,source.castShadow,source.receiveShadow]);
    assert(cameras.every(c=>m.layers.test(c.layers)));
    return batch(m,m.matrixWorld,name,-1);
  };
  const room=wall.map(m=>get(m,metal,originals[0]));
  const player=actor.map(({m,j,k})=>{
    assert(m.geometry===originals[j+1].geometry&&m.matrixWorld.equals(pose.actor[j][k]));
    return get(m,parts[j],originals[j+1]);
  });
  eq(player.map(o=>o.name),[...parts.slice(0,7),'rear0','rear0','rear1','rear1']);
  eq(room.map(o=>o.faces.length),[1210,8,8,124,124]);
  if(!age){
    const src=originals[0].geometry;
    for(const [i,m] of wall.entries()){
      const g=m.geometry;assert(g!==src&&g.index!==src.index);
      eq(Object.keys(g.attributes),Object.keys(src.attributes));
      for(const [k,a] of Object.entries(g.attributes)){
        const from=src.attributes[k].array;
        assert(a.array!==from);
        eq(a.array,i===2&&k==='normal'?from.map(v=>-v):from);
      }
    }
  }
  return {age,room,player,eyes:hash(cameras.map(view))};
}

function compare(actual,want){
  eq(actual.length,want.length);
  let worst=0;
  for(const [i,a] of actual.entries()){
    const b=want[i];eq(a.name,b.name);
    for(let j=0;j<3;j++)worst=Math.max(worst,a.tri[j].distanceTo(b.tri[j]));
  }
  assert(worst<1e-10,'world error '+worst);
  return worst;
}
export function verify(){
  let move,shell;
  return (ctx,original,draw)=>{
    const {rig,age:t,k,cameras,torch}=ctx;
    if(k===16065&&t===null){
      move=scuttle(rig,'C');shell=cupboard(original);eq(shell.id,selected);return;
    }
    assert(move&&shell&&t>=0&&t<85&&k===16066);
    eq([t,hash(cameras.map(view))],[draw.age,draw.eyes]);
    assert(original.world.includes(shell.shell));
    eq([original.pane,original.grip,torch.on],[null,[],true]);
    const source=V().setFromMatrixPosition(original.actor[1].world);
    assert(source.distanceTo(V(...torch.aim))<1e-9);
    const pose=move(t,rig.jaw.rotation.x),doors=swing(shell,opening(t));
    const fixed=[...doors.west,...doors.east,...doors.back,...doors.top];
    const want=[shell.rest.faces,fixed,fixed.map(f=>({...f,tri:[...f.tri].reverse()})),doors.left,doors.right];
    const error=Math.max(...draw.room.map((a,i)=>compare(a.faces,want[i])),
      compare(draw.player.flatMap(o=>o.faces),pose.actor.flatMap(o=>o.faces)));
    const q={...original,world:original.world.flatMap(o=>o===shell.shell?draw.room:[o]),actor:draw.player};
    for(const key of props){
      const one=a=>a.world.filter(o=>o.name===key);
      eq(one(q).length,1);assert(one(q)[0]===one(original)[0]);
    }
    const triangles=a=>a.reduce((n,o)=>n+o.faces.length,0);
    const head=V().setFromMatrixPosition(q.actor[1].world);
    assert(head.distanceTo(pose.skull)<1e-10);
    const stamp=hash([...draw.room,...draw.player].map(o=>[o.name,o.world.toArray()]));
    return {q,head,row:{t,stamp,eyes:draw.eyes,light:hash(torch),error,angle:opening(t),
      steel:triangles(draw.room),actor:triangles(draw.player)}};
  };
}
