// R767. Separate work light and stereo depth. Never substitute the
// work lamp for a measurement of visibility under the museum lights.
// node tools/lib/pamphlet-plates.mjs labels|framing|eyes
// node tools/lib/pamphlet-plates.mjs write|read|delivered out/work/plates524
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import * as T from 'three';
import {hash,sha,hz} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {raster,count} from './vessel-raster.mjs';
import {assemble,labels,bounds,expose} from './alms-plates.mjs';
import {stand,instead,slot} from './pamphlet-object.mjs';
import {shape,room} from './pamphlet-clearance.mjs';
import {seed,crossing} from './pamphlet-input.mjs';
import {outcome} from './pamphlet-check.mjs';
import {reader,compare} from './pamphlet-sight.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p);
const renderer='Lobby N28 under a work light and in stereo depth during the stick replay. Not game lighting or headset footage.';
export const spec=[
  [1689,'Lobby stand-in and trial brochure rack under a work light',[
    ['rods','Original   /   Tray of rods','Work light   ·   2700',false],
    ['upright','Same spot   /   Brochure rack','Work light   ·   2700',false],
    ['covers','Illustrated guides and brass rail','Work light   ·   Detail',false]]],
  [1690,'Brochure rack tipping onto the Lobby floor under a work light',[
    ['start','First clatter   /   Feet on the floor','Work light   ·   0 ms',false],
    ['lean','Pivoting on the two end shoes','Work light   ·   350 ms',false],
    ['down','Resting on the side pads','Work light   ·   550 ms',false]]],
  [1691,'Running past the guide rack and looking back at the Listener stand-in in stereo depth',[
    ['miss','Sprint   /   Missed the rack','Stereo depth   ·   2736',false],
    ['bump','Same step   /   Rack tipping','Stereo depth   ·   2736',true],
    ['turn','Turning toward the Listener','Stereo depth   ·   2868',true]]],
  [1692,'Listener stand-in on two walks and the view from inside the coats in stereo depth',[
    ['close','Hit the rack   /   Last free step','Stereo depth   ·   3150',true],
    ['far','Missed it   /   Same instant','Stereo depth   ·   3150',false],
    ['rail','Still hiding   /   Listener outside','Stereo depth   ·   3724',false]]]
];
const views={
  front:[[34.55,.558,34.50],[.85,.45,-2.06],1.34],
  detail:[[34.55,.846,34.494],[.133,.254,-.97],.385],
  arc:[[35.03,.547,34.5],[.18,.68,-2.53],1.39]
};
const work=[
  [2700,false,'rods','front'],[2700,true,'upright','front'],[2700,true,'covers','detail'],
  [2716,true,'start','arc'],[2737,true,'lean','arc'],[2749,true,'down','arc']
];
const runs=[
  ['sprint',true,[[2736,'bump'],[2868,'turn']]],
  ['sprint',false,[[2736,'miss']]],
  ['walk',true,[[3150,'close']]],
  ['walk',false,[[3150,'far'],[3724,'rail']]]
];
// Freeze indexed triangles and normals at the replayed world matrix.
// Convert the single vertex-colour mesh to the work lamp's ink groups.
function take(o,m,part){
  const g=o.geometry,{position:P,normal:N,color:C}=g.attributes;
  const normal=new T.Matrix3().getNormalMatrix(m),painted=part==='rack';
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
function isolate(q){
  const {pool,b,mesh}=q,{floor,old:[rods]}=pool,trial=!!mesh,stock=pool.api.copyAt('N28');
  const mat=new T.Matrix4();rods.getMatrixAt(slot,mat);
  eq([mat.determinant()===0,stock.shown],[trial,!trial]);
  const model=mesh??rods,world=trial?model.matrixWorld:mat.premultiply(rods.matrixWorld);
  const prop=take(model,world,trial?'rack':'rods'),base=take(floor,floor.matrixWorld,'floor');
  const triangles=prop.reduce((s,p)=>s+p.idx.length/3,0);
  const foot=Math.min(...prop.flatMap(p=>p.pts.map(t=>t[1])));
  eq(triangles,trial?10514:200);assert(Math.abs(foot)<2e-6);
  const notes={step:b.steps,home:stock.home,trial,triangles,foot,age:q.age??null,angle:q.angle??0,
    world:world.toArray(),buffers:trial?hash(shape(mesh)):null,prop:hash(prop),floor:hash(base)};
  return {prop,glove:[],deck:[],base,notes};
}
function checkLight(key,coverage,edge){
  const {seen,footprint,pieces,obstacles}=coverage;
  assert(seen>0&&seen===footprint);eq(obstacles,{});
  if(key!=='covers')assert(edge.x<.98&&edge.y<.98,key);
  if(key==='rods')assert(pieces.rods>0);
  if(key==='upright'||key==='start'){
    for(const name of ['shoes','brace','pediment','lettering','shelf','rail'])assert(pieces[name]>0,name);
    eq(Object.keys(pieces).filter(k=>k.startsWith('guide ')).length,9);
  }
  if(key==='covers'){
    for(const name of ['lettering','rail','guide 2:0','guide 2:1','guide 2:2'])assert(pieces[name]>0,name);
  }
}
const summary=m=>[m.rack,m.through,m.count.head??0,m.count.ear0??0,m.count.ear1??0,m.count.jaw??0,m.opening,m.count['way edge inside']??0];
async function replay(only){
  const pool=await prepare('N29',true),mesh=stand(),proof=room(pool,mesh).proof;
  const view=only==='framing'?null:await reader(),cache=view?.batches(),images=new Map();
  const frames=new Map(),sessions=[],hand='left';
  for(const [key,hit,chosen] of runs){
    const {rows,mark}=crossing(key,hit,{hand}),checks=[];
    let arrival=null;
    const track=await run(pool,rows,{seed,hand,observe:q=>{
      const k=q.b.steps;
      if(q.b.phase==='hidden'&&!q.session.over&&arrival===null)arrival=k;
      if(!sessions.length&&only!=='eyes')for(const [step,trial,id,camera] of work){
        if(k!==step)continue;
        const source=trial?instead(q,mesh,isolate):isolate(q);
        const {lens,edge}=bounds(source,camera,views);
        assert(!frames.has(id));frames.set(id,{source,camera,edge});
        if(only==='framing'){
          const c=count(raster(lens,2560,1280,source.prop,source.base));
          console.log('Fit',id,JSON.stringify(edge),JSON.stringify(c.pieces),JSON.stringify(c.obstacles));
          checkLight(id,c,edge);
        }
      }
      if(!view)return;
      for(const [step,id] of chosen)if(k===step){
        assert(!images.has(id)&&!q.session.over);
        const [old,now]=compare(view,cache,q,mesh,arrival);
        const prev=old.notes.marks.map(summary),marks=now.notes.marks.map(summary);
        eq([old.notes.lenses,old.notes.pose],[now.notes.lenses,now.notes.pose]);
        checks.push({id,k,prev,marks,original:hash(old.notes),test:hash(now.notes),oldRgb:sha(old.pixels)});
        console.log('Eyes',id,k,now.notes.phase,now.notes.mode,JSON.stringify(prev),JSON.stringify(marks));
        for(const [rack,seen,head,,,,window,edge] of marks){
          if(id==='miss'||id==='bump')assert(rack>0&&!seen);
          else assert(!rack&&seen&&head);
          eq(!!window,id==='rail');eq(!!edge,id==='rail');
        }
        images.set(id,now);
      }
    }});
    const result=outcome(track,{key,hit,look:true});
    console.log('Story',key,hit,result.seal,arrival);
    sessions.push({key,hit,hand,mark,arrival,checks,result,input:hash(rows)});
    if(only==='framing')break;
    eq(checks.length,chosen.length);
  }
  if(only)return;
  eq([images.size,frames.size,sessions.length],[6,6,4]);
  for(const [key,{source,camera,edge}] of frames){
    const pic=await expose(source,camera,false,views),n=pic.notes;
    checkLight(key,n.coverage,edge);eq(n.coloured,0);
    Object.assign(n,{edge});images.set(key,pic);
    console.log('Light',key,n.step,n.age,Math.round(n.angle*1800/Math.PI),n.coverage.seen,sha(pic.pixels));
  }
  const n=id=>images.get(id).notes;
  for(const k of ['home','step','floor','view'])eq(n('rods')[k],n('upright')[k]);
  eq(n('upright').prop,n('covers').prop);eq(n('start').prop,n('upright').prop);
  eq(['start','lean','down'].map(k=>[n(k).view,n(k).age*1000/hz]),[['arc',0],['arc',350],['arc',550]]);
  eq(n('bump').age,20);eq(n('miss').age,null);
  eq(n('close').time,n('far').time);
  eq([n('rail').phase,n('rail').mode],['hidden','search']);
  assert(n('rail').band);
  for(let i=0;i<2;i++)assert(n('close').marks[i].through>n('far').marks[i].through);
  return {images,evidence:{renderer,proof:hash(proof),views,work,runs,sessions,assets:pool.assets}};
}
export function plates(op,dest='out/work/plates524'){
  if(op==='labels'){for(const page of spec)console.log('Labels',page[0],labels(page).length);return;}
  if(['framing','eyes'].includes(op))return replay(op);
  return assemble(op,dest,spec,()=>replay());
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...args]=process.argv.slice(2);eq(args,[]);
  await plates(op,dest);
}
