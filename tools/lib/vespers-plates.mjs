// R782. A player-controlled look into the chase. Four whole nights,
// including unturned controls, from the same start. No cropped eyes.
// node tools/lib/vespers-plates.mjs labels
// node tools/lib/vespers-plates.mjs write|read|delivered out/work/plates539
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {stereo,mark,short} from './matins-depth.mjs';
import {nights} from './vespers-run.mjs';
import {degrees} from './vespers-input.mjs';

const eq=assert.deepStrictEqual,hand='left';
export const renderer='Seed 19, full stereo depth. Blue identifies the Listener stand-in. No museum lighting, headset footage, text layer or visibility score.';
export const spec=[
  [1735,'The Listener at the Lobby doorway with and without a stick turn in stereo depth',[
    ['straight','Early sprint   /   No turn','Stereo depth   ·   43132',false],
    ['glance','Same step   /   Looking left','Stereo depth   ·   43132',true],
    ['later','Later sprint   /   Looking left','Stereo depth   ·   43132',false]]],
  [1736,'Last stride and the Listener lunging after the early sprint in stereo depth',[
    ['stride','Early sprint   /   Last stride','Stereo depth   ·   43140',false],
    ['hit','5:59 AM   /   Caught','Stereo depth   ·   43141',true],
    ['reach','The Listener lunges','Depth   ·   0.30 s into catch',true]]],
  [1737,'Looking back at the Listener and turning away on the escape to dawn in stereo depth',[
    ['escape','Later sprint   /   Still free','Stereo depth   ·   43141',false],
    ['edge','Turning back   /   Left edge','Stereo depth   ·   43165',true],
    ['clear','Last stride before 6 AM','Stereo depth   ·   43185',false]]]
];
// The unillustrated observations include the first turn, the start of
// each hunt and the cut to black. The dawn camera is not a running pose.
export const shots={
  onBeatStraight:[['43035'],['43132','straight'],['43140'],['c0']],
  onBeatTurn:[['43035'],['43066'],['43079'],['43081'],['43096'],['43132','glance'],
    ['43140','stride'],['c0','hit'],['c18','reach'],['c85']],
  afterStraight:[['43132'],['43141'],['43185']],
  afterTurn:[['43079'],['43081'],['43096'],['43132','later'],['43141','escape'],
    ['43165','edge'],['43170'],['43185','clear']]
};
function check(frames,proof){
  const view=(k,m)=>frames.get(k+':'+m);
  const straight=m=>view('onBeatStraight',m),early=m=>view('onBeatTurn',m);
  const late=m=>view('afterTurn',m);
  const same=(a,b)=>{
    for(const name of ['time','guard','pad','head','actor','pose','marks','eyes','yaw','pitch'])eq(a[name],b[name],name);
  };
  same(straight(43035),early(43035));same(early(43079),late(43079));
  eq([early(43081).mode,late(43081).mode],['hunt','search']);
  eq([early(43096).mode,late(43096).mode],['hunt','hunt']);
  eq([early('c0').step,late(43141).step,early('c18').elapsed/hz,early('c85').dark],[43141,43141,.3,1]);
  eq([early('c0').phase,late(43141).phase,late(43185).pace],['caught','night','run']);
  const heads=d=>d.marks.map(a=>a.seen.head??0);
  const q=[];
  for(const [key,list] of Object.entries(shots)){
    const turned=key.endsWith('Turn'),run=proof.runs[+key.startsWith('after')];
    for(const [m] of list){
      const d=view(key,m);
      eq([d.key,d.hand,d.body,d.tablet,d.hide],[key,hand,'free',false,false]);
      const yaw=turned?degrees(d.step):0;
      assert(Math.abs(d.yaw-(2*Math.PI+yaw*Math.PI/180))<1e-6);
      eq(d.pitch,-.18);
      if(m==='43132')eq(run[turned?'turn':'original'].cross[0],d.step);
      // Don't confuse the geometry still present behind black with a view.
      if(!d.dark){
        if(!turned&&['43132','c0'].includes(m)||m==='43185')eq(heads(d),[0,0]);
        if(turned&&m!=='43035'&&m!=='43185')assert(heads(d).every(n=>n>0),key+' '+m);
      }
      q.push([key,m,d.dark,d.marks.map(a=>a.visible),heads(d),d.eyes,d.pose]);
    }
  }
  eq(q.length,frames.size);
  return q;
}
async function collect(){
  const make=await stereo(),images=new Map(),frames=new Map(),seen=new Set();
  let prev,want,measure;
  const proof=await nights(hand,(ctx,turned,key)=>{
    const name=key+(turned?'Turn':'Straight');
    if(name!==prev){
      assert(!seen.has(name));seen.add(name);prev=name;
      if(want)eq(want.size,0);
      want=new Map(shots[name]);measure=make();
    }
    const m=mark(ctx);
    if(!want.has(m))return;
    const row=want.get(m);want.delete(m);
    const out=measure(ctx,name,{pixels:!!row}),d=out.notes;
    eq([d.key,d.mark,d.hand],[name,m,hand]);
    frames.set(name+':'+m,d);console.log('Eyes',name,row??'-',JSON.stringify(short(d)));
    if(row){
      assert(!images.has(row));eq(sha(out.pixels),d.full);images.set(row,out);
    }
  });
  eq(want.size,0);eq([...seen],Object.keys(shots));
  const samples=check(frames,proof);
  const evidence={renderer,hand,shots,proof,samples,views:frames.size,frames:hash([...frames])};
  console.log('Measured',frames.size,images.size,hash(evidence));
  return {images,evidence};
}
export function plates(op,dest='out/work/plates539'){
  if(op==='labels'){
    const list=Object.values(shots).flat();
    eq(spec.flatMap(a=>a[2].map(b=>b[0])).sort(),list.map(x=>x[1]).filter(Boolean).sort());
    for(const s of spec)console.log('Labels',s[0],labels(s).length);
    console.log('Views',list.length);return;
  }
  return assemble(op,dest,spec,collect);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await plates(op,dest);
}
