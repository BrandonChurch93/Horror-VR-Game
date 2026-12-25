// R677 third and last study. Approximate a shielded museum strip under
// the lip of the 64-sided stone drum, like a baked light on its surface.
// This is a fixed object-space treatment, NOT a change to the creature,
// exposure, camera, depth buffer or set of lights in the scene.
import assert from 'node:assert/strict';
import {map} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const drum={mesh:'antiq_plaster',cx:51.5,cz:21.5,r:1.3,lip:1.75,
  levels:{low:.025,middle:.065,high:.135}};
export function location(){
  const {room,shape,cx,cy,r}=map.furn.find(q=>q.id==='colossus');
  eq([room,shape,cx,cy,r],['antiq','circle',drum.cx,drum.cz,drum.r]);
  // The polygon's apothem falls inside the tested 4 mm tolerance.
  assert(r*(1-Math.cos(Math.PI/64))<.004);
}
export function wash(find,mode,s,undo,check,q){
  const stone=find(q.mesh),material=stone.material,mask=find('xr hide');
  const actor=find('night creatures').getObjectByName('the Statue, one mesh');
  const original=actor.material,lining=mask.geometry;
  const level=q.levels[mode.replace(/Empty$/,'')];
  check(mask.visible&&level>0&&material.isMeshStandardMaterial&&material!==original,'wrong plinth');
  const m=material.clone();
  // Keep the room's UV corrections, indirect light, fog, and grade.
  // Only the curved side under the lip gets any energy. Taper at the
  // base and top but keep the carved foot in shadow.
  m.customProgramCacheKey=()=>material.customProgramCacheKey()+'+drum'+level;
  const entry={mode,mesh:stone.name,part:stone.userData.part,level,applied:false};
  m.onBeforeCompile=(gl,r)=>{
    material.onBeforeCompile(gl,r);
    const a='#include <begin_vertex>',b='#include <lights_fragment_end>';
    check(gl.vertexShader.includes(a)&&gl.fragmentShader.includes(b),'missing light map hook');
    const varying='varying vec3 qDrumWorld;\n';
    gl.vertexShader=varying+gl.vertexShader.replace(a,a+'\nqDrumWorld = (modelMatrix * vec4(transformed,1.0)).xyz;');
    gl.fragmentShader=varying+gl.fragmentShader.replace(b,`
    #if defined( RE_IndirectDiffuse )
      float qRadius = length(qDrumWorld.xz - vec2(${q.cx},${q.cz}));
      float qDrop = ${q.lip} - qDrumWorld.y;
      if (abs(qRadius - ${q.r}) < 0.004 && qDrop > 0.0 && qDrop < 1.59) {
        float wash = smoothstep(0.025,0.10,qDrop)
          * (1.0 - smoothstep(1.30,1.59,qDrop)) / (1.0+1.5*qDrop*qDrop);
        irradiance += PI * vec3(0.62,0.85,1.0) * ${level} * wash;
      }
    #endif
    ${b}`);
    entry.applied=true;
  };
  (s.bands??=[]).push(entry);
  undo.push(()=>{
    stone.material=material;m.dispose();
    check(actor.material===original&&mask.visible&&mask.geometry===lining,'figure or cover changed');
  });
  stone.material=m;
}
export function fixed(s,modes){
  eq(s.spots,undefined);
  eq(s.bands,modes.map(mode=>({mode,mesh:drum.mesh,part:'plaster',
    level:drum.levels[mode.replace(/Empty$/,'')],applied:true})));
}
