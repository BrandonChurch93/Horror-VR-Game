// R810. The tablet face, lever and indicator have their own depth IDs.
// Inspection colours only. No text, camera feed, lighting or fade.
// node --max-old-space-size=3900 tools/afterlight-views.mjs labels
// node --max-old-space-size=3900 tools/afterlight-views.mjs write|check out/work/afterlight567
import assert from 'node:assert/strict';
import {plates} from './crossfire-views.mjs';
import {fixtures,visit} from './afterlight-depth.mjs';
const eq=assert.deepStrictEqual;
const spec=[
  [1802,'Lowering the tablet and the Lamplighter catch at the trolley in stereo depth',[
    ['18720','Tablet covers the head','Stereo depth   ·   Step 18720',true],
    ['18721','Tablet lowering   /   Head clear','Stereo depth   ·   Step 18721',false],
    ['c0','Lamplighter catches the guard','Stereo depth   ·   314.75 s',true]]],
  [1803,'The Listener slipping behind the corridor wall and lunging after the sprint in stereo depth',[
    ['20026','Turning   /   Listener at the corner','Stereo depth   ·   Step 20026',false],
    ['20038','Behind the wall','Stereo depth   ·   Step 20038',true],
    ['c9','Head back in both eyes','Stereo depth   ·   Contact +9',false]]],
  [1804,'The Listener interrupting the left hand lift at the breaker in stereo depth',[
    ['20970','Lifting the breaker   /   Early run','Stereo depth   ·   Step 20970',false],
    ['c12','Listener behind the glove','Stereo depth   ·   Contact +12',true],
    ['c18','Listener   /   Repair cut short','Stereo depth   ·   Contact +18',true]]],
  [1805,'Power restored after a later sprint click and the tablet back up in stereo depth',[
    ['20970','Sprint click one step later','Stereo depth   ·   Step 20970',false],
    ['21136','Power restored   /   Green light','Stereo depth   ·   352.25 s',false],
    ['21417','Checking the tablet again','Stereo depth   ·   Step 21417',false]]]
];
const takes=[
  ['glare','33123e62303ab18d770333981a1c449facaed0cbd67cf0ec225287209507528f'],
  ['sprint','2af8ca68c9fc911ff9761cb04b30677acfd49812564c85080a572182b3c21963'],
  ['edge','2b44d3c0b60fc4d1231d87bbfc225f7abf65844197c9907a85a407a194d08b72'],
  ['late','ef3ad365be079997f5894633bf5c7451fb6f083561cfd3af1c7451f6e8a19456']
];

function confirm(key,frames){
  const [a,b,c]=frames;
  const pair=(d,f)=>d.marks.map(f);
  const heads=role=>frames.map(d=>pair(d,m=>m[role].head[2]));
  const count=(d,k)=>pair(d,m=>m.count[k]??0);
  const blocked=(d,who,k)=>pair(d,m=>m[who].headBlocks[k]??0);
  const contact=(d,at,t,age)=>eq([d.phase,d.step,d.time,d.age,d.shell],['caught',at,t,age,false]);
  if(key==='glare'){
    eq([a.shell,b.shell,a.body,b.body],[true,true,'hidden','hidden']);
    eq(blocked(a,'lamp','feed'),[56,58]);
    eq(heads('lamp'),[[0,0],[56,54],[11016,7104]]);
    contact(c,18886,314.75,0);
  }else if(key==='sprint'){
    eq([a.pace,b.pace,c.pace,a.dark,b.dark],['still','still','run',0,0]);
    eq(a.guard,b.guard);
    assert(Math.abs((b.heading[0]-a.heading[0])*180/Math.PI-18)<1e-8);
    eq(blocked(a,'listener','corridor_plaster'),[2820,2645]);
    eq(blocked(b,'listener','corridor_plaster'),[3309,3216]);
    eq(pair(b,m=>m.listener.shown),[0,0]);
    eq(heads('listener'),[[16,107],[0,0],[1375,4137]]);
    contact(c,20251,337.5,9);
  }else{
    eq([a.step,a.phase,a.time],[20970,'night',349.25]);
    eq(count(a,'hand: left'),[421,432]);
    if(key==='edge'){
      eq(count(a,'dim'),[1422,1444]);
      eq(count(a,'lever'),[3608,3665]);
      contact(b,20971,349.5,12);contact(c,20971,349.5,18);
      eq(blocked(b,'listener','hand: left'),[354,465]);
      eq(blocked(b,'listener','lever'),[352,322]);
      eq(heads('listener'),[[0,0],[417,332],[159484,160237]]);
      eq(count(b,'red'),[1422,1444]);
    }else{
      eq(key,'late');
      eq(count(a,'dim'),[1294,1315]);
      eq(count(a,'lever'),[3577,3642]);
      eq([b.phase,b.time,c.phase],['night',352.25,'night']);
      eq(count(b,'lever'),[4087,3202]);eq(count(b,'green'),[1294,1315]);
      eq(count(c,'feed'),[37040,38113]);eq(count(c,'tiles'),[5255,5406]);
      eq(count(c,'green'),[0,0]);
    }
  }
}
await plates(spec,takes,fixtures,visit,confirm);
