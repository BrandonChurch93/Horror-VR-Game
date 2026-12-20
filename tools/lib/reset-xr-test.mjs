// R487. Mutations of the recorded observations, without changing the
// files or reseeding the game. A missing file is not a test failure.
// node tools/lib/reset-xr-test.mjs GAME R486_WATCH VISIT REPORT
import assert from 'node:assert/strict';
import {digest} from './locker-night.mjs';
import {receipt} from './inset-saved.mjs';
import {sample} from './second-xr-replay.mjs';
import {inspect,load,opening,leave,motion,keypad,approach,ending,pictures} from './reset-xr-check.mjs';

const [game,old,dir,file,...extra]=process.argv.slice(2),eq=assert.deepEqual;
eq(extra,[]);
const report=await inspect(game,old,dir),r=report.reset;
receipt('read',file,report,'Reset VR audit');
const {v,prior}=load(game,old,dir),refused=[],hashes=()=>[digest(v),digest(prior)];
const at=k=>sample(v,k),before=hashes(),original=()=>opening(v,prior),walk=()=>motion(v);
const exit=()=>leave(v),pad=()=>keypad(v),cover=()=>approach(v),end=()=>ending(v),image=()=>pictures(v,dir);

async function alter(name,check,obj,k,bad){
  assert(!refused.includes(name)&&Object.hasOwn(obj,k),name);
  const value=obj[k];
  assert.notDeepEqual(bad,value,name);
  try{
    obj[k]=bad;
    await assert.rejects(async()=>check(),{code:'ERR_ASSERTION'},name);
    refused.push(name);
  }finally{obj[k]=value;}
}

await alter('switched the opening tape',original,v.opening,'record','b'.repeat(64));
await alter('moved on the old route',original,at('sink').left.axes,3,.83);
await alter('changed the previous camera',original,at('ready').game,'cam',0);
await alter('spurious lifted tablet at the alert',original,at('alert-now'),'tablet',true);
await alter('new tap credit in the opening',original,v.beats.find(b=>b.t===376).jobs[1],'prog',1);
await alter('woke up outside the stall',exit,at('wait-60').player,'hidden',null);
await alter('skipped one neutral second',exit,at('wait-15'),'n',59);
await alter('pushed with an open grip',exit,at('push-grip').left.buttons,1,0);
await alter('asked on a short push',exit,at('push-short'),'pulses',4);
await alter('changed the exit handle',exit,at('push-request').edge.handle,0,0);
await alter('still hidden at the exit',exit,at('free').game,'phase','exiting');
await alter('jumped on the last step',exit,at('last-out').game,'z',37);
const outside=sample({rows:v.rows.slice(r.match.samples)},'outside');
await alter('black after leaving',exit,outside.veil,'cut',1);

await alter('one controller',walk,at('start').wish,'hands',1);
await alter('missed the first sprint click',walk,at('lobby-click').left.buttons,3,0);
await alter('jumped across the Lobby',walk,at('desk').game,'x',20);
await alter('turned at the wrong time',walk,at('toward-armour').right.axes,2,-1);
await alter('fingertip not on the hand',walk,at('press-5').tip,2,0);
await alter('false contact on the light touch',walk,at('touch-9').pad,'pressed',2);
await alter('used the wrong hand',walk,at('press-enter').right.buttons,0,1);
await alter('recorded a different interval',walk,v.beats.find(b=>b.input.fix===2).input,'fix',-1);
await alter('moved the guard after capture',walk,v.final.player,'z',0);

for(const [i,id] of ['1','5','9','enter'].entries()){
  const touch=at('touch-'+id),press=at('press-'+id),down=at('key-'+id+'-2');
  await alter('no ring on '+id,pad,touch.pad.parts[i],'ring',false);
  await alter('premature use on '+id,pad,touch.pad,'use',true);
  await alter('trigger instead of finger on '+id,pad,press.left.buttons,0,1);
  await alter('wrong face on '+id,pad,press.pad.parts[i].face,1,-2);
  await alter('shallow press on '+id,pad,press.pad.parts[i],'depth',.005);
  await alter('credit on the wrong key '+id,pad,down.pad,'pressed',(i+1)%4);
  await alter('stalled timer on '+id,pad,down.faults[2],'worked',i);
  await alter('cut off the right prompt on '+id,pad,down.inside[1],'whole',false);
}
await alter('unearned last repair',pad,at('key-enter-4').faults[2],'worked',3.75);
await alter('the alarm stayed on',pad,at('reset-done'),'strobe',true);
const cleared=v.beats.find(b=>b.t===r.sensor.fixed.t);
await alter('missing end of alarm',pad,cleared,'sounds',cleared.sounds.filter(q=>q.what!=='fault fixed'));
const hit=at('helmets');
await alter('tent already closed',cover,hit.edge,'open',false);
await alter('tent slid open',cover,hit.edge,'d',.2);
await alter('took hold of the flap',cover,hit.edge,'held',true);
await alter('got inside the tent',cover,hit.player,'hidden','H12');
await alter('mistook focus for a visible prompt',cover,hit,'prompt',hit.game.prompt);
await alter('no tent focus',cover,hit.game,'focus',null);
await alter('arrived by jumping',cover,hit.game,'x',r.cover.target[0]);
await alter('body used the last thirteen steps',cover,hit.game,'steps',hit.game.steps+13);
await alter('raised tablet while fleeing',cover,at('past-case').game,'tablet',true);
await alter('sprinted through the catch',cover,hit.wish,'pace','run');
await alter('false last separation',cover,v.beats.at(-1).awake[0],'direct',5);
await alter('false time at capture',end,hit,'clockText','5:14 AM');
await alter('scored only two jobs',end,v.final.result,'jobsFixed',2);
await alter('win at dawn',end,v.final.result,'win',true);
await alter('gave the catch to the Listener',end,v.final.result,'caughtBy','listener');
await alter('shifted the player at impact',end,at('lunge-36').rig,'x',23);
await alter('shifted the flash',end,at('lunge-60').caught,'beam',false);
await alter('missed the cut to black',end,at('black-0').veil,'dark',0);
await alter('early title',end,at('black-1'),'clock',at('black-1').clock-1);
await alter('missing scream cue',end,v.beats.at(-1).sounds.find(s=>s.what==='scream'),'who','lamp');
await alter('unearned restart',end,at('report'),'phase','night');
await alter('changed title report',end,at('report').reports[0],'line','Caught.');
await alter('missing title text',end,at('report').board,'screenLines',[]);

const first=v.shots[0];
await alter('missing last picture',image,v,'shots',v.shots.slice(0,-1));
await alter('adjacent frame',image,first,'frame',first.frame+1);
await alter('lost one eye',image,first,'gl',[first.gl[0],first.gl[0]]);
await alter('substitute pixels',image,first.image,'rgb','0'.repeat(64));
await alter('different head direction',image,first.head,'yaw',first.head.yaw+1);
await alter('unapproved black frame',image,first.veil,'cut',1);

eq(hashes(),before);
eq(original(),r.match);eq(exit(),r.stall);eq(walk(),r.run);eq(pad(),r.sensor);
eq(cover(),r.cover);eq(end(),r.end);eq(await image(),r.pixels);
receipt('read',file,report,'Reset VR audit');
console.log('R487 refusals',refused.length,digest(refused),JSON.stringify(refused));
