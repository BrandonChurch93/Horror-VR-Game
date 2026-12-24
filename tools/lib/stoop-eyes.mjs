// R665. Compare to the T4 run of the very same look-back inputs, NOT
// to the older forward-looking run. Keep the context before and after
// each approach. A pixel delta isn't a test of human recognition.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {game as former} from './folio-id.mjs';
import {game} from './stoop-id.mjs';
import {order,clocks} from './parallax-live.mjs';
import {sample} from './parallax-eyes.mjs';
import {cloud,programs} from './stoop-run.mjs';
const eq=assert.deepStrictEqual,rd=fs.readFileSync,w='out/work/';
const old=w+'parallax511-cloud/',now=w+'stoop512-cloud/';
export const ref='adef82e1993b495cdb4e55e966aca0374f4de031003bcb8e78792be254a1719d';
export const samples='9b44ae8d514919ee8c8d67efc969f90639268b91592096c3ca98c8c895333af8';
export const surfaces='c221f4fcd56600c54711272fc5b199cf9e8bd654af5f44280807d0da8874e3d3';
function original(m,doc){
  const key=m+'/visit.json.gz',buf=rd(old+key);
  eq(doc.entries[key],[buf.length,sha(buf)]);
  const v=JSON.parse(gunzipSync(buf));
  eq([v.mode,v.summary.game,v.card,v.version,v.errors,v.blocked,v.failed,v.stop],
     [m,former,doc.test.name,doc.browser,[],[],[],null]);
  return v;
}

// Do not equate an animated bone's world position during the lunge
// with a change in gaze. The player's actual eye matrices are checked
// on all captures, including contact, report and the restart.
function state(r){
  return [r.i,r.asked,r.controls,r.game,r.head,r.rig,r.night,r.nightSteps,r.player,r.rule,
    r.seed,r.t,r.phase,r.result,r.actors,r.alerts,r.reports,r.nightClock,r.outage,r.water,
    r.veil,r.caught,r.catch?.steps,r.catch?.who,r.prompt,r.title,r.summaryLine,r.views,
    r.wheel,r.recorder,r.screen,r.tabletWords,r.phase==='caught'?null:r.figures];
}
export function match(a,b){
  const m=b.mode;
  // "program" is the controller replay. "script" is the compiled game,
  // which must match its own package, not the other build's code.
  const assets=v=>{
    const revision=v.summary.game;
    assert(revision===former||revision===game);
    const pin=JSON.parse(rd(w+(revision===former?'trial510.package':'trial512.package')));
    eq(v.summary,pin,m+' package');
    eq(v.script,pin.js,m+' game script');
    eq(v.assets.filter(p=>p===pin.asset).length,1,m+' game entry');
    return v.assets.map(p=>p===pin.asset?'ENTRY':p);
  };
  eq(assets(a),assets(b),m+' assets other than the game entry');
  for(const k of ['mode','card','iwer','init','device','version','eye','query','commands',
    'program','first','beats','nextBeats','final'])
    eq(hash([a[k]]),hash([b[k]]),m+' '+k);
  eq([a.log.length,a.shots.length,a.interruption?.result],[b.log.length,b.shots.length,b.interruption?.result]);
  for(const [i,p] of a.log.entries()){
    const q=b.log[i],at=m+' input '+i;
    eq(state(p),state(q),at);
    eq([p.clock-a.log[0].clock,p.count-a.log[0].count],[q.clock-b.log[0].clock,q.count-b.log[0].count],at);
  }
  const same=[],changed=[],poses=[],hunt=[];
  for(const [i,s] of a.shots.entries()){
    const t=b.shots[i],r=b.log[t.index],at=m+' shot '+i;
    const key=x=>[x.index,x.step,x.age,x.actor,x.draw.eyes,x.draw.mode,x.audit,x.frames.map(f=>f.mode)];
    eq(key(s),key(t),at);
    const token=[t.step,t.age??0],live=x=>x.frames[0].rgb;
    const different=live(s)!==live(t);
    (different?changed:same).push(token);
    if(t.audit){
      poses.push(t.step);
      if(t.step>clocks[m][0])hunt.push(t.step);
      // Removing the Statue must leave precisely the same museum.
      for(const name of ['pursuer','sceneryEnemy']){
        const without=x=>x.frames.find(f=>f.mode===name).rgb;
        eq(without(s),without(t),at+' without the Statue: '+name);
      }
    }
    if(!['tomb','hold'].includes(m)||(!t.audit&&r.phase!=='caught'))eq(different,false,at);
  }
  const result={log:hash(b.log.map(state)),beats:hash(b.beats),packets:b.log.length,
    callbacks:b.beats.length,same,changed,poses,hunt};
  if(m!=='probe'){
    const [first,end]=clocks[m];
    eq([hunt[0],hunt.at(-1),b.interruption.step],[first+1,end-1,end]);
    eq([b.interruption.result.caughtBy,b.interruption.result.jobsFixed],['statue',3]);
    eq([b.log.at(-1).night,b.log.at(-1).game.steps],[2,15]);
  }
  return result;
}
function counted(rows){
  const both=pick=>rows.filter(q=>q.eyes.every(x=>pick(x.body))).map(q=>q.k);
  return {pairs:rows.length,changed:both(x=>x.changed),stronger:both(x=>x.strong),
    head:both(x=>x.headStrong),projected:both(x=>x.projected)};
}
export async function audit(){
  const b=rd(old+'receipt.json'),z=rd(w+'pixels511.json'),receipt=rd(now+'receipt.json');
  eq([sha(b),sha(z),sha(rd(w+'depth511.json'))],[ref,samples,surfaces]);
  const doc=JSON.parse(b),last=JSON.parse(z),current=JSON.parse(receipt);
  const input=rd(w+'stoop512-stage/tests.json');
  assert(input.equals(rd(w+'parallax511-stage/tests.json')));eq(sha(input),programs);
  eq([doc.ok,doc.game,doc.errors,doc.test.name,doc.browser,last.receipt],
     [true,former,[],current.test.name,current.browser,ref]);
  eq([current.game,current.ok,current.errors],[game,true,[]]);
  const {visits,views,...record}=await cloud('out/work',sample);
  eq([Object.keys(visits),record.receipt,views.length],[order,sha(receipt),89]);
  const paired={},before={},after={};
  for(const m of order){
    const a=original(m,doc),v=visits[m],p=match(a,v);
    paired[m]=p;
    const from=last.views.filter(q=>q.m===m),to=views.filter(q=>q.m===m);
    eq([from.length,to.length],[a.shots.length,v.shots.length]);
    for(const [i,q] of to.entries()){
      const x=from[i],y=a.shots[i],s=v.shots[i];
      eq([x.live,q.live,x.k,x.age,x.lens,x.phase,x.position,x.prompt,x.pose],
         [y.frames[0].rgb,s.frames[0].rgb,q.k,q.age,q.lens,q.phase,q.position,q.prompt,q.pose],m+' '+q.k);
      if(!q.pose)continue;
      eq(q.eyes.map(e=>e.bearing),x.eyes.map(e=>e.bearing));
      console.log('Eyes',m,q.k,...q.eyes.map((e,j)=>[x.eyes[j].body,e.body].map(t=>
        [t.changed,t.strong,t.projected,t.headStrong].join('/')).join(' -> ')));
    }
    before[m]=from.filter(q=>q.pose);
    const chase=rows=>rows.filter(q=>p.hunt.includes(q.k));
    after[m]={old:counted(chase(from)),now:counted(chase(to))};
    console.log('Matched',m,JSON.stringify(p));
    console.log('Approach',m,JSON.stringify(after[m]));
  }
  const sum=f=>Object.values(paired).reduce((n,p)=>n+p[f].length,0);
  const findings={paired,after,same:sum('same'),changed:sum('changed'),poses:sum('poses'),hunt:sum('hunt')};
  eq([findings.same+findings.changed,findings.poses,findings.hunt],[89,36,26]);
  eq(Object.values(paired).map(p=>p.hunt.length),[0,8,4,5,9]);
  for(const [m,k] of [['hold',42016],['tomb',41911]]){
    assert(paired[m].changed.some(([step])=>step===k));
  }
  console.log('Findings',hash(findings));
  return {...record,ref,samples,surfaces,programs,findings,views,before};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);eq(args,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const b=Buffer.from(JSON.stringify(await audit())+'\n'),file=w+'pixels512.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(rd(file)));
  console.log('Evidence',sha(b),b.length);
}
