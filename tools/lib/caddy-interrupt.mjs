// R746. Take the replacement out in the middle of the wrist roll.
// From that very draw onward the unmodified game must be able to
// finish the throw, hunt and next pickup on its own.
// node tools/lib/caddy-interrupt.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {prepare,run} from './caddy-route.mjs';
import {mount} from './caddy-object.mjs';
import {snapshot,summary,tape} from './caddy-check.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const pool=await prepare(),{rows,marks}=tape('fallen');
for(const hand of ['left','right']){
  const draws=[],control=await run(pool,rows,{hand,observe:q=>draws.push(snapshot(q))});
  const stop=marks.lift.step-12;
  let trial,old,cut=-1,geometry=0,material=0,rot;
  let same=0,different=0;
  const after=[];
  function attach(setup){
    old=setup.things.group.children.slice();
    trial=mount(setup);
    trial.mesh.geometry.addEventListener('dispose',()=>geometry++);
    trial.mesh.material.addEventListener('dispose',()=>material++);
    return {
      rest(){if(cut<0)trial.rest();},
      sync(){if(cut<0)trial.sync();},
      remove:trial.remove
    };
  }
  const result=await run(pool,rows,{hand,mount:attach,observe:q=>{
    const {b,frames,things,scene}=q,ref=draws[frames];
    if(b.steps===stop){
      eq([cut,b.holding,q.down.visible,trial.mesh.visible],[-1,q.i,true,true]);
      const before=snapshot(q);
      eq(before.scene,ref.scene);assert.notEqual(before.skin,ref.skin);
      assert.notDeepEqual(before.instances[1],ref.instances[1]);
      rot=trial.mesh.quaternion.angleTo(new T.Quaternion());assert(rot>0&&rot<Math.PI);
      cut=frames;
      trial.remove();trial.remove();
      eq([geometry,material,trial.mesh.parent],[1,1,null]);
      assert.throws(trial.sync,/Detached caddy/);
      scene.updateMatrixWorld(true);
    }
    if(cut<0){
      if(snapshot(q).skin!==ref.skin)different++;
      return;
    }
    assert(things.group.children.length===old.length&&old.every((child,j)=>child===things.group.children[j]));
    const actual=snapshot(q);
    eq(actual,ref,'stock did not resume on step '+b.steps);
    same++;after.push(actual);
  }});
  eq([geometry,material,same],[1,1,control.frames-cut]);
  assert(different&&cut>0&&same>0);
  eq(result,control);eq(result.grabs,[3160,4682]);
  eq([stop,result.throws[0].step,result.landings[0][0],result.result],[3177,3369,3410,null]);
  console.log('Restored',hand,JSON.stringify({stop,cut,rot,geometry,material,different,same,
    draws:hash(after),...summary(result)}));
}
