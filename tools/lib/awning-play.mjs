// R690. Replay every 60 Hz body step against the museum and its own
// collisions. Movement before the tent request and the entry animation
// are deliberately separate. Never count the latter as stick travel.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {campaign} from './trolley-pass-play.mjs';
import {engine} from './dock-throw-replay.mjs';
import {mount} from './tree-xr-armour.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {order,route,landmarks,isolate,from,start,tent,contact,stop,windows} from './awning-route.mjs';
import {point,close} from './crossing-play.mjs';
const eq=assert.deepStrictEqual;
export async function play(api,p){
  const props=await mount(api);
  return campaign({...api,makeFix(o){
    o.scene.add(props);
    return api.makeFix(o);
  }},p);
}
export function travel(ref){
  const {steps,summary:s,beats,frames,plan:p}=ref;
  const {motion,legs,stop:end,mm}=p.opts,short=p.mode==='short';
  const {arrival,slide,enter,hidden}=landmarks[motion];
  const speed=rules.player[motion],first=p.labels.stride;
  eq([p.seed,p.cover,p.next,p.hand,p.last,steps.length,s.steps,s.calls,frames.length],
     [9,'H16','H12','left',short?contact:stop,p.last,p.last,Math.ceil(p.last/per),p.rows.length-2]);
  eq([s.tape,s.t,hash(steps),hash(beats),steps[from-1].slice(0,2)],
     [p.commands,(p.last-1)/hz,s.body,s.rules,start]);
  eq([mm,first,speed],[short?199:201,from+hz+1,p.mode==='sneak'?1:4]);
  eq(s.uses.filter(([k])=>k>from),short?[]:[[slide,'free']]);
  eq(s.changes,[[4201,70,'entering'],[4276,71.25,'hidden'],[5296,88.25,'exiting'],[5341,89,'free'],
    ...short?[]:[[enter,(enter-1)/hz,'entering'],[hidden,(hidden-1)/hz,'hidden']]]);
  eq(s.result?.caughtBy??null,short?'statue':null);
  if(short)eq([s.result.tCatch,s.result.catchWhile],[303.75,'idle']);
  eq(beats.filter(b=>b.step>=from&&b.input.hide>=0).map(b=>[b.step,b.input.hide]),short?[]:[[enter-1,11]]);
  let metres=0,moving=0;
  const ends=[p.labels.westAisle,p.labels.southCorner,arrival];
  eq(ends.map((k,i)=>k-(i?ends[i-1]:first-1)),legs);
  for(let k=from+1;k<=p.last;k++){
    const a=steps[k-2],b=steps[k-1],walk=first<=k&&k<=arrival,id=p.mode+' step '+k;
    const phase=short||k<enter?'free':k<hidden?'entering':'hidden';
    eq([b[5],b[7],b[8]],[phase,false,windows.some(([i,j])=>k>=i&&k<j)],id);
    if(phase==='hidden')eq([b[0],b[1],b[6]],[tent.x,tent.y,11],id);
    if(phase!=='free')continue;
    const d=point(b.slice(0,2),a);
    eq([b[4],b[6]],[walk?motion:'still',-1],id);
    close(d,walk?speed/hz:0,id+' distance',1e-9);
    if(walk){
      const axis=k>ends[0]&&k<=ends[1]?1:0;
      close(b[axis]-a[axis],speed/hz,id+' heading',1e-9);
      metres+=d;moving++;
    }
  }
  eq(moving,legs.reduce((a,b)=>a+b,0));
  const actual=steps[arrival-1].slice(0,2);
  close(point(actual,end),0,'tent stop',1e-6);
  assert(point(actual,[tent.ex,tent.ey])<.01);
  return {steps:s.steps,t:s.t,calls:s.calls,speed,moving,metres,legs,actual,slide,mm,
    changes:s.changes.slice(4),body:s.body,rules:s.rules};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  console.log('Left hand changes',isolate());
  for(const k of order)console.log(k,JSON.stringify(travel(await play(api,route(k)))));
}
