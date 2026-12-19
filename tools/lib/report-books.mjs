// Lead 945. The two complete desktop dawns and the nine catches in
// flat Quest graphics. Use the actual records, including the times on
// both sides of every saved photograph, not the names of the photos.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {game,js,sha} from './locker-night.mjs';
import {minute,expected,rules,rate} from './report-route.mjs';
import {clockText,HOURS} from '../../src/game/session.js';

const eq=assert.deepEqual;
export function books(loss,win,catches){
  const papers={},outcomes={};
  for(const [id,dir,seed,jobs] of [['loss',loss,1,['J4','J7','J6']],['win',win,32,['J1','J12','J6']]]){
    const bin=read(join(dir,'record.json.gz')),r=JSON.parse(gunzipSync(bin));
    const a=r.samples.at(-1),[book]=a.history;
    const {line,clock}=expected({...book,...a.result});
    eq([r.served,r.info,r.complete,r.errors,r.bad,r.loss,r.beats.length],
      [js,{mode:'live',tier:'desktop',seed,commit:game.slice(0,7)},true,[],[],0,rules.night*rate]);
    eq(r.phases.map(p=>p.phase),['title','night','dawn','title']);
    eq(r.phases[3].run-r.phases[2].run,390);
    eq([a.phase,a.name,a.seed,a.night,a.clock,a.title,a.black,a.closing,a.last,a.starts,a.brain,a.speed],
      ['title','back',seed,1,clock,true,0,'',line,{key:true,click:true},false,1]);
    eq([a.history.length,a.dom.visible,a.dom.inside,a.dom.text,book.line,book.clock,book.seed,book.night],
      [1,true,true,line,line,clock,seed,1]);
    eq([book.jobs,book.win,book.endT,book.jobsFixed,book.caughtBy],[jobs,id==='win',719.75,id==='win'?3:0,null]);
    for(const k of ['jobs','win','reason','endT','jobsFixed','caughtBy'])eq(book[k],a.result[k]);
    const closing=id==='win'?'6 AM. The chain drops from the front doors.':
      '6 AM. The doors stay chained: something is still broken.';
    const stages={doors:['dawn','dawn'],words:['dawn','title'],back:['title','title']};
    const shots={};
    for(const [name,phases] of Object.entries(stages)){
      const v=r.shots[name],bytes=read(join(dir,name+'.jpg')),labels=v.labels??v.words;
      eq([v.from,v.to],phases);
      eq(labels,name==='doors'?['',closing]:name==='words'?[closing,'']:['','']);
      eq([sha(bytes),bytes.length],[v.sha,v.bytes]);
      shots[name]={sha:v.sha,phases,labels,steps:[v.before.steps,v.after.steps]};
    }
    const age=r.phases[2].run-r.phases[1].run+1;
    eq(age,43186);
    outcomes[id]={receipt:sha(bin),book,clock,line,age,rect:a.dom.rect,shots,closing};
    papers[id]=line;
  }
  const raw=read(join(catches,'study.json')),b=JSON.parse(raw);
  eq([b.rev,b.bundle,b.mode??'live',b.tier,b.scripts,b.errors,b.network,b.visits.length],
    [game,js,'live','quest',1,[],[],9]);
  const previous=b.visits.map((v,i)=>{
    const bin=read(join(catches,'start-'+(4+i)+'.json.gz')),buf=gunzipSync(bin),o=JSON.parse(buf);
    eq([sha(bin),sha(buf)],[v.gz,v.raw]);
    const row=o.result,{line,clock}=expected(row),f=o.frames.at(-1);
    eq([row.seed,row.night,row.reason,row.win,row.jobsFixed,row.line,row.clock],
      [4+i,i+1,'caught',false,0,line,clock]);
    eq([f.phase,f.clock.steps,f.screen.title,f.screen.last,f.screen.starts,f.screen.black],
      ['title',f.k,true,line,{click:true,key:true},0]);
    eq(!!f.page?.pack,i===8);
    return row;
  });
  eq(b.end.nights,previous);
  for(const id of ['statue','lamp','listener'])eq(previous.filter(r=>r.caughtBy===id).length,3);
  return {outcomes,previous,catches:sha(raw),papers:{empty:'',...papers,catch:previous.at(-1).line}};
}

// Whole minutes in the 12-minute night come every eight rule ticks.
// Evaluate all possible catch ticks, not just the one on a screen.
// This is not a count of nights played, or of minutes a person saw.
export function boundaries(){
  const slips=[];
  for(let i=0;i<rules.night*rate;i++){
    const t=i/rate,ideal=minute(t),shown=clockText(t,rules.night);
    if(ideal===shown)continue;
    assert(i>0&&i%8===0,'off-boundary slip at '+t);
    eq(shown,minute(t-rules.dt));
    eq(clockText(t+rules.dt,rules.night),ideal);
    slips.push([t,shown,ideal]);
  }
  eq(clockText(rules.night,rules.night),minute(rules.night-rules.dt,true));
  return {ticks:rules.night*rate,changes:rules.night/2-1,slips};
}

// Source-only retest for Night, independent of the historical browser
// package. Use a count of elapsed minutes in integers. The 12 s case is
// the short XR test clock, not evidence for any played night.
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),['--clock']);
  eq(HOURS,6);
  const {slips,changes}=boundaries();
  const face=n=>(Math.floor(n/60)||12)+':'+String(n%60).padStart(2,'0')+' AM';
  for(const seconds of [rules.night,12]){
    const ticks=seconds*rate,total=HOURS*60,missed=[],perHour=Array(HOURS).fill(0);
    let roundFirst=0,divideFirst=0,multiplyFirst=0;
    for(let i=0;i<=ticks;i++){
      const t=i/rate,ideal=Number(BigInt(i*total)/BigInt(ticks));
      const wanted=face(ideal),got=clockText(t,seconds);
      if(got!==wanted){
        assert(i<ticks);
        missed.push([t,got,wanted]);
        perHour[Math.floor(ideal/60)]++;
      }
      // Arithmetic controls only. Nothing here is installed in the game.
      roundFirst+=Number(Math.round(t*total/seconds)!==ideal);
      divideFirst+=Number(Math.floor(t/seconds*total)!==ideal);
      multiplyFirst+=Number(Math.floor(t*total/seconds)!==ideal);
    }
    if(seconds===rules.night){
      eq(missed,slips);
      eq(clockText(seconds-rules.dt,seconds),'5:59 AM'); // a catch on the last tick
      console.log('Normal minute changes',changes,'late by hour',perHour.join('/'));
    }
    eq(clockText(seconds,seconds),'6:00 AM'); // a non-catch at dawn
    assert(roundFirst>0);eq(multiplyFirst,0);
    console.log('Seconds',seconds,'ticks',ticks,'plus dawn; mismatches',missed.length,
      'round',roundFirst,'divide then multiply',divideFirst,'multiply then divide',multiplyFirst);
    if(missed.length){
      console.log('First',missed[0],'last',missed.at(-1));
      process.exitCode=2;
    }
  }
  console.log(process.exitCode?'R450 FAIL: displayed time differs from elapsed whole minutes':'R450 PASS');
}
