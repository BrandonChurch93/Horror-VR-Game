// R671. One normal night from the title to the first restored circuit.
// The second hiding place is not a checkpoint. All five visits walk to
// it with the player's sticks, fresh click, open hand or sliding grip.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,rules} from './listener-walk.mjs';
import {record,init,driver} from './valve-glance-live.mjs';
import {followCatch} from './impact-live.mjs';
import {schedule as prior,watchLamp} from './lattice-live.mjs';
import {watchLever,managed as repaired,plans as previous} from './fuse-live.mjs';
import {route,release,pause,join} from './flue-route.mjs';
const eq=assert.deepStrictEqual;
export const ages=[1,6,16,17,22,42,84,85];
export const contact={sprint:7186,lit:7381,miss:7546};
export const pictures={
  probe:[4384],
  sprint:[7043,7044,7064,7073,7074,7081,7096,7113,7141,7156,7171,7185,7186],
  wait:[7043,7119,7156,7171,7356,7441,7816,8041],
  check:[7043,7074,7089,7119,7120,7121,7141,7150,7156,7171,7190,7216,7248,7303,
    7326,7344,7345,7350,7355,7356,7366,7380,7381,7441,7456,7501,7546,7561,7621,7816,8041],
  lit:[7043,7089,7119,7156,7171,7216,7248,7326,7345,7355,7356,7366,7380,7381],
  miss:[7043,7089,7119,7345,7355,7356,7441,7486,7545,7546]
};
export const order=Object.keys(pictures);
export const tests=['sprint:7043:7073:7113:7171:7185:7186','wait:7043:7119:7356:8041',
  'check:7043:7089:7119:7156:7248:7345:7355:7356:7366:7441:7501:8041',
  'lit:7043:7089:7119:7156:7356:7380:7381','miss:7043:7089:7119:7345:7356:7546'];

// Put the same packet boundaries at the same distances along the run.
// Splitting a held row may not add a button edge or a new orientation.
const offsets=[...new Set(order.slice(1).flatMap(m=>{
  const d=m==='sprint'?release:join;
  return pictures[m].filter(k=>k>d).map(k=>k-d);
}))].sort((a,b)=>a-b);
export const tablet=(p,k)=>k>=5055&&k<5222||p.opts.read&&k>=7089&&k<7120;
export function expectedFeeds(p){
  const {every,pictures:gap}=rules.stage.feed,times=[];
  let age=0,due=false,last=-Infinity,frame=0,up=false;
  for(const {i,k} of p.timeline){
    if(!tablet(p,k)){frame++;due=up=false;continue;}
    if(!up){age=0;due=up=true;}
    else{
      age+=p.rows[i].n;
      if(age>=every){due=true;age%=every;}
    }
    // A held comparison must not advance the feed on a stopped step.
    for(let j=0,n=p.marks.includes(k)?gap:1;j<n;j++,frame++)if(due&&frame-last>=gap){
      eq(j,0,'unexpected exposure '+p.mode+' '+k);times.push(k);due=false;last=frame;
    }
  }
  return times;
}
export function schedule(mode,options={}){
  assert(order.includes(mode));
  if(mode==='probe')return prior(mode,options);
  const marks=options.marks??pictures[mode],caught=Object.hasOwn(contact,mode);
  eq(marks.at(-1),caught?contact[mode]:8041);
  eq(marks,pictures[mode].filter(k=>marks.includes(k)));
  const depart=mode==='sprint'?release:join;
  const path=route(mode,offsets.map(n=>depart+n));
  const p=watchLever(watchLamp(record(path,mode,marks,true,false,caught,options)));
  eq([p.depart,p.last],[depart,p.timeline.at(-1).k]);
  expectedFeeds(p);
  return caught?followCatch(p,options.marks?[1,22,42,84,85]:ages):p;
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
    eq(at(p,'left',1),p===sprint||p===miss?[]:pull);
    if(p===sprint)continue;
    const same=structuredClone(p.rows);
    for(const {i,k} of p.timeline.slice(through)){
      if(p===wait&&(k===7089||k===7120))same[i].left.buttons[4]=1;
      if(p===lit&&k===7074)same[i].right.buttons[0]=1;
      if(p===miss&&pull.includes(k))same[i].left.buttons[1]=1;
    }
    eq(same,check.rows.slice(0,same.length),p.mode+' has an extra input difference');
  }
  eq(check.rows.slice(0,old.rows.length),old.rows);
  const offset=wait.timeline.find(t=>t.k===join).i+1;
  const moves=(p,i)=>p.rows.slice(i).map(r=>[r.n,r.left.axes,r.left.buttons[3],r.right.axes]);
  const run=moves(sprint,through);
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

// Reproduce the decision to go round the machine without needing any
// downloaded browser evidence. The shorter attempts are source checks,
// not further headset captures. Test the same moving lever on all ten.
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
      eq(steps,plain.steps);eq(beats,plain.beats);eq(events,plain.events);
      eq([p.rows.length,s.steps],[ref.frames.length+2,p.last]);
    }
    const hit=captured?contact[m]:['pause','read'].includes(m)?7156:7111;
    const last=hit??8041;
    eq([s.steps,steps.length,s.t,s.result?.caughtBy,s.result?.catchWhile],
       [last,last,(last-1)/60,hit?'lamp':undefined,
        !hit?undefined:m==='lit'?'getting in':m==='miss'?'idle':'travel']);
    const tail=events.filter(e=>e.step>=7005&&e.type!=='aware').map(e=>[e.t,e.type,e.job??e.who??e.hide]);
    eq(tail,[[116.75,'fixed','J1'],[116.75,'hunt','lamp'],
      ...hit?[[s.t,'caught','lamp']]:[[124,'hide','H7'],[130.25,'giveup','lamp']]]);
    console.log('Route '+m,JSON.stringify({captured,steps:s.steps,through:s.t,body:s.body,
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
  console.log('Five shortcuts checked; five complete replays matched unsplit; five button changes rejected.');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);
  if(args.length)eq(args,['proof']);
  eq(sha(JSON.stringify(previous())+'\n'),'b8268c2bc1879a7edb16addc6bdd0843294af5fec57dbd2602d9339e951502af');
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
