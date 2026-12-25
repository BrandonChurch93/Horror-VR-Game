// R695. Start each pass on the title. Do not use a saved position,
// set the alarm, press E, or give the controller a target from the game.
// DIORAMA=out/work/diorama532 node tools/lib/transom-repair.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {close} from './crossing-play.mjs';
import {job} from './wick-exit.mjs';
import {out} from './transom-route.mjs';
import {trip,speeds,simulate,journey} from './transom-gallery.mjs';
const eq=assert.deepStrictEqual;
const rooms=JSON.parse(readFileSync('data/rooms.json'));
const parts=rooms.paintings.own_things.find(q=>q.code===job.code).move;
const [leaf,latch]=parts;
const count=parts.map(q=>q.share/rules.dt);
eq([job.secs,hz,per,...count],[3,60,15,8,4]);
eq(parts.map(q=>[q.body,q.axis,q.from,q.to]),[['window_leaf','y',-50,0],['window_latch','z',-75,0]]);
export const controls=['open','noSwing','noTwist'];
export function tape(id){
  if(speeds.includes(id))return trip(id);
  assert(controls.includes(id));
  const p=trip('run'),{labels:l,rows,timeline}=p,v=structuredClone(rows);
  const first=k=>rows[timeline.find(t=>t.k===k).i].left;
  const lock=id==='noTwist',pose=first(lock?l.takeLatch:l.swingLeaf1);
  let changed=0;
  for(const {i,k} of timeline){
    if(k<=l.faceWindow)continue;
    const a=rows[i],b=v[i];
    if(id==='open'){
      if(a.left.buttons[1]){b.left.buttons[1]=0;changed++;}
    }else if(lock?k>l.takeLatch&&k<=l.letGoLatch:k>l.swingLeaf1&&k<=l.releaseLeaf){
      // Hold still at the first actual squeeze. The ray origin changes
      // as the wrist turns, so use the original position AND orientation.
      b.left.pos=pose.pos.slice();b.left.rot=pose.rot.slice();changed++;
    }
    eq([b.n,b.head,b.right,b.left.axes],[a.n,a.head,a.right,a.left.axes]);
    if(id!=='open')eq(b.left.buttons,a.left.buttons);
    else eq([b.left.pos,b.left.rot,b.left.buttons],[a.left.pos,a.left.rot,[0,0,0,0,0,0,0]]);
  }
  eq(changed,{open:37,noSwing:24,noTwist:13}[id]);
  eq(hash(rows),p.commands);
  return {...p,mode:id,rows:v,commands:hash(v)};
}
// A rendered hand can be partway into its next pose or still catching
// up to a rule tick. Count rule inputs independently of all pose reads.
export function repair(ref,log=false){
  const {plan:p,window,beats,events,summary:s}=ref,{mode:id,labels:l}=p;
  const pass=speeds.includes(id)&&id!=='sneak',slow=id==='sneak';
  const a=journey(ref),after=beats.filter(b=>b.step>=out);
  const receipts=after.filter(b=>b.input.fix>=0).map(b=>[b.step,b.input.fix]);
  const finished=events.filter(e=>e.type==='fixed').map(e=>[e.job,e.t]);
  const settled=window.at(-1),samples=window.filter(q=>q.k>=l.faceWindow);
  const physical=samples.map(({k,state:q,worked})=>[k,q.turn,q.use,worked,
    ...q.parts.map(t=>[t.held,t.value,t.turned])]);
  if(log)console.log('Actions',id,JSON.stringify({receipts,finished,final:physical.at(-1),signal:settled.signal}));
  eq([p.seed,s.tape,s.calls],[9,hash(p.rows),Math.ceil(s.steps/per)]);
  eq([a.pace,s.steps,s.result?.caughtBy??null,a.during],
    [controls.includes(id)?'run':id,slow?31381:p.last,slow?'listener':null,slow?'travel':null]);
  eq(a.crossings.map(r=>r[0]),slow?['D4']:['D4','D12','D17']);
  eq(a.rooms.map(r=>r[1]),slow?['staff','corridor']:['staff','corridor','antiq','paintings']);
  eq(a.events.filter(e=>e.type==='wake').map(e=>[e.t,e.who]),[[510,'listener']]);
  const when=id==='walk'?542.25:528;
  eq(finished,[['J6',111.75],['J2',296.75],...pass?[['J8',when]]:[]]);
  eq(a.fixed,pass?when:-1);
  eq(slow,samples.length===0);
  if(slow)eq([s.t,s.result.jobsFixed,s.result.faultsAtEnd],[523,2,['J8']]);
  const ticks=(from,n)=>Array.from({length:n},(_,j)=>[from+j*per,2]);
  const swing=ticks(l.freeEdge+per,count[0]),twist=ticks(l.atLatch+per,count[1]);
  if(pass)eq(receipts,[...swing,...twist]);
  if(id==='open'||slow)eq(receipts,[]);
  if(id==='noSwing'){
    assert(receipts.length>0&&receipts.length<count[0]);
    eq(receipts,swing.slice(0,receipts.length));
  }
  if(id==='noTwist')eq(receipts,[...swing,twist[0]]);
  eq(a.paid.map(([,t,worked])=>[t,worked]),receipts.map(([k],j)=>[k/hz,(j+1)*rules.dt]));
  for(const q of window){
    const earned=receipts.filter(([k])=>k<q.k).length*rules.dt;
    const fixed=earned===job.secs,colour=fixed?'#30d060':q.t*2%1<.5?'#ff2a1a':'#400000';
    eq([q.worked,q.fixed,q.signal.code,q.signal.set],[earned,fixed?when:-1,'J8',colour],id+' work '+q.k);
  }
  if(samples.length){
    const at=k=>samples.find(q=>q.k===k).state;
    const last=settled.state;
    eq([at(l.freeEdge).parts.map(t=>t.value),last.parts.map(t=>t.held),last.use],
      [[leaf.from,latch.from],[false,false],false]);
    if(id==='open')for(const q of samples)
      eq([q.state.use,...q.state.parts.map(t=>[t.held,t.value])],[false,[false,leaf.from],[false,latch.from]]);
    if(pass||id==='noTwist'){
      const swung=at(l.atLatch),start=at(l.takeLatch);
      eq([swung.turn,swung.parts.map(t=>[t.held,t.value]),start.parts.map(t=>t.held)],
        [1,[[false,leaf.to],[false,latch.from]],[false,true]]);
      for(let i=1;i<=24;i++){
        const q=at(l['swingLeaf'+i]);
        eq(q.parts.map(t=>t.held),[true,false]);eq(q.parts[1].value,latch.from);
        if(i>1)assert(q.parts[0].value>=at(l['swingLeaf'+(i-1)]).parts[0].value);
      }
      for(let i=1;i<=12;i++){
        const q=at(l['twistLatch'+i]);
        eq([q.parts[0].value,...q.parts.map(t=>t.held)],[leaf.to,false,true]);
        close(q.parts[1].turned,pass?latch.from*i/12:0,id+' wrist '+i,1e-5);
      }
    }
    if(pass)eq([last.turn,...last.parts.map(t=>t.value)],[-1,leaf.to,latch.to]);
    else assert(last.turn>=0&&last.parts[1].value!==latch.to);
  }
  return {...a,id,receipts,finished,physical:hash(physical),end:physical.at(-1)??null};
}
export async function runs(ids=[...speeds,...controls],log=false){
  const {api}=await engine(),report={};
  let original=null;
  for(const id of ids){
    const p=tape(id),ref=await simulate(api,p),r=repair(ref,log);
    if(log)console.log('Verified window',JSON.stringify(r));
    if(id==='run')original=ref;
    if(original&&controls.includes(id)){
      const limit=id==='noTwist'?p.labels.takeLatch:id==='noSwing'?p.labels.swingLeaf1:p.labels.freeEdge;
      const digest=q=>[hash(q.steps.slice(0,limit)),hash(q.beats.filter(b=>b.step<limit)),
        hash(q.window.filter(x=>x.k<=limit)),hash(q.steps.slice(limit).map(a=>a.slice(0,9)))];
      eq(digest(original),digest(ref),id+' same approach, heading, gait, light and tablet');
    }
    report[id]=r;
  }
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const report=await runs(process.argv.length>2?process.argv.slice(2):undefined,true);
  console.log('Repair checks',hash(report));
}
