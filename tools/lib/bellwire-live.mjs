// R691. A single title-to-contact visit. Omission layers are stopped
// diagnostics only. Keep the Statue projection independent of the lamp.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {record,driver,init} from './valve-glance-live.mjs';
import {statueRecording} from './diorama-live.mjs';
import {sensorRecording} from './crossing-live.mjs';
import {plans as prior} from './awning-live.mjs';
import {route,order,isolate,prefix,count,attempts} from './bellwire-route.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export function schedule(mode){
  return phoneRecording(route(mode),mode==='now'?attempts:[],mode==='now'?17236:null);
}
// The continuation can take the same handset and lantern readings
// without changing any of the original three observer programs.
export function phoneRecording(tape,receiver,lantern,caught=true){
  const {mode,flap}=tape;
  const flags=record(tape,mode,tape.marks,true,false,caught,{eye:640});
  const a=sensorRecording(statueRecording(flags,tape,caught,[]),tape,[]);
  let code=a.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};

  once('keys:t.fix.pieces.J6,',`keys:t.fix.pieces.J6,phone:t.fix.pieces.J2,
      hook:a.player?G.things().grips.filter(g=>g.code==='J2'):null,
      signal:a.player?G.things().tellLight.tells.find(q=>q.code==='J2'):null,`);
  once("list.push('noKeys','noGloves');",`list.push('noKeys','noGloves');
      if(${JSON.stringify(flap)}.includes(step))list.push('noFlap','noGloves');
      if(${JSON.stringify(receiver)}.includes(step))list.push('noPhone','noGloves');
      if(${!!lantern}&&step>=${lantern}){
        const rig=find('night creatures').getObjectByName('lamp'),bulbs=[],lights=[];
        rig.traverse(o=>{
          if(o.isMesh&&o.material.isMeshBasicMaterial&&o.geometry.parameters?.radius===.06)bulbs.push(o);
          if(o.isSpotLight)lights.push(o);
        });
        check(lights.length===1&&bulbs.length===1&&lights[0].parent===bulbs[0].parent,'wrong lantern');
        const pos=o=>pose(o).slice(12,15);
        s.lantern={head:X.headIn(1,eye,eye).map(ranges),bulb:pos(bulbs[0]),light:pos(lights[0]),
          power:lights[0].intensity,feet:pos(rig)};
        list.push('noLamp');
        if(draw.board)list.push('bareLamp');
      }`);
  once("if(mode==='noKeys'){",`if(mode==='noFlap'||mode==='noPhone'){
            const edge=find(mode==='noFlap'?'way edge inside':'phone_handset@J2');
            s.partPose=edge.matrixWorld.elements.slice();
            mask(edge,undo);
          }
          if(mode==='noLamp'||mode==='bareLamp'){
            const n=X.leaveOut(1,true);
            undo.push(()=>check(X.leaveOut(1,false)===n,'restore Lamplighter'));
            s.lantern.parts??=n;check(n>0&&n===s.lantern.parts,'wrong Lamplighter');
          }
          if(mode==='noKeys'){`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  eq([a.commands,hash(a.rows.slice(0,count)),a.last],[tape.commands,prefix,tape.last]);
  return {...a,code,flap,receiver,lantern,bellwire:true,program:sha(code)};
}
export function plans(){
  eq(sha(JSON.stringify(prior())+'\n'),'509f5953651909b7ed3b842a43d42c3b350493db182f6454c16d52eb9148cd90');
  isolate();
  const cases={};
  for(const mode of order){
    const {query,eye,commands,code,program,marks,rows,ages=[],last,caught}=schedule(mode);
    eq([query,eye,commands,program],[{mode:'live',tier:'quest',seed:9,sound:0,xrlight:'right'},640,hash(rows),sha(code)]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans();
  for(const [name,v] of Object.entries(doc.cases))
    console.log(name,v.packets,v.last,v.marks.length,v.commands,v.program);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'));
}
