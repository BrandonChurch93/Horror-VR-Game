// R732. The first two sheets use saved SwiftShader stereo views.
// The third is a map of the first surface at each projected key centre,
// using both working hands from the installed XR loop. No new VR footage.
// node tools/lib/keyhole-stills.mjs labels
// AMBER=out/work/amber561 node tools/lib/keyhole-stills.mjs write|read|delivered out/work/turnkey568 out/work/plates489
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {join,resolve} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {current as archive} from './sunrise-build.mjs';
import {inspect} from './keyhole-depth.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const depth='ac475d097035fcab19d7f3a320d0f5a6ad6cecd73b8d043637b7365db1d1adba';
const gameMask='ce92b551b01ef5a971a12ebe922c13ba56c25c0388e73e8b44b41713b58523eb';
const signal='e2ca29acdd4c9f751bed4b66664fb7c97b2f4c786029f6292d0a6e364583fceb';
export const spec=[
  [1570,'Red to green at the case lock in saved emulated VR',[
    ['red','Last red light   /   Left grip','Key turned 88.8°',true],
    ['green','Green light   /   Grip released','Key turned 90°',false],
    ['clear','Hand pulled back','Key visible in both eyes',false]]],
  [1571,'The key before the grip, mid-turn and after release in saved emulated VR at 5x',[
    ['start','Before taking the key','5× detail',true],
    ['turn','Partway through the turn','36°   /   5× detail',true],
    ['finish','Hand clear of the lock','90°   /   5× detail',false]]],
  [1572,'What blocks the key with each hand in a stereo depth test',[
    ['left:37966','Depth   /   Left grip released','Gold: thumb    Blue: rest of glove',false],
    ['right:37966','Depth   /   Right grip released','Blue: glove    Gray: signal block',false],
    ['right:37969','Right hand back 137 mm','Green: key    Gray: signal block',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));

// Both eyes in the original byte order. No interpolation, lift or
// retouching. Crops track the key, not a fixed screen-space rectangle.
function photo({a:{s,r,b},row},scale){
  const src=b.live,live=sha(src),k=row.k;
  eq([s.step,s.draw.mode,s.frames[0].mode,r.game.steps,r.game.tablet,r.views,r.player.room,
    live,r.count,src.length],[k,'moving','live',k,false,2,'antiq',s.frames[0].rgb,s.frames[0].frame,3*eye*width]);
  const eyes=row.eyes.map(({box,image},e)=>{
    const w=eye/scale,x=scale===1?0:Math.floor((box[0]+box[2]+1-w)/2);
    const y=scale===1?0:Math.floor((box[1]+box[3]+1-w)/2);
    assert(Number.isInteger(w)&&x>=0&&y>=0&&x+w<=eye&&y+w<=eye);
    const {changed,conflict,lens}=image;eq(conflict,0);
    assert(x<=box[0]&&y<=box[1]&&x+w>box[2]&&y+w>box[3]);
    return {e,x,y,w,box,changed,lens};
  });
  const pixels=scale===1?src:Buffer.alloc(src.length);
  if(scale!==1)for(const {e,x,y,w} of eyes){
    for(let v=0;v<w;v++)for(let u=0;u<w;u++){
      const p=3*((v+y)*width+e*eye+x+u);
      for(let j=0;j<scale;j++){
        const d=3*((v*scale+j)*width+e*eye+u*scale);
        pixels.fill(src.subarray(p,p+3),d,d+scale*3);
      }
    }
  }
  eq(sha(src),live);
  return {pixels,notes:{source:'saved',k,live,frame:r.count,scale,eyes,angle:row.angle,led:row.led,held:row.held}};
}

// Each square stands for one projected pixel centre on the key. No
// tracing other objects outside its silhouette and no game underneath.
// Keep each eye's crop still as the glove opens and then moves away.
function diagram({id,row,sides}){
  const scale=20,w=eye/scale,pixels=Buffer.alloc(3*eye*width);
  const hand=id.split(':')[0],colours={
    thumb:[251,189,86],glove:[85,169,233],case_key:[85,222,156],tell:[144,148,157]
  };
  const eyes=sides.map((cells,e)=>{
    const q=row.eyes[e],x=(e?338:362)-w/2,y=244-w/2;
    eq([hash(cells),cells.length],[q.mask,q.mesh]);
    const field=new Map(),counts={};
    for(const [u,v,owner,joint] of cells){
      const c=owner===hand?(joint.startsWith('thumb')?'thumb':'glove'):owner;
      assert(colours[c]&&u>=x&&v>=y&&u<x+w&&v<y+w);
      const p=u-x+w*(v-y);assert(!field.has(p));
      field.set(p,c);counts[c]=(counts[c]??0)+1;
    }
    eq([counts.case_key??0,counts.tell??0,(counts.glove??0)+(counts.thumb??0)],
      [q.visible,q.first.tell??0,q.first[hand]??0]);
    for(let v=0;v<eye;v++)for(let u=0;u<eye;u++){
      const at=3*(v*width+eye*e+u),c=field.get(Math.floor(u/scale)+w*Math.floor(v/scale));
      const grid=u%scale===0||v%scale===0;
      const rgb=c?colours[c]:grid?[27,43,51]:[17,31,39];
      const f=c&&grid?.7:1;
      for(let j=0;j<3;j++)pixels[at+j]=Math.round(rgb[j]*f);
    }
    return {e,x,y,w,counts,mask:q.mask,box:q.box};
  });
  return {pixels,notes:{source:'depth',k:row.k,hand,scale,eyes,led:row.colour}};
}

export async function plates(op,dir='out/work/turnkey568',dest='out/work/plates489'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  // Finish the installed replay before loading the archived hand rig.
  // Their caches must not share Three objects or a module loader.
  const cli=fileURLToPath(new URL('./keyhole-replay.mjs',import.meta.url));
  const live=JSON.parse(execFileSync(process.execPath,[cli,dir,'maps'],{maxBuffer:1024*1024}));
  eq([live.installed,live.lamps],[gameMask,signal]);
  const {proof,maps,renderer}=await inspect(dir);eq(hash(proof),depth);
  assert(renderer.includes('SwiftShader'));eq(archive.game,'856034ec4579f9cd9f31c101ff161e378db49e87');
  const evidence={archive,renderer,store:proof.store,visit:proof.visit,metrics:proof.verified,depth,gameMask,signal};
  const images=new Map();
  for(const [tag,k,scale] of [['red',37965,1],['green',37966,1],['clear',37996,1],
    ['start',37860,5],['turn',37921,5],['finish',37996,5]]){
    images.set(tag,photo(maps.get(k),scale));
  }
  for(const [j,plane] of live.planes.entries()){
    const {id,row}=plane;
    eq(id,spec[2][2][j][0]);eq(row.colour,'#30d060');
    const test=proof.rows.find(t=>t.k===row.k);
    if(j===0)eq(row.eyes.map(q=>q.mask),test.eyes.map(q=>q.mask));
    if(j===2)eq(Math.round(test.handShiftMm),137);
    images.set(id,diagram(plane));
  }
  eq(images.size,9);
  eq(images.get('red').notes.eyes.map(q=>q.lens.red),[387,400]);
  eq(images.get('green').notes.eyes.map(q=>q.lens.green),[387,400]);
  eq(images.get('clear').notes.eyes.map(q=>q.changed),[122,122]);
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
      used.push({kind,y:band+j*rh,left,right,input:sha(pixels),...notes});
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
  const [op,dir,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dir,dest);
}
