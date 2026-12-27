// R781. One click, two endings. Use the actual stereo transforms from
// both fresh starts. A 4x detail is a crop of those eyes, not a new lens.
// node tools/lib/evensong-plates.mjs labels
// node tools/lib/evensong-plates.mjs write|read|delivered out/work/plates538
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {stereo,mark,short} from './matins-depth.mjs';
import {lab} from './matins-room.mjs';
import {replay} from './evensong-run.mjs';
import {compare,pair} from './evensong-pair.mjs';

const eq=assert.deepStrictEqual,hand='left';
export const renderer='Seed 19. Both tracked eyes in stereo depth. Blue identifies the Listener stand-in. No museum light, text layer, headset footage or visibility score.';
export const spec=[
  [1732,'Pushing out of the office locker and starting the sprint in stereo depth',[
    ['press','Office locker   /   Left grip','Depth   ·   149 mm push',false],
    ['open','First clear view   /   Sneaking','Stereo depth   ·   43008',false],
    ['run','Early click   /   The hunt starts','Stereo depth   ·   43081',true]]],
  [1733,'Early sprint click and the Listener catch in the Lobby in stereo depth',[
    ['cross','Early click   /   Into the Lobby','Stereo depth   ·   43132',true],
    ['catch','5:59 AM   /   The Listener','Depth   ·   0.40 s into catch',true],
    ['close','Just before the cut to black','Depth   ·   1 s into catch',true]]],
  [1734,'Sprinting one step later and the chain falling at dawn in stereo depth',[
    ['free','Later click   /   Still running','Stereo depth   ·   43185',false],
    ['drop','6 AM   /   The chain falls','Depth 4x   ·   Dawn + 1.75 s',false],
    ['land','Lock partly below the floor','Depth 4x   ·   Dawn + 3 s',true]]]
];
const shots=[
  [['42933','press'],['43008','open'],['43079'],['43081','run'],['43132','cross'],['c0'],['c24','catch'],['c60','close'],['c85']],
  [['43079'],['43081'],['43132'],['43185','free'],['d105','drop','door'],['d180','land','door']]
];
function verify(frames,runs,clocks){
  const control=compare(runs),q=(index,m)=>frames.get(pair[index]+':'+m);
  const one=q(0,43079),two=q(1,43079);
  for(const k of ['guard','time','actor','pose','mode','eyes','head','pad','marks'])eq(one[k],two[k],k);
  eq(one.pace,'sneak');
  const [early,later]=clocks;
  eq(early[0],later[0]);
  eq([early[1].heard,later[1].heard,early[2].heard,later[2].heard],[true,false,true,true]);
  eq(pair.map((_,i)=>q(i,43081).mode),['hunt','search']);
  eq(pair.map((_,i)=>q(i,43081).pace),['run','run']);
  const p=q(0,42933);
  eq([p.body,...p.grip.slice(0,4)],['hidden','H22','out',true,false]);
  assert(Math.abs(p.grip[4]-149)<.001);
  eq([q(0,43008).pace,q(1,43185).pace,q(0,'c85').dark],['sneak','run',1]);
  for(const i of [0,1]){
    assert(q(0,'c24').marks[i].seen.head>0&&q(0,'c60').marks[i].seen.head>0);
    const m=q(1,'d105').marks[i],n=q(1,'d180').marks[i];
    assert(m.bounds.lock[3]<n.bounds.lock[1]);
    assert(m.count.chain&&n.count.chain&&m.count.lock&&n.count.lock);
  }
  return control;
}
async function collect(){
  const pool=await lab(),make=await stereo(),images=new Map(),frames=new Map(),runs=[],clocks=[];
  for(const [i,key] of pair.entries()){
    const measure=make(),want=new Map(shots[i].map(([k,...v])=>[k,v])),ticks=[];
    const run=await replay(pool,hand,key,ctx=>{
      const {k,phase,game}=ctx;
      if(k>=43066&&k<=43096&&k%per===1&&phase==='night'){
        const n=game.session.night,c=n.C[2];
        eq(n.t*hz,k-1);
        ticks.push({k,rule:k-1,heard:n.t===c.heardAt,mode:c.mode,actor:[c.px,c.py],guard:[n.P.px,n.P.py]});
      }
      const m=mark(ctx);
      if(!want.has(m))return;
      const [name,crop]=want.get(m);want.delete(m);
      const view=measure(ctx,key,{pixels:!!name,crop}),d=view.notes;
      eq([d.key,d.mark,d.hand],[key,m,hand]);
      frames.set(key+':'+m,d);console.log('Eyes',key,name??'-',JSON.stringify(short(d)));
      if(name){
        assert(!images.has(name));images.set(name,view);
        if(!crop)eq(sha(view.pixels),d.full);
      }
    });
    eq(want.size,0);eq(ticks.length,3);runs.push(run);clocks.push(ticks);
    console.log('Timing',key,JSON.stringify(ticks));
    console.log('Verified',JSON.stringify(run));
  }
  const control=verify(frames,runs,clocks);
  const evidence={renderer,hand,shots,runs,clocks,control,views:frames.size,frames:hash([...frames])};
  console.log('Measured',frames.size,images.size,hash(evidence));
  return {images,evidence};
}
export function plates(op,dest='out/work/plates538'){
  if(op==='labels'){
    eq(spec.flatMap(a=>a[2].map(b=>b[0])).sort(),shots.flat().map(x=>x[1]).filter(Boolean).sort());
    for(const s of spec)console.log('Labels',s[0],labels(s).length);
    return;
  }
  return assemble(op,dest,spec,collect);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
