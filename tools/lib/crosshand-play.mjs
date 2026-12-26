// R731. No browser or image output. Replay the actual payloads, once
// per working hand from the title, through the report and into Night 2.
// node tools/lib/crosshand-play.mjs
// Optional: add --sweep to compare with R730's saved-visit geometry inputs.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR,asked} from '../../src/xr/numbers.js';
import {equipment,play} from './crosshand-game.mjs';
import {order,ends,pair,inputs} from './crosshand-live.mjs';
import {hz,per,hash,map} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
// Fixed before the hand swap: the full R722 movement and rules logs
// (clasp-live), not a fresh recording graded against itself.
const seals={
  run:['822d70501f451b409cee759bafabad4f73d5730df58f066cbd16f8a6763cd53e',
       'b8999fd16c244b45cb8da51faa7b0f67339c0ad6502cc59e0bcc224eb4c55d8b'],
  sneak:['69f8b39e14aeea9eb7f3b16064db0a2c66bb74175c24f74412a99db7f05840f1',
         '0bc9ec8f99bfd2688f01eedbaacc46dcb355616e79a846748c0a01610229d260'],
  beam:['487bc022abf1929fae1398adb2127fe8aaf9b5e035ea57a47adacc7749f8036e',
        'df64cd307d6fa0e02480da1880e1592d05d39f7590541eae5906f031224b4b7a']
};
const clocks={run:'5:20 AM',sneak:'5:25 AM',beam:'6:00 AM'};
const title=t=>t[0].toUpperCase()+t.slice(1);
const gripPhases=[[3466,'entering',1],[3541,'hidden',1],[17731,'exiting',1],[17776,'free',-1],
  [21916,'entering',5],[21991,'hidden',5],[34981,'exiting',5],[35026,'free',-1]];
export const fixed=[['J9',314.5],['J2',359.5],['J7',632.75]];
export function trace(mode,steps,beats){
  const {last}=ends[mode];
  eq([steps.length,beats.length,hz,per],[last,Math.ceil(last/per),60,15]);
  const body=hash(steps),rules=hash(beats);
  eq([body,rules],seals[mode],mode+' R722');
  eq(beats.map(b=>b.step),beats.map((_,i)=>i*per));
  const done=beats.flatMap(b=>b.events.filter(e=>e.type==='fixed').map(e=>[e.job,b.t]));
  eq(done,fixed);
  return {body,rules,steps:last,decisions:beats.length,done};
}
function verify(v,p,proof){
  const {mode,hand,query,labels:l}=p,{offer,entry,last,time,who}=ends[mode];
  const {steps,beats,frames,report:r,changes,uses,hits,charges,starts,closed,repairParts}=v;
  const win=who===null,finish=win?'dawn':'caught',end=win?390:180;
  const common=trace(mode,steps,beats),open=l['H17-limit'],drop=l['H17-release'];
  const firstNight=frames.filter(t=>t.serial===1),at=k=>firstNight.find(t=>t.k===k);
  eq([v.head.length,v.ray.length,frames.length],[last,last,proof.packets]);
  eq(frames.map(t=>t.light),frames.map(()=>query.xrlight));
  eq([r.night,r.seed,r.win,r.reason,r.caughtBy,r.endT,r.clock,r.jobs,r.jobsFixed],
    [1,7,win,finish,who,time,clocks[mode],['J2','J9','J7'],3]);
  eq(r.line,win?'Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.':
    'Night 1: The '+title(who)+' caught you at '+r.clock+', with 3 of 3 faults fixed.');
  const start=[0,map.start.x,map.start.y];
  eq(starts,[[2,hz,7,...start],[frames.length-2,hz+1,8,...start]]);
  eq(v.screens,[['title',0],['night',0],[finish,last],['title',last],['night',0]]);
  eq(v.restart,[...start.slice(1),'free',-1,-1,true,false,0]);
  eq(v.next.map(t=>[t.step,t.phase]),[[0,'free']]);
  eq([v.handoff[0],v.handoff[2]],['keyboard and mouse',last+per]);
  eq([frames[0].ph,frames[1].ph,frames[2].ph,frames.at(-2).serial,frames.at(-1).k],
    ['title','title','night',2,per]);
  eq(firstNight.filter(t=>t.ph==='title').map(t=>t.age),[end,end+hz]);
  eq(changes,[...gripPhases,[entry,'entering',16],...win?[[39106,'hidden',16]]:[]]);
  eq(uses,[[3452,'H2'],[17717,'H2'],[21904,'H6'],[34977,'H6'],[open,'H17']]);
  eq(closed.map(t=>t[0]),proof.closed);
  eq(v.tablet,proof.tablet.map((k,i)=>[k,i%2===0,0]));
  eq(repairParts.map(t=>t.slice(0,3)),[[18722,'J9',0],[18814,'J9',1],[21332,'J2',0],
    [37771,'J7',0],[37876,'J7',1]]);
  eq([charges.length,new Map(charges).size],[517,517]);
  const credited=charges.filter((a,i)=>!i||charges[i-1][1]!==a[1]);
  eq(credited,[[18723,1],[21332,0],[37771,2]]);
  eq(firstNight.find(t=>t.focus==='H17')?.k,offer);
  eq(at(offer).prompt,title(hand)+' grip on the edge, pulled open: hide in here (Upright sarcophagus)');
  const held=firstNight.filter(t=>t.cur?.code==='H17'&&t.cur.mode==='in'&&t.cur.held);
  const pull=held.map(t=>[t.k,Math.round(t.cur.d*1000),t.cur.spent]);
  eq(pull,[[-13,0],[-10,50],[-7,100],[-4,150],[-1,199],[0,200],[2,200]].map(
    ([j,mm])=>[open+j,mm,j>=0]));
  for(const t of held)eq([p.rows[t.i][hand].buttons[1],t.cur.need,t.cur.open,t.panel.wide],
    [1,XR.way.pull,true,2*XR.way.aside]);
  eq([drop,at(drop).cur.held,at(entry).phase,at(entry).hidden,at(last).ph],
    [open+3,false,'entering',16,finish]);
  const handle=held.at(-1).cur.handle;
  assert((handle[0]-map.hides[16].x)*(hand==='right'?1:-1)>0);
  if(win){
    eq(hits,[]);
    eq(firstNight.find(t=>t.phase==='hidden'&&t.hidden===16).k,39121);
  }else{
    eq(hits.map(t=>t[0]),Array.from({length:end},(_,i)=>i));
    assert(hits.every(([k,id,,,black])=>id===who&&black===(k>=85)));
    eq(firstNight.find(t=>t.ph==='caught'&&t.black===1).age,85);
    if(mode==='run'){
      eq([open,drop,entry,last],[38438,38441,38446,38461]);
      eq(v.trail.map(t=>t.k),Array.from({length:last-38403},(_,i)=>38404+i));
      eq(v.trail.filter(t=>t.used).map(t=>t.k),[open]);
      eq(v.trail.filter(t=>t.grab).map(t=>t.k),Array.from({length:16},(_,i)=>38425+i));
      eq(hits[19],[19,'listener',.722,true,false,.317]);
      assert(hits.every(t=>t[3]));
      eq(firstNight.find(t=>t.age===19).catch.since,.317);
    }
  }
  // Compare only things that must not follow the hand. It is intentional
  // that glove, controller offset, mirrored prompt and panel move.
  return {shared:{...common,head:hash(v.head),beam:hash(v.ray),rig:hash(frames.map(t=>t.rig)),
    uses,pull,changes,closed:closed.map(t=>t.slice(0,2)),tablet:v.tablet,repairParts,
    charges:[charges.length,hash(charges)],opening:hash(v.next),starts,screens:v.screens,
    hits:hash(hits),handoff:v.handoff,restart:v.restart,report:r},
    hand:{hand,light:query.xrlight,handle,closed:hash(closed),trail:hash(v.trail)}};
}
export async function compare(lib,mode){
  const tapes=pair(mode),proof=inputs(tapes),old=[XR.hands.light,...asked];
  const visit=async p=>{
    const v=await play(lib,p);
    eq([XR.hands.light,...asked],old,'menu state leaked');
    return verify(v,p,proof);
  };
  const left=await visit(tapes.left),right=await visit(tapes.right);
  eq(left.shared,right.shared,mode+' left/right');
  assert.notEqual(left.hand.closed,right.hand.closed);
  return {mode,proof:hash(proof),hands:[left.hand,right.hand],...left.shared};
}

// R730 used the recorded stop as the centre and changed hands there.
// R731 estimates the stop from the planned stick leg before the game
// even starts. Check the difference in the working grip, not just the
// reported handle (which snaps to the opening). Nothing from the old
// alignment or its saved visit is used to construct either new program.
export async function compareSweep(lib){
  const programs=pair('run'),proof=inputs(programs);
  const {grips,entry,release,trigger}=await import('./stow-grips.mjs');
  const prior=await grips(),reference=hash(prior.proof),hands=[];
  eq(reference,'d12af40104f6187139da409e83dc73c1025585f2af08aa5c2fa4db1e6b3576c4');
  for(const side of ['left','right']){
    const p=programs[side],v=await play(lib,p),previous=prior[side];
    const {shared,hand}=verify(v,p,proof);
    eq([shared.pull,hand.handle,shared.body,shared.rules,shared.done],
      [previous.proof.grips,previous.proof.handle,previous.proof.body,previous.proof.rules,previous.proof.repairs]);
    eq(previous.proof.switches,side==='right'?[38403]:[]);
    eq([hash(previous.trail),previous.trail.length],[previous.proof.inputs,v.trail.length]);
    const distances=v.trail.map(({working,...t},i)=>{
      const {working:other,...ref}=previous.trail[i];
      eq(t,ref,side+' at '+t.k); // head, light grip, squeeze and use
      eq([working.length,other.length],[3,3]);
      return [t.k,Math.hypot(...working.map((x,j)=>x-other[j]))];
    });
    const maxAfter=k=>Math.max(...distances.filter(([step])=>step>=k).map(([,d])=>d));
    const max=maxAfter(distances[0][0]);
    assert(max<1e-6,'Changed working grip outside the one-micrometre tolerance');
    if(side==='left')eq(hand.trail,previous.proof.inputs);
    hands.push({side,from:distances[0][0],to:distances.at(-1)[0],count:distances.length,
      before:previous.proof.inputs,now:hand.trail,max,pull:maxAfter(trigger),
      release:maxAfter(release),entry:maxAfter(entry)});
  }
  return {reference,inputs:hash(proof),hands};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const flags=process.argv.slice(2);
  assert(!flags.length||flags.length===1&&flags[0]==='--sweep');
  const lib=await equipment(),all=[];
  for(const mode of order){
    const data=await compare(lib,mode);
    console.log('Pair',mode,hash(data),JSON.stringify(data));all.push(data);
  }
  eq(new Set(all.map(a=>a.opening)).size,1);
  console.log('Play',hash(all));
  if(flags.length){
    const sweep=await compareSweep(lib);
    console.log('Alignment',hash(sweep),JSON.stringify(sweep));
  }
}
