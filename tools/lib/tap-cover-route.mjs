// R502. Same night, same crouch, same turn toward cover. Letting go is
// real controller input, not an edit of the tap, patrol or night clock.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {routes} from './early-xr-route.mjs';
import {first} from './wrist-route.mjs';
import {expanded} from './doorway-route.mjs';
import {query,eye} from './van-xr-route.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';

const eq=assert.deepEqual;
export const seam=564, modes=['turn','retake'];
export const prefix='3bc8e06d54023f85662411b657a112d1b505fc290c927d3a8676669e8d9a8299';
export const poses=[580,581,582,583,584,585,586,587];
// Body steps are the timebase. A readback never splits a held input.
export function route(mode){
  assert(modes.includes(mode));
  const {early,tape,request,pending,rise}=routes(),p=first('J12');
  eq([hz,per,eye,tape.seed,rise,request,pending],[60,15,320,32,576,598,599]);
  eq(hash(early),'be6f9b4f72bbb8f205bd53aab9123863c988414198634351375527c9242375ca');
  eq(early.slice(0,551),p.approach);eq(hash(p.approach),prefix);
  const list=structuredClone(early),g=list[seam-1];
  eq(g.left.buttons,[0,1,0,0,0,0,0]);
  eq(g.left.rot,[0,Math.fround(-Math.sin(Math.PI/8)),0,Math.fround(Math.cos(Math.PI/8))]);
  const extra=mode==='retake'?2:0,delay=extra?per:0;
  if(extra){
    const open=structuredClone(g),take=structuredClone(g);
    open.left.buttons[1]=0;open.n=per-1;take.n=1;
    list.splice(seam,0,open,take);
  }
  eq([...list.slice(0,seam),...list.slice(seam+extra)],early);
  const idx=i=>i<seam?i:i+extra;
  // Let the undisturbed patrol cross the opening if the guard survives.
  // A real interruption stops the driver even when a row has time left.
  const rows=list.slice(0,idx(650)+1);
  const look=[550,563,573,574,578,...poses,590,594,598,600,605,606,608,640,650].map(idx);
  if(extra)look.push(seam,seam+1);
  let k=-hz;
  const timeline=rows.map(({n},i)=>{
    assert(Number.isSafeInteger(n)&&n<=(hz)&&n>=(i<3?0:1));
    return {k:k+=n,sample:look.includes(i)};
  });
  const step=i=>timeline[idx(i)].k;
  const marks=timeline.filter(t=>t.sample).map(t=>t.k);
  eq([step(2),step(550),step(563),marks.length],[0,p.turn,22511,look.length]);
  eq([573,575,576,577,578,579,580,587,598,600,605,606,608,640,650].map(i=>step(i)-delay),
    [22561,22563,22564,22571,22607,22649,22664,22769,22827,22831,22906,22936,23056,23326,23376]);
  const {turn,face,black}=rules.stage.catch;
  const dark=Math.round((turn+face)*hz),title=Math.round((turn+face+black)*hz);
  eq([dark,title],[84,180]);
  const after=[3,9,18,33,54,72,dark,dark+1,120,title-1,title];
  const payload={rows,marks,after,eye,handsAndFloor:true};
  const held=expanded(rows);
  eq(held.length,k);
  return {mode,code:'J12',seed:tape.seed,query:{...query,seed:tape.seed},timeline,
    delay,extra,idx,step,commands:hash(rows),held:hash(held),end:k,payload,tape,list};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const mode of modes){
    const p=route(mode);
    console.log('Route',JSON.stringify({mode,rows:p.payload.rows.length,commands:p.commands,
      held:p.held,approach:prefix,steps:p.end,marks:p.payload.marks}));
  }
}
