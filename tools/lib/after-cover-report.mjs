// R626. Match raw recordings to the independent input replays and the
// per-eye reads. Reports may have been made on the recording machines.
// Never treat a tablet frame as a mask, or a missing view as a zero.
// node tools/lib/after-cover-report.mjs PREFIX OLD-EARLY-DIR OUTPUT.json AUDIT-AND-EYES-LOGS...
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {hz,hash,sha,per} from './listener-walk.mjs';
import {prefix as original,start} from './after-cover-route.mjs';
import {visits,game,manifest,load} from './after-cover-live.mjs';
import {targets} from './after-cover-audit.mjs';
import {series,save} from './between-report.mjs';
import {colour,energy,pixels} from './trolley-armour-eyes.mjs';
import {packets} from './between-audit.mjs';

const eq=assert.deepStrictEqual;
const read=f=>fs.readFileSync(f);
const pair=[0,1],rivals=['lamp','listener'];
const old='0f9f73e8abde66a26014507bbf755122b21aedd90e5c603b81ad930f7a9d2d0b';
const input=v=>v.log.slice(0,361).map(q=>q.controls);
const story=v=>v.beats.filter(b=>b.step<start).map(b=>
  [b.step,b.input,b.events,b.track,b.guardNode,b.sounds,b.h9,b.witness]);

export function previous(dir){
  const raw=read(join(dir,'visit.json.gz'));eq(sha(raw),old);
  const v=JSON.parse(gunzipSync(raw));
  eq([v.mode,v.first.seed,v.log.length,v.log.at(-1).game.steps,v.beats.length,hash(input(v))],
    ['early',425,361,start,start/per,original]);
  return v;
}

// Each indexed observation is independently bound to the saved live RGB
// hash and to the original stereo GL read. Check both endpoints of every
// diagnostic and require all original views, not a selection of successes.
export function verify(item,a,e,prior){
  const {p,v,visit,observations}=item,{summary:s,views}=e,{mode}=p;
  eq([a.commands,a.program,a.visit,a.observations,s.visit,s.mode,s.who,s.records],
    [p.commands,v.program,visit,observations,visit,mode,p.who,hash(views)]);
  eq(a.route.callbacks,hash(v.beats));eq(a.timing,packets(v,p));
  eq([v.query.sound,v.first.seed,v.first.player.room],[0,425,'office']);
  eq(input(v),input(prior),'original 361 inputs');eq(story(v),story(prior),'prior rules');
  const [steps,t,who,whileDoing,fixed]=targets[mode];
  eq([a.mode,a.route.steps,a.route.through,a.contact,a.lever.atFix],
     [mode,steps,t,who?[steps,t,who,whileDoing]:null,fixed]);
  const alarms=v.beats.at(-1).alarms;
  eq(a.alarms,alarms);
  eq(alarms,[['J6',26.25,-1,0],['J1',282.5,fixed??-1,fixed?3:0]]);
  eq(views.map(r=>r.index),v.shots.filter(s=>!s.part).map(s=>s.index));
  eq([s.displays,s.readings,s.redraws,s.files],
    [views.length,v.shots.reduce((n,s)=>n+s.frames.length,0),a.timing.redraws,
     v.shots.reduce((n,s)=>n+s.frames.filter(f=>f.image.webp).length,1)]);
  for(const r of views){
    const b=v.shots.find(q=>q.label===r.label),f=v.shots.find(q=>q.label===r.shown);
    const x=v.log[r.index],id=mode+' '+r.label;
    eq([b.index,f.index,r.step,r.clock,r.phase,r.t,r.liveRGB,b.display.gl],
       [r.index,r.index,x.game.steps,x.clock,x.phase,x.t,f.frames[0].image.rgb,f.frames[0].gl],id);
    eq([r.words,r.hidden,r.torch,r.pulses],[x.prompt,x.player?.hidden,x.torch.on,x.pulses],id);
    eq([r.matches,r.liveTablet===true],[x.tabletState?null:true,x.tabletState],id);
    eq(b.frames[0].image.raw,b.frames.at(-1).image.raw,id+' restore');
    if(b.frames.length===4){
      eq([r.lamp.name,r.listener.name],rivals);
      assert(!x.tabletState&&r.matches);
    }else eq([r.lamp,r.listener],[undefined,undefined]);
  }
  eq(s.liveOnly,views.filter(q=>q.liveTablet).map(q=>q.label));
  eq([s.matched+s.liveOnly.length,s.liveOnly.length],[s.displays,who?3:4]);
  eq(Object.values(e.test),[true,true,true,true,true]);
}

export function visibility(a,e,p){
  const {views,summary:s}=e,live=views.filter(r=>r.phase==='night');
  const caught=views.filter(r=>r.phase==='caught'&&!r.black);
  eq(live.map(r=>r.step),p.marks.filter(k=>k!==p.contact));
  eq(caught.map(r=>r.age),p.who?[0,...p.after.filter(k=>k<=84)]:[]);
  eq(views.filter(r=>r.phase==='title').map(r=>r.age),p.who?[180,240]:[]);
  if(p.who){
    const last=live.at(-1),hit=caught[0];
    eq([last.step,hit.step,hit.clock-last.clock,hit.age,hit.t],[p.contact-1,p.contact,1,0,a.contact[1]]);
    eq(caught.slice(0,13).map(q=>q.age),Array.from({length:13},(_,i)=>i));
    eq(a.sound.impact.map(q=>q.slice(0,3)),[[hit.t,p.who,'scream'],[hit.t,p.who,'catch hit']]);
  }
  const afterExit=live.filter(r=>r.step>=p.labels.takeOut);
  const report={};
  for(const key of rivals){
    const before=series(live,key),leaving=series(afterExit,key),after=series(caught,key);
    for(const [q,t] of [[before,'night'],[after,'caught']]){
      const v=s.phases[key][t];
      eq([q.grid.both,q.gridHead.both,q.inset.both],[v.clear,v.head,v.inset]);
    }
    report[key]={before,leaving,after};
  }
  return report;
}

// Read the game's original photo (not the subject-omitted draw). Colour
// counts are whole-eye measurements; they are not estimates of lamp size.
export async function breaker(item,a,e){
  if(!a.lever.atFix)return null;
  const {v,p}=item,n=v.eye,L=p.labels,k=a.lever.atFix*hz;
  const rows=[],photos=[];
  const samples=a.lever.samples,bracket=[samples.filter(q=>q.k<=k).at(-1).k,samples.find(q=>q.k>k).k];
  for(const step of [L.reachLever,...bracket,L.letLever,L.doneLever]){
    const {image,display:r,live}=await pixels({...item,views:e.views},step);
    eq([r.torch.on,r.tabletState,r.game.phase,r.player.room],[false,false,'free','plant']);
    const {hand,panel,dark}=r.breaker;
    rows.push({step,live,t:r.t,pose:hash([r.head,r.rig]),held:panel.held,handle:panel.handle,
      grip:hand.grip,dark,eyes:pair.map(j=>colour(image,n,j))});
    photos.push(image);
  }
  const [reach,last,on,release,rest]=rows;
  // The game releases a repaired lever before the glove opens. The
  // quiet take samples the next body step, the delayed run seven later.
  eq(rows.map(r=>[r.dark,r.held]),[[true,false],[true,true],[false,p.mode==='sneak'],[false,false],[false,false]]);
  const firstBright=v.log.find(r=>r.game.steps>k&&!r.breaker.dark);
  eq([firstBright.game.steps,firstBright.controls.left.buttons[1],firstBright.breaker.panel.held],
    p.mode==='held'?[21167,1,false]:[22276,1,true]);
  eq(on.pose,last.pose,'headset stationary over the repair');
  const change=pair.map(i=>energy(photos[1],photos[2],n,i));
  for(const i of pair){
    assert(change[i].peak>36);
    for(const q of [reach,last])assert(q.eyes[i].red>q.eyes[i].green,'red signal '+q.step);
    for(const q of [on,release,rest])assert(q.eyes[i].green>q.eyes[i].red,'green signal '+q.step);
  }
  return {rows,bracket,change};
}

export function joinReports(records){
  const names=Object.keys(records);
  assert(names.length&&names.every(k=>visits.includes(k)));
  const totals={};
  for(const k of ['displays','matched','readings','redraws','files'])
    totals[k]=names.reduce((n,m)=>n+records[m].eyes.summary[k],0);
  for(const k of ['steps','rules'])totals[k]=names.reduce((n,m)=>n+records[m].audit.route[k],0);
  totals.liveOnly=names.reduce((n,m)=>n+records[m].eyes.summary.liveOnly.length,0);
  eq(totals.matched+totals.liveOnly,totals.displays);
  const {sprint,sneak,held}=records;
  const shared=[];
  if(sprint&&sneak){
    eq([sprint.audit.way.poses,sprint.audit.way.events],[sneak.audit.way.poses,sneak.audit.way.events]);
    for(const q of sprint.eyes.views.filter(x=>x.step<=20113)){
      const b=sneak.eyes.views.find(r=>r.label===q.label);
      eq([b.clock,b.step,b.liveRGB],[q.clock,q.step,q.liveRGB],q.label+' before changing pace');
      shared.push(q.step);
    }
    eq(shared.at(-1),20113);
  }
  if(held&&sprint){
    eq(held.audit.way.events[0]-sprint.audit.way.events[0],5*hz);
    eq(held.audit.device.pressed.slice(0,2),sprint.audit.device.pressed);
  }
  return {game,manifest,hz,prior:old,commands:original,shared,totals,records};
}

export async function collect(prefix,early,paths){
  const prior=previous(early),results={},logs={};
  for(const file of paths){
    let seen=0;
    for(const line of read(file).toString('utf8').split(/\r?\n/)){
      const m=/^(Audit|Eyes) (\{.*\})$/.exec(line);if(!m)continue;
      const d=JSON.parse(m[2]),key=m[1].toLowerCase(),k=(d.summary??d).mode;
      assert(visits.includes(k));const r=logs[k]??={};
      assert(!r[key]);r[key]=d;seen++;
    }
    assert(seen,file+' contains no records');
  }
  for(const k of visits.filter(k=>logs[k])){
    const {audit:a,eyes:e}=logs[k],item=load(prefix+'-'+k,k);
    assert(a&&e,k);verify(item,a,e,prior);
    const view=visibility(a,e,item.p),power=await breaker(item,a,e);
    results[k]={audit:a,eyes:e,view,power};
    console.log('Route',k,JSON.stringify({contact:a.contact,end:a.route.through,story:a.story,
      first:k&&item.p.who?view[item.p.who].after.grid.firstBoth:null,
      eyes:power?.rows.map(r=>[r.step,r.eyes.map(q=>[q.red,q.green])])}));
  }
  return joinReports(results);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [base,early,out,...paths]=process.argv.slice(2);assert(out&&paths.length);
  save(await collect(base,early,paths),out);
}
