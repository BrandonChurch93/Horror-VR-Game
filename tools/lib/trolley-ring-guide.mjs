// R612, offline only. Reuse the walk but not its wording. Compare the new
// instruction to the actual amber ring, not the most recently pressed key.
// node tools/lib/trolley-ring-guide.mjs words|replay WALK OWNER_ROOT
// OWNER_ROOT needs the two reviewed modules: src/{game/input,core/time}.js.
// Only the replay subcommand starts the independent body and rules.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {register} from 'node:module';

const eq=assert.deepStrictEqual,sha=b=>createHash('sha256').update(b).digest('hex');
const [op,walk,owner,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['words','replay'].includes(op)&&walk&&owner);
const moduleAt=(dir,f,id)=>{
  const p=resolve(dir,'src',f+'.js');
  eq(realpathSync(p),p);eq(sha(read(p)),id,f);
  return pathToFileURL(p).href;
};
const old=moduleAt('.','game/input','a8d54adcfd041abc6d0e04dfeb6badc3f4b512f7d36acc5c6cb2ba6a746c6676');
const updated=moduleAt(owner,'game/input','112f23e360d24167af3dabc795ced6c51ba29690f9dd9a13ce60fd155a7abd40');
for(const dir of ['.',owner])moduleAt(dir,'core/time','1ef36ad30b3f2585ce52f573c5ac9264ef3f84699cbc60021d933e3b4ad60c5b');
const raw=read(join(walk,'visit.json.gz')),v=JSON.parse(gunzipSync(raw));
eq([v.mode,v.query.seed,v.log.length,v.beats.length,v.interruption.step,v.final.result.jobsFixed],
   ['walk',20,1340,2880,43186,3]);
const A=await import(old),B=await import(updated);
const W=['headset','headset, flashlight left'],words=['1','2','3','4'].map(n=>'Hold the ringed key: '+n+' of 4');
const other=structuredClone(B.WORDS);
for(const key of W){
  eq(other[key].byHand.J6,words);
  delete other[key].byHand.J6;
}
eq(other,A.WORDS);
const map=JSON.parse(read('data/map.json')),job=map.jobs.find(a=>a.code==='J6');
eq([job.fix,job.secs],['Key in the reset on the wall panel',4]);
const guide=[],lines=new Map(),seen=new Set(),steps=[];
function check(r){
  const k=r.game.steps,alarm=r.alerts[2],panel=r.keys.panel;
  const active=panel.parts.flatMap((q,i)=>q.ring?[i]:[]);
  const count=v.beats.filter(b=>b.step<k&&b.input.fix===2).length;
  eq([alarm.worked,alarm.secs,alarm.code],[count/4,4,'J6']);
  if(count===16){
    eq([active,panel.turn,r.prompt],[[],-1,null]);return;
  }
  const key=active[0],q=count/16,s=job.secs-alarm.worked;
  eq([active,panel.turn],[[Math.floor(count/4)],key],'ring at '+k);
  const text=words[key]+' ('+s.toFixed(1)+' s)';
  for(const name of W){
    const a=A.WORDS[name],b=B.WORDS[name];
    eq(A.FIX_BY_HAND(A.byHandWords(a,'J6',job.fix,q),s),r.prompt);
    eq(B.FIX_BY_HAND(B.byHandWords(b,'J6',job.fix,q),s),text,'owner line at '+k);
    for(const part of [undefined,0,1,2,3])assert(B.byPartWords(b,'J6',part)==null);
  }
  for(const name of ['keys','keys, drag'])eq(B.byHandWords(B.WORDS[name],'J6',job.fix,q),job.fix);
  return {k,key,count,pressed:panel.pressed,text};
}
for(const r of v.log){
  const k=r.game.steps;
  if(k<31893||k>32435){assert(!r.prompt?.startsWith(job.fix));continue;}
  const row=check(r);if(!row)continue;
  const {key,count,pressed,text}=row;
  if(!guide.length||guide.at(-1).key!==key)guide.push(row);
  lines.set(r.i,text);steps.push(k);seen.add(count);
}
eq([lines.size,steps[0],steps.at(-1)],[49,31893,32386]);
eq([...seen],Array.from({length:16},(_,i)=>i));
eq(guide.map(a=>[a.k,a.key,a.pressed,a.count]),[[31893,0,-1,0],[32176,1,0,4],[32251,2,1,8],[32326,3,2,12]]);
const bad=structuredClone(v.log.find(r=>r.game.steps===32176));
bad.keys.panel.parts[0].ring=true;bad.keys.panel.parts[1].ring=false;
assert.throws(()=>check(bad),/ring at 32176/);
console.log('Ring guide',JSON.stringify({visit:sha(raw),lines:lines.size,counts:seen.size,guide,
  proof:sha(JSON.stringify([...lines]))}));

if(op==='replay'){
  // Run the same unmodified simulation, rig and input tape, resolving the
  // single proposed game module from the isolated snapshot. No source edits.
  // The older source remains usable as the negative control in this process.
  const loader=`export async function resolve(s,c,next){
    const r=await next(s,c);
    return r.url===${JSON.stringify(old)}?{...r,url:${JSON.stringify(updated)}}:r;
  }`;
  register('data:text/javascript,'+encodeURIComponent(loader));
  eq((await import(old)).WORDS,B.WORDS);
  const {engine}=await import('./dock-throw-replay.mjs');
  const {schedules}=await import('./trolley-armour-live.mjs');
  const {visit}=await import('./trolley-sentry.mjs');
  const {api}=await engine(),{walk:plan}=await schedules();
  eq(plan.rows,v.log.slice(0,v.interruption.i+1).map(r=>r.controls));
  const q=await visit(api,plan),s=q.summary;
  eq([s.body,s.rules,s.steps,s.calls,s.t,s.result.win,s.result.jobsFixed],
    ['1adca436adb029fb93ff26143d27cf40a0a7f23e092f496aee7ecd165220d582',
     '0950b30b3be0e0836a404db53f23b37b18bd62f273cb69a2ce41dd88e1839f79',43186,2880,719.75,true,3]);
  // The body keeps the exit action at dawn. The screen clears it as soon
  // as play ends (game.js: promptShown), even while the grip is still held.
  const stop=v.interruption.i,last=v.log[stop-1],end=v.log[stop];
  eq([last.game.steps,last.phase,last.clockText,last.player.hidden,last.prompt],
    [43185,'night','5:59 AM','H11','Left grip on the edge, pushed open: get out']);
  eq([end.game.steps,end.phase,end.clockText,end.player.hidden,end.game.prompt,end.prompt,end.lines,end.result.win],
    [43186,'dawn','6:00 AM','H11',last.prompt,null,[],true]);
  let changed=0;
  for(const f of q.frames){
    const r=v.log[f.i],body=f.prompt??'',show=f.i!==stop;
    eq(r.phase,show?'night':'dawn');
    eq([f.k,body],[r.game.steps,lines.get(f.i)??(r.game.prompt??'')],'body at '+f.k);
    const displayed=show?body:'';
    eq(displayed,lines.get(f.i)??(r.prompt??''),'display at '+f.k);
    if(displayed!==(r.prompt??''))changed++;
  }
  // The observer keeps recording the panel after the guard leaves. Match
  // that entire series as well as the subset during the actual repair.
  const {from:arrival}=await import('./trolley-keys.mjs');
  const {from:departure}=await import('./trolley-sentry.mjs');
  const rows=v.log.slice(0,stop+1).filter(r=>r.game.steps>=arrival);
  const repair=q.panel.filter(p=>p.k<=departure);
  eq([q.frames.length,changed,q.panel.length,repair.length],[v.interruption.i-1,49,257,54]);
  eq(q.panel.map(p=>p.k),rows.map(r=>r.game.steps));
  eq([repair[0].k,repair.at(-1).k],[32079,32555]);
  for(const p of q.panel){
    const a=v.log.find(r=>r.game.steps===p.k),b=a.keys.panel;
    eq([p.turn,p.pressed,p.use,p.signal,p.flash,p.work],[b.turn,b.pressed,b.use,a.keys.signal.set,
      a.keys.light.intensity,a.alerts[2].worked]);
  }
  console.log('Ring replay',JSON.stringify({frames:q.frames.length,changed,body:s.body,rules:s.rules,
    uses:q.uses.filter(a=>a[1]==='J6').length,panels:repair.length,monitored:q.panel.length,steps:s.steps,t:s.t,fixed:s.result.jobsFixed}));
}
