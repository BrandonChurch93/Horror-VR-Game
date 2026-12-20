// R488. One change at a time, only in memory. Check the two source
// records and reconstruct the report again after restoring the data.
// node tools/lib/tent-xr-test.mjs GAME R487_RESET VISIT REPORT
import assert from 'node:assert/strict';
import {digest} from './locker-night.mjs';
import {receipt} from './inset-saved.mjs';
import {sample} from './second-xr-replay.mjs';
import {keypad,leave} from './reset-xr-check.mjs';
import {inspect,load,opening,linger,motion,flap,entry,cover,ending,pictures} from './tent-xr-check.mjs';

const [game,old,dir,file,...extra]=process.argv.slice(2),eq=assert.deepEqual;
eq(extra,[]);
const report=await inspect(game,old,dir),r=report.tent;
receipt('read',file,report,'Tent VR audit');
const {v,prior}=load(game,old,dir),refused=[],hashes=()=>[digest(v),digest(prior)];
const at=k=>sample(v,k),before=hashes(),original=()=>opening(v,prior),walk=()=>motion(v,prior);
const stall=()=>leave(v),pad=()=>keypad(v),wait=()=>linger(v),slide=()=>flap(v);
const getIn=()=>entry(v,r.run),hide=()=>cover(v),end=()=>ending(v),image=()=>pictures(v,dir);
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

await alter('swapped the earlier night',original,v.opening,'record','1'.repeat(64));
await alter('avoided the title',original,v.before,'phase','night');
await alter('unearned breaker repair',original,v.beats.find(b=>b.t===46).jobs[0],'prog',0);
await alter('unearned tap repair',original,v.beats.find(b=>b.t===376).jobs[1],'prog',0);
await alter('used a different camera in cover',original,at('ready').game,'cam',0);
await alter('skipped the stall push',stall,at('push-grip').left.buttons,1,0);
await alter('left the stall a step early',stall,at('last-out').game,'phase','free');
await alter('incomplete motion sensor repair',pad,at('key-enter-4').faults[2],'worked',3.75);
await alter('lost a finger press',pad,at('press-5').pad.parts[1],'depth',.001);
await alter('strobe kept running',pad,at('reset-done'),'strobe',true);
await alter('walked during the wait',wait,at('linger-1').left.axes,3,-1);
await alter('skipped time at the panel',wait,at('linger-12'),'n',0);
await alter('opened the tablet at the panel',wait,at('linger-30').game,'tablet',true);
await alter('moved the stationary guard',wait,at('linger-23').game,'x',1);
await alter('extra flashlight at a rules tick',wait,v.beats.find(b=>b.t===627).input,'flash',true);
await alter('changed a creature distance',wait,v.beats.find(b=>b.t===630).awake[0],'direct',0);
await alter('shortened the interval',wait,v,'delay',29);

await alter('lost the headset',walk,at('start').wish,'hands',1);
await alter('no sprint click',walk,at('flight-click').left.buttons,3,0);
await alter('changed the earlier stick direction',walk,sample(prior,'flight').left.axes,3,.5);
await alter('moved the catch in the original',walk,sample(prior,'helmets').game,'x',12.5);
await alter('teleported to the case',walk,at('past-case').game,'z',28);
await alter('switched the two prompts',walk,at('gauntlet'),'prompt',at('helmets').prompt);
await alter('forced a hiding place',walk,v.beats.find(b=>b.t===r.door.start.t).input,'hide',1);
await alter('changed what the Statue knew',walk,v.knowledge.at(-1).actors[0],1,11);
await alter('removed the last tick',walk,v,'beats',v.beats.slice(0,-1));
await alter('forged the final player position',walk,v.final.player,'x',12.5);

await alter('grabbed from outside reach',slide,at('flap-contact').grip,0,0);
await alter('took the edge without squeezing',slide,at('flap-grip').left.buttons,1,0);
await alter('edge not offered',slide,at('tent').edge,'open',false);
await alter('slid a rigid panel',slide,at('flap-120').cloth.panel,'wide',1);
await alter('moved the far hem',slide,at('flap-160').cloth.panel.at,2,0);
await alter('bar separated from handle',slide,at('flap-80').cloth.bar,2,28);
await alter('request at 199 mm',slide,at('flap-short').intent,'use',true);
await alter('missed request past 200 mm',slide,at('flap-request'),'pulses',4);
await alter('counted request as admission',slide,at('flap-request').game,'phase','entering');
await alter('sent a second hiding input',slide,at('flap-accepted').intent,'use',true);
await alter('jumped into the tent',getIn,at('enter-tent-1').game,'x',14.6);
await alter('transparent entry cut',getIn,at('enter-tent-3').veil,'dark',0);
await alter('inside early',getIn,at('enter-tent-4').player,'hidden','H12');
await alter('failed to clear the cut',getIn,at('shelter').veil,'dark',1);
const moment=r.door.inside.t,priorEyes=v.knowledge.find(b=>b.t===moment-.25).actors;
await alter('shifted Statue before entry',getIn,priorEyes[0],5,-1);
await alter('changed Lamplighter sight',getIn,priorEyes[1],4,!priorEyes[1][4]);
const arrival=v.beats.find(b=>b.t===moment);
await alter('lost the entry event',getIn,arrival,'events',arrival.events.filter(e=>e.type!=='hide'));
await alter('no cloth sound cue',getIn,arrival,'sounds',arrival.sounds.filter(s=>s.what!=='cloth'));

await alter('hid in another room',hide,at('shelter').player,'room','office');
await alter('lit the hiding place',hide,at('last-second').game,'torch',true);
await alter('lost the exit grip',hide,at('last-second').cloth,'inner',[0,0,0]);
await alter('showed a fourth fault',hide,at('safe-list').tabletWords,'jobs',['J6']);
await alter('tablet beyond one eye',hide,at('safe-list').tabletEyes[1],'front',false);
await alter('tablet stayed up',hide,at('safe-list-down').game,'tablet',true);
await alter('unearned early win',hide,at('before-dawn'),'result',v.final.result);
await alter('spurious exit during cover',hide,v.beats.at(-2).input,'leave',true);
await alter('wrong clock at dawn',end,v.final,'clock','5:59 AM');
await alter('missing third repair',end,v.final.result,'jobsFixed',2);
await alter('loss reported as a win',end,v.final.result,'reason','caught');
await alter('extra night',end,v.final,'night',2);
await alter('lost dawn cue',end,v.beats.at(-1),'sounds',[]);
await alter('chain already dropped',end,at('doors'),'links',at('dawn-words').links);
await alter('misplaced lock',end,at('chain').links,157,0);
await alter('bent first link',end,at('falling').links,0,.17);
await alter('left guard at the front doors',end,at('falling').game,'x',23);
await alter('stuck under the shell',end,at('doors'),'shell',true);
await alter('early fade on lift release',end,at('end-night').veil,'cut',at('returned').veil.cut);
await alter('held the title under black',end,at('returned').veil,'cut',1);
await alter('truncated words',end,at('readout').board,'screenLines',[]);
await alter('title a step early',end,v.phases.at(-1),'step',v.phases.at(-1).step-1);
await alter('spurious restart',end,at('report'),'phase','night');
await alter('title disagrees with the night',end,at('report').reports[0],'line','Caught.');
await alter('blanked title',end,at('report').board,'screenLines',[]);
const first=v.shots[0];
await alter('missing report picture',image,v,'shots',v.shots.slice(0,-1));
await alter('adjacent picture',image,first,'frame',first.frame+1);
await alter('duplicate left eye',image,first,'gl',[first.gl[0],first.gl[0]]);
await alter('substitute pixels',image,first.image,'rgb','0'.repeat(64));
await alter('changed camera yaw',image,first.head,'yaw',first.head.yaw+1);
await alter('settled rig a step behind',image,at('flap-accepted').game,'x',at('flap-accepted').game.shownX);
await alter('unapproved cut',image,first.veil,'cut',1);

eq(hashes(),before);
eq(original(),r.match);eq(stall(),r.stall);eq(pad(),r.sensor);eq(wait(),r.wait);eq(walk(),r.run);
eq(slide(),r.slide);eq(getIn(),r.door);eq(hide(),r.shelter);eq(end(),r.end);eq(await image(),r.pixels);
eq(hashes(),before);receipt('read',file,report,'Tent VR audit');
console.log('R488 refusals',refused.length,digest(refused),JSON.stringify(refused));
