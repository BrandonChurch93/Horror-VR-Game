// R765. Photograph the actual compared poses, including the bad high
// pickup. Nothing in these views moves a hand, tray, controller or eye.
// node tools/lib/spindle-plates.mjs labels|framing
// node tools/lib/spindle-plates.mjs write|read|delivered out/work/plates522
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {exposed} from './alms-contact.mjs';
import {mount as before} from './alms-object.mjs';
import {seed,outcome} from './alms-check.mjs';
import {assemble,bounds,capture,expose,labels,views} from './alms-plates.mjs';
import {count,raster} from './vessel-raster.mjs';
import {collider} from './caddy-contact.mjs';
import {mount} from './spindle-object.mjs';
import {layout} from './spindle-check.mjs';

const eq=assert.deepStrictEqual;
const renderer='Replayed Lobby tray and glove under a work light. Two fittings, neither installed. Not game lighting, a headset view or a performance test.';
const angles={
  spot:views.spot,
  left:[[25.51,.32,34.495],[-1.04,.31,-.74],.292],
  right:[[25.94,.32,34.114],[-1.13,.30,-.46],.294],
  open:[[25.94,1.117,34.136],[-.905,.32,.8],.36],
  high:[[25.51,.52,34.5],[-1.51,.56,1.09],1.211]
};
export const spec=[
  [1683,'Left glove on the original and revised coin tray handles under a work light',[
    ['spot','Lobby   /   New swivel grip','Work light   ·   264',false],
    ['first','First grip   /   Fixed bar clips glove','Work light   ·   315',true],
    ['left','Same grip   /   Swivel handle','Work light   ·   315',false]]],
  [1684,'Right glove letting go and taking the coin tray again under a work light',[
    ['open','Release   /   Brass slide extended','Work light   ·   368',false],
    ['second','Second grip   /   Fixed bar clips glove','Work light   ·   443',true],
    ['right','Same grip   /   Swivel handle','Work light   ·   443',false]]],
  [1685,'High left grip and the jump from the floor on the next step under a work light',[
    ['reach','High grip   /   Tray on the floor','Work light   ·   314',false],
    ['jump','One step later   /   Tray jumps 647 mm','Work light   ·   315',true]]]
];
const shots=[
  ['left','drop',false,[[315,'first','left']]],
  ['left','drop',true,[[264,'spot','spot'],[315,'left','left']]],
  ['right','drop',false,[[443,'second','right']]],
  ['right','drop',true,[[368,'open','open'],[443,'right','right']]],
  ['left','high',true,[[314,'reach','high'],[315,'jump','high']]]
];
const close=new Set(['left','right','open']);
// The detail views crop the bottom of the tray, not the glove, collars,
// slide or grip. The wide views keep every vertex in the picture.
function checkCrop(scene,camera){
  const source=close.has(camera)?{glove:scene.glove,
    prop:scene.prop.filter(p=>layout.pieces.includes(p.piece)&&p.piece!=='bail')}:scene;
  return bounds(source,camera,angles);
}
async function frames(fit=false){
  const pool=await prepare('N29'),sources=new Map(),images=new Map(),sessions=[];
  for(const [hand,k,fitted,marks] of shots){
    const rows=exposed(k);
    const runData=await run(pool,rows,{hand,seed,mount:fitted?mount:before,observe(q){
      for(const [t,key,camera] of marks){
        if(t!==q.b.steps)continue;
        const scene=capture(q,key!=='spot',fitted?layout:undefined);
        const mesh=q.trial.mesh,pose=mesh.matrixWorld;
        const touch=collider(mesh).glove(q.pool.hands.left.mesh,pose.clone().invert());
        eq(touch.hits,fitted?0:hand==='left'?43:92);
        const {angle,extension}=q.trial.joint??{};
        Object.assign(scene.notes,{fitted,touch,...(fitted?{angle,extension}:{})});
        assert(!sources.has(key));sources.set(key,{scene,camera});
      }
    }});
    sessions.push({hand,k,input:hash(rows),full:hash(runData),result:outcome(runData,k,false)});
  }
  eq(sessions[0],sessions[1]);eq(sessions[2],sessions[3]);
  const get=k=>sources.get(k).scene.notes;
  for(const [a,b] of [['first','left'],['second','right']]){
    for(const key of ['hand','step','glove','floor','foot','turn','at','room','inHand','grip'])eq(get(a)[key],get(b)[key]);
    eq(get(b).inHand,true);eq(get(b).foot,0);eq(get(b).extension,0);
    assert.notEqual(get(a).prop,get(b).prop);
    eq(sources.get(a).camera,sources.get(b).camera);
  }
  eq(get('first').glove,'4eb30a6f0fb1cbec2ca92dffae32e1f3e4c9f002eccecb4e910b363273c9fe3c');
  eq(get('second').glove,'1d5dffc7e22d8be534d2648d6f9e49b12ea2ecf3afce700698c2bd6a94119670');
  eq([get('open').inHand,get('open').air,Math.round(1e6*get('open').extension)],[false,true,31591]);
  const reach=get('reach'),jump=get('jump');
  eq([reach.inHand,jump.inHand,reach.foot,Math.round(1e6*jump.foot)],[false,true,0,647300]);
  for(const p of ['turn','floor','room'])eq(reach[p],jump[p]);
  for(const i of [0,2])assert(Math.abs(jump.at[i]-reach.at[i])<1e-8);
  eq(Math.round((jump.angle-reach.angle)*180/Math.PI),167);
  for(const [key,{scene,camera}] of sources){
    const {lens,edge}=checkCrop(scene,camera);
    if(fit){
      const parts=count(raster(lens,2560,1280,scene.prop.concat(scene.glove),scene.base));
      console.log('Crop',key,JSON.stringify(edge),JSON.stringify(parts.pieces));continue;
    }
    assert(edge.x<.98&&edge.y<.98,key);
    const out=await expose(scene,camera,false,angles),{coverage:c}=out.notes;
    eq(c.obstacles,{});eq(c.footprint,c.seen);eq(out.notes.coloured,0);
    assert(c.seen>0&&c.pieces.bail>0&&c.pieces.ferrules>0);
    eq(!!c.pieces.glove,key!=='spot');
    if(!close.has(camera))assert(c.pieces.DONATIONS>0&&c.pieces.coins>0);
    if(get(key).fitted)assert(c.pieces.slide>0&&c.pieces.bearing>0);
    if(!get(key).inHand)assert(c.pieces.handle>0);
    Object.assign(out.notes,{edge,detail:close.has(camera)});
    console.log('Light',key,sha(out.pixels),JSON.stringify(edge),JSON.stringify(c.pieces));
    images.set(key,out);
  }
  const evidence={renderer,angles,shots,sessions,assets:pool.assets};
  return {images,evidence};
}
export async function plates(op,dest='out/work/plates522'){
  if(op==='labels')return spec.forEach(labels);
  if(op==='framing')return frames(true);
  return assemble(op,dest,spec,frames);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  sharp.cache(false);sharp.concurrency(1);await plates(op,dest);
}
