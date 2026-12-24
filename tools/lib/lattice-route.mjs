// R669. Prewritten stick deflections, Touch Plus buttons and a hinge
// gesture. Neither the game's position nor the pursuer steers a packet.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,nav,hz,per,rules,hash} from './listener-walk.mjs';
import {tape} from './court-crate.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual;
const W=XR.way,H=map.hides.find(h=>h.code==='H20');
const leg=[135,-99,-30,-87,59,-105,-59,-96,323,108,-27,72,26,108,99,21];
export function path({seed=12,leave=3600,standBy=15,lit=true,off=0,until=5221,readAt=0,marks=[]}={}){
  const {send,to,pull,...p}=tape(seed);
  eq([nav.hides[19].code,H.kind,H.posture,H.x,H.y,H.ex,H.ey,W.in,W.aside,W.high,W.pull,hz,per],
    ['H20','shut','stand',59.2,32.2,58.1,32.2,.45,.18,1.05,.2,60,15]);
  const door=map.doors.find(q=>q.code==='D20');
  const yaw=Math.atan2(map.start.x-door.x,map.start.y-door.y);
  const delta=1.5*Math.PI-yaw,rate=XR.turn.smooth*Math.PI/180/hz;
  const turn=Math.ceil(delta/rate);
  send(turn,'east',{stick:-delta/(rate*turn)});
  send(1);
  let x=map.start.x,z=map.start.y;
  const points=[],stride=rules.player.run/hz;
  for(const [j,length] of leg.entries()){
    const axes=j%2?[Math.sign(length),0]:[0,-Math.sign(length)];
    if(j===8){
      if(lit)send(1,'beam',{trigger:true});
      to(leave,'wait');
    }
    const start=j===0||j===8;
    if(start)send(1,'',{axes,click:true});
    send(Math.abs(length)-Number(start),'leg'+j,{axes});
    if(j%2)z+=stride*length;else x+=stride*length;
    points.push([p.timeline.at(-1).k,x,z]);
  }
  if(standBy)send(standBy,'held');
  const grip=mm=>{
    const r=2*W.aside,s=mm/1000,arc=r-Math.sqrt(r*r-s*s);
    return [H.ey-W.aside+arc-z,W.high,x-(H.ex+W.in-s)];
  };
  const slide=pull(grip);
  to(until,'end');
  const all=[...new Set([...marks,...(lit?[slide+off-1,slide+off]:[]),
    ...(readAt?[readAt-1,readAt]:[])])].sort((a,b)=>a-b);
  const plan=markPackets({...p,commands:hash(p.rows)},all);
  const set=(at,side,i)=>{
    const idx=plan.timeline.find(q=>q.k===at).i;
    eq(plan.rows[idx].n,1);eq(plan.rows[idx][side].buttons[i],0);
    const row=plan.rows[idx]=structuredClone(plan.rows[idx]);
    row[side].buttons[i]=1;
  };
  if(lit)set(slide+off,'right',0);
  if(readAt)set(readAt,'left',4);
  return {...plan,cover:H.code,stand:[x,z],points,slide,opts:{seed,leave,standBy,lit,off,until,readAt},
    commands:hash(plan.rows)};
}

// Body steps, not seconds. The body consumes the result of a rule at
// the next display step. Keep the same display boundaries in every run.
export const checkAt={probe:0,dark:0,read:4800,wait:5055};
const way=[3600,3631,3923,4031,4120,4264,4330,4378,4379,4384,4417,4418,4423,4428,4429,
  4430,4440,4441,4515,4516,4522,4528];
const search=Array.from({length:34},(_,i)=>4531+15*i);
const both=[4799,4800,4875,4890,5054,5055,5056,5116,5176,5221];
const cuts=[...new Set([...way,...search,...both])].sort((x,y)=>x-y);
export const pictures={
  probe:[4384],
  dark:cuts.filter(k=>![4799,5054].includes(k)),
  read:[4384,4429,4516,4576,4756,4799,4800,4801,4816,4831,4846,4861,4875,4876,4890,4891],
  wait:[4576,4756,4800,4876,4891,4936,5026,5054,5055,5056,5114,5116,5174,5176,5221]
};
export function route(mode){
  assert(Object.hasOwn(checkAt,mode));
  const p=path({marks:cuts,readAt:checkAt[mode]});
  eq([p.slide,p.labels.leg15,p.labels.take,p.labels.under,p.labels.end],[4429,4384,4418,4428,5221]);
  eq(p.timeline.filter(t=>pictures[mode].includes(t.k)).map(t=>t.k),pictures[mode]);
  return {...p,mode,watchRail:true,lattice:true};
}
export function isolate(reference,test){
  const k=checkAt[test.mode],pressed=[];
  eq(test.timeline,reference.timeline.slice(0,test.rows.length));
  for(const {i,k:step} of test.timeline){
    const a=reference.rows[i],b=test.rows[i];
    if(k&&step===k){
      eq([b.n,a.left.buttons[4],b.left.buttons[4]],[1,0,1]);
      const x=structuredClone(b);x.left.buttons[4]=0;eq(x,a);pressed.push(step);
    }else eq(b,a);
  }
  eq(pressed,k?[k]:[]);
}

// Run without a recorded visit or a renderer. The input check is useful
// even when visibility evidence must be re-captured on another revision.
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {engine}=await import('./dock-throw-replay.mjs');
  const {gallery}=await import('./trolley-pass-play.mjs');
  const {api}=await engine(),base=route('dark');
  for(const mode of ['dark','read','wait']){
    const plan=route(mode),early=mode==='read';
    isolate(base,plan);
    const {summary:s,beats,events,frames}=gallery(api,plan,12);
    eq([s.offer,s.uses,s.changes],[4379,[[4429,'free']],[[4441,74,'entering'],[4516,75.25,'hidden']]]);
    eq([s.t,s.steps,s.result?.caughtBy??null],early?[81.5,4891,'lamp']:[87,5221,null]);
    const held=beats.filter(b=>b.hidden===19);
    assert(held.length>0&&held.every(b=>b.guardNode===6474&&!b.input.flash));
    const who=held.filter(b=>b.actors[1].knows===19).map(b=>b.t);
    eq(who,early?[81.25,81.5]:[]);
    const at=k=>frames.find(f=>f.k===k);
    eq([at(4418).cur.held,Math.round(at(4428).cur.d*1000),at(4429).cur.spent,at(4429).torch],
      [true,199,true,false]);
    const hand=frames.find(f=>f.tablet)?.k??0;
    eq(hand,checkAt[mode]);
    eq(events.filter(e=>['hunt','hide','found','caught','giveup'].includes(e.type)).map(e=>[e.t,e.type]),
      [[60.5,'hunt'],[75.25,'hide'],...early?[[81.25,'found'],[81.5,'caught']]:[[86.25,'giveup']]]);
    const seen=[76.25,79.25,...(early?[]:[82.25])].map(t=>{
      const a=held.find(b=>b.t===t).actors[1];return [t,a.node,+a.fromCover.toFixed(3)];
    });
    eq(seen,[[76.25,6474,1.151],[79.25,6464,5.752],...early?[]:[[82.25,6472,1.751]]]);
    console.log('Night',mode,JSON.stringify({hand,who,seen,t:s.t,body:s.body,sim:s.rules}));
  }
  for(const key of ['read','wait']){
    const plan=route(key),index=plan.timeline.find(a=>a.k===checkAt[key]).i;
    const changed=structuredClone(plan.rows);
    changed[index].right.buttons[0]=1;
    assert.throws(()=>isolate(base,{...plan,rows:changed}),assert.AssertionError);
  }
  console.log('Three H20 routes matched; two extra inputs rejected.');
}
