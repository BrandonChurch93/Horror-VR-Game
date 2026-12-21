// R499. Match R498 from the title through the real case door. Insert
// precisely its six-still-grip control, look at the result with the hand
// down, THEN supply the original turn. Never read the game to decide
// what to send, skip a failed action, or place the guard at the case.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,per,hash} from './listener-walk.mjs';
import {route} from './egress-route.mjs';
import {stillPlan} from './egress-controls.mjs';
import {expanded} from './doorway-route.mjs';

const eq=assert.deepEqual,copy=structuredClone;
export const turn=7035,stopped=turn+12*per,again=stopped+4*per;
export const prefix='b1c579dfa57117892fec7553fe4ab447f2d1a1277a7234572bbc4fab90406469';
export const frozen='8240ff5a17192243c3f12302b3222211da8ecd9d3a351d83cbe717ea823b1064';
export const marks=[turn-59,turn+2*per,stopped-per,stopped,stopped+2*per,
  again+1,again+46,again+90,again+151,again+198];
export function plan(){
  const p=route('sneak'),i=p.timeline.findIndex(r=>r.label==='lock-take');
  eq([p.commands,p.caseAt.turn,hz,per],[prefix,turn,60,15]);
  const {rows,tail}=stillPlan(p,5,true);
  eq(hash(rows),frozen);eq(rows.length,i+36);
  const timeline=copy(p.timeline.slice(0,i));
  const stamp=(n,label)=>timeline.push({k:timeline.at(-1).k+n,label});
  for(const t of tail)stamp(t.n,t.left.buttons[1]?'squeeze':'release');
  eq(timeline.at(-1).k,stopped);
  const add=(t,label)=>{rows.push(copy(t));stamp(t.n,label);};
  const down=p.timeline.findLastIndex(r=>r.label==='step-back-from-key');
  const here=p.payload.rows[i-1],away=p.payload.rows[down];
  eq([here.left.rot,here.head,here.left.buttons],[away.left.rot,away.head,away.left.buttons]);
  eq(here.left.buttons[1],0);
  const withdraw=(u,n=3)=>{
    const row=copy(here);row.n=n;
    row.left.pos=row.left.pos.map((x,j)=>Math.fround(x+u*(away.left.pos[j]-x)));
    add(row,'inspect');
  };
  for(let j=1;j<=5;j++)withdraw(j/5);
  withdraw(1,per);withdraw(1,per);
  for(let j=4;j>=0;j--)withdraw(j/5);
  eq(timeline.at(-1).k,again);
  // After the usual 90 steps of genuine rotation, hold the finished
  // orientation for two rules updates before opening the fingers.
  for(let j=i;j<p.timeline.length;j++){
    const {label}=p.timeline[j];
    if(label==='release-key')add({...p.payload.rows[j-1],n:2*per},'wait-for-turn');
    add(p.payload.rows[j],label);
  }
  for(const t of timeline)t.sample=marks.includes(t.k);
  eq(timeline.filter(t=>t.sample).map(t=>t.k),marks);
  eq(rows.length,timeline.length);
  const payload={...copy(p.payload),rows,marks};
  const held=expanded(rows);
  eq(held.length,timeline.at(-1).k);
  eq(held.slice(0,turn),expanded(p.payload.rows).slice(0,turn));
  eq(held.slice(again,again+90),expanded(p.payload.rows).slice(turn,turn+90));
  return {timeline,payload,commands:hash(rows),held:hash(held),end:held.length};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const p=plan();
  console.log(JSON.stringify({commands:p.commands,held:p.held,end:p.end,
    poses:p.timeline.length,marks:p.timeline.filter(r=>r.sample)}));
}
