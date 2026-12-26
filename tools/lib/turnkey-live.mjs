// R721. Same application, separate visits from the real title. No
// feedback from the game enters a controller packet. The listener is
// measured on the run; switch to the Statue on the late quiet approach.
// node tools/lib/turnkey-live.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per,rules} from './listener-walk.mjs';
import {driver,init,record} from './valve-glance-live.mjs';
import {followCatch} from './impact-live.mjs';
import {cabinet} from './portico-live.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {first,after,aisle,inspect,linger} from './catchplate-exit.mjs';
import {schedule as locker} from './catchplate-live.mjs';
import {playCover} from './earpiece-replay.mjs';
import {route,alarm,approachEnd,contact} from './turnkey-route.mjs';
import {play} from './turnkey-play.mjs';
const eq=assert.deepStrictEqual;
const end=Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz);
export const order=['run','sneak'],ages=[1,6,16,22,42,end-2,end+1];
export const grip=[34973,34976,34977],fork=35086;
const shared=[32221,...grip,35026,fork];
const marksByPace={
  run:[...shared,35219,35283,35326,35366,35426,35446,contact-1,contact],
  sneak:[...shared,35617,35875,36205,36601,37063,37633,approachEnd,
    37740,37771,37816,37860,37875,37876,37921,37965,37966,37996,38043,38089]
};
eq([hz,per,end],[60,15,84]);
export function schedule(mode){
  const raw=route(mode),caught=mode==='run',marks=marksByPace[mode],l=raw.labels;
  eq([l.insideBar,l.gripBar,l.pushBar3,l.pushBar4,l.firstOutside,l.clearOfBar],[34972,...grip,35026,fork]);
  // A second exposure on the last open tablet frame must be due
  // before a held comparison. Split only identical stationary poses.
  const cuts=[...marks,...caught?[]:[38023,38033]].sort((a,b)=>a-b);
  const p=markPackets(raw,cuts);
  const a=record({...p,lattice:false,watchRail:false},mode,marks,true,false,caught,{eye:640,letters:true});
  eq([a.timeline.at(-1).k,a.last],[a.last,caught?contact:raw.last]);
  const windows=[...raw.windows,...caught?[]:[[l['J7-open-list'],l['J7-close-list']]]];
  eq(a.timeline.filter(t=>a.rows[t.i].left.buttons[4]).map(t=>t.k),windows.flat());
  for(const [u,d] of windows){
    const on=a.timeline.filter(t=>u<=t.k&&t.k<d).map(t=>t.k);
    eq([on.length,on[0],on.at(-1)],[4,u,d-1]);
    assert(!on.slice(0,-1).some(k=>marks.includes(k)));
  }
  let code=a.code;
  function once(x,y){eq(code.split(x).length,2,x);code=code.replace(x,()=>y);}
  once('first.seed===666','first.seed===7');
  once('sound:n.sounds,hidden:',`sees:c.sees,knows:c.knowsHide,direct:c.eP,guardNode:n.P.node,
      open:n.hideOpen[1],other:n.hideOpen[0],staff:n.hideOpen[5],
      flash:n.P.flash,tablet:n.P.tablet,own:n.P.own,dockLight:n.roomLitEff(s.R.dock),
      grace:n.C[1].graceUntil,ray:[n.C[1].px,n.C[1].py,n.P.px,n.P.py],
      cast:n.C.map(o=>({id:o.id,awake:o.awake,mode:o.mode,at:n.posOf(o),
        node:o.node,sees:o.sees,knows:o.knowsHide,heard:o.heardAt,heardHide:o.heardHide,
        path:o.dP,direct:o.eP})),sound:n.sounds,hidden:`);
  once('inner:w.inner,','inner:w.inner,van:w.grips.given.H2,staff:w.grips.given.H6,');
  once('wheel:t.fix.pieces.J4,',`cupboard:t.fix.pieces.J9,phone:t.fix.pieces.J2,nightClock:a.clock,
      recorder:b.steps>=9436?t.fix.pieces.J11:null,`);
  const points=[...p.points,[fork,49.2,1.45],...caught?[]:[[approachEnd,58.5,23.2]]];
  const start=caught?99999:p.caseAt.ready-64,finish=caught?99999:p.caseAt.stop+31;
  const plan=cabinet({...a,code,program:sha(code),points,windows,watchRail:true},caught?2:0,[alarm+1,36601,start,finish]);
  return caught?followCatch(plan,ages):plan;
}

export function plans(){
  const cases={},schedules=order.map(schedule),prefix=locker('pull');
  for(const p of schedules){
    const {mode,query,eye,commands,code,program,marks,rows,ages=[],last,caught}=p;
    eq([query,eye,commands,program],[{mode:'live',tier:'quest',seed:7,sound:0,xrlight:'right'},640,hash(rows),sha(code)]);
    eq(rows.slice(0,first),prefix.rows);eq(p.timeline.slice(0,first),prefix.timeline);
    eq(p.timeline[first-1].k,after);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  const [run,sneak]=schedules,i=run.timeline.find(o=>o.k===fork).i+1;
  eq(run.timeline.slice(0,i),sneak.timeline.slice(0,i));eq(run.rows.slice(0,i),sneak.rows.slice(0,i));
  eq([run.rows[i].left.buttons[3],sneak.rows[i].left.buttons[3]],[1,0]);
  return {driver,init,cases};
}
// Use the pre-existing unsplit, unextended approach as a second
// controller trace. Nothing after the case arrival participates in
// calculating its distance or its two doorway crossings.
export async function rehearsal(api,p){
  const original=await playCover(api,aisle(p.mode,linger)),prior=inspect(original);
  const q=await play(api,p),end=original.summary.steps;
  eq(hash(q.steps.slice(0,end)),original.summary.body,p.mode+' movement');
  eq(hash(q.beats.filter(b=>b.step<end)),original.summary.rules,p.mode+' ticks');
  eq(q.events.filter(b=>b.step<end),original.events);
  const s=q.summary;
  eq([s.steps,s.t,s.result?.caughtBy??null,prior.metres],[p.last,p.caught?591:634.75,p.caught?'listener':null,p.caught?25:42.45]);
  eq(q.events.filter(e=>e.type==='fixed').map(e=>[e.job,e.t]),
    [['J9',314.5],['J2',359.5],...p.caught?[]:[['J7',632.75]]]);
  return {prior,q,receipt:{body:s.body,rules:s.rules,charges:hash(q.charges),cabinet:hash(q.cabinet),prior:hash(prior)}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),{engine}=await import('./dock-throw-replay.mjs'),{api}=await engine(),out=[];
  for(const mode of order){
    const p=schedule(mode),{receipt,prior}=await rehearsal(api,p);
    console.log('Tape',mode,p.rows.length,p.marks.length,p.last,p.commands,p.program,JSON.stringify(receipt));
    console.log('Approach',JSON.stringify(prior));out.push(receipt);
  }
  console.log('Rehearsal',hash(out),'Programs',hash(doc));
}
