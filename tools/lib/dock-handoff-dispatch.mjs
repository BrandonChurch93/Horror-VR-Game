// R441: check routing, not playback. Feed the relevant entries to PLAY in
// the order used by audio/core.js, with a log instead of an audio engine.
// No context, banks, waveforms, new game inputs or audio generation.
import assert from 'node:assert/strict';
import {PLAY} from '../../src/audio/table.js';
import {N} from '../../src/audio/numbers.js';
import {dt,rules,hash} from './listener-walk.mjs';

const eq=assert.deepEqual,who='listener';
const channels=new Set(['music','sting','hunt starts','hunt ends','scream']);
const left=s=>s.who===who;
export function dispatch(beats,expected){
  const marks=[],loops=[],cuts=[];
  let group,uttered;
  const c={dt,rules,mem:{creature:{}},e:{
    group(label,bus,pos,when){
      eq([label,bus,when],['creature listener','creatures',c.when]);
      assert(!group);
      return group={label,bus,pos,when};
    },
    groupOf(label){
      eq(label,'creature listener');return group;
    },
    loop(name,id,{bus,when,level}){
      if(!id.startsWith('music.listener.'))return;
      eq([bus,when],['music',c.when]);
      loops.push([name,id,when,level]);
    },
    shot(id,opts){
      const {when,to}=opts;
      if(id==='sting.listener'){
        eq(opts,{bus:'music',when:c.when});marks.push(['sting',when]);
      }else if(id==='creature.listener.hunt'){
        // The current update's creature, never a fallback at the player
        // or a cached group left behind at the sound of the glass.
        assert(to&&group&&to===group);
        eq([to.when,when,to.pos],[c.when,c.when,{x:uttered.x,z:uttered.z}]);
        marks.push(['hunt',when]);
      }else if(id==='creature.listener.scream'){
        eq(opts,{bus:'creatures',when:c.when+N.scream.clear});
        eq(cuts.at(-1),c.when);marks.push(['scream',when]);
      }
    },
    end(when,duration){eq([when,duration],[c.when,N.scream.clear]);cuts.push(when);},
    setBus(name,level,when){assert(['music','effects'].includes(name));eq([level,when],[0,c.when]);}
  }};
  for(const [i,{sounds,witness}] of beats.entries()){
    c.n=i+1;c.when=i*dt;c.playing={};c.nearest=null;
    eq(c.when,witness.t);
    group=null;
    const positions=sounds.filter(s=>s.what==='creature'&&left(s));
    assert(positions.length<=1);
    [uttered]=positions;
    if(uttered)PLAY.creature(c,uttered);
    const start=loops.length;
    for(const s of sounds)if(channels.has(s.what)&&(left(s)||s.what==='music'))PLAY[s.what](c,s);
    const near=sounds.flatMap(s=>s.what==='music'?s.near.filter(left):[]);
    eq(loops.length-start,near.length*N.music.layers.length);
  }
  eq(marks.filter(q=>q[0]!=='scream'),expected===null?[]:[['sting',expected],['hunt',expected]]);
  if(expected!==null)eq(c.mem.stingUntil,expected+N.music.stingHold);
  const caught=beats.at(-1).events.some(e=>e.type==='caught'&&left(e));
  eq(cuts,caught?[beats.at(-1).witness.t]:[]);
  const simultaneous=expected!==null&&cuts.includes(expected);
  if(simultaneous)eq(marks.map(q=>q[0]),['sting','hunt','scream']);
  return {marks,cuts,simultaneous,music:hash(loops)};
}
