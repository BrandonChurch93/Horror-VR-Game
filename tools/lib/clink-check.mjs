// R777. Start at the title on every attempt. The guard is controlled
// only by the input tape; these readers have no write path to the game.
// node tools/lib/clink-check.mjs left cast short
// node tools/lib/clink-check.mjs right last late
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {lab,play} from './matins-room.mjs';
import {plan,routes,seed,start,dawn} from './clink-input.mjs';
import {flight} from './clink-flight.mjs';
import {hearing} from './clink-hearing.mjs';
import {clockText} from '../../src/game/session.js';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const first=hand=>[...(hand==='right'?[[3261,'H21','in'],[4763,'H21','out']]:[[3262,'H21','in'],[4765,'H21','out']]),
  [9904,'H10','in'],[17275,'H10','out'],[21915,'H11','in'],[33589,'H11','out']];
const caught={keep:41895,empty:41895,late:41895,short:42375,edge:42405};
const node={cast:7522,still:7522,short:7510,edge:7515,last:7522,loft:7522};
const won='Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.';
function outcome(p,r){
  const {marks:m,key,hand,spec}=p,q=r.report;
  // The last simulation beat is 719.75 s. Only a catch uses that
  // beat's minute; the winning report always displays dawn.
  const k=caught[key],at=(k??dawn-1)/hz,clock=k?clockText(at,rules.night):'6:00 AM';
  const line=k?'Night 1: The Listener caught you at '+clock+', with 3 of 3 faults fixed.':won;
  eq([q.night,q.seed,q.jobs,q.jobsFixed,q.clock,q.endT,q.line,q.win],[1,seed,['J3','J6','J11'],3,clock,at,line,!k]);
  eq([r.hand,r.stop,r.finish,q.reason,q.caughtBy],[hand,k?k+1:dawn,k?'caught':'dawn',k?'caught':'dawn',k?'listener':null]);
  eq(r.events.filter(e=>e[1]==='fixed'),[[8040,'fixed','J3'],[21015,'fixed','J6'],[35025,'fixed','J11']]);
  eq(r.verdict.slice(-2),(k?[180,240]:[390,450]).map(age=>[age,line]));
  const span=rules.stage.dawn.doors*hz;
  eq([r.ages.length,r.doors.slice(0,span+1).length,r.pages.length],[k?180:0,k?0:span+1,0]);
  if(!k){
    eq(r.verdict[0],[74,'6 AM. The chain drops from the front doors.']);
    eq(r.doors.slice(0,span+1).map(a=>a[0]),Array.from({length:span+1},(_,i)=>i));
    eq([r.doors[0][1],r.doors[span][1]],[0,1]);
  }
  for(const [j,[age,dark]] of r.ages.entries())eq([age,dark],[j,+(j>=85)]);
  eq(r.next,'a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8');
  const inside=spec.pull&&r.stop>m.hidden;
  eq(r.calls,inside?[...first(hand),[m.pull,'H22','in']]:first(hand));
  if(inside){
    eq(r.hidden[0].slice(0,2),[m.hidden,.944444]);
    assert(r.hidden.some(a=>a[0]===m.outlook&&a[1]===0));
    if(!k)eq(r.hidden.at(-1),[m.before,0,'out']);
  }else eq(r.hidden,[]);
  if(r.stop>m.pull){
    const grip=r.grip.slice(-4).map(([t,code,held,spent,d,n])=>[t,code,held,spent,+d.toFixed(1),n]);
    eq(grip,[[m.take,'H22',true,false,0,6],[m.half,'H22',true,false,99.5,6],
      [m.short,'H22',true,false,199,6],[m.pull,'H22',true,inside,inside?200:199,inside?7:6]]);
  }
}
function footwork(p,steps){
  const {marks:m,spec}=p,at=k=>steps[k-1],xy=k=>at(k).slice(1,3);
  eq([xy(m.shelf),xy(m.home),xy(m.window),xy(m.go),xy(m.brake)],
    [[25.3,38.633333],[25.3,36.716667],[22.3,36.716667],[22.3,36.716667],[22.3,37.716667]]);
  if(steps.length>m.stop)eq(xy(m.stop),[21.233333,38.716667]);
  const end=Math.min(m.pull,steps.length),moves={};
  for(let k=m.out+1;k<=end;k++){
    const [i,x,z,pace,phase,h,light,tab,cam,use]=at(k);
    eq([i,phase,h,light,tab,cam,use],[k,'free',-1,false,false,3,k===m.pull&&spec.pull]);
    const speed=rules.player[pace]??0,prev=xy(k-1);
    assert(Math.abs(Math.hypot(x-prev[0],z-prev[1])-speed/hz)<.000002);
    if(k>m.go&&k<=m.brake)eq(pace,spec.pace);
    else assert(['sneak','still'].includes(pace));
    moves[pace]=(moves[pace]??0)+1;
  }
  eq(moves.run??0,spec.pace==='run'?hz/rules.player.run:0);
  return {moves,body:hash(steps.slice(start,end)),atBrake:hash(steps.slice(start,m.brake))};
}
function listen(p,r,f,h){
  const {key,marks:m,spec}=p;
  if(f.floor){
    eq([f.door.clear,f.door.vertices,f.door.triangles,f.chips.vertices],[key!=='loft',1568,34,1008]);
    eq([f.release,f.steps,f.floor[0]],[m.release,key==='loft'?68:56,m.release+f.steps-1]);
    // Controller positions pass through float32. The recorded velocity
    // already has six decimals; keep at most two last-place units of
    // reconstruction error, not a tolerance on the doorway or landing.
    for(const [i,v] of [spec.vx,spec.vy,spec.vz].entries())
      assert(Math.abs(f.velocity[i]-v)<=.000002,key+' release axis '+i);
  }
  eq(h.impact?.target,node[key]);
  if(key==='late')eq([f.floor[0],h.contact.k,h.impact],[r.stop,r.stop-1,null]);
  if(key==='last')eq([f.floor[0],h.impact.k,h.entry.k],[41895,41895,42285]);
  if(key==='soft')eq([h.entry.heard,h.reach,h.end],[false,null,null]);
  if(key==='cast')eq([h.impact.k,h.entry.k,h.reach.k,h.search,h.end],[41865,42255,42465,42495,43095]);
  if(['cast','short','edge'].includes(key))
    eq([h.reach.age,h.reach.fresh],key==='cast'?[3.5,false]:[key==='edge'?2.5:2,true]);
  const order=r.events.filter(e=>e[0]>=start).map(e=>[e[0],e[1]]);
  const expected=[...(spec.pace==='run'?[[m.go+per,'hunt']]:[]),...(h.impact?[[h.impact.k,'thrown']]:[]),
    ...(h.entry?[[h.entry.k,'hide']]:[]),...(h.end?[[h.end,'giveup']]:[]),...(h.contact?[[h.contact.k,'caught']]:[])];
  eq(order,expected);
}
export async function test(pool,hand,key,see=()=>{}){
  assert(Object.hasOwn(routes,key));
  const p=plan(hand,key),{marks:m,spec}=p,a=flight(p),b=hearing(p);
  let raw,grip;
  const r=await play(pool,p,ctx=>{
    const {k,state:s,elapsed,row,game}=ctx;
    if(!elapsed&&k>=m.offer&&k<=m.release){
      const hold=k>m.offer&&spec.mug!=='empty'&&(k<m.release||spec.mug==='keep');
      eq([row[hand].buttons[1],s.wish.grab,s.game.holding,s.settings.light],
        [+hold,hold,hold?30:-1,hand==='left'?'right':'left']);
      if(hold&&[m.grab,m.lift,m.swing,m.release-1].includes(k)){
        assert(Math.hypot(...s.hands.heldAt.map((v,i)=>v-game.body.state.hand[i]))<1e-6);
        if(k===m.grab)grip=s.hands.heldAt.map(round);
      }
    }
    a.watch(ctx);b.watch(ctx);see(ctx);
  },q=>{raw=q;});
  const {steps,beats}=raw;
  eq([hash(steps),hash(beats)],[r.body,r.rules]);
  const air=a.finish(),heard=b.finish(air,beats,r),travel=footwork(p,steps);
  outcome(p,r);listen(p,r,air,heard);
  return {key,hand,pad:r.pad,frames:r.frames,inputs:p.commands,stop:r.stop,finish:r.finish,next:r.next,
    replay:hash(r),rules:r.rules,report:r.report.line,grip:grip??null,travel,air,heard};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...keys]=process.argv.slice(2);
  assert(['left','right'].includes(hand)&&keys.length>=1&&keys.length<=2);
  const f=await lab();
  for(const key of keys)console.log('Verified',JSON.stringify(await test(f,hand,key)));
}
