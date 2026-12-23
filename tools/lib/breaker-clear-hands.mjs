// R628, test only. Controller schedules for the seed 425 sneak escape
// from H9 to the Plant room breaker (J1): the recorded left hand, a
// right working hand, and a left hand that lets go at mid-lift.
// Input only: it plays nothing, reads no game state, changes no file.
// node tools/lib/breaker-clear-hands.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {metaQuestTouchPlus as pad} from 'iwer/lib/device/configs/controller/meta.js';
import {hash,hz} from './listener-walk.mjs';
import {schedule} from './after-cover-live.mjs';
import {early} from './trolley-ink-hands.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,f=x=>Math.fround(x)||0;
const shift=h=>pad.layout[h].gripOffsetMatrix.slice(12,15);
const far=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
export const modes=['left','right','release'];
// The breaker samples the lead named, and the last one.
export const samples=[22037,22067,22068,22072,22172,22275,22276,22292,22387,22447,22567,22597];
// release: the grip is closed through this body step (packet 22 of the
// 44 lift packets, 110 of 220 steps) and open on every later packet.
export const releaseAfter=22182;
// MEASURED Dec 23 on build eaf90f89: packet hashes.
export const pinned={
  tape:'d3f3f71efd1823b1e9296349720f5ac78df2028072e9b7fc9cd1c5c5cc987e40',
  left:'c5776cc966e2c0a06c3b832e0b5e751774e2e03affa1c7ec9b3ee5bafa63d4eb',
  right:'52e8ee970794e6da098a47f4984b155fcb54a47ab9d1d98921ede83032e4b445',
  release:'4c2a0d1908190c7aeaa6e2b3c1b1368b172b77c86f78b6d58a50dd8302f3ee47',
  rightEarly:'170d235e4f2cbdde61aae788f71c019abeff9fda41335330ff3fef9eb3dd2062'
};
// Where the game reads a hand: the controller's grip space, rig space.
export const gripOf=(hand,p)=>{
  eq(p.rot,[0,0,0,1]);
  return p.pos.map((v,i)=>v+shift(hand)[i]);
};
const fields=q=>['left','right'].flatMap(h=>['pos','rot','buttons','axes'].filter(n=>
  hash(q.now[h][n])!==hash(q.old[h][n])).map(n=>h+'.'+n));

export function controls(mode){
  assert(modes.includes(mode));
  const base=schedule('sneak'),{timeline,labels:L}=base,marks=base.payload.marks;
  eq([base.hand,base.seed,base.cover,base.query.xrlight,base.rows.length,base.commands,base.original,
    hash(base.rows),timeline.at(-1),hz,XR.fix.grip,XR.way.grip,XR.way.inside.push],
    ['left',425,'H9','right',551,pinned.left,pinned.tape,pinned.left,
      {i:550,k:22597,label:'secondAway'},60,.12,.14,.15]);
  eq([L.take,L.inside,L.end,L.firstUp,L.firstDown,L.reachOut,L.takeOut,L.heldOut,L.letOut,L.backOut,L.out,L.rise,
    L.atLever,L.reachLever,L.takeLever,L.lifted,L.heldLever,L.letLever,L.backLever,L.doneLever,L.secondUp,L.secondDown],
    [16840,16926,18600,19561,19681,19740,19741,19759,19760,19799,19847,19877,
      22037,22067,22072,22292,22382,22387,22417,22447,22448,22568]);
  for(const k of [...samples,releaseAfter])assert(timeline.some(t=>t.k===k),'packet end '+k);
  assert(samples.every(k=>marks.includes(k)));
  const common={control:mode,marks,tape:base.original,left:base.commands,samples,releaseAfter};
  if(mode==='left')return {...base,...common,changed:[]};
  // The other two keep every field of the left plan that is not made
  // of its rows: timeline, labels, marks, opts and seed are the same
  // objects. `code` and `source` (the left visit's own recorder and
  // base tape) are left out: the lead writes the live schedule.
  const {code,source,payload,...plain}=base;
  const pack=(rows,more)=>{
    eq(rows.map(q=>[q.n,q.head]),base.rows.map(q=>[q.n,q.head]));
    eq(rows.map(q=>[q.left.axes,q.right.axes,q.left.buttons[3],q.right.buttons[3]]),
      base.rows.map(q=>[q.left.axes,q.right.axes,q.left.buttons[3],q.right.buttons[3]]));
    return {...plain,...common,...more,timeline,rows,commands:hash(rows),payload:{...payload,rows},changed};
  };
  const rows=base.rows.map(q=>structuredClone(q)),changed=[];
  const note=j=>{
    const what=fields({now:rows[j],old:base.rows[j]});
    if(what.length)changed.push({row:j,from:j>2?timeline[j].k-rows[j].n+1:0,to:timeline[j].k,what});
  };
  if(mode==='release'){
    // Same hand path, head, sticks and tablet. Only the grip opens.
    for(const [j,q] of rows.entries()){
      if(timeline[j].k>releaseAfter)q.left.buttons[1]=0;
      note(j);
    }
    eq(changed.map(c=>c.what),changed.map(()=>['left.buttons']));
    eq([changed[0].from,changed.at(-1).to],[releaseAfter+1,L.heldLever]);
    eq(rows.map(q=>({...q,left:{...q.left,buttons:q.left.buttons.map((b,x)=>x===1?0:b)}})),
      base.rows.map(q=>({...q,left:{...q.left,buttons:q.left.buttons.map((b,x)=>x===1?0:b)}})));
    const out=pack(rows,{});
    eq([out.commands,out.hand,out.query],[pinned.release,'left',base.query]);
    return out;
  }
  // right: the lamp in the left hand (xrlight=left), the right hand works.
  const first=early('right','clean'),n=first.rows.length;
  eq([n,first.commands,first.hand,first.query.xrlight],[361,pinned.rightEarly,'right','left']);
  eq(base.rows.slice(0,n),early('left','clean').rows);
  const lamp={pos:first.rows[n-1].left.pos,rot:first.rows[n-1].left.rot};
  const old=base.rows[n-1].right,aimOf=j=>gripOf('left',base.rows[j].left);
  const at=k=>aimOf(timeline.findIndex(t=>t.k===k));
  // The lever's two ends and the standing rest, in the rig's space, as
  // the left tape sent them. The right hand meets the SAME lever points
  // and the mirrored rest. Inside H9 the game puts the edge on the side
  // of the working hand, so every other packet is the mirror in x.
  const restL=at(L.atLever),low=at(L.takeLever),top=at(L.lifted),wide=-2*restL[0];
  assert(far(restL,[-.2,1.21,-.24])<1e-6&&Math.abs(wide-.4)<1e-6);
  const blend=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
  for(const [j,q] of rows.entries()){
    const src=base.rows[j],k=timeline[j].k;
    if(j<n){rows[j]=structuredClone(first.rows[j]);note(j);continue;}
    eq([src.right.pos,src.right.rot,src.left.rot],[old.pos,old.rot,[0,0,0,1]]);
    const a=aimOf(j);
    let aim=[-a[0],a[1],a[2]];
    if(k>L.atLever&&k<=L.backLever){
      // u: the share of the lever point in this packet's hand place.
      const u=k<=L.reachLever?Math.ceil((k-L.atLever)/5)/6:
        k<=L.letLever?1:1-Math.ceil((k-L.letLever)/5)/6;
      const want=k<=L.reachLever?blend(restL,low,u):k<=L.takeLever?low:
        k<=L.lifted?blend(low,top,Math.ceil((k-L.takeLever)/5)/44):
        k<=L.letLever?top:blend(restL,top,u);
      assert(far(a,want)<1e-6,'left lever path '+k);
      aim=[a[0]+wide*(1-u),a[1],a[2]];
    }
    q.left={...structuredClone(lamp),axes:src.left.axes,buttons:[...src.left.buttons]};
    q.right={pos:aim.map((v,i)=>f(v-shift('right')[i])),rot:[0,0,0,1],
      axes:src.right.axes,buttons:[...src.right.buttons]};
    // Trigger, grip, X/A (tablet) and Y/B change pads with the roles.
    // The sticks, the stick clicks and the menu button stay.
    for(const x of [0,1,4,5])[q.left.buttons[x],q.right.buttons[x]]=[src.right.buttons[x],src.left.buttons[x]];
    eq([src.left.buttons[2],src.left.buttons[3],src.left.buttons[6],src.right.buttons.slice(1)],[0,0,0,[0,0,0,0,0,0]]);
    assert(far(gripOf('right',q.right),aim)<2e-7);
    eq([q.n,q.head,q.left.axes,q.right.axes],[src.n,src.head,src.left.axes,src.right.axes]);
    note(j);
  }
  eq(rows.map(q=>q.right.buttons[4]).reduce((a,b)=>a+b,0),4);
  eq(rows.filter(q=>q.left.buttons.slice(1).some(Boolean)),[]);
  eq(hash(base.rows),base.commands);
  const out=pack(rows,{hand:'right',query:{...base.query,xrlight:'left'},
    lever:{low,top,restLeft:restL,restRight:[-restL[0],restL[1],restL[2]]}});
  eq(out.commands,pinned.right);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const mode of modes){
    const p=controls(mode);
    console.log(mode,JSON.stringify({hand:p.hand,xrlight:p.query.xrlight,rows:p.rows.length,commands:p.commands,
      changed:p.changed.length,first:p.changed[0]??null,last:p.changed.at(-1)??null}));
  }
}
