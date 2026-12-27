// R785. One A/B at the same pose, then a turn that fails despite
// passing the straight runs. Keep every picture tied to a controller.
// node tools/lib/veer-plates.mjs labels|framing
// node tools/lib/veer-plates.mjs write|read|delivered out/work/plates542
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {prepare} from './tins-route.mjs';
import {chair} from './swivel-object.mjs';
import {survey} from './veer-roll.mjs';
import {approach} from './veer-check.mjs';
import {crossing} from './veer-cross.mjs';
import {freeze} from './caster-plates.mjs';
import {raster,count} from './vessel-raster.mjs';
import {assemble,bounds,expose,labels} from './alms-plates.mjs';

const eq=assert.deepStrictEqual;
export const renderer='Office chair under an inspection light. The graduated amber column occupies the walking-grid square. Not museum lighting, a visible body in play or a headset capture.';
export const spec=[
  [1743,'Stepping left at the office chair before and after steering under a work light',[
    ['old','25 cm left   /   Through the seat','Work light   ·   168',true],
    ['steer','Same step   /   Chair rolls away','Work light   ·   168',false]]],
  [1744,'Turning back across the rolling chair and clipping the seat under a work light',[
    ['start','25 cm right   /   Start of the turn','Work light   ·   108',false],
    ['across','Cut left   /   Through the seat','Work light   ·   168',true]]]
];
const views={
  left:[[22.86,.52,36.42],[-.67,1.41,-2.27],1.72],
  right:[[22.87,.52,36.52],[.88,1.62,-2.34],1.76]
};

function check(key,edge,c){
  eq(c.obstacles,{});eq(c.seen,c.footprint);
  for(const j of ['gauge','seat','wheel','welt'])assert(c.pieces[j]>0,key+' '+j);
  assert(edge.x<.98&&edge.y<.98,key+' '+JSON.stringify(edge));
}

async function build(frame=false){
  const pool=await prepare('N29',true),model=chair(),g=survey(pool,model);
  const shots=new Map(),images=new Map();
  const add=(id,view,t)=>{
    assert(!shots.has(id));eq(t.age,null);
    const subject=freeze(t,t.model,true);
    const {lens,edge}=bounds(subject,view,views);
    if(frame){
      const c=count(raster(lens,2560,1280,subject.prop.concat(subject.glove),subject.base));
      const {gauge,seat,wheel,welt}=c.pieces;
      console.log('Fit',id,subject.notes.roll,JSON.stringify({edge,gauge,seat,wheel,welt}));
      check(id,edge,c);
    }
    shots.set(id,{view,subject,edge});
  };
  const before=await crossing(pool,g,'left',-1,false,t=>{if(t.b.steps===168)add('old','left',t);});
  const after=await approach(pool,model,g,'left','sneak',-1,15,t=>{if(t.b.steps===168)add('steer','left',t);});
  const cut=await crossing(pool,g,'right',1,true,t=>{
    if(t.b.steps===108)add('start','right',t);
    if(t.b.steps===168)add('across','right',t);
  });
  eq(before.data,after.data);
  eq([...shots.keys()],['old','steer','start','across']);
  const rows=[...shots.values()].map(s=>s.subject.notes);
  for(const key of ['step','guard','marker','floor','home'])eq(rows[0][key],rows[1][key]);
  eq(rows.map(n=>[n.step,n.contact,n.roll]),[[168,'seat',532.547],[168,null,191.368],
    [108,null,61.119],[168,'seat',532.547]]);
  if(frame)return;
  for(const [id,{view,subject,edge}] of shots){
    const img=await expose(subject,view,false,views),n=img.notes;
    check(id,edge,n.coverage);eq(n.coloured,0);
    n.edge=edge;images.set(id,img);
    console.log('Light',id,n.step,n.roll,n.coverage.seen,sha(img.pixels));
  }
  return {images,evidence:{renderer,views,room:hash(g.proof),assets:pool.assets,before,after,cut}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest='out/work/plates542',...args]=process.argv.slice(2);eq(args,[]);
  if(op==='labels')for(const item of spec)console.log('Labels',item[0],labels(item).length);
  else if(op==='framing')await build(true);
  else await assemble(op,dest,spec,build);
}
