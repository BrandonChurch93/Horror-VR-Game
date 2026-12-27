// R749. Pull the trial model out *during* a draw. The reference is
// the same physical test with no visual layer, not another playthrough
// using the old body (that would have a different launch point).
// node tools/lib/regrip-interrupt.mjs
import assert from 'node:assert/strict';
import {prepare} from './caddy-route.mjs';
import {snapshot,summary} from './caddy-check.mjs';
import {trial} from './regrip-input.mjs';
import {copy} from './regrip-copy.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,pool=await prepare(),g=await copy();
const stops=[
  ['rise',1095,'reaching',false],
  ['quick',1094,'closing',true],
  ['rise',1100,'carrying',true],
  ['rise',1138,'carrying',true],
  ['brief',1105,'opening',false],
  ['swing',1146,'over ring',false],
  ['range',1084,'over ring',false] // still withdrawing after landing
];
const logs=[],refs=new Map();
for(const hand of ['left','right'])for(const [key,step,mode,held] of stops){
  const {rows}=trial(key),tape=hash(rows),id=hand+'/'+key;
  if(!refs.has(id)){
    const stock=[];
    const control=await g.run(pool,rows,{hand,observe:q=>stock.push(snapshot(q))});
    refs.set(id,{stock,control});
  }
  const {stock,control}=refs.get(id),after=[];
  let draw,previous,cut=-1,geometry=0,material=0;
  const test=await g.run(pool,rows,{hand,mount(q){
    previous=q.things.group.children.slice();
    draw=g.mount(q);
    draw.mesh.geometry.addEventListener('dispose',()=>geometry++);
    draw.mesh.material.addEventListener('dispose',()=>material++);
    return {
      rest(){if(cut<0)draw.rest();},
      sync(){if(cut<0)draw.sync();},
      remove:draw.remove
    };
  },observe(q){
    const {frames,scene,b,things}=q,ref=stock[frames];
    if(b.steps===step){
      eq([cut,b.holding===q.i,draw.state.mode,draw.mesh.visible],[-1,held,mode,true]);
      const before=snapshot(q);
      eq(before.scene,ref.scene);
      assert.notEqual(before.skin,ref.skin);
      assert.notDeepEqual(before.instances[+held],ref.instances[+held]);
      cut=frames;
      draw.remove();draw.remove();
      eq([geometry,material,draw.mesh.parent],[1,1,null]);
      assert.throws(draw.sync,/Detached regrip/);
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
  const log={hand,key,step,mode,held,cut,geometry,material,same:after.length,
    draws:hash(after),run:hash(summary(test))};
  logs.push(log);
  console.log('Restore',hand,key,step,hash(log),JSON.stringify(log));
}
console.log('Restored',logs.length,logs.reduce((s,r)=>s+r.same,0),hash(logs));
