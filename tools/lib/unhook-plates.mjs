// R750. Each plate starts with the controller stream used in the
// collision test. Mark the measured wrist and controller *after*
// rendering the geometry. No labels, lights or guides in the game.
// node tools/lib/unhook-plates.mjs labels
// node tools/lib/unhook-plates.mjs write|read|delivered out/work/plates507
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
import {copy as prior} from './regrip-copy.mjs';
import {copy} from './unhook-copy.mjs';
import {pull} from './unhook-input.mjs';
import {chase} from './unhook-wake.mjs';
import {collider} from './caddy-contact.mjs';
import {tools,paint} from './scuttle-scene.mjs';
import {capture,views as previousViews,light} from './caddy-light.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Three work-light tests on the meshes, then stereo depth in the corridor. Not game lighting, a VR recording or a performance test.';
const views={
  out:[[15.731,1.368,10.59],[.21,.42,1.54],.689],
  pause:[[15.71,1.308,10.59],[-.52,.33,1.55],.765],
  slot:[[15.6,1.361,10.60],[.81,.24,1.28],.423]
};
async function expose(scene,camera,cut){
  const key='unhook:'+camera;
  assert(!Object.hasOwn(previousViews,key)&&Object.hasOwn(views,camera));
  previousViews[key]=views[camera];
  try{
    const out=await light(scene,key,cut,width,eye);
    eq(out.notes.view,key);out.notes.view=camera;
    return out;
  }finally{delete previousViews[key];}
}
export const spec=[
  [1630,'Left glove pulling free of the bottle handle before and after under a work light',[
    ['lag','Before   /   Left at step 1080','Wrist 309 mm from controller',true],
    ['peak','New pull   /   Largest gap','114 mm   ·   Step 1074',false],
    ['level','New pull   /   Same step as top','Aligned   ·   Step 1080',false]]],
  [1631,'Right glove pausing above the handle and moving aside under a work light',[
    ['pause','Right glove   /   Pause starts','67 mm   ·   Step 1074',false],
    ['linger','Before   /   Bottles land','160 mm   ·   Step 1083',true],
    ['away','New pull   /   Same landing','Aligned   ·   Step 1083',false]]],
  [1632,'Left glove clearing the rim on return and the high grip gap under a work light',[
    ['hit','Before   /   Returning','Glove clips the handle',true],
    ['over','Revised   /   Same instant','Clear   ·   Step 3279',false],
    ['held','Fresh squeeze   /   Hand still','Gap remains   ·   207 mm',true]]],
  [1633,'Listener stand-in catching two sprints after releases one step apart in stereo depth',[
    ['early','Early drop   /   Not caught yet','Depth   ·   58.50 s',false],
    ['late','Later drop   /   Caught','Same sprint   ·   58.50 s',true],
    ['finish','Early drop   /   Caught','Depth   ·   60.25 s',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const scenes=[
  ['previous','range','left',false,[[1080,'lag','out']]],
  ['across','range','left',true,[[1074,'peak','out'],[1080,'level','out']]],
  ['before','pause','right',false,[[1083,'linger','pause']]],
  ['after','pause','right',true,[[1074,'pause','pause'],[1083,'away','pause']]],
  ['oldGrip','chase','left',false,[[3279,'hit','slot']]],
  ['newGrip','chase','left',true,[[3279,'over','slot'],[3284,'held','slot']]]
];

// A projected plus is the input origin, the ring the displayed wrist.
// Keep their coordinates in the record, including when they coincide.
// Recreate the light camera rather than fitting any marks by eye.
async function annotate(out,source){
  const {notes:n,pixels}=out,[look,from,span]=views[n.view];
  const point=a=>new T.Vector3(...a),aim=point(look),offset=point(from);
  const camera=new T.PerspectiveCamera(360/Math.PI*Math.atan(.5*span/offset.length()),width/eye,.01,6);
  camera.position.copy(offset).add(aim);camera.lookAt(aim);camera.updateMatrixWorld(true);
  // The return is a close-up. In the two whole-object comparisons
  // keep every vertex on both the glove and carrier inside the crop.
  if(n.view!=='slot'){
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

// Hold the eyes, the movement tape and the turn fixed. Only the step
// carrying the second grip release differs between these two takes.
export async function stereo(){
  const f=await tools(),{together,eyePixels}=await paint();
  const frame=(q,cache,draw=true,readback)=>{
    const p=new T.Vector3().fromArray(q.row.head);
    const head=new T.Quaternion().fromArray(q.row.head,3);
    const cameras=['left','right'].map((name,i)=>{
      const lens=new T.PerspectiveCamera(90,1,.05,140);
      lens.name=name;lens.viewport=new T.Vector4(i*eye,0,eye,eye);
      lens.position.set(i?.0315:-.0315,0,0).applyQuaternion(head).add(p).applyMatrix4(q.rig.matrixWorld);
      lens.quaternion.multiplyQuaternions(q.rig.quaternion,head);
      lens.updateMatrixWorld(true);return lens;
    });
    const shot=f.snapshot({rig:q.actors.rigs[2],scene:q.scene,cameras,state:{hide:{on:false},way:{inner:false}}},cache);
    const eyes=[0,1].map(i=>f.readEye(shot,i,eye));
    const marks=eyes.map(o=>o.out);
    for(const e of marks)assert(e.rays.length>0);
    const notes={step:q.b.steps,time:q.session.night.t,guard:[q.b.x,q.b.z],head:q.row.head,
      lenses:shot.lenses,pose:hash(shot.actor.map(a=>a.world.elements)),marks};
    const pixels=draw?together(...eyes.map(eyePixels)):null;
    if(readback)readback(eyes.map(d=>Buffer.from(d.mask)));
    return {notes,pixels};
  };
  return {frame,batches:f.batches};
}
async function corridor(pool,g,sessions,images){
  const {frame,batches}=await stereo();
  for(const late of [false,true]){
    const cache=batches();
    const {record}=await chase(pool,g,'left',late,'run',q=>{
      const key=q.b.steps===3511?(late?'late':'early'):!late&&q.b.steps===3616?'finish':null;
      if(!key)return;
      const {notes,pixels}=frame(q,cache);
      notes.mode=q.session.night.C[2].mode;
      eq(notes.time,key==='finish'?60.25:58.5);eq(notes.mode,'hunt');
      eq(images.has(key),false);
      for(const e of notes.marks)for(const k of ['head','jaw','ear0','ear1'])assert(e.count[k]>0,k);
      images.set(key,{notes,pixels});
      console.log('Depth',key,sha(pixels),JSON.stringify(notes.marks.map(o=>
        [o.through,o.count.head,o.count.jaw,o.count.ear0,o.count.ear1,o.behind])));
    });
    sessions[late?'late':'early']={late,record};
  }
  const [a,b,c]=['early','late','finish'].map(k=>images.get(k).notes);
  for(const k of ['head','guard','lenses']){eq(a[k],b[k]);eq(a[k],c[k]);}
  eq(a.marks.map(m=>m.through),[434,443]);eq(b.marks.map(m=>m.through),[9046,10000]);
  eq(c.marks.map(m=>m.through),[8756,10404]);
  eq(sessions.early.record.run.result.endT,c.time);eq(sessions.late.record.run.result.endT,b.time);
  eq(sessions.newGrip.record,sessions.late.record);eq(sessions.oldGrip.record.full,sessions.late.record.full);
  eq(new Set([a.pose,b.pose,c.pose]).size,3);
}
export async function plates(op,dest='out/work/plates507'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await prepare(),g=await copy(),old=await prior(),sources=new Map(),images=new Map(),sessions={};
  for(const [id,k,hand,on,marks] of scenes){
    const stage=on?g:old;
    const observe=q=>{
      for(const [s,key,camera] of marks){
        if(q.b.steps!==s)continue;
        assert(!sources.has(key));
        const source=capture(q);
        const {o,trial:t,state}=q;
        const pos=t.mesh.position.toArray(),rule=[o.x,o.y,o.z];
        const foot=Math.min(...source.prop.flatMap(f=>f.pts.map(v=>v[1])));
        const wrist=pool.hands.left.group.getWorldPosition(new T.Vector3());
        const gap=wrist.distanceTo(new T.Vector3(...state.hand));
        const touches=collider(t.mesh).glove(pool.hands.left.mesh,t.mesh.matrixWorld.clone().invert());
        eq(touches,key==='hit'?{hits:3,parts:{grip:3}}:{hits:0,parts:{}},key);
        const extra={id,on,mode:t.state.mode,pos,rule,foot,offer:state.offer,wrist:wrist.toArray(),gap,touches};
        assert(Math.abs(foot-rule[1])<2e-6,key);
        sources.set(key,{source,camera,extra});
      }
    };
    if(k==='chase'){
      const {record}=await chase(pool,stage,hand,true,'run',observe);
      sessions[id]={k,hand,on,record};
    }else{
      const r=await stage.run(pool,pull(k).rows,{hand,mount:stage.mount,observe});
      sessions[id]={k,hand,on,run:summary(r),full:hash(r)};
    }
    console.log('Replay',id,hash(sessions[id]));
  }
  for(const [a,b] of [['previous','across'],['before','after']])eq(sessions[a].full,sessions[b].full);
  for(const [key,{source,camera,extra}] of sources){
    const out=await expose(source,camera,false);
    Object.assign(out.notes,extra);await annotate(out,source);images.set(key,out);
    const {coverage:c,coloured}=out.notes;
    console.log('Light',key,sha(out.pixels),c.seen,c.pieces.glove,c.pieces.grip,JSON.stringify(c.obstacles),
      extra.mode,extra.gap.toFixed(6),extra.offer);
    assert(c.seen>0&&c.footprint>0&&c.pieces.glove>0&&c.pieces.grip>0,key);
    eq(c.obstacles,{});eq(coloured,0);
  }
  const info=k=>images.get(k).notes;
  for(const [a,b] of [['lag','level'],['linger','away'],['hit','over']]){
    for(const k of ['view','step','deck','floor','prop','grip','rule','offer'])
      eq(info(a)[k],info(b)[k],a+' vs '+b+' '+k);
    assert.notEqual(info(a).glove,info(b).glove);eq(info(a).marks.plus,info(b).marks.plus);
  }
  for(const [k,mm] of Object.entries({lag:309,peak:114,level:0,pause:67,linger:160,away:0,hit:128,over:110,held:207})){
    const n=info(k);eq(Math.round(n.gap*1000),mm,k);
    eq(n.inHand,k==='held');eq(n.air,n.step<1083);
    if(!n.air)assert(Math.abs(n.foot-1)<2e-6,k);
    if(!mm)eq(n.marks.ring,n.marks.plus);
  }
  eq(info('over').mode,'down sleeve');eq(info('held').mode,'carrying');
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
