// R485. Negative checks mutate one copy in memory. None of them can
// pass just because the receipt hash changed, or a file is missing.
// node tools/lib/stall-xr-test.mjs GAME CONTROL PREFIX REPORT
import assert from 'node:assert/strict';
import {digest} from './locker-night.mjs';
import {receipt} from './inset-saved.mjs';
import {sample} from './second-xr-replay.mjs';
import {loadVisit,measure,compareEye} from './stall-xr-pixels.mjs';
import {inspect,source,prefix,replay,shelter,low,encounter,proof,sameView} from './stall-xr-check.mjs';

const [game,base,root,file,...extra]=process.argv.slice(2),eq=assert.deepEqual;
eq(extra,[]);
const report=await inspect(game,base,root);
receipt('read',file,report,'Stall VR audit');
const control=source(game,base),before=digest(control.v),refused=[];
async function fails(name,act){
  assert(!refused.includes(name));
  await assert.rejects(async()=>act(),{code:'ERR_ASSERTION'},name);
  refused.push(name);
}
async function alter(name,act,obj,k,bad){
  assert(Object.hasOwn(obj,k),name);
  const prev=obj[k];
  assert.notDeepEqual(prev,bad,name);
  try{obj[k]=bad;await fails(name,act);}
  finally{obj[k]=prev;}
}

// Two 3-by-3 eyes. The last pixel on the left differs by exactly
// three levels per channel; the first on the right differs by four.
// Neither can leak into its neighbour. The unmarked blue change has
// an off-setting red change and must not count as a brightness change.
const w=3,blank=Buffer.alloc(6*w*w,50),pair=Buffer.from(blank);
pair.fill(53,6,9);pair.fill(54,9,12);pair[36]=75;pair[38]=25;
const count=e=>[e.box,e.changed,e.strong,e.projected,e.inside,e.headStrong,e.peakSum];
eq(count(compareEye(pair,blank,w,0,[[2,1]])),[[0,0,2,2],2,0,1,1,0,9]);
eq(count(compareEye(pair,blank,w,1,[[0,1]])),[[0,0,0,0],1,1,1,1,1,12]);
eq(count(compareEye(blank,blank,w,1,[[3,2]])),[null,0,0,2,0,0,0]);
await fails('overlapping head runs',()=>compareEye(pair,blank,w,0,[[1,3],[3,3]]));
await fails('head beyond view',()=>compareEye(pair,blank,w,1,[[8,2]]));
await fails('truncated second eye',()=>compareEye(pair.subarray(1),blank,w,1,[]));
const earlier=report.dark.sample.doorway,later=report.late.sample.doorway;
const compareTurn=()=>sameView(earlier,later);
await alter('head turned farther in one visit',compareTurn,earlier.pose.rig,'yaw',-90);
await alter('different glove in one visit',compareTurn,later.pose.left.pos,1,0);
await alter('missing figure on the earlier turn',compareTurn,earlier.inside,0,0);
await alter('hunt claimed on both turns',compareTurn,earlier,'mode','chase');
eq(compareTurn(),report.doorway);
for(const mode of ['dark','low','late']){
  const dir=root+'-'+mode,{v}=loadVisit(game,control,dir,mode);
  const original=digest(v),result=report[mode],at=k=>sample(v,k);
  const shot=k=>v.shots.find(q=>q.label===k);
  const act=()=>({dark:shelter,low,late:encounter})[mode](v,control);
  const opening=()=>prefix(v,control.v),motion=()=>replay(v,control);
  const photo=()=>measure(v,dir),check=()=>proof(v,mode,result.pixels,result.run);
  const test=(name,...args)=>alter(mode+' '+name,...args);
  const first=v.shots[0],frame=first.frames[0];
  await test('wrong input at the sink',opening,at('sink').left.axes,3,.875);
  await test('lost hand',motion,at('start').wish,'hands',1);
  await test('jump at the basin',motion,at('basin').game,'z',-9);
  await test('unearned fix',motion,v.beats.find(b=>b.input.fix===1).jobs[1],'prog',-1);
  await test('missing part of the pair',photo,frame,'gl',frame.gl.slice(0,1));
  await test('photograph on a later step',photo,first,'step',first.step+1);
  await test('same eye twice',photo,frame,'gl',[frame.gl[0],frame.gl[0]]);
  await test('wrong part count',photo,first,'parts',0);
  await test('restored on a different frame',photo,first.frames[2],'frame',frame.frame+4);
  await test('changed rig during comparison',photo,first.frames[1].rig,'yaw',-817);
  await test('extra movement between frames',photo,first.frames[1].head,'z',0);
  await test('lamp off in just the mask',photo,first.frames[1].torch,'on',!frame.torch.on);
  await test('different normal pixels',photo,frame.image,'rgb','0'.repeat(64));
  await test('remove two passes',photo,first,'frames',[frame]);
  if(mode!=='low'){
    const {pass,offered}=result.route.offer;
    const row=p=>v.rows.find(r=>r.game.steps===p.step);
    await test('premature protection on approach',act,row(pass).player,'hidden','H23');
    await test('missing offer after repair',act,row(offered),'prompt',null);
    await test('grip invented by the offer',act,row(offered).edge,'held',true);
  }
  if(mode==='dark'){
    await test('light kept on',act,at('lights-out').game,'torch',true);
    await test('sprint in place of walk',act,at('middle').game,'pace','run');
    await test('extra stick turn',act,at('turn-45').right.axes,2,-1);
    await test('stall at another spot',act,at('approach').game,'z',42);
    await test('free entry',act,at('pull-grip').left.buttons,1,0);
    await test('early pulse',act,at('pull-short'),'pulses',3);
    await test('invented handle',act,at('pull-short').edge.handle,0,0);
    await test('missing sensor',act,at('pull-request'),'last',null);
    await test('accepted before the tick',act,at('pull-accepted').game,'steps',at('pull-request').game.steps);
    await test('prompt mistaken for hiding',act,at('sheltered').player,'hidden',null);
    await test('loss while waiting',act,v.final,'over',true);
    await test('omitted hiding event',act,v.beats.flatMap(b=>b.events).find(e=>e.type==='hide'&&e.hide==='H23'),'hide','H7');
    await test('another stall on the last frame',act,at('stay').game,'hidden',0);
    const mid=v.rows.find(r=>r.game.steps===23296);
    await test('missing projection during patrol',act,mid.rays,0,[0,0]);
    await test('projection passed off as a capture',act,shot('waiting'),'index',v.rows.indexOf(mid));
  }else if(mode==='low'){
    const click=v.rows[v.rows.indexOf(at('sink'))+1];
    eq(click.label,'lower');
    await test('no crouch click',act,click.right.buttons,3,0);
    await test('mistake the tablet for the crouch',act,click,'label','tablet-down');
    await test('duplicate click in the opening',act,at('start').right.buttons,3,1);
    await test('press held',act,at('closer').right.buttons,3,1);
    await test('no step forward',act,at('closer').left.axes,3,0);
    await test('invented eye height',act,at('tap-grip').body,'eye',1.62);
    await test('unmoved hand',act,at('wrist').left,'rot',[0,0,0,1]);
    await test('false reach',act,at('tap-grip').raw,2,0);
    await test('unreleased handle',act,at('tap-release').tap.part,'held',true);
    await test('missing work tick',act,v.beats.find(b=>b.input.fix===1).input,'fix',-1);
    await test('stale alert',act,at('list-empty').tabletWords,'sheet','Broken: Tap (Restrooms)');
    await test('extra shift in one tablet eye',act,at('list-empty').tabletEyes[1],'worst',.8);
  }else{
    await test('hidden button in a split',opening,at('grid-clear').left.buttons,1,1);
    await test('changed controls after last step',opening,at('lunge-23').left.axes,3,0);
    await test('extra step of motion',act,at('lunge-1').game,'steps',22937);
    await test('grip after the catch',act,at('lunge-23').left.buttons,1,1);
    await test('false lock at the door',act,at('toward-door').edge,'held',true);
    await test('fictitious hiding place',act,at('lunge-2').player,'hidden','H23');
    await test('turn light left off',act,at('toward-stalls').actors[0],'lit',false);
    await test('stale head',act,at('lunge-48').catch.head,1,92);
    await test('false pitch',act,at('lunge-48').catch.aim,'pitch',1);
    await test('flicker confused with black',act,at('lunge-23').caught,'black',true);
    await test('lamp on between flashes',act,at('lunge-23').torch,'on',true);
    await test('early cut to black',act,at('lunge-84').caught,'black',true);
    await test('lost cut',act,at('lunge-85').veil,'dark',0);
    await test('premature title',act,at('lunge-179'),'phase','title');
    await test('wrong score on the title',act,at('report').reports[0],'line','No repairs');
    await test('erase loss',act,v.final.result,'win',true);
    const q=k=>result.pixels.photos.find(x=>x.label===k);
    await test('one eye misses the turned head',check,q('toward-stalls').eyes[1],'inside',0);
    await test('a trace left in one eye at the door',check,q('toward-door').eyes[0],'changed',1);
    await test('no head at end of lunge',check,q('lunge-84').eyes[0],'inside',0);
    await test('earlier black picture',check,q('lunge-23'),'black',true);
    const diff=v.shots.find(s=>s.frames[1]?.image.webp);
    await test('wrong omitted pixels',photo,diff.frames[1].image,'webp','f'.repeat(64));
    await test('head mask outside image',photo,shot('toward-stalls').head,1,[[v.eye*v.eye,1]]);
  }
  eq(digest(v),original);
  eq(opening(),result.common);eq(motion(),result.run);eq(act(),result.route);
  eq(await photo(),result.pixels);eq(check(),result.sample);
}
eq(digest(control.v),before);
receipt('read',file,report,'Stall VR audit');
console.log('R485 refusals',refused.length,digest(refused),JSON.stringify(refused));
