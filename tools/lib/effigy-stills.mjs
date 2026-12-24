// R675. Full moving views only. Verify both the current night and the
// display clock: the report and new start are not extra gameplay steps.
// node tools/lib/effigy-stills.mjs write, then read.
import assert from 'node:assert/strict';
import {sheets} from './spill-stills.mjs';
const eq=assert.deepStrictEqual;
const spec=[
  [1380,'Sprinting past the case and the Statue stand-in lunging in emulated VR',[
    ['dash',36394,0,'Sprinting across Antiquities','Flashlight off'],
    ['dash',36405,0,'Last stride before contact','5:03 AM'],
    ['dash',36406,42,'The Statue lunges','0.7 s into the catch']]],
  [1381,'Holding the Statue stand-in in the beam and backing away in emulated VR',[
    ['veil',36994,0,'Ten seconds in the beam','5:08 AM'],
    ['veil',37200,0,'Slipping past the Statue','5:09 AM'],
    ['veil',37500,0,'Backing toward cover','5:12 AM']]],
  [1382,'Left grip on the sarcophagus and the view from hiding in emulated VR',[
    ['veil',37852,0,'Taking the edge with the left hand','5:15 AM'],
    ['veil',37877,0,'Pulling the lid open','Full 20 cm pull'],
    ['veil',38116,0,'Inside the sarcophagus','Search outside, 5:17 AM']]],
  [1383,'Front doors at dawn, night report and the start of Night 2 in emulated VR',[
    ['veil',43186,120,'The chain drops','6:00 AM'],
    ['veil',43186,450,'Night 1 report','All three faults fixed'],
    ['veil',15,465,'Back in the Security office','Night 2, midnight']]]
];
function validate({totals:t,pairs:p,stats}){
  eq([t.shots,t.packets,t.drift,p.steps,p.packets],[58,2915,0,36379,1241]);
  eq(stats.map(x=>x.mode),['probe','dash','veil']);
  eq(stats.slice(1).map(x=>[x.clock,x.caughtBy,x.proof.report.hides,x.next]),
    [['5:03 AM','statue',3,[2,13,15]],['6:00 AM',null,4,[2,13,15]]]);
}
function check({mode,k,age,q,s,row:r,v,f}){
  const caught=mode==='dash',fresh=k===15,hidden=[38116,43186].includes(k);
  const phase=fresh||!age?'night':caught?'caught':age===120?'dawn':'title';
  const torch=fresh||!caught&&!hidden;
  eq([v.first.night,v.first.seed,r.phase,r.game.tablet,s.draw.drawn,r.game.torch,r.game.phase],
    [1,12,phase,false,false,torch,hidden?'hidden':'free']);
  eq([r.player.room,r.player.hidden,r.night,r.seed,r.t,f.rgb,q.black,q.live],
    [fresh?'office':'antiq',hidden?'H17':null,fresh?2:1,fresh?13:12,Math.floor((k-1)/15)/4,q.live,false,f.rgb]);
  assert(q.range.every(e=>e.lit>0));
  eq(r.alerts.map(a=>[a.code,a.fixedAt]),fresh?[]:[['J1',116.75],['J11',343.5],['J7',602.25]]);
  if(!fresh)eq(r.veil.dark,0);
  if(caught){
    eq([q.pace,r.nightClock,v.interruption.step],['run','5:03 AM',36406]);
    if(age)eq([r.caught.who,r.caught.beam,r.catch.steps,r.caught.since],['statue',true,42,.7]);
  }else if(k>=36994&&k<=37500){
    eq([q.action,q.pace,r.nightClock],['chase',k===36994?'still':'sneak',
      k===36994?'5:08 AM':k===37200?'5:09 AM':'5:12 AM']);
    assert(q.eyes.every(eye=>eye.body.changed>0));
  }else if(k===37852||k===37877){
    const admitted=k===37877;
    eq(q.handle,['in',admitted?200:0,true,admitted,admitted?7:6,admitted]);
    assert(q.grip&&r.prompt.endsWith('(Upright sarcophagus)'));
  }else if(k===38116){
    eq([q.action,q.hide,r.nightClock],['search','H17','5:17 AM']);
    assert(r.prompt.endsWith('get out'));
  }else{
    const h=v.interruption;
    eq([h.step,h.result.win,h.result.hides,h.result.jobsFixed,r.clock-h.clock],[43186,true,4,3,age]);
    if(fresh){
      eq([v.log[s.index-1].controls.left.buttons[0],r.controls.left.buttons[0],r.nightClock,r.result],
        [1,0,'12:00 AM',null]);
    }else if(age===120)eq([q.screen,r.nightClock],['words','6:00 AM']);
    else eq([q.screen,q.summaryLine,q.report],['title',r.title[1],
      'Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.']);
  }
}
await sheets({job:522,status:432,prefix:'effigy',spec,validate,check,visits:3});
