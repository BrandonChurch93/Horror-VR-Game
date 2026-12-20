// R489. Reject single changes in memory. These are not extra visits,
// and none of the altered inputs or pictures are written back to disk.
// node tools/lib/early-xr-test.mjs GAME R486_NEAR R488_TENT VISIT REPORT
import assert from 'node:assert/strict';
import {hash,dt} from './listener-walk.mjs';
import {receipt} from './inset-saved.mjs';
import {sample} from './second-xr-replay.mjs';
import {compare,sight,variation} from './early-xr-replay.mjs';
import {inspect,load,verifyInput,sameRepair,retreat,entry,finish,pictures} from './early-xr-check.mjs';

const [game,slow,win,dir,path,...extra]=process.argv.slice(2),eq=assert.deepEqual;
eq(extra,[]);
const {v,a,b}=load(game,slow,win,dir),ids=()=>[hash(v),hash(a),hash(b)],before=ids();
const at=k=>sample(v,k),tick=t=>v.knowledge[t/dt],beat=t=>v.beats[t/dt];
const input=()=>verifyInput(v,a,b),repair=()=>sameRepair(v,a,b),walk=()=>retreat(v,a,b);
const {fast,slow:late,set}=await compare([a,b,v]);
const inside=()=>entry(v,a,fast,late),end=()=>finish(v,b),photo=()=>pictures(v,dir);
const early=fast.witness,prior=fast.at(early.at-dt),now=fast.at(early.at);
const eye=()=>sight(early,prior,now),names=[];
eq(early,eye());input();repair();walk();inside();end();await photo();
async function change(name,check,obj,key,bad){
  assert(!names.includes(name)&&Object.hasOwn(obj,key),name);
  const good=obj[key];assert.notDeepEqual(bad,good,name);
  try{
    obj[key]=bad;
    await assert.rejects(async()=>check(),{code:'ERR_ASSERTION'},name);
    names.push(name);
  }finally{obj[key]=good;}
}

await change('different standing visit',input,v.opening,'standing','0'.repeat(64));
await change('missing title',input,v.before,'phase','night');
await change('bot',input,v.first,'brain','bot');
await change('right trigger held at start',input,v.rows[1].right.buttons,0,1);
await change('left controller lost',input,at('middle').wish,'hands',1);
await change('mono display',input,at('back'),'eyes',1);
await change('skipped body step',input,at('stall'),'asked',0);
await change('headset time drift',input,at('turn-45'),'clock',0);
await change('missing final rules reading',input,v,'beats',v.beats.slice(0,-1));
await change('skipped rules time',input,tick(380),'time',380.25);
await change('omitted live patrol',input,beat(380),'awake',[]);
await change('wrong arm length',repair,at('tap-grip').grip,1,0);
await change('tap released early',repair,at('wrist').tap.part,'held',false);
await change('skipped crouch',repair,at('tap-release').game,'crouch',false);
await change('shortened repair',repair,at('tap-release').faults[1],'worked',1.75);
await change('beam left on',repair,at('lights-out').game,'torch',true);
await change('missed click',repair,at('rise').right.buttons,3,0);
await change('changed earlier trial',repair,sample(a,'rise').game,'x',0);

await change('shorter first step',walk,at('rise').left.axes,3,0);
await change('still at half stick',walk,at('adjusted').left.axes,3,.5);
await change('lost seven steps',walk,at('adjusted'),'n',14);
await change('different original pace',walk,sample(a,'adjusted').game,'pace','walk');
await change('moving start',walk,at('lights-out').game,'z',36);
await change('teleport',walk,at('middle').game,'x',50);
await change('yaw drift',walk,at('turn-45').rig,'yaw',0);
await change('cut short the turn',walk,at('turn-180').body,'look',0);
await change('edge not open',walk,at('stall').edge,'open',false);
await change('missed grip',walk,at('pull-grip').left.buttons,1,0);
await change('handle off arc',walk,at('pull-80').edge.handle,0,0);
await change('requested early',walk,at('pull-short').intent,'use',true);
await change('extra request',walk,at('pull-request'),'pulses',4);
await change('grip closed during wait',walk,at('pull-pending').left.buttons,1,1);
await change('not admitted',walk,at('pull-accepted').player,'gettingIn',false);

await change('prior node from draw',eye,early,'actor',early.after);
await change('raised sight range',eye,early,'lit',true);
await change('different stall node',eye,early,'stall',0);
await change('displaced previous read',eye,prior,'time',0);
await change('already knew hiding spot',eye,prior.actors[0],4,22);
await change('fabricated sighting',eye,now,'events',[{type:'found',who:'statue',hide:'H23',how:'saw you get in'}]);
await change('fabricated knowledge',eye,now.actors[0],4,22);
await change('walk before entry',inside,at('enter-stall-2').player,'gettingIn',false);
await change('instant jump into cover',inside,at('enter-stall-1').game,'z',39.1);
await change('curtain cleared too early',inside,at('enter-stall-3').veil,'cut',0);
await change('skipped hide',inside,beat(381.75),'events',[]);
await change('missing footstep',inside,beat(376.25),'sounds',[]);
await change('hid from a closer Statue',inside,tick(381.5).actors[0],3,early.after);
await change('invented pursuit',inside,tick(384).actors[0],2,'open');
await change('no shelter past the catch',inside,at('past-catch'),'shell',false);
await change('removed prior capture',inside,sample(a,'interruption').caught,'who','lamp');
await change('post-entry eye drift',end,at('sheltered').game,'eye',sample(b,'sheltered').game.eye);
await change('overwritten tap distance',end,at('report').tap.part,'far',sample(b,'report').tap.part.far);
await change('missed sensor',end,at('reset-done').faults[2],'fixedAt',-1);
await change('moved during wait',end,at('linger-12').game,'x',1);
await change('skipped tent entry',end,at('enter-tent-5').player,'hidden',null);
await change('lost chain cue',end,v.beats.at(-1),'sounds',[]);
await change('wrong dawn',end,v.final.result,'win',false);
await change('invented report',end,at('report'),'summaryLine','all clear');

const shot=v.shots[0];
await change('dropped stereo pair',photo,v,'shots',v.shots.slice(1));
await change('different draw step',photo,shot,'step',0);
await change('mask disabled',photo,shot.frames[1],'mask',false);
await change('drift in held eyes',photo,shot.frames[2].rig,'x',0);
await change('different RGB',photo,shot.frames[0].image,'rgb','f'.repeat(64));
await change('changed WebP',photo,shot.frames[0].image,'webp','0'.repeat(64));
for(const n of [-1,0,2,16,NaN])assert.throws(()=>variation(set,n),{code:'ERR_ASSERTION'});
eq(ids(),before);
receipt('read',path,await inspect(game,slow,win,dir),'Early VR audit');
console.log('R489 refusals',names.length,hash(names),JSON.stringify(names));
