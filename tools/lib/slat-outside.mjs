// R601. The same normal stick walk towards the crate on both sides of
// the test, no use or teleport. Stop for three pairs: front, floor, foot.
// node tools/lib/slat-outside.mjs plan
// node tools/lib/slat-outside.mjs stock|trial NEW_FOLDER
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {route,want,run} from './crate-outside.mjs';
import {candidate,observer,planFor} from './passage-live.mjs';
import {sha,hash} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {capture,variant} from './slat-live.mjs';

const eq=assert.deepStrictEqual;
export function outside(){
  const p=route(),rows=[],timeline=[];
  eq([p.commands,p.rows.length,p.marks],[want.tape,75,want.marks]);
  // For each tilt the head is sampled at its final pitch for the whole
  // stationary interval. Hands, buttons, stick movement and times stay
  // unchanged. No shortcut in movement or in the rule callbacks.
  let skip=0;
  for(const {i,k,label} of p.timeline){
    const {n,head,...hand}=p.rows[i];
    if(n===3){
      const {n:count,head:last,...controls}=p.rows[i+5-skip/3];
      eq(controls,hand);eq(count,30);skip+=n;continue;
    }
    if(skip)eq([skip,n,p.marks.includes(k)],[15,30,true]);
    timeline.push({i:rows.length,k,label});
    rows.push({...p.rows[i],n:n+skip});skip=0;
  }
  eq([skip,rows.length],[0,30]);
  const marks=[551,671,791,822,942,1062];
  return planFor('outside',{...p,timeline,rows,commands:hash(rows)},marks,p.stop,p.patrol);
}
async function dry(){
  const p=outside(),{api}=await engine(),control=run(api,route()),trial=run(api,p);
  eq([control.summary.steps,trial.summary.steps,trial.events,trial.summary.uses,
    trial.summary.changes,trial.summary.result],[1062,1062,[],[],[],null]);
  for(const [i,b] of trial.steps.entries()){
    const c=control.steps[i],q=b.slice();q[3]=c[3];eq(q,c);
  }
  eq(trial.beats.length,71);
  for(const k of p.marks){
    const at=v=>v.frames.find(x=>x.k===k);
    const {i,...a}=at(control),{i:j,...b}=at(trial);eq(b,a,'pose '+k);
  }
  const report={plan:p.commands,reference:want.tape,program:sha(observer(p)),rows:p.rows.length,
    marks:p.payload.marks,all:p.marks,steps:trial.summary.steps,callbacks:trial.beats.length,
    body:trial.summary.body,rules:trial.summary.rules};
  console.log('Outside tape',JSON.stringify(report));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,...more]=process.argv.slice(2);eq(more,[]);
  if(op==='plan'){assert(!dir);await dry();}
  else{
    assert(['stock','trial'].includes(op)&&dir);
    const stock=await candidate(),p=outside();
    await capture(p,dir,op==='stock'?stock:variant(stock));
  }
}
