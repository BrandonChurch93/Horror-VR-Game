// R806. One title visit and the next trip to the office shelf. Draw
// only the named, posed surfaces under diagnostic work lights. Not
// the guard's lenses, museum lighting, a browser or a headset capture.
// node --max-old-space-size=3900 tools/mug-views.mjs write|check out/work/relay563
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import assert from 'node:assert/strict';
import {Matrix4,Vector3,Color,Box3,PerspectiveCamera} from 'three';
import sharp from 'sharp';
import {compare,experiment} from './mug-return.mjs';
import {heading} from './lib/second-xr-stills.mjs';
import {borrow} from './lib/knuckle-front.mjs';
import {light,views} from './lib/caddy-light.mjs';
import {sha,hash} from './lib/listener-walk.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new Vector3(...p),read=fs.readFileSync;
const {extract}=await borrow('caddy-light',
  'ea818cba1e536d304b8c81c4a98d160dbd774964ee6fb5dc7400b345cc862e6a','extract');
const {status,export:patterns}=JSON.parse(read('config/showcase.json'));
const width=1280,h=640,band=60;
eq([3*(h+band),status.jpgQuality],[2100,88]);
assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]);
sharp.cache(false);sharp.concurrency(1);
const sheets=[
  {n:1790,title:'Office mugs changing hands after the Listener catch under a work light',
    offset:[.31,.33,-1.18],rows:[
      ['select','Title   /   Left grip held','Choose left flashlight',false],
      ['bind','Mugs move to the right hand','Right grip open',true],
      ['release','Mugs stay in place','Both grips open',true]]},
  {n:1791,title:'Trying each grip and dropping the mugs on Night 2 under a work light',
    offset:[-1.17,.39,-.54],rows:[
      ['light','Night 2   /   Left grip','No pickup   ·   210',false],
      ['take','Right grip takes the mugs','Pickup   ·   212',false],
      ['fall','Right grip released','Falling   ·   229',false]]},
  {n:1792,title:'Right glove after release in the game and the shelf trial under a work light',
    match:1790,rows:[
      ['release','Game   /   Both grips open','Mugs still in hand',true],
      ['trial','Trial   /   Both grips open','Mugs on the shelf',false]]}
];
const size=s=>(h+band)*s.rows.length;
const name=s=>patterns.statusPicture.replace('NN',s.n).replace('<what it shows>',s.title)
  .replace('<width>x<height>',width+'x'+size(s));
const labels=new Set(sheets.flatMap(s=>s.rows.map(([id])=>id)));
const rounds=a=>a.map(v=>+v.toFixed(6));
const box=pieces=>{
  const b=new Box3();
  for(const o of pieces)for(const p of o.pts)b.expandByPoint(V().fromArray(p));
  return b;
};
function take(ctx,trial){
  const {k,label,serial,scene,hand,api,state:s,row}=ctx;
  const title=serial===1,held=title||label==='take';
  const hit=label==='select'?'left':'right';
  eq([ctx.phase,hand,s.game.holding,s.settings.light],
    [title?'title':'night',hit,held?30:-1,'left']);
  // The physical left grip stays down across the mapping change.
  // Only the role used for grabbing switches to the open right hand.
  eq([row.left.buttons[1],row.right.buttons[1]],
    [+['select','bind','light'].includes(label),+(label==='take')]);
  eq(s.wish.grab,label==='select'||label==='take');
  eq(k,title?41896:{light:210,take:212,fall:229}[label]);
  const get=id=>{
    const mesh=scene.getObjectByName(id);
    assert(mesh?.isMesh,id);
    for(let p=mesh;p;p=p.parent)assert(p.visible,id+' not drawn');
    return mesh;
  };
  const instance=(id,kind,color)=>{
    const m=new Matrix4(),o=get('copies: '+id);
    eq([o.isInstancedMesh,o.count],[true,1]);o.getMatrixAt(0,m);m.premultiply(o.matrixWorld);
    assert(Math.abs(m.determinant()-1)<1e-5,id);
    if(kind==='mugs')assert(V().setFromMatrixPosition(m).distanceTo(V(...api.copyAt('N31').at))<4e-6);
    return extract(o,m,kind,color);
  };
  const prop=instance('mugs crock','mugs'),glove=[];
  eq([prop.length,prop[0].pts.length,prop[0].idx.length],[1,1568,2352]);
  if(trial){
    eq([label,s.hands.heldAt,s.hands.curls.left,api.copyAt('N31').at],
       ['release',null,[0,0],[25.1,.9,39.5]]);
  }
  // The game's mesh names are roles: left is always the working
  // glove, right always the torch, even when Settings mirrors them.
  for(const role of ['left','right']){
    const o=get('hand: '+role);assert(o.isSkinnedMesh);
    const [cloth]=extract(o,o.matrixWorld,'glove',new Color(.591,.492,.356));
    cloth.piece=role==='left'?'working':'flashlight';glove.push(cloth);
  }
  glove.push(...instance('torch metal','torch',new Color(.068,.092,.123)));
  const deck=[];
  if(!title){
    const wood=get('office_wood');
    const [p]=extract(wood,wood.matrixWorld,'shelf',new Color(.235,.129,.066));
    p.obj=false;deck.push(p);
  }
  const base=[{obj:false,part:'backdrop',surface:'air',piece:'empty',pts:[],idx:[]}];
  const notes={label,k,hand,foot:rounds(api.copyAt('N31').at),grab:s.wish.grab,
    held:held&&!trial,glove:hash(glove),mugs:hash(prop),wood:hash(deck)};
  return {prop,glove,deck,base,notes};
}

// Fit ONE camera to the union of the three poses. The shelf does not
// affect the framing. Record the projected limits of all four subjects.
function aim({offset,rows},still){
  const pieces=rows.flatMap(([id])=>still.get(id).prop.concat(still.get(id).glove));
  const centre=box(pieces).getCenter(V()),delta=V(...offset),d=delta.length();
  const lens=new PerspectiveCamera(60,width/h,.01,6);
  lens.position.copy(centre).add(delta);lens.lookAt(centre);lens.updateMatrixWorld(true);
  let edge=0;
  for(const piece of pieces)for(const p of piece.pts){
    const v=V().fromArray(p).applyMatrix4(lens.matrixWorldInverse);
    assert(v.z<-.01&&v.z>-6);
    edge=Math.max(edge,2*d*Math.max(Math.abs(v.y),Math.abs(v.x)*h/width)/-v.z);
  }
  return [centre.toArray(),offset,edge/.89];
}
async function build(){
  const still=new Map();
  const run=await compare(await experiment(),'left','keep','both',(ctx,trial)=>{
    if(trial&&ctx.label!=='release')return;
    const id=trial?'trial':ctx.label;
    if(!labels.has(id)||id==='fall'&&ctx.k!==229)return;
    assert(!still.has(id));still.set(id,take(ctx,trial));
  });
  eq([...still.keys()],[...labels]);
  console.log('Return pair',JSON.stringify(run));
  eq(run.controls,'128afc830e9cb397dc5e7b64cff0cffd2ea14886742e1f9bff2a3c0b46eeccd9');
  eq(run.run,'c694398402d85d8156b4a00ec0f8144039db23214d9865b5ce9f78216e81e23f');
  eq(run.restart,'794027c9bc6143b015df6fefb481020b58b19ecf3bf2938e246abf091bc62ed6');
  const mug=id=>still.get(id).notes.mugs;
  eq(mug('bind'),mug('release'));assert(mug('bind')!==mug('select'));
  eq(new Set(['light','take','fall'].map(mug)).size,3);
  const outputs=[],frames=new Map();
  for(const s of sheets){
    const height=size(s),raw={width,height,channels:3};assert(height<=status.pictureMaxHeight);
    const view='relay'+s.n;assert(!Object.hasOwn(views,view));
    // The two releases share 1790's camera, without refitting. Submit
    // the whole mug model even when it should be outside the close-up.
    const camera=views[view]=s.match?views['relay'+s.match]:aim(s,still),bands=[],data=[];
    console.log('Camera',s.n,JSON.stringify(camera));
    for(const [id,...words] of s.rows){
      const {pixels,notes}=await light(still.get(id),view,false,width,h);
      const c=notes.coverage;
      for(const part of ['working','flashlight','torch'])assert(c.pieces[part]>0,id+' '+part);
      eq((c.pieces.mugs??0)>0,id!=='trial',id+' mugs');
      if(frames.has(id))eq(sha(pixels),frames.get(id));
      frames.set(id,sha(pixels));
      assert(notes.blank>0);eq(pixels.length,width*h*3);
      bands.push(heading(...words),pixels);data.push({...notes,frame:sha(pixels)});
      console.log('Row',id,JSON.stringify([notes.foot,notes.grab,c.pieces,c.obstacles,sha(pixels)]));
    }
    const rgb=Buffer.concat(bands);eq(rgb.length,width*height*3);
    const jpg=await sharp(rgb,{raw}).jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const decoded=await sharp(jpg).removeAlpha().raw().toBuffer();
    eq(decoded.length,rgb.length);
    let err=0;for(let j=0;j<rgb.length;j++)err+=Math.abs(rgb[j]-decoded[j]);
    const mean=+(err/rgb.length).toFixed(5);assert(mean<2);
    outputs.push({file:name(s),jpg,proof:{n:s.n,height,input:hash([run,camera,data]),mean,bytes:jpg.length,
      jpg:sha(jpg),rgb:sha(decoded)}});
  }
  return outputs;
}
const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
if(mode==='labels'){
  for(const s of sheets){for(const [, ...words] of s.rows)heading(...words);console.log(name(s));}
}else{
  assert(['write','check'].includes(mode));
  assert(dir?.startsWith('out/work/')&&resolve(dir,'..')===resolve('out/work'));
  const write=mode==='write',outputs=await build();
  if(write){
    const disk=fs.statfsSync('.');
    assert(disk.bsize*disk.bavail>(2101248+2048)*1024+outputs.reduce((a,b)=>a+b.jpg.length,0));
    assert(!fs.existsSync(dir));fs.mkdirSync(dir);
  }
  eq(fs.realpathSync(dir),resolve(dir));
  for(const {file,jpg,proof} of outputs){
    const path=join(dir,file);
    if(write)fs.writeFileSync(path,jpg,{flag:'wx',flush:true});
    eq(fs.realpathSync(path),resolve(path));eq(fs.lstatSync(path).nlink,1);
    const bytes=read(path);
    if(write)assert(bytes.equals(jpg));
    const {format,width:w,height:t,space}=await sharp(bytes).metadata();
    eq([format,w,t,space],['jpeg',width,proof.height,'srgb']);
    eq(sha(await sharp(bytes).removeAlpha().raw().toBuffer()),proof.rgb);
    console.log('Verified',mode,JSON.stringify({...proof,actual:sha(bytes),size:bytes.length}));
  }
  eq(fs.readdirSync(dir).sort(),outputs.map(s=>s.file).sort());
}
