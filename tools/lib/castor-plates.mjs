// R755. Study a single Workshop copy under a work light. Then show
// the same sprint from the two player lenses with the room in place.
// node tools/lib/castor-plates.mjs labels|framing
// node tools/lib/castor-plates.mjs write|read|delivered out/work/plates512
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';

import * as T from 'three';
import {museum} from './strips-route.mjs';
import {pair} from './castor-check.mjs';
import {shape,slot} from './castor-clearance.mjs';
import {sight} from './castor-sight.mjs';
import {light,views as previousViews} from './caddy-light.mjs';
import {raster,count} from './vessel-raster.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const V=(...p)=>new T.Vector3(...p);
const renderer='Workshop work light and two-eye depth from the replay. Not the game lighting, a headset recording or a performance test.';
const views={
  front:[[33.213,.371,7.1],[.95,.54,1.9],.998],
  tools:[[33.23,.678,7.094],[.26,1.31,.51],.475],
  roll:[[33.16,.364,6.775],[2.13,.75,.52],1.067]
};
async function expose(scene,camera,cut){
  const key='castor:'+camera;
  assert(!Object.hasOwn(previousViews,key)&&Object.hasOwn(views,camera));
  previousViews[key]=views[camera];
  try{
    const out=await light(scene,key,cut,width,eye);
    eq(out.notes.view,key);out.notes.view=camera;
    return out;
  }finally{delete previousViews[key];}
}

export const spec=[
  [1647,'Workshop pail and trial tool trolley under a work light',[
    ['original','Pail   /   Average metal colour','Work light   ·   4425',false],
    ['upright','Same spot   /   Trial tool trolley','Work light   ·   4425',false],
    ['detail','Top tray   /   Tools held by clips','Work light   ·   4425',false]]],
  [1648,'Tool trolley tipping onto its back in the Workshop under a work light',[
    ['tip','First knock   /   On four wheels','Work light   ·   0 ms',false],
    ['half','Rolling on the rear tyres','Work light   ·   300 ms',false],
    ['down','Resting on the corner stops','Work light   ·   450 ms',false]]],
  [1649,'Running past the pail or the trolley and facing the Listener in stereo depth',[
    ['pail','Metal pail in amber','Stereo depth   ·   4419',false],
    ['cart','Same stride   /   Trolley in amber','Stereo depth   ·   4419',false],
    ['hunter','Past the trolley   /   Listener ahead','Stereo depth   ·   4451',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));


// The replay has no WebGL texture samples. The pail's material colour
// is a multiplier, not the colour of the painted metal. Fold the mean
// linear diffuse into the isolated surface, leaving the mesh untouched.
async function pailPaint(){
  const config=read('data/materials.json'),{props,rough}=JSON.parse(config);
  const material=props.metal??rough.metal;
  const {tex,tint,gain,plain,wear}=material;
  eq([tex,tint,gain,!!plain,wear],['green_metal_rust','#dbb8ff',3.5,false,undefined]);
  const path='tex/'+tex+'/diff_1k.jpg',bytes=read('public/'+path);
  const {data,info}=await sharp(bytes).toColourspace('srgb').removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[1024,1024,3]);
  const table=Array.from({length:256},(_,i)=>{
    const x=i/255;
    return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;
  });
  const count=info.width*info.height,mean=[0,0,0];
  for(let i=0;i<data.length;i++)mean[i%3]+=table[data[i]];
  const multiplier=new T.Color(tint).multiplyScalar(gain).toArray();
  for(let i=0;i<3;i++)mean[i]/=count;
  const colour=mean.map((v,i)=>v*multiplier[i]);
  assert(colour.every(v=>v>0&&v<1));
  return {path,sha:sha(bytes),config:sha(config),count,mean,multiplier,colour};
}

// Freeze one draw; the inspector must not retain the live matrices.
function extract(mesh,world,part){
  const {geometry:g}=mesh,{position:P,normal:N,color:C}=g.attributes;
  const normal=new T.Matrix3().getNormalMatrix(world),painted=part==='trolley';
  const ranges=painted?mesh.userData.parts:[{piece:part,start:0,end:P.count,first:0,count:g.index.count}];
  const p=V(),n=V(),list=[];
  let total=0;
  for(const {piece,start,end,first,count} of ranges){
    const tint=painted?[C.getX(start),C.getY(start),C.getZ(start)]:mesh.material.color.toArray();
    const row={part,piece,tint,obj:part!=='floor',surface:piece,pts:[],idx:[]};
    for(let j=start;j<end;j++){
      p.fromBufferAttribute(P,j).applyMatrix4(world);n.fromBufferAttribute(N,j).applyNormalMatrix(normal);
      row.pts.push([p.x,p.y,p.z,n.x,n.y,n.z,0,0]);
    }
    for(let j=first;j<first+count;j++){
      const k=g.index.getX(j);assert(k>=start&&k<end);row.idx.push(k-start);
    }
    list.push(row);total+=count;
  }
  eq(total,g.index.count);return list;
}
function capture(q,trial,{pail,floor,home},paint){
  const m=new T.Matrix4();
  pail.getMatrixAt(slot,m);eq(m.determinant()===0,trial);
  const actor=trial?q.mesh:pail;
  const transform=trial?actor.matrixWorld:m.premultiply(actor.matrixWorld);
  const prop=extract(actor,transform,trial?'trolley':'pail'),base=extract(floor,floor.matrixWorld,'floor');
  if(!trial){
    eq(prop.length,1);eq(prop[0].tint,paint.multiplier);
    prop[0].tint=paint.colour.slice();
  }
  const triangles=prop.reduce((s,p)=>s+p.idx.length/3,0);
  eq(triangles,trial?14936:624);
  let foot=Infinity;
  for(const part of prop)for(const p of part.pts)foot=Math.min(foot,p[1]);
  assert(Math.abs(foot)<2e-6,'floor height '+foot);
  const notes={step:q.b.steps,trial,home,foot,triangles,age:q.age??null,angle:q.angle??0,
    pivot:q.pivot??null,transform:transform.toArray(),buffers:trial?hash(shape(q.mesh)):null,
    prop:hash(prop),floor:hash(base)};
  return {prop,glove:[],deck:[],base,notes};
}
const scenes=[
  [false,4425,'original','front'],[true,4425,'upright','front'],[true,4425,'detail','tools'],
  [true,4441,'tip','roll'],[true,4459,'half','roll'],[true,4468,'down','roll']
];
const turns=[
  [4419,'pail','cart',[[4890,4310],[18863,16821]],[0,0]],
  [4451,null,'hunter',[[0,0],[0,0]],[7561,7713]]
];
function bounds(source,camera){
  const [target,offset,span]=views[camera],aim=V(...target);
  const lens=new T.PerspectiveCamera(360/Math.PI*Math.atan(.5*span/V(...offset).length()),width/eye,.01,6);
  lens.position.copy(aim).add(V(...offset));lens.lookAt(aim);lens.updateMatrixWorld(true);
  const v=V(),edge={x:0,y:0};
  for(const part of source.prop)for(const pt of part.pts){
    // The detail intentionally crops the cabinet, not the push bar or tray.
    if(camera==='tools'&&pt[1]<.6)continue;
    v.fromArray(pt).project(lens);assert(Math.abs(v.z)<1);
    edge.x=Math.max(edge.x,Math.abs(v.x));edge.y=Math.max(edge.y,Math.abs(v.y));
  }
  return {lens,edge};
}

async function replay(pool,fitOnly=false){
  const paint=await pailPaint();
  const view=fitOnly?null:await sight(),cache=view?.batches();
  const work=new Map(),images=new Map(),checks=new Map();
  const session=await pair(pool,'run','left',(q,trial,fit)=>{
    for(const [on,step,key,camera] of scenes){
      if(q.b.steps!==step||on!==trial)continue;
      const source=capture(q,trial,fit,paint),{lens,edge}=bounds(source,camera);
      assert(!work.has(key));work.set(key,{source,camera,edge});
      if(fitOnly){
        const c=count(raster(lens,width*2,eye*2,source.prop,source.base));
        console.log('Fit',key,step,source.notes.foot,JSON.stringify(edge),JSON.stringify(c.pieces),JSON.stringify(c.obstacles));
      }
    }
    if(fitOnly)return;
    for(const [step,a,b,seen,through] of turns){
      if(q.b.steps!==step)continue;
      const key=trial?b:a,{notes,pixels}=view.frame(q,cache,fit),marks=notes.marks;
      eq(marks.map(m=>m.object.seen),seen[+trial]);eq(marks.map(m=>m.through),through);
      const anatomy=marks.map(m=>[m.actor,m.count.head??0,m.count.ear0??0,m.count.ear1??0,m.count.jaw??0]);
      const proof=hash([notes.lenses,notes.pose,notes.guard,notes.head,notes.mode,anatomy]);
      if(!trial)checks.set(step,proof);else eq(checks.get(step),proof);
      if(step===4451)for(const [,head,l,r,jaw] of anatomy)assert(head&&l&&r&&jaw);
      if(!key)continue;
      assert(!images.has(key));images.set(key,{notes,pixels});
      console.log('Depth',key,step,sha(pixels),proof,JSON.stringify(through));
    }
  });
  eq(work.size,6);
  if(fitOnly)return;
  eq(checks.size,2);eq(images.size,3);
  for(const [key,{source,camera,edge}] of work){
    const out=await expose(source,camera,false),n=out.notes,c=n.coverage;
    console.log('Light',key,sha(out.pixels),JSON.stringify(edge),JSON.stringify(c.pieces),JSON.stringify(c.obstacles));
    assert(edge.x<.98&&edge.y<.98,key);
    assert(c.seen>0&&c.footprint>0);eq(c.obstacles,{});eq(n.coloured,0);
    if(!n.trial)assert(c.pieces.pail>0);
    if(key==='upright')for(const p of ['drawer','pull','tyre','push bar','case','lock'])assert(c.pieces[p]>0,p);
    if(key==='detail')for(const p of ['spanners','drivers','clips','push bar','tray'])assert(c.pieces[p]>0,p);
    Object.assign(n,{edge});images.set(key,out);
  }
  const get=k=>images.get(k).notes;
  for(const k of ['view','step','floor','home'])eq(get('original')[k],get('upright')[k]);
  eq(get('original').home,get('tip').home);
  eq(new Set(['upright','detail','tip'].map(k=>get(k).prop)).size,1);
  eq(new Set(['upright','detail','tip','half','down'].map(k=>get(k).buffers)).size,1);
  eq(['tip','half','down'].map(k=>[get(k).view,get(k).age,get(k).pivot,Math.round(get(k).angle*1800/Math.PI)]),
    [['roll',0,'tyre',0],['roll',18,'tyre',496],['roll',27,'stop',900]]);
  eq([session.info.cues.knock,session.info.caught],[[4440],74.5]);
  eq(get('pail').lenses,get('cart').lenses);eq(get('cart').time,get('pail').time);
  const sessions={key:'run',hand:'left',pair:hash(session),full:session.info.full,checks:[...checks]};
  console.log('Replay',sessions.pair,sessions.full);
  return {images,sessions,paint};
}
export async function plates(op,dest='out/work/plates512'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await museum(),{images,sessions,paint}=await replay(pool);
  eq(images.size,spec.flatMap(s=>s[2]).length);
  const evidence={renderer,sessions,views,scenes,turns,assets:pool.assets,paint};
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const [j,[kind,left,right]] of list.entries()){
      const {pixels,notes}=images.get(kind);
      eq(pixels.length,eye*width*3);assert(!seen.has(kind));seen.add(kind);
      rows.push(Buffer.concat([headings[j],pixels]));
      used.push({row:kind,y:band+j*rh,left,right,input:sha(pixels),...notes});
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(j*row.length,(j+1)*row.length);
      let err=0;for(let i=0;i<row.length;i++)err+=Math.abs(row[i]-decoded[i]);
      const mean=+(err/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb),master:sha(master),metric});
    files.set(name,jpg);
  }
  eq(new Set(pictures.flatMap(p=>p.used.map(u=>u.input))).size,seen.size);
  eq(new Set(pictures.map(p=>p.sha)).size,spec.length);eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer,evidence,proof:hash(evidence),band,quality,pictures};
  files.set('record.json',Buffer.from(JSON.stringify(doc,null,2)+'\n'));
  if(op==='write'){
    space([...files.values()].reduce((total,b)=>total+b.length+4096,8192));fs.mkdirSync(dest);
    for(const [f,b] of files)fs.writeFileSync(join(dest,f),b,{flag:'wx',flush:true});
  }
  const shipped=op==='delivered';
  eq(fs.readdirSync(dest).sort(),shipped?['record.json']:[...files.keys()].sort());
  if(shipped){
    eq(fs.realpathSync('deliver'),resolve('deliver'));
    const expected=pictures.map(p=>p.name).sort();
    const got=fs.readdirSync('deliver').filter(f=>pictures.some(p=>f.startsWith('Horror VR Game - '+p.n+' - ')));
    eq(got.sort(),expected);
  }
  for(const [f,b] of files){
    const p=join(shipped&&f!=='record.json'?'deliver':dest,f);
    eq(fs.realpathSync(p),resolve(p));eq(fs.lstatSync(p).nlink,1);
    assert(read(p).equals(b),f);console.log('Verified',f,op,b.length,sha(b));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);
  else if(op==='framing')await replay(await museum(),true);
  else await plates(op,dest);
}
