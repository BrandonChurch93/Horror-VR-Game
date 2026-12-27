// R748. Draw from complete replays and verify against a fresh replay.
// node tools/lib/setdown-stills.mjs labels
// node tools/lib/setdown-stills.mjs write|read|delivered out/work/plates505
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {prepare,run} from './caddy-route.mjs';
import {summary} from './caddy-check.mjs';
import * as T from 'three';
import {copy} from './setdown-copy.mjs';
import {play} from './setdown-input.mjs';
import {visit} from './setdown-listen.mjs';
import {tools,paint} from './scuttle-scene.mjs';
import {mount as before} from './caddy-object.mjs';
import {capture,views as previousViews,light} from './caddy-light.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Three work-light tests on the meshes, then stereo depth in the corridor. Not game lighting, a VR recording or a performance test.';
const views={
  ledge:[[15.60,1.035,10.616],[.54,.435,1.34],.872],
  raised:[[15.60,1.29,10.596],[.76,.33,1.53],.798],
  tipped:[[15.60,.81,10.53],[.78,.75,.52],.424],
  through:[[15.514,.705,11.260],[1.10,.51,.74],.764],
  grounded:[[15.514,.17,11.266],[1.10,.51,.74],.566]
};
async function expose(scene,camera,cut){
  const key='setdown:'+camera;
  assert(!Object.hasOwn(previousViews,key)&&Object.hasOwn(views,camera));
  previousViews[key]=views[camera];
  try{
    const out=await light(scene,key,cut,width,eye);
    eq(out.notes.view,key);out.notes.view=camera;
    return out;
  }finally{delete previousViews[key];}
}
export const spec=[
  [1622,'Releasing the bottles into the cart or onto it and gripping again under a work light',[
    ['inside','Before   /   First step free','Cutaway   ·   Red below top',true],
    ['top','Trial   /   Same release','Work light   ·   Base at 1 m',false],
    ['again','One step later   /   Taken again','Trial   ·   Left grip',false]]],
  [1623,'High drop onto the cart and the jump to a still glove under a work light',[
    ['fall','Squeeze during the fall','Trial   ·   No pickup',false],
    ['rest','On the cart   /   Grip still shut','Trial   ·   First contact',false],
    ['jump','Open and squeeze again','Fault   ·   Jumps 204 mm',true]]],
  [1624,'Tipped cart set-down and a separate drop past the edge under a work light',[
    ['down','Set down sideways','Trial   ·   Base at 70 cm',false],
    ['beyond','Separate drop past the edge','Trial   ·   Falling',false],
    ['ground','On the floor   /   Within reach','Trial   ·   Right grip offered',false]]],
  [1625,'Listener stand-in after the cart clatter with two stops one step apart in stereo depth',[
    ['both','Listener   /   Last shared step','Stereo depth   ·   Before search',false],
    ['stop','Stop there   /   Still searching','Depth   ·   58.75 s',false],
    ['late','Back up 16.7 mm more   /   Caught','Depth   ·   58.75 s',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const scenes=[
  ['before','quick','left',false,[[1012,'inside','ledge',false,true]]],
  ['placed','quick','left',true,[[1012,'top','ledge',false],[1013,'again','ledge',true]]],
  ['high','early','left',true,[[1077,'fall','raised',true],[1083,'rest','raised',true],[1100,'jump','raised',true]]],
  ['tilt','tilt','right',true,[[1012,'down','tipped',false]]],
  ['past','side','right',true,[[1089,'beyond','through',false],[1099,'ground','grounded',false]]]
];
// Stereo inspection of the actual drawn stand-in. Use the same two
// view offsets as the corridor depth control. The rules time belongs
// to the last completed tick, not to the next movement step.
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
    for(const e of marks)assert(e.through>0&&e.count.head>0&&e.rays.length>0);
    const notes={step:q.b.steps,time:q.session.night.t,guard:[q.b.x,q.b.z],head:q.row.head,
      lenses:shot.lenses,pose:hash(shot.actor.map(a=>a.world.elements)),marks};
    const pixels=together(...eyes.map(eyePixels));
    return {notes,pixels};
  };
  for(const k of ['slip','late']){
    const cache=f.batches();
    const r=await visit(pool,g,k,'left',q=>{
      const s=q.b.steps;
      if(s!==3495&&s!==3526)return;
      const key=s===3495?'both':k==='slip'?'stop':'late';
      const {notes,pixels}=frame(q,cache);
      // At 3495 the next rule still has not consumed that last step.
      // At 3496 it consumes through 3495, then the paths split.
      eq(notes.time,s===3495?58:58.75);
      eq(q.session.night.C.find(c=>c.id==='listener').mode,s===3526&&k==='slip'?'search':'hunt');
      if(images.has(key)){
        eq(key,'both');eq(images.get(key).notes,notes);eq(sha(images.get(key).pixels),sha(pixels));
      }else images.set(key,{notes,pixels});
      console.log('Depth',k,key,sha(pixels),JSON.stringify(notes.marks.map(o=>
        [o.through,o.count.head,o.count.jaw,o.overHead])));
    });
    sessions[k]={run:r.run,notes:r.notes,track:hash(r.track),motion:r.motion};
  }
  const a=images.get('stop').notes,b=images.get('late').notes;
  eq(a.head,b.head);eq(a.guard[1],b.guard[1]);assert(Math.abs(a.guard[0]-b.guard[0]-1/hz)<1e-6);
  eq(sessions.slip.run.result,null);eq(sessions.late.run.result.caughtBy,'listener');
  assert.notEqual(a.pose,b.pose);
}
export async function plates(op,dest='out/work/plates505'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await prepare(),g=await copy(),sources=new Map(),images=new Map(),sessions={};
  for(const [id,k,hand,on,marks] of scenes){
    const r=await (on?g.run:run)(pool,play(k).rows,{hand,mount:on?g.mount:before,observe:q=>{
      for(const [s,key,camera,showHand,cut=false] of marks){
        if(q.b.steps!==s)continue;
        assert(!sources.has(key));
        const source=capture(q,{showHand});
        const {o,trial:t,state}=q;
        const pos=t.mesh.position.toArray(),rule=[o.x,o.y,o.z];
        const foot=Math.min(...source.prop.flatMap(f=>f.pts.map(v=>v[1])));
        const extra={id,on,mode:on?t.state.mode:'previous',pos,rule,foot,offer:state.offer};
        sources.set(key,{source,camera,cut,extra});
      }
    }});
    sessions[id]={k,hand,on,run:summary(r)};
    console.log('Replay',id,hash(sessions[id].run));
  }
  eq(sessions.before.run.inputs,sessions.placed.run.inputs);
  eq(sessions.before.run.grabs,[994]);eq(sessions.placed.run.grabs,[994,1013]);
  eq(sessions.high.run.grabs,[994,1100]);
  for(const [key,{source,camera,cut,extra}] of sources){
    const out=await expose(source,camera,cut);
    Object.assign(out.notes,extra);images.set(key,out);
    const {coverage:c,coloured}=out.notes;
    console.log('Light',key,sha(out.pixels),c.seen,coloured,JSON.stringify(c.obstacles),extra.foot,extra.offer);
    assert(c.seen>0&&c.footprint>0);
    eq(c.obstacles,{});eq(coloured>0,cut);
    if(source.glove.length)assert(c.pieces.glove>0);
    assert(c.pieces['wash body']>0&&c.pieces['wax body']>0,key);
    // While held, the body tracks the raw controller anchor; a low
    // grip keeps the visible carrier on its support. Compare the drawn
    // handle with that sample's controller instead of a free landing.
    const {inHand,grip,top}=source.notes;
    if(inHand){
      const h=grip[1]-.3;
      assert(Math.abs(extra.rule[1]-h)<2e-6);
      assert(Math.abs(extra.foot-Math.max(top,h))<2e-6,key);
    }else assert(Math.abs(extra.foot-extra.rule[1])<2e-6,key);
  }
  const info=k=>images.get(k).notes;
  for(const [a,b] of [['inside','top'],['top','again'],['fall','rest'],['rest','jump']]){
    for(const k of ['view','deck','floor','grip'])eq(info(a)[k],info(b)[k],a+' vs '+b+' '+k);
  }
  for(const [key,air,held,offer] of [['inside',true,false,-1],['top',false,false,11],['again',false,true,-1],
    ['fall',true,false,-1],['rest',false,false,11],['jump',false,true,-1],['down',false,false,11],
    ['beyond',true,false,-1],['ground',false,false,11]]){
    const x=info(key);eq([x.air,x.inHand,x.offer],[air,held,offer],key);
  }
  eq(info('top').prop,info('again').prop);
  eq(['top','rest','down','ground'].map(k=>info(k).rule[1]),[1,1,.7,0]);
  assert(Math.abs(info('jump').foot-info('rest').foot-.204142)<1e-6);
  assert(info('beyond').foot<.7);eq(info('down').cart,'fallen');
  await corridor(pool,g,sessions,images);
  eq(images.size,spec.flatMap(s=>s[2]).length);
  const evidence={renderer,sessions,views,scenes,assets:pool.assets,identity:g.identity};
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
