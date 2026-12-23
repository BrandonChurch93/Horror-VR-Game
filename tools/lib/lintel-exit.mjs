// R602. Push back out of H14 with a close Statue patrol in progress.
// The patrol cannot steer this tape. Use a fixed wait and a fresh left
// grip, never a teleport, camera setter, pause or guard-state change.
// node tools/lib/lintel-exit.mjs plan
// node tools/lib/lintel-exit.mjs before|after out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,hz,per,rules,hash} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {route,tape,run} from './court-crate.mjs';
import {planFor} from './passage-live.mjs';
import {capture,stockIntact} from './slat-live.mjs';
import {copies} from './lintel-live.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual;
const inside=XR.way.inside,h=map.hides.find(q=>q.code==='H14');
const mix=(a,b,u)=>a.map((x,i)=>x+(b[i]-x)*u);
const exits=new Map([
  [0,['ad2bd14615b5716caf93242fc33160ac8efe7d554ea3e7185704f21f253d8a98',10906,181.75]],
  [1,['0210dca37cf08a7b94fc4db9878b4b1659d14d9dbd52c949af1f7fda08d78a3b',10981,183]],
  [2,['191505085e58f8f72b67325e2a2eb93b151e1b16b8e55a71e0e9be586cf47b11',11041,184]],
  [4,['f1453cabc2b7442bb244a9342f7d9d1cc05e2ee0e2e736ac3ed72582ced58f3a',11196,null]]
]);
export function leave(wait=4){
  assert(exits.has(wait));
  const base=route(),prefix=base.timeline.findIndex(t=>t.label==='pass')+1;
  const rows=base.rows.slice(0,prefix),timeline=base.timeline.slice(0,prefix);
  const labels=Object.fromEntries(timeline.filter(t=>t.label).map(t=>[t.label,t.k]));
  eq([base.seed,prefix,labels.pass,base.slide,h.x,h.y,h.eye],[29,211,10815,296,16.2,39,1.48]);
  eq([inside.aside,inside.far,inside.under,inside.push,XR.turn.smooth,hz,per],[.15,.35,.30,.15,90,60,15]);
  eq([rules.player.hideExit,XR.dark.cut,rules.player.walk],[.8,.3,2]);
  const tail=tape(base.seed),from=tail.rows.length,{send}=tail;
  // Test the original immediate exit too. Do not start the next
  // reach until the fixed number of neutral packets has elapsed.
  if(wait)send(wait*hz,'waitOut');
  const rest=[-.2,1.21,-.24],grip=mm=>[-inside.aside,rules.hand.eye-inside.under,-inside.far-mm/1e3];
  // Once inside, look down at the edge at the left of the opening.
  // The rig has already turned to face north, at the hidden eye height.
  for(let j=1;j<=6;j++)send(3,j===6?'reachOut':'',{pitch:-5*j,grip:mix(rest,grip(0),j/6)});
  send(1,'takeOut',{pitch:-30,grip:grip(0),grab:true});
  send(6,'still',{pitch:-30,grip:grip(0),grab:true});
  for(const mm of [30,60,90,120,149,151]){
    send(mm===151?1:3,mm===151?'push':mm===149?'short':'',{pitch:-30,grip:grip(mm),grab:true});
  }
  send(1,'release',{pitch:-30,grip:grip(151)});
  for(let j=1;j<=6;j++)send(4,j===1?'moving':'',{pitch:-30+5*j,grip:mix(grip(151),rest,j/6)});
  const push=labels.pass+tail.labels.push-tail.timeline[from-1].k;
  const moving=Math.ceil(push/per)*per+1;
  const free=moving+(Math.ceil(rules.player.hideExit*hz/per)-1)*per;
  const to=(step,name,opts)=>send(step-labels.pass-tail.timeline.at(-1).k+tail.timeline[from-1].k,name,opts);
  to(free-1,'lastInside');to(free,'free');
  to(free+Math.ceil(hz*XR.dark.cut)+1,'settled');
  send(1,'firstStride',{axes:[0,-1]});send(29,'away',{axes:[0,-1]});send(1,'stopWalk');
  let k=labels.pass;
  for(const [ix,row] of tail.rows.entries()){
    if(ix<from)continue;
    const {label}=tail.timeline[ix];k+=row.n;
    if(label){assert(!Object.hasOwn(labels,label),label);labels[label]=k;}
    timeline.push({i:rows.length,k,label});rows.push(row);
  }
  eq([labels.push,labels.moving,labels.free],[push,moving,free]);
  const p={...base,rows,timeline,labels,commands:hash(rows),prefix,wait};
  eq([p.commands,p.rows.length],[exits.get(wait)[0],238+wait]);
  const marks=['pass','takeOut','short','push','free','settled','away'].map(id=>labels[id]);
  return planFor('leave',p,marks,labels.inside,labels.east);
}
export function rehearse(api,p){
  const ref=run(api,p),s=ref.summary,L=p.labels;
  const details=ref.frames.filter(f=>f.k>=L.pass&&f.label).map(r=>
    [r.label,r.k,r.phase,r.x,r.z,r.pace,r.cur?.mode,r.cur?.held,r.cur?.d,r.pulses]);
  console.log('Exit steps',JSON.stringify(details));
  console.log('Exit rehearsal',JSON.stringify({...s,rows:p.rows.length,samples:p.payload.marks,
    events:ref.events.filter(q=>q.step>=L.pass),last:ref.beats.at(-1).at}));
  eq(s.uses,[[p.slide,'free'],[L.push,'hidden']]);
  eq(s.changes.map(([k,t,phase])=>[k,phase]),[[301,'entering'],[376,'hidden'],[L.moving,'exiting'],[L.free,'free']]);
  const frame=label=>ref.frames.find(f=>f.label===label);
  for(const name of ['takeOut','still','short','push']){
    const r=frame(name),c=r.cur;
    eq([r.phase,c.code,c.mode,c.held,c.open,c.kind,r.pulses,c.rest,c.way.map(x=>x||0),c.need],
      ['hidden','H14','out',true,true,'shut',name==='push'?2:1,[16.05,1.18,38.65],[0,0,-1],inside.push]);
    eq(Math.round(c.d*1000),({takeOut:0,still:0,short:149,push:150})[name]);
    eq(c.spent,name==='push');
  }
  const [,steps,caught]=exits.get(p.wait);
  eq([s.steps,frame('free').x,frame('free').z],[steps,h.ex,h.ey]);
  const fall=ref.events.filter(e=>e.step>=L.pass);
  eq(fall.slice(0,2),[{step:L.free-1,t:(L.free-1)/hz,type:'unhide'},
    {step:L.free-1,t:(L.free-1)/hz,type:'hunt',who:'statue'}]);
  if(caught!==null){
    eq(fall.slice(2),[{step:steps-1,t:caught,type:'caught',who:'statue'}]);
    // A caught packet records the final body step, not its requested
    // endpoint. The two later catches interrupt the settle packet.
    eq([s.result.win,s.result.caughtBy,s.result.tCatch,ref.frames.at(-1).k,
        ref.frames.at(-1).label,frame('firstStride')],[false,'statue',caught,steps,
        p.wait?'settled':'free',undefined]);
    assert(steps<L.settled);
    return ref;
  }
  eq([fall.length,frame('settled').x,frame('settled').z],[2,h.ex,h.ey]);
  const end=frame('stopWalk');
  eq([end.k,s.steps,s.result,end.pulses],[L.stopWalk,L.stopWalk,null,2]);
  assert(Math.abs(end.x-h.ex)<1e-7&&Math.abs(end.z-h.ey+rules.player.walk/2)<1e-7);
  return ref;
}
export function sequence(api){
  const base=leave(0),at=base.prefix,raw=base.rows[at-1];
  const cases=[];
  for(const wait of exits.keys()){
    const p=leave(wait);
    eq(p.rows.slice(at,at+wait),Array(wait).fill({...raw,n:hz}));
    eq([...p.rows.slice(0,at),...p.rows.slice(at+wait)],base.rows);
    const r=rehearse(api,p),s=r.summary;
    cases.push([wait,s.tape,s.steps,r.beats.length,s.result?.tCatch??null,s.body,s.rules]);
  }
  console.log('Same exit',JSON.stringify(cases));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,out,...args]=process.argv.slice(2);eq(args,[]);
  assert(op==='plan'?!out:['before','after'].includes(op)&&out);
  const p=leave();
  if(op==='plan')sequence((await engine()).api);
  else{
    const {base,trial}=await copies();
    try{await capture(p,out,op==='before'?base:trial);}
    finally{trial.site.clean();stockIntact();}
  }
}
