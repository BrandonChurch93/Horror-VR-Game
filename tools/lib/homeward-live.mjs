// R702. The same right controller both directs the flashlight and
// drives the smooth turn. Record the Statue, the left grip and both eyes.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {homeReport,curtainReport} from './daybreak-live.mjs';
import {route,order,points,control,count} from './homeward-route.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export function schedule(mode){
  const p=route(mode),marks=points[mode];
  return observe(p,mode,marks);
}
export function observe(p,mode,marks){
  const escape=mode==='rush'||mode==='beat';
  assert(order.includes(mode)||mode==='latched'||escape);
  eq([p.seed,p.watchRail,p.hand,p.cover,p.next,p.third,p.fourth,p.fifth],
    [9,true,'left','H16','H12','H6','H19','H22']);
  eq(p.timeline.slice(0,count),control.timeline);
  return observeRoom(p,homeReport(p,mode,marks,control.rows),escape);
}
export function observeCurtain(p,marks){
  eq([p.watchRail,p.watchSheets,p.hand,p.cover,p.next,p.third,p.locker],
    [true,undefined,'left','H16','H12','H6',undefined]);
  return observeRoom(p,curtainReport(p,marks),false);
}
function observeRoom(p,a,escape){
  const grip=p.locker?[39443,39451,39452]:[];
  const opening=p.locker&&!p.caught&&!escape?[39721,39751,39811]:[];
  let code=a.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};
  once('first.seed===666','first.seed===9');
  // Keep the same primary rule witness as the preceding visits. The
  // photographed actor, independently selected above, can be different.
  once("q.id==='listener'","q.id==='statue'");
  once('sound:n.sounds,hidden:',`sees:c.sees,knows:c.knowsHide,direct:c.eP,freeze:c.lit,
      guardNode:n.P.node,open:n.hideOpen[15],staff:n.hideOpen[5],
      gallery:[n.hideOpen[18],n.hideOpen[19]],office:n.hideOpen[21],pace:n.P.mode,lit:n.playerLit(),exit:n.P.exiting,
      cast:n.C.map(o=>({id:o.id,awake:o.awake,mode:o.mode,at:n.posOf(o),
        node:o.node,sees:o.sees,knows:o.knowsHide,heard:o.heardAt,heardHide:o.heardHide,
        path:o.dP,direct:o.eP})),sound:n.sounds,hidden:`);
  once('wheel:t.fix.pieces.J4,',`wheel:t.fix.pieces.J4,windowPart:t.fix.pieces.J8,
      windowGrip:a.player?G.things().grips.filter(g=>g.code==='J8'):null,
      windowSignal:a.player?G.things().tellLight.tells.find(q=>q.code==='J8'):null,`);
  // The moving exposure is already saved. Test physical occlusion only
  // on additional stopped frames, restoring all layers between reads.
  once("if(s.head)list.push('pursuer');list.push('again');",`
      if(s.head)list.push('pursuer');
      if(r.phase==='night'&&${JSON.stringify(grip)}.includes(step)){
        check(r.edge?.code==='H22'&&r.bar&&!draw.drawn,'not the locker grip');
        list.push('edgeOnlyOut','glovesOut');
      }
      if(r.phase==='night'&&${JSON.stringify(opening)}.includes(step)){
        check(r.hide.on&&r.hide.i===21&&!r.veil.dark,'not inside H22');
        list.push('unlined','unlinedEmpty');
      }
      list.push('again');`);
  once("if(mode==='pursuer'){",`if(mode==='edgeOnlyOut'){
            const edge=find('way edge');
            s.edgeWorld=edge.matrixWorld.toArray();mask(edge,undo);
          }
          if(mode==='glovesOut'){
            const hands=new Set();
            for(const scene of window.__motionScenes)scene.traverse(o=>{
              if(o.name==='xr hand')hands.add(o);
            });
            check(hands.size===2,'hand count');s.hands=hands.size;
            for(const hand of hands)mask(hand,undo);
          }
          if(mode.startsWith('unlined'))mask(find('xr hide'),undo);
          if(mode==='pursuer'||mode==='unlinedEmpty'){`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  eq(a.query,{mode:'live',tier:'quest',seed:9,sound:0,xrlight:'right'});
  eq([a.commands,a.last,a.caught],[hash([...p.rows,...a.extra]),p.last,p.caught]);
  return {...a,code,program:sha(code),homeward:{grip,opening}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const mode of order){
    const p=schedule(mode);
    console.log(mode,p.rows.length,p.extra.length,p.marks.length,p.commands,p.program);
  }
}
