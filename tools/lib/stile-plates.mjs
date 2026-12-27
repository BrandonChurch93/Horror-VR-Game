// R786. Two close studies under the inspection lamp. Photograph
// only the actual posed triangles from the two controller replays.
// node tools/lib/stile-plates.mjs labels|framing
// node tools/lib/stile-plates.mjs write|read|delivered out/work/plates543
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {bench} from './stile-room.mjs';
import {readback} from './stile-check.mjs';
import {mm} from './stile-contact.mjs';
import {binModel} from './treadle-bin.mjs';
import {fit,pair} from './treadle-check.mjs';
import {raster,count} from './vessel-raster.mjs';
import {assemble,bounds,expose,labels} from './alms-plates.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a);
export const renderer='Restrooms. Inspection light on posed stall hardware and the right glove, then the pedal bin on the tile. Not museum lighting, gameplay or a headset capture.';
export const spec=[
  [1745,'Right glove missing the stall handle and clipping the longer pull under a work light',[
    ['miss','Original   /   Fingers miss the bar','Work light   ·   3282',true],
    ['through','Trial   /   Bar crosses the glove','Work light   ·   3282',true],
    ['side','Side view   /   Sliding handle','Work light   ·   3282',false]]],
  [1746,'Restrooms pedal bin opening and falling onto the tile under a work light',[
    ['upright','Pedal bin   /   First knock','Work light   ·   3166',false],
    ['open','150 ms later   /   Lid swings up','Work light   ·   3175',false],
    ['down','Half a second   /   Hits the tile','Work light   ·   3196',false]]]
];
// The first camera travels with the grip target in depth only. The
// side view includes the back plate and the full length of the post.
const views={
  original:[[36.691,1.015,38.208],[-.035,.078,-.95],.285],
  longer:[[36.691,1.015,37.996],[-.035,.078,-.95],.285],
  profile:[[36.7,1.013,38.115],[1.3,.285,-.46],.319],
  pedal:[[34.5,.32,36.21],[-1.62,.82,2.1],.85],
  tile:[[34.5,.279,35.776],[-1.69,.813,.58],.717]
};

// Preserve index ranges in the merged bin and the two wear weights
// in the glove. The controller on the right drives the mirrored mesh
// still named "hand: left" in this replay. No posing in the viewer.
export function pieces(m,part,obj=true){
  assert(m.isMesh&&m.visible&&!m.isInstancedMesh);
  const mat=m.matrixWorld,norm=new T.Matrix3().getNormalMatrix(mat);
  const skin=!!m.isSkinnedMesh,g=skin?m.geometry.clone():m.geometry;
  const p=g.attributes.position,c=g.attributes.color,a=V(),b=V();
  if(skin){
    m.skeleton.update();
    for(let j=0;j<p.count;j++){
      m.getVertexPosition(j,a);p.setXYZ(j,a.x,a.y,a.z);
    }
    g.computeVertexNormals();
  }
  const n=g.attributes.normal,ix=g.index,groups=[],merged=part==='bin';
  const list=merged?m.userData.parts:[{piece:part,start:0,end:p.count,first:0,count:ix.count}];
  let size=0;
  for(const {piece,start,end,first,count} of list){
    const tint=merged?[c.getX(start),c.getY(start),c.getZ(start)]:m.material.color.toArray();
    const pts=[],idx=[];eq(first,size);
    for(let j=start;j<end;j++){
      a.fromBufferAttribute(p,j).applyMatrix4(mat);b.fromBufferAttribute(n,j).applyNormalMatrix(norm);
      pts.push([a.x,a.y,a.z,b.x,b.y,b.z,skin?c.getX(j):0,skin?c.getY(j):0]);
    }
    for(let j=first;j<first+count;j++){
      const v=ix.getX(j);assert(v>=start&&v<end);idx.push(v-start);
    }
    groups.push({part,piece,surface:piece,obj,tint,pts,idx});size+=count;
  }
  eq(size,ix.count);if(skin)g.dispose();return groups;
}
function grip(q,s){
  const get=k=>q.scene.getObjectByName(k),hand=get('hand: left'),oak=get('H23 fittings');
  assert(hand.isSkinnedMesh&&hand.matrixWorld.determinant()<0);
  eq([q.hand,s.k,s.d,s.held,s.pulses],['right',3282,199,true,0]);
  const prop=pieces(get('way edge'),'bar'),glove=pieces(hand,'glove');
  const deck=pieces(get('way panel'),'panel',false);
  if(oak)oak.traverseVisible(m=>{
    if(!m.isMesh)return;
    const key=m.name.slice(4),trim=['field','fillet','bead'].includes(key);
    (trim?deck:prop).push(...pieces(m,key,!trim));
  });
  eq([s.gap,s.rod,s.plate,s.inside??null],oak?[0,188,0,14.067]:[60.002,0,0,null]);
  const notes={step:s.k,guard:[q.b.x,q.b.z],reach:q.b.hand.slice(),bar:q.way.state().bar.slice(),
    contact:s,glove:hash(glove),panel:hash(deck),prop:hash(prop)};
  return {prop,glove,deck,base:[],notes};
}
function waste(t){
  const prop=t.model.meshes.flatMap(m=>pieces(m,'bin'));
  const base=pieces(t.scene.getObjectByName('rest_floor'),'floor',false);
  const triangles=prop.reduce((n,p)=>n+p.idx.length/3,0);
  const foot=mm(Math.min(...prop.flatMap(a=>a.pts.map(p=>p[1]))));
  eq([t.hand,triangles,foot],['left',6988,0]);
  const notes={step:t.b.steps,age:t.age,home:t.stock.home,guard:[t.b.x,t.b.z],foot,triangles,
    angles:[t.roll,t.cap,t.lever].map(r=>+T.MathUtils.radToDeg(r).toFixed(4)),
    prop:hash(prop),floor:hash(base)};
  return {prop,glove:[],deck:[],base,notes};
}
function check(id,edge,c){
  const required=['miss','through','side'].includes(id)?['glove','bar']:['sole','flute','lid','rib'];
  if(id==='side')required.push('post','tube','slide','plate');
  if(id==='upright'||id==='open')required.push('seal','ray');
  if(id==='open')required.push('lining');
  for(const k of required)assert(c.pieces[k]>0,id+' '+k);
  assert(edge.x<.98&&edge.y<.98,id+' edge '+JSON.stringify(edge));
  eq(c.obstacles,{});eq(c.seen,c.footprint);
}
async function build(framing=false){
  const pools=await bench(),model=binModel(),g=fit(pools.stock,model);
  const shots=new Map(),images=new Map(),pulls=[];
  function add(id,view,source){
    assert(!shots.has(id));
    // Keep the door as background; the crop is for the glove and pull.
    const {lens,edge}=bounds(source,view,views);
    if(framing){
      const c=count(raster(lens,2560,1280,source.prop.concat(source.glove),source.deck.concat(source.base)));
      console.log('Fit',id,source.notes.step,JSON.stringify(edge),JSON.stringify(c));
      check(id,edge,c);
    }
    shots.set(id,{view,source,edge});
  }
  for(const kind of ['stock','long']){
    const r=await readback(pools,kind,['right',false,'short'],(q,s)=>{
      if(s.k!==3282)return;
      const hand=grip(q,s);
      if(kind==='stock')add('miss','original',hand);
      else{add('through','longer',hand);add('side','profile',hand);}
    });
    pulls.push(r);
  }
  for(const k of ['movement','controls','outcome','body','rules','final'])eq(pulls[0][k],pulls[1][k]);
  const a=shots.get('miss').source.notes,b=shots.get('through').source.notes;
  eq(a.guard,b.guard);eq(a.reach.map((x,i)=>mm(x-b.reach[i])),[0,0,212]);
  const bin=await pair(pools.stock,model,g,'left',['early','walk'],t=>{
    if(t.b.steps===3166)add('upright','pedal',waste(t));
    if(t.b.steps===3175)add('open','pedal',waste(t));
    if(t.b.steps===3196)add('down','tile',waste(t));
    if(t.b.steps===3214)eq(waste(t).notes.prop,shots.get('down').source.notes.prop);
  });
  eq([...shots.keys()],spec.flatMap(s=>s[2].map(a=>a[0])));
  const rows=[...shots.values()].slice(3).map(s=>s.source.notes);
  eq(rows.map(n=>[n.age,...n.angles]),[[0,0,0,0],[9,11.7,34,10.7438],[30,90,0,0]]);
  eq(new Set(rows.map(n=>n.floor)).size,1);
  if(framing)return;
  for(const [id,{view,source,edge}] of shots){
    const img=await expose(source,view,false,views),n=img.notes;
    check(id,edge,n.coverage);eq(n.coloured,0);
    n.edge=edge;images.set(id,img);
    console.log('Light',id,n.step,n.coverage.seen,sha(img.pixels));
  }
  return {images,evidence:{renderer,views,assets:hash(pools.stock.assets),change:pools.change,
    room:hash(g.proof),pulls,bin}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest='out/work/plates543',...args]=process.argv.slice(2);eq(args,[]);
  if(op==='labels')for(const s of spec)console.log('Labels',s[0],labels(s).length);
  else if(op==='framing')await build(true);
  else await assemble(op,dest,spec,build);
}
