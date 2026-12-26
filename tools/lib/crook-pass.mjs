// R737. A second Lamplighter in the unchanged R736 C assembly.
// Neither the live rig nor the loaded room is edited. Replay the full
// controllers, not just a handful of catch keyframes.
// node tools/lib/crook-pass.mjs A|B|C [24030 24060]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {stage,inspect} from './tambour-visit.mjs';
import {openRoom} from './tambour-scene.mjs';
import {span} from './tambour-path.mjs';
import {crook} from './crook-rig.mjs';
import {safety} from './crook-clearance.mjs';
const eq=assert.deepStrictEqual;
export const anchors={
  '24030':'ffa4cd755027de2796c4b4d712efa2aaa94fa447015165658ee584f981604ce6',
  '24060':'6402e3abd1c163d42005df0d90fb36fbb5470eea8e2863af15b2fdcdd1cf138a'
};
const transforms=list=>list.map(m=>m.world.elements);
const pristine=r=>{
  const matrices=[];
  r.root.traverse(o=>matrices.push([o.matrixWorld.elements,o.position.toArray(),o.quaternion.toArray(),o.scale.toArray()]));
  return hash(matrices);
};
export async function check(f,name,version,watch=()=>{}){
  assert(Object.hasOwn(anchors,name));
  const room=openRoom('left','C'),path=crook(version),test=safety();
  const fixed=[],moves=[],free=[],dark=[],partial=[];
  let stride;
  const res=await inspect(f,name,ctx=>{
    const {age,state:s,rig}=ctx,q=room.snapshot(ctx),t=q.now.k-24061;
    const base=pristine(rig);
    eq(t,age??s.game.steps-24061);
    const shot=t<0?path.walk(rig,t):path.hit(rig,t,q.at.z);
    const {actor,points,lift}=shot;
    if(t===-1){
      eq(transforms(actor),transforms(q.actor));
      assert(lift===0);stride={points,sha:hash(transforms(q.actor))};
    }
    const evidence=test.add(q,shot,t);
    const fade=s.veil.dark;
    assert(fade>=0&&fade<=1&&!s.hide.on);
    if(fade===0)span(free,t);else if(fade===1)span(dark,t);else span(partial,t);
    watch({q,shot,t,age,fade,evidence});
    eq(pristine(rig),base);
    eq(ctx.cameras.map(c=>c.matrixWorld.toArray()),q.lenses.map(l=>l.view));
    fixed.push([t,q.lenses,fade,s.game.phase,transforms(q.trial),transforms(q.hands),base]);
    moves.push([t,points,transforms(actor)]);
  });
  const intact=room.intact(),replay=hash(res);
  eq(replay,anchors[name]);eq([intact.built,intact.removed,intact.events],[37,14,[[+name,'in']]]);
  eq([res.observed,res.steps,res.screens,res.starts],[237,24061,
    [['title',0],['night',0],['caught',24061],['title',24061],['night',0]],[[7,0,23,37.4],[8,0,23,37.4]]]);
  eq(free.at(-1),[name==='24030'?17:18,84]);eq(dark.at(-1),[85,85]);
  return {name,version,replay,locked:hash(fixed),moves:hash(moves),stride,free,dark,partial,check:test.finish()};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [version,...names]=process.argv.slice(2),f=await stage();
  for(const name of names.length?names:Object.keys(anchors)){
    const report=await check(f,name,version);
    console.log('Safety',name,version,hash(report),JSON.stringify(report));
  }
}
