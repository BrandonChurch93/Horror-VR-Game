// R777. Use the guard's own two eyes, the installed room geometry and
// the moving mug mesh. No translucent walls or replacement camera.
// node tools/lib/clink-plates.mjs labels|survey
// node tools/lib/clink-plates.mjs write|read|delivered out/work/plates534
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {distances} from './parallax-depth.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {stereo,mark,short} from './matins-depth.mjs';
import {lab} from './matins-room.mjs';
import {test} from './clink-check.mjs';
const eq=assert.deepStrictEqual,N=640;
export const renderer='Seed 19. Opaque stereo depth at the guard’s eyes. Gold marks only visible mug surfaces. Not game light or headset footage. The Listener is a stand-in.';
export const spec=[
  [1721,'Left glove taking the office mugs and throwing them through the doorway in stereo depth',[
    ['rim','Office shelf   /   Mugs in gold','Stereo depth   ·   40972',false],
    ['swing','Letting go after the sprint','Stereo depth   ·   41805',false],
    ['door','Through the doorway to the Lobby','Stereo depth   ·   41820',false]]],
  [1722,'The Listener at the long throw and the catch after a shorter throw in stereo depth',[
    ['turn','Long throw   /   The Listener turns','Stereo depth   ·   41866',false],
    ['grip','Long throw   /   Pull the locker open','Stereo depth   ·   42169',false],
    ['hit','Short throw   /   Caught inside','Depth   ·   0.30 s into catch',true]]]
];
// The common reader labels every less frequent material 'other'.
// Split out only those front samples which match the drawn crockery,
// rechecking against the *whole* unculled scene, including both gloves.
// Keep light/dark relief from the common depth reader, not a silhouette
// pasted on top of anything that was in front.
function trace(reader,cache,ctx,view){
  const raw=reader.snapshot(ctx,cache,false),o=ctx.game.body.makers[30];
  eq([raw.pane,raw.overlay.length,raw.grip.length,hash(raw.lenses)],[null,0,0,view.notes.eyes]);
  const name='copies: '+(o.broken?'mugs_broken':'mugs')+' crock';
  const scene=[...raw.world,...raw.actor],stack=scene.filter(g=>g.name===name);
  eq(stack.length,1);assert(stack[0].faces.length>0);
  const pixels=view.pixels;
  if(pixels)eq(sha(pixels),view.notes.full);
  const counts=raw.lenses.map((lens,e)=>{
    const all=distances(lens,scene.flatMap(g=>g.faces)),one=distances(lens,stack[0].faces);
    const {depth,mask,out}=reader.readEye(raw,e);
    eq(out.mask,view.notes.marks[e].mask);eq(out.mask,sha(mask));
    let total=0,seen=0;
    const area=[N,N,-1,-1],visible=new Uint8Array(N*N);
    for(let i=0;i<N*N;i++){
      eq(all.depth[i],depth[i]);
      if(one.owner[i])total++;
      if(all.names[all.owner[i]]!==name)continue;
      eq([one.depth[i],mask[i]],[depth[i],reader.id.other]);assert(one.owner[i]);
      const x=i%N,y=Math.floor(i/N);seen++;visible[i]=1;
      area[0]=Math.min(area[0],x);area[1]=Math.min(area[1],y);
      area[2]=Math.max(area[2],x);area[3]=Math.max(area[3],y);
      if(!pixels)continue;
      const j=3*((2*y+e)*N+x),shade=pixels[j+2]/123;
      for(const [c,b] of [255,186,67].entries())pixels[j+c]=Math.min(255,Math.round(b*shade));
    }
    assert(seen<=total);
    return {total,seen,area:seen?area:null,coverage:sha(visible)};
  });
  view.notes.mugs={name,at:[o.x,o.y,o.z],counts};
  if(pixels)view.notes.tinted=sha(pixels);
  return counts.map(c=>[c.total,c.seen,c.area]);
}
const takes=[
  ['cast',[['40972','rim'],['41805','swing'],['41820','door'],['41866','turn'],['42169','grip'],
    ['42316'],['42466'],['42496'],['43096']]],
  ['short',[['41866'],['42169'],['42316'],['c0'],['c18','hit'],['c84'],['c85']]]
];
const extra=[40971,41002,41775,41810,41817,41825,41835,41848,41859,41860,41865,
  41875,41885,41895,41903,41939,42123,42168,42376,42481,42511,42526,42541].map(x=>[String(x)]);
function compare(f,runs){
  const a=k=>f.get('cast:'+k),b=k=>f.get('short:'+k);
  eq(runs.map(v=>[v.key,v.stop,v.finish]),[['cast',43186,'dawn'],['short',42376,'caught']]);
  eq(runs[0].next,runs[1].next);eq(runs[0].travel,runs[1].travel);
  for(const k of [41866,42169,42316]){
    for(const field of ['hand','head','eyes','guard','step','yaw','pitch','body','pace','dark','grip','job'])
      eq(a(k)[field],b(k)[field],k+' '+field);
  }
  for(const k of [40972,41805,41820])assert(a(k).mugs.counts.every(c=>c.seen>0),k+' mugs');
  const [enter,leave]=runs[0].air.door.steps;
  assert(enter<=41820&&leave>=41820&&runs[0].air.door.clear);
  eq(a(42169).grip,['H22','in',true,true,200]);
  eq([a(42316).body,a(42466).body,a(42496).mode,a(43096).mode],['hidden','hidden','search','patrol']);
  eq([b('c0').step,b('c18').elapsed,b('c84').dark,b('c85').dark],[42376,18,0,1]);
  assert(b('c18').marks.every(m=>m.seen.head>0));
}
async function record(survey=false){
  const f=await lab(),make=await stereo(),reader=await import('./redial-depth.mjs?reboot');
  const images=new Map(),frames=new Map(),runs=[],hand='left';
  for(const [key,rows] of takes){
    const read=make(),cache=reader.batches(),want=new Map(rows);
    if(survey&&key==='cast')for(const [k] of extra)want.set(k,null);
    if(survey&&key==='short')for(const k of [6,12,24,36,54])want.set('c'+k,null);
    const watch=ctx=>{
      const t=mark(ctx);if(!want.has(t))return;
      const name=want.get(t);want.delete(t);
      const view=read(ctx,key,{pixels:!!name}),d=view.notes;
      eq([d.hand,d.key,d.mark],[hand,key,t]);
      const mug=key==='cast'&&+t<=41820?trace(reader,cache,ctx,view):null;
      console.log('Seen',key,name??'-',JSON.stringify(short(d)),JSON.stringify(mug));
      frames.set(key+':'+t,d);
      if(name){assert(!images.has(name));images.set(name,view);}
    };
    const r=await test(f,hand,key,watch);
    console.log('Compared',key,hash(r),r.replay);
    runs.push(r);
    if(survey)console.log('Missing',key,[...want.keys()]);else eq(want.size,0);
  }
  if(survey)return;
  compare(frames,runs);
  const evidence={renderer,takes,runs,views:frames.size,proof:hash([...frames])};
  console.log('Measured',frames.size,images.size,evidence.proof,hash(evidence));
  return {images,evidence};
}
export function plates(op,dest='out/work/plates534'){
  if(op==='labels'){for(const s of spec)console.log('Labels',s[0],labels(s).length);return;}
  if(op==='survey')return record(true);
  return assemble(op,dest,spec,()=>record());
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
