// R774. Three sequences from four continuous Night 1 recordings. Read
// replays the pictures through the device and the independent comparison.
// node tools/lib/matins-plates.mjs labels
// node tools/lib/matins-plates.mjs write|read|delivered out/work/plates531
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {stereo,mark,short} from './matins-depth.mjs';
import {lab,play} from './matins-room.mjs';
import {take} from './matins-input.mjs';
import {check,verify} from './matins-check.mjs';

const eq=assert.deepStrictEqual;
export const renderer='Seed 19. Stereo depth from the game, not museum lighting, camera pixels or headset footage.';
export const spec=[
  [1714,'Looking back at the Listener stand-in on the same sprint and the catch in stereo depth',[
    ['ahead','Sprint   /   Facing the locker','Stereo depth   ·   41955',true],
    ['turn','Same step   /   Looking back','Stereo depth   ·   41955',false],
    ['rush','First run   /   Listener lunge','Depth   ·   0.30 s into catch',true]]],
  [1715,'Sneaking past the Listener stand-in and pulling the office locker open in stereo depth',[
    ['quiet','Sneak   /   Listener on patrol','Stereo depth   ·   41955',false],
    ['pull','Left glove   /   Full pull','Depth 2x   ·   42454',false],
    ['slot','Inside the office locker','Stereo depth   ·   42601',false]]],
  [1716,'The front door chain after two or three repairs and the lock sinking into the floor in stereo depth at 4x',[
    ['shut','Two repairs   /   Still locked','Depth 4x   ·   Dawn + 3 s',true],
    ['fall','Three repairs   /   Chain falls','Depth 4x   ·   Dawn + 1.75 s',false],
    ['floor','Lock partly below the floor','Depth 4x   ·   Dawn + 3 s',true]]]
];
// The control rows measure the dark cut and tablet without drawing a
// fake camera image. A visual made from the geometry cannot show either.
const takes=[
  ['late',[['41955','ahead'],['c0'],['c6'],['c7'],['c8'],['c9'],['c10'],['c11'],['c12'],['c18','rush'],['c84'],['c85']]],
  ['back',[['41935'],['41945'],['41955','turn'],['c0']]],
  ['escape',[['41955','quiet'],['42453'],['42454','pull','pull'],['42541'],['42601','slot'],['43098'],['d105','fall','door'],['d180','floor','door']]],
  ['dark',[['43098'],['d180','shut','door']]]
];
const heads=d=>d.marks.map(m=>m.seen.head??0);
function compare(frames,runs){
  const get=(k,m)=>frames.get(k+':'+m),late=m=>get('late',m),back=m=>get('back',m);
  const a=late('41955'),b=back('41955'),q=get('escape','41955');
  for(const k of ['hand','step','time','actor','guard','distance','mode','job','pose','pad'])eq(a[k],b[k],k);
  assert.notEqual(a.eyes,b.eyes);
  eq([a.mode,a.distance,q.mode,q.distance],['hunt',1.011299,'patrol',4.87921]);
  eq(a.time,q.time);assert.notDeepEqual(a.guard,q.guard);
  for(const u of [a,late('c0'),late('c6')])eq(u.marks.map(m=>m.projected),[0,0]);
  eq(heads(back('41935')),[0,0]);eq(heads(back('41945')),[5213,5168]);
  eq(heads(b),[3027,3119]);eq(heads(late('c18')),[152690,152727]);
  eq([late('c18').elapsed/hz,late('c84').dark,late('c85').dark],[.3,0,1]);
  eq(heads(q),[178,177]);
  for(const [k,v] of [['42453',false],['42454',true]]){
    const f=get('escape',k);eq(f.grip.slice(0,4),['H22','in',true,v]);
    assert(Math.abs(f.grip[4]-(v?200:199))<.001);
    assert(f.marks.every(m=>m.count['way edge']>0&&m.count['hand: left']>0));
  }
  const inside=get('escape','42601');
  eq([inside.body,inside.dark,inside.grip],['hidden',0,['H22','out',false,false,0]]);
  assert(inside.marks.every(m=>m.count['way edge inside']>0));
  const good=get('escape','43098'),bad=get('dark','43098');
  for(const d of [good,bad]){
    const ok=d===good;
    eq([d.body,d.clock,d.camera,d.screen,d.job[2]],['hidden','5:59 AM',4,ok?3:-1,!ok]);
    for(const m of d.marks){
      assert(m.count.tiles>0&&m.count.strip>0);
      eq([!!m.count.feed,!!m.count.warning],[ok,!ok]);
    }
  }
  const shut=get('dark','d180'),fall=get('escape','d105'),floor=get('escape','d180');
  for(const [u,v] of [[good,bad],[shut,floor],[fall,floor]]){
    for(const k of ['eyes','guard','hand','head','yaw','pitch','pad'])eq(u[k],v[k],k);
  }
  for(const i of [0,1]){
    const lock=d=>d.marks[i].bounds.lock;
    assert(lock(shut)[1]<lock(fall)[1]&&lock(fall)[3]<lock(floor)[1]);
    assert(floor.marks[i].count.lock<shut.marks[i].count.lock);
  }
  const [one,two,three,four]=runs.map(s=>s.obs);
  for(const k of ['events','report','calls','catch','screen'])eq(one[k],two[k],k);
  eq(three.calls,four.calls);assert.notEqual(three.doors,four.doors);
  eq(new Set(runs.map(r=>r.obs.next)).size,1);
}
async function replay(paired){
  const f=await lab(),make=await stereo(),images=new Map(),frames=new Map(),runs=[];
  const hand='left';
  for(const [key,rows] of takes){
    const measure=make(),wanted=new Map(rows.map(([m,...a])=>[m,a]));
    eq(wanted.size,rows.length);
    const watch=ctx=>{
      const m=mark(ctx);if(!wanted.has(m))return;
      const [name,crop]=wanted.get(m);wanted.delete(m);
      const view=measure(ctx,key,{pixels:!!name,crop}),d=view.notes;
      eq([d.hand,d.key,d.mark],[hand,key,m]);frames.set(key+':'+m,d);
      console.log('Eyes',hand,key,name??'-',JSON.stringify(short(d)));
      if(name){assert(!images.has(name));images.set(name,view);}
    };
    let obs;
    if(paired){
      const pair=await verify(f,hand,key,watch);obs=pair.obs;
      console.log('Pair',hand,key,JSON.stringify(pair));
    }else{
      const p=take(hand,key);obs=check(await play(f,p,watch),p);
    }
    eq(wanted.size,0);runs.push({hand,key,obs});
  }
  compare(frames,runs);
  const proof=hash([...frames]),evidence={renderer,takes,runs,proof,views:frames.size};
  console.log('Measured',frames.size,images.size,proof,hash(evidence));
  return {images,evidence};
}
export function plates(op,dest='out/work/plates531'){
  if(op==='labels'){for(const s of spec)console.log('Labels',s[0],labels(s).length);return;}
  return assemble(op,dest,spec,()=>replay(op==='read'));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
