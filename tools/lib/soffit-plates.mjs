// R778. Physical response and actual guard visibility are separate
// questions. Do not alter a camera or pose in the game to answer either.
// node tools/lib/soffit-plates.mjs labels|survey|write|read|delivered
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {stereo,mark,short} from './matins-depth.mjs';
import {load,source,room} from './soffit-room.mjs';
import {run} from './soffit-check.mjs';
import {shots,freeze,inspection} from './soffit-lamp.mjs';
const eq=assert.deepStrictEqual;
export const renderer='Seed 19. Work light on the stack and the lintel section or office floor only. Contact is between frames. Stereo depth at the guard lenses, gold on visible mugs. Not game lighting or headset footage. The Listener is a stand-in.';
export const spec=[
  [1723,'Office mugs striking the door frame and bouncing back under a work light',[
    ['rising','High throw   /   Still rising','Work light   ·   41796',false],
    ['touch','Rim against the plaster','Between frames',true],
    ['back','Back into the office','Work light   ·   41805',false]]],
  [1724,'The last step in the air and the broken mugs on the office floor under a work light',[
    ['low','Just above the office floor','Work light   ·   41834',false],
    ['chips','The crash the Listener hears','Work light   ·   41835',true]]],
  [1725,'Two throws at the same instant and the Listener catch after the bounce in stereo depth',[
    ['through','Lower throw   /   Into the Lobby','Stereo depth   ·   41808',false],
    ['return','High throw   /   Bouncing back','Stereo depth   ·   41808',true],
    ['caught','High throw   /   Caught in the locker','Depth   ·   0.30 s into catch',true]]]
];
const takes=[
  ['high',[['41798'],['41808','return'],['41836'],['42316'],['c0'],['c18','caught'],['c84'],['c85']]],
  ['miss',[['41798'],['41808','through'],['41836'],['42316'],['42346']]]
];
const extra=[41796,41797,41802,41804,41806,41810,41812,41814,41816,41820,41840,41846,41858,41900,42286];
async function record(survey=false){
  const f=await room(),make=await stereo(),reader=await import('./redial-depth.mjs?reboot');
  const prev=source('clink-plates.mjs','66124b5fe82d7462750f80be2039072f14b7c6167635f0f7d5c495d8e6b6626c');
  const {trace}=await load({...prev,text:prev.text+'\nexport {trace};'});
  const images=new Map(),frames=new Map(),frozen=new Map(),runs=[],hand='left';
  for(const [key,rows] of takes){
    const read=make(),cache=reader.batches(),want=new Map(rows);
    if(survey){
      for(const k of extra)want.set(String(k),null);
      if(key==='high')for(const k of [3,6,9,12,15,24,36,54,72])want.set('c'+k,null);
    }
    const watch=(ctx,history)=>{
      const t=mark(ctx);
      if(key==='high')for(const [id,k] of Object.entries(shots))if(t===String(k)){
        assert(!frozen.has(id));frozen.set(id,freeze(ctx,history,f.shape,id));
      }
      if(!want.has(t))return;
      const name=want.get(t);want.delete(t);
      const view=read(ctx,key,{pixels:!!name}),d=view.notes;
      eq([d.hand,d.key,d.mark],[hand,key,t]);
      const cup=+t>=41796&&+t<=41820?trace(reader,cache,ctx,view):null;
      console.log('Seen',key,name??'-',JSON.stringify(short(d)),JSON.stringify(cup));
      frames.set(key+':'+t,d);
      if(name){assert(!images.has(name));images.set(name,view);}
    };
    const r=await run(f,hand,key,watch);
    console.log('Compared',key,hash(r),r.replay);runs.push(r);
    if(survey)console.log('Missing',key,[...want.keys()]);else eq(want.size,0);
  }
  eq([...frozen.keys()],Object.keys(shots));
  for(const [id,pose] of frozen){
    const view=await inspection(pose),d=view.notes;
    console.log('Lamp',id,d.step,d.full,JSON.stringify([d.at,d.coverage,d.blank]));
    images.set(id,view);
  }
  if(survey)return;
  const [high,miss]=runs,a=k=>frames.get('high:'+k),b=k=>frames.get('miss:'+k);
  eq([high.finish,miss.finish,high.air.floor[0],high.heard.impact.k,high.heard.contact.k],
    ['caught','dawn',shots.chips,shots.chips,42345]);
  eq(images.get('touch').notes.point,high.air.impact.point);
  eq(images.get('touch').notes.at,high.air.impact.at);
  eq(high.travel,miss.travel);eq(high.next,miss.next);
  for(const k of [41798,41808,41836,42316]){
    for(const field of ['hand','head','eyes','guard','step','yaw','pitch','body','pace','dark','grip','job'])
      eq(a(k)[field],b(k)[field],k+' '+field);
  }
  const A=a(41808),B=b(41808);
  assert(A.mugs.at[0]<25.85&&B.mugs.at[0]>26.15);
  for(const r of [A,B])assert(r.mugs.counts.every(c=>c.seen>0));
  eq([a(42316).body,b(42346).body,a('c0').step,a('c18').elapsed,a('c84').dark,a('c85').dark],
    ['hidden','hidden',42346,18,0,1]);
  assert(a('c18').marks.every(m=>m.seen.head>0));
  const evidence={renderer,takes,runs,views:frames.size,proof:hash([...frames]),
    studies:hash([...frozen].map(([id])=>[id,images.get(id).notes]))};
  console.log('Measured',frames.size,images.size,evidence.proof,hash(evidence));
  return {images,evidence};
}
export function plates(op,dest='out/work/plates535'){
  if(op==='labels'){for(const s of spec)console.log('Labels',s[0],labels(s).length);return;}
  if(op==='survey')return record(true);
  return assemble(op,dest,spec,()=>record());
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
