// R626. Keep every packet of the early H9 visit including the last
// kneeling hold. The only appended data are tracked poses and buttons.
// This is a test of the installed game, not an alternate game mode.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hash,hz,rules} from './listener-walk.mjs';
import {samples} from './between-two.mjs';
import {pair} from './trolley-pass.mjs';
import {windows,runBetween} from './trolley-pass-play.mjs';
import {look} from './trolley-look.mjs';
import {leave} from './trolley-leave.mjs';
import {repair} from './trolley-repair.mjs';
import {engine} from './dock-throw-replay.mjs';

const eq=assert.deepStrictEqual,f=Math.fround;
export const prefix='2414ff878b2d762a11bd39d31a5ec0f64a37577ed7b900ff209d51c7a4a93209';
export const start=18600;
export function tape(pace,{exit=true,lift=true,show=true,watch=0,wait=0}={}){
  const p=samples('early'),last=p.rows.at(-1);
  eq([p.seed,p.cover,p.commands,p.rows.length,p.labels.end,p.labels.take,p.labels.inside],
    [425,'H9',prefix,361,start,16840,16926]);
  assert(['run','walk','sneak'].includes(pace));
  eq([hz,rules.player.run,rules.player.walk,rules.player.sneak],[60,4,2,1]);
  const {rows,timeline,labels}=structuredClone(p);
  let k=start;
  const put=(source,n,label='')=>{
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz);
    assert(!label||!Object.hasOwn(labels,label),label);
    const q=structuredClone(source);q.n=n;
    k+=n;timeline.push({i:rows.length,k,label});rows.push(q);
    if(label)labels[label]=k;
    return q;
  };
  const span=(q,n,label)=>{
    for(;n>0;n-=hz)put(q,Math.min(hz,n),n<=hz?label:'');
  };
  function tablet(rest,name,on){
    const q=put(rest,1,name+'Up');q.left.buttons[4]=+on;
    span(rest,119,name+'Read');
    const w=put(rest,1,name+'Down');w.left.buttons[4]=+on;
    put(rest,29,name+'Away');
  }
  if(watch)span(last,watch,'watch');
  tablet(last,'first',show);
  if(wait)span(last,wait,'delay');
  // The earlier reference contributes only the H9 exit and the stick
  // and hand movements, not a pose in the world or a saved game.
  const base=look(windows(pair()[0])),out=leave(base,{grab:exit});
  eq({...base.rows.at(-1),n:last.n},last);
  const walk=repair(leave(base),{least:.27,grab:lift});
  for(const t of out.timeline.slice(base.rows.length)){
    const src=out.rows[t.i];
    if(t.label==='heldOut'){
      // H9 is a take, not a hinged door. Make a real 18 cm push after
      // closing the hand; measure when the game accepts the exit.
      for(let j=1;j<=6;j++){
        const q=put(src,3,j===6?'heldOut':'');
        q.left.pos[2]=f(src.left.pos[2]-.03*j);
      }
    }else if(t.label==='letOut'){
      const q=put(src,1,t.label);q.left.pos[2]=f(src.left.pos[2]-.18);
      for(let j=5;j>0;j--)put(src,3).left.pos[2]=f(src.left.pos[2]-.03*j);
    }else put(src,src.n,t.label);
  }
  if(exit){
    const {settled,corner9}=walk.labels;
    // Scale the time on the stick only, keeping the measured turn and
    // aiming at the same nine waypoints. For sprint, walk the first
    // 1/60 s then click; never click before moving. For sneak reduce
    // all nonzero axes without falling into the controller dead zone.
    for(const t of walk.timeline.slice(out.rows.length)){
      const r=walk.rows[t.i];
      if(t.k<=settled||t.k>corner9){put(r,r.n,t.label);continue;}
      const q=structuredClone(r),axes=q.left.axes.slice(2);
      assert(Math.hypot(...axes)>=XR.stick.walkAt);
      if(pace==='run'&&k===labels.settled){
        put(q,1,'stride');put(q,1,'click').left.buttons[3]=1;
      }
      if(pace==='sneak'){
        const short=axes.map(a=>f(a*.6));
        assert(Math.hypot(...short)<XR.stick.walkAt);
        assert(short.every(a=>!a||Math.abs(a)>XR.stick.dead));
        q.left.axes.splice(2,2,...short);
      }
      const to=labels.settled+Math.ceil((t.k-settled)*rules.player.walk/rules.player[pace]);
      // At run speed the one-step correction on this leg rounds into
      // the preceding movement. Never send a zero-length game packet.
      if(to===k){eq([pace,t.k,r.n,t.label],['run',7050,1,undefined]);continue;}
      assert(to>k);span(q,to-k,t.label);
    }
    tablet(rows.at(-1),'second',true);
  }
  eq(rows.slice(0,p.rows.length),p.rows);
  eq(timeline.slice(0,p.rows.length),p.timeline);
  return {...p,rows,timeline,labels,pace,exit,lift,show,watch,wait,commands:hash(rows),
    opts:{...p.opts,until:k}};
}

export function brief(x){
  const {plan:p,events,summary:s,steps,frames,beats}=x;
  const L=p.labels,stages=Object.entries(L).filter(([,k])=>k>start&&k<=s.steps);
  const hear=beats.filter(b=>b.step>=start).flatMap(b=>b.actors.filter(a=>a.awake&&
    (a.sees||a.heard===b.t)).map(a=>[b.step,b.t,a.id,a.sees?'sees':'hears',a.mode]));
  return {pace:p.pace,steps:s.steps,through:s.t,body:s.body,rules:s.rules,
    commands:p.commands,events:events.filter(q=>q.step>=start),changes:s.changes,
    tabs:steps.flatMap((q,i)=>q[8]!==steps[i-1]?.[8]&&i>0?[[i+1,q[8]]]:[]),
    stages:stages.map(([l,k])=>[l,k,...steps[k-1].slice(0,3).map(v=>+v.toFixed(4)),steps[k-1][4]]),
    senses:hear.filter((a,i)=>!i||a.slice(2).join()!==hear[i-1].slice(2).join()),
    last:frames.at(-1).prompt,hit:s.result?.catchWhile??null};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const pace of ['run','walk','sneak']){
    const p=tape(pace),x=runBetween(api,p);
    console.log('Scout',JSON.stringify(brief(x)));
  }
}
