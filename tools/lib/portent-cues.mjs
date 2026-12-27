// R776. A cue request is not a claim about what a person hears.
// Count the named warning, voice and heartbeat requests made by the
// game's cue table. No audio context, synthesis, recording or mixing.
import assert from 'node:assert/strict';
import {hash,hz,per,rules,dt} from './listener-walk.mjs';
import {N} from '../../src/audio/numbers.js';
import {PLAY} from '../../src/audio/table.js';
import {cue,leave} from './portent-input.mjs';
const eq=assert.deepStrictEqual,repair=35025,beat=leave-leave%per;
const round=x=>+x.toFixed(6);
const calls=new Set(['music','heartbeat','sting','hunt starts','scream','catch hit']);
export function warnings(beats){
  const timeline=[],spans=[],hearts=[],fast=[],steps=[],aware=[],cuts=[],chase=[],events=[];
  const group='creature listener';
  const c={mem:{creature:{}},rules,dt,e:{
    group(name,bus,pos,t){eq([name,bus,t],[group,'creatures',c.when]);c.place=pos;return name;},
    groupOf:name=>c.place&&name===group?name:null,
    loop(name,id,q){
      if(!id.startsWith('music.listener.'))return;
      eq([q.bus,q.when,q.attack,q.release],['music',c.when,N.music.attack,N.music.release]);
      timeline.push([c.k,id,round(q.level)]);
    },
    shot(id,q){
      const delay=round(q.when-c.when);
      assert(delay>=0);
      if(id==='heart.beat')hearts.push([c.k,delay]);
      if(id==='creature.listener.hunt')eq(q.to,group);
      if(id.startsWith('creature.listener.')&&q.to)assert(c.place&&q.to===group);
      timeline.push([c.k,id,delay,q.to??q.bus??null]);
    },
    end(time,span){cuts.push([c.k,time,span]);},
    setBus(bus,gain){eq(gain,0);assert(['music','effects'].includes(bus));}
  }};
  let active=false;
  for(const [i,row] of beats.entries()){
    const [k,t,,,,,cast,,told,sounds]=row;
    eq([k,t],[i*per,i*dt]);
    Object.assign(c,{n:i+1,k,when:t,nearest:null,playing:{},place:null});
    const actor=sounds.find(s=>s.what==='creature'&&s.who==='listener');
    if(actor)PLAY.creature(c,actor);
    for(const s of sounds)if(calls.has(s.what)&&(!s.who||s.who==='listener'))PLAY[s.what](c,s);
    if(k<repair)continue;
    const music=sounds.find(s=>s.what==='music').near,ear=music.find(s=>s.who==='listener');
    const heart=sounds.find(s=>s.what==='heartbeat'),breath=sounds.find(s=>s.what==='breath');
    if(!!ear!==active){
      if(ear)spans.push([k,null,ear.far,ear.within]);else spans.at(-1)[1]=k;
      active=!!ear;
    }
    if(ear){
      eq([ear.far,ear.within],[+cast[2][4].toFixed(2),rules.music]);
      assert(heart);
    }
    if(heart?.hunted)chase.push(k);
    if(breath?.how==='fast')fast.push(k);
    for(const e of told)if(e.who==='listener'){
      if(e.type==='aware')aware.push(k);
      else events.push([k,e.type]);
    }
    for(const q of sounds)if(q.what==='steps'&&k>=cue)steps.push([k,q.pace,!!q.wet]);
  }
  const inRange=(k,lo,hi)=>k>=lo&&k<hi;
  const final=timeline.filter(([k])=>inRange(k,cue,beat+per));
  const attacks=spans.slice(0,3).map(([k])=>{
    const music=timeline.filter(([step,id])=>step===k&&id.startsWith('music.listener.'));
    const heart=hearts.find(([step])=>step>=k);
    eq([music.length,heart],[3,[k,0]]);
    const levels=music.map(a=>a[2]);
    assert(levels[0]>=N.music.floor);eq(levels.slice(1),[0,0]);
    return [k,levels[0]];
  });
  eq(spans.slice(0,2),[[36045,37005,15.56,16],[38625,39480,15.82,16]]);
  eq([spans[2][0],...spans[2].slice(2)],[cue,15.62,16]);
  assert(spans[2][1]===null||spans[2][1]>beat);
  eq([N.music.floor,N.music.attack,N.listener.clicks.patrol,N.listener.clicks.hunt],[.4,.4,5,12]);
  const f=id=>timeline.filter(([k,name])=>k>=repair&&name===id);
  const hunt=f('creature.listener.hunt'),sting=f('sting.listener'),scream=f('creature.listener.scream'),hit=f('catch.hit');
  const moment=beat+per,post=steps.find(([k])=>k===moment);
  assert(post&&!post[2]);
  if(chase.length){
    eq([chase[0],fast[0],hunt,sting],[moment,moment,[[moment,'creature.listener.hunt',0,group]],[[moment,'sting.listener',0,'music']]]);
    eq([scream.length,hit.length,cuts.length],[1,1,1]);
    eq([scream[0][0],hit[0][0],cuts[0][0]],[beats.at(-1)[0],beats.at(-1)[0],beats.at(-1)[0]]);
  }else eq([fast,hunt,sting,scream,hit,cuts],[[],[],[],[],[],[]]);
  const ambient=['click','claw'].map(type=>{
    const a=timeline.filter(([k,name])=>k>=repair&&name.startsWith('creature.listener.'+type+'.'));
    const earlier=a.filter(([k])=>k<spans[0][0]);
    return [type,earlier.length,earlier[0]?.slice(0,3)??null,final.filter(q=>a.includes(q)).length];
  });
  const last=beats[beat/per][9].find(s=>s.what==='music').near.find(a=>a.who==='listener');
  return {spans,attacks,ambient,aware,last:[beat,last.far,last.within],foot:post[1],
    fast:fast[0]??null,sting:sting[0]?.[0]??null,voice:hunt[0]?.[0]??null,
    events,scream:scream[0]?.slice(0,3)??null,hit:hit[0]?.slice(0,3)??null,
    warningSteps:final.filter(a=>a[1]==='music.listener.0').length,
    beats:final.filter(a=>a[1]==='heart.beat').map(a=>[a[0],a[2]]),
    cues:hash(timeline),feet:hash(steps),lead:round((leave+1-cue)/hz)};
}
