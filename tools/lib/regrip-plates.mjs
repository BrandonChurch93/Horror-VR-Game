// R749. Draw from complete replays and verify against a fresh replay.
// node tools/lib/regrip-plates.mjs labels
// node tools/lib/regrip-plates.mjs write|read|delivered out/work/plates506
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
import {copy as prior} from './setdown-copy.mjs';
import {copy} from './regrip-copy.mjs';
import {trial} from './regrip-input.mjs';
import {visit} from './regrip-wake.mjs';
import {tools,paint} from './scuttle-scene.mjs';
import {capture,views as previousViews,light} from './caddy-light.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Three work-light tests on the meshes, then stereo depth in the corridor. Not game lighting, a VR recording or a performance test.';
const views={
  handle:[[15.60,1.30,10.596],[.76,.33,1.53],.798],
  other:[[15.60,1.30,10.596],[-.79,.38,1.57],.822],
  sideways:[[15.72,1.263,10.60],[.245,.52,1.57],.754]
};
async function expose(scene,camera,cut){
  const key='regrip:'+camera;
  assert(!Object.hasOwn(previousViews,key)&&Object.hasOwn(views,camera));
  previousViews[key]=views[camera];
  try{
    const out=await light(scene,key,cut,width,eye);
    eq(out.notes.view,key);out.notes.view=camera;
    return out;
  }finally{delete previousViews[key];}
}
export const spec=[
  [1626,'Left glove taking the bottles again before and after the fix under a work light',[
    ['empty','Missed squeeze   /   Empty fist','Left hand   ·   Work light',false],
    ['jump','Previous grip   /   Hand still','Bottles jump 204 mm',true],
    ['held','New grip   /   Same squeeze','Bottles stay on the cart',false]]],
  [1627,'Right glove opening closing and lifting the bottles under a work light',[
    ['open','Open hand   /   After the miss','Right hand   ·   Work light',false],
    ['close','Fresh squeeze   /   No lift yet','Base at 1 m',false],
    ['lift','Lift the controller','Base at 1.24 m',false]]],
  [1628,'Glove lag during a fast sideways withdrawal under a work light',[
    ['earlier','Before   /   Pulling away','Wrist offset   ·   13 mm',false],
    ['lag','Trial   /   Same instant','Fault   ·   309 mm behind',true],
    ['clear','Eight steps later','Wrist back at controller',false]]],
  [1629,'Listener stand-in at 58 seconds after two releases a step apart in stereo depth',[
    ['early','Early drop   /   Extra step','Patrol out of view   ·   58 s',false],
    ['stop','Late drop   /   Stop','Searching   ·   58 s',false],
    ['caught','Late drop   /   Extra step','Caught   ·   58 s',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const scenes=[
  ['before','wait','left',false,[[1100,'jump','handle',true]]],
  ['fixed','wait','left',true,[[1090,'empty','handle',true],[1100,'held','handle',true]]],
  ['right','rise','right',true,[[1095,'open','other',true],[1100,'close','other',true],[1138,'lift','other',true]]],
  ['priorRange','range','left',false,[[1080,'earlier','sideways',true]]],
  ['range','range','left',true,[[1080,'lag','sideways',true],[1088,'clear','sideways',true]]]
];
// Draw only the step after the 58 s decision. Do not give the three
// attempts a different camera to bring the Listener into the picture.
async function corridor(pool,g,sessions,images){
  const f=await tools(),{together,eyePixels}=await paint();
  const frame=(q,cache)=>{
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
    const pixels=together(...eyes.map(eyePixels));
    return {notes,pixels};
  };
  for(const [key,late,k] of [['early',false,'step'],['stop',true,'stop'],['caught',true,'step']]){
    const cache=f.batches();
    const {record}=await visit(pool,g,'left',late,k,q=>{
      if(q.b.steps!==3481)return;
      const {notes,pixels}=frame(q,cache);
      eq(notes.time,58);eq(images.has(key),false);
      notes.mode=q.session.night.C[2].mode;
      eq(notes.mode,{early:'patrol',stop:'search',caught:'hunt'}[key]);
      for(const e of notes.marks){
        if(key==='early'){eq(e.through,0);assert(e.behind>0);}
        else assert(e.through>0&&e.count.head>0&&e.count.jaw>0);
      }
      images.set(key,{notes,pixels});
      console.log('Depth',key,sha(pixels),JSON.stringify(notes.marks.map(o=>
        [o.through,o.count.head??0,o.count.jaw??0,o.behind])));
    });
    sessions[key]={late,k,record};
  }
  const [a,b,c]=['early','stop','caught'].map(k=>images.get(k).notes);
  eq(a.head,b.head);eq(a.head,c.head);eq(a.guard,c.guard);eq(a.lenses,c.lenses);
  eq(b.guard[1],c.guard[1]);assert(Math.abs(b.guard[0]-c.guard[0]-1/hz)<1e-6);
  eq(sessions.early.record.run.result,null);eq(sessions.stop.record.run.result,null);
  eq(sessions.caught.record.run.result.caughtBy,'listener');
  eq(new Set([a.pose,b.pose,c.pose]).size,3);
}
export async function plates(op,dest='out/work/plates506'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await prepare(),g=await copy(),old=await prior(),sources=new Map(),images=new Map(),sessions={};
  for(const [id,k,hand,on,marks] of scenes){
    const stage=on?g:old;
    const r=await stage.run(pool,trial(k).rows,{hand,mount:stage.mount,observe:q=>{
      for(const [s,key,camera,showHand,cut=false] of marks){
        if(q.b.steps!==s)continue;
        assert(!sources.has(key));
        const source=capture(q,{showHand});
        const {o,trial:t,state}=q;
        const pos=t.mesh.position.toArray(),rule=[o.x,o.y,o.z];
        const foot=Math.min(...source.prop.flatMap(f=>f.pts.map(v=>v[1])));
        const wrist=pool.hands.left.group.getWorldPosition(new T.Vector3());
        const gap=wrist.distanceTo(new T.Vector3(...state.hand));
        const extra={id,on,mode:t.state.mode,pos,rule,foot,offer:state.offer,wrist:wrist.toArray(),gap};
        assert(Math.abs(foot-rule[1])<2e-6,key);
        sources.set(key,{source,camera,cut,extra});
      }
    }});
    sessions[id]={k,hand,on,run:summary(r)};
    console.log('Replay',id,hash(sessions[id].run));
  }
  for(const [a,b] of [['before','fixed'],['priorRange','range']])
    eq(sessions[a].run.inputs,sessions[b].run.inputs);
  eq(sessions.fixed.run.grabs,[994,1100]);eq(sessions.range.run.grabs,[994,1132]);
  for(const [key,{source,camera,cut,extra}] of sources){
    const out=await expose(source,camera,cut);
    Object.assign(out.notes,extra);images.set(key,out);
    const {coverage:c,coloured}=out.notes;
    console.log('Light',key,sha(out.pixels),c.seen,coloured,JSON.stringify(c.obstacles),extra.foot,extra.offer);
    assert(c.seen>0&&c.footprint>0);
    eq(c.obstacles,{});eq(coloured>0,cut);
    if(source.glove.length)assert(c.pieces.glove>0);
    assert(c.pieces['wash body']>0&&c.pieces['wax body']>0,key);
  }
  const info=k=>images.get(k).notes;
  for(const [a,b] of [['empty','jump'],['jump','held'],['open','close'],['earlier','lag']]){
    for(const k of ['view','deck','floor','grip'])eq(info(a)[k],info(b)[k],a+' vs '+b+' '+k);
  }
  for(const [k,held,air,offer] of [['empty',false,false,11],['jump',true,false,-1],['held',true,false,-1],
    ['open',false,false,11],['close',true,false,-1],['lift',true,false,-1],
    ['earlier',false,true,-1],['lag',false,true,-1],['clear',false,false,-1]]){
    const n=info(k);eq([n.inHand,n.air,n.offer],[held,air,offer],k);
  }
  const zero=d=>assert(Math.abs(d)<2e-6,d.toString());
  for(const k of ['empty','held','open','close','clear'])zero(info(k).foot-1);
  zero(info('jump').foot-info('empty').foot-.204142);
  eq(info('lift').foot.toFixed(2),'1.24');
  eq(['earlier','lag','clear'].map(k=>Math.round(info(k).gap*1000)),[13,309,0]);
  eq(info('earlier').prop,info('lag').prop);
  eq(info('empty').glove===info('held').glove,false);
  eq(info('open').mode,'reaching');eq(info('close').mode,'carrying');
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
