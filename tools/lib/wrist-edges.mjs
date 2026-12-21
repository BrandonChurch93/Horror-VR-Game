// R501. Test each wrist against itself. Separate the last *drawn*
// position from the game clock, including when E works between grips.
// Keep long frames out of the normal-hand rows. These packet sizes are
// test inputs, not actual display rates on a Quest.
// node tools/lib/wrist-edges.mjs before|after [J12|J3|J8...]
import assert from 'node:assert/strict';
import {first,codes,group,wrist} from './wrist-route.mjs';
import {fixture} from './wrist-parts.mjs';
import {path} from './wrist-controls.mjs';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {Clock} from '../../src/core/time.js';
const eq=assert.deepEqual;
const [version,...selected]=process.argv.slice(2),old=version==='before';
assert(['before','after'].includes(version));
eq([hz,per,XR.fix.behind,rules.dt],[60,15,8,.25]);
const near=(x,y)=>assert(Math.abs(x-y)<.00001,x+' vs '+y);
for(const code of selected.length?selected:codes){
  const p=first(code),{turn,span,degrees}=p,{c,up,timed,move}=path(p);
  const count=span/per,secs=map.jobs.find(q=>q.code===code).secs,initial=secs-span/hz;
  const quiet=code==='J8'?1:2,rate=degrees/(count-1);
  const edge=rate*quiet-XR.fix.behind;
  const angles=[0,edge-.25,edge+.25];
  let pre;
  const fresh=async()=>{
    const f=await fixture(),q=f.start(p);
    pre??=q;eq(pre,q);eq(q.work,initial);return f;
  };
  const boundaries={},stalls=[],timedOut=[];
  for(const name of ['continuous','retake','between','first']){
    const f=await fresh(),held=name==='continuous',begins=name==='first',keys=begins||name==='between';
    if(!begins)timed(f,[c(3*per),held?c(2*per):up(2*per)]);
    const leave=f.state();
    if(keys){
      // Actual keyboard listener. Leave emulated VR first, complete
      // exactly one keyboard count and enter again with an open grip.
      const [push,release]=timed(f,[{n:per,e:true},{n:per,e:false}]);
      // Returning to VR starts standing. The tap route was crouched,
      // so arm the right stick, click it anew, then release it. Use
      // only input and check the hand is back over the tap.
      if(code==='J12'){
        const click=up(5);click.right.buttons[3]=1;
        const [standing,,lowered]=timed(f,[up(5),click,up(2*per-10)]);
        console.log('Return',name,JSON.stringify([leave.hand,standing.hand,lowered.hand]));
        assert(standing.far>XR.fix.grip&&lowered.far<=XR.fix.grip);
        lowered.hand.forEach((x,i)=>near(x,leave.hand[i]));
      }else timed(f,[up(2*per)]);
      console.log('E',code,name,JSON.stringify([leave,push,release,f.state()].map(
        q=>[q.k,q.work,q.degrees,q.held,q.focus,q.far,q.hand])));
      eq([push.torch,release.torch,release.work],[true,true,leave.work+rules.dt]);
    }
    const start=f.state(),values=angles.map(d=>timed(f,[c(3*per,d)])[0]);
    const delta=values.map(q=>(q.work-start.work)/rules.dt);
    const r={angles,delta,before:leave.work,work:start.work,part:start.degrees,
      held:values.map(q=>q.held),turned:values.map(q=>q.turned),distance:values.map(q=>q.far)};
    console.log('Boundary',code,name,JSON.stringify(r));
    eq(start.work,initial+(begins?0:quiet*rules.dt)+(keys?rules.dt:0));
    // If the last count already clears the fault, the body drops
    // focus. Prove the required motion on a held sample before that
    // release, not on the first frame of an already repaired part.
    for(const [i,q] of values.entries()){
      if(q.done<0)assert(q.held&&q.focus===code);
      else{
        assert(old&&code==='J8'&&name==='between'&&i===2);
        eq(q.work,secs);assert(!q.held);
      }
      const seen=f.frames.filter(x=>x.k<=q.k&&x.k>q.k-3*per&&x.held);
      assert(seen.length>0);near(Math.abs(seen[0].turned),angles[i]);
      if(q.held)near(Math.abs(q.turned),angles[i]);
    }
    if(held||(!old&&!begins))eq(delta,[0,0,1]);
    else assert(delta[0]>0);
    timed(f,[...move(angles.at(-1),degrees,span),c(2*per,degrees),up(2*per)]);
    const after=f.report();
    eq([after.work,after.fixed.length,after.lets,after.takes],[secs,1,held||begins?1:2,held||begins?1:2]);
    boundaries[name]={delta,work:start.work,part:start.degrees,fixed:after.fixed[0][1],inputs:after.inputs};
  }
  // Same totals of open/closed steps, shifted release boundaries.
  // A 60-step packet can really occur: feed with half a step carried.
  for(const n of [1,3,5,15,30,60]){
    const t=new Clock();eq(t.feed(.5/hz,()=>{}),0);eq(t.feed(n/hz,()=>{}),n);
    const joined=[];
    for(const repeat of [false,true]){
      const f=await fresh();
      // Keep the total held time and total wall time fixed even in the
      // stall tests. At J8 with n=60 only one down packet fits, so the
      // two controls are identical, not evidence of a second grip.
      const packets=span/n;assert(Number.isSafeInteger(packets));
      const rows=n<=5?group(p,n,repeat):Array.from({length:2*packets},
        (_,i)=>wrist(p,n,0,repeat?i%2===0:i<packets));
      const pressed=rows.reduce((s,q)=>s+q.left.buttons[1]*q.n,0);
      eq([pressed,rows.reduce((s,q)=>s+q.n,0)],[span,2*span]);
      for(const row of rows)f.send(row);
      timed(f,[up(2*per)]);
      const r=f.report();
      eq([r.step,r.takes],[turn+pressed*2+2*per,r.lets]);
      assert(f.frames.every(q=>q.turned===0));
      joined.push([r.paid.length,r.takes,r.work,r.degrees,r.fixed,r.clock,r.inputs]);
    }
    const [a,b]=joined,mask=joined.map(v=>v.slice(0,5));
    if(span===n)eq(a,b);
    console.log('Timing',code,n,JSON.stringify(mask));
    if(n<=5){assert(!a[4].length);if(old)eq(b[4].length,1);}
    if(!old){
      assert(!a[4].length&&!b[4].length);
      if(a[0]!==b[0])timedOut.push([n,a[0],b[0]]);
    }
    stalls.push([n,...joined]);
  }
  console.log('Edges',JSON.stringify({version,code,edge,boundaries,timedOut,
    signature:hash(stalls),paid:stalls.map(([n,a,b])=>[n,a[0],b[0]])}));
}
