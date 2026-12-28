// R807. Inspection lamps, not the museum or a headset. 1793 omits
// hands to expose the foot, 1794 includes both gloves and the torch,
// 1795 follows the two actual drops, without hands, to the last shard.
// node --max-old-space-size=3900 tools/mug-rest-views.mjs write|check out/work/rest564
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {Box3,Color,Matrix4,PerspectiveCamera,Vector3} from 'three';
import sharp from 'sharp';
import {measure} from './mug-timber.mjs';
import {experiment} from './mug-rest.mjs';
import {borrow} from './lib/knuckle-front.mjs';
import {heading} from './lib/second-xr-stills.mjs';
import {views,light} from './lib/caddy-light.mjs';
import {hash,sha,map} from './lib/listener-walk.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new Vector3(...a),read=fs.readFileSync;
const {extract}=await borrow('caddy-light',
  'ea818cba1e536d304b8c81c4a98d160dbd774964ee6fb5dc7400b345cc862e6a','extract');
const {status,export:patterns}=JSON.parse(read('config/showcase.json'));
const top=map.furn.find(o=>o.id==='kettle').h;
const width=1280,h=640,band=60,height=3*(h+band),half=width/2-2;
eq([top,height,status.jpgQuality],[.9,2100,88]);
assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
sharp.cache(false);sharp.concurrency(1);
const sheets=[
  {n:1793,title:'Office mugs sinking into the shelf and resting on top in the work light trial',
    rows:[
      ['Game   /   10 mm below the top','Trial   /   Level at pickup',true],
      ['Game   /   Falling through','Trial   /   Resting on oak',true],
      ['Below the top in red','Same step without the wood',true]]},
  {n:1794,title:'Flashlight and open right glove crossing the mugs before the second grip under a work light',
    rows:[
      ['Trial   /   Right hand raised','Flashlight through mugs   ·   335',true],
      ['Open fingers inside the stack','Before pickup   ·   359',true],
      ['Right grip closes','Flashlight still inside   ·   362',true]]},
  {n:1795,title:'Dropping the mugs onto the shelf and past the edge in the work light trial',
    rows:[
      ['Over the shelf   /   423','Past the edge   /   423',false],
      ['Broken on the wood   /   436','Still falling   /   436',false],
      ['Pieces on the shelf   /   452','Pieces on the floor   /   452',false]]}
];
const name=s=>patterns.statusPicture.replace('NN',s.n).replace('<what it shows>',s.title)
  .replace('<width>x<height>',width+'x'+height);
const labels=sheets.map(s=>s.rows.map(a=>heading(...a)));
const handSteps=[335,359,362],drops=[423,436,452],sample=[212,229];
function capture({scene,k,game,state,hand,serial},trial,{mesh,m,at,broken},where){
  eq([serial,hand,state.settings.light],[2,'right','left']);
  const get=id=>{
    const o=scene.getObjectByName(id);assert(o?.isMesh,id);
    for(let p=o;p;p=p.parent)assert(p.visible,id);
    return o;
  };
  const prop=extract(mesh,m,'mugs'),glove=[];
  eq(prop[0].idx.length/3,broken?504:784);
  const wood=get('office_wood'),floor=get('office_floor');
  const deck=extract(wood,wood.matrixWorld,'shelf',new Color(.235,.129,.066));
  const base=extract(floor,floor.matrixWorld,'floor',new Color(.082,.103,.118));
  deck[0].obj=false;
  if(handSteps.includes(k)){
    eq([trial,where,state.wish.grab],[true,'board',k===362]);
    // Mesh names are roles, not physical controller names.
    for(const role of ['left','right']){
      const o=get('hand: '+role);assert(o.isSkinnedMesh);
      const [cloth]=extract(o,o.matrixWorld,'glove',new Color(.591,.492,.356));
      cloth.piece=role==='left'?'working':'flashlight';glove.push(cloth);
    }
    const torch=get('copies: torch metal'),mat=new Matrix4();
    eq([torch.isInstancedMesh,torch.count],[true,1]);torch.getMatrixAt(0,mat);
    glove.push(...extract(torch,mat.premultiply(torch.matrixWorld),'torch',new Color(.068,.092,.123)));
  }
  const notes={where,k,trial,top,at:at.slice(),broken,held:game.body.state.holding,
    hand,mugs:hash(prop),hands:hash(glove),wood:hash(deck),floor:hash(base)};
  return {prop,glove,deck,base,notes};
}
// The two columns in a shelf comparison share a lens. Use just one
// lens across the return of the hand, sized to the union of all poses.
function fit(list,offset,aspect,margin=.88){
  const box=new Box3(),p=V(),pieces=list.flatMap(a=>a.prop.concat(a.glove));
  for(const o of pieces)for(const q of o.pts)box.expandByPoint(p.fromArray(q));
  const centre=box.getCenter(V()),d=V(...offset),lens=new PerspectiveCamera(60,aspect,.01,6);
  lens.position.copy(centre).add(d);lens.lookAt(centre);lens.updateMatrixWorld(true);
  let span=0;
  for(const o of pieces)for(const q of o.pts){
    p.fromArray(q).applyMatrix4(lens.matrixWorldInverse);
    assert(p.z<-.01&&p.z>-6);
    span=Math.max(span,2*d.length()*Math.max(Math.abs(p.y),Math.abs(p.x)/aspect)/-p.z);
  }
  return [centre.toArray(),offset,span/margin];
}
function split(a,b){
  const out=Buffer.alloc(width*h*3),n=half*3;
  eq([a.length,b.length],[h*n,h*n]);
  for(let i=0;i<h;i++){
    const first=i*width*3;
    a.copy(out,first,i*n,(i+1)*n);b.copy(out,first+n+12,i*n,(i+1)*n);
  }
  return out;
}
async function build(){
  const f=await experiment(),stills=new Map(),runs=[];
  for(const where of ['board','edge']){
    const run=await measure(f,'left','keep',where,(ctx,trial,obj)=>{
      const {k}=ctx;
      if(!(trial&&drops.includes(k)||where==='board'&&(sample.includes(k)||trial&&handSteps.includes(k))))return;
      const id=(trial?where:'game')+k;
      assert(!stills.has(id),id);
      stills.set(id,capture(ctx,trial,obj,where));
    });
    eq(run.trial.hits,[]);eq(run.game.hits,[[212,235]]);
    eq(run.trial.grip[0],[[353,361]]);eq(run.trial.heldHits,0);
    if(where==='board')for(const k of handSteps){
      const [,,,fingers,palm,lamp]=run.trial.samples.find(row=>row[0]===k);
      eq(fingers>0,k===359);assert(palm>0&&lamp>0);
    }
    runs.push(run);
  }
  const get=(side,k)=>stills.get(side+k),hands=handSteps.map(k=>get('board',k));
  const pair=k=>['game','board'].map(s=>get(s,k)),fall=k=>['board','edge'].map(s=>get(s,k));
  eq(stills.size,13);
  eq(new Set([...stills.values()].map(q=>q.notes.wood)).size,1);
  eq(new Set([get('board',212),get('board',229),...hands].map(q=>q.notes.mugs)).size,1);
  eq(hands.map(q=>q.notes.held),[-1,-1,30]);
  eq(drops.map(k=>fall(k).map(q=>q.notes.broken)),[[false,false],[true,false],[true,true]]);
  eq(fall(452).map(q=>q.notes.at[1]),[top,0]);
  const proof=[],out=[];
  // save() drains the current sheet's evidence. The camera registry
  // spans all three sheets, so its keys must not reset between them.
  let nextView=0;
  async function panel(s,camera,cut=false,w=half){
    const view='rest'+nextView++;assert(!Object.hasOwn(views,view));views[view]=camera;
    const {pixels,notes}=await light(s,view,cut,w,h);
    const c=notes.coverage;
    eq(pixels.length,w*h*3);
    assert(c.pieces.mugs>0,view+' mugs');
    if(s.glove.length)for(const id of ['working','flashlight','torch'])assert(c.pieces[id]>0,view+' '+id);
    if(cut)eq(notes.coloured>0,!notes.trial);
    if(notes.k===229&&!notes.trial&&!cut)assert(c.obstacles.shelf>0);
    const rgb=sha(pixels);
    proof.push({camera,notes,rgb});
    console.log('Panel',JSON.stringify([view,notes.k,notes.trial,notes.at,cut,notes.coloured,c.pieces,c.obstacles,rgb]));
    return pixels;
  }
  async function save(i,rows){
    const s=sheets[i],raw={width,height,channels:3};
    const src=Buffer.concat(rows.flatMap((row,j)=>[labels[i][j],row]));
    eq(src.length,width*height*3);
    const jpg=await sharp(src,{raw}).jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const decoded=await sharp(jpg).removeAlpha().raw().toBuffer();
    eq(decoded.length,src.length);
    let e=0;for(let j=0;j<src.length;j++)e+=Math.abs(src[j]-decoded[j]);
    const mean=+(e/src.length).toFixed(5);assert(mean<2);
    const frame=proof.splice(0);
    eq(new Set(frame.map(r=>r.rgb)).size,frame.length);
    out.push({file:name(s),jpg,proof:{n:s.n,input:hash([runs,frame]),mean,bytes:jpg.length,
      jpg:sha(jpg),rgb:sha(decoded)}});
  }
  const shelf=[];
  for(const [k,cut] of [[212,false],[229,false],[229,true]]){
    const [a,b]=pair(k),camera=fit([a,b],[-.48,.18,-1.05],half/h);
    shelf.push(split(await panel(a,camera,cut),await panel(b,camera,cut)));
  }
  await save(0,shelf);
  const grip=[],camera=fit(hands,[-1.15,.42,-.52],width/h);
  for(const s of hands)grip.push(await panel(s,camera,false,width));
  await save(1,grip);
  const ends=[];
  for(const k of drops){
    const row=[];
    for(const s of fall(k)){
      const [x,y,z]=s.notes.at;
      // Same magnification across each row. On the last row look
      // down on the pieces at their actual, different landing heights.
      const lens=k===452?[[x,y+.02,z],[-.48,.98,-.61],.45]:
        [[x,k===423?1.15:1.04,z],[-1.2,.56,-.45],k===423?.73:.54];
      row.push(await panel(s,lens));
    }
    ends.push(split(...row));
  }
  await save(2,ends);
  eq([nextView,out.length,proof.length],[15,3,0]);
  return out;
}
const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
if(mode==='labels')for(const s of sheets)console.log(name(s));
else{
  assert(['write','check'].includes(mode));
  assert(dir?.startsWith('out/work/')&&resolve(dir,'..')===resolve('out/work'));
  const write=mode==='write';eq(fs.existsSync(dir),!write);
  const outputs=await build();
  if(write){
    const d=fs.statfsSync('.');
    assert(d.bsize*d.bavail>(2101248+2048)*1024+outputs.reduce((n,r)=>n+r.jpg.length,0));
    fs.mkdirSync(dir);
  }
  eq(fs.realpathSync(dir),resolve(dir));
  for(const {file,jpg,proof} of outputs){
    const path=join(dir,file);
    if(write)fs.writeFileSync(path,jpg,{flag:'wx',flush:true});
    eq(fs.realpathSync(path),resolve(path));eq(fs.lstatSync(path).nlink,1);
    const bytes=read(path);if(write)assert(bytes.equals(jpg));
    const meta=await sharp(bytes).metadata();
    eq([meta.format,meta.width,meta.height,meta.space],['jpeg',width,height,'srgb']);
    eq(sha(await sharp(bytes).removeAlpha().raw().toBuffer()),proof.rgb);
    console.log('Verified',mode,JSON.stringify({...proof,actual:sha(bytes),size:bytes.length}));
  }
  eq(fs.readdirSync(dir).sort(),outputs.map(s=>s.file).sort());
}
