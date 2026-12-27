// R780. Guard's view of the same installed night. Preserve the actual
// two lenses, world depth, opaque grip and soft edges. No cutaways.
// node tools/lib/louvre-plates.mjs labels
// node tools/lib/louvre-plates.mjs write|read|delivered out/work/plates537
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {lab} from './matins-room.mjs';
import {stereo,mark} from './matins-depth.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {replay,pose} from './louvre-run.mjs';
import {reader,compare} from './louvre-sight.mjs';

const eq=assert.deepStrictEqual,hand='left';
export const renderer='Seed 19. Stereo depth at the two tracked eyes. Blue marks the Listener stand-in. The slot fades at its actual edges. Not game light, headset footage or a recognition score.';
export const spec=[
  [1729,'The Listener approaching the office locker from three head positions in stereo depth',[
    ['arrive','At rest   /   Ears at the edge','Stereo depth   ·   42466',false],
    ['closer','Looking down   /   18 cm forward','Stereo depth   ·   42466',false],
    ['above','Same lean   /   16 cm higher','Stereo depth   ·   42466',false]]],
  [1730,'The Listener at the start of the search from three head positions in stereo depth',[
    ['loss','At rest   /   Nothing in the slot','Stereo depth   ·   42496',true],
    ['reach','Looking down   /   18 cm forward','Stereo depth   ·   42496',false],
    ['rise','16 cm higher   /   Head in the fade','Stereo depth   ·   42496',false]]],
  [1731,'The Listener returning to view and a separate catch inside the locker in stereo depth',[
    ['return','At rest   /   Head at the lower edge','Stereo depth   ·   42526',false],
    ['leave','Back on patrol   /   Safe until dawn','Stereo depth   ·   43096',false],
    ['caught','Short throw   /   Caught inside','Depth   ·   0.40 s into catch',true]]]
];
const shots=[
  ['still',[[42466,'arrive'],[42496,'loss'],[42526,'return'],[43096,'leave']]],
  ['near',[[42466,'closer'],[42496,'reach']]],
  ['peek',[[42466,'above'],[42496,'rise']]],
  ['short',[['c24','caught']]]
];
function verify(images,runs){
  const q=name=>images.get(name).notes;
  for(const group of [['arrive','closer','above'],['loss','reach','rise']]){
    const same=group.map(q);
    for(const k of ['step','mode','distance','actor','pose','opening','gap','panelFaces'])
      eq(new Set(same.map(x=>JSON.stringify(x[k]))).size,1,k);
    eq(new Set(same.map(x=>x.view)).size,3);
  }
  const pair=(row,f)=>q(row).eyes.map(f);
  eq(pair('arrive',m=>m.total),[510,586]);
  eq(pair('arrive',m=>[m.core.ear0,m.core.ear1,m.core.head??0,m.edge.head??0]),
    [[81,411,0,0],[81,430,0,0]]);
  eq(pair('above',m=>m.core.head),[3988,3926]);
  eq(pair('loss',m=>[m.projected,m.total,m.faded,m.gripOnly,m.unmasked.head,m.steel.head]),
    [[48673,0,0,0,8937,8937],[49191,0,0,0,8871,8871]]);
  eq(pair('reach',m=>[m.total,m.faded,m.headPeak]),[[129,3618,0],[129,3650,0]]);
  eq(pair('rise',m=>[m.total,m.core.head??0,m.edge.head]),[[12015,0,139],[12097,0,139]]);
  eq(pair('return',m=>m.core.head),[84,95]);
  eq(pair('leave',m=>m.core.head),[770,788]);
  eq(['arrive','loss','return','leave'].map(n=>q(n).mode),['hunt','search','search','patrol']);
  const hit=q('caught');
  eq([hit.step,hit.phase,hit.elapsed/hz,hit.dark],[42376,'caught',.4,0]);
  assert(hit.marks.every(m=>m.seen.head>0));
  for(const b of [1,2])compare(runs[0],runs[b]);
  eq(runs.map(x=>[x.key,x.stop]),[['still',43186],['near',43186],['peek',43186],['short',42376]]);
  eq(new Set(runs.map(r=>r.next)).size,1);
}
async function collect(){
  const pool=await lab(),make=await stereo(),hit=make();
  const images=new Map(),runs=[];
  for(const [key,list] of shots){
    const read=await reader(make),want=new Map(list.map(([k,n])=>[String(k),n]));
    const run=await replay(pool,hand,key,ctx=>{
      const k=mark(ctx),name=want.get(k);if(!name)return;
      assert(want.delete(k)&&!images.has(name));
      const view=key==='short'?hit(ctx,key,{pixels:true}):read(ctx,640,true);
      const q=view.notes;
      if(key==='short'){
        eq(q.full,sha(view.pixels));
        console.log('Hit',k,JSON.stringify(q.marks.map(m=>m.seen)));
      }else{
        eq(String(q.step),k);
        console.log('Slot',key,name,k,JSON.stringify(q.eyes.map(m=>[m.core,m.edge])));
        Object.assign(q,{key,hand,motion:pose(key,q.step)});
      }
      images.set(name,view);
    });
    eq(want.size,0);runs.push(run);
    console.log('Night',run.key,hash(run),run.report);
  }
  verify(images,runs);
  const evidence={renderer,hand,shots,runs,views:images.size,
    frames:hash([...images].map(([n,v])=>[n,sha(v.pixels),v.notes]))};
  console.log('Measured',images.size,hash(evidence));
  return {images,evidence};
}
export function plates(op,dest='out/work/plates537'){
  if(op==='labels'){
    eq(spec.flatMap(a=>a[2].map(b=>b[0])).sort(),shots.flatMap(a=>a[1].map(b=>b[1])).sort());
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
