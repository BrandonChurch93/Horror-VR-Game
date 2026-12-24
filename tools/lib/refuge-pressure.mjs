// R657. Verify controller history against the previously recorded night,
// then distinguish a noise being emitted from the Listener hearing it.
// This is about in-game events, not a measurement of the sound mix.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {original} from './rail-stride-fit.mjs';
import {repaired} from './refuge-route.mjs';
import {guard} from './refuge-check.mjs';
import {managed,order,schedule} from './refuge-live.mjs';
import {cases} from './refuge-run.mjs';
const eq=assert.deepStrictEqual;
const round=x=>+x.toFixed(6);
const part=r=>[r.i,r.controls,r.game.steps,r.game.phase,r.game.pace,r.game.tablet,r.game.torch,
  r.phase,r.t,r.player,r.actors,r.grasp,r.pulses,r.water,r.alerts,r.tabletWords];
const beat=b=>[b.step,b.rule,b.phase,b.sounds,b.events,b.witness,b.jobs,b.progress,b.wet,b.awake,b.caught];
const history=(v,k)=>hash(v.beats.filter(b=>b.step<k).map(beat));
const times=(a,b)=>Array.from({length:1+(b-a)/per},(_,i)=>a+i*per);
const sounds=(v,what)=>v.flatMap(b=>b.sounds.filter(s=>s.what===what).map(s=>[b.step,s]));
const radii={run:rules.listener.hearRun,walk:rules.listener.hearWalk,sneak:rules.listener.hearSneak};
eq([per,hz,radii],[15,60,{run:20,walk:9,sneak:2.5}]);

function noise(v){
  const m=v.mode,run=m==='sprint',early=m==='early',hidden=m==='hide';
  const rows=v.beats.slice(523),at=k=>rows.find(b=>b.step===k),end=rows.at(-1);
  const steps=sounds(rows,'steps'),heard=rows.filter(b=>b.witness.t===b.witness.heard).map(b=>b.step);
  const cues=[];
  for(const b of rows){
    eq([b.step,b.wet,b.input.fix,b.jobs],[b.witness.t*hz,[],-1,[['J4',125.25]]]);
    for(const s of b.witness.sound)if(s.hide<0){
      const {what:t}=s;
      eq([s.self,s.byPlayer,s.r,s.loud],[true,true,radii[t],t==='run']);
      cues.push([b.step,t,false]);
    }
  }
  eq(steps.map(([k,s])=>[k,s.pace,s.wet]),cues,m+' dry footsteps');
  const stride=(t,a,b)=>times(a,b).map(k=>[k,t,false]);
  eq(cues,run?stride('run',7860,8070):[
    ...stride('sneak',7860,early?8310:8325),...stride('walk',early?8325:8340,8520),
    ...stride('sneak',8565,8580)],m+' footfalls');
  eq(heard,run?times(7860,8070):early?[...times(8325,8520),8580]:[],m+' heard');
  eq(sounds(rows,'knocked'),[]);eq(sounds(rows,'fixing'),[]);
  // Already hunting the guard at the wheel. Resuming pursuit from
  // search is not a new chase and must not play a second opening sting.
  eq(sounds(rows,'hunt starts'),[]);
  eq(sounds(rows,'hunt ends'),run||early?[]:[[8745,{what:'hunt ends',who:'listener'}]]);
  eq(sounds(rows,'cloth'),hidden?[[8655,{what:'cloth',why:'hide'}]]:[]);
  eq(sounds(rows,'in hiding'),hidden?[[8655,{what:'in hiding',spot:'H4',noisy:false}]]:[]);
  eq(rows.flatMap(b=>b.witness.sound.filter(s=>s.hide>=0).map(s=>[b.step,s.hide,s.r,s.loud,s.byPlayer])),
     hidden?[[8655,3,radii.sneak,false,true]]:[]);
  const hit=run||early;
  eq(sounds(rows,'scream'),hit?[[end.step,{what:'scream',who:'listener'}]]:[]);
  const {turn,face,lunge}=rules.stage.catch;
  eq(sounds(rows,'catch hit').map(([k,s])=>[k,s.who,s.after]),
    hit?[[end.step,'listener',+(turn/2+face*lunge).toFixed(3)]]:[]);
  if(!run){
    const first=at(8325).witness;
    eq([first.sound[0].what,first.sound[0].r,first.heard,first.mode],
      early?['walk',9,138.75,'hunt']:['sneak',2.5,125.25,'search']);
    eq([at(8310).witness.heard,at(8310).witness.mode],[125.25,'search']);
    eq([at(8340).witness.sound[0].what,at(8340).witness.heard],['walk',early?139:125.25]);
  }
  if(hidden){
    const b=at(8655);
    // 'forced' is the simulator's label for an awake threat within
    // 20 m. A request still needs the player's own recorded use pulse.
    eq(b.events,[{type:'hide',hide:'H4',forced:true}]);
    eq([b.witness.heard,b.witness.hidden,b.witness.dist<=20],[125.25,3,true]);
    eq(at(8745).events,[{type:'giveup',who:'listener'}]);
  }
  if(!hit)eq([end.witness.mode,end.witness.heard,end.witness.hidden],['patrol',125.25,hidden?3:-1]);
  const d=b=>Math.hypot(...b.witness.guard.map((a,i)=>a-b.witness.at[i]));
  const nearest=rows.reduce((a,b)=>d(a)<d(b)?a:b);
  return {m,footfalls:steps.length,wet:steps.filter(([,s])=>s.wet).length,heard,
    entry:hidden?8655:null,closest:[nearest.step,round(d(nearest))],state:end.witness.mode,
    caught:end.caught,last:end.step,record:hash(rows.map(beat))};
}
export function compare(visits,old){
  eq([old.mode,old.commands,old.log.length,old.beats.length,old.log.at(-1).game.steps],
    ['walk',repaired,335,523,7833]);
  const inputs=hash(old.log.map(part)),trace=history(old,7834);
  const events=[];
  for(const m of order){
    const v=visits[m],short=m==='probe';
    const n=short?v.log.length:335,k=short?7637:7833;
    eq([v.mode,v.log[n-1].game.steps,hash(v.log.slice(0,n).map(part)),history(v,k+1)],
      [m,k,short?hash(old.log.slice(0,n).map(part)):inputs,short?history(old,k+1):trace],m+' repaired prefix');
    if(!short)events.push(noise(v));
  }
  const {early,hide,palm}=visits;
  eq(history(hide,8325),history(early,8325));eq(history(hide,8580),history(palm,8580));
  eq(hide.log.length,palm.log.length);
  const changed=[];
  for(const [i,r] of hide.log.entries()){
    const other=palm.log[i],controls=structuredClone(r.controls),k=r.game.steps;
    if(k>=8580&&controls.left.buttons[1]){
      changed.push(k);controls.left.buttons[1]=0;
    }
    eq([controls,r.t,k],[other.controls,other.t,other.game.steps]);
    if(k<8580)eq(part(r),part(other));
  }
  eq(changed,[8580,8581]);
  eq([hide.log.at(-1).player.hidden,palm.log.at(-1).player.hidden],['H4',null]);
  return {inputs,trace,changed,events};
}
// Retain both raw hashes. On the compensated sprint, the two browser
// builds can disagree in the last bits of the guard's north coordinate
// and the derived distance. Nothing else in the hearing trace is fuzzy.
function paired(soft,cloud){
  const drift={north:0,distance:0,northMax:0,distanceMax:0};
  let callbacks=0;
  for(const m of order){
    const a=soft[m].beats,b=cloud[m].beats;
    eq(a.length,b.length,m);
    for(const [i,x] of a.entries()){
      const y=b[i],key=m+' '+x.step;
      callbacks++;
      if(m!=='sprint'||x.step<7860){eq(beat(x),beat(y),key);continue;}
      const l=x.witness,r=y.witness;
      const north=Math.abs(l.guard[1]-r.guard[1]),distance=Math.abs(l.dist-r.dist);
      assert(north<=2**-46&&distance<=2**-45,key);
      if(north)drift.north++;
      if(distance)drift.distance++;
      drift.northMax=Math.max(drift.northMax,north);
      drift.distanceMax=Math.max(drift.distanceMax,distance);
      const guard=[...l.guard];guard[1]=r.guard[1];
      eq(beat({...x,witness:{...l,guard,dist:r.dist}}),beat(y),key);
    }
  }
  return {callbacks,...drift};
}
function load(op,w){
  const visits={},plans={};
  for(const spec of cases){
    const [m,...k]=spec.split(':'),soft=op==='software';
    plans[m]=soft?schedule(m,{marks:k.map(Number)}):managed(m);
    visits[m]=soft?JSON.parse(gunzipSync(readFileSync(w+'/refuge504-control/'+m+'-visit.json.gz'))):
      original(w,'refuge504',m);
    guard(visits[m],plans[m]);
  }
  return {visits,plans};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...rest]=process.argv.slice(2);eq(rest,[]);assert(['software','cloud','pair'].includes(op));
  const w='out/work',old=original(w,'flood503','walk'),{visits,plans}=load(op,w);
  if(op==='pair'){
    const {visits:soft}=load('software',w),drift=paired(soft,visits);
    const rejects=[];
    for(const [name,m,k,edit] of [
      ['north beyond bound','sprint',7860,w=>w.guard[1]+=.001],
      ['distance beyond bound','sprint',7875,w=>w.dist+=.001],
      ['moved east','sprint',7890,w=>w.guard[0]+=1e-14],
      ['invented hearing','hide',8325,w=>w.heard=w.t],
      ['north on walk','early',8325,w=>w.guard[1]+=1e-14]
    ]){
      const beats=soft[m].beats.slice(),i=beats.findIndex(b=>b.step===k);assert(i>=0);
      beats[i]=structuredClone(beats[i]);edit(beats[i].witness);
      assert.throws(()=>paired({...soft,[m]:{beats}},visits),{code:'ERR_ASSERTION'},name);
      rejects.push(name);
    }
    const result={software:hash(compare(soft,old)),cloud:hash(compare(visits,old)),drift,rejects};
    console.log('Paired hearing',JSON.stringify(result));
    console.log('Pair digest',hash(result));
    process.exitCode=0;
  }else{
    checkOne(visits,plans,old);
  }
}
function checkOne(visits,plans,old){
  const measures=compare(visits,old);console.log('Hearing',JSON.stringify(measures));
  const failed=[];
  function reject(what,m,edit,pose=false){
    const v=structuredClone(visits[m]);
    edit(k=>v.beats.find(b=>b.step===k),k=>v.log.find(r=>r.game.steps===k));
    assert.throws(()=>pose?guard(v,plans[m]):compare({...visits,[m]:v},old),{code:'ERR_ASSERTION'},what);
    failed.push(what);
  }
  reject('new hand on repaired walk','early',(_,r)=>r(7336).controls.left.buttons[1]=0);
  reject('water comes back','sprint',b=>b(7860).sounds.find(s=>s.what==='steps').wet=true);
  reject('altered hearing','early',b=>b(8325).witness.heard=125.25);
  reject('hit on turn only','early',b=>b(8610).sounds.find(s=>s.what==='catch hit').after=rules.stage.catch.turn);
  reject('walk instead of sneak','hide',b=>b(8325).witness.sound[0].what='walk');
  reject('missing cloth','hide',b=>b(8655).sounds=b(8655).sounds.filter(s=>s.what!=='cloth'));
  reject('missing release','hide',(_,r)=>r(8579).controls.left.buttons[1]=1,true);
  reject('held miss triggers','hide',(_,r)=>r(8573).cur.spent=true,true);
  reject('outside caught','palm',b=>b(9435).witness.hidden=3);
  reject('different aim','palm',(_,r)=>r(9436).controls.head[4]+=.01);
  reject('no cover available','hide',b=>b(8310).storageOpen[1]=0,true);
  reject('absent fade','early',(_,r)=>r(8611).veil.dark=0,true);
  reject('repaired but tablet not clear','probe',(_,r)=>r(7637).tabletWords.lines[1]='Broken',true);
  console.log('Verified hearing',hash(measures),'rejected',failed.length,hash(failed));
}
