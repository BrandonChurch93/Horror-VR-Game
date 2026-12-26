// R747. Take the carrier and the temporary glove transform out of a
// live draw. Match the box, posed glove and rest of the scene from that
// exact draw, not just after the next call to hands.frame.
// node tools/lib/trestle-interrupt.mjs
import assert from 'node:assert/strict';
import {prepare,run} from './caddy-route.mjs';
import {mount} from './trestle-grip.mjs';
import {reel} from './trestle-input.mjs';
import {snapshot,summary} from './caddy-check.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,pool=await prepare();
const stops=[
  ['drop',967,'lift',true],        // original sparse grip
  ['short',999,'miss',false],     // early squeeze, still closed
  ['side',1033,'lift',true],      // between horizontal and vertical
  ['edge',1075,'uncurl',false],   // within the release
  ['retry',1024,'early support',false], // game still says airborne
  ['tileside',4682,'lift',true]   // floor recovery after the search
];
for(const hand of ['left','right'])for(const [k,stop,mode,held] of stops){
  const {rows}=reel(k),stock=[],after=[];
  const control=await run(pool,rows,{hand,observe:q=>stock.push(snapshot(q))});
  let previous,trial,cut=-1,geometry=0,material=0,offset;
  function attach(q){
    previous=q.things.group.children.slice();trial=mount(q);
    trial.mesh.geometry.addEventListener('dispose',()=>geometry++);
    trial.mesh.material.addEventListener('dispose',()=>material++);
    return {
      rest(){if(cut<0)trial.rest();},
      sync(){if(cut<0)trial.sync();},
      remove:trial.remove
    };
  }
  const test=await run(pool,rows,{hand,mount:attach,observe:q=>{
    const {b,frames,things,scene}=q,ref=stock[frames];
    if(b.steps===stop){
      eq([cut,b.holding===q.i,trial.state.mode,trial.mesh.visible],[-1,held,mode,true]);
      const actual=snapshot(q);
      eq(actual.scene,ref.scene);assert.notEqual(actual.skin,ref.skin);
      assert.notDeepEqual(actual.instances[+held],ref.instances[+held]);
      offset=trial.state.offset;cut=frames;
      trial.remove();trial.remove();
      eq([geometry,material,trial.mesh.parent],[1,1,null]);
      assert.throws(trial.sync,/Detached trestle/);
      scene.updateMatrixWorld(true);
    }
    if(cut<0)return;
    const now=things.group.children;
    assert(previous.length===now.length&&previous.every((c,i)=>now[i]===c));
    const draw=snapshot(q);
    eq(draw,ref,hand+' '+k+' step '+b.steps);after.push(draw);
  }});
  eq([geometry,material,after.length],[1,1,stock.length-cut]);
  assert(cut>0&&after.length>0);eq(test,control);
  const log={stop,mode,held,cut,geometry,material,offset,same:after.length,draws:hash(after),run:hash(summary(test))};
  console.log('Restore',hand,k,hash(log),JSON.stringify(log));
}
