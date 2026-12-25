// R700. Record what the player gets before doing any stopped redraw.
// The 631 and 635 s departures continue through the actual cut to black.
// The 640 s visit stops at the same one-second pause as the 635 s visit.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {witness} from './relay-office-live.mjs';
import {statueRecording} from './diorama-live.mjs';
import {route,order} from './parting-route.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;

export function schedule(mode){
  const tape=route(mode),{hands,marks,caught}=tape;
  const a=witness(tape,mode,marks,false,{eye:640});
  const p=statueRecording({...a,caught},tape,caught,[]);
  let code=p.code;
  function once(x,y){eq(code.split(x).length,2,x);code=code.replace(x,()=>y);}
  once('open:n.hideOpen[15],','open:n.hideOpen[15],gallery:n.hideOpen[18],');
  once("list.push('again');",`
      if(${JSON.stringify(hands)}.includes(step)){
        check(r.phase==='night'&&r.hide.on&&r.hide.i===18&&r.inner&&r.edge?.code==='H19'
          &&r.edge.mode==='out','missing inside grip '+step);
        list.push('noInner','noGloves');
        if(draw.board)list.push('bareInner','bareGloves');
      }
      if(r.veil.dark>.001&&!r.caught?.black){
        list.push('unveiled','unveiledPursuer');
      }
      list.push('again');`);
  once("if(mode.startsWith('slot'))",`
          if(mode.endsWith('Inner'))mask(find('way edge inside'),undo);
          if(mode.endsWith('Gloves')){
            const groups=new Set();
            for(const scene of window.__motionScenes)scene.traverse(o=>{
              if(o.name==='xr hand')groups.add(o);
            });
            check(groups.size===2,'glove count');s.hands=groups.size;
            for(const group of groups)mask(group,undo);
          }
          if(mode.startsWith('unveiled')){
            const dark=find('xr dark');
            check(dark.isMesh&&dark.parent.isCamera&&dark.material.opacity===r.veil.dark,'wrong veil');
            mask(dark,undo);
          }
          if(mode.startsWith('slot'))`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  eq([p.commands,p.last,p.query],[hash(tape.rows),tape.last,
    {mode:'live',tier:'quest',seed:9,sound:0,xrlight:'right'}]);
  return {...p,parting:hands,code,program:sha(code)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const mode of order){
    const p=schedule(mode);
    console.log('Plan',mode,p.rows.length,p.last,p.marks.length,p.commands,p.program,p.ages??[]);
  }
}
