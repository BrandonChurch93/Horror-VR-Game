// R678. The two new recordings stop before the escape forks. Verify
// their common history against BOTH installed R676 endings, not a
// spliced recording or a claim to have played through in the trial.
import assert from 'node:assert/strict';
import {hash} from './listener-walk.mjs';
import {open as endings} from './casket-run.mjs';
import {verify} from './casket-check.mjs';
import {open} from './vitrine-run.mjs';
import {match} from './vitrine-check.mjs';

const eq=assert.deepStrictEqual;
eq(process.argv.slice(2),[]);
const saved=endings('fresh'),base=open('old'),trial=open('fresh');
eq(saved.digest,'1976df75835da260f5b3861f00a27c0581b487a0786b2744cb9a7a8e810ab5b5');
const original=base.visits.secure,changed=trial.visits.secure;
const comparison=match(original,changed,'secure',true);
eq([original.log.length,original.beats.length,original.log.at(-1).game.steps],[1229,2418,36259]);
// Keep the original clock, controller poses, answers, letter bounds,
// music, creature decisions and simulation state. R678 observes the case
// hardware; R676 observes the title transition. Check each separately.
const drawCounts=rows=>hash(rows.map(r=>[r.count,r.draws]));
for(const visit of [original,changed]){
  eq([visit.first.night,visit.first.seed],[1,12]);
  eq(drawCounts(visit.log),'dbb40bd1d9c1000e2284fd18f4acb510f1e8ac309e015c383e1bb2b9ef0e17ed');
  eq(hash(visit.log.map(r=>[r.cabinet,r.lampCase])),'a401c35d9e2fd26d8b9bfd340100cce063b0eb0e7c987d56825471aada78583b');
}
const body=({draws,count,cabinet,lampCase,...v})=>v;
function fromEnding(r,i){
  const {night,seed,closing,summaryLine,isTitle,screen,started,titleSteps,links,...row}=r;
  const title=i<2;
  eq([row.phase,night,Object.hasOwn(r,'seed'),seed,closing,summaryLine,isTitle,screen,started,titleSteps,links],
     [title?'title':'night',title?0:original.first.night,!title,title?undefined:original.first.seed,
       '','',title,title?'title':null,title?0:1,i===1||i===2?60:0,null]);
  return body(row);
}
const known=original.log.map(body);
const trialBody=changed.log.map((r,i)=>{
  if(!comparison.moved.includes(r.game.steps))return body(r);
  eq([r.game.focus,r.game.tablet,r.tablet,r.board.fits],[{kind:'job',i:6},false,false,true]);
  // match() has already checked size, text, both eyes and the exact
  // window in which translation and rotation may be different.
  return {...body(r),board:original.log[i].board,inside:original.log[i].inside};
});
eq(trialBody,known);
const report=[];
for(const m of ['dash','veil']){
  const v=saved.visits[m];
  eq(v.summary,original.summary);
  const prefix=v.log.slice(0,known.length);
  eq([v.first.night,v.first.seed],[original.first.night,original.first.seed]);
  eq(drawCounts(prefix),'5e137293c7adaeb1c79abaa0834e048a6aca21542f54b1ab4a8a5a6ce69ade8a');
  prefix.forEach((r,i)=>eq(fromEnding(r,i),known[i],m+' prefix '+i));
  eq(hash(prefix.map(r=>r.controls)),changed.commands);
  eq(v.beats.slice(0,original.beats.length),changed.beats);
  const tail=v.log.slice(known.length);
  eq(tail.filter(x=>x.game.focus?.kind==='job'&&x.game.focus.i===6),[]);
  eq([tail[0].game.steps,tail.at(-1).night,tail.at(-1).seed],[36269,2,13]);
  report.push([m,prefix.length,changed.beats.length,tail.length,hash(tail.map(body))]);
}
const proof=await verify('fresh');
eq(proof.record,saved.digest);
eq(proof.stats.map(s=>[s.mode,s.packets,s.clock,s.proof.report.win,s.proof.report.jobsFixed,s.proof.report.hides,s.next]),
  [['dash',1261,'5:03 AM',false,3,3,[2,13,15]],['veil',1560,'6:00 AM',true,3,4,[2,13,15]]]);
console.log('Saved endings',JSON.stringify({record:saved.digest,packetDigest:hash(known),
  beats:hash(changed.beats),report,trialEnd:changed.log.at(-1).game.steps,replay:hash(proof)}));
