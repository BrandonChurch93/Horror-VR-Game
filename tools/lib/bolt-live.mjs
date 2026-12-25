// R693. First expose both eyes in motion. Only on separate, held
// draws remove the handle, the locker panel or the inside mask.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {init,driver} from './valve-glance-live.mjs';
import {observeSignal,plans as prior} from './switchback-live.mjs';
import {route,order,isolate,prefix,count,from} from './bolt-route.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export function schedule(mode){
  const tape=route(mode),a=observeSignal(tape,[17567,from-1,from],tape.caught);
  let code=a.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};
  once('open:n.hideOpen[15],','open:n.hideOpen[15],staff:n.hideOpen[5],');
  once("list.push('noLamp');",`list.push('noLamp');
        if(${JSON.stringify(tape.hinges)}.includes(step))list.push('noEdge','noDoor','noHands');
        if(${JSON.stringify(tape.slots)}.includes(step))list.push('through','throughLamp');`);
  once("if(mode==='noPhone'){",`if(mode==='noEdge'||mode==='noDoor'){
            const part=find(mode==='noEdge'?'way edge':'way panel');
            s[mode]=part.matrixWorld.elements.slice();
            mask(part,undo);
          }
          if(mode==='through'||mode==='throughLamp')mask(find('xr hide'),undo);
          if(mode==='noPhone'){`);
  once("if(mode==='noGloves'){","if(mode==='noGloves'||mode==='noHands'){");
  once("mode==='clearLamp'){","mode==='clearLamp'||mode==='throughLamp'){");
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  eq([a.commands,hash(a.rows.slice(0,count)),a.last],[tape.commands,prefix,tape.last]);
  // 'slots' on the parent observer is specifically a Statue-only
  // redraw. H6 unmasking compares the lamp, not the Statue.
  return {...a,code,program:sha(code),hinges:tape.hinges,openings:tape.slots};
}
export function plans(){
  eq(sha(JSON.stringify(prior())+'\n'),'9f77d23d7a369f6b38b92f53e9b3b6d1c39c10c72092b5931a84086d859cd7e0');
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
  console.log('Isolated',JSON.stringify(isolate()));
  for(const [name,v] of Object.entries(doc.cases))
    console.log(name,v.packets,v.last,v.marks.length,v.commands,v.program);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'));
}
