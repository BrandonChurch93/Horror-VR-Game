// R783. Compare the original office stand-in and a movable chair.
// Separate inspection lamps from the actual guard's opaque depth pass.
// node tools/lib/swivel-plates.mjs labels|framing|eyes
// node tools/lib/swivel-plates.mjs write|read|delivered out/work/plates540
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import * as T from 'three';
import {hash,sha,hz} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {raster,count} from './vessel-raster.mjs';
import {assemble,labels,bounds,expose} from './alms-plates.mjs';
import {chair,instead,slot} from './swivel-object.mjs';
import {shape,room} from './swivel-clearance.mjs';
import {seed,crossing} from './swivel-input.mjs';
import {outcome} from './swivel-check.mjs';
import {reader,compare,summary} from './swivel-sight.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p);
export const renderer='Office N30 in isolation over the office floor under a work light, then stereo depth at the guard lenses. Not museum lighting or headset footage.';
export const spec=[
  [1738,'Original tray and trial Security office chair under a work light',[
    ['rods','Original   /   Tray of rods','Work light   ·   3180',false],
    ['chair','Same spot   /   Office chair','Work light   ·   3180',false],
    ['badge','Night watch badge and push rail','Work light   ·   Detail',false]]],
  [1739,'Office chair rolling and swivelling after a knock under a work light',[
    ['still','At the knock   /   Wheels at rest','Work light   ·   0 ms',false],
    ['move','Rolling toward the desk','Work light   ·   150 ms',false],
    ['peak','Seat turned 47 degrees','Work light   ·   467 ms',false]]],
  [1740,'Looking up from the office chair as the Listener closes in on the guard in stereo depth',[
    ['desk','Chair struck   /   The hunt starts','Stereo depth   ·   3181',true],
    ['turn','Looking up toward the Lobby','Stereo depth   ·   3269',false],
    ['near','Listener   /   Last step before contact','Stereo depth   ·   3285',true]]]
];
const views={
  back:[[23,.52,36.55],[.53,.79,2.58],1.31],
  insignia:[[22.844,.800,36.820],[-.42,.086,.95],.344],
  arc:[[23,.515,36.52],[1.59,.81,-2.17],1.31]
};
const work=[
  [3180,false,'rods','back'],[3180,true,'chair','back'],[3180,true,'badge','insignia'],
  [3181,true,'still','arc'],[3190,true,'move','arc'],[3209,true,'peak','arc']
];
const eyes=[[3181,'desk'],[3269,'turn'],[3285,'near']];
// Freeze indexed triangles and normals at the replayed world matrix.
// Convert the seven vertex-colour meshes to the work lamp's ink groups.
function take(o,m,part){
  const g=o.geometry,{position:P,normal:N,color:C}=g.attributes;
  const normal=new T.Matrix3().getNormalMatrix(m),painted=part==='chair';
  const ranges=painted?o.userData.parts:[{piece:part,start:0,end:P.count,first:0,count:g.index.count}];
  const v=V(),n=V(),list=[];let total=0;
  for(const {start,end,first,count,piece} of ranges){
    const tint=painted?[C.getX(start),C.getY(start),C.getZ(start)]:o.material.color.toArray();
    const row={part,piece,tint,obj:part!=='floor',surface:piece,pts:[],idx:[]};
    for(let j=start;j<end;j++){
      v.fromBufferAttribute(P,j).applyMatrix4(m);
      n.fromBufferAttribute(N,j).applyNormalMatrix(normal);
      row.pts.push([v.x,v.y,v.z,n.x,n.y,n.z,0,0]);
    }
    for(let j=first;j<first+count;j++){
      const i=g.index.getX(j);assert(i>=start&&i<end);row.idx.push(i-start);
    }
    total+=count;list.push(row);
  }
  eq(total,g.index.count);return list;
}

function isolate(q,floor){
  const {pool,b,model}=q,[rods]=pool.old,trial=!!model,stock=pool.api.copyAt('N30');
  const mat=new T.Matrix4();rods.getMatrixAt(slot,mat);
  eq([floor.name,mat.determinant()===0,stock.shown],['office_floor',trial,!trial]);
  const world=trial?model.root.children.map(m=>m.matrixWorld):[mat.premultiply(rods.matrixWorld)];
  const prop=trial?model.root.children.flatMap((m,i)=>take(m,world[i],'chair')):take(rods,world[0],'rods');
  const base=take(floor,floor.matrixWorld,'floor');
  const triangles=prop.reduce((s,p)=>s+p.idx.length/3,0);
  const foot=Math.min(...prop.flatMap(p=>p.pts.map(t=>t[1])));
  eq([world.length,triangles],trial?[7,14376]:[1,200]);assert(Math.abs(foot)<2e-6);
  const notes={step:b.steps,home:stock.home,trial,triangles,foot,age:q.age??null,angle:q.turn??0,
    distance:q.distance??0,roll:q.roll??0,world:world.map(m=>m.toArray()),
    buffers:trial?hash([model.upper,model.feet,model.wheels[0]].map(shape)):null,prop:hash(prop),floor:hash(base)};
  return {prop,glove:[],deck:[],base,notes};
}
function checkLight(key,coverage,edge){
  const {seen,footprint,pieces,obstacles}=coverage;
  assert(seen>0&&seen===footprint);eq(obstacles,{});
  if(key!=='badge')assert(edge.x<.98&&edge.y<.98,key);
  if(key==='rods')assert(pieces.rods>0);
  if(['chair','badge'].includes(key))for(const name of ['rail','keyhole','badge','rays','rib'])
    assert(pieces[name]>0,key+' '+name);
  if(['chair','still','move','peak'].includes(key))for(const name of ['spine','shoe','wheel','rest','seat'])
    assert(pieces[name]>0,key+' '+name);
  if(['still','move','peak'].includes(key))for(const name of ['fluting','buttons','welt','bow'])
    assert(pieces[name]>0,key+' '+name);
}
async function replay(only){
  const pool=await prepare('N29',true),model=chair(),fit=room(pool,model);
  const view=only==='framing'?null:await reader(),cache=view?.batches(),images=new Map(),frames=new Map();
  const key='brush',hand='left',{rows,mark}=crossing(key,hand),checks=[];
  const track=await run(pool,rows,{seed,hand,observe:q=>{
    const k=q.b.steps;
    if(only!=='eyes')for(const [step,trial,id,camera] of work){
      if(k!==step)continue;
      const source=trial?instead(q,model,t=>isolate(t,fit.floor)):isolate(q,fit.floor);
      const {lens,edge}=bounds(source,camera,views);
      assert(!frames.has(id));frames.set(id,{source,camera,edge});
      if(only==='framing'){
        const c=count(raster(lens,2560,1280,source.prop,source.base));
        console.log('Fit',id,JSON.stringify(edge),JSON.stringify(c.pieces),JSON.stringify(c.obstacles));
        checkLight(id,c,edge);
      }
    }
    if(!view)return;
    for(const [step,id] of eyes)if(k===step){
      assert(!images.has(id)&&!q.session.over);
      const [old,now]=compare(view,cache,q,model);
      const prev=old.notes.marks.map(summary),marks=now.notes.marks.map(summary);
      eq([old.notes.lenses,old.notes.pose],[now.notes.lenses,now.notes.pose]);
      checks.push({id,k,prev,marks,original:hash(old.notes),test:hash(now.notes),oldRgb:sha(old.pixels),rgb:sha(now.pixels)});
      console.log('Eyes',id,k,now.notes.phase,now.notes.mode,JSON.stringify(prev),JSON.stringify(marks));
      eq(now.notes.mode,'hunt');
      for(const [seen,body,head] of marks){
        eq([seen>0,body>0,head>0],[id!=='near',id!=='desk',id==='near']);
      }
      images.set(id,now);
    }
  }});
  const result=outcome(track,key);
  console.log('Story',key,result.seal);
  if(only)return;
  eq([images.size,frames.size,checks.length],[3,6,3]);
  for(const [id,{source,camera,edge}] of frames){
    const pic=await expose(source,camera,false,views),n=pic.notes;
    checkLight(id,n.coverage,edge);eq(n.coloured,0);
    Object.assign(n,{edge});images.set(id,pic);
    console.log('Light',id,n.step,n.age,n.angle*180/Math.PI,n.distance,n.coverage.seen,sha(pic.pixels));
  }
  const n=id=>images.get(id).notes;
  for(const j of ['home','step','floor','view'])eq(n('rods')[j],n('chair')[j]);
  eq(n('chair').prop,n('badge').prop);eq(n('still').prop,n('chair').prop);
  eq(n('still').buffers,hash(fit.proof.shapes));
  eq(['still','move','peak'].map(k=>[n(k).view,Math.round(n(k).age*1000/hz)]),[['arc',0],['arc',150],['arc',467]]);
  assert(n('peak').distance>n('move').distance&&n('move').distance>0);
  eq(Math.round(n('peak').angle*180/Math.PI),47);eq(n('desk').age,0);
  eq(n('near').step,result.caught[0]);
  return {images,evidence:{renderer,proof:hash(fit.proof),views,work,eyes,hand,mark,checks,result,input:hash(rows),assets:pool.assets}};
}
export function plates(op,dest='out/work/plates540'){
  if(op==='labels'){for(const page of spec)console.log('Labels',page[0],labels(page).length);return;}
  if(['framing','eyes'].includes(op))return replay(op);
  return assemble(op,dest,spec,()=>replay());
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...args]=process.argv.slice(2);eq(args,[]);
  await plates(op,dest);
}
