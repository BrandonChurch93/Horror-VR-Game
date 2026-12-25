// R692. Controller and catch recording. A second tablet-free layer
// distinguishes the player looking away from the screen hiding a threat.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {init,driver} from './valve-glance-live.mjs';
import {phoneRecording,plans as prior} from './bellwire-live.mjs';
import {order,route,receiver,isolate,prefix,count,last} from './switchback-route.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export function schedule(mode){
  const tape=route(mode);
  eq(tape.last,last);
  return observeSignal(tape,receiver,true);
}
// Later visits can continue after the same green signal. Keep the
// R692 observer and its exact program identity for both old visits.
export function observeSignal(tape,tips,caught){
  const a=phoneRecording(tape,tips,16966,caught);
  let code=a.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};
  once("if(draw.board)list.push('bareLamp');",`if(draw.board)list.push('bareLamp');
        if(draw.drawn)list.push('clearLamp');`);
  once("if(mode==='noLamp'||mode==='bareLamp'){",
    "if(mode==='noLamp'||mode==='bareLamp'||mode==='clearLamp'){");
  // Identify the actual alert band by its room mount, not its colour.
  // Keep its instance transform for independent projection in each eye.
  once("if(mode==='noFlap'||mode==='noPhone'){",`if(mode==='noPhone'){
            const marks=[],xyz=boxes.position.clone(),world=boxes.matrixWorld.clone();
            for(let j=0;j<boxes.count;j++){
              boxes.getMatrixAt(j,world);world.premultiply(boxes.matrixWorld);
              xyz.setFromMatrixPosition(world);
              if(Math.hypot(xyz.x-42.168,xyz.y-1.12,xyz.z-2.2)<.001)marks.push({
                j,matrix:world.toArray(),rgb:Array.from(boxes.instanceColor.array.slice(j*3,j*3+3))});
            }
            check(marks.length===1,'phone signal count '+marks.length);
            s.indicator=marks[0];
          }
          if(mode==='noFlap'||mode==='noPhone'){`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  eq([a.commands,hash(a.rows.slice(0,count)),a.last],[tape.commands,prefix,tape.last]);
  return {...a,code,program:sha(code),compareLCD:true};
}
export function plans(){
  eq(sha(JSON.stringify(prior())+'\n'),'2f207677502d0f6b23d7872eadbe8d7d591abc7d452eebc2cff502aef5f85202');
  isolate();
  const cases={};
  for(const mode of order){
    const {query,eye,commands,code,program,marks,rows,ages,last,caught}=schedule(mode);
    eq([query,eye,commands,program],[{mode:'live',tier:'quest',seed:9,sound:0,xrlight:'right'},640,hash(rows),sha(code)]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans();
  console.log('Isolated',JSON.stringify(isolate()));
  for(const [name,v] of Object.entries(doc.cases))
    console.log(name,v.packets,v.last,v.marks.length,v.commands,v.program);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'));
}
