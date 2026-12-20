// R486: mutation tests work on a loaded recording in memory. Each
// rejection needs a specific failed assertion, not a missing file or
// a different recording hash. Restore and re-run the positive tests.
// node tools/lib/watch-xr-test.mjs GAME R484 R485-prefix PREFIX REPORT
import assert from 'node:assert/strict';
import {digest} from './locker-night.mjs';
import {receipt} from './inset-saved.mjs';
import {sample} from './second-xr-replay.mjs';
import {loadVisit} from './stall-xr-pixels.mjs';
import {bar,contrast,controls,inspect,match,verifyMotion,pictures,combined,patrol,follow} from './watch-xr-check.mjs';

const eq=assert.deepEqual,[game,base,previous,root,file,...extra]=process.argv.slice(2);
eq(extra,[]);
const report=await inspect(game,base,previous,root);
receipt('read',file,report,'Watch VR audit');
const control=controls(game,base,previous),refused=[],old=['loss','low','dark'];
const hashes=()=>old.map(k=>digest(control[k].v)),before=hashes();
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

// Two 16-pixel eyes side by side: vary the number of bright cells
// independently of their mean. Keep the right half dark. Separately
// check for rounding before summing and changes in just one channel.
eq(bar,{width:4,cells:12,mean:16,change:12});
const n=16,empty=Buffer.alloc(6*n*n),pair=Buffer.from(empty);
function block(eye,k,channels){
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){
    const col=eye*n+(k%4)*4+x,row=Math.floor(k/4)*4+y;
    pair.set(channels,3*(row*2*n+col));
  }
}
const scan=eye=>contrast(pair,empty,n,eye);
for(let i=0;i<11;i++)block(0,i,[16,16,16]);
eq(scan(0),{count:11,mean:16,peak:16,over:false});
block(0,11,[16,16,16]);eq(scan(0),{count:12,mean:16,peak:16,over:true});
block(0,11,[15,15,15]);eq(scan(0),{count:12,mean:15.9,peak:16,over:false});
eq(scan(1),{count:0,mean:0,peak:0,over:false});
block(1,0,[0,0,150]);eq(scan(1),{count:0,mean:0,peak:10.8,over:false});
block(1,0,[0,150,0]);eq(scan(1),{count:1,mean:107.3,peak:107.3,over:false});
eq(scan(1),contrast(empty,pair,n,1));
await fails('extra eye',()=>scan(2));
await fails('short stereo buffer',()=>contrast(pair.subarray(1),empty,n,0));
await fails('partial cells',()=>contrast(Buffer.alloc(54),Buffer.alloc(54),3,0));

for(const mode of ['near','watch']){
  const previous=control[mode==='near'?'low':'dark'];
  const {v,dir}=loadVisit(game,previous,root+'-'+mode,mode,{caughtInCover:mode==='near'});
  const original=digest(v),result=report[mode],at=k=>sample(v,k);
  const opening=()=>match(v,previous),motion=()=>verifyMotion(v,control.loss);
  const photo=()=>pictures(v,dir);
  const test=(name,...args)=>alter(mode+' '+name,...args);
  const s=v.shots[0],[first,omit,restored]=s.frames;
  await test('wrong starting tape',opening,v.opening,'record',control.loss.record);
  await test('earlier input changed',opening,at('sink').left.axes,3,.875);
  await test('wrong sink position',opening,at('sink').game,'z',-19);
  await test('lost controller',motion,at('start').wish,'hands',1);
  await test('guard jumped',motion,at('middle').game,'x',-5);
  await test('unearned fix',motion,v.beats.find(b=>b.input.fix===1).jobs[1],'prog',-1);
  await test('no longer hidden',motion,v.final.player,'hidden',null);
  await test('no comparison',photo,s,'frames',[first]);
  await test('mismatched draw step',photo,s,'step',s.step+1);
  await test('different viewing direction',photo,omit.rig,'yaw',-8);
  await test('one eye twice',photo,first,'gl',[first.gl[0],first.gl[0]]);
  await test('zero omitted pieces',photo,s,'parts',0);
  await test('wrong figure mask',photo,omit,'mask',false);
  await test('replacement pixels',photo,first.image,'rgb','0'.repeat(64));
  await test('restore moved to next frame',photo,restored,'frame',restored.frame+1);
  await test('light changed with omission',photo,omit.torch,'on',!first.torch.on);
  await test('missing view',photo,v,'shots',v.shots.slice(1));
  if(mode==='near'){
    const check=()=>combined(v,control);
    await test('tap not released',check,at('tap-release').tap.part,'held',true);
    await test('still lit',check,at('lights-out').game,'torch',true);
    await test('no stand click',check,at('rise').right.buttons,3,0);
    await test('no backward steps',check,at('adjusted').left.axes,3,0);
    await test('unearned standing height',check,at('adjusted').body,'eye',1);
    await test('turn in opposite direction',check,at('turn-90').right.axes,2,-1);
    await test('grip not closed',check,at('pull-grip').left.buttons,1,0);
    await test('missed arc',check,at('pull-short').edge.handle,0,-5);
    await test('entered early',check,at('pull-short'),'pulses',3);
    await test('entry without sensor',check,at('pull-request'),'last',null);
    await test('missing stall entry',check,at('sheltered').player,'hidden',null);
    await test('lost shell',check,at('sheltered'),'shell',false);
    await test('unwitnessed entry',check,v.beats.find(b=>b.t===382).events[0],'how','unseen');
    await test('exit countdown restarted',check,v.beats.find(b=>b.t===382.5),'exit',.25);
    await test('stale exit countdown changed',check,v.beats.find(b=>b.t===383.5),'exit',-1);
    await test('lost hunt',motion,v.beats.find(b=>b.t===382),'events',[]);
    await test('evaded capture',check,v.beats.at(-1),'events',[]);
    await test('moved on the last hold',check,at('interruption').left.axes,3,.5);
    await test('released from cover',check,at('interruption').player,'hidden',null);
    await test('wrong animation step',motion,at('interruption').catch,'steps',29);
    await test('wrong end time',check,v.stop,'t',382);
    await test('catch shown as win',check,v.final.result,'win',true);
    eq(check(),result.route);
  }else{
    const sight=()=>patrol(v,previous,result.pixels),check=()=>follow(v,result.pixels);
    const mid=at('watch-23296'),r=at('armour-feed');
    const screen=result.pixels.photos.find(p=>p.label==='armour-feed');
    await test('patrol omitted from tests',sight,result.pixels.photos[0],'compare',false);
    await test('tablet counted as a patrol test',check,screen,'compare',true);
    await test('tablet recorded without screen',photo,r,'tablet',false);
    await test('different tablet repeat',photo,v.shots.find(s=>s.label===r.label).frames[2].image,'raw','0'.repeat(64));
    await test('extra movement in a neutral hold',opening,at('watch-23291').left.axes,3,1);
    await test('moved endpoint',opening,mid.game,'steps',23297);
    await test('lit during patrol',sight,mid.actors[0],'lit',true);
    await test('chase instead of patrol',sight,mid.actors[0],'mode','chase');
    await test('moved hiding place',sight,mid.rig,'x',50);
    await test('no opening',sight,mid.hide,'byBand',false);
    await test('missing projection',sight,mid.rays,0,[0,0]);
    await test('substitute a nearby sample',sight,result.pixels.photos[12],'step',23235);
    await test('false sensor alert',check,v.beats.find(x=>x.jobs.length===3).jobs[2],'code','J7');
    await test('alarm did not sound',check,v.beats.find(x=>x.jobs.length===3),'sounds',[]);
    await test('left the stall',check,at('alert-now').player,'hidden',null);
    await test('no X press',check,at('raise-third').left.buttons,4,0);
    await test('no first camera press',motion,at('next-hall').left.buttons,5,0);
    await test('held Y instead of a second press',motion,at('hall-feed').left.buttons,5,1);
    await test('invented camera change',check,at('next-armour').intent,'cam',-1);
    await test('wrong camera number',check,r.tabletWords,'camera',2);
    await test('wrong fault location',check,r.tabletWords.lines,1,'Broken: Motion sensor (Lobby)');
    await test('right eye outside the frustum',check,r.tabletEyes[1],'worst',1.01);
    await test('missing tablet attachment',check,r,'attached',false);
    await test('tablet still up at the end',check,at('ready').game,'tablet',true);
    await test('credited repair in hiding',check,v.final.faults[2],'worked',1);
    eq(sight(),result.route.patrol);eq(check(),result.route.alert);
  }
  eq(digest(v),original);
  eq(opening(),result.opening);eq(motion(),result.run);eq(await photo(),result.pixels);
}
eq(hashes(),before);
receipt('read',file,report,'Watch VR audit');
console.log('R486 refusals',refused.length,digest(refused),JSON.stringify(refused));
