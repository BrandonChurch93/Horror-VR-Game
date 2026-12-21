// R499. node tools/lib/case-key-controls.mjs before|after
// The picture-following tests alone look at the last picture for input.
// These are non-rendering checks of the actual session, including the
// real moving parts. They do not measure hand comfort or headset speed.
import assert from 'node:assert/strict';
import {isDeepStrictEqual as same} from 'node:util';
import {pathToFileURL} from 'node:url';
import {hz,per,hash,rules} from './listener-walk.mjs';
import {engine,still,stillPlan} from './egress-controls.mjs';
import {follow} from './dock-handoff.mjs';
import {route} from './egress-route.mjs';
import {turn,again,stopped,plan} from './case-key-route.mjs';
import {approach,original,wrist,fixture} from './case-key-hands.mjs';
const eq=assert.deepEqual;
const approx=(a,b)=>assert(Math.abs(a-b)<1e-5,a+' vs '+b);
const compact=r=>[r.paid,r.fixed,r.step,r.degrees,r.work,r.takes,r.lets];
const drive=(f,rows)=>rows.map(t=>f.send(t));
// Synthetic holds also need pictures. A single frame covering 30 steps
// in the old game lets stale pose data span two payment boundaries. Keep
// that stress test separate; don't use it to draw conclusions about loss
// of tracking, switching to E, or retaking after an ordinary hand release.
const held=(f,rows)=>rows.map(t=>{
  if(t.e!==undefined)return f.send(t);
  let result;
  for(let i=0;i<t.n;i+=5)result=f.send({...t,n:Math.min(t.n-i,5)});
  return result;
});
const letGo=n=>wrist(n,0,false);
const span=(n,c,angle)=>Array.from({length:c},(_,j)=>wrist(n,angle*(j+1)/c));
const fixed=r=>{
  eq(r.paid.length,6);eq(r.fixed.length,1);eq(r.work,3);eq(r.degrees,90);
  eq(r.fixed[0],[r.paid.at(-1)*hz+1,r.paid.at(-1),'J7']);
};
const stoppedAt=(r,grips=1)=>{
  eq([r.paid,r.work,r.degrees,r.fixed,r.takes,r.lets],[[117.5],1.75,18,[],grips,grips]);
};
const close=[wrist(2*per),letGo(per)];

// Interrupted-session control, not the title screen's next seeded night.
// The first human() can still see the old beam. Preserve those fields and
// the very small landing discrepancy, rather than declaring a full match.
export function restarted(a,b){
  eq(a.length,b.length);
  const delta=a.flatMap((r,i)=>[...new Set([...Object.keys(r),...Object.keys(b[i])])]
    .sort().filter(k=>!same(r[k],b[i][k])).map(k=>[i,k,r[k],b[i][k]]));
  const beam=delta.filter(([i])=>i===0),other=delta.filter(([i])=>i!==0);
  const fire=['fh','ftall','fup','fx','fy'];
  for(const [,k] of beam)assert(fire.includes(k));
  for(const [i,k,p,q] of other){
    eq([i,k,p.length,q.length,p[0].i,q[0].i],[131,'throws',1,1,2,2]);
    for(const coord of ['x','y'])assert(Math.abs(p[0][coord]-q[0][coord])<1e-10);
  }
  eq(a.slice(132),b.slice(132));eq(a.map(r=>r.fix),b.map(r=>r.fix));
  console.log('Restart difference',JSON.stringify(delta));
  return {delta:hash(delta),count:delta.length,last:delta.at(-1)?.[0]??null,matched:hash(a.slice(132))};
}

export async function tests(version){
  assert(['before','after'].includes(version));
  const old=version==='before',p=route('sneak'),cases={};
  eq([hz,per,rules.dt],[60,15,.25]);
  const stills=await still();
  eq(stills.prefix,'73a92a8a4e2041946014d3bccc6283260df7ed99e28bae82e1b27bf35aeb70ed');
  eq(stills.agrees,[true,true]);eq(stills.extra,old?[1.25,1.25]:[0,0]);
  const exact=follow(await engine(),[...approach,...original]);
  const control=exact.inputs;
  const log=(name,f)=>{
    const r=cases[name]=f.report();
    console.log(name,JSON.stringify(compact(r)),r.clock,r.inputs);return r;
  };
  let reference;
  async function fresh(){
    const f=await fixture(),pre=f.start();
    eq(pre.inputs,hash(exact.beats.slice(0,turn/per).map(x=>x.input)));
    reference??=pre;eq(pre,reference);return f;
  }
  const genuine=await fresh();
  const fromNew=genuine.inputs;
  drive(genuine,original);
  const good=log('genuine',genuine);
  fixed(good);eq(good.fixed,[[7126,118.75,'J7']]);eq(good.inputs,control);
  eq([good.takes,good.lets],[1,1]);
  approx(genuine.frames.at(-2).turned,-90);
  for(const n of [3,5])for(const repeat of [false,true]){
    const f=await fresh(),{tail}=stillPlan(p,n,repeat);
    drive(f,tail);const r=log((repeat?'six':'one')+n,f);
    eq(r.step,stopped);eq(f.frames.length,tail.length);
    for(const q of f.frames){eq(q.turned,0);eq(q.hand,f.frames[0].hand);}
    if(old&&repeat){fixed(r);eq(r.fixed,[[7201,120,'J7']]);}
    else stoppedAt(r,repeat?6:1);
  }
  for(const a of ['one','six'])eq(cases[a+3].clock,cases[a+5].clock);
  if(!old)eq(cases.one3.clock,cases.six3.clock);
  const sequence=plan(),main=await fresh();
  drive(main,sequence.payload.rows.slice(approach.length).filter((_,j)=>
    sequence.timeline[approach.length+j].k<=again+2*hz));
  const visit=log('visit',main);fixed(visit);
  const inspect=main.frames.find(q=>q.k===stopped+2*per);
  eq([inspect.work,inspect.key,inspect.done,inspect.takes,inspect.lets],
    old?[3,90,120,6,6]:[1.75,18,-1,6,6]);
  eq(visit.takes,old?6:7);eq(visit.lets,visit.takes);
  if(!old)assert(visit.fixed[0][0]>again);
  // Reverse rotation from contact. This is not an opening and a
  // clockwise change at the instant of the next grip.
  const reverse=await fresh();
  held(reverse,[wrist(1),...span(3,10,-60),wrist(2*per,-60),letGo(2*per)]);
  const wrong=log('backward',reverse);
  eq([wrong.paid,wrong.work,wrong.degrees,wrong.fixed],[[],1.5,0,[]]);
  approx(reverse.frames.at(-2).turned,60);
  const rapid=await fresh();
  drive(rapid,Array.from({length:90},()=>[wrist(1),letGo(1)]).flat().concat(letGo(per)));
  const short=log('rapid',rapid);
  if(!old)stoppedAt(short,90);
  // Pay part of the way, wait with the hand up, reset the wrist while
  // open, grip again without moving, then do the rest of the movement.
  const retake=await fresh();
  held(retake,[wrist(1),...span(3,10,30),wrist(14,30),letGo(4*per)]);
  const pause=retake.state();assert(pause.work>1.5&&pause.work<3&&!pause.held);
  const block=held(retake,[wrist(2*per),...span(3,20,60),wrist(2*per,60),letGo(per)]);
  const resumed=log('resumed',retake);fixed(resumed);
  eq([resumed.takes,resumed.lets],[2,2]);
  if(!old)eq(block[0].work,pause.work);
  const gap=await fresh();
  drive(gap,[wrist(2*per),letGo(2*per)]);
  const late=log('singleLongFrame',gap);
  eq([late.takes,late.lets,late.fixed],[1,1,[]]);
  eq(late.paid,old?[117.5,117.75]:[117.5]);
  for(const loss of ['pose','pad']){
    const f=await fresh();
    const poses=held(f,[wrist(2*per),wrist(per,0,true,loss),wrist(per,0),wrist(per,60),letGo(per)]);
    const lost=log(loss,f);stoppedAt(lost);
    eq(poses.map(q=>q.held),[true,false,false,false,false]);
    eq(poses.map(q=>q.seen),[true,false,true,true,true]);
    held(f,[wrist(per),...span(5,18,90),wrist(2*per,90),letGo(per)]);
    const back=log(loss+'Return',f);fixed(back);eq(back.takes,2);
  }
  for(const n of [1,3,5]){
    const f=await fresh();let dips=0;
    for(let k=0;k<3*hz;k+=n){
      const last=f.state(),q=f.send(wrist(n,last.key));
      if(q.held&&!q.use)dips++;
      if(last.done<0&&q.held)approx(-q.turned,last.key);
    }
    f.send(letGo(per));const r=log('picture'+n,f);
    console.log('Visible follow',n,'held samples not using',dips);
    fixed(r);
  }
  const slow=await fresh();
  held(slow,[wrist(1),...span(3,60,90),wrist(2*per,90),letGo(per)]);
  const paced=log('slow',slow);fixed(paced);assert(paced.fixed[0][0]>good.fixed[0][0]);
  for(const keys of ['none','between','first']){
    const f=await fresh();
    if(keys!=='first')held(f,close);
    const before=f.state();
    if(keys!=='none'){
      const [press,up]=drive(f,[{n:per,e:true},{n:per,e:false}]);
      eq(press.torch,true);eq(up.work,before.work+.25);eq(up.done,-1);
      f.send(letGo(per));
    }
    const begin=f.state();
    const [stillGrip,little,paid]=held(f,[wrist(2*per),wrist(2*per,9.75),wrist(2*per,10.25)]);
    console.log('Threshold',keys,JSON.stringify([begin,stillGrip,little,paid].map(q=>[q.work,q.key,q.held])));
    const w=begin.work+(old||keys==='first' ? .25 : 0);
    eq([stillGrip.work,little.work,paid.work],[w,w,w+.25]);
    held(f,[wrist(per,10.25),...span(5,15,90).slice(2),wrist(2*per,90),letGo(per)]);
    fixed(log('keys-'+keys,f));
  }
  // A paid turn with still-outstanding work followed by the SAME SEED
  // and SAME scene. Compare against a newly constructed game's entire
  // payment history, not just its initial angle.
  const againSame=await fresh();
  held(againSame,[...close,wrist(1),...span(3,10,30),wrist(per,30),letGo(per)]);
  const prev=log('partial',againSame);assert(prev.work>1.75&&prev.work<3);
  const next=againSame.start();
  eq([next.guard,next.work],[reference.guard,reference.work]);
  const repeat=restarted(fromNew,againSame.inputs);
  drive(againSame,stillPlan(p,5,true).tail);
  const restart=log('newNight',againSame);
  eq(restart.clock,cases.six5.clock);
  const retest=await fresh();
  drive(retest,stillPlan(p,5,true).tail);
  eq(retest.report(),cases.six5);
  eq(againSame.inputs.slice(turn/per),retest.inputs.slice(turn/per));
  eq(compact(restart),compact(cases.six5));
  if(!old)stoppedAt(restart,6);
  return {version,stills,reference,genuine:good,visit,repeat,cases:hash(cases),count:Object.keys(cases).length};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  console.log('R499 controls',JSON.stringify(await tests(process.argv[2])));
}
