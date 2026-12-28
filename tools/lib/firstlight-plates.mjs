// R797. Three title starts. The paired lenses are sampled at the
// recorded pose, without moving the player, replacing a prop or
// staging a creature. The two door pictures use the same fixed crop.
// node tools/lib/firstlight-plates.mjs labels
// node --max-old-space-size=3900 tools/lib/firstlight-plates.mjs write|read out/work/plates554
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {stereo,mark,short} from './matins-depth.mjs';
import {fixtures} from './firstlight-run.mjs';
import {take} from './firstlight-input.mjs';
import {verify} from './firstlight-check.mjs';

const eq=assert.deepStrictEqual;
export const renderer='Night 1, seed 19. Stereo depth at the guard’s lenses. Not museum lighting, camera video or a headset capture.';
export const spec=[
  [1776,'Pulling the office locker open and looking out after the sprint in stereo depth',[
    ['pull','Right grip   /   Full pull','Depth 2x   ·   34159',false],
    ['inside','Inside the office locker','Stereo depth   ·   34306',false]]],
  [1777,'Turning toward the Listener stand-in and getting caught inside the locker in stereo depth',[
    ['catch','Listener   /   Turned right','Stereo depth   ·   Catch starts',true],
    ['lunge','The lunge into the locker','Depth   ·   0.30 s into catch',true]]],
  [1778,'The front door chain at dawn after a short or full hold on Restart in stereo depth at 4x',[
    ['locked','Two repairs   /   Still locked','Depth 4x   ·   Dawn + 1.75 s',true],
    ['drop','Three repairs   /   Chain falls','Depth 4x   ·   Dawn + 1.75 s',false]]]
];
const takes=[
  ['run',[['34158'],['34159','pull','pull'],['34306','inside'],['43098'],['d105','drop','door'],['d180']]],
  ['turn',[['35869'],['35881'],['35895'],['c0','catch'],['c18','lunge'],['c84'],['c85']]],
  ['early',[['43098'],['d105','locked','door'],['d180']]]
];
const heads=d=>d.marks.map(m=>m.seen.head??0);
function compare(frames){
  const get=(k,m)=>frames.get(k+':'+m),run=m=>get('run',m),turn=m=>get('turn',m);
  for(const [k,spent] of [['34158',false],['34159',true]]){
    const d=run(k);
    eq(d.grip.slice(0,4),['H22','in',true,spent]);assert(Math.abs(d.grip[4]-(spent?200:199))<.001);
    for(const m of d.marks)assert(m.count['way edge']>0&&m.count['hand: right']>0);
  }
  const inside=run('34306');
  eq([inside.body,inside.dark,inside.grip],['hidden',0,['H22','out',false,false,0]]);
  assert(inside.marks.every(m=>m.count['way edge inside']>0));
  eq(turn('35869').marks.map(m=>m.visible),[0,0]);
  eq(turn('35881').marks.map(m=>m.visible),[433,0]);eq(heads(turn('35881')),[19,0]);
  eq(heads(turn('35895')),[36,0]);eq(heads(turn('c0')),[1875,1855]);
  eq(heads(turn('c18')),[27596,27618]);
  eq([turn('c18').elapsed/hz,turn('c84').dark,turn('c85').dark],[.3,0,1]);
  const clear=run('43098'),warning=get('early','43098');
  for(const d of [clear,warning]){
    const ok=d===clear;
    eq([d.body,d.clock,d.camera,d.screen,d.job[2]],['hidden','5:59 AM',4,ok?3:-1,!ok]);
    for(const m of d.marks){
      assert(m.count.tiles>0&&m.count.strip>0);
      eq([!!m.count.feed,!!m.count.warning],[ok,!ok]);
    }
  }
  const at=m=>[get('early',m),run(m)], [fixed,fall]=at('d105');
  for(const [a,b] of [at('43098'),at('d105'),at('d180')])
    for(const k of ['step','eyes','guard','hand','head','yaw','pitch','pad'])eq(a[k],b[k],k);
  eq(fixed.crop,fall.crop);
  for(const i of [0,1]){
    const box=d=>d.marks[i].bounds.lock;
    eq(box(fixed),box(get('early','d180')));
    assert(box(fixed)[1]<box(fall)[1]&&box(fall)[3]<box(run('d180'))[1]);
  }
}
async function replay(){
  const f=await fixtures(),make=await stereo(),frames=new Map(),images=new Map(),runs=[];
  for(const [key,rows] of takes){
    const measure=make(),wanted=new Map(rows.map(([m,...rest])=>[m,rest]));
    eq(wanted.size,rows.length);
    const obs=await verify(f,take(key),ctx=>{
      const m=mark(ctx);if(!wanted.has(m))return;
      const [name,crop]=wanted.get(m);wanted.delete(m);
      const view=measure(ctx,key,{pixels:!!name,crop}),d=view.notes;
      eq([d.hand,d.key,d.mark],['right',key,m]);frames.set(key+':'+m,d);
      console.log('Eyes',key,name??'-',JSON.stringify(short(d)));
      if(name){assert(!images.has(name));images.set(name,view);}
    });
    eq(wanted.size,0);runs.push(obs);
    console.log('Plate night',key,obs.full,hash(obs));
  }
  compare(frames);eq([frames.size,images.size],[16,6]);
  const proof=hash([...frames]),evidence={renderer,takes,runs,proof,views:frames.size};
  console.log('Measured',frames.size,images.size,proof,hash(evidence));
  return {images,evidence};
}
export function plates(op,dest='out/work/plates554'){
  if(op==='labels'){for(const s of spec)console.log('Labels',s[0],labels(s).length);return;}
  return assemble(op,dest,spec,replay);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
