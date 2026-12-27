// R779. Fixed inspection cameras are outside the game. For both
// in-game glances keep the genuine guard lenses and the opaque frame.
// node tools/lib/jamb-plates.mjs labels|survey|write|read|delivered
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {stereo,mark,short} from './matins-depth.mjs';
import {load,source} from './soffit-room.mjs';
import {run,setup} from './jamb-toss.mjs';
import {shots,freeze,inspection} from './jamb-lamp.mjs';
const eq=assert.deepStrictEqual;
export const renderer='Seed 19. Work light on the mugs and the doorway section only. Both contacts are between frames. Opaque stereo depth at the guard lenses with visible mugs in gold. The Listener is a stand-in. Not game lighting or headset footage.';
export const spec=[
  [1726,'A direct hit on the office doorpost and the rebound under a work light',[
    ['incoming','Direct throw   /   Office side','Work light   ·   41796',false],
    ['face','Mugs strike the face of the post','Between frames',true],
    ['back','Back into the office','Work light   ·   41805',false]]],
  [1727,'A glancing throw past the same post and into the Lobby under a work light',[
    ['inside','Glancing throw   /   Lobby side','Work light   ·   41798',false],
    ['side','Mugs graze the inside edge','Between frames',true],
    ['away','Still flying into the Lobby','Work light   ·   41802',false]]],
  [1728,'Two paths past the doorpost and the Listener catch after the rebound in stereo depth',[
    ['glance','Glancing throw   /   Into the Lobby','Stereo depth   ·   41808',false],
    ['return','Direct hit   /   Back in the office','Stereo depth   ·   41808',true],
    ['caught','Direct hit   /   Caught in the locker','Depth   ·   0.30 s into catch',true]]]
];
const takes=[
  ['postN',[['41798'],['41808','return'],['41820'],['42316'],['c0'],['c18','caught'],['c84'],['c85']]],
  ['edgeN',[['41798'],['41808','glance'],['41820'],['42316'],['42466']]]
];
const extra=[41796,41797,41799,41800,41801,41802,41804,41806,41810,41812,41814,41816,41830,42286];
async function record(survey=false){
  const f=await setup(),make=await stereo(),reader=await import('./redial-depth.mjs?reboot');
  const prev=source('clink-plates.mjs','66124b5fe82d7462750f80be2039072f14b7c6167635f0f7d5c495d8e6b6626c');
  const {trace}=await load({...prev,text:prev.text+'\nexport {trace};'});
  const images=new Map(),frames=new Map(),frozen=new Map(),runs=[],hand='left';
  for(const [key,rows] of takes){
    const read=make(),cache=reader.batches(),want=new Map(rows);
    if(survey){
      for(const k of extra)if(!want.has(String(k)))want.set(String(k),null);
      if(key==='postN')for(const k of [3,6,9,12,15,24,36,54,72])want.set('c'+k,null);
    }
    const watch=(ctx,history)=>{
      const t=mark(ctx);
      for(const [id,k] of Object.entries(shots[key]))if(t===String(k)){
        assert(!frozen.has(id));frozen.set(id,freeze(ctx,history,f.shape,key,id));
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
  eq([...frozen.keys()],Object.values(shots).flatMap(s=>Object.keys(s)));
  for(const [id,pose] of frozen){
    const view=await inspection(pose),d=view.notes;
    console.log('Lamp',id,d.step,d.full,JSON.stringify([d.at,d.coverage,d.blank]));
    images.set(id,view);
  }
  if(survey)return;
  const [post,edge]=runs,a=k=>frames.get('postN:'+k),b=k=>frames.get('edgeN:'+k);
  eq([post.finish,edge.finish],['caught','dawn']);
  for(const [id,r] of [['face',post],['side',edge]]){
    const d=images.get(id).notes,[e]=r.air.contacts;
    eq([d.point,d.fraction,d.at],[e.point,e.t,e.at]);
  }
  eq(post.travel,edge.travel);eq(post.next,edge.next);
  for(const k of [41798,41808,41820,42316]){
    for(const field of ['hand','head','eyes','guard','step','yaw','pitch','body','pace','dark','grip','job'])
      eq(a(k)[field],b(k)[field],k+' '+field);
  }
  const A=a(41808),B=b(41808);
  assert(A.mugs.at[0]<25.85&&B.mugs.at[0]>26.15);
  for(const r of [A,B])assert(r.mugs.counts.every(c=>c.seen>0));
  eq([a(42316).body,b(42466).body,a('c0').step,a('c18').elapsed,a('c84').dark,a('c85').dark],
    ['hidden','hidden',post.stop,18,0,1]);
  assert(a('c18').marks.every(m=>m.seen.head>0));
  const evidence={renderer,takes,runs,views:frames.size,proof:hash([...frames]),
    studies:hash([...frozen].map(([id])=>[id,images.get(id).notes]))};
  console.log('Measured',frames.size,images.size,evidence.proof,hash(evidence));
  return {images,evidence};
}
export function plates(op,dest='out/work/plates536'){
  if(op==='labels'){for(const s of spec)console.log('Labels',s[0],labels(s).length);return;}
  if(op==='survey')return record(true);
  return assemble(op,dest,spec,()=>record());
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
