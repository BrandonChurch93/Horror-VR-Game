// R748. Reach the same cart after the Listener wakes. Delay the hands,
// never the clock. The two retreats differ by ONE left-stick sample.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {active,hz,per,hash,sim,rules} from './listener-walk.mjs';
import {handReach} from '../../src/xr/numbers.js';
import {play} from './setdown-input.mjs';
import {copy} from './setdown-copy.mjs';
import {prepare,run} from './caddy-route.mjs';
import {summary} from './caddy-check.mjs';

const eq=assert.deepStrictEqual;
export const choices=['hold','still','slip','late'];
export function afterWake(key){
  assert(choices.includes(key));eq([hz,per,active],[60,15,3300]);
  const retreat=key==='slip'||key==='late',hold=key==='hold';
  const {rows,marks}=play(hold?'stay':'over'),pad=rows.at(-1);
  const reach=rows.slice(marks.start.row,marks.open.row+1).reverse();
  // Wait at the end of the unchanged approach, in the clear. No steps
  // are skipped; even these neutral samples run the sim and input reader.
  const pause=active-16*hz;
  const idle=Array.from({length:pause/30},()=>({...structuredClone(rows[86]),n:30}));
  for(const r of idle)eq([r.left.axes.slice(-2),r.left.buttons.some(Boolean)],[[0,0],false]);
  rows.splice(87,0,...idle);
  const open=marks.release.step+pause;
  eq([open,rows.slice(2).reduce((s,r)=>s+r.n,0)],[3352,3400]);
  const stop=3495+(key==='late'?1:0);
  const start=marks.release.row+1+idle.length;
  eq(rows.length-start,48);
  const ease=(a,b,s)=>{const t=Math.min(1,Math.max(0,(s-a)/(b-a)));return t*t*(3-2*t);};
  for(let s=open+1;s<=4140;s++){
    const r=structuredClone(pad);eq(r.n,1);
    if(retreat){
      r.left.pos=reach[Math.min(s-open-1,46)].left.pos.slice();
      if(s>3400&&s<=stop)r.left.axes[3]=.42;
    }
    // Turn to look down the corridor before backing away. Same gaze,
    // even for a guard who does not move. The headset directs the stick.
    const yaw=-Math.PI/2*ease(open,3400,s);
    const pitch=-.23*ease(open,3400,s)-.46*ease(3450,3540,s);
    r.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(pitch,yaw,0,'YXZ')).toArray());
    rows[start+s-open-1]=r;
  }
  eq(rows.slice(2).reduce((s,r)=>s+r.n,0),4140);
  return rows;
}
// Compare every number that gets sent to the headset fixture, including
// the aim and the right controller. There is exactly one changed value.
function differingStep(){
  const a=afterWake('slip'),b=afterWake('late');
  const at=b.length-1-(4140-3496);
  eq(b.slice(2,at+1).reduce((s,r)=>s+r.n,0),3496);
  eq([a[at].left.axes[3],b[at].left.axes[3]],[0,.42]);
  b[at].left.axes[3]=0;
  eq(b,a);
}
export async function visit(pool,game,key,hand,observe){
  const rows=afterWake(key),id=hash(rows);
  const track=[],touch=[],offered=[],all=[];
  const a=await (game?.run??run)(pool,rows,{hand,mount:game?.mount,each:({b,o,session,i})=>{
    // Reproduce the raw body log before separating the interface words.
    // Swapping the user's active glove changes "Left grip" to "Right grip".
    all.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,b.holding,b.torch,b.offer,b.prompt,b.held,
      o.air,o.broken,o.moved,o.x,o.y,o.z,session.night.nmDone[i]]);
  },observe:q=>{
    const {b,state,i,o}=q,s=b.steps;
    if(s>=3300&&s<=3526){
      track.push([s,b.x,b.z,b.yaw,b.pitch,b.pace]);
      // UI for the keyboard and the tighter controller offer do not
      // share a radius. The body can stay while the hand draws back.
      if(s>=3352&&s<=3400){
        const [x,,z]=state.hand,near=Math.hypot(x-o.x,z-o.z)<=handReach(o.take,rules.hand.use);
        const can=b.offer===i&&!o.air&&near;
        eq([q.hands.offered(),state.offer,state.canTake],[can?i:-1,can?i:-1,can]);
        if(can)offered.push(s);
      }
      if([3334,3352,3372,3373].includes(s)){
        touch.push([s,b.holding,o.air,b.offer,state.offer]);
        if(s===3334||key==='hold')eq([b.holding,o.air,b.offer,state.offer],[i,false,-1,-1]);
        else if(!game&&s<3373)eq([b.holding,o.air,b.offer,state.offer],[-1,true,-1,-1]);
        else eq([b.holding,o.air,b.offer,o.y],[-1,false,i,game?1:0]);
      }
    }
    observe?.(q);
  }});
  eq(hash(rows),id);eq(hash(all),a.body);
  const motion=hash(all.map(([s,x,z,yaw,pitch,pace,holding,torch,offer,words,...rest])=>
    [s,x,z,yaw,pitch,pace,holding,torch,offer,...rest]));
  const label=hand==='left'?'Left':'Right';
  // Check the full recorded wording (including the cart name).
  for(const action of ['pick up','throw']){
    const exact=label+' grip: '+action+' spray bottles (Cleaning cart)';
    assert(all.some(r=>r[9]===exact),exact);
  }
  const prompt=s=>all.find(r=>r[0]===s)[9];
  eq(prompt(3334),label+' grip: throw spray bottles (Cleaning cart)');
  if(game&&key!=='hold')eq(prompt(3352),label+' grip: pick up spray bottles (Cleaning cart)');
  eq(a.grabs,[3334]);eq(touch.length,4);
  const thrown=a.beats.flatMap(b=>b.told.filter(t=>t.what==='N12').map(t=>[b.step,t.type]));
  const sounds=a.beats.flatMap(b=>b.sounds.filter(t=>t.thing==='N12').map(t=>[b.step,t.what,t.kind]));
  const events=a.beats.flatMap(b=>b.told.map(t=>[b.step,t.type]));
  const beat=s=>a.beats.find(b=>b.step===s);
  const patrol=beat(active);
  eq([patrol.awake,patrol.mode,patrol.player],[true,'patrol',null]);
  const last=a.beats.at(-1);
  if(key==='hold'){
    eq(offered,[]);
    eq([a.throws,a.landings,thrown,sounds,a.result],[[],[],[],[],null]);
    assert(a.beats.filter(b=>b.step>=active).every(b=>b.mode==='patrol'));
  }else{
    const start=game?3352:3373,stop=key==='still'?3400:game?3371:3380;
    eq(offered,Array.from({length:stop-start+1},(_,j)=>start+j));
    const alert=game?3360:3375,search=alert+135,hunt=beat(alert);
    eq(a.throws.map(t=>[t.step,t.speed]),[[3352,0]]);
    eq([a.landings.length,a.landings[0][0],a.landings[0][2]],[1,game?3352:3373,game?1:0]);
    eq(sounds,[[alert,'landed','clatter']]);eq(thrown,[[alert,'thrown']]);
    eq([hunt.mode,hunt.player,hunt.last,sim.nodeAt(a.landings[0][1],a.landings[0][3])],['hunt',false,2088,2088]);
    const end=key==='late'?3510:search+600;
    for(let s=alert;s<end;s+=per){
      const b=beat(s);
      eq([b.mode,b.player,b.last],[s<search?'hunt':'search',false,2088]);
    }
    if(key==='late'){
      const heard=beat(3510);
      eq([heard.mode,heard.player,heard.pace],['hunt',true,'sneak']);
      eq([a.result.caughtBy,a.result.endT,last.step],['listener',game?58.75:58.5,game?3525:3510]);
      eq(events.filter(x=>x[1]==='caught'),[[last.step,'caught']]);
    }else{
      eq([a.result,last.step,beat(end).mode,beat(end).player],[null,4125,'patrol',null]);
      eq(events.filter(x=>x[1]==='giveup'),[[end,'giveup']]);
    }
  }
  let prev=null;
  const notes=[];
  for(const b of a.beats.filter(b=>b.step>=active)){
    const state=[b.mode,b.player,b.pace].join();
    if(state!==prev||b.told.length||b.step===3480||b===a.beats.at(-1))
      notes.push([b.step,b.t,b.mode,b.player,b.pace,b.last,b.guard.map(x=>+x.toFixed(6)),b.told.map(t=>t.type)]);
    prev=state;
  }
  return {notes,run:summary(a),touch,track,motion};
}
export async function compare(pool,g){
  differingStep();
  const readings={},hands=['left','right'];
  for(const hand of hands){
    const runs=readings[hand]={};
    for(const key of choices){
      const original=await visit(pool,null,key,hand),trial=await visit(pool,g,key,hand);
      const pair=runs[key]={original,trial};
      eq(original.run.inputs,trial.run.inputs);
      eq(original.track,trial.track.slice(0,original.track.length));
      if(key==='hold')eq(original,trial);
      console.log('After',hand,key,hash(pair),JSON.stringify(trial.notes));
    }
    for(const v of ['original','trial']){
      const ok=runs.slip[v].track,late=runs.late[v].track;
      const point=ok.findIndex(([s])=>s===3496);assert(point>0);
      eq(ok.slice(0,point),late.slice(0,point));
      const x=ok[point][1],z=ok[point][2];
      assert(Math.abs(x-14-1/hz)<1e-6&&Math.abs(late[point][1]-14)<1e-6);
      eq(late[point][2],z);
      for(const path of [ok,late])assert(path.slice(point).every(r=>r[1]===path[point][1]&&r[2]===z));
    }
  }
  for(const k of choices)for(const v of ['original','trial']){
    const a=readings.left[k][v],b=readings.right[k][v];
    for(const field of ['notes','track','touch','motion'])eq(a[field],b[field]);
    for(const field of ['rules','grabs','throws','landings','result','final'])eq(a.run[field],b.run[field]);
    for(const field of ['body','inputs'])assert.notEqual(a.run[field],b.run[field]);
  }
  console.log('Listener',hash(readings));
  return readings;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const pool=await prepare(),g=await copy();
  await compare(pool,g);
}
