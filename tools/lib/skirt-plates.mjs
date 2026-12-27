// R787. Position the measuring column from the live guard, never the
// planned point. It is a scale with the walking square's footprint,
// not a drawn player. No stage lights or gauges go into the game.
// node tools/lib/skirt-plates.mjs labels|framing
// node tools/lib/skirt-plates.mjs write|read|delivered out/work/plates544
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {mm} from './stile-contact.mjs';
import {pieces} from './stile-plates.mjs';
import {gauge} from './caster-plates.mjs';
import {wallBin} from './skirt-bin.mjs';
import {bench,pair} from './skirt-check.mjs';
import {pose,survey} from './skirt-contact.mjs';
import {raster,count} from './vessel-raster.mjs';
import {assemble,bounds,expose,labels} from './alms-plates.mjs';

const eq=assert.deepStrictEqual;
export const renderer='Restrooms collision study. Amber scale marks the walking square, not a player mesh. Posed trial geometry under a work light, not gameplay, a headset capture or museum lighting.';
export const spec=[
  [1747,'Guard crossing the falling bin and clearing the narrow bin under a work light',[
    ['wide','Amber guard   /   Through the lid','Work light   ·   3186',true],
    ['slim','Same step   /   Clear of the lid','Work light   ·   3186',false]]],
  [1748,'Running off the brass plate before the bin falls under a work light',[
    ['touch','Sprint   /   Guard clips the plate','Work light   ·   3166',false],
    ['lift','After the clang   /   Lid opens','Work light   ·   3190',true],
    ['land','First landing   /   Guard clear','Work light   ·   3211',false]]]
];
const views={
  side:[[34.51,.306,36.105],[2.55,1.07,-.62],1.025],
  toe:[[34.501,.268,36.343],[1.94,1.375,1.3],.977],
  exit:[[34.506,.251,36.421],[2.5,1.22,.84],1.186],
  tile:[[34.505,.215,36.239],[2.48,1.284,.8],1.19]
};
const walk=['passL','walk',3165],run=['pressL','run',3166];
const marks=[
  ['wide','side',3186,20,['drum','lid']],
  ['slim','side',3186,20,['plate']],
  ['touch','toe',3166,null,['plate']],
  ['lift','exit',3190,9,[]],
  ['land','tile',3211,30,[]]
];
function snapshot(t,now){
  const {b,model:m,age}=t,x=b.x,z=b.z;
  const prop=m.meshes.flatMap(o=>pieces(o,'bin')),scale=gauge(x,z,7);
  const base=pieces(t.scene.getObjectByName('rest_floor'),'floor',false);
  const triangles=prop.reduce((n,p)=>n+p.idx.length/3,0);
  eq(triangles,m.plate?13148:6988);
  const foot=mm(Math.min(...prop.flatMap(a=>a.pts.map(p=>p[1]))));eq(foot,0);
  const notes={step:b.steps,hand:t.hand,age,guard:[x,z],home:t.stock.home,contacts:now,
    foot,triangles,matrices:pose(m),prop:hash(prop),scale:hash(scale),floor:hash(base)};
  return {prop:prop.concat(scale),glove:[],deck:[],base,notes};
}
function check(id,edge,c){
  assert(edge.x<.98&&edge.y<.98,id+' edge '+JSON.stringify(edge));
  eq(c.obstacles,{});eq(c.seen,c.footprint);
  const required=['gauge','lid','flute'];
  if(id!=='wide')required.push('reed','border','sun');
  for(const piece of required)assert(c.pieces[piece]>0,id+' '+piece);
}
async function build(framing=false){
  const shots=new Map(),images=new Map(),passes=[];
  const wide=await bench();
  // The game caches its gloved hands. Use the same loaded scene for
  // both paths, with a fresh stock-pose reference for each model.
  const thin={pool:wide.pool,mesh:wide.mesh,stock:new Map(),...survey(wallBin('lip'),wide.home)};
  for(const [g,job,list] of [[wide,walk,[0]],[thin,walk,[1]],[thin,run,[2,3,4]]]){
    const r=await pair(g,'left',job,(t,p,now)=>{
      const j=list.find(i=>marks[i][2]===t.b.steps);if(j===undefined)return;
      const [id,view,,age,contact]=marks[j];
      eq([t.age,now.map(h=>h[0])],[age,contact]);
      const source=snapshot(t,now),{lens,edge}=bounds(source,view,views);
      if(framing){
        const c=count(raster(lens,2560,1280,source.prop,source.base));
        console.log('Fit',id,JSON.stringify(edge),JSON.stringify(c.pieces),JSON.stringify(now));
      }
      assert(!shots.has(id));shots.set(id,{source,view,edge,lens});
    });
    passes.push(r);
  }
  eq([...shots.keys()],spec.flatMap(s=>s[2].map(a=>a[0])));
  const [a,b]=[...shots.values()].map(e=>e.source.notes);
  for(const key of ['step','hand','guard','scale','floor','age','home'])eq(a[key],b[key]);
  eq(passes[0].control,passes[1].control);
  eq(passes[2].hit.ranges,{plate:[[3166,3166]]});eq(passes[2].heard.bump,3180);
  for(const [id,{source,view,edge,lens}] of shots){
    if(framing){check(id,edge,count(raster(lens,2560,1280,source.prop,source.base)));continue;}
    const img=await expose(source,view,false,views),n=img.notes;
    check(id,edge,n.coverage);eq(n.coloured,0);
    n.edge=edge;images.set(id,img);
    console.log('Light',id,n.step,n.coverage.seen,sha(img.pixels));
  }
  return {images,evidence:{renderer,views,marks,assets:hash(thin.pool.assets),passes,
    forms:[wide,thin].map(g=>hash(g.proof))}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest='out/work/plates544',...args]=process.argv.slice(2);eq(args,[]);
  if(op==='labels')for(const s of spec)console.log('Labels',s[0],labels(s).length);
  else if(op==='framing')await build(true);
  else await assemble(op,dest,spec,build);
}
