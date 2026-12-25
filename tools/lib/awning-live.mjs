// R690. Start at the title. Observe the actual tent slide, the next
// repair on the tablet, and the Statue on both sides of the fabric.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {record,driver,init} from './valve-glance-live.mjs';
import {statueRecording} from './diorama-live.mjs';
import {sensorRecording,plans as prior} from './crossing-live.mjs';
import {route,order,landmarks,isolate,prefix,count} from './awning-route.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export function schedule(mode){
  const tape=route(mode),caught=mode==='short';
  const flags=record(tape,mode,tape.marks,true,false,caught,{eye:640});
  const a=sensorRecording(statueRecording(flags,tape,caught,[]),tape,[]);
  const {slide}=landmarks[tape.opts.motion];
  const flap=[slide-12,slide-11,slide-1,slide];
  let code=a.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};
  // Only after the moving frame. Use the real visible object, not
  // the position reported by the input test, for the layer subtraction.
  once("list.push('noKeys','noGloves');",`list.push('noKeys','noGloves');
      if(${JSON.stringify(flap)}.includes(step))list.push('noFlap','noGloves');`);
  once("if(mode==='noKeys'){",`if(mode==='noFlap'){
            const edge=find('way edge');
            s.edgePose=edge.matrixWorld.elements.slice();
            mask(edge,undo);
          }
          if(mode==='noKeys'){`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  eq([a.commands,hash(a.rows.slice(0,count)),a.last],[tape.commands,prefix,tape.last]);
  return {...a,code,flap,program:sha(code)};
}
export function plans(){
  eq(sha(JSON.stringify(prior())+'\n'),'5b04234674089b16f433b07fe5816a6b46660c7ac92115024d39cfbae7e3c7f8');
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
