// R477. Walk the short clear section of floor from the actual map, with
// the actual speeds, starting at the office. Only purposeful clicks are
// counted. A known bad response is an opt-in witness, never a pass.
import assert from 'node:assert/strict';
import {near,samples} from './stick-read.mjs';
import {cases} from './stick-route.mjs';
import {changes} from './held-read.mjs';
const eq=assert.deepEqual;
export const wanted={stand:false,sprint:false,active:false,lateRight:false,lateLeft:false};
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const round=x=>+x.toFixed(6);

// Independent of action names, movement and game decisions. Only a live
// up followed by a down on the same physical controller is a new click.
// These are facts about the observations, including the first sample
// after missing data. A missing sample tells us neither up nor down.
export function clicks(frames){
  const track={};
  for(const hand of ['left','right']){
    const fresh=[],unseen=[],released=[];
    let level=null;
    for(const f of frames){
      const pad=f.pads[hand];
      if(pad===null){level=null;continue;}
      const down=pad[2];
      eq([typeof down,pad[1]],['boolean',+down],f.tag+' button level');
      if(down&&level===false)fresh.push(f.tag);
      if(down&&level===null)unseen.push(f.tag);
      if(!down&&level!==false)released.push(f.tag);
      level=down;
    }
    track[hand]={fresh,unseen,released};
  }
  return track;
}

// The rules tick before the next block of 15 steps. Their pace is the
// fastest since the last tick, not necessarily the last frame's speed.
// A cue here means requested, never a claim about sound or audibility.
function callback(rule,state,cfg){
  const {x,z,tick,steps,pace,fast,low,wasLow,eye}=state;
  const name='rules '+tick;
  eq([rule.step,rule.t,rule.pace,rule.crouch],[steps,tick/cfg.rulesHz,pace,low],name);
  near(rule.x,x,name+' x');near(rule.z,z,name+' z');
  const p=rule.player;
  eq([p.pace,p.crouch,p.flashlight,p.hidden,p.tablet,p.holding,p.fixing],
    [fast,low,true,null,false,null,null],name+' player');
  for(const [val,k] of [[x,'x'],[z,'z'],[eye,'eye']])near(p[k],val,name+' player '+k,.000501);
  const cues=[];
  if(low!==wasLow)cues.push({what:'cloth',why:low?'crouch':'stand'});
  if(fast!=='still')cues.push({what:'steps',pace:fast,x:+rule.x.toFixed(2),z:+rule.z.toFixed(2),wet:false});
  eq(rule.cues,cues,name+' cues');
}

export function walk(a,light,cfg,old=wanted){
  const lost=samples(a,light,cfg);
  const presses=clicks(a.frames);
  const {hz,per,eye,crouch,time,share,speeds,yaw}=cfg;
  const stepDown=(eye-crouch)/(time*hz),sn=Math.sin(yaw),cs=Math.cos(yaw);
  const state={x:cfg.x,z:cfg.z,steps:0,tick:0,pace:'still',fast:'still',low:false,wasLow:false,eye};
  let sx=cfg.x,sz=cfg.z,level=eye,shown=eye,run=false,low=false,length=0;
  const toggles=[],starts=[],visits=[],rules=a.history.rules;
  for(const [i,f] of a.frames.entries()){
    const {tag,n,tilt,side,gap}=a.actions[i],night=i>=2;
    const v=gap==='gone'&&side==='left'?0:tilt;
    const change=/^(kneel|walk)-\w+-(first|fresh)$/.test(tag)||tag==='late-fresh';
    const extra=old.stand&&/^(kneel|walk)-gone-(back|restored)$/.test(tag)||old.lateRight&&tag==='late-held';
    eq(presses.right.fresh.includes(tag),change,tag+' right click');
    if(extra)assert(presses.right.unseen.includes(tag),tag+' right return');
    if(change||extra){low=!low;toggles.push(tag);}
    const begin=/^run-\w+-(first|fresh)$/.test(tag)||tag==='active-first';
    const again=old.sprint&&tag==='run-gone-back'||old.active&&tag==='active-held'||old.lateLeft&&tag==='run-late-back';
    eq(presses.left.fresh.includes(tag),begin,tag+' left click');
    if(again)assert(presses.left.unseen.includes(tag),tag+' left return');
    if(!v)run=false;
    // A real click during an existing sprint is recorded by clicks(),
    // not counted twice as a start. The latch only ends on centring
    // or losing the movement controller on this route.
    if(again)assert(!run,tag+' began twice');
    if(!run&&(begin||again)){run=true;starts.push(tag);}
    const asked=!v?'still':run?'run':Math.abs(v)===1?'walk':'sneak';
    eq([f.wish.crouch,f.wish.pace],[low,asked],tag+' command in game');
    const pace=v&&low?'sneak':asked;
    near(f.game.yaw,yaw*180/Math.PI,tag+' direction');
    for(let m=0;night&&m<n;m++){
      if(state.steps%per===0){
        callback(rules[state.tick],state,cfg);
        state.tick++;state.fast='still';state.wasLow=state.low;
      }
      sx=state.x;sz=state.z;shown=level;
      const d=Math.sign(v)*speeds[pace]/hz;
      state.x-=sn*d;state.z-=cs*d;length+=Math.abs(d);
      state.low=low;state.pace=pace;state.steps++;
      if(speeds[pace]>speeds[state.fast])state.fast=pace;
      const target=low?crouch:eye;
      level+=Math.max(-stepDown,Math.min(stepDown,target-level));
      state.eye+=(target-state.eye)*.25;
    }
    const {game:g,body:b,head:h}=f;
    eq([g.steps,f.ruleCount,g.pace,g.crouch],[state.steps,state.tick,state.pace,state.low],tag+' body');
    near(g.speed,speeds[state.pace],tag+' speed');near(g.eye,state.eye,tag+' game eye');
    near(g.x,state.x,tag+' feet x');near(g.z,state.z,tag+' feet z');
    near(h.x,sx,tag+' drawn x');near(h.z,sz,tag+' drawn z');near(h.y,shown,tag+' drawn eye');
    if(night){
      near(b.hx,state.x,tag+' headset x');near(b.hz,state.z,tag+' headset z');
      near(b.standing,eye,tag+' floor reference');near(b.eye,level,tag+' headset eye');
      near(b.lean,0,tag+' room-scale lean');
      eq([b.low,b.crouched,b.pace,b.following,b.followed,b.hideEye],
        [state.low,level<share*eye,state.pace,false,{sneak:0,walk:0,run:0},null],tag+' tracked body');
      const p=f.player;
      // At the zero-step start the rules have not yet read the torch.
      eq([p.crouch,p.hidden,p.fixing,p.tablet,p.flashlight,p.holding],[state.low,null,null,false,state.tick>0,null],tag+' night player');
      near(p.x,state.x,tag+' player x',.000501);near(p.z,state.z,tag+' player z',.000501);
      near(p.eye,state.eye,tag+' player eye',.000501);
      if(state.tick)eq(p.pace,rules[state.tick-1].player.pace,tag+' rules pace');
      eq(p.room,i<5?'office':'sculpture',tag+' room');
    }
    if(/-home$/.test(tag)||tag==='planted'){
      near(distance(g,cfg),4,tag+' same start');assert(!state.low,tag+' did not stand back up');
      visits.push(tag);
    }
  }
  eq([state.steps,state.tick,rules.length,visits.length],[1659,111,111,18]);
  const cues=rules.flatMap(r=>r.cues),counts={};
  for(const c of cues){const k=c.what==='cloth'?c.why:c.pace;counts[k]=(counts[k]??0)+1;}
  return {steps:state.steps,ticks:state.tick,metres:round(length),lost,presses,toggles,starts,visits,cues:counts};
}

// Measure from the matched pre-interruption step, then from the release
// position. The return is 1+14 steps. Do not mistake the idle release
// display for another step of walking or another spontaneous input.
export function observations(f,cfg){
  const report={};
  for(const action of ['kneel','walk','run']){
    const run=action==='run';
    const item=report[action]={};
    for(const kind of run?[...cases,'late']:cases){
      const key=action+'-'+kind+'-',at=s=>f[key+s];
      const a=at(run?'walk':'first'),b=at('back'),c=at('held'),d=at('release'),e=at('fresh');
      eq([b.game.steps-a.game.steps,c.game.steps-b.game.steps,e.game.steps-d.game.steps],[1,14,15]);
      near(distance(a.game,at('gap').game),0,key+' gap');
      if(action!=='kneel')near(distance(a.game,d.game),0,key+' repeated departure');
      eq(d.pads[run?'left':'right'][1],0);eq(e.pads[run?'left':'right'][1],1);
      if(kind!=='plain'){
        const q=action+'-plain-'+(run?'walk':'first');
        for(const field of ['x','y','z','yaw'])near(a.head[field],f[q].head[field],key+' start '+field);
        near(distance(a.game,f[q].game),0,key+' start');
        eq([a.game.pace,a.game.crouch],[f[q].game.pace,f[q].game.crouch]);
      }
      item[kind]={steps:[a,b,c,d,e].map(q=>q.game.steps),
        button:[a,at('gap'),b,c,d,e].map(v=>v.pads[run?'left':'right']?.[1]??null),
        low:[a,b,c,d,e].map(q=>+q.game.crouch),eyes:[a,b,c,d,e].map(q=>round(q.head.y)),
        pace:[a,b,c,d,e].map(q=>q.game.pace),speed:[a,b,c,d,e].map(q=>round(q.game.speed)),
        actual:[round(distance(c.game,a.game)),round(distance(e.game,d.game))],
        drawn:[round(distance(c.head,a.head)),round(distance(e.head,d.head))]};
    }
    for(const k of ['pose','menu','up']){
      const pose=item[k];
      for(const field of ['eyes','pace','speed','actual','drawn','low'])eq(pose[field],item.plain[field],action+' '+k+' '+field);
    }
  }
  const first=f['active-first'],gap=f['active-gap'],back=f['active-held'];
  eq(gap.game.steps-first.game.steps,3);eq(back.game.steps-gap.game.steps,cfg.hz/4);
  near(distance(first.game,gap.game),0,'no motion without a source');
  report.active={speed:[first,gap,back].map(q=>round(q.game.speed)),metres:round(distance(gap.game,back.game))};
  report.late=['wait','held','fresh'].map(tag=>round(f['late-'+tag].head.y));
  return report;
}

export function imagePairs(v){
  const {meta:{light},frames:f,rgb}=v;
  const sets=light==='right'?[['kneel-gone-first','kneel-gone-held','kneel-gone-fresh'],
    ['run-gone-walk','run-gone-held','run-gone-fresh'],['late-wait','late-held','late-fresh']]:
    [['walk-gone-first','walk-gone-held','walk-gone-fresh'],['run-plain-held','run-gone-held','run-late-held'],
      ['active-first','active-gap','active-held']];
  return sets.map(tags=>({
    frames:tags.map(t=>({tag:t,frame:f[t].frame,step:f[t].game.steps,raw:f[t].raw})),
    differences:tags.slice(1).map((t,i)=>changes(rgb(tags[i]),rgb(t)).map(e=>e.pixels))
  }));
}
