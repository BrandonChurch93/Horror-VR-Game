// R768. Compare a folding shelf with the unmodified clatter and
// escape. The drawings are for contact, not a score for the room.
// node tools/lib/foldout-plates.mjs labels|framing|plan|eyes
// node tools/lib/foldout-plates.mjs write|read|delivered out/work/plates525
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import * as T from 'three';
import {hash,sha,hz} from './listener-walk.mjs';
import {prepare,run} from './tins-route.mjs';
import {raster,count} from './vessel-raster.mjs';
import {assemble,labels,bounds,expose} from './alms-plates.mjs';
import {foldout,spring,slot} from './foldout-object.mjs';
import {fit,probe} from './foldout-clearance.mjs';
import {seed,route,readout,rel,label} from './foldout-input.mjs';
import {control} from './foldout-boundary.mjs';
import {reader,summary} from './foldout-sight.mjs';
import {diagram} from './foldout-plan.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p);
const renderer='Lobby N28 in a work light, a measured plan and stereo depth. Not museum lighting or headset footage.';
export const spec=[
  [1693,'The Lobby rack with a folding map shelf under a work light',[
    ['rack','Lobby   /   The new map shelf','Work light   ·   2700',false],
    ['page','Floor plan with the Lobby in red','Work light   ·   Detail',false],
    ['fall','The shelf tips with the rack','Work light   ·   2740',false]]],
  [1694,'Walking clear, brushing the edge and stopping short in the map shelf test',[
    ['miss','Walking clear   /   No clatter','Plan   ·   3045',false],
    ['brush','Walking through   /   Clatter','Plan   ·   3045',false],
    ['stop','Stopped short   /   Clatter','Plan   ·   3045',true]]],
  [1695,'Passing the map shelf and turning toward the Listener stand-in in stereo depth',[
    ['knock','Walking   /   First clatter','Stereo depth   ·   3045',false],
    ['tip','Sprinting   /   Rack tipping','Stereo depth   ·   2736',false],
    ['hunt','Same sprint   /   The Listener','Stereo depth   ·   2868',true]]]
];
const views={
  side:[[34.55,.567,34.45],[-1.33,.69,-1.85],1.37],
  page:[[34.55,.648,34.266],[.086,1.21,-.69],.345],
  arc:[[35.01,.54,34.459],[.69,.86,-2.68],1.45]
};
const work=[[2700,'rack','side'],[2700,'page','page'],[2740,'fall','arc']];
const runs=[
  ['sprint',true,null,[[2736,'tip'],[2868,'hunt']]],
  ['walk',true,'brush',[[3045,'knock']]],
  ['walk',false,'miss',[]],
  ['stop',true,'stop',[]]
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

function isolate(q,plan=false){
  const {pool,b,mesh,stock,contact,age,angle}=q,{floor,old:[rods]}=pool;
  const mat=new T.Matrix4();rods.getMatrixAt(slot,mat);
  eq([mat.determinant()===0,stock.shown,pool.api.copyAt('N28').shown],[true,true,false]);
  const world=mesh.matrixWorld;
  const prop=take(mesh,world,'rack'),base=take(floor,floor.matrixWorld,'floor');
  const triangles=prop.reduce((s,p)=>s+p.idx.length/3,0);
  const foot=Math.min(...prop.flatMap(p=>p.pts.map(t=>t[1])));
  eq(triangles,12854);assert(Math.abs(foot)<2e-6);
  const notes={step:b.steps,home:stock.home,trial:true,triangles,foot,age,angle,contact,guard:[b.x,b.z],
    trigger:q.body.makers[27].knock,pace:b.pace,check:plan?probe(mesh,q,contact):null,
    world:world.toArray(),prop:hash(prop),floor:hash(base)};
  return {prop,glove:[],deck:[],base,notes};
}
function checkLight(key,coverage,edge){
  const {seen,footprint,pieces,obstacles}=coverage;
  assert(seen>0&&seen===footprint);eq(obstacles,{});
  if(key!=='page')assert(edge.x<.98&&edge.y<.98,key);
  for(const name of ['paper','map print','map board','binding'])assert(pieces[name]>0,key+' '+name);
  if(key==='page'){
    for(const name of ['map clip','crease','piping','room lobby','room hall','map door'])assert(pieces[name]>0,name);
  }else for(const name of ['shoes','brace','pediment','shelf','rail','map strut'])assert(pieces[name]>0,key+' '+name);
}
async function replay(only){
  const pool=await prepare('N29',true),mesh=foldout(),{proof,home}=fit(pool,mesh);
  const sight=!only||only==='eyes',plan=!only||only==='plan',lamp=!only||only==='framing';
  const view=sight?await reader():null,cache=view?.batches(),images=new Map();
  const frames=new Map(),sessions=[],hand='left';
  for(const [key,hit,print,chosen] of runs){
    const stop=key==='stop',p={key,hit,look:true,east:false};
    if(!(sight&&chosen.length||lamp&&key==='sprint'||plan&&print))continue;
    const {rows,mark}=stop?control(false,true,hand):route(p,hand);
    const checks=[],edge=spring(mesh,home);
    let arrival=null,diagramSource;
    const track=await run(pool,rows,{seed,hand,each:edge.each,observe:q=>{
      const k=q.b.steps;
      if(q.b.phase==='hidden'&&!q.session.over&&arrival===null)arrival=k;
      if(key==='sprint'&&lamp)for(const [step,id,camera] of work){
        if(k!==step)continue;
        const source=edge.draw(q,t=>isolate(t));
        const {lens,edge:extent}=bounds(source,camera,views);
        assert(!frames.has(id));frames.set(id,{source,camera,extent});
        if(only==='framing'){
          const c=count(raster(lens,2560,1280,source.prop,source.base));
          const a=Object.entries(c.pieces).filter(([k])=>/^(map |hem|paper|room |crease|piping)/.test(k));
          console.log('Fit',id,JSON.stringify(extent),JSON.stringify(Object.fromEntries(a)),JSON.stringify(c.obstacles));
          checkLight(id,c,extent);
        }
      }
      if(print&&plan&&k===3045)diagramSource=edge.draw(q,t=>isolate(t,true));
      if(!view)return;
      for(const [step,id] of chosen)if(k===step){
        assert(!images.has(id)&&!q.session.over);
        const [old,now]=view.sample(q,cache,arrival,edge,(a,b,t)=>view.compare(a,b,t));
        const prev=old.notes.marks.map(m=>[m.rack,m.through,m.count.head??0,m.count.ear0??0,m.count.ear1??0]);
        const marks=now.notes.marks.map(summary);
        eq([old.notes.lenses,old.notes.pose],[now.notes.lenses,now.notes.pose]);
        checks.push({id,k,prev,marks,original:hash(old.notes),test:hash(now.notes),oldRgb:sha(old.pixels)});
        console.log('Eyes',id,k,now.notes.phase,now.notes.mode,JSON.stringify(prev),JSON.stringify(marks));
        for(const [e,[rack,frame,map,hem,seen,head]] of marks.entries()){
          eq(prev[e].slice(1),marks[e].slice(4,8));
          if(id==='hunt')assert(!rack&&!frame&&!map&&!hem&&seen&&head);
          else assert(rack&&!seen);
        }
        images.set(id,now);
      }
    }});
    const result=stop?{seal:hash(track),steps:track.steps}:readout(track,p);
    const cue=track.beats.flatMap(v=>v.sounds.filter(e=>e.what==='knocked').map(e=>[v.step,e.thing,...rel(...v.guard)]));
    const name=stop?'west/stop':label(p);
    console.log('Story',name,result.seal,JSON.stringify(cue));
    sessions.push({name,hand,mark:mark??null,arrival,checks,result,input:hash(rows),cue});
    if(sight)eq(checks.length,chosen.length);
    if(plan&&print){
      const picture=await diagram(diagramSource,print,cue);
      const {step,plan:{gap,flex,radius,last}}=picture.notes;
      console.log('Plan',print,step,gap,flex,radius,last,sha(picture.pixels));
      images.set(print,picture);
    }
  }
  if(only)return;
  eq([images.size,frames.size,sessions.length],[6,3,4]);
  for(const [key,{source,camera,extent}] of frames){
    const pic=await expose(source,camera,false,views),n=pic.notes;
    checkLight(key,n.coverage,extent);eq(n.coloured,0);
    Object.assign(n,{edge:extent});images.set(key,pic);
    console.log('Light',key,n.step,n.age,Math.round(n.angle*1800/Math.PI),n.coverage.seen,sha(pic.pixels));
  }
  const n=id=>images.get(id).notes;
  for(const k of ['prop','step','floor','home'])eq(n('rack')[k],n('page')[k]);
  eq(n('rack').prop,n('miss').prop);eq(n('rack').prop,n('stop').prop);
  assert(n('rack').prop!==n('brush').prop);
  eq(n('brush').contact,n('knock').contact);eq(n('brush').guard,n('knock').guard);
  eq([n('tip').age,n('fall').age*1000/hz],[20,400]);
  return {images,evidence:{renderer,proof:hash(proof),views,work,runs,sessions,assets:pool.assets}};
}
export function plates(op,dest='out/work/plates525'){
  if(op==='labels'){for(const page of spec)console.log('Labels',page[0],labels(page).length);return;}
  if(['framing','plan','eyes'].includes(op))return replay(op);
  return assemble(op,dest,spec,()=>replay());
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...args]=process.argv.slice(2);eq(args,[]);
  await plates(op,dest);
}
