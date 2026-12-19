// Fast R454 screen: same posed fingers, wrists and guard, no new browser
// visit required. Run this on a reviewed local copy of a proposed module
// before running the two settings, both hands and the full signal audit.
// node tools/lib/inset-fit.mjs CHECKOUT WALL_REPORT SKIN_PREFIX SOURCE SHA [fixture|opposite]
// Default: exit 1 for an unsafe or unresolved wood path. "fixture" is an
// expected-failure regression on the exact 290d test piece, not a release.
// "opposite" adds a hypothetical mirrored vertical translation and exits
// nonzero if that separate motion fails, even on a clean recorded path.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {mounted} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {plan,visit} from './pa-check.mjs';
import {rebuild} from './inset-room.mjs';
import {compareReadings} from './inset-record.mjs';
import {assess} from './inset-clearance.mjs';
import {clearanceNotes,woodScreen,opposite} from './inset-envelope.mjs';

const [dir,base,prefix,path,pin,mode,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,fixture=mode==='fixture',home=resolve('out/work');
assert((!mode||fixture||mode==='opposite')&&!extra.length);
for(const f of [dir,base,prefix,path])eq(dirname(resolve(f)),home);
assert(/^[a-f0-9]{64}$/.test(pin));
if(fixture){
  eq(pin,'eff99f02277df9078e0985b5486c79b14d9a0629e2af6c89e2004bcc2e8e7505');
  eq(sha(read(new URL('./fixtures/pa-290d/hatch.js',import.meta.url))),pin);
}
const bytes=read(base),wall=JSON.parse(bytes),p=await plan(dir,mounted),visits={};
eq([wall.game,wall.tree,wall.totals.sessions],[mounted.game,mounted.tree,9]);
try{
  const t=await rebuild(p,path,pin);
  for(const key of ['quest','left','right']){
    const m=wall.visits['new-'+key];eq(dirname(resolve(m.dir)),home);
    const old=await visit(m.dir,p,key);eq(old.metadata,m);
    if(key==='quest')visits[key]=old;
    else{
      const v=await visit(prefix+'-'+key,p,key);
      compareReadings(old,v);visits[key]=v;
    }
  }
  const measured=assess(p,t,visits);
  const corners=Object.fromEntries(['left','right'].map(k=>
    [k,clearanceNotes(t,visits[k].a,measured.hands[k])]));
  const {held,other}=woodScreen(measured,corners);
  console.log('WOOD ONLY',JSON.stringify({held,other}));
  console.log('FIT RECORD',digest([t.summary,measured,corners,{held,other}]));
  if(fixture){
    eq([t.summary.moving,measured.parts.bar],[132,28]);
    eq(held,['left 2897 board','left 3047 board','left cross path','left reverse path',
      'right 2897 board','right cross path']);
    eq([other.left.plate,other.right.plate,other.forced],[8,8,'pierced']);
    eq([measured.control.forced.length,measured.control.forced[0],measured.control.forced.at(-1)],
      [121,23.5,53.5]);
    for(const [side,move,n] of [['left','cross',72],['left','reverse',22],['right','cross',99],['right','reverse',0]]){
      const v=corners[side][move];
      eq(Object.values(v.hits).reduce((a,b)=>a+b,0),n);
      eq(Boolean(v.witness),n>0);
    }
    console.log('REPRODUCED 290d HOLD');
  }else if(mode==='opposite'){
    let failed=false;
    for(const key of ['left','right']){
      const probe=opposite(t,visits[key].a),{predictedDown:v}=probe;
      eq(probe.observedUp.hits,corners[key].cross.hits);
      console.log('SYNTHETIC DOWN',key,JSON.stringify(probe));
      if(v.path!=='separated'||v.frame!=='separated'||!(v.gapMm>0))failed=true;
    }
    if(failed||held.length){
      console.error('HOLD: recorded or synthetic wood path');process.exitCode=1;
    }else console.log('WOOD SCREEN ONLY: recorded and synthetic vertical checks clear');
  }else if(held.length){
    console.error('HOLD: resolve wood before pictures');process.exitCode=1;
  }else console.log('WOOD SCREEN ONLY: check the other contacts, pictures and cost separately');
}finally{p.m.pkg.site.clean();}
