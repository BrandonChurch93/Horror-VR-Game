// R753. Compare the installed tray with the N7 trial in a fixed light,
// follow the actual trajectory through D3 and inspect the Listener at
// the guard's head pose. These are diagnostic views, not game frames.
// node tools/lib/tins-plates.mjs labels
// node tools/lib/tins-plates.mjs framing
// node tools/lib/tins-plates.mjs write|read|delivered out/work/plates510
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
import {inputs,outcome,shape} from './tins-check.mjs';
import {prepare,run} from './tins-route.mjs';
import {mount} from './tins-object.mjs';
import {doors} from './tins-contact.mjs';
import {stereo} from './unhook-plates.mjs';
import {light,views as previousViews} from './caddy-light.mjs';
import {raster,count} from './vessel-raster.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const V=(...p)=>new T.Vector3(...p);
const renderer='Workshop objects under a work light, then stereo depth at the doorway. Not game lighting, a VR recording or a performance test.';
const views={
  floor:[[38.7,.169,7.7],[-.205,.417,1.25],.494],
  grip:[[38.7,.191,7.69],[-.28,.158,1.16],.47],
  launch:[[38.89,1.066,8.06],[.24,.253,1.21],.567],
  landing:[[35.51,.195,10.205],[.23,.327,1.19],.55]
};
async function expose(scene,camera,cut){
  const key='tins:'+camera;
  assert(!Object.hasOwn(previousViews,key)&&Object.hasOwn(views,camera));
  previousViews[key]=views[camera];
  try{
    const out=await light(scene,key,cut,width,eye);
    eq(out.notes.view,key);out.notes.view=camera;
    return out;
  }finally{delete previousViews[key];}
}

export const spec=[
  [1641,'Workshop tray and trial paint tins at the left grip under a work light',[
    ['tray','Workshop floor   /   Original tray','Work light   ·   970',false],
    ['stack','Same spot   /   Trial paint tins','Work light   ·   970',false],
    ['hand','Left grip   /   Base still on floor','Work light   ·   1021',false]]],
  [1642,'Throwing the paint tins through the Workshop doors under a work light',[
    ['release','Clear of the glove','Work light   ·   3581',false],
    ['before','At the door   /   61 mm up','Work light   ·   3613',false],
    ['floor','Landed   /   56 mm from the leaf','Work light   ·   3614',false]]],
  [1643,'Listener stand-in after the throw and at the catch with the tins still held in stereo depth',[
    ['noise','Throw   /   Following the clatter','Stereo depth   ·   61 s',false],
    ['kept','Carry   /   Still on patrol','Stereo depth   ·   61 s',false],
    ['caught','Carry   /   Caught after a brief walk','Stereo depth   ·   62.75 s',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));

// Take the actual world matrices, vertex colours, and bone deformation
// from the pictured draw. Retain the indexed groups for the work lamp.
const material=(part,piece,tint,obj=true)=>({part,piece,tint,obj,surface:piece,pts:[],idx:[]});
// Copy the buffers before the next input sample. Keep every seam and
// every actual triangle. For the glove use the posed vertices (including
// the mirrored wrist); two extra attributes carry the wear mask.
function extract(o,m=o.matrixWorld,kind='tins',color=o.material.color){
  let g=o.geometry;
  const glove=o.isSkinnedMesh;
  if(glove){
    g=g.clone();o.skeleton.update();const p=g.attributes.position,v=V();
    for(let i=0;i<p.count;i++){
      o.getVertexPosition(i,v);p.setXYZ(i,v.x,v.y,v.z);
    }
    g.computeVertexNormals();
  }
  const {position:P,normal:N,color:C}=g.attributes;
  const normal=new T.Matrix3().getNormalMatrix(m);
  const parts=[];
  const painted=kind==='tins';
  const ranges=painted?o.userData.parts:[{piece:kind,start:0,end:P.count,first:0,count:g.index.count}];
  const p=V(),n=V();
  let all=0;
  for(const {piece,start,end,first,count} of ranges){
    const tint=painted?[C.getX(start),C.getY(start),C.getZ(start)]:color.toArray();
    const group=material(kind,piece,tint,['tray','tins','glove'].includes(kind));
    for(let j=start;j<end;j++){
      p.fromBufferAttribute(P,j).applyMatrix4(m);
      n.fromBufferAttribute(N,j).applyNormalMatrix(normal);
      group.pts.push([p.x,p.y,p.z,n.x,n.y,n.z,glove?C.getX(j):0,glove?C.getY(j):0]);
    }
    for(let j=first;j<first+count;j++){
      const k=g.index.getX(j);assert(k>=start&&k<end);
      group.idx.push(k-start);
    }
    parts.push(group);all+=count;
  }
  eq(all,g.index.count);
  if(glove)g.dispose();
  return parts;
}


function capture(q,camera,showHand){
  const {pool,b,o,i,trial,state,copy}=q;
  const mat=new T.Matrix4(),bin=pool.old[0];
  bin.getMatrixAt(pool.index,mat);eq(mat.determinant()===0,!!trial);
  const prop=trial?extract(trial.mesh):extract(bin,mat.premultiply(bin.matrixWorld),'tray');
  const hand=pool.hands.left.mesh;
  const glove=showHand?extract(hand,hand.matrixWorld,'glove'):[];
  const floors=[pool.floor,pool.room.group.getObjectByName('corridor_floor')];
  const base=floors.flatMap(m=>extract(m,m.matrixWorld,'floor'));
  const deck=camera==='landing'?doors(pool).flatMap(({leaf,m,name})=>extract(leaf,m,name)):[];
  const triangles=prop.reduce((s,p)=>s+p.idx.length/3,0);
  eq(triangles,trial?15972:200);
  if(deck.length)eq(deck.reduce((n,d)=>n+d.idx.length/3,0),296);
  const foot=Math.min(...prop.flatMap(f=>f.pts.map(p=>p[1])));
  assert(Math.abs(foot-copy.at[1])<2e-6);
  const notes={step:b.steps,hand:q.hand,grip:state.hand,inHand:b.holding===i,air:o.air,trial:!!trial,
    triangles,at:copy.at,foot,turn:copy.turn,room:copy.room,buffers:trial?hash(shape(trial.mesh)):null,
    prop:hash(prop),glove:hash(glove),deck:hash(deck),floor:hash(base)};
  return {prop,glove,deck,base,notes};
}

const scenes=[
  ['stock',false,false,[[970,'tray','floor',false]]],
  ['cast',true,false,[[970,'stack','floor',false],[1021,'hand','grip',true],
    [3581,'release','launch',true],[3613,'before','landing',false],[3614,'floor','landing',false]]],
  ['carry',true,true,[]]
];
const turns=[
  ['noise','cast',3662,'hunt',4917,4930],
  ['kept','carry',3662,'patrol',1815,1820],
  ['caught','carry',3766,'hunt',35835,33364]
];
function bounds(source,camera){
  const [target,offset,span]=views[camera],aim=V(...target);
  const lens=new T.PerspectiveCamera(360/Math.PI*Math.atan(.5*span/V(...offset).length()),width/eye,.01,6);
  lens.position.copy(aim).add(V(...offset));lens.lookAt(aim);lens.updateMatrixWorld(true);
  const v=V(),edge={x:0,y:0};
  for(const part of [...source.prop,...source.glove])for(const pt of part.pts){
    v.fromArray(pt).project(lens);assert(Math.abs(v.z)<1);
    edge.x=Math.max(edge.x,Math.abs(v.x));edge.y=Math.max(edge.y,Math.abs(v.y));
  }
  return {lens,edge};
}
// Check all six camera fits without computing shadows or writing files.
export async function framing(){
  const pool=await prepare();
  for(const [id,on,hold,marks] of scenes){
    if(!marks.length)continue;
    await run(pool,inputs('stride','left',hold),{mount:on?mount:undefined,observe(q){
      for(const [s,key,camera,palm] of marks){
        if(s!==q.b.steps)continue;
        const src=capture(q,camera,palm),{lens,edge}=bounds(src,camera);
        const c=count(raster(lens,width*2,eye*2,src.prop.concat(src.glove),src.deck.concat(src.base)));
        const n=src.notes;
        console.log('Fit',key,id,s,n.room,n.inHand,n.air,n.foot,JSON.stringify(edge),JSON.stringify(c));
      }
    }});
  }
}
async function replay(pool){
  const {frame,batches}=await stereo(),images=new Map(),sessions={},work=new Map();
  for(const [id,on,hold,marks] of scenes){
    const k='stride',hand='left',rows=inputs(k,hand,hold),cache=batches();
    function observe(q){
      for(const [s,key,camera,palm] of marks){
        if(q.b.steps!==s)continue;
        assert(!work.has(key));work.set(key,{id,source:capture(q,camera,palm),camera});
      }
      for(const [key,which,s,mode,left,right] of turns){
        if(which!==id||q.b.steps!==s)continue;
        const {notes,pixels}=frame(q,cache);
        notes.mode=q.session.night.C[2].mode;notes.id=id;
        eq([notes.time,notes.mode],[s===3662?61:62.75,mode]);assert(!images.has(key));
        eq(notes.marks.map(m=>m.through),[left,right]);
        for(const e of notes.marks)for(const p of ['head','ear0','ear1'])assert(e.count[p]>0,p);
        // The two views at contact have no uncovered jaw samples.
        // Don't substitute a later lunge pose, or draw through the head.
        const parts=notes.marks.map(m=>[m.count.head,m.count.jaw??0,m.count.ear0,m.count.ear1,m.behind]);
        eq(parts,{
          noise:[[589,84,451,391,0],[595,81,456,394,0]],
          kept:[[246,55,181,116,0],[246,53,180,115,0]],
          caught:[[4839,0,6035,1688,961],[4712,0,5561,694,2060]]
        }[key]);
        images.set(key,{notes,pixels});
        console.log('Depth',key,sha(pixels),JSON.stringify(notes.marks.map(o=>
          [o.through,o.count.head,o.count.jaw??0,o.count.ear0,o.count.ear1,o.behind])));
      }
    }
    const r=await run(pool,rows,{hand,mount:on?mount:undefined,observe});
    const rec=sessions[id]={k,hand,hold,tape:hash(rows),full:hash(r),result:outcome(r,k,hold)};
    console.log('Replay',id,hash(rec));
  }
  eq(sessions.stock,sessions.cast);
  const get=key=>images.get(key).notes;
  for(const p of ['guard','head','lenses'])eq(get('noise')[p],get('kept')[p]);
  assert.notEqual(get('noise').pose,get('kept').pose);eq(get('caught').time,sessions.carry.result.end);
  eq(work.size,6);
  for(const [key,{id,source,camera}] of work){
    const out=await expose(source,camera,false),n=out.notes;
    const {edge}=bounds(source,camera);
    const c=n.coverage;
    console.log('Light',key,sha(out.pixels),JSON.stringify(edge),JSON.stringify(c.pieces),JSON.stringify(c.obstacles));
    assert(edge.x<.98&&edge.y<.98,key);
    assert(c.seen>0&&c.footprint>0);eq(c.obstacles,{});eq(n.coloured,0);
    eq(!!c.pieces.glove,source.glove.length>0);
    if(n.trial)for(const p of ['oxide stamp','verdigris stamp','bail','handle'])assert(c.pieces[p]>0,key+' '+p);
    else assert(c.pieces.tray>0);
    Object.assign(n,{id,edge});images.set(key,out);
  }
  for(const k of ['view','step','floor','at','turn','room'])eq(get('tray')[k],get('stack')[k]);
  eq(get('hand').inHand,true);eq(get('hand').foot,0);
  eq([get('release').air,get('before').air,get('floor').air],[true,true,false]);
  eq([Math.round(get('before').foot*1000),get('floor').foot,get('floor').room],[61,0,'corridor']);
  eq(get('before').deck,get('floor').deck);
  eq(get('before').view,get('floor').view);
  eq(new Set(['stack','hand','release','before','floor'].map(key=>get(key).buffers)).size,1);
  return {images,sessions};
}
export async function plates(op,dest='out/work/plates510'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await prepare(),{images,sessions}=await replay(pool);
  eq(images.size,spec.flatMap(s=>s[2]).length);
  const evidence={renderer,sessions,views,scenes,turns,assets:pool.assets};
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
  else if(op==='framing')await framing();
  else await plates(op,dest);
}
