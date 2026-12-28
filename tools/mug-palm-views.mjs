// R808. Inspection light on the two R807 tapes. Not an eye capture.
// node --max-old-space-size=3900 tools/mug-palm-views.mjs write|check out/work/palm565
// The comparisons keep both hands, the whole torch and the same lamp ray.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {Box3,Color,Matrix4,PerspectiveCamera,Vector3} from 'three';
import sharp from 'sharp';
import {fixture} from './mug-palm.mjs';
import {pair} from './mug-palm-check.mjs';
import {borrow} from './lib/knuckle-front.mjs';
import {heading} from './lib/second-xr-stills.mjs';
import {views,light} from './lib/caddy-light.mjs';
import {raster,count} from './lib/vessel-raster.mjs';
import {hash,sha,map} from './lib/listener-walk.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new Vector3(...a);
const {extract}=await borrow('caddy-light',
  'ea818cba1e536d304b8c81c4a98d160dbd774964ee6fb5dc7400b345cc862e6a','extract');
const {points,faces,box,tree,touches}=await borrow('../mug-timber',
  '0b9de7f6086a0e69c6b9cb57658c6b4a204d22c195d6606f6f8e17d1c41e4034','points,faces,box,tree,touches,spans');
const {status,export:patterns}=JSON.parse(fs.readFileSync('config/showcase.json'));
const top=map.furn.find(o=>o.id==='kettle').h;
const width=1280,h=640,band=60,half=(width-4)/2;
eq([top,status.jpgQuality],[.9,88]);
assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]);
sharp.cache(false);sharp.concurrency(1);
const sheets=[
  {n:1796,title:'Right glove returning to the mugs before and after in the work light trial',labels:[
    ['Earlier   /   Still curled','New   /   Fingers open   ·   221',false],
    ['Earlier   /   Lowering','New   /   Turning over   ·   345',false],
    ['Earlier   /   Inside the mug','New   /   15 mm above   ·   359',true]]},
  {n:1797,title:'Left and right grips closing on the mugs and lifting them under a work light',labels:[
    ['Left hand   /   Open','Right hand   /   Open   ·   359',false],
    ['Left hand   /   Squeeze','Right hand   /   Squeeze   ·   362',false],
    ['Left hand   /   Lift','Right hand   /   Lift   ·   378',false]]},
  {n:1798,title:'Where the flashlight and its glove still cross the mugs in the work light trial',labels:[
    ['Left light   /   Step 359','Orange faces cross the mugs',true],
    ['Right light   /   Step 359','Orange faces cross the mugs',true]]}
];
for(const s of sheets){
  s.height=s.labels.length*(band+h);assert(s.height<=status.pictureMaxHeight);
  s.file=patterns.statusPicture.replace('NN',s.n).replace('<what it shows>',s.title)
    .replace('<width>x<height>',width+'x'+s.height);
  s.bands=s.labels.map(a=>heading(...a));
}
const tests=[
  ['left','keep','board','60a47c51d33aedffb85d142d99f030f9adba938b6bde0cd1f9a3a0c02f0e37d6'],
  ['right','cast','edge','8e129325eb1df005cfc861b2852c1c2d14374076ebb9651d8a1732ac697a8c9e']
];
// Split only the index lists. Mark whole faces, not estimated pixels
// of penetration. Do not shift or delete even a single vertex. Work
// from the original posed vertices before the display's float32 copy.
function collisions({mesh,m}){
  const solid=faces(mesh,points(mesh,new Matrix4())).filter(t=>t.getArea()>1e-14);
  const root=tree(solid.map(t=>({t,bb:box(t)}))),inv=m.clone().invert();
  return (o,world,part)=>{
    const p=points(o,new Matrix4().multiplyMatrices(inv,world));
    const tris=faces(o,p),hit=[],ok=[],indices=[];
    eq(part.idx.length,3*tris.length);
    for(const [i,t] of tris.entries()){
      const crossing=t.getArea()>1e-14&&touches(root,t,box(t));
      const a=part.idx.slice(3*i,3*i+3);eq(a,Array.from(o.geometry.index.array.subarray(3*i,3*i+3)));
      (crossing?hit:ok).push(...a);
      if(crossing)indices.push(i);
    }
    eq(hit.length+ok.length,part.idx.length);
    return {indices,parts:hit.length?[{...part,idx:ok},
      {...part,idx:hit,part:'contact',piece:part.piece+'Hit',tint:[1,.125,.008]}]:[part]};
  };
}
function capture(ctx,obj,which){
  const {scene,k,hand,game,serial,state}=ctx,{mesh,m,at,broken}=obj;
  const held=game.body.state.holding;
  eq([serial,broken,state.wish.grab,held],[2,false,k>=362,k>=362?30:-1]);
  const get=name=>{
    const o=scene.getObjectByName(name);assert(o?.isMesh,name);
    for(let p=o;p;p=p.parent)assert(p.visible,name);
    return o;
  };
  const prop=extract(mesh,m,'mugs'),wood=get('office_wood'),floor=get('office_floor');
  const deck=extract(wood,wood.matrixWorld,'shelf',new Color(.235,.129,.066));
  const base=extract(floor,floor.matrixWorld,'floor',new Color(.082,.103,.118));
  deck[0].obj=false;
  const lamp=get('copies: torch metal'),mat=new Matrix4();
  eq([lamp.isInstancedMesh,lamp.count],[true,1]);lamp.getMatrixAt(0,mat);
  mat.premultiply(lamp.matrixWorld);
  const glove=[],marked=[],hits={},measure=collisions(obj);
  for(const [role,id] of [['left','working'],['right','opposite'],[null,'torch']]){
    const o=role?get('hand: '+role):lamp,world=role?o.matrixWorld:mat;
    const color=role?new Color(.591,.492,.356):new Color(.068,.092,.123);
    const [part]=extract(o,world,role?'glove':'torch',color);
    part.piece=id;glove.push(part);
    const {indices,parts}=measure(o,world,part);
    marked.push(...parts);hits[id]=indices;
  }
  eq(prop.concat(glove).map(o=>o.idx.length/3),[784,2160,2160,504]);
  eq(hits.working.length>0,which==='prior'&&k===359);
  if(k===359)assert(hits.torch.length&&hits.opposite.length);
  const notes={k,hand,light:state.settings.light,which,top,at:at.slice(),held,
    hits:Object.fromEntries(Object.entries(hits).map(([id,v])=>[id,v.length])),
    faces:hash(hits),mugs:hash(prop),grip:hash(glove[0]),other:hash(glove.slice(1)),
    wood:hash(deck),floor:hash(base)};
  return {prop,glove,deck,base,notes,marked};
}
// Find a lens outside the models. One camera for both sides of a
// comparison. The close-ups use a separate aim on the actual contact.
function fit(list,offset,aspect){
  const box=new Box3(),p=V(),parts=list.flatMap(s=>s.prop.concat(s.glove));
  for(const o of parts)for(const q of o.pts)box.expandByPoint(p.fromArray(q));
  const aim=box.getCenter(V()),d=V(...offset),cam=new PerspectiveCamera(60,aspect,.01,6);
  cam.position.copy(aim).add(d);cam.lookAt(aim);cam.updateMatrixWorld(true);
  let span=0;
  for(const o of parts)for(const q of o.pts){
    p.fromArray(q).applyMatrix4(cam.matrixWorldInverse);assert(p.z<-.01&&p.z>-6);
    span=Math.max(span,2*d.length()*Math.max(Math.abs(p.y),Math.abs(p.x)/aspect)/-p.z);
  }
  return [aim.toArray(),offset,span/.9];
}
function coverage(s,[aim,offset,span],w){
  const d=V(...offset),camera=new PerspectiveCamera(360/Math.PI*Math.atan(.5*span/d.length()),w/h,.01,6);
  camera.position.copy(d).add(V(...aim));camera.lookAt(V(...aim));
  return count(raster(camera,Math.round(w/4),h/4,s.prop.concat(s.glove),s.deck.concat(s.base))).pieces;
}
// Only pick an inspection camera. Never reposition the controllers,
// the objects, the game camera or the light source to get the picture.
function choose(list,lenses,w,ids){
  const ranked=lenses.map(lens=>{
    const visible=list.map(s=>coverage(s,lens,w));
    const score=Math.min(...visible.flatMap(r=>ids.map(id=>r[id]||0)));
    return {lens,score};
  }).sort((a,b)=>b.score-a.score);
  assert(ranked[0].score>0,JSON.stringify(ranked));return ranked[0].lens;
}
const full=['mugs','working','opposite','torch'];
function compare(list,offsets){
  return choose(list,offsets.map(o=>fit(list,o,half/h)),half,full);
}
function detail(s){
  const glove=s.marked,bounds=new Box3(),pt=V();
  for(const o of glove)if(o.part==='contact')for(const j of o.idx)bounds.expandByPoint(pt.fromArray(o.pts[j]));
  const {hand,light}=s.notes;
  eq([hand,light].sort(),['left','right']);assert(!bounds.isEmpty());
  const aim=bounds.getCenter(V()).toArray(),side=light==='left'?1:-1;
  const off=[[.83,.2,-.84],[1.04,.45,-.43],[.38,.5,-1.1],[.9,.85,-.82],[1,.18,-.1],[.22,.2,-1.1]];
  const lenses=off.map(([x,y,z])=>[aim,side===1?[x,y,z]:[z,y,x],.238]);
  // Test the opposite side too: the crossed metal can be completely
  // hidden by a glove from an otherwise good view of the mugs.
  for(const y of [.17,.55,1])for(let i=0;i<12;i++){
    const a=i*Math.PI/6;lenses.push([aim,[Math.cos(a),y,Math.sin(a)],.238]);
  }
  const marked={...s,glove};
  const camera=choose([marked],lenses,width,['mugs','oppositeHit','torchHit','working']);
  return [marked,camera];
}
function split(a,b){
  const n=half*3,out=Buffer.alloc(width*h*3);eq([a.length,b.length],[n*h,n*h]);
  for(let i=0;i<h;i++){
    const first=i*width*3;
    a.copy(out,first,i*n,(i+1)*n);b.copy(out,first+n+12,i*n,(i+1)*n);
  }
  return out;
}
async function build(){
  const f=await fixture(),stills=new Map(),runs=[];
  for(const [hand,key,where,digest] of tests){
    const clear=[];
    const r=await pair(f,hand,key,where,(ctx,obj,which)=>{
      const {k,hand:work}=ctx;
      if(which==='palm'&&k>=221&&k<=361){
        const g=ctx.scene.getObjectByName('hand: left');
        const low=Math.min(...points(g,g.matrixWorld).map(p=>p.y));
        const high=Math.max(...points(obj.mesh,obj.m).map(p=>p.y));
        assert(low>high,'vertical clearance at '+k);clear.push([k,low-high]);
      }
      if(!(work==='right'&&[221,345,359].includes(k)||which==='palm'&&[359,362,378].includes(k)))return;
      const id=work+which+k;assert(!stills.has(id));
      stills.set(id,capture(ctx,obj,which));
    });
    eq(hash(r),digest);eq(clear.length,141);
    const min=Math.min(...clear.map(r=>r[1]));assert(min>0);
    runs.push([digest,hash(clear)]);
    console.log('Repeat',digest,'minimum mm',1000*min,'trace',hash(clear));
  }
  eq(stills.size,11);
  const get=(work,k,which='palm')=>stills.get(work+which+k);
  for(const k of [221,345,359]){
    const a=get('right',k,'prior'),b=get('right',k);
    for(const id of ['at','other','wood','floor','mugs','held'])eq(a.notes[id],b.notes[id]);
    assert.notEqual(a.notes.grip,b.notes.grip);
  }
  const out=[],proof=[];let index=0;
  async function panel(s,camera,w=half){
    const view='palm'+index++;assert(!Object.hasOwn(views,view));views[view]=camera;
    const {pixels,notes}=await light(s,view,false,w,h),c=notes.coverage.pieces;
    const ids=w===half?full:['working','oppositeHit','torchHit','mugs'];
    for(const id of ids)assert(c[id]>0,view+' '+id);
    eq(pixels.length,w*h*3);
    proof.push({camera,notes,rgb:sha(pixels)});
    console.log('Panel',JSON.stringify([view,notes.hand,notes.which,notes.k,notes.hits,c,camera]));
    return pixels;
  }
  async function save(i,rows){
    const {n,height,file,bands}=sheets[i];eq(rows.length,bands.length);
    const src=Buffer.concat(rows.flatMap((r,j)=>[bands[j],r])),raw={width,height,channels:3};
    eq(src.length,width*height*3);
    const jpg=await sharp(src,{raw}).jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const decoded=await sharp(jpg).removeAlpha().raw().toBuffer();eq(decoded.length,src.length);
    let e=0;for(let j=0;j<src.length;j++)e+=Math.abs(src[j]-decoded[j]);
    const mean=+(e/src.length).toFixed(5);assert(mean<2);
    const frame=proof.splice(0);eq(new Set(frame.map(r=>r.rgb)).size,frame.length);
    out.push({file,jpg,height,proof:{n,input:hash([runs,frame]),mean,bytes:jpg.length,
      jpg:sha(jpg),rgb:sha(decoded)}});
  }
  const first=[];
  for(const k of [221,345,359]){
    const a=get('right',k,'prior'),b=get('right',k);
    // 221 and 359 really return to the same pose on the new side.
    // Show the release from higher up, then the return in profile.
    // Both sides of each row must share one inspection camera.
    const lens=compare([a,b],k===221?
      [[-.8,1.2,-.75],[-.21,1.15,-.94],[-.88,.7,-.49],[-1,.9,.08]]:
      [[-1.15,.42,-.52],[-1,.27,.25],[-.92,.33,-.82]]);
    first.push(split(await panel(a,lens),await panel(b,lens)));
  }
  await save(0,first);
  const steps=[359,362,378],both=k=>['left','right'].map(id=>get(id,k));
  const common=compare(steps.flatMap(both),[[.08,.61,-1.2],[-.81,.51,-.85],[-1.2,.54,.06],[-.8,1.2,-.75]]);
  const lift=[];
  for(const k of steps){
    const [a,b]=both(k);lift.push(split(await panel(a,common),await panel(b,common)));
  }
  await save(1,lift);
  const last=[];
  for(const id of ['right','left'])last.push(await panel(...detail(get(id,359)),width));
  await save(2,last);
  eq([index,proof.length,out.length],[14,0,3]);return out;
}
const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
if(mode==='labels')for(const s of sheets)console.log(s.file);
else{
  assert(['write','check'].includes(mode));
  assert(dir?.startsWith('out/work/')&&resolve(dir,'..')===resolve('out/work'));
  const write=mode==='write';eq(fs.existsSync(dir),!write);
  const outputs=await build();
  if(write){
    const disk=fs.statfsSync('.');
    assert(disk.bsize*disk.bavail>(2101248+2048)*1024+outputs.reduce((n,r)=>n+r.jpg.length,0));
    fs.mkdirSync(dir);
  }
  eq(fs.realpathSync(dir),resolve(dir));
  for(const {file,jpg,height,proof} of outputs){
    const path=join(dir,file);
    if(write)fs.writeFileSync(path,jpg,{flag:'wx',flush:true});
    eq(fs.realpathSync(path),resolve(path));eq(fs.lstatSync(path).nlink,1);
    const bytes=fs.readFileSync(path);if(write)assert(bytes.equals(jpg));
    const meta=await sharp(bytes).metadata();
    eq([meta.format,meta.width,meta.height,meta.space],['jpeg',width,height,'srgb']);
    eq(sha(await sharp(bytes).removeAlpha().raw().toBuffer()),proof.rgb);
    console.log('Verified',mode,JSON.stringify({...proof,actual:sha(bytes),size:bytes.length}));
  }
  eq(fs.readdirSync(dir).sort(),outputs.map(s=>s.file).sort());
}
