// R811. The original stick route, then repeatable experiments on two
// button holds. A photograph partitions a hold, never the walk to H9,
// the breaker lift or the tablet check. These are synthetic schedules,
// not display rates measured on hardware.
// node tools/daybreak-tape.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../src/xr/numbers.js';
import {hash,hz,per,rules} from './lib/listener-walk.mjs';
import {installed,end,command} from './lib/after-cover-morning.mjs';
import {from,base} from './lib/after-cover-dawn.mjs';
import {markPackets} from './lib/trolley-pass-play.mjs';

const eq=assert.deepStrictEqual;
const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const ordered=a=>[...new Set(a)].sort((a,b)=>a-b);
const release=25470,short={release},before=25185,after=25186;
const casesByName={
  full:{},before:{split:before},after:{split:after},dense:{dense:true},
  short,early:{...short,split:before},late:{...short,split:after},
  last:{...short,split:25199},fine:{...short,dense:true},
  // One interruption in otherwise step-by-step keypad and recorder
  // sampling. The only difference is the length of that one gap.
  gap15:{...short,gap:15},gap14:{...short,gap:14},
  one:{one:true},shallow:{shallow:true},
  chained:{lift:32489},escape:{lift:32490},pause:{lift:32259,back:32319}
};
export const cases=Object.keys(casesByName);
const source=installed(),L=source.labels,stop=source.timeline.at(-1).k;
const leftAt=k=>source.rows[source.timeline.find(t=>t.k===k).i].left.pos;
eq([source.seed,source.hand,source.query.xrlight,source.rows.length,hash(source.rows),stop,end],
  [425,'left','right',1022,command,43214,43186]);
eq([hz,per,rules.dt,XR.fix.in,L.keyIn0,L.keyIn3,L.keyHeld3,L.buttonIn0,L.buttonHeld0],
  [60,15,.25,.006,25140,25437,25512,32018,32558]);
function prefix(p){
  eq([p.timeline[530].k,hash(p.rows.slice(0,531))],[from,base]);
  eq(p.timeline.slice(0,531),source.timeline.slice(0,531));
  eq(p.timeline.at(-1).k,stop);
}
// Include every head/controller field once per body step. Preserve
// the three pre-night packets separately (two are zero-step edges).
// Do not truncate the inputs of a failed attempt at contact.
function expanded(p){
  const out=p.rows.slice(0,3).map(hash);
  for(let i=3;i<p.rows.length;i++){
    const {n,...pose}=p.rows[i];
    assert(Number.isInteger(n)&&n>0&&n<=hz);
    const digest=hash(pose);
    for(let k=0;k<n;k++)out.push(digest);
    eq(out.length,p.timeline[i].k+3);
  }
  eq(out.length,stop+3);
  return out;
}
const original=expanded(source);
function finger(o,k,pos){
  if(o.release&&k>o.release&&k<=L.keyHeld3)return leftAt(L.keyNear3);
  if(o.lift&&k>o.lift&&k<=(o.back??L.buttonHeld0))return leftAt(L.buttonNear0);
  if(o.one&&k>L.keyIn0&&k<=L.keyHeld3)return leftAt(L.keyIn0);
  // The whole three-step approach packet, not just its last step.
  if(o.shallow&&k>=L.keyIn3-2&&k<=L.keyHeld3)return [pos[0],pos[1],Math.fround(pos[2]+.007)];
  return pos;
}
function inputs(o){
  const partitions=[o.release,o.lift,o.back,o.split].filter(Boolean);
  if(o.dense||o.gap){
    const gap=k=>o.gap&&k>25200-o.gap&&k<25200;
    partitions.push(...seq(25104,25548).filter(k=>!gap(k)),...seq(31982,32594));
  }
  const q=markPackets(source,ordered(partitions));
  for(const {i,k} of q.timeline){
    const row=q.rows[i],pos=finger(o,k,row.left.pos);
    if(pos!==row.left.pos)row.left={...row.left,pos:[...pos]};
  }
  q.commands=hash(q.rows);prefix(q);
  const a=expanded(q),edits=[];
  for(let i=0;i<a.length;i++)if(a[i]!==original[i])edits.push(i-2);
  // Verify intended edits on the unsplit source, *not* on the derived
  // packets; a bad split could otherwise move a release by one step.
  for(let i=531;i<source.rows.length;i++){
    const {n,...row}=source.rows[i],end=source.timeline[i].k;
    for(let k=end-n+1;k<=end;k++){
      const pos=finger(o,k,row.left.pos);
      if(pos!==row.left.pos)eq(a[k+2],hash({...row,left:{...row.left,pos}}));
      else eq(a[k+2],original[k+2],'unintended change at body step '+k);
    }
  }
  if(o.release)eq(edits,seq(release+1,L.keyHeld3));
  if(o.lift)eq(edits,seq(o.lift+1,o.back??L.buttonHeld0));
  if(o.shallow)eq(edits,seq(L.keyIn3-2,L.keyHeld3));
  if(!o.one&&!o.release&&!o.lift&&!o.shallow)eq(edits,[]);
  eq(hash(source.rows),command);
  return {raw:q,tape:hash(a),changes:[edits.length,edits[0]??null,edits.at(-1)??null]};
}
export function take(key,trial=false){
  assert(Object.hasOwn(casesByName,key),key);
  const o=casesByName[key],{raw,tape,changes}=inputs(o);
  const extra=!trial&&!o.dense&&o.gap!==14&&(!o.split||o.split<=before);
  // On the isolated fifteen-step gap key 1 takes a fifth tick,
  // but the next key then gets only three. Both gaps end in a catch.
  const hit=o.one||o.shallow||o.release&&(!extra||o.gap)?30931:null;
  const marks=ordered([L.keyNear0,L.keyIn0,25200,L.keyHeld0,L.keyIn1,L.keyIn2,L.keyIn3,
    25497,L.keyHeld3,L.keyHandHome,L.leftPanel,...(o.split?[o.split]:[]),
    30900,30901,30915,30916,30930,...(hit?[hit]:
      [L.facedRecorder,L.buttonNear0,L.buttonIn0,32498,L.buttonHeld0,L.buttonHandHome,end])]);
  const p=markPackets(raw,marks);
  prefix(p);eq(hash(expanded(p)),tape);
  return {...p,key,raw,tape,changes,anchor:command,trial,extra,hit,who:hit?'lamp':null,
    end:hit??end,dawn:!hit,win:!hit&&key!=='chained',options:o};
}
export function compareTapes(){
  const plans=cases.map(k=>take(k)),get=k=>plans.find(p=>p.key===k);
  for(const list of [['full','before','after','dense'],['short','early','late','last','fine','gap15','gap14']])
    eq(new Set(list.map(k=>get(k).tape)).size,1);
  eq(new Set(plans.map(p=>p.tape)).size,7);
  eq(new Set(plans.map(p=>p.commands)).size,cases.length);
  // Single extra display in the same 60-step press: only n differs.
  for(const [u,v] of [['before','after'],['early','late']]){
    const a=get(u).raw,b=get(v).raw,delta=[];
    eq(a.rows.length,b.rows.length);
    for(const [i,row] of a.rows.entries()){
      const next=b.rows[i];eq({...row,n:next.n},next);
      if(row.n!==next.n)delta.push([row.n,next.n]);
    }
    eq(delta,[[45,46],[15,14]]);
  }
  const a=expanded(get('chained')),b=expanded(get('escape'));
  eq(a.flatMap((v,i)=>v===b[i]?[]:[i-2]),[32490]);
  return plans;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const p of compareTapes())console.log(p.key,p.raw.rows.length,p.rows.length,p.changes,p.tape);
}
