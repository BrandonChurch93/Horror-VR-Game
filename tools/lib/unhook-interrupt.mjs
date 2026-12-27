// R750. Redraw a pose without advancing game time, then detach the
// carrier and the nested corrections in the middle of that same draw.
// Compare with the identical physical trial without a drawing layer.
// node tools/lib/unhook-interrupt.mjs
import assert from 'node:assert/strict';
import {prepare} from './caddy-route.mjs';
import {snapshot,summary} from './caddy-check.mjs';
import {hash} from './listener-walk.mjs';
import {pull} from './unhook-input.mjs';
import {moving} from './unhook-wake.mjs';
import {copy} from './unhook-copy.mjs';

const eq=assert.deepStrictEqual,pool=await prepare(),game=await copy();
const cuts=[
  ['range',1073,'up sleeve'],
  ['range',1074,'clear rim'],
  ['range',1076,'clear rim'],
  ['range',1081,'tracked'],
  ['pause',1077,'clear rim'],
  ['range',1132,'carrying'],
  ['return',3277,'line up'],
  ['return',3279,'down sleeve']
];
const refs=new Map(),logs=[];
const pose=(layer,q)=>{
  const g=pool.hands.left;
  const frame=snapshot(q);
  return {scene:frame.scene,instances:frame.instances,mode:layer.state.mode,
    fingers:{...g.state},carrier:layer.mesh.matrixWorld.toArray(),
    skin:[g.group,...g.mesh.skeleton.bones].flatMap(b=>b.matrixWorld.toArray())};
};
for(const hand of ['left','right'])for(const [key,step,mode] of cuts){
  const rows=key==='return'?moving(true,'run'):pull(key).rows;
  const id=hand+' '+key,tape=hash(rows);
  if(!refs.has(id)){
    const stock=[];
    const control=await game.run(pool,rows,{hand,observe:q=>stock.push(snapshot(q))});
    refs.set(id,{stock,control});
  }
  const {stock,control}=refs.get(id),after=[];
  let layer,previous,cut=-1,geometry=0,material=0,change=0;
  const test=await game.run(pool,rows,{hand,mount(q){
    previous=q.things.group.children.slice();
    layer=game.mount(q);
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
      const held=mode==='carrying',state=layer.state;
      eq([cut,b.holding===q.i,state.mode,layer.mesh.visible],[-1,held,mode,true]);
      const first=snapshot(q);
      eq(first.scene,ref.scene);
      eq(first.skin===ref.skin,mode==='tracked',id+' '+step);
      assert.notDeepEqual(first.instances[+held],ref.instances[+held]);
      const a=pose(layer,q);
      layer.rest();layer.sync();scene.updateMatrixWorld(true);
      const second=pose(layer,q);
      for(const k of ['scene','instances','mode','carrier'])eq(second[k],a[k],id+' redraw '+step);
      eq(a.skin.length,second.skin.length);
      for(const [i,x] of a.skin.entries())change=Math.max(change,Math.abs(second.skin[i]-x));
      for(const k of ['index','rest','thumb'])change=Math.max(change,Math.abs(second.fingers[k]-a.fingers[k]));
      assert(change<1e-8,id+' pose changed on redraw at '+step+' by '+change);
      cut=frames;
      layer.remove();layer.remove();
      eq([geometry,material,layer.mesh.parent],[1,1,null]);
      assert.throws(layer.sync,/Detached unhook/);
      scene.updateMatrixWorld(true);
    }
    if(cut<0)return;
    const now=things.group.children;
    assert(previous.length===now.length&&previous.every((c,i)=>now[i]===c));
    const restored=snapshot(q);
    eq(restored,ref,id+' '+step+' at '+b.steps);
    after.push(restored);
  }});
  eq([geometry,material,after.length],[1,1,stock.length-cut]);
  assert(cut>0&&after.length>1);eq(test,control);eq(hash(rows),tape);
  const log={hand,key,step,mode,tape,cut,change,geometry,material,same:after.length,
    draws:hash(after),run:hash(summary(test))};
  logs.push(log);
  console.log('Restore',hand,key,step,hash(log),JSON.stringify(log));
}
console.log('Restored',logs.length,logs.reduce((s,r)=>s+r.same,0),hash(logs));
