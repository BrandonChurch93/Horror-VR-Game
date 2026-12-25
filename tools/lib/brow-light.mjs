// R677. Test ONE short display cone over the existing case. These are
// stopped diagnostic redraws with the original lid. No moving light,
// layer changes on the figure, change to the torch or simulation inputs.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import {hash,sha,map} from './listener-walk.mjs';
import {program,views,evidence} from './brow-live.mjs';
import {drum,location,wash,fixed} from './brow-plinth.mjs';

const eq=assert.deepStrictEqual;
export const fitting={from:[46.95,5.55,28.68],to:[48.15,1,26.72],color:'#ffe3bf',
  reach:6.4,angle:.37,soft:.52,levels:{low:9,middle:35,high:70}};
export const lightNames=Object.keys(fitting.levels);
export const lightModes=lightNames.flatMap(m=>[m,m+'Empty']);
export function envelope(){
  const room=map.rooms.find(r=>r.id==='antiq'),[x,z,X,Z]=room.rects[0];
  const lid=map.furn.find(i=>i.id==='sarcophagus'),display=map.furn.find(i=>i.id==='case_q3');
  const {from,to,reach,angle}=fitting,[u,v,w]=to;
  assert(u>display.x0&&u<display.x1&&v===display.h&&w>display.y0&&w<display.y1);
  const origin=new Vector3(...from),axis=new Vector3(...to).sub(origin);
  assert(axis.length()<reach);axis.normalize();
  // Conservative extrema over a spherical sector, including the apex.
  // Every possible ray goes down and away from the hiding place.
  const limits=axis.toArray().map((d,i)=>{
    const a=Math.acos(d);
    return [from[i]+reach*Math.min(0,Math.cos(Math.min(Math.PI,a+angle))),
      from[i]+reach*Math.max(0,Math.cos(Math.max(0,a-angle)))];
  });
  assert(limits[0][0]>x+map.wall&&limits[0][1]<X-map.wall&&limits[1][1]<room.ceil);
  assert(limits[2][0]>z+map.wall&&limits[2][1]<Math.min(lid.y0,Z-map.wall));
  return limits;
}
// Executed in the page. Create a different object from the game's own
// SpotLight class. In particular don't inherit the flashlight's cookie,
// shadow, aim, or any settings from either hand.
function place(find,mode,s,undo,check,q){
  let scene=find('night creatures');
  while(scene.parent&&!scene.isScene)scene=scene.parent;
  const lamps=scene.children.filter(a=>a.isSpotLight&&a.map);
  check(scene.isScene&&lamps.length===1&&!lamps[0].visible,'expected the unlit handheld spot');
  const Spot=lamps[0].constructor,cd=q.levels[mode.replace(/Empty$/,'')];
  const light=new Spot(q.color,cd,q.reach,q.angle,q.soft,2),target=light.target;
  const mask=find('xr hide'),old=mask.geometry,order=scene.children.slice();
  check(mask.visible&&old.index.count===s.surface.front.idx.length,'not the original lid');
  light.position.fromArray(q.from);target.position.fromArray(q.to);
  undo.push(()=>{
    scene.remove(light,target);light.dispose();
    check(scene.children.length===order.length&&scene.children.every((o,i)=>o===order[i])&&
      mask.geometry===old&&mask.visible&&!lamps[0].visible,'scene not restored');
  });
  scene.add(light,target);light.updateMatrixWorld(true);target.updateMatrixWorld(true);
  (s.spots??=[]).push({mode,cd:light.intensity,color:'#'+light.color.getHexString(),
    from:light.matrixWorld.toArray().slice(12,15),to:target.matrixWorld.toArray().slice(12,15),
    reach:light.distance,angle:light.angle,soft:light.penumbra,decay:light.decay,
    visible:light.visible,shadow:light.castShadow,map:!!light.map,mask:light.layers.mask});
}
export function testLight(mode='veil',plinth=false){
  const p=program(mode);if(plinth)location();else envelope();
  let code=p.code;
  const once=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  const now='list.push(...'+JSON.stringify(evidence)+');';
  once(now,now+'list.push(...'+JSON.stringify(lightModes)+');');
  const cut="if(mode==='pursuer'||mode==='barePursuer'||mode==='roomEmpty'||mode==='browEmpty'){";
  once(cut,`const trialSpot=${JSON.stringify(lightModes)}.includes(mode);
          if(trialSpot)(${plinth?wash:place})(find,mode,s,undo,check,${JSON.stringify(plinth?drum:fitting)});
          if(trialSpot&&mode.endsWith('Empty')||${cut.slice(3)}`);
  new Function('return '+code);
  const payload=JSON.parse(code.slice(code.lastIndexOf('})(')+3,-1));
  eq([payload.eye,hash([...payload.rows,...payload.after])],[640,p.commands]);
  return {...p,code,program:sha(code),fitting:views,plinth};
}
export function receipt(s,plinth=false){
  if(!views.includes(s.step)){eq([s.spots,s.bands],[undefined,undefined]);return;}
  if(plinth)return fixed(s,lightModes);
  eq(s.bands,undefined);
  const {levels,...q}=fitting;
  eq(s.spots,lightModes.map(mode=>({mode,cd:levels[mode.replace(/Empty$/,'')],...q,
    decay:2,visible:true,shadow:false,map:false,mask:1})));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const p=testLight();console.log('H17 spots',p.commands,p.program,p.rows.length+p.extra.length,envelope());
  const q=testLight('veil',true);eq(p.commands,q.commands);
  console.log('H17 plinth',q.commands,q.program,q.rows.length+q.extra.length);
}
