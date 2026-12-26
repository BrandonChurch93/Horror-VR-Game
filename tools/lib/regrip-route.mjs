// R734. A second chance at the Staff locker. Make complete controller
// tapes BEFORE play. The last draw is a body tick, not a rules tick.
// The only live inputs are controller buttons, sticks and tracked poses.
import assert from 'node:assert/strict';
import {hash,hz,per,dt,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {schedule,contact,isolate} from './catchplate-live.mjs';
import {append} from './crossing-route.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {grip} from './crosshand-live.mjs';

const eq=assert.deepStrictEqual;
export const full=schedule('pull'),miss=schedule('short');
eq([hz,per,dt,rules.player.hideEnter,XR.way.pull,XR.way.back,contact],[60,15,.25,1.2,.2,.4,24076]);
eq([full.commands,miss.commands],[
  'db2a6e686f1c79d7c1c8fc4dbb05e44c1f98929719c0eef2c49f1fde4f7716a2',
  'f16beb4ddbbec05b289f63a3f4e0446dcefcfae025b049c68ecf569ac0e0a9a2']);
isolate(full,miss);
const {lowH6:low,stopH6:stop,drawH6_6:end}=miss.labels;
export const first=low+end-stop,cut=low;
export const actions=['wait','open','short','pull'];
eq([stop,end,low,first,full.last],[21873,21904,21929,21960,32252]);
const {seed,query,cover,next,hand,opts}=miss;
const timeline=miss.timeline.filter(t=>t.k<=low),prefix=timeline.length,rows=miss.rows.slice(0,prefix);
const labels=Object.fromEntries(Object.entries(miss.labels).filter(([,k])=>k<=low));
export const before=hash(rows);
eq(before,'863d0c831c459e7f57bc613fd6a123d9b7065770e39ebf941268255399e7f027');
eq([prefix,seed,hand,query.xrlight,cover,next],[579,7,'left','right','H2','H6']);
const stationary=rows.at(-1);
const core={seed,query,cover,next,hand,opts,rows,timeline,labels};
const index=(p,k)=>{const i=p.timeline.findIndex(t=>t.k===k);assert(i>=0,k+' not present');return i;};
const slot=index(full,stop)+1,join=full.timeline.find(t=>t.k>=contact+hz).k,tail=index(full,join)+1;
const clean=t=>({...t,n:1});
eq(clean(stationary),clean(full.rows[tail-1]));
for(const h of [stationary.left,stationary.right])
  assert(!h.buttons.some(Boolean)&&!h.axes.some(Boolean));

// Measure the controller in grip space, not from the lever travel,
// which is limited to the end of the slot. Poses are 32-bit like IWER.
export function travel(p,k){
  const palm=t=>grip(p.rows[index(p,t)].left,'left');
  return Math.round(1000*(palm(k)[2]-palm(k-6)[2]));
}

export function attempt(action,k=first){
  assert(actions.includes(action)&&Number.isInteger(k)&&k>=first&&k<contact);
  const {send,finish}=append(core);
  if(k>first)send(k-first,'beforeRetry');
  const p=finish({action,k});
  const push=(r,t,label)=>{
    eq(p.timeline.at(-1).k+r.n,t);
    if(label){assert(!Object.hasOwn(p.labels,label));p.labels[label]=t;}
    p.timeline.push({i:p.rows.length,k:t,label});p.rows.push(r);
  };
  // Repeat the entire reach, not only the closing edge. Keep the
  // original split on the return. The glove is at rest at both joins.
  for(let i=slot;i<prefix;i++){
    const q=structuredClone((action==='short'?miss:full).rows[i]);
    const {k:t,label}=full.timeline[i];
    if(action==='open')q.left.buttons[1]=0;
    const r=action==='wait'?{...stationary,n:q.n}:q;
    eq([r.right,r.left.axes,r.left.rot],[stationary.right,stationary.left.axes,stationary.left.rot]);
    push(r,k+t-end,label?'retry-'+label:'');
  }
  eq(clean(p.rows.at(-1)),clean(stationary));
  const remaining=join-p.timeline.at(-1).k;
  for(let n=remaining;n>0;n-=hz){
    const count=Math.min(hz,n);
    push({...stationary,n:count},join-n+count,'');
  }
  // Same later look at the tablet, at the same absolute times. No
  // conditional inputs, even if this attempt would be caught earlier.
  for(const {i,k:t,label} of full.timeline.slice(tail))push(full.rows[i],t,label);
  const marks=[22109,23371,24001,24016,24031,24046,24061,contact-1,contact];
  const result=markPackets({...p,mode:action,last:full.last,commands:hash(p.rows)},marks);
  eq(hash(result.rows.slice(0,prefix)),before);
  eq([result.labels['retry-takeH6'],result.labels['retry-drawH6_6'],result.labels['retry-unclaspH6']],
    [k-6,k,k+1]);
  eq([travel(result,end),travel(result,k)],[199,({wait:0,open:202,short:199,pull:202})[action]]);
  return result;
}

// Prove isolation at every packet. Against the full retry the open
// hand can differ only in the grip button; the short retry differs
// only in the left position at the tip and on the way back.
export function matched(k=first){
  const group=actions.map(a=>attempt(a,k)),[wait,open,short,pull]=group;
  const changed={open:[],short:[],wait:[]};
  for(const t of [wait,open,short]){
    eq(t.timeline,pull.timeline);eq(t.query,pull.query);
    for(const [i,b] of pull.rows.entries()){
      const q=structuredClone(t.rows[i]),at=t.timeline[i].k;
      if(hash(q)!==hash(b)){
        assert(at>k-(end-stop)&&at<k+(low-end));changed[t.mode].push(at);
        if(t===wait){eq(clean(q),clean(stationary));q.head=b.head;}
        if(t!==short){eq(q.left.buttons[1],0);q.left.buttons[1]=b.left.buttons[1];}
        if(t!==open)q.left.pos=b.left.pos;
      }
      eq(q,b);
    }
  }
  eq(changed.open,Array.from({length:7},(_,i)=>k-6+i));
  eq(changed.short,[0,1,5,9,12,13,17,21].map(d=>k+d));
  return {group,changed};
}
