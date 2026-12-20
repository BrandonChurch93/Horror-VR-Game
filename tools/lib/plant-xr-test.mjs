// R482. A good-looking pair is not proof of a grip or a successful
// entry. Alter a single observation in memory, require its own check
// to object and put it back. Never edit a capture or restart a page.
// node tools/lib/plant-xr-test.mjs GAME REPORT VISIT [APPROACH]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {local,receipt} from './inset-saved.mjs';
import {digest} from './locker-night.mjs';
import {inspect,checks,controls} from './plant-xr-check.mjs';
import {loadVisit,common,replay,pairs,verifyShot} from './plant-xr-replay.mjs';

const [game,report,visit,approach,...extra]=process.argv.slice(2);
const eq=assert.deepEqual;
eq(extra,[]);local(report,visit);if(approach)local(approach);
const audit=await inspect(game,visit,approach);
receipt('read',report,audit,'Plant XR');
const full=loadVisit(game,visit),{v,plan}=full;
const first=approach?loadVisit(game,approach).v:null;
const row=(label,o=v)=>o.rows.find(r=>r.label===label);
const beat=label=>v.beats[row(label).rule-1];
const shot=label=>v.shots.find(s=>s.label===label);
const trace=()=>checks.trace(v,plan),lever=()=>checks.lever(v,plan);
const tablet=()=>checks.tablet(v,plan),cover=()=>checks.cover(v,plan);
const night=()=>replay(v),eyes=()=>pairs(v,visit),together=()=>common(v,first);
const refused=[],initial=digest([v,first]);
async function unchanged(){
  eq(digest([v,first]),initial);
  for(const [key,test] of Object.entries(controls(v,plan)))eq(test,audit[key]);
  eq(night(),audit.full.night);eq(await eyes(),audit.full.photos);
  if(first){
    eq(together(),audit.first.prefix);eq(replay(first),audit.first.night);
    eq(await pairs(first,approach),audit.first.photos);
  }
}
async function refuse(name,test,obj,key,value){
  assert(Object.hasOwn(obj,key)&&!refused.includes(name),name);
  const saved=obj[key];assert.notDeepEqual(saved,value,name);
  try{
    obj[key]=value;
    await assert.rejects(async()=>test(),{code:'ERR_ASSERTION'},name);
    refused.push(name);
  }finally{obj[key]=saved;}
}
await unchanged();
await refuse('interrupted night passed as complete',()=>controls(v,plan),v,'stop',{reason:'caught'});
await refuse('no start press',trace,row('start').right.buttons,0,0);
await refuse('other stick direction',trace,row('hall').left.axes,3,1);
await refuse('skipped turn',trace,row('cabinet').right.axes,2,0);
await refuse('head moved to wall',trace,row('at-wall').head,0,.25);
await refuse('tablet left closed',trace,row('open-tablet').left.buttons,4,0);
await refuse('false footstep',night,beat('watch').input,'pace','run');
await refuse('guard jumped',night,beat('hall'),'x',beat('hall').x+1);
await refuse('skipped rule',night,beat('still'),'rule',0);
await refuse('actor moved',night,beat('still').awake[0].pos,0,0);
await refuse('false pursuit',night,beat('still').awake[0],'mode','hunt');
await refuse('alert raised elsewhere',tablet,row('alert').tabletWords.jobs[0],'code','J4');
await refuse('stale tablet',tablet,row('cleared').tabletWords.lines,1,row('alert').tabletWords.lines[1]);
await refuse('tablet behind right eye',tablet,row('alert').tabletEyes[1],'front',false);
await refuse('second handle',lever,row('still').piece,'drawn',true);
await refuse('wrong room mesh',lever,row('rest').piece.part,'body','breaker_lever');
await refuse('still hand drift',lever,row('still').left.pos,1,row('still').left.pos[1]+.02);
await refuse('progress while stalled',lever,row('still').fault,'worked',.5);
await refuse('missed release',lever,row('let-go').piece.part,'held',true);
await refuse('kept squeeze after release',trace,row('let-go').left.buttons,1,1);
await refuse('no second grip',lever,row('retake').piece.part,'takes',1);
await refuse('right light aimed away',lever,row('lift').intent.beam.dir,1,-1);
await refuse('lift instruction clipped',lever,row('lift').inside[1],'whole',false);
await refuse('lever did not rise',lever,row('lift').piece.part.handle,1,row('rest').piece.part.handle[1]);
await refuse('false early repair',night,beat('still').jobs[0],'fixedAt',beat('still').t);
const fixed=v.beats.find(b=>b.events.some(e=>e.type==='fixed'));
await refuse('green without the repair event',lever,fixed,'events',[]);
await refuse('no offer',cover,row('offer').edge,'open',false);
await refuse('short pull caused entry',cover,row('short'),'pulses',1);
await refuse('feet supplied the slide',cover,row('slide-160').game,'x',row('slide-160').game.x-.16);
await refuse('handle went past the stop',cover,row('request').edge,'d',.202);
await refuse('second request',cover,row('outside'),'pulses',2);
await refuse('grip still down',cover,row('outside').left.buttons,1,1);
await refuse('hidden on request',cover,row('request').player,'hidden','H7');
await refuse('wrong hiding place',cover,beat('reply').input,'hide',0);
await refuse('entry shortened',cover,row('in-3').player,'gettingIn',false);
await refuse('turn exposed',cover,row('reply').veil,'cut',0);
await refuse('light left on',cover,v.beats.at(-1).input,'flash',true);
await refuse('prompt off the left edge',cover,row('inside').inside[0].across,0,-.01);
await refuse('view still fading',cover,row('inside').veil,'cut',.01);
await refuse('wrong viewpoint',eyes,shot('warning').head,'pitch',0);
const inside=shot('inside');
await refuse('repeated left buffer',()=>verifyShot(visit,inside),inside.gl,1,inside.gl[0]);
await refuse('replaced stereo photograph',()=>verifyShot(visit,inside),inside.image,'rgb',shot('short').image.rgb);
const other=read(join(visit,'offer.webp'));
await assert.rejects(verifyShot(visit,inside,other),{code:'ERR_ASSERTION'});
refused.push('different image file');
if(first){
  await refuse('different approach command',together,row('hall',first).left.axes,3,1);
  await refuse('different approach rule',together,first.beats.at(-1).input,'hide',6);
  await refuse('different reason for stopping',together,first.stop,'reason','missed grip');
}
await unchanged();
console.log('R482 refusals',refused.length,digest(refused),JSON.stringify(refused));
