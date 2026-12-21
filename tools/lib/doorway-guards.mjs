// R497. Reject changed copies of the evidence, not just a different
// final outcome. No writes, rendering or state changes on the game.
// node tools/lib/doorway-guards.mjs EARLY_DIR LATE_DIR CONTROL_DIR
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per} from './listener-walk.mjs';
import {grips} from './cupboard-read.mjs';
import {warning} from './cupboard-view.mjs';
import {packets} from './van-xr-read.mjs';
import {plan,waits,interval,fade,duration} from './doorway-route.mjs';
import {displays,transition,observe,step,sight} from './doorway-observe.mjs';
import {align,responseTime} from './doorway-check.mjs';
import {readHearing} from './cupboard-test.mjs';

const eq=assert.deepEqual;
export function cover(v,p){
  const cut=transition(v,p),lost=!!v.interruption;
  eq([cut.black,cut.first[1],cut.first[2],cut.zero,cut.beamOff],
    [duration,1-1/fade,1-1/fade,fade-1,lost?null:1]);
  eq([cut.moved,cut.lastTravel],[duration-3,p.close-3]);
  eq(cut.offsetChange,[p.begin]);
  assert(Math.abs(cut.turn[0][1]-97.125)<.001);
  const first=step(v,p.close);
  eq([first.phase,first.game.hidden,first.hide.on,first.catch?.steps??null],
    lost?['caught',7,false,0]:['night',7,true,null]);
  const frame=step(v,p.begin-1);
  eq([frame.phase,frame.game.phase,frame.game.hidden,frame.torch.on],['night','free',-1,true]);
  const window=v.log.slice(first.i,first.i+fade+4);
  for(const [i,r] of window.entries()){
    eq([r.rig.x,r.rig.y,r.rig.z,r.rig.yaw],cut.end,'uncovered rig motion');
    eq(r.torch.on,lost||!i,'flashlight timing');
    if(!lost)eq(r.game.torch,!i);
    eq(r.veil.dark,r.veil.cut);
  }
  const timing=responseTime(v,p);
  eq([timing.request,timing.firstBody,timing.firstDisplay,timing.batch],[1995,1996,1999,6]);
  assert(timing.firstDisplay<timing.reach&&timing.reach<p.pull&&p.pull<p.begin);
  return {lastFree:frame.game.steps,opening:first.game.steps,phase:first.phase,
    handToEntry:p.begin-p.pull,firstDisplayToLastFree:frame.game.steps-timing.firstDisplay,
    offAt:lost?null:first.game.steps+cut.beamOff,openAt:first.game.steps+cut.zero};
}

// Only this window is densely photographed. Keep "first in this
// window" separate from "first in the collected set" at later times.
export function aperture(v,p,photos){
  const {rows,first}=sight(v,photos);
  const window=rows.filter(r=>r.time>=p.close&&r.time<=p.close+fade+3);
  eq(window.map(x=>x.time),interval(p.close,p.close+fade+3));
  for(const x of window){
    const dt=x.time-p.close;
    eq(x.phase,v.interruption?'caught':'hidden');
    assert(!x.black&&x.delta.length===2);
    for(const cell of x.delta)assert(cell.every(v=>Number.isFinite(v)&&v>=0));
    eq(x.contrast,x.delta.every(([,,,squares,mean])=>squares>=12&&mean>=16));
    eq(x.clears,x.head&&x.contrast);
    eq(x.label,v.interruption?dt?'end-'+dt:'interrupted':'step-'+x.time);
  }
  const earliest=k=>window.find(x=>x[k])?.time??null;
  return {through:window.at(-1).time,signal:earliest('signal'),head:earliest('head'),
    passes:window.filter(x=>x.clears).length,passesAt:earliest('clears'),
    firstSample:first.clears?.label??null,firstSampleTime:first.clears?.time??null,
    beforeControlLoss:rows.some(x=>x.time<p.begin&&x.clears),trace:hash(window)};
}

export function edits(item){
  const {v,route:p,photos}=item,denied=[];
  const before=hash([v,photos]);
  const fail=(label,src,edit,test)=>{
    const c=structuredClone(src);edit(c);
    assert.throws(()=>test(c,p),{code:'ERR_ASSERTION'},label);
    denied.push(v.mode+':'+label);
  };
  const change=(...args)=>fail(args[0],v,...args.slice(1));
  const entry=a=>step(a,p.begin),inside=a=>step(a,p.close);
  const black=a=>a.displays[entry(a).i+12];
  const seen=a=>a.displays[inside(a).i];
  const hand=a=>step(a,p.pull);
  const check=cover(v,p);displays(v,p);packets(v,p);
  change('one-bright-eye',a=>{black(a).eyes[1].mean=.0001;},cover);
  change('mismatched-eyes',a=>{black(a).eyes[0].mean=.1;},displays);
  change('bright-middle',a=>{black(a).eyes=seen(a).eyes;},cover);
  change('late-cut',a=>{entry(a).veil.dark=.999;},cover);
  change('stick-turn',a=>{entry(a).wish.turn=1;},cover);
  change('exposed-yaw',a=>{inside(a).rig.yaw+=1;},cover);
  change('late-slide',a=>{a.log[inside(a).i+7].rig.x+=.001;},cover);
  change('missing-input',a=>{a.log.splice(entry(a).i+3,1);},packets);
  change('double-time',a=>{black(a).n=2;},displays);
  change('late-read',a=>{seen(a).count++;},displays);
  change('redraw-differs',a=>{seen(a).samePNG=false;},displays);
  change('wrong-eye',a=>{seen(a).eyes.reverse();},displays);
  change('beam',a=>{a.log[inside(a).i+1].torch.on=!a.interruption;},cover);
  change('wrong-cue',a=>{a.beats[133].sounds=a.beats[133].sounds.filter(s=>s.what!=='sting');},warning);
  change('shifted-cue',a=>{a.beats[133].step+=per;},cover);
  change('missed-squeeze',a=>{hand(a).controls.left.buttons[1]=0;},packets);
  change('false-pulse',a=>{hand(a).pulses=0;},cover);
  change('late-reveal',a=>{inside(a).veil.cut=1;},cover);
  change('false-result',a=>{inside(a).hide.on=!!a.interruption;},cover);
  if(v.mode!=='clear'){
    grips(v,p);
    change('slipped-glove',a=>{hand(a).hand[2]+=.001;},grips);
    change('wrong-hearing',a=>{a.beats.find(b=>b.step===p.close-1).witness.hide=42;},a=>readHearing(a.beats));
    const test=q=>aperture(v,p,q);
    const i=v.shots.findIndex(s=>s.index===inside(v).i);
    fail('skipped-display',photos,q=>{q.splice(i,1);},test);
    fail('false-contrast',photos,q=>{
      const result=!q[i].eyes.every(e=>e.grid.clears);
      for(const e of q[i].eyes)e.grid.clears=result;
    },test);
    fail('false-black',photos,q=>{q[i].black=true;},test);
  }
  eq(new Set(denied).size,denied.length);eq(hash([v,photos]),before);
  return {mode:v.mode,check,denied,unchanged:before};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2);eq(dirs.length,3);eq(hz,60);
  const items=[],guards=[];
  for(const [i,mode] of Object.keys(waits).entries()){
    const t=await observe(dirs[i],plan(mode));eq(t.v.mode,mode);
    const check=edits(t),window=aperture(t.v,t.route,t.photos);
    eq(window.beforeControlLoss,false);
    t.proof.sound=readHearing(t.v.beats);
    guards.push({...check,window});items.push(t);
  }
  const aligned=align(...items);
  console.log('Guards',JSON.stringify({guards,aligned}));
}
