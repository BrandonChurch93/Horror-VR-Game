// R764. Observe the installed tray and its removable replacement at
// the same anchors. The first two sheets are work-light studies of
// the meshes, not gameplay. The last uses the actual guard lenses.
// node tools/lib/alms-plates.mjs labels|framing|sight
// node tools/lib/alms-plates.mjs write|read|delivered out/work/plates521
// node tools/lib/alms-plates.mjs glance-write|glance-read|glance-delivered out/work/glance521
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
import {seed,outcome,shape} from './alms-check.mjs';
import {prepare,run} from './tins-route.mjs';
import {mount} from './alms-object.mjs';
import {exposed} from './alms-contact.mjs';
import {stereo} from './unhook-plates.mjs';
import {light,views as previousViews} from './caddy-light.mjs';
import {raster,count} from './vessel-raster.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const V=(...p)=>new T.Vector3(...p);
const renderer='Lobby tray under a work light, then stereo depth at the replayed guard lenses. Not game lighting, a headset recording or a performance test.';
export const views={
  spot:[[25.5,.161,34.5],[-1.08,.58,.61],.483],
  take:[[25.52,.196,34.51],[-1.04,.41,.74],.508],
  drop:[[25.96,1.04,34.15],[-1.21,.47,-.34],.533],
  rest:[[25.96,.197,34.115],[-1.1,.514,.56],.516]
};
export async function expose(scene,camera,cut,angles=views){
  const key='alms:'+camera;
  assert(!Object.hasOwn(previousViews,key)&&Object.hasOwn(angles,camera));
  previousViews[key]=angles[camera];
  try{
    const out=await light(scene,key,cut,width,eye);
    eq(out.notes.view,key);out.notes.view=camera;
    return out;
  }finally{delete previousViews[key];}
}

export const spec=[
  [1679,'Lobby stand-in and trial coin tray at the left grip under a work light',[
    ['stock','Lobby floor   /   Original tray','Work light   ·   264',false],
    ['coins','Same spot   /   Donation tray','Work light   ·   264',false],
    ['take','Left grip   /   Glove clips handle','Work light   ·   315',true]]],
  [1680,'Dropping the coin tray and picking it up again with the right glove under a work light',[
    ['drop','Right hand   /   Letting go','Work light   ·   364',false],
    ['land','First contact with the floor','Work light   ·   388',false],
    ['again','Picking it up   /   Glove clips handle','Work light   ·   443',true]]],
  [1681,'The Listener stand-in after a throw and on the same run with the tray held in stereo depth',[
    ['turn','Throw   /   Searching by the tray','Stereo depth   ·   53 s',false],
    ['hunt','Carry   /   Closing in on the guard','Stereo depth   ·   53 s',false],
    ['catch','Carry   /   Caught, head out of view','Stereo depth   ·   53.25 s',true]]]
];
export const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const glanceSpec=[
  [1682,'Looking down at the Listener stand-in on the same last step and at the catch in stereo depth',[
    ['edge','Carry   /   Head out of right eye','Stereo depth   ·   3195',true],
    ['dip','Same step   /   Looking 25° lower','Stereo depth   ·   3195',false],
    ['low','Caught   /   Head in both eyes','Stereo depth   ·   3196',false]]]
];

// Take the actual world matrices, vertex colours, and bone deformation
// from the pictured draw. Retain the indexed groups for the work lamp.
const material=(part,piece,tint,obj=true)=>({part,piece,tint,obj,surface:piece,pts:[],idx:[]});
// Copy the buffers before the next input sample. Keep every seam and
// every actual triangle. For the glove use the posed vertices (including
// the mirrored wrist); two extra attributes carry the wear mask.
function extract(o,m=o.matrixWorld,kind='coins',color=o.material.color){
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
  const painted=kind==='coins';
  const ranges=painted?o.userData.parts:[{piece:kind,start:0,end:P.count,first:0,count:g.index.count}];
  const p=V(),n=V();
  let all=0;
  for(const {piece,start,end,first,count} of ranges){
    const tint=painted?[C.getX(start),C.getY(start),C.getZ(start)]:color.toArray();
    const group=material(kind,piece,tint,['tray','coins','glove'].includes(kind));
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


export function capture(q,showHand,layout){
  const {pool,b,o,i,trial,state,copy}=q;
  const mat=new T.Matrix4(),bin=pool.old[0];
  bin.getMatrixAt(pool.index,mat);eq(mat.determinant()===0,!!trial);
  const prop=trial?extract(trial.mesh):extract(bin,mat.premultiply(bin.matrixWorld),'tray');
  const hand=pool.hands.left.mesh;
  const glove=showHand?extract(hand,hand.matrixWorld,'glove'):[];
  const base=extract(pool.floor,pool.floor.matrixWorld,'floor'),deck=[];
  const triangles=prop.reduce((s,p)=>s+p.idx.length/3,0);
  eq(triangles,trial?(layout?.triangles??13080):200);
  const foot=Math.min(...prop.flatMap(f=>f.pts.map(p=>p[1])));
  assert(Math.abs(foot-copy.at[1])<2e-6);
  const notes={step:b.steps,hand:q.hand,grip:state.hand,inHand:b.holding===i,air:o.air,trial:!!trial,
    triangles,at:copy.at,foot,turn:copy.turn,room:copy.room,buffers:trial?hash(shape(trial.mesh,layout)):null,
    prop:hash(prop),glove:hash(glove),floor:hash(base)};
  return {prop,glove,deck,base,notes};
}

const scenes=[
  ['original','left','drop',false,false,[[264,'stock','spot',false]]],
  ['lift','left','drop',true,false,[[264,'coins','spot',false],[315,'take','take',true]]],
  ['return','right','drop',true,false,[[364,'drop','drop',true],[388,'land','rest',false],[443,'again','rest',true]]],
  ['throw','left','dash',true,false,[]],
  ['keep','left','dash',true,true,[]]
];
const turns=[
  ['turn','throw',3181,'search',53,[5898,5942]],
  ['hunt','keep',3181,'hunt',53,[10880,11136]],
  ['catch','keep',3196,'hunt',53.25,[29632,28010]]
];
export function bounds(source,camera,angles=views){
  const [target,offset,span]=angles[camera],aim=V(...target);
  const lens=new T.PerspectiveCamera(360/Math.PI*Math.atan(.5*span/V(...offset).length()),width/eye,.01,6);
  lens.position.copy(aim).add(V(...offset));lens.lookAt(aim);lens.updateMatrixWorld(true);
  const v=V(),edge={x:0,y:0};
  for(const part of [...source.prop,...source.glove])for(const pt of part.pts){
    v.fromArray(pt).project(lens);assert(Math.abs(v.z)<1);
    edge.x=Math.max(edge.x,Math.abs(v.x));edge.y=Math.max(edge.y,Math.abs(v.y));
  }
  return {lens,edge};
}
// Test the crop using all vertices, including those behind a surface.
export async function framing(){
  const pool=await prepare('N29');
  for(const [id,hand,k,on,hold,marks] of scenes){
    if(!marks.length)continue;
    await run(pool,exposed(k,hold),{seed,hand,mount:on?mount:undefined,observe(q){
      for(const [s,key,camera,palm] of marks){
        if(s!==q.b.steps)continue;
        const src=capture(q,palm),{lens,edge}=bounds(src,camera);
        const c=count(raster(lens,width*2,eye*2,src.prop.concat(src.glove),src.base));
        const n=src.notes;
        console.log('Fit',key,id,s,n.room,n.inHand,n.air,n.foot,JSON.stringify(edge),JSON.stringify(c));
      }
    }});
  }
}

async function replay(pool){
  const {frame,batches}=await stereo(),images=new Map(),sessions={},work=new Map();
  for(const [id,hand,k,on,hold,marks] of scenes){
    const rows=exposed(k,hold),cache=batches();
    function observe(q){
      for(const [s,key,camera,palm] of marks){
        if(q.b.steps!==s)continue;
        assert(!work.has(key));work.set(key,{id,source:capture(q,palm),camera});
      }
      for(const [key,which,s,mode,time,visible] of turns){
        if(which!==id||q.b.steps!==s)continue;
        const {notes,pixels}=frame(q,cache);
        notes.mode=q.session.night.C[2].mode;notes.id=id;
        notes.location=q.actors.rigs[2].group?.position.toArray()??null;
        eq([notes.time,notes.mode],[time,mode]);assert(!images.has(key));
        eq(notes.marks.map(m=>m.through),visible);
        const anatomy=notes.marks.map(({count:c,behind})=>[c.head??0,c.ear0??0,c.ear1??0,c.jaw??0,behind]);
        console.log('Depth',key,sha(pixels),JSON.stringify(anatomy));
        if(key==='catch'){
          // Use first contact even though the head is off screen.
          // No later pose, turn, or pasted face.
          eq(anatomy.map(m=>m[0]),[0,0]);
        }else for(const m of anatomy)assert(m.slice(0,4).every(n=>n>0));
        images.set(key,{notes,pixels});
      }
    }
    const r=await run(pool,rows,{hand,seed,mount:on?mount:undefined,observe});
    const rec=sessions[id]={k,hand,hold,tape:hash(rows),full:hash(r),body:r.body,rules:r.rules,result:outcome(r,k,hold)};
    console.log('Replay',id,hash(rec));
  }
  eq(sessions.original,sessions.lift);
  const get=key=>images.get(key).notes;
  for(const p of ['guard','head','lenses'])eq(get('turn')[p],get('hunt')[p]);
  assert.notEqual(get('turn').pose,get('hunt').pose);
  eq(get('catch').time,sessions.keep.result.end);
  eq(sessions.throw.result.hidden,3616);
  eq(work.size,6);
  for(const [key,{id,source,camera}] of work){
    const out=await expose(source,camera,false),n=out.notes;
    const {edge}=bounds(source,camera);
    const c=n.coverage;
    console.log('Light',key,sha(out.pixels),JSON.stringify(edge),JSON.stringify(c.pieces),JSON.stringify(c.obstacles));
    assert(edge.x<.98&&edge.y<.98,key);
    assert(c.seen>0&&c.footprint>0);eq(c.obstacles,{});eq(n.coloured,0);
    eq(!!c.pieces.glove,source.glove.length>0);
    if(n.trial)for(const p of ['DONATIONS','coins','stamp','bail'])assert(c.pieces[p]>0,key+' '+p);
    else assert(c.pieces.tray>0);
    Object.assign(n,{id,edge});images.set(key,out);
  }
  for(const k of ['view','step','floor','at','turn','room'])eq(get('stock')[k],get('coins')[k]);
  for(const k of ['coins','take','land','again'])eq(get(k).foot,0);
  eq([get('take').inHand,get('take').hand],[true,'left']);
  eq([get('drop').air,get('land').air,get('again').air],[true,false,false]);
  eq([get('drop').inHand,get('land').inHand,get('again').inHand],[false,false,true]);
  eq([get('drop').hand,get('again').hand],['right','right']);
  for(const k of ['prop','view','floor','at','turn','room'])eq(get('land')[k],get('again')[k]);
  eq(new Set(['coins','take','drop','land','again'].map(key=>get(key).buffers)).size,1);
  return {images,sessions};
}
// A blank head mask can mean occlusion, a subpixel sliver, or an exit
// from the eye. Test the six *homogeneous* clip planes independently
// with every vertex. Negative maximum on one plane excludes the whole
// mesh, including its edges and the back faces. Never divide by w.
function outline(mesh,lens,mark){
  assert(mesh.isMesh&&mesh.geometry.type==='SphereGeometry');
  const p=mesh.geometry.attributes.position,v=new T.Vector4();
  const project=new T.Matrix4().fromArray(lens.proj)
    .multiply(new T.Matrix4().fromArray(lens.view).invert()).multiply(mesh.matrixWorld);
  const maxima=Array(6).fill(-Infinity);
  for(let j=0;j<p.count;j++){
    v.set(p.getX(j),p.getY(j),p.getZ(j),1).applyMatrix4(project);
    const {x,y,z,w}=v;
    [w+x,w-x,w+y,w-y,w+z,w-z].forEach((d,k)=>{maxima[k]=Math.max(maxima[k],d);});
  }
  assert(maxima.every(Number.isFinite));
  const beyond=['left','right','bottom','top','near','far'].filter((_,j)=>maxima[j]<-1e-6);
  if(beyond.length)eq(mark.projected,0);
  const {count,overHead,through,projected,behind,cover}=mark;
  const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
  eq(sum(count),eye*eye);eq(through,mark.all);eq(behind,sum(cover));
  const head=count.head??0;
  eq(head+sum(overHead),projected);
  return {head,projected,through,body:count.body??0,jaw:count.jaw??0,covered:overHead,
    beyond,mask:mark.mask};
}

// Same controller samples and same chase. In the last run change only
// the recorded head pitch, before the input reader, as a player could.
// This is a control, not an automatic camera turn or a change to play.
export async function sight(pool,images,install=mount,compare){
  pool??=await prepare('N29',true);
  const viewer=await stereo(),all={};
  for(const [kind,hold,tilt] of [['throw',false,0],['keep',true,0],['lower',true,25]]){
    const rows=exposed('dash',hold),fixed=viewer.batches(),frames=[];
    // Batch only static geometry across frames. A swivel can change
    // vertex positions without a change to the mesh's world matrix.
    const cache=(o,...args)=>(o.geometry.attributes.position.usage===T.DynamicDrawUsage?
      viewer.batches():fixed)(o,...args);
    if(tilt){
      let step=0,changed=0;
      for(const [j,row] of rows.entries()){
        if(j>=2)step+=row.n;
        if(step<=3151||step>3196)continue;
        eq(row.n,1);
        const a=-T.MathUtils.degToRad(tilt)*T.MathUtils.smoothstep(step,3151,3181);
        const q=new T.Quaternion().fromArray(row.head,3);
        q.multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),a));
        q.toArray(row.head,3);changed++;
      }
      eq(changed,45);
    }
    const result=await run(pool,rows,{hand:'left',seed,mount:install,observe(q){
      const step=q.b.steps;if(step<3181||step>3196)return;
      eq(step,3181+frames.length);
      const key=kind==='keep'&&step===3195?'edge':
        kind==='lower'&&step>=3195?step===3195?'dip':'low':null;
      const {notes:n,pixels}=viewer.frame(q,cache,Boolean(key&&images),
        compare?masks=>compare(kind,step,masks):undefined);
      if(pixels){
        assert(!images.has(key));
        images.set(key,{pixels,notes:{...n,id:kind,tilt,mode:q.session.night.C[2].mode}});
      }
      const eyes=n.marks.map((m,j)=>outline(q.actors.rigs[2].head,n.lenses[j],m));
      const frame={step,guard:n.guard,head:n.head,pose:n.pose,lenses:hash(n.lenses),eyes};
      if(kind!=='throw'){
        const ref=all[kind==='keep'?'throw':'keep'].frames[frames.length];
        eq(frame.guard,ref.guard);
        if(tilt){eq(ref.pose,frame.pose);assert.notEqual(frame.lenses,ref.lenses);}
        else {eq(ref.head,frame.head);eq(ref.lenses,frame.lenses);}
      }
      frames.push(frame);
    }});
    eq(frames.length,16);
    const runData={tape:hash(rows),full:hash(result),rules:result.rules,outcome:outcome(result,'dash',hold),frames};
    if(tilt){eq(runData.rules,all.keep.rules);eq(runData.outcome,all.keep.outcome);}
    all[kind]=runData;
    if(!images)console.log('Interval',kind,hash(runData),JSON.stringify(runData));
  }
  for(const k of ['throw','keep','lower']){
    for(const {step,eyes} of all[k].frames)for(const [e,m] of eyes.entries()){
      assert(m.body>0);
      const out=k==='keep'&&(step===3196||step===3195&&e===1);
      eq(m.beyond,!out?[]:step===3196?['left','bottom']:['left']);
      eq(m.head>0,!out);
    }
  }
  eq(all.keep.frames.at(-2).eyes.map(m=>m.head),[106,0]);
  eq(all.lower.frames.at(-1).eyes.map(m=>m.head),[6479,3782]);
  console.log('Sight',hash(all));
  return all;
}
export async function plates(op,dest){
  const glance=op.startsWith('glance-'),sheets=glance?glanceSpec:spec;
  if(glance)op=op.slice(7);
  dest??=glance?'out/work/glance521':'out/work/plates521';
  assert(spec.length>=cfg.attachments[0]&&spec.length+glanceSpec.length<=cfg.attachments[1]);
  return assemble(op,dest,sheets,async()=>{
    const pool=await prepare('N29',true);
    const {images,sessions}=glance?{images:new Map()}:await replay(pool);
    const evidence=glance?{renderer,interval:await sight(pool,images),assets:pool.assets}:
      {renderer,sessions,views,scenes,turns,assets:pool.assets};
    return {images,evidence};
  });
}

// Reuse the same headings, unmodified RGB rows and decoder checks for
// paired replays. A read rebuilds each picture, including its metadata.
export async function assemble(op,dest,sheets,build){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  sheets.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const {images,evidence}=await build(),{renderer}=evidence;
  eq(images.size,sheets.flatMap(s=>s[2]).length);
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of sheets){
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
  eq(new Set(pictures.map(p=>p.sha)).size,sheets.length);eq(files.size,pictures.length);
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
  if(op==='labels')[...spec,...glanceSpec].forEach(labels);
  else if(op==='framing')await framing();
  else if(op==='sight')await sight();
  else await plates(op,dest);
}
