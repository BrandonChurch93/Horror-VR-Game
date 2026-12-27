// R775. First two rows: one fixed diagnostic camera on the real meshes.
// Last three: left and right eye depth, at the exact R774 magnification.
// node tools/lib/keel-plates.mjs labels
// node tools/lib/keel-plates.mjs write|read|delivered out/work/plates532
import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {links,lock} from './redial-metal.mjs';
import {open,playOne} from './keel-room.mjs';
import {pair} from './keel-check.mjs';
import {stereo,mark} from './matins-depth.mjs';
import {load,keep,light} from './shackle-light.mjs';
import {assemble,labels} from './alms-plates.mjs';
const eq=assert.deepStrictEqual;
export const spec=[
  [1717,'The original lock sinking through the Lobby floor and the level landing in a work light test',[
    ['old','Original   /   Lock below the tiles','Work light   ·   3 s',true],
    ['new','Trial   /   All ten pieces on the floor','Work light   ·   3 s',false]]],
  [1718,'The trial chain held after two repairs and falling after three in stereo depth at 4x',[
    ['locked','Two repairs   /   Still chained','Depth 4x   ·   Dawn + 3 s',true],
    ['fall','Three repairs   /   Falling','Depth 4x   ·   Dawn + 1.75 s',false],
    ['rest','Three repairs   /   On the tiles','Depth 4x   ·   Dawn + 3 s',false]]]
];
export const renderer='Seed 19, H22. Fixed work lamps on the submitted parts, then both eyes in false-colour depth. Not game lighting, a headset recording or a speed test.';
const hand='left',scale=[240,268,160,160,4];
const oldFrames=[
  ['d105','f314903098a00183e90ab6d0823a25161bfa7bf7a67a6e8324f72101ae65858c'],
  ['d180','f59411b9766bfeb07f785c38544e6b64242b92929198708d8b91c2887f803c83']
];
const sameLens='eeb754c483d7429bb966c2928e2b06c84175788edf9c1c6a9f1ed40e47c1ffa4';
async function sample(which){
  const lab=await open(which),make=await stereo(),images=[],runs=[],eyes=[];
  await load();
  function store(name,{pixels,notes}){
    eq(pixels.length,1280*640*3);
    images.push([name,notes,sha(pixels),pixels.toString('base64')]);
  }
  for(const key of lab.trial?['escape','dark']:['escape']){
    const measure=make(),win=key==='escape';
    const want=new Map(win?[['d105','fall'],['d180','rest']]:[['d180','locked']]);
    let floor;
    const look=ctx=>{
      const m=mark(ctx),name=want.get(m);
      if(!name)return;
      want.delete(m);
      const view=measure(ctx,key,{pixels:true,crop:'door'}),d=view.notes;
      eq([d.hand,d.key,d.mark,d.phase,d.dark,d.crop,d.eyes],[hand,key,m,'dawn',0,scale,sameLens]);
      eq([d.step,d.job[2]],[43186,!win]);
      if(!lab.trial)eq(d.full,new Map(oldFrames).get(m));
      const counts=d.marks.map(v=>[v.count.chain,v.count.lock,v.bounds.chain,v.bounds.lock,v.rays.length]);
      eyes.push({which,key,m,counts,full:d.full,crop:sha(view.pixels),record:hash(d)});
      if(lab.trial)store(name,{pixels:view.pixels,notes:{which,key,age:d.elapsed,full:d.full,counts,scale,eyes:d.eyes}});
    };
    const see=(c,matrices,env,e)=>{
      eq([!!floor,c.elapsed,c.state.veil.dark,e],[false,180,0,Number(win)]);
      if(!win)return;
      // 'installed' selects the supplied box matrices rather than the
      // older iron mesh or the earlier unplayed transform. Re-label
      // with the actual program BEFORE the independent light pass.
      floor=keep({c,row:{age:c.elapsed,e,fade:0},env,matrices},{},'installed');
      eq(floor.obj.map(o=>o.piece),links);
      Object.assign(floor.notes,{variant:which,mode:key,program:lab.js,instances:hash(matrices.map(m=>m.elements))});
    };
    const run=await playOne(lab,hand,key,look,see);runs.push(run);
    eq(want.size,0);eq(!!floor,win);
    if(floor){
      const shot=await light(floor,'floor');
      const cov=shot.notes.coverage;
      if(lab.trial){
        eq(cov.obstacles,{});eq(cov.seen,cov.footprint);
        for(const i of links)assert(cov.pieces[i]>0);
      }else assert(cov.obstacles.floor>0);
      store(lab.trial?'new':'old',shot);
    }
  }
  return {images,runs,eyes};
}
function get(which){
  const packet=execFileSync(process.execPath,[fileURLToPath(import.meta.url),'sample',which],{maxBuffer:24e6});
  const r=JSON.parse(gunzipSync(packet));
  eq(r.runs.map(v=>v.which),r.runs.map(()=>which));
  return r;
}
async function build(){
  const a=get('installed'),b=get('supported'),images=new Map();
  const test=pair(a.runs[0],b.runs[0],hand,'escape');
  eq(b.runs[1].fixed.report.startsWith('Night 1:'),true);
  eq([b.runs[1].detail.changes,b.runs[1].detail.first],[0,test.trial.first]);
  for(const [k,notes,digest,data] of [...a.images,...b.images]){
    assert(!images.has(k));const pixels=Buffer.from(data,'base64');eq(sha(pixels),digest);
    images.set(k,{notes,pixels});
  }
  const old=images.get('old').notes,flat=images.get('new').notes;
  for(const k of ['at','eye','fov','setting','age','e','triangles'])eq(old[k],flat[k]);
  assert(old.geometry!==flat.geometry&&old.coverage.pieces[lock]<flat.coverage.pieces[lock]);
  const eyes=[...a.eyes,...b.eyes];
  eq(eyes.map(v=>v.m),['d105','d180','d105','d180','d180']);
  for(const i of [0,1]){
    const bounds=n=>eyes[n].counts[i][3];
    assert(bounds(4)[1]<bounds(2)[1]&&bounds(2)[3]<bounds(3)[1]);
  }
  const runs=[...a.runs,...b.runs].map(r=>[r.which,r.fixed.key,hash(r),hash(r.fixed)]);
  const evidence={renderer,hz,runs,eyes,paired:hash(test),programs:[old.program,flat.program]};
  console.log('Floor',JSON.stringify([old.coverage,flat.coverage]));
  console.log('Stereo',JSON.stringify(eyes));console.log('Proof',hash(evidence),JSON.stringify(runs));
  return {images,evidence};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,arg,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='sample')process.stdout.write(gzipSync(JSON.stringify(await sample(arg)),{level:1}));
  else if(op==='labels')for(const s of spec)console.log('Labels',s[0],labels(s).length);
  else await assemble(op,arg??'out/work/plates532',spec,build);
}
