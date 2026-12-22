// R588. Follow the pre-recorded two-stick path through the Armour hall.
// Split the packet at the office threshold and on the button, without
// changing a single input sample. In particular, do not call the end
// of a fifteen-step batch the beginning of a catch.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {strafe,measure,plans,recorderEvidence} from './hand-beam-turn.mjs';
import {play,first,eye,seed} from './hand-beam-route.mjs';
import {hash,hz} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
export {first,eye,seed,play,plans};
export const visits=Object.keys(plans),stop={short:[551.75,33106],long:[558.5,33511]};
const eq=assert.deepEqual;
const signatures={
  short:'6957de5955208f9aebc0e687bb64d1331da945e35fa46d211a15608b222df5ca',
  long:'bf82b51db6e16746704f48c4dca7b31b7fabd6f75c0d06090faac619b2f95bf4'
};
const common=[32730,32760,32783,32790,32805,32845,32953,32980,33105];
const cuts=[33323,33324,33506,33510,33511];
export function itinerary(name){
  const p=strafe(name),rows=[],timeline=[];
  eq([p.commands,p.mode,p.wait,hz],[signatures[name],'rush',0,60]);
  const marks=name==='short'?common:[...common,33324,33475,33505,33506,33510];
  for(const {i,k,label} of p.timeline){
    const q=p.rows[i];let a=k-q.n;
    for(const j of [...cuts.filter(s=>s>a&&s<k),k]){
      timeline.push({i:rows.length,k:j,label:j===k?label:''});
      rows.push({...structuredClone(q),n:j-a});a=j;
    }
  }
  const plan={...p,rows,timeline,commands:hash(rows),payload:{...p.payload,rows,marks}};
  prove(plan,p);return plan;
}
export function prove(p,native=strafe(p.name)){
  const {rows,timeline,payload}=p;let j=0;
  eq([hash(rows),hash(payload.rows),hash(native.rows)],[p.commands,p.commands,signatures[p.name]]);
  eq(timeline.filter(t=>payload.marks.includes(t.k)).map(t=>t.k),payload.marks);
  eq(timeline.filter(t=>t.k>=first&&rows[t.i].right.buttons[0]).map(t=>t.k),[first,plans[p.name]]);
  eq(timeline.filter(t=>t.k>=32726&&t.k<=32845).length,120);
  for(const {i,k,label} of native.timeline){
    const src=native.rows[i];let left=src.n;
    do{
      const r=rows[j];assert(r&&Number.isInteger(r.n)&&r.n<=left&&(r.n>0||j<3));left-=r.n;
      eq(timeline[j],{i:j,k:k-left,label:left?'':label});
      eq({...r,n:src.n},src,'changed controller at '+j);j++;
    }while(left);
  }
  eq(j,rows.length);eq(rows.length-native.rows.length,cuts.length);
  const last=timeline.findIndex(t=>t.k===stop[p.name][1]);
  eq([timeline[last-1].k,rows[last].n],[stop[p.name][1]-1,1]);
  return {commands:p.commands,original:native.commands,count:j,impact:last,cuts};
}
export function compareControls(a,b){
  eq(a.timeline,b.timeline);eq(a.labels,b.labels);eq(a.query,b.query);
  const diff=[];
  for(const [i,r] of a.rows.entries()){
    const s=structuredClone(b.rows[i]);
    if(s.right.buttons[0]!==r.right.buttons[0])diff.push(a.timeline[i].k);
    s.right.buttons[0]=r.right.buttons[0];eq(r,s,'controller '+i);
  }
  eq(diff,[plans.short,plans.long]);return diff;
}
// Compare the new observation boundaries to the intact controller
// source. Extra samples of the hand are not extra ticks of the repair.
export async function reference(api,p){
  const n=strafe(p.name);prove(p,n);
  const ref=await play(api,p),old=await play(api,n);
  for(const k of ['steps','beats','creatures','events','publicResult','seen'])eq(hash(ref[k]),hash(old[k]),k);
  const record=measure(n,old),now=measure(p,ref);
  eq(now.turns,record.turns);eq(now.doors,record.doors);eq(now.body,record.body);
  return {ref,record,now};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine(),tapes=visits.map(itinerary),result=[];
  console.log('Only different pulls',compareControls(...tapes));
  for(const p of tapes){
    const {record,now}=await reference(api,p);result.push(record);
    const {commands,turns,stats,crossing,holding,doors,activity,time,steps,who,panel}=now;
    console.log(p.name,JSON.stringify({commands,turns,stats,crossing,holding,doors,activity,time,steps,who,panel:panel.slice(-5)}));
  }
  recorderEvidence(result);
  console.log('Verified against both unsplit runs',hash(result));
}
