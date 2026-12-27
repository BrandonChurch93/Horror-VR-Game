// R749. Put the second release on the last rule boundary of the
// Listener's grace period. At each pace change one grip sample, not
// the wake time, retreat, gaze, throw strength or any creature state.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {trial} from './regrip-input.mjs';
import {active,hz,per,hash,sim} from './listener-walk.mjs';
import {copy as prior} from './setdown-copy.mjs';
import {copy} from './regrip-copy.mjs';
import {prepare} from './caddy-route.mjs';
import {summary} from './caddy-check.mjs';

const eq=assert.deepStrictEqual,choices=['stop','step','run'];
export function wake(late=false,key='stop'){
  assert(choices.includes(key));
  eq(typeof late,'boolean');eq([active,hz,per],[3300,60,15]);
  const {rows,marks}=trial('brief'),open=active-per;
  const wait=open-marks.second.step,first=marks.second.row;
  eq([wait,first,rows[first].n,rows[first].left.buttons[1]],[2184,246,1,0]);
  // Hold still at the same clear spot used in the earlier cart test.
  const idle=[];
  for(let n=wait;n>0;n-=30){
    const row=structuredClone(rows[86]);
    row.n=Math.min(n,30);
    eq([row.left.axes.slice(-2),row.left.buttons.some(Boolean)],[[0,0],false]);
    idle.push(row);
  }
  const rest=rows[first];
  rows.length=first;
  rows.splice(87,0,...idle);
  const sum=()=>rows.slice(2).reduce((s,r)=>s+r.n,0);
  eq(sum(),open-1);
  const ease=(s,start,end)=>{const t=Math.min(1,Math.max(0,(s-start)/(end-start)));return t*t*(3-2*t);};
  for(let s=open;s<=active+14*hz;s++){
    const r=structuredClone(rest);
    if(s===open&&late)r.left.buttons[1]=1;
    // Withdraw the hand, turn to face east and back up along the
    // corridor. Both tapes turn and move on precisely the same steps.
    const t=ease(s,open+12,open+60);
    r.left.pos=r.left.pos.map((x,j)=>x+[-.18,-.33,.52][j]*t);
    const yaw=-Math.PI/2*t;
    const pitch=-.23*t-.46*ease(s,open+105,open+195);
    r.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(pitch,yaw,0,'YXZ')).toArray());
    if(s>open+60&&s<=open+156)r.left.axes[3]=.42;
    if(key==='step'&&s===3451)r.left.axes[3]=.42;
    if(key==='run'&&s>=3451&&s<=3510){
      r.left.axes[3]=.9;
      if(s===3451)r.left.buttons[3]=1;
    }
    rows.push(r);
  }
  eq(sum(),4140);
  return rows;
}

function difference(){
  const at=(a,s)=>a.at(-1-4140+s);
  for(const key of choices){
    const a=wake(false,key),b=wake(true,key);
    eq([at(a,3285).left.buttons[1],at(b,3285).left.buttons[1]],[0,1]);
    at(b,3285).left.buttons[1]=0;eq(a,b);
  }
  for(const late of [false,true]){
    const a=wake(late),b=wake(late,'step'),c=wake(late,'run');
    eq([at(a,3451).left.axes[3],at(b,3451).left.axes[3]],[0,.42]);
    at(b,3451).left.axes[3]=0;eq(a,b);
    for(let s=3451;s<=3510;s++){
      const pad=at(c,s).left;
      eq([pad.buttons[3],pad.axes[3]],[Number(s===3451),.9]);
      pad.buttons[3]=pad.axes[3]=0;
    }
    eq(a,c);
  }
}

export async function visit(pool,g,hand,late,key,observe){
  const rows=wake(late,key),tape=hash(rows),path=[],grace=[];
  const revised=!!g.identity.joint,release=3285+Number(late);
  const second=revised?release:release+11,heard=second>3285;
  const r=await g.run(pool,rows,{hand,mount:g.mount,observe,each:({b,i,o,session})=>{
    const s=b.steps,c=session.night.C[2];
    path.push([s,b.x,b.z,b.yaw,b.pitch,b.pace]);
    if(s>=3256&&s<=3301){
      eq([c.id,c.awake,c.graceUntil],['listener',true,55]);
      if(s===3256||s===3286||s===3301)grace.push([s,session.night.t,c.graceUntil,c.mode]);
      if(s===3267||s===second)eq([b.holding,b.offer,o.air,o.y],[-1,i,false,1]);
      if(s>=3267&&s<3284)eq([b.holding,b.offer],[-1,i]);
      if(s>=3284&&s<release)eq([b.holding,b.offer],[i,-1]);
      if(s>=release&&s<second)eq([o.air,b.offer],[true,-1]);
    }
  }});
  eq(hash(rows),tape);
  eq(grace,[[3256,54.25,55,'patrol'],[3286,54.75,55,'patrol'],[3301,55,55,heard?'hunt':'patrol']]);
  eq(r.grabs,[3178,3284]);
  eq(r.throws.map(t=>[t.step,t.speed]),[[3256,0],[release,0]]);
  eq(r.landings.map(([s,x,y,z])=>[s,y,sim.nodeAt(x,z)]),[[3267,1,2088],[second,1,2088]]);
  eq(r.landings[0].slice(1),r.landings[1].slice(1));
  const cues=r.beats.flatMap(b=>b.sounds.filter(x=>x.thing==='N12').map(x=>[b.step,x.what,x.kind]));
  const told=r.beats.flatMap(b=>b.told.filter(t=>t.what==='N12').map(t=>[b.step,t.type]));
  const times=[3270,heard?3300:3285];
  eq(cues,times.map(s=>[s,'landed','clatter']));eq(told,times.map(s=>[s,'thrown']));
  const beat=s=>{const b=r.beats[s/per];eq([b.step,b.t],[s,s/hz]);return b;};
  const match=(s,k,p,id)=>{
    const b=beat(s);eq([b.mode,b.player,b.last],[k,p,id]);
  };
  for(let s=3270;s<=3450;s+=per){
    if(!heard||s<active)match(s,'patrol',null,403);
    else match(s,s<3450?'hunt':'search',false,2088);
  }
  const events=r.beats.flatMap(b=>b.told.filter(t=>b.step>3450).map(t=>[b.step,t.type]));
  const caught=key==='run'||key==='step'&&heard;
  const foot=beat(3465);
  eq(foot.pace,key==='stop'?'still':key==='step'?'sneak':'run');
  const legs=foot.sounds.filter(s=>s.what==='steps');
  eq(legs.map(s=>s.pace),key==='stop'?[]:[foot.pace]);
  if(caught){
    const end=key==='step'?3480:heard?3510:3615;
    eq([foot.mode,foot.player],['hunt',true]);
    eq([r.result.caughtBy,r.result.endT,r.steps],['listener',end/hz,end+1]);
    eq(events,[[3465,'hunt'],...(heard?[[3465,'sting']]:[]),[end,'caught']]);
    assert(beat(end).sounds.some(e=>e.what==='scream'&&e.who==='listener'));
  }else{
    eq([r.result,r.steps,r.beats.at(-1).step],[null,4140,4125]);
    eq(events,heard?[[4050,'giveup']]:[]);
    for(let s=3465;s<=4125;s+=per){
      if(heard&&s<4050)match(s,'search',false,2088);
      else match(s,'patrol',null,heard?2088:403);
    }
  }
  const point=s=>path[s-1];
  assert(Math.abs(point(3450)[1]-14)<1e-6);
  const back=point(3450)[1]-point(3451)[1];
  if(key!=='run')assert(Math.abs(back-Number(key==='step')/hz)<1e-6);
  const marks=r.beats.filter(b=>times.includes(b.step)||[3300,3450,3465,3480].includes(b.step)||
    b.step>3480&&b.told.length||b===r.beats.at(-1))
    .map(b=>[b.step,b.t,b.mode,b.player,b.pace,b.last,b.guard.map(x=>+x.toFixed(6)),b.told.map(t=>t.type)]);
  const record={tape,grace,cues,events,marks,back,route:hash(path),run:summary(r)};
  return {path,record};
}

export async function compare(pool,old,g){
  difference();
  const checks={};
  for(const hand of ['left','right']){
    const records=checks[hand]={};
    for(const key of choices){
      const samples=[],batch=records[key]={};
      for(const late of [false,true])for(const version of ['old','trial']){
        const {path,record}=await visit(pool,version==='old'?old:g,hand,late,key);
        const id=version+(late?'Late':'Early');
        batch[id]=record;
        for(const other of samples){
          // All common steps must agree, even for a path cut short by
          // a catch. Compare the sticks before comparing trajectories.
          const n=Math.min(path.length,other.length);
          eq(hash(path.slice(0,n)),hash(other.slice(0,n)),hand+' '+key+' '+id);
        }
        samples.push(path);
        if(hand==='right'){
          const a=checks.left[key][id];
          eq(record.route,a.route);
          for(const k of ['rules','final','grabs','throws','landings','result','frames','steps'])
            eq(record.run[k],a.run[k],key+' '+id+' '+k);
        }
      }
      for(const k of ['Early','Late']){
        const a=batch['old'+k].run,b=batch['trial'+k].run;
        eq(a.inputs,b.inputs);
        eq(a.throws.map(({first,...r})=>r),b.throws.map(({first,...r})=>r));
      }
      // The old floating release takes longer, but both old samples
      // and the new late sample still reach exactly the same rule.
      eq(batch.oldEarly.run.rules,batch.oldLate.run.rules);
      eq(batch.oldLate.run.rules,batch.trialLate.run.rules);
      assert.notEqual(batch.trialEarly.run.rules,batch.trialLate.run.rules);
      console.log('Pace',hand,key,hash(batch),JSON.stringify(batch));
    }
  }
  console.log('Grace',hash(checks));
  return checks;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  await compare(await prepare(),await prior(),await copy());
}
