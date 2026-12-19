// R450. Compare a complete losing and winning night and three real catch
// routes from saved inputs, independent of the public site's revision.
// No render or headset here. The two old browser traces are controls.
// node tools/lib/comfort-nights.mjs GAME WORK NEW_RECORD --make|--read
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {sha,digest,predict} from './locker-night.mjs';
import {world} from './tablet-watch-plan.mjs';
import {visit} from './sunrise-route.mjs';
import {minute,expected} from './report-route.mjs';
import {inspectBuild,original,corrected} from './comfort-release.mjs';

const [dir,base,record,mode,...extra]=process.argv.slice(2);
assert(!extra.length&&['--make','--read'].includes(mode));
const eq=assert.deepEqual;
const {site,summary}=inspectBuild(dir),newClock=summary.game===corrected?.game;
const prev=inspectBuild(join(base,'clean311-a')).site;
const data=(k,want)=>{
  const b=read(join(base,k));eq(sha(b),want);
  return JSON.parse(k.endsWith('.gz')?gunzipSync(b):b);
};
const win=data('sun320-a/record.json.gz','461b1a0690b867ed571763927d757717a4ab2cbf86270d45b91299561d66671d');
const loss=data('locker-one/record.json.gz','f3ef0cb38cff65d72a1c9e696656dc933e36f635d1e749e7011afc12e7fcf12c');
const plan=data('rise320-b.json','83a7849babbbee1305c893774da3bcc58111cf307ee3fab6141ecb358776d032');
// The measured trigonometric differences between the two engines change
// their raw input hashes. Never compare a Node path to a browser input
// hash. Keep the two old pins, require the browser's actual callbacks,
// and require exact Node-to-Node input and position hashes on both games.
const control=data('read320-a.json','f9e3833e333256e73214a90b75e19bef40ab5abbb21b84723ed4611486ed4d11');
eq([control.engines.node,control.engines.browser,control.engines.browserInputs,control.engines.nodePath],
  [process.version,win.version,win.inputs,plan.steps]);
eq([control.callbacks,control.engines.changed],[win.callbacks,3116]);
eq([plan.seed,plan.commands.length,loss.served,win.served],[32,190,original.js,original.js]);
for(const v of [win,loss])eq([v.complete,v.bad,v.errors,v.beats.length],[true,[],[],2880]);
const out={game:summary.game,manifest:summary.manifest,nights:[],catches:[]};

// Add one passive onStep listener *before* the driver's own observer. The
// driver still constructs its body, session, and input from the pinned tree.
// Digest all cue requests, not just the hour and dawn subset on screen.
async function repeat(browser,won){
  const samples=[];
  function watch(start){
    return options=>{
      const s=start(options);
      s.onStep((audio,events,g)=>samples.push({t:g.night.t,clock:g.clock,sound:digest(audio),
        told:digest(events),chimes:audio.filter(v=>['hour','dawn'].includes(v.what))}));
      return s;
    };
  }
  const module=await browser.load('src/game/session.js');
  const openSession=watch(module.openSession);
  if(!won){
    const v=await predict({...browser,load:p=>p==='src/game/session.js'?{...module,openSession}:browser.load(p)});
    eq([v.head.count,v.head.steps,v.head.trace,v.head.rules,v.head.clock],
      [2880,43186,loss.prediction.trace,loss.prediction.rules,'6:00 AM']);
    return {samples,steps:v.head.trace,state:v.final,beats:v.beats};
  }
  const m=await world(browser);
  const v=visit({data:{...m,openSession},hz:60,period:15},plan.seed,plan.commands);
  eq([v.summary.body,v.summary.inputs,v.steps],[43186,control.engines.nodeInputs,plan.steps]);
  return {samples,steps:v.steps,state:v.final,beats:v.beats};
}
const withoutClock=({clock,...rest})=>rest;
const {clockText}=await site.load('src/game/session.js');
eq([clockText(719.75,720),clockText(720,720)],['5:59 AM','6:00 AM']);
for(const [won,browser] of [[false,loss],[true,win]]){
  const before=await repeat(prev,won),after=await repeat(site,won);
  eq([before.steps,before.samples.length,after.samples.length],[after.steps,2880,2880]);
  eq(digest(before.beats.map(withoutClock)),digest(after.beats.map(withoutClock)));
  eq(digest(before.samples.map(withoutClock)),digest(after.samples.map(withoutClock)));
  if(won)eq(digest(before.beats),digest(win.beats.map(v=>v.actual)));
  const final=after.state;
  eq(before.state,final);
  const book=browser.samples.at(-1).history[0];
  const fresh=expected({...book,...final.result});
  eq([book.line,book.clock,final.clock,final.t,final.over,final.result.win,final.result.jobsFixed],
    [fresh.line,fresh.clock,'6:00 AM',719.75,true,won,won?3:0]);
  for(const k of ['endT','reason','caughtBy','jobs','jobsFixed','win'])eq(final.result[k],book[k]);
  let late=0,changed=0,wrong=0;
  for(const [i,s] of after.samples.entries()){
    const control=before.samples[i],prior=browser.beats[i].actual??browser.beats[i];
    eq([s.t,control.t,prior.t,control.clock],[i/4,i/4,i/4,prior.clock]);
    const correct=minute(i/4,i===2879);
    if(control.clock!==correct){
      eq(i%8,0);eq(control.clock,minute((i-1)/4));late++;
    }
    if(s.clock!==control.clock)changed++;
    if(s.clock!==correct)wrong++;
    eq(s.clock,newClock?correct:control.clock);
  }
  eq([late,changed,wrong],[138,newClock?138:0,newClock?0:138]);
  const chimes=after.samples.flatMap(v=>v.chimes.map(x=>[v.t,x]));
  eq(chimes,[...[1,2,3,4,5].map(hour=>[hour*120,{what:'hour',hour}]),[719.75,{what:'dawn',chain:won}]]);
  const row={seed:book.seed,won,count:after.samples.length,steps:after.steps,late,changed,wrong,chimes,
    cues:digest(after.samples.map(withoutClock)),callbacks:digest(after.beats.map(withoutClock)),...fresh};
  out.nights.push(row);
  console.log('Dawn',row.seed,won,row.count,'old late',late,'changed',changed,'wrong',wrong,'cues',row.cues);
}
// The previous clean clone predates report-route.mjs. It is a control for
// both dawns; on the candidate use its own route and session for catches.
const candidate=newClock?await site.load('tools/lib/report-route.mjs'):null;
if(newClock)for(const [key,t] of [['early',61.75],['edge',62],['late',62.25]]){
  const v=candidate.forecast(key),r=JSON.parse(gunzipSync(read(join(base,'title327-b',key,'visit.json.gz'))));
  eq([v.t,v.correct,v.clock,digest(v.rows),v.result.caughtBy],
    [t,minute(t),newClock?minute(t):r.marks.at(-1).history[0].clock,digest(r.rows),'statue']);
  out.catches.push({key,t,clock:v.clock,original:r.marks.at(-1).history[0].clock,trace:digest(v.rows)});
  console.log(key,t,v.clock,v.rows.length,digest(v.rows));
}
prev.clean();site.clean();
const bytes=Buffer.from(JSON.stringify(out,null,2)+'\n');
if(mode==='--make')write(record,bytes,{flag:'wx'});else assert(bytes.equals(read(record)));
console.log('Night replay SHA-256',sha(bytes));
