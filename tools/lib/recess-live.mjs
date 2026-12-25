// R696. Fresh controller visits on the same installed game. Only the
// controller stream is played; no callback drives the route or a hunter.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {recordEnding} from './daybreak-live.mjs';
import {sprint} from './transom-live.mjs';
import {approach,sample,split,dawn,count,prefix} from './recess-route.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const order=['run','sneak'],contact=32056;
const shared=[31681,split,31772];
const patrol=[37801,37846,37891,37921,37936,37951,37981,38026,38071];
const pictures={
  run:[...shared,31831,31863,31941,32001,32026,32036,32037,32041,32055,contact],
  sneak:[...shared,32136,32448,32508,32533,32543,32544,32551,32626,32644,33060,33081,
    ...patrol,43185,dawn]
};
export function schedule(mode){
  assert(order.includes(mode));
  const fast=mode==='run',last=fast?contact:dawn,marks=pictures[mode];
  const p=sample(approach(mode),mode,last,marks),old=sprint(true);
  eq([p.seed,p.watchRail,p.hand,p.cover,p.next,p.third,p.fourth],[9,true,'left','H16','H12','H6','H19']);
  eq(p.timeline.slice(0,count),old.timeline);eq(old.commands,prefix);
  const a=recordEnding(p,mode,marks,{eye:640},last,old.rows,fast?2:0);
  const grip=[p.labels.takeCloth,p.labels.shortCloth,p.labels.slideCloth];
  const opening=fast?[]:[37891,37936,37981];
  let code=a.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};
  once('first.seed===666','first.seed===9');
  // Keep the same primary rule witness as the preceding visits. The
  // photographed actor, independently selected above, can be different.
  once("q.id==='listener'","q.id==='statue'");
  once('sound:n.sounds,hidden:',`sees:c.sees,knows:c.knowsHide,direct:c.eP,freeze:c.lit,
      guardNode:n.P.node,open:n.hideOpen[15],staff:n.hideOpen[5],
      gallery:[n.hideOpen[18],n.hideOpen[19]],pace:n.P.mode,lit:n.playerLit(),exit:n.P.exiting,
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
        check(r.edge?.code==='H19'&&r.bar&&!draw.drawn,'not the curtain grip');
        list.push('edgeOnlyOut','glovesOut');
      }
      if(r.phase==='night'&&${JSON.stringify(opening)}.includes(step)){
        check(r.hide.on&&r.hide.i===18&&!r.veil.dark,'not inside H19');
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
  eq([a.commands,a.last,a.caught],[hash([...p.rows,...a.extra]),last,fast]);
  return {...a,code,program:sha(code),recess:{grip,opening}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [r,s]=order.map(schedule);
  eq(r.rows.slice(0,count+6),s.rows.slice(0,count+6));
  for(const v of [r,s]){
    const {rows,ages,marks,commands,program}=v;
    console.log(v.mode,rows.length,ages.length,commands,program,marks);
  }
}
