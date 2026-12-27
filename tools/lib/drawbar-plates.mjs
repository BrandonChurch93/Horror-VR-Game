// R751. Hold the camera still while the grip rises. Keep the work
// lamps, the wrist overlay and the separate depth test out of play.
// node tools/lib/drawbar-plates.mjs labels
// node tools/lib/drawbar-plates.mjs write|read|delivered out/work/plates508
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {prepare} from './caddy-route.mjs';
import {summary} from './caddy-check.mjs';
import * as T from 'three';
import {copy as prior} from './unhook-copy.mjs';
import {copy} from './drawbar-copy.mjs';
import {tape,mm} from './drawbar-check.mjs';
import {moving} from './unhook-wake.mjs';
import {stereo} from './unhook-plates.mjs';
import {collider} from './caddy-contact.mjs';
import {capture,views as previousViews,light} from './caddy-light.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Three work-light tests on the meshes, then stereo depth in the corridor. Not game lighting, a VR recording or a performance test.';
const views={
  high:[[15.6,1.283,10.602],[.42,.235,1.45],.684],
  return:[[15.6,1.364,10.60],[-.65,.315,1.31],.516],
  cast:[[15.939,1.551,10.636],[-.29,.31,1.72],.993]
};
async function expose(scene,camera,cut){
  const key='drawbar:'+camera;
  assert(!Object.hasOwn(previousViews,key)&&Object.hasOwn(views,camera));
  previousViews[key]=views[camera];
  try{
    const out=await light(scene,key,cut,width,eye);
    eq(out.notes.view,key);out.notes.view=camera;
    return out;
  }finally{delete previousViews[key];}
}
export const spec=[
  [1634,'Left glove on the fixed and sliding bottle handles under a work light',[
    ['empty','Left glove   /   Empty fist','Before the grip   ·   1090',false],
    ['fixed','Fixed handle   /   Held','207 mm gap   ·   1100',true],
    ['raised','Sliding handle   /   Held','36 mm gap   ·   1100',false]]],
  [1635,'Right glove letting go as the bottle handle slides down under a work light',[
    ['grasp','Right glove   /   Gripping','Handle up 204 mm   ·   1100',false],
    ['part','Opening the hand','Handle up 85 mm   ·   1105',false],
    ['rest','Handle back down','Wrist aligned   ·   1109',false]]],
  [1636,'Right wrist drifting after the sideways throw under a work light',[
    ['launch','Sideways throw   /   Release','55 mm gap   ·   1140',false],
    ['trail','Widest gap after release','139 mm gap   ·   1147',true],
    ['free','Glove clear of the handle','Wrist aligned   ·   1156',false]]],
  [1637,'Listener stand-in gaining on the sprint after the right hand drop in stereo depth',[
    ['across','Listener   /   Across the corridor','Stereo depth   ·   57.00 s',false],
    ['close','Gaining on the sprint','Stereo depth   ·   57.75 s',false],
    ['caught','Caught after the later drop','Stereo depth   ·   58.50 s',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const scenes=[
  ['rigid','rise','left',false,[[1100,'fixed','high']]],
  ['high','rise','left',true,[[1090,'empty','high'],[1100,'raised','high']]],
  ['return','brief','right',true,[[1100,'grasp','return'],[1105,'part','return'],[1109,'rest','return']]],
  ['leftBase','swing','left',false,[]],['leftThrow','swing','left',true,[]],
  ['rightBase','swing','right',false,[]],
  ['rightThrow','swing','right',true,[[1140,'launch','cast'],[1147,'trail','cast'],[1156,'free','cast']]]
];

// A projected plus is the input origin, the ring the displayed wrist.
// Keep their coordinates in the record, including when they coincide.
// Recreate the light camera rather than fitting any marks by eye.
async function annotate(out,source){
  const {notes:n,pixels}=out,[look,from,span]=views[n.view];
  const point=a=>new T.Vector3(...a),aim=point(look),offset=point(from);
  const camera=new T.PerspectiveCamera(360/Math.PI*Math.atan(.5*span/offset.length()),width/eye,.01,6);
  camera.position.copy(offset).add(aim);camera.lookAt(aim);camera.updateMatrixWorld(true);
  // The quick release is a close-up. In the two whole-object comparisons
  // keep every vertex on both the glove and carrier inside the crop.
  if(n.view!=='return'){
    const edge={x:0,y:0},v=new T.Vector3();
    for(const part of [...source.prop,...source.glove])for(const p of part.pts){
      v.fromArray(p).project(camera);
      edge.x=Math.max(edge.x,Math.abs(v.x));edge.y=Math.max(edge.y,Math.abs(v.y));
    }
    assert(edge.x<.96&&edge.y<.96,n.view+' at '+n.step+': '+JSON.stringify(edge));
    n.border=edge;
  }
  const project=a=>{
    const v=point(a).project(camera),x=width*(v.x+1)/2,y=eye*(1-v.y)/2;
    assert(x>26&&x<width-26&&y>26&&y<eye-26&&Math.abs(v.z)<1);
    return [x,y].map(t=>+t.toFixed(3));
  };
  const [x,y]=project(n.wrist),[u,v]=project(n.grip);
  n.marks={ring:[x,y],plus:[u,v],scene:sha(pixels)};
  const leader=Math.hypot(u-x,v-y)>32?
    '<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke-dasharray="5 7" />':'';
  const ring='<circle cx="'+x+'" cy="'+y+'" r="14"/>';
  const plus='<path d="M'+(u-8)+' '+v+'h16 M'+u+' '+(v-8)+'v16"/>';
  const layer=(col,w,body)=>'<g fill="none" stroke="'+col+'" stroke-width="'+w+'">'+body+'</g>';
  const icon='<g transform="translate(38 42)">'+
    '<circle r="9" cx="0" cy="0" stroke="#ffc679" stroke-width="3" fill="none"/>'+
    '<path d="M113 0h16 M121 -8v16" stroke="#85e6ff" stroke-width="3"/>'+
    '<text x="20" y="7">Wrist</text><text x="140" y="7">Controller</text></g>';
  const legend='<rect x="18" y="19" width="284" height="45" rx="10" fill="#0b1822" opacity=".89"/>'+icon;
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+eye+
    '" font-size="20" fill="#f4f6f7" font-family="DejaVu Sans" stroke-linecap="round">'+
    layer('#08131c',4,leader)+layer('#edf4ed',1.6,leader)+layer('#09131a',6,ring+plus)+
    layer('#ffc679',3,ring)+layer('#85e6ff',3,plus)+legend+'</svg>';
  out.pixels=await sharp(pixels,{raw:{width,height:eye,channels:3}}).composite([{input:Buffer.from(svg)}])
    .removeAlpha().raw().toBuffer();
}

// The original capture accounts for all 9,136 carrier triangles.
// Only the moving trial has a child. Include each indexed face using
// its own transformed normals, colours and world matrix, not a line
// painted onto the photograph. Hold the seven bands as separate parts.
function captureJoint(q){
  const scene=capture(q),{rod}=q.trial;
  eq(scene.notes.triangles,9136);
  if(!rod?.visible)return scene;
  const {attributes:{position:P,normal:N,color:C},index:I}=rod.geometry;
  const p=new T.Vector3(),n=p.clone(),normal=new T.Matrix3().getNormalMatrix(rod.matrixWorld);
  let indices=0;
  for(const {piece,start,end,first,count} of rod.userData.parts){
    const tint=[C.getX(start),C.getY(start),C.getZ(start)],pts=[],idx=[];
    for(let i=start;i<end;i++){
      p.fromBufferAttribute(P,i).applyMatrix4(rod.matrixWorld);
      n.fromBufferAttribute(N,i).applyNormalMatrix(normal);
      pts.push([p.x,p.y,p.z,n.x,n.y,n.z,0,0]);
    }
    for(let j=first;j<first+count;j++){
      const k=I.getX(j);assert(k>=start&&k<end);idx.push(k-start);
    }
    indices+=count;
    scene.prop.push({part:'bottles',piece,tint,obj:true,surface:piece,pts,idx});
  }
  eq(indices,I.count);eq(indices/3,448);
  scene.notes.triangles+=indices/3;scene.notes.prop=hash(scene.prop);
  scene.notes.rod=hash(scene.prop.slice(-rod.userData.parts.length));
  return scene;
}

async function corridor(pool,g,sessions,images){
  const {frame,batches}=await stereo(),cache=batches(),rows=moving(true,'run');
  const chosen=new Map([[3421,['across',57,1877,1869]],[3466,['close',57.75,7723,7532]],[3511,['caught',58.5,9151,9607]]]);
  const r=await g.run(pool,rows,{hand:'right',mount:g.mount,observe(q){
    const shot=chosen.get(q.b.steps);if(!shot)return;
    const [key,now,left,right]=shot,{notes,pixels}=frame(q,cache);
    notes.mode=q.session.night.C[2].mode;
    eq([notes.time,notes.mode],[now,'hunt']);eq(images.has(key),false);
    eq(notes.marks.map(m=>m.through),[left,right]);
    for(const e of notes.marks)for(const k of ['head','jaw','ear0','ear1'])assert(e.count[k]>0,k);
    images.set(key,{notes,pixels});
    console.log('Depth',key,sha(pixels),JSON.stringify(notes.marks.map(o=>
      [o.through,o.count.head,o.count.jaw,o.count.ear0,o.count.ear1,o.behind])));
  }});
  eq([r.throws[1].step,r.result.caughtBy,r.result.endT],[3286,'listener',58.5]);
  sessions.sprint={hand:'right',late:true,run:summary(r),tape:hash(rows),full:hash(r)};
  console.log('Replay','sprint',hash(sessions.sprint));
}

export async function plates(op,dest='out/work/plates508'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await prepare(),g=await copy(),old=await prior(),sources=new Map(),images=new Map(),sessions={};
  for(const [id,k,hand,on,marks] of scenes){
    const stage=on?g:old,{rows,marks:events}=tape(k),follow=[];
    const observe=q=>{
      const {o,trial:t,state,b}=q;
      const s=b.steps,wrist=pool.hands.left.group.getWorldPosition(new T.Vector3());
      const gap=wrist.distanceTo(new T.Vector3(...state.hand)),rise=t.state.riser?.d??0;
      if(k==='swing'&&s>=events.second.step){
        eq(rise,0);
        follow.push([s,mm(gap),t.state.mode,hash([state.hand,wrist.toArray(),t.mesh.matrixWorld.elements])]);
      }
      for(const [step,key,camera] of marks){
        if(s!==step)continue;
        assert(!sources.has(key));
        const source=captureJoint(q);
        const pos=t.mesh.position.toArray(),rule=[o.x,o.y,o.z];
        const foot=Math.min(...source.prop.flatMap(f=>f.pts.map(v=>v[1])));
        const touch=mesh=>collider(mesh).glove(pool.hands.left.mesh,mesh.matrixWorld.clone().invert());
        const touches=touch(t.mesh);eq(touches,{hits:0,parts:{}},key);
        if(t.rod)eq(touch(t.rod),touches);
        const extra={id,on,mode:t.state.mode,pos,rule,foot,offer:state.offer,wrist:wrist.toArray(),gap,rise:mm(rise),touches};
        assert(Math.abs(foot-rule[1])<2e-6,key);
        sources.set(key,{source,camera,extra});
      }
    };
    const r=await stage.run(pool,rows,{hand,mount:stage.mount,observe});
    const v=sessions[id]={k,hand,on,run:summary(r),tape:hash(rows),full:hash(r)};
    if(k==='swing'){
      const high=follow.reduce((a,p)=>a[1]>=p[1]?a:p);
      const at=follow[follow.findLastIndex(x=>x[1]>0)+1];
      v.follow={first:follow[0].slice(0,2),peak:high.slice(0,2),clear:at.slice(0,2),n:follow.length,proof:hash(follow)};
      eq([v.follow.first[0],v.follow.peak,v.follow.clear,v.follow.n],[1140,[1147,hand==='right'?139.395:84.516],[1156,0],61]);
    }
    console.log('Replay',id,hash(v));
  }
  for(const [a,b] of [['rigid','high'],['leftBase','leftThrow'],['rightBase','rightThrow']]){
    for(const k of ['tape','full','run','follow'])eq(sessions[a][k],sessions[b][k]);
  }
  for(const [key,{source,camera,extra}] of sources){
    const out=await expose(source,camera,false);
    Object.assign(out.notes,extra);await annotate(out,source);images.set(key,out);
    const {coverage:c,coloured}=out.notes;
    console.log('Light',key,sha(out.pixels),c.seen,c.pieces.glove,c.pieces.grip,JSON.stringify(c.obstacles),
      extra.mode,extra.gap.toFixed(6),extra.offer);
    assert(c.seen>0&&c.footprint>0&&c.pieces.glove>0&&c.pieces.grip>0,key);
    if(extra.rise)assert(c.pieces.piston>0,key);
    eq(c.obstacles,{});eq(coloured,0);
  }
  const info=k=>images.get(k).notes;
  for(const k of ['view','step','deck','floor','grip','rule','offer','pos'])
    eq(info('fixed')[k],info('raised')[k],k);
  for(const k of ['prop','glove'])assert.notEqual(info('fixed')[k],info('raised')[k]);
  eq(info('fixed').marks.plus,info('raised').marks.plus);
  for(const [k,gap,d] of [['empty',0,0],['fixed',207,0],['raised',36,204.142],
    ['grasp',36,204.142],['part',43,85.129],['rest',0,0],['launch',55,0],['trail',139,0],['free',0,0]]){
    const n=info(k);
    eq([Math.round(n.gap*1000),n.rise,n.triangles],[gap,d,d?9584:9136],k);
    eq(n.inHand,['fixed','raised','grasp'].includes(k));eq(n.air,n.step>=1140);
    if(!n.air)assert(Math.abs(n.foot-1)<2e-6,k);
    if(!gap)eq(n.marks.ring,n.marks.plus);
  }
  await corridor(pool,g,sessions,images);
  eq(images.size,spec.flatMap(s=>s[2]).length);
  const evidence={renderer,sessions,views,scenes,assets:pool.assets,prior:old.identity,identity:g.identity};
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
  if(op==='labels')spec.forEach(labels);else await plates(op,dest);
}
