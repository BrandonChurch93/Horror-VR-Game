// Node only. Compare the names the actual engine schedules on an even
// quarter-second clock with the native Chromium starts on each saved visit.
// No playback, signal, synthesized sample, recording, or game changes.
//   node tools/lib/pipe-window-voices.mjs out/work/pipe423 [--return]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {makeSound} from '../../src/audio/core.js';
import {N} from '../../src/audio/numbers.js';
import {map,rules,replay} from './pipe-window-replay.mjs';
import {planFor,pin} from './pipe-window-live.mjs';
import {speaker} from './pipe-window-read.mjs';
import {digest,sha} from './locker-night.mjs';

const eq=assert.deepEqual;
// All played lengths and gains come from the actual source buffers. Room
// reverbs only feed convolver nodes, never a source or the voice limit.
// We don't model the tail of those nodes or any sound at the player's ear.
function metadata(tapes){
  const cues=new Map(),rate=tapes[0].audio.buffers[0].rate;
  for(const {audio:{starts,buffers}} of tapes)for(const s of starts){
    const b=buffers[s.buffer];eq(b.rate,rate);
    const value={name:s.cue,gain:b.gain,loop:s.loop,ch:b.samples.map(()=>({length:b.n}))};
    if(cues.has(s.cue))eq(value,cues.get(s.cue));
    else cues.set(s.cue,value);
  }
  for(const k of Object.keys(N.echo.send))cues.set('echo.'+k,{name:'echo.'+k,ch:[{length:1}]});
  return {rate,has:name=>cues.has(name),get(name){
    assert(cues.has(name),'no recorded buffer length for '+name);return cues.get(name);
  }};
}

function silent(rate,started){
  const ignore=()=>{};
  const param=()=>({value:0,setValueAtTime:ignore,setTargetAtTime:ignore,cancelScheduledValues:ignore,
    linearRampToValueAtTime:ignore,cancelAndHoldAtTime:ignore});
  const node=()=>({
    gain:param(),frequency:param(),pan:param(),Q:param(),playbackRate:param(),
    connect:ignore,disconnect:ignore,stop:ignore,
    start(when){
      const {cue}=this.buffer;
      assert(!cue.name.startsWith('echo.'));
      eq(!!this.loop,cue.loop);
      started(cue.name,!!this.loop,when,this.playbackRate.value);
    }
  });
  return {sampleRate:rate,currentTime:0,state:'running',destination:node(),
    createGain:node,createWaveShaper:node,createBiquadFilter:node,createConvolver:node,
    createBufferSource:node,createStereoPanner:node,
    createBuffer:(c,n,r)=>({numberOfChannels:c,length:n,sampleRate:r,duration:n/r,copyToChannel:ignore})};
}

// Check omissions by multiplicity, then require the actual starts to form
// an ordered subsequence of the control at that tick. A name in a different
// tick, an extra play or a changed loop cannot count as one of the losses.
function absent(want,got){
  const missing=[];
  let i=0;
  for(const a of want){
    const b=got[i];
    if(b&&b.cue===a.cue&&b.loop===a.loop&&Math.abs(b.rate-a.rate)<1e-6)i++;
    else{assert(!a.loop,'lost loop: '+a.cue);missing.push(a.cue);}
  }
  eq(i,got.length,'unexpected native start');
  return missing;
}

export function voices(z,bank){
  const plan=planFor(z.plan.name);eq(z.plan,plan);
  for(const [k,v] of Object.entries(pin))eq(z.summary[k],v);
  const live=speaker(z),beats=z.log.beats,actual=beats.map(()=>[]);
  for(const s of z.audio.starts)actual[s.step-1].push(s);
  const missing=[],ideal=[],byName={};
  let peak=0,peakAt=null,at,when;
  const ctx=silent(bank.rate,(cue,loop,start,rate)=>{
    assert(Number.isFinite(start)&&start>=when-1e-8);
    if(!loop){
      const n=sound.facts().voices;
      if(n>peak){peak=n;peakAt=at;}
    }
    ideal.at(-1).push({cue,loop,rate,start});
  });
  const sound=makeSound(ctx,{map,rules,bank});
  const r=replay(plan,({id,t,sounds,listener,state})=>{
    eq([id,t],[ideal.length+1,beats[id-1].t]);
    ideal.push([]);ctx.currentTime=at=t;when=t+N.live.lead;
    sound.step(sounds,{n:id,when,listener,state});
    const want=ideal.at(-1),got=actual[id-1],lost=absent(want,got);
    const liveLost=beats[id-1].dropped-(beats[id-2]?.dropped??0);
    eq(lost.length,liveLost,'different count at '+t);
    if(lost.length)missing.push([t,lost]);
    for(const name of lost)byName[name]=(byName[name]??0)+1;
  });
  const facts=sound.facts(),all=ideal.flat(),ones=all.filter(s=>!s.loop);
  eq([facts.unknown,facts.missing,facts.dropped,ideal.length],[[],[],0,beats.length]);
  eq(all.length,live.count+live.drops);
  eq(missing.map(([t,list])=>[t,list.length]),live.losses);
  const totals={};for(const a of all)totals[a.cue]=(totals[a.cue]??0)+1;
  eq(facts.played,totals);
  return {name:plan.name,steps:beats.length,t:r.finish.t,dt:rules.dt,trace:r.hashes.beats,
    native:live.count,missing:live.drops,byName,at:missing,limit:N.voices,idealStarts:all.length,
    oneShots:ones.length,peak,peakAt,idealDrops:facts.dropped,ordered:digest(ideal)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const names=['alarm','quiet','flee','late'];
  const all=process.argv[3]==='--return';
  if(all)names.push('return');
  eq(process.argv.length,all?4:3);
  const raw=names.map(n=>read(process.argv[2]+'-'+n+'/visit.json.gz'));
  const tapes=raw.map(b=>JSON.parse(gunzipSync(b)));
  eq(tapes.map(z=>z.plan.name),names);
  const bank=metadata(tapes);
  const rows=tapes.map((z,i)=>({visit:sha(raw[i]),...voices(z,bank)}));
  console.log('PIPE VOICES',digest(rows),JSON.stringify(rows));
}
