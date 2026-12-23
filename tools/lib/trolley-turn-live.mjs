// R604. A tracked glance, not a rotation of the game rig or an enemy
// lookup. Every controller reading comes from the checked 55 s walk.
// node tools/lib/trolley-turn-live.mjs plan | stock OUT
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {look,turn,angle,perStep} from './trolley-look.mjs';
import {candidate,planFor} from './passage-live.mjs';
import {itinerary,observer,capture,load,layers} from './trolley-pass-live.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const inspect=[5131,5146,5178];
// The first *display* at each settled heading is later than the body
// step reaching that heading. Do not insert a synthetic display.
export const marks=[4792,4875,4878,4895,4981,5058,5116,...inspect,5223,5238,5298,6015];
export function plan(){
  const base=itinerary('pass'),p=look(base),{labels:L,timeline}=p;
  const q=planFor('turn',p,marks,L.dark,L.waits);
  const liveAt=timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
  Object.assign(q.payload,{liveAt,inspect,layers:{shell:layers.shell}});
  eq([p.rows.length,p.commands,p.moved,L.inside,L.end],[326,
    '97a023c84146233049ddd48988db4b7e2413d3887d5ff9a8801e881321908f34',[4937,5267],4878,6015]);
  eq(timeline[liveAt[2]-1].k,4875);
  eq(liveAt.map(i=>timeline[i].k),marks);
  eq([4981,5058,...inspect,5223,5298].map(k=>angle(k)),[45,90,90,90,90,45,0]);
  const inputs=r=>perStep(r).map(s=>{
    const {head,...t}=JSON.parse(s);return [...head.slice(0,3),t];
  });
  eq(inputs(p),inputs(base));eq(p.turn,turn);eq(p.base,base.commands);
  return q;
}
export function saved(dir){return load(dir,'turn',plan());}
export async function record(out,build){
  const q=plan();
  await capture(q.mode,out,build,q);
  const {v,visit,observations}=saved(out);
  eq(v.summary,build.summary);
  console.log('Turn recording',JSON.stringify({visit,observations,commands:v.commands,program:v.program,
    packets:v.log.length,updates:v.beats.length,samples:v.shots.length}));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(op==='plan'?!dir:op==='stock'&&dir);
  const p=plan(),code=observer(p);
  // Parse without driving a browser, then issue only the sealed tape.
  new Function('return '+code);
  console.log('Turn plan',JSON.stringify({commands:p.commands,code:sha(code),marks,inspect,turn}));
  if(op==='stock')await record(dir,await candidate());
}
