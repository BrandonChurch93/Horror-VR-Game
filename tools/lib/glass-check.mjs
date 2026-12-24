// R660. The new build may change how the existing tablet is drawn in
// H4. It is not permitted to change a controller reading, a sight line
// in the simulation, a clock, a shutter exposure or a single rule tick.
import assert from 'node:assert/strict';
import {base,pairs,uncut} from './glass-live.mjs';
import {game} from './glass-id.mjs';
import {game as stock} from './shroud-id.mjs';
import {order} from './relay-office-live.mjs';
import {replay as office,callbacks,poses,pairs as controls} from './relay-office-check.mjs';
import {observe} from './valve-glance-check.mjs';
import {shutter} from './relay-shutter.mjs';
import {play} from './relay-replay.mjs';
import {earlier} from './valve-glance-live.mjs';
import {hash} from './listener-walk.mjs';
import {plane} from './tablet-motion-pixels.mjs';
const eq=assert.deepStrictEqual;
const at=(v,k)=>v.log.find(q=>q.game.steps===k);
const inSheets=r=>r.game.phase==='hidden'&&r.game.hidden===3;
const normal=[0,1,1,2,1].map(x=>[1000+x,false,1]);
const overlay=normal.map(([z])=>[997+(z-999)/4,true,0]);
// Independent continuous input replay, before inserting the samples of
// the moving Statue. These are state histories, not image references.
const histories={
  short:['d5c12cc84c66727f9349c595a4e804545313ddb525cecaa968d2fadcefff9d5e',
    'a34febe951c543702343ff36d53aa17089f600e13003dc0e36052e4a8d7307a5'],
  locker:['ce774c3b933c1f1ac827acf306c4d6161ac26a4ab7a9db6a5215082f187c484f',
    'cffed0939c6b91c3e6a7aed696c52fab5f38c26b61e416ca88138f9b08f63756']
};
function stack(v){
  const changed=[];
  for(const s of v.shots){
    const d=s.draw,r=v.log[s.index],k=s.step;
    const over=inSheets(r)&&d.drawn&&v.summary.game===game;
    eq(d.stack,over?overlay:normal,v.mode+' layers '+k);
    if(over)changed.push(k);
    if(!inSheets(r)||!d.drawn)continue;
    eq([r.hide.on,r.hide.i,r.edge.code,r.edge.mode,r.prompt,r.outage,r.veil.dark],
       [true,3,'H4','out','Left grip on the edge: get out',true,0]);
    eq([d.strip,d.tiles.length,d.card],
       [['2:28 AM    Camera 1 of 9: Lobby','Broken: Cameras (Security office)'],9,
        ['No picture.','The camera server is down.']]);
    for(const e of [0,1]){
      const calls=d.calls.filter(([,i])=>i===e).map(([name])=>name);
      // In the original build the last two lowering samples are so low
      // that the renderer drops the entire strip. Verify the projection
      // and exact remaining calls instead of counting an unseen layer.
      if(v.summary.game===stock&&v.mode==='motion'&&[17834,17837].includes(k)){
        assert(plane(d.eyes[e],d.faces.strip,v.eye).box[1]>=v.eye);
        eq(calls,['slab','tiles','card','board']);
        continue;
      }
      eq(calls[0],'slab');
      eq(calls.slice(1,3).sort(),['strip','tiles']);
      eq(calls.slice(3),['card','board']);
    }
  }
  return changed;
}
function continuation(v,p,ref){
  const m=v.mode,win=m==='locker',last=v.log.at(-1),s=ref.summary;
  eq([ref.publicResult,s.t,s.steps,ref.frames.length],[last.result,last.t,last.game.steps,p.rows.length-2]);
  if(m==='motion'){
    eq([s.steps,s.t,last.game.phase,last.game.tablet],[17882,298,'hidden',false]);
    for(const q of v.shots){
      const k=q.step;
      eq([q.draw.drawn,v.log[q.index].game.tablet],[k>=17761&&k<=17837,k>=17761&&k<=17821]);
    }
  }else{
    eq(hash(p.rows.slice(0,721)),uncut);
    eq([s.body,s.rules],histories[m],m+' movement and rules');
    const events=ref.events.filter(q=>q.step>21722&&q.type!=='aware');
    eq(events.map(x=>[x.step,x.type,x.hide??x.who??x.job]),win?
      [[22365,'hide','H22'],[30600,'wake','lamp'],[31020,'break','J7']]:
      [[26550,'hunt','statue'],[26655,'caught','statue']]);
    if(win)eq(events[0].forced,false);
    for(const k of [22242,22266,22278,22279,22281,22282]){
      const r=at(v,k);
      eq([r.edge.code,r.edge.mode,r.edge.held,r.pulses,r.game.phase],
         ['H22','in',k!==22282,win&&k>=22279?5:4,'free'],m+' pull '+k);
    }
    eq([last.game.phase,last.phase,last.t,last.result?.caughtBy??null],win?
      ['hidden','night',538,null]:['free','caught',444.25,'statue']);
    if(win){
      eq([at(v,22291).game.phase,at(v,22411).game.phase,at(v,26835).actors[0].mode],
         ['entering','hidden','patrol']);
      for(const k of [32161,32221]){
        const r=at(v,k);
        eq([r.hide.i,r.game.phase,r.tabletWords.lines[1],r.alerts[2].fixedAt],
           [21,'hidden','Broken: Open case (Antiquities)',-1]);
      }
    }else{
      eq(v.interruption.step,26656);eq(v.log.at(-1).caught.black,p.ages.at(-1)===85);
    }
  }
  return {path:s.body,rules:s.rules,endAt:s.t};
}
export async function replay(v,p,e,expected){
  const mode=base(p.mode),q={...p,mode},a={...v,mode};
  eq([v.mode,v.summary.game,expected.game],[p.mode,expected.game,p.mode===mode?game:stock]);
  const layers=p.glass?stack(a):[];
  if(order.includes(mode))return {...await office(a,q,e,expected),layers};
  const stats=observe(a,q,expected),ref=await play(e.api,q);
  return {...stats,layers,callbacks:v.beats.length,...callbacks(a,ref),...poses(a,ref),
    ...continuation(a,q,ref),shutter:shutter(a,v.mode==='oldMotion')};
}
const state=r=>[r.controls,r.t,r.game,r.intent,r.player,r.actors,r.alerts,r.edge,r.inner,r.hide,
  r.veil,r.pulses,r.rig,r.raw,r.head,r.grasp,r.wheel,r.recorder,r.signal,r.tabletWords,r.prompt,r.nightClock];
export function comparisons(visits){
  const out={checks:controls(visits),pairs:[]};
  for(const m of pairs){
    const a=visits[earlier(m)],b=visits[m],different=[],same=[];
    eq([a.summary.game,b.summary.game],[stock,game]);
    eq(a.beats,b.beats);eq(a.cameras,b.cameras);eq(a.final,b.final);
    eq(a.log.length,b.log.length);
    for(const [i,r] of b.log.entries())eq(state(a.log[i]),state(r),m+' packet '+i);
    eq(a.shots.length,b.shots.length);
    for(const [i,s] of b.shots.entries()){
      const first=a.shots[i],k=s.step;
      eq([first.index,first.step,first.draw.eyes],[s.index,k,s.draw.eyes]);
      const frames=q=>Object.fromEntries(q.frames.map(f=>[f.mode,f.rgb]));
      const old=frames(first),now=frames(s);
      if(!inSheets(b.log[s.index])||!s.draw.drawn){
        eq(old,now,m+' outside H4 '+k);same.push(k);
      }else{
        eq(old.noTablet,now.noTablet);eq(old.clear,now.clear);eq(old.emptyHandle,now.emptyHandle);
        assert.notEqual(old.live,now.live,m+' unchanged tablet '+k);different.push(k);
      }
    }
    eq(different,m==='restart'?[17761,17821]:b.shots.map(s=>s.step).filter(k=>k>=17761&&k<=17837));
    out.pairs.push({m,packets:b.log.length,steps:b.log.at(-1).game.steps,same,different,
      gameplay:hash(b.log.map(state)),rules:hash(b.beats),feeds:hash(b.cameras)});
  }
  const {short,locker,restart,motion}=visits;
  for(const a of [short,locker]){
    eq(a.beats.slice(0,restart.beats.length),restart.beats);
    eq(a.log.slice(0,721).map(state),restart.log.map(state));
  }
  eq(motion.beats,restart.beats.slice(0,motion.beats.length));
  const common=at(short,22279).i;
  eq(common,at(locker,22279).i);
  eq(short.log.slice(0,common).map(state),locker.log.slice(0,common).map(state));
  for(const s of short.shots.filter(s=>s.step<22279)){
    const other=locker.shots.find(t=>t.step===s.step);
    eq(s.frames.map(f=>f.rgb),other.frames.map(f=>f.rgb));
  }
  out.common=common;
  return out;
}
