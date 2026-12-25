// Read the native two-eye game. Take the live exposure before every
// held comparison. No change to the steel, hiding shell or lighting.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {observeSignal} from './switchback-live.mjs';
import {hash,sha} from './listener-walk.mjs';
import {route,order,isolate,out} from './transom-route.mjs';
import {trip} from './transom-gallery.mjs';
const eq=assert.deepStrictEqual;
export const visits=[...order,'run'];
// Re-run the complete input, not the preceding visit's state. Photograph
// its last clear pose as an anchor and avoid repeating the other stills.
export function sprint(level){
  const p=trip('run'),l=p.labels;
  const galleryMasks=[l.freeEdge,l.swingLeaf12,l.releaseLeaf,l.takeLatch,
    l.twistLatch11,l.twistLatch12,l.settleLatch];
  const marks=[out,l.atAntiquities,l.roundHead,l.pastArch,l.byWindow,...galleryMasks];
  eq(p.rows.slice(0,route('wait').rows.length),route('wait').rows);
  eq(marks.at(-1),p.last);
  const tape={...p,flap:[],marks,galleryMasks};
  if(!level)return tape;
  // The original wrist replay looks 18 degrees up. Compare a level
  // gaze, starting only at the free edge of the leaf. Keep every
  // input, including controller orientations and timing, otherwise intact.
  const rows=structuredClone(p.rows);
  let changed=0;
  for(const {i,k} of p.timeline)if(k>l.faceWindow){
    const head=rows[i].head;
    eq(head.slice(3),[Math.fround(Math.sin(Math.PI/20)),0,0,Math.fround(Math.cos(Math.PI/20))]);
    head.splice(3,4,0,0,0,1);
    changed++;
  }
  eq(changed,42);
  eq(hash(p.rows),p.commands);
  return {...tape,rows,commands:hash(rows),level:true};
}
export function schedule(mode){return program(mode,false);}
export function levelSchedule(mode){eq(mode,'run');return program(mode,true);}
function program(mode,level){
  const tape=mode==='run'?sprint(level):route(mode);
  const a=observeSignal(tape,[],tape.caught);
  let code=a.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};
  once('open:n.hideOpen[15],','open:n.hideOpen[15],staff:n.hideOpen[5],');
  once('phone:t.fix.pieces.J2,',`phone:t.fix.pieces.J2,windowPart:t.fix.pieces.J8,
      windowGrip:a.player?G.things().grips.filter(g=>g.code==='J8'):null,
      windowSignal:a.player?G.things().tellLight.tells.find(q=>q.code==='J8'):null,`);
  if(tape.galleryMasks){
    once("list.push('noLamp');",`if(${JSON.stringify(tape.galleryMasks)}.includes(step)){
          // Look up the actual thin signal box in the room batch. Do
          // not infer that the player saw it just from the rule flag.
          const marks=[],xyz=boxes.position.clone(),world=boxes.matrixWorld.clone();
          for(let j=0;j<boxes.count;j++){
            boxes.getMatrixAt(j,world);world.premultiply(boxes.matrixWorld);
            xyz.setFromMatrixPosition(world);
            if(Math.hypot(xyz.x-58,xyz.y-1.18,xyz.z-39.814)<.001)marks.push({
              j,matrix:world.toArray(),rgb:Array.from(boxes.instanceColor.array.slice(j*3,j*3+3))});
          }
          check(marks.length===1,'window signal count '+marks.length);
          s.indicator=marks[0];
          list.push('noLeaf','noLatch','noGloves');
        }
        list.push('noLamp');`);
    once("if(mode==='noKeys'){",`if(mode==='noLeaf'||mode==='noLatch'){
            const part=find(mode==='noLeaf'?'window_leaf@J8':'window_latch@J8');
            s[mode]=part.matrixWorld.elements.slice();
            mask(part,undo);
          }
          if(mode==='noKeys'){`);
  }
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  eq([a.query,a.eye,a.commands,a.last],[{mode:'live',tier:'quest',seed:9,sound:0,xrlight:'right'},640,hash(tape.rows),tape.last]);
  return {...a,code,program:sha(code)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  console.log('X edges through contact',isolate());
  for(const k of visits){
    const p=schedule(k);console.log(k,p.rows.length,p.ages,p.commands,p.program,p.marks);
  }
  const p=levelSchedule('run');
  console.log('level',p.rows.length,p.ages,p.commands,p.program,p.marks);
}
