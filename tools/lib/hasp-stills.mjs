// R674. Each row is one full moving view, not a stopped diagnostic.
// node tools/lib/hasp-stills.mjs write, then read.
import assert from 'node:assert/strict';
import {sheets} from './spill-stills.mjs';
const eq=assert.deepStrictEqual;
const spec=[
  [1376,'Office sprint and the Listener catch at the locker in emulated VR',[
    ['flight',20902,0,'Running for the locker','348.25 s'],
    ['flight',20994,0,'At the locker grip','349.75 s'],
    ['flight',21001,22,'Caught before the pull','Listener stand-in, 350 s']]],
  [1377,'Pulling the locker open and reading the case alert from hiding in emulated VR',[
    ['secure',21379,0,'Quiet approach and left grip','Pulling the locker open'],
    ['secure',21511,0,'Looking out from hiding','Security office'],
    ['secure',31412,0,'A case opens in Antiquities','Camera 2: Great Hall']]],
  [1378,'Closing the Antiquities case and turning the key with the left glove in emulated VR',[
    ['secure',35986,0,'Swinging the case door shut','599.75 s'],
    ['secure',36091,0,'Turning the key','601.5 s'],
    ['secure',36166,0,'The green signal','602.75 s']]],
  [1379,'Statue catch after the repair and the same route ten seconds later in emulated VR',[
    ['now',35596,22,'Statue stand-in, beam off','0.367 s after contact'],
    ['now',35596,42,'Same lunge, beam back on','0.700 s after contact'],
    ['secure',36213,0,'Ten more seconds in hiding','Clear tablet, 603.5 s']]]
];
function validate(proof){
  eq([proof.totals.shots,proof.totals.packets,proof.totals.drift],[53,5288,1]);
  eq(proof.stats.map(x=>x.mode),['probe','flight','pull','bolt','now','secure']);
  eq([proof.pairs.edge,proof.pairs.identical,proof.pairs.wait],[1022,189,600]);
}
function check({mode,k,age,q,s,row:r,v,f}){
  const hidden=k===21511||k===31412,up=[31412,36213].includes(k);
  const torch=k>=35986&&k<=36166,room=k<=31412?'office':'antiq';
  eq([r.phase,r.game.tablet,r.game.phase,f.rgb,v.first.night,v.first.seed],
     [age?'caught':'night',up||!!age&&mode==='now',hidden?'hidden':'free',q.live,1,12]);
  eq([r.game.torch,r.player.room,r.player.hidden,q.black,r.t,r.veil.dark],
     [torch,room,hidden?'H22':null,false,Math.floor((k-1)/15)/4,0]);
  eq([r.alerts[0].fixedAt,r.alerts[1].fixedAt,r.outage,s.draw.drawn],[116.75,343.5,false,up]);
  assert(q.range.every(e=>e.lit>0));
  if(k===20902)eq([r.game.pace,q.action],['run','hunt']);
  if(k===20994)assert(q.prompt.endsWith('(Office locker)'));
  if(k===21379)eq(q.handle,['in',200,true,true,5,true]);
  if(hidden)eq(r.cur.code,'H22');
  if(k>=31412){
    const finish=mode==='secure'?602.25:592.25;
    eq([r.alerts[2].code,q.fixed],['J7',q.t>=finish?finish:-1]);
  }
  if(torch){
    const i=[35986,36091,36166].indexOf(k);
    eq([q.parts[0][1],q.parts[1][1],q.worked,q.grip],[!i,i===1,[.75,2.25,3][i],+(i<2)]);
    if(i===2)eq([q.led,q.prompt],['#30d060',null]);
  }
  if(age){
    eq([r.catch.steps,r.caught.who,r.caught.black,q.prompt],[age,mode==='flight'?'listener':'statue',false,null]);
    eq([v.interruption.step,q.t],[k,mode==='flight'?350:593.25]);
    if(mode==='now'){
      assert(age===22||age===42);
      eq([r.caught.beam,r.caught.since],age===22?[false,.367]:[true,.7]);
      eq(q.eyes.map(e=>e.grid.clears),[age===42,age===42]);
      eq(q.eyes.map(e=>e.body.changed),age===22?[13611,12731]:[272414,270693]);
    }
  }
  if(up){
    if(k===36213){
      eq([q.exposure,q.same,q.redraw],[10,false,[[1862,8,213],[1891,2,213]]]);
      eq(v.cameras.slice(10).map(c=>c.step),[36195,36213]);
      assert.notEqual(f.rgb,s.frames[1].rgb);
    }
    eq([q.face,q.cam+1,q.strip[1]],['picture',2,
      hidden?'Broken: Open case (Antiquities)':'Nothing broken right now.']);
    eq(q.strip,r.tabletWords.lines);
    assert(q.eyes.every(e=>e.face.parts[0].visible>0&&e.strip.parts[1].bright>0));
  }
}
await sheets({job:521,status:431,prefix:'hasp',spec,validate,check});
