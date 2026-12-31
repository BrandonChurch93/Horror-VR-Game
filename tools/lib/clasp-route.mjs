// R722. The first 958 packets, including the two title displays, are
// R721's quiet route. No saved game, position input, or enemy feedback.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Vector3} from 'three';
import {first,start,movement as body} from './turnkey-after.mjs';
import {schedule} from './turnkey-live.mjs';
import {play} from './turnkey-play.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {cross,packets,split,dawn} from './effigy-route.mjs';
import {hash,hz,per} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
const eq=assert.deepStrictEqual,f=x=>Math.fround(x)||0;
export const order=['run','sneak','beam'];
export const before='7b344ea7f463a368c0a6ca030af67c06d59b57080c11cc4951e271fc26d074eb';
export {body};
export const rules='99678283aaf528b892653e6252f0b1eb5888c02ef8b7b62761fa9bb0e55be0ad';
const q=a=>new Quaternion(...a).normalize();
const palm=(h,side)=>new Vector3(...gripOffset(side)).applyQuaternion(q(h.rot)).add(new Vector3(...h.pos));
function blend(h,target,side,u){
  const point=palm(h,side).lerp(palm(target,side),u);
  const rot=q(h.rot).slerp(q(target.rot),u);
  h.pos=point.sub(new Vector3(...gripOffset(side)).applyQuaternion(rot)).toArray().map(f);
  h.rot=rot.toArray().map(f);
}
export function route(mode,{aim=[49.55,23.85],delay=0,grasp=24,release=3}={}){
  assert(order.includes(mode));
  const src=schedule('sneak'),{rows,timeline,labels,seed,query,hand,cover,next,opts}=src;
  const base=rows.at(-1),light=mode==='beam',pace=mode==='run'?'run':'sneak';
  eq([hash(rows),rows.length,timeline.at(-1).k,seed,hz,per],[before,first,start,7,60,15]);
  // Use the other night's physical diagonal and hinge geometry ONLY.
  // Never copy its title, seed, time, rules, last player or enemy state.
  const motion=cross({pace,light,aim,wait:delay});
  eq({...motion.rows[packets-1],n:base.n},base);
  const at=name=>motion.rows[motion.timeline.find(t=>t.label==='H17-'+name).i];
  const end=start+motion.arrive-split,goal=at('ready');
  let k=start;
  function send(n,row,label=''){
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz);
    k+=n;
    if(label){assert(!Object.hasOwn(labels,label));labels[label]=k;}
    timeline.push({i:rows.length,k,label});rows.push({...structuredClone(row),n});
  }
  // Open and extend the glove before stopping. Keep head and stick
  // unchanged on the moving approach, including the backwards steps.
  for(const {i,k:t,label} of motion.timeline.slice(packets)){
    if(t>motion.arrive)break;
    const r=structuredClone(motion.rows[i]),u=1-(motion.arrive-t)/45;
    assert(!r.left.buttons[1]&&!r.left.buttons[4]);
    if(u>0)blend(r.left,goal.left,'left',u);
    send(r.n,r,label);eq(k-start,t-split);
  }
  eq(k,end);const arrival=rows.at(-1);
  // The right wrist keeps its independent bearing through the turn.
  // Close once, then draw the actual edge along its hinge with the left.
  for(let i=1;i<=grasp;i+=3){
    const n=Math.min(grasp-i+1,3),u=(i+n-1)/grasp;
    const row=structuredClone(arrival);
    row.left.axes.splice(2,2,0,0);
    row.head.splice(3,4,...q(arrival.head.slice(3)).slerp(q(goal.head.slice(3)),u).toArray().map(f));
    blend(row.right,goal.right,'right',u);
    send(n,row,u===1?'H17-ready':'');
  }
  for(const name of ['grasp','pull50','pull100','pull150','pull199','limit','held','release']){
    const r=at(name);
    send(name.startsWith('pull')?release:r.n,r,'H17-'+name);
  }
  const open=k;
  for(const {i,k:t,label} of motion.timeline.slice(packets)){
    if(t<=motion.labels['H17-release'])continue;
    if(t>motion.labels['H17-up'])break;
    send(motion.rows[i].n,motion.rows[i],label);
  }
  // Entry already turns the light off. No second trigger while hidden.
  const still=rows.at(-1);
  while(k<dawn)send(Math.min(hz,dawn-k),still,dawn-k<=hz?'H17-end':'');
  eq(hash(rows.slice(0,first)),before);
  return {rows,timeline,labels,seed,query,hand,cover,next,third:'H17',opts,mode,pace,light,
    end,open,aim,commands:hash(rows),last:k};
}

export function inspect(v){
  const {steps,beats,frames,summary:s,plan:p}=v;
  // steps[0] is step 1. A held grip must not claim another step
  // after completing the PA or phone, even inside the same packet.
  for(const k of [18870,21570])eq([steps[k-1][9],steps[k][9]],[true,false],'repair release at '+k);
  eq([hash(steps.slice(0,start)),hash(beats.filter(b=>b.step<start))],[body,rules]);
  const late=frames.filter(r=>r.k>start),firstOffer=late.find(r=>r.focus==='H17');
  const hand=late.filter(r=>r.cur?.code==='H17'&&r.cur.mode==='in'&&(r.label||r.cur.held))
    .map(r=>[r.k,r.label,r.near,+r.cur.held,Math.round(r.cur.d*1000),r.pulses]);
  return {mode:p.mode,tape:p.commands,arrival:p.end,first:late[0].k,firstOffer:firstOffer?.k,
    offer:v.offers.find(k=>k>start),hand,changes:s.changes.filter(([k])=>k>start),
    result:[s.steps,s.t,s.result?.reason,s.result?.caughtBy,s.result?.hides],
    events:v.events.filter(e=>e.step>=start&&e.type!=='aware'),body:s.body,rules:s.rules};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine(),argv=process.argv.slice(2);
  for(const data of argv.length?argv:order){
    const [mode,options]=data.startsWith('[')?JSON.parse(data):[data];
    const p=route(mode,options),v=await play(api,p);
    console.log('Controller',JSON.stringify(inspect(v)));
    for(const b of v.beats)if(b.step>p.end-165&&b.step<=p.end+135){
      const c=b.actors[mode==='run'?2:0];
      console.log(b.step,b.phase,b.hidden,+b.flash,c.mode,c.at.map(n=>+n.toFixed(2)),+c.direct.toFixed(2),+c.sees,c.knows);
    }
  }
}
