// R740. Observe H11/H12 on the running night rather than inferring
// that an apparent door is usable. The body and night make all calls.
// node tools/lib/postern-play.mjs early late short walk
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {play as keypad,equipment} from './backtrack-play.mjs';
import {route,routes,fork} from './postern-route.mjs';
import {hash} from './listener-walk.mjs';
export {equipment};
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(4);
export async function play(lib,p){
  const {api}=lib,spots=[],entry=[];
  const watched={...api,makeWay(o){
    const w=api.makeWay(o),g=o.game,b=g.body.state;
    return {...w,frame(opts){
      w.frame(opts);
      if(b.steps<fork||g.phase!=='night')return;
      const {night,seed,brain}=g.session;
      eq([seed,brain],[19,null]);
      const open=g.body.hides.filter(h=>['H11','H12'].includes(h.code)).map(h=>[h.code,h.i,!!night.hideOpen[h.i]]);
      eq(open,[['H11',10,true],['H12',11,false]]);
      if(!spots.length)spots.push(...open);
      if(b.hidden===10||w.state().cur?.code==='H11')
        entry.push([b.steps,b.hidden,night.P.hidden,night.P.entering,night.C[1].knowsHide]);
    }};
  }};
  const v=await keypad({...lib,api:watched},p);eq(spots.length,2);
  return {...v,spots,entry};
}
export function report(v){
  const {steps,p,uses,changes,beats,frames,report}=v,events=beats.filter(b=>b.t>=322);
  const last=events.at(-1),where=b=>[b.t,...b.guard.map(round),b.actors[1].mode,round(b.actors[1].direct)];
  console.log('Run',p.path,steps.length,p.commands,hash(steps),hash(beats),last.jobs,report?.line??'in play');
  console.log('Result',JSON.stringify([uses.slice(4),changes.slice(8),v.turns.slice(2),where(last),v.spots]));
  const chase=events.filter(b=>b.t<344);
  console.log('Hunt',JSON.stringify(chase.filter((b,i)=>!i||b.events.length||b.actors[1].mode!==chase[i-1].actors[1].mode)
      .map(b=>[...where(b),b.actors[1].seen,b.actors[1].knows,b.events])));
  console.log('Closest',JSON.stringify(where(chase.reduce((a,b)=>a.actors[1].direct<b.actors[1].direct?a:b))),
    'after',JSON.stringify(events.filter(b=>b.t>=344&&b.events.length).map(b=>[b.t,b.events]).slice(-10)));
  for(const f of frames)if(f.ph!=='night'||/^box-(east|cannon|case|west|grip|hold|full|entry|inside|slit|page|end)$/.test(f.label))
    console.log(f.label,f.k,f.t,round(f.x),round(f.z),f.pace,f.phase,f.cur?.code,f.cur?.mode,f.cur?.d,f.prompt,f.words?.lines);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const lib=await equipment(),args=process.argv.slice(2);
  for(const name of args.length?args:Object.keys(routes))report(await play(lib,route(name)));
}
