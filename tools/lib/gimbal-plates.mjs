// R766. The only staged elements are the work lamp and inspection
// camera. Preserve every hand, tray, joint, floor and controller pose.
// node tools/lib/gimbal-plates.mjs labels|framing
// node tools/lib/gimbal-plates.mjs write|read|delivered out/work/plates523
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {seed,outcome} from './alms-check.mjs';
import {assemble,bounds,capture,expose,labels} from './alms-plates.mjs';
import {count,raster} from './vessel-raster.mjs';
import {collider} from './caddy-contact.mjs';
import {mount as swivel} from './spindle-object.mjs';
import {layout as old} from './spindle-check.mjs';
import {bend} from './spindle-wrist.mjs';
import {mount} from './gimbal-object.mjs';
import {layout} from './gimbal-check.mjs';

const eq=assert.deepStrictEqual;
const renderer='Lobby coin tray and skinned glove under a work light. Two test fittings, neither installed. Not a headset or game lighting.';
const angles={
  wide:[[25.5,.155,34.5],[-1.13,.64,-.21],.481],
  pitch:[[25.51,.287,34.48],[-.45,.21,-1.1],.326],
  slip:[[25.95,1.121,34.107],[-.66,.34,.956],.31],
  away:[[25.95,1.104,34.133],[-.99,.275,.72],.376],
  ground:[[25.96,.168,34.10],[-.98,.47,.76],.503],
  again:[[25.96,.19,34.11],[-.98,.47,.76],.556],
  lifted:[[25.99,.88,34.093],[-1.12,.23,-.195],.542]
};
export const spec=[
  [1686,'Left wrist tilted down on the swivel and jointed tray grips under a work light',[
    ['wide','Lobby   /   Jointed coin tray','Work light   ·   264',false],
    ['oldPitch','Old swivel   /   Left wrist down 30°','114 faces cross   ·   315',true],
    ['pitch','Ball joint   /   Same squeeze','No crossing   ·   315',false]]],
  [1687,'Right wrist rolled five degrees as the tray leaves the glove under a work light',[
    ['oldSlip','Old swivel   /   Just let go','4 faces cross   ·   365',true],
    ['slip','Ball joint   /   Same instant','No crossing   ·   365',false],
    ['away','Right glove   /   Three steps later','Work light   ·   368',false]]],
  [1688,'Coin tray landing and rising again with a thirty degree wrist roll under a work light',[
    ['ground','Tray down   /   First floor contact','Work light   ·   388',false],
    ['again','Right glove   /   Second squeeze','Work light   ·   443',false],
    ['lifted','Lifting again   /   Rolled wrist','Work light   ·   475',false]]]
];
const shots=[
  ['left','pitch',-30,false,[[315,'oldPitch','pitch',114]]],
  ['left','pitch',-30,true,[[264,'wide','wide',0],[315,'pitch','pitch',0]]],
  ['right','roll',-5,false,[[365,'oldSlip','slip',4]]],
  ['right','roll',-5,true,[[365,'slip','slip',0],[368,'away','away',0]]],
  ['right','roll',-30,true,[[388,'ground','ground',0],[443,'again','again',0],[475,'lifted','lifted',0]]]
];
const close=new Set(['pitch','slip','away']);
async function frames(measure=false){
  const pool=await prepare('N29'),sources=new Map(),images=new Map(),sessions=[];
  for(const [hand,axis,angle,current,marks] of shots){
    const rows=bend(axis,angle);
    const data=await run(pool,rows,{hand,seed,mount:current?mount:swivel,observe(q){
      for(const [s,key,camera,expected] of marks){
        if(q.b.steps!==s)continue;
        const showHand=!['wide','ground'].includes(key);
        const scene=capture(q,showHand,current?layout:old),{mesh,joint}=q.trial;
        const touch=collider(mesh).glove(pool.hands.left.mesh,mesh.matrixWorld.clone().invert());
        eq(touch.hits,expected,key);
        const direction=current?joint.rotation.toArray():joint.angle;
        Object.assign(scene.notes,{current,axis,angle,showHand,touch,direction,extension:joint.extension});
        assert(!sources.has(key));sources.set(key,{scene,camera});
      }
    }});
    sessions.push({hand,axis,angle,input:hash(rows),full:hash(data),result:outcome(data,'drop')});
  }
  eq(sessions[0],sessions[1]);eq(sessions[2],sessions[3]);
  const get=k=>sources.get(k).scene.notes;
  for(const [a,b] of [['oldPitch','pitch'],['oldSlip','slip']]){
    for(const p of ['step','hand','axis','angle','glove','at','foot','turn','floor','air','inHand','grip','room']){
      eq(get(a)[p],get(b)[p],a+' / '+p);
    }
    assert.notEqual(get(a).prop,get(b).prop);eq(sources.get(a).camera,sources.get(b).camera);
  }
  eq([get('pitch').inHand,get('slip').air,get('away').air],[true,true,true]);
  eq([get('ground').foot,get('ground').air,get('again').inHand,get('lifted').inHand],[0,false,true,true]);
  eq(get('ground').at,get('again').at);
  assert(get('lifted').foot>0&&get('away').extension>get('slip').extension);
  for(const [key,{scene,camera}] of sources){
    // The detail lens may crop the tray below the socket, never the
    // glove or the sliding hardware. All wide views keep the full prop.
    const n=scene.notes,pattern=n.current?layout:old;
    const checked=close.has(camera)?{glove:scene.glove,
      prop:scene.prop.filter(p=>pattern.pieces.includes(p.piece)&&p.piece!=='bail')}:scene;
    const {lens,edge}=bounds(checked,camera,angles);
    if(measure){
      const c=count(raster(lens,2560,1280,scene.prop.concat(scene.glove),scene.base));
      console.log('Crop',key,JSON.stringify(edge),JSON.stringify(c.pieces));continue;
    }
    assert(edge.x<.98&&edge.y<.98,key);
    const out=await expose(scene,camera,false,angles),{coverage:c}=out.notes;
    eq(c.obstacles,{});eq(c.footprint,c.seen);eq(out.notes.coloured,0);
    assert(c.seen>0&&c.pieces.bail>0&&c.pieces.ferrules>0,key);
    eq(!!c.pieces.glove,n.showHand);
    if(!close.has(camera))assert(c.pieces.coins>0&&c.pieces.DONATIONS>0,key);
    if(n.current)assert(c.pieces.piston>0&&c.pieces.sleeve>0,key);
    else assert(c.pieces.slide>0&&c.pieces.bearing>0,key);
    if(!n.inHand)assert(c.pieces.handle>0,key);
    Object.assign(out.notes,{edge,detail:close.has(camera)});
    console.log('Light',key,sha(out.pixels),JSON.stringify(edge),JSON.stringify(c.pieces));
    images.set(key,out);
  }
  return {images,evidence:{renderer,angles,shots,sessions,assets:pool.assets}};
}
export async function plates(op,dest='out/work/plates523'){
  if(op==='labels')return spec.forEach(labels);
  if(op==='framing')return frames(true);
  return assemble(op,dest,spec,frames);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  sharp.cache(false);sharp.concurrency(1);await plates(op,dest);
}
