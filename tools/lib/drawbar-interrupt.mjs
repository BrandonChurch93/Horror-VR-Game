// R751. Redraw a pose without advancing game time, then detach the
// carrier and the nested corrections in the middle of that same draw.
// Compare with the identical physical trial without a drawing layer.
// node tools/lib/drawbar-interrupt.mjs
import assert from 'node:assert/strict';
import {prepare} from './caddy-route.mjs';
import {snapshot,summary} from './caddy-check.mjs';
import {hash} from './listener-walk.mjs';
import {tape as input} from './drawbar-check.mjs';
import {moving} from './unhook-wake.mjs';
import {copy} from './drawbar-copy.mjs';

const eq=assert.deepStrictEqual,pool=await prepare(),game=await copy();
const cuts=[
  ['rise',1090,'on deck',false],
  ['rise',1094,'reaching',false],
  ['rise',1100,'carrying',true],
  ['rise',1137,'carrying',true],
  ['rise',1155,'free',true],
  ['brief',1103,'opening',false],
  ['quick',1094,'closing',true],
  ['ceiling',1100,'carrying',true],
  ['return',3279,'down sleeve',false],
  ['return',3284,'carrying',true],
  ['return',3287,'opening',false]
];
const refs=new Map(),logs=[];
const buffers=layer=>{
  const {geometry:g}=layer.mesh;
  const p=g.attributes.position.array;
  return [hash(p),g.boundingBox.min.toArray(),g.boundingBox.max.toArray(),
    g.boundingSphere.center.toArray(),g.boundingSphere.radius];
};
const pose=(layer,q)=>{
  const g=pool.hands.left;
  const frame=snapshot(q);
  return {scene:frame.scene,instances:frame.instances,mode:layer.state.mode,
    rod:[layer.rod.visible,...layer.rod.matrixWorld.toArray()],buffers:buffers(layer),
    fingers:{...g.state},carrier:layer.mesh.matrixWorld.toArray(),
    skin:[g.group,...g.mesh.skeleton.bones].flatMap(b=>b.matrixWorld.toArray())};
};
for(const hand of ['left','right'])for(const [key,step,mode,held] of cuts){
  const rows=key==='return'?moving(true,'run'):input(key).rows;
  const id=hand+' '+key,tape=hash(rows);
  if(!refs.has(id)){
    const stock=[];
    const control=await game.run(pool,rows,{hand,observe:q=>stock.push(snapshot(q))});
    refs.set(id,{stock,control});
  }
  const {stock,control}=refs.get(id),after=[];
  let layer,previous,cut=-1,geometry=0,material=0,change=0,rod=0,home,extension;
  const test=await game.run(pool,rows,{hand,mount(q){
    previous=q.things.group.children.slice();
    layer=game.mount(q);
    home=buffers(layer);
    assert(layer.mesh.material===layer.rod.material);
    layer.rod.geometry.addEventListener('dispose',()=>rod++);
    layer.mesh.geometry.addEventListener('dispose',()=>geometry++);
    layer.mesh.material.addEventListener('dispose',()=>material++);
    return {
      rest(){if(cut<0)layer.rest();},
      sync(){if(cut<0)layer.sync();},
      remove:layer.remove
    };
  },observe(q){
    const {frames,scene,b,things}=q,ref=stock[frames];
    if(b.steps===step){
      const state=layer.state;
      extension=state.riser?.d??0;
      eq(extension>0,!['on deck','free'].includes(mode),id+' '+step);
      eq([cut,b.holding===q.i,state.mode,layer.mesh.visible],[-1,held,mode,true]);
      const first=snapshot(q);
      eq(first.scene,ref.scene);
      if(extension)assert.notEqual(first.skin,ref.skin);
      assert.notDeepEqual(first.instances[+held],ref.instances[+held]);
      const a=pose(layer,q);
      layer.rest();layer.sync();scene.updateMatrixWorld(true);
      const second=pose(layer,q);
      for(const k of ['scene','instances','mode','carrier','rod','buffers'])eq(second[k],a[k],id+' redraw '+step);
      eq(a.skin.length,second.skin.length);
      for(const [i,x] of a.skin.entries())change=Math.max(change,Math.abs(second.skin[i]-x));
      for(const k of ['index','rest','thumb'])change=Math.max(change,Math.abs(second.fingers[k]-a.fingers[k]));
      assert(change<1e-8,id+' pose changed on redraw at '+step+' by '+change);
      cut=frames;
      layer.remove();layer.remove();
      eq([geometry,rod,material,layer.mesh.parent,layer.rod.parent],[1,1,1,null,null]);
      eq(buffers(layer),home);eq(layer.rod.visible,false);eq(state.riser,null);
      assert.throws(layer.sync,/Detached riser/);
      scene.updateMatrixWorld(true);
    }
    if(cut<0)return;
    const now=things.group.children;
    assert(previous.length===now.length&&previous.every((c,i)=>now[i]===c));
    const restored=snapshot(q);
    eq(restored,ref,id+' '+step+' at '+b.steps);
    after.push(restored);
  }});
  eq([geometry,rod,material,after.length],[1,1,1,stock.length-cut]);
  assert(cut>0&&after.length>1);eq(test,control);eq(hash(rows),tape);
  const log={hand,key,step,mode,tape,cut,change,extension,geometry,rod,material,same:after.length,
    draws:hash(after),run:hash(summary(test))};
  logs.push(log);
  console.log('Restore',hand,key,step,hash(log),JSON.stringify(log));
}
console.log('Restored',logs.length,logs.reduce((s,r)=>s+r.same,0),hash(logs));
