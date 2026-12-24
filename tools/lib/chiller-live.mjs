// R672. Replay the exact paths used in R671. The early route now
// reaches H7: its left grip occurs 77 steps before the delayed grip.
// Never end a tape at the earlier build's catch or extend an actual catch.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,per,dt} from './listener-walk.mjs';
import {record,init,driver} from './valve-glance-live.mjs';
import {followCatch} from './impact-live.mjs';
import {schedule as prior,watchLamp} from './lattice-live.mjs';
import {watchLever,managed as repaired} from './fuse-live.mjs';
import {route,release,pause,join} from './flue-route.mjs';
const eq=assert.deepStrictEqual;

import {expectedFeeds,plans as previous} from './flue-live.mjs';
export const ages=[17,22,42,85];
export const contact={wait:7366,check:7366,lit:7366,miss:7381};
export const pictures={
  probe:[4384],
  sprint:[7043,7064,7073,7074,7081,7096,7113,7141,7156,7171,7186,7249,7268,
    7278,7279,7289,7291,7365,7366,7381,7456,7771,7964],
  wait:[7043,7119,7156,7201,7356,7366],
  check:[7043,7089,7119,7156,7171,7186,7201,7216,7231,7246,7345,7355,7356,7366],
  lit:[7043,7089,7119,7201,7355,7356,7366],
  miss:[7043,7089,7119,7355,7356,7366,7381]
};
export const order=Object.keys(pictures);
export const tests=['sprint:7043:7081:7186:7279:7291:7366:7964','wait:7043:7366',
  'check:7043:7089:7119:7156:7201:7356:7366','lit:7043:7201:7366','miss:7043:7356:7381'];

// Put the same packet boundaries at the same distances along the run.
// Splitting a held row may not add a button edge or a new orientation.
const offsets=[...new Set(order.slice(1).flatMap(m=>{
  const d=m==='sprint'?release:join;
  return pictures[m].filter(k=>k>d&&k<=d+contact.miss-join).map(k=>k-d);
}))].sort((a,b)=>a-b);

export function schedule(mode,options={}){
  assert(order.includes(mode));
  if(mode==='probe')return prior(mode,options);
  const marks=options.marks??pictures[mode],caught=Object.hasOwn(contact,mode);
  eq(marks.at(-1),caught?contact[mode]:7964);
  eq(marks,pictures[mode].filter(k=>marks.includes(k)));
  const depart=mode==='sprint'?release:join;
  const path=route(mode,[...new Set([...offsets.map(n=>depart+n),...pictures[mode].filter(k=>k>depart)])].sort((a,b)=>a-b));
  const p=watchLever(watchLamp(record(path,mode,marks,true,false,caught,options)));
  eq([p.depart,p.last],[depart,p.timeline.at(-1).k]);
  expectedFeeds(p);
  return caught?followCatch(p,options.marks?[22,42,85]:ages):p;
}
export const managed=m=>schedule(m,{eye:640,letters:true});

// Test the actual emitted controller packets, not just the plan flags.
// On the first run the glove retracts and the head levels while moving.
// Its path is matched, but that contrast is not a pure delay experiment.
export function controls({sprint,wait,check,lit,miss}){
  const old=repaired('hold'),through=check.cut,canonical=old.rows.slice(0,through);
  eq(old.timeline[through-1].k,release);
  const at=(p,side,i)=>p.timeline.slice(through).filter(t=>p.rows[t.i][side].buttons[i]).map(t=>t.k);
  const pull=Array.from({length:12},(_,i)=>7345+i);
  for(const p of [sprint,wait,check,lit,miss]){
    eq(p.rows.slice(0,through),canonical);
    eq(at(p,'left',3),[p.depart+1]);
    eq(at(p,'right',0),p===lit?[]:[7074]);
    eq(at(p,'left',4),p===sprint||p===wait?[]:[7089,7120]);
    eq(at(p,'left',1),p===miss?[]:pull.map(k=>p===sprint?k-pause:k));
    if(p===sprint)continue;
    const same=structuredClone(p.rows);
    for(const {i,k} of p.timeline.slice(through)){
      if(p===wait&&(k===7089||k===7120))same[i].left.buttons[4]=1;
      if(p===lit&&k===7074)same[i].right.buttons[0]=1;
      if(p===miss&&pull.includes(k))same[i].left.buttons[1]=1;
    }
    eq(same.slice(0,check.rows.length),check.rows,p.mode+' has an extra input difference');
  }
  eq(check.rows.slice(0,old.rows.length),old.rows);
  const offset=wait.timeline.find(t=>t.k===join).i+1;
  const moves=(p,i)=>p.rows.slice(i).map(r=>[r.n,r.left.axes,r.left.buttons[3],r.right.axes]);
  const run=moves(sprint,through).slice(0,wait.rows.length-offset);
  eq(run,moves(wait,offset).slice(0,run.length));
  eq(wait.depart-sprint.depart,pause);
  return {through,repair:hash(canonical),offset,pause,run:run.length,sticks:hash(run)};
}
export function plans(){
  const cases={},list={};
  for(const mode of order){
    const p=list[mode]=managed(mode);
    const {query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=p;
    eq(query,{mode:'live',tier:'quest',seed:12,sound:0,xrlight:'right'});
    eq([commands,program,eye],[hash(rows),sha(code),640]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  controls(list);
  return {init,driver,cases};
}


// Hiding points the headset out at the first display in cover. A 60-step
// idle block in the uncaptured tape crosses that edge. Compare the whole
// capture with a single-boundary control, then account for every difference
// to the unsplit control. No exceptions before hiding, or to actor state.
async function hiddenTurn(api,traceLever,plant,plain,ref){
  const early=await traceLever(api,route('sprint',[7366]),plant);
  for(const k of ['steps','events','beats'])eq(ref[k],early[k],k+' differs at matching H7 display');
  eq([plain.steps.length,plain.beats.length],[ref.steps.length,ref.beats.length]);
  const changed=[],facing=[];
  for(const [i,a] of plain.steps.entries()){
    const b=ref.steps[i];eq(a.with(2,b[2]),b,'non-heading change at '+(i+1));
    if(a[2]===b[2])continue;
    eq(b,[53.6,1.5,-Math.PI,0,'still','hidden',6,false,false,false]);
    assert(Math.abs(a[2])<1e-12);changed.push(i+1);
  }
  eq(changed,Array.from({length:58},(_,i)=>7367+i));
  for(const [i,a] of plain.beats.entries()){
    const b=ref.beats[i];
    eq({...a,input:b.input},b,'changed rule outcome at '+a.t);
    if(hash(a.input)===hash(b.input))continue;
    const keys=Object.keys(a.input).filter(k=>JSON.stringify(a.input[k])!==JSON.stringify(b.input[k]));
    console.log('Covered facing',i,a.t,keys);
    eq([a.hidden,a.input.flash,a.input.tablet],[6,false,false]);
    assert(keys.every(k=>['fx','fy','fh','fup'].includes(k)));
    eq({...a.input,...Object.fromEntries(keys.map(k=>[k,b.input[k]]))},b.input);
    facing.push(i);
  }
  eq(facing,[492,493,494]);
  console.log('First hidden display',changed[0],changed.at(-1),ref.steps.length,ref.events.length,hash(early.steps),hash(early.beats));
}

// Compare every step and event with the original controller sequence.
async function verifyRoutes(){
  const {engine}=await import('./dock-throw-replay.mjs');
  const {traceLever}=await import('./trolley-stride-replay.mjs');
  const {plant}=await import('./trolley-pass-play.mjs');
  const {api}=await engine(),list={};
  for(const m of ['direct','dark','torch','pause','read',...order.slice(1)]){
    const base=route(m),plain=await traceLever(api,base,plant);
    const captured=order.includes(m);
    const p=captured?(list[m]=managed(m)):base;
    const ref=captured?await traceLever(api,p,plant):plain;
    const {steps,beats,events,summary:s}=ref;
    if(captured){
      eq(events,plain.events);
      if(m==='sprint')await hiddenTurn(api,traceLever,plant,plain,ref);
      else{eq(steps,plain.steps);eq(beats,plain.beats);}
      eq([p.rows.length,s.steps],[ref.frames.length+2,p.last]);
    }
    const hit=captured?contact[m]:['pause','read'].includes(m)?7141:7096;
    const last=hit??7964;
    eq([s.steps,steps.length,s.t,s.result?.caughtBy,s.result?.catchWhile],
       [last,last,Math.floor((last-1)/per)*dt,hit?'lamp':undefined,
        !hit?undefined:m==='miss'?'idle':captured?'getting in':'travel']);
    const tail=events.filter(e=>e.step>=6960&&e.type!=='aware').map(e=>[e.t,e.type,e.job??e.who??e.hide]);
    eq(tail,[[116,'hunt','lamp'],[116.75,'fixed','J1'],
      ...hit?[[s.t,'caught','lamp']]:[[122.75,'hide','H7'],[129.5,'giveup','lamp']]]);
    console.log('Route '+m,JSON.stringify({changes:s.changes,uses:s.uses.filter(x=>x[0]>release),captured,steps:s.steps,through:s.t,body:s.body,
      sim:s.rules,calls:s.calls,commands:p.commands,tail,reason:s.result?.catchWhile}));
  }
  const baseline=controls(list);
  for(const [m,k,side,button] of [['wait',7089,'left',4],['lit',7074,'right',0],
      ['miss',7355,'left',1],['sprint',7044,'left',3],['check',6991,'left',1]]){
    const p=list[m],buttons=p.rows[p.timeline.find(t=>t.k===k).i][side].buttons;
    const before=buttons[button];
    buttons[button]=1-before;
    assert.throws(()=>controls(list),assert.AssertionError);
    buttons[button]=before;
    eq(controls(list),baseline);
  }
  console.log('Compared',JSON.stringify(baseline));
  console.log('Five shortcuts checked; five routes matched with the first hidden display aligned; five button changes rejected.');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);
  if(args.length)eq(args,['proof']);
  eq(sha(JSON.stringify(previous())+'\n'),'75c03791a0b8eba944558d9aba550e3fbf5402def6491d71e6463df5df8c3653');
  const doc=plans(),all=Object.entries(doc.cases);
  for(const [name,p] of all)console.log(name,p.packets,p.last,p.marks.length,p.commands,p.program,
    name==='probe'?[]:expectedFeeds(managed(name)));
  for(const sample of tests){
    const [m,...t]=sample.split(':'),p=schedule(m,{marks:t.map(Number)});eq(p.rows,managed(m).rows);
  }
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),all.length,
    all.reduce((s,[,p])=>s+p.marks.length,0),all.reduce((s,[,p])=>s+p.packets,0));
  if(args.length)await verifyRoutes();
}
