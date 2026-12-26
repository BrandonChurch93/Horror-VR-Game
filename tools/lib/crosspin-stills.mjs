// R743. Six rows from five ticks of a scripted controller replay.
// These are explanatory work lights, not screen, headset or film frames.
// node tools/lib/crosspin-stills.mjs labels
// node tools/lib/crosspin-stills.mjs write|read|delivered out/work/plates500
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {space} from './van-xr-live.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {installed} from './rush-build.mjs';
import {prepare} from './shackle-run.mjs';
import {links,lock} from './redial-metal.mjs';
import {keep,light,load,scans,angles} from './shackle-light.mjs';
import {pair} from './crosspin-replay.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const width=1280,band=60,h=640,rh=h+band,quality=cfg.jpgQuality;
const renderer='Mounted trial under work lights. Not game or headset pixels.';
export const spec=[
  [1608,'The east door pin sliding out of the end link at dawn under a work light',[
    [51,'Trial   /   Pin through the link','Work light   ·   142 mm out',true],
    [57,'Halfway back','Work light   ·   71.5 mm out',false],
    [63,'Clear of the link','Work light   ·   1 mm out',false]]],
  [1609,'The chain falling from the doors and a close view of the lock under a work light',[
    [63,'Trial   /   Ready to fall','Work light   ·   Dawn + 1.05 s',true],
    [105,'Falling   /   The lock turns','Work light   ·   Dawn + 1.75 s',false],
    [147,'All nine links and the lock on stone','Work light   ·   Dawn + 2.45 s',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
// At 23 degrees the corners hit the set but the right edge runs past
// the measured stone. Keep the same camera position and a narrower lens.
const pin={eye:[31.12,1.445,39.20],at:[30.55,1.105,39.635],fov:21,span:.88};
const fixed={eye:[30,.87,36.85],at:[30,.54,39.53],fov:34,span:1.44};
const offset=[.125,.425,-.405],leftWidth=800,gutter=4,rightWidth=width-leftWidth-gutter;
function follow(scene){
  // Track the centre of the actual brass face. Neither rotate the camera
  // with the lock nor manufacture the picture from the model's pose().
  const g=scene.obj.find(o=>o.piece===lock&&o.surface==='brass');
  assert(g&&g.pts.length>0);
  const at=[0,1,2].map(i=>{
    const v=g.pts.map(p=>p[i]);return (Math.min(...v)+Math.max(...v))/2;
  });
  return {eye:at.map((x,i)=>x+offset[i]),at,fov:35,span:.46};
}
async function shot(scene,view,lens,w){
  const kind=view==='wide'?'hanging':'key',before=angles[kind];
  try{
    angles[kind]=lens;
    const {pixels,notes}=await light(scene,kind,w,h);
    eq(notes.coverage.obstacles,{});eq(notes.geometry,scene.notes.geometry);
    const count=notes.coverage.pieces;
    assert(count[lock]>0);
    if(view==='pin')assert(count.catch1>0&&count[links[8]]>0);
    if(view==='wide')assert([...links,'catch0','catch1'].every(k=>count[k]>0));
    eq(pixels.length,w*h*3);
    console.log('View',view,notes.age,sha(pixels),count[lock],count.catch1??0);
    return {pixels,notes:{...notes,view,w,span:lens.span,input:sha(pixels)}};
  }finally{angles[kind]=before;}
}
async function draw(scene,wide){
  if(!wide){
    const a=await shot(scene,'pin',pin,width);
    return {pixels:a.pixels,views:[a.notes]};
  }
  const a=await shot(scene,'wide',fixed,leftWidth),b=await shot(scene,'detail',follow(scene),rightWidth);
  const pixels=Buffer.alloc(width*h*3);
  for(let y=0;y<h;y++){
    const start=y*width*3;
    a.pixels.copy(pixels,start,y*leftWidth*3,(y+1)*leftWidth*3);
    pixels.fill(Buffer.from([15,31,42]),start+leftWidth*3,start+(leftWidth+gutter)*3);
    b.pixels.copy(pixels,start+(leftWidth+gutter)*3,y*rightWidth*3,(y+1)*rightWidth*3);
  }
  return {pixels,views:[a.notes,b.notes]};
}
export async function plates(op,dest='out/work/plates500'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));space();
  }else eq(fs.realpathSync(dest),resolve(dest));
  const headers=spec.map(labels),images=new Map(),want=[51,57,63,105,147];
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const report=await pair(await prepare(),'locker',(p,readback)=>{
    const {row,c}=p;
    if(!want.includes(row.age))return;
    eq([c.mode,c.phase,row.fade,c.game.things.boxes.all.count],['locker','dawn',0,327]);
    assert(readback.rig.group.parent===c.game.things.group&&!images.has(row.age));
    const scene=keep(p,readback,'forged');
    images.set(row.age,{row,scene});
  },{interrupt:false});
  eq([...images.keys()],want);eq(report.trial.moved.steps,[52,61,64,147]);
  eq(want.map(k=>images.get(k).row.pin),[142,71.5,1,1,1]);
  eq(want.map(k=>images.get(k).row.contact),[true,true,false,false,false]);
  // mm() can round a sub-micron residue to -0. Keep the unrounded
  // vertex test in mounted(); compare the printed heights as numbers.
  eq(want.map(k=>images.get(k).row.lock+0),[700,700,700,442.3449,0]);
  eq(want.map(k=>images.get(k).row.landed),[0,0,0,0,10]);
  eq(new Set([...images.values()].map(o=>o.scene.notes.setting)).size,1);
  const recorded=hash(angles);await load();
  const evidence={renderer,report,scans,pin,fixed,offset,leftWidth,gutter,rightWidth};
  const files=new Map(),pictures=[];
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [i,[n,title,list]] of spec.entries()){
    const rows=[],used=[],height=rh*list.length;assert(height<=cfg.pictureMaxHeight);
    for(const [j,[age,left,right]] of list.entries()){
      const {scene,row}=images.get(age),{pixels,views}=await draw(scene,i===1);
      eq(hash(angles),recorded);
      eq(pixels.length,h*width*3);rows.push(Buffer.concat([headers[i][j],pixels]));
      used.push({age,y:band+j*rh,left,right,row,input:sha(pixels),views});
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(j*row.length,(j+1)*row.length);
      let err=0;for(let k=0;k<row.length;k++)err+=Math.abs(row[k]-decoded[k]);
      const mean=+(err/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb),master:sha(master),metric});
    files.set(name,jpg);
  }
  eq(new Set(pictures.flatMap(p=>p.used.map(u=>u.input))).size,6);
  eq(pictures[0].used[2].views[0].geometry,pictures[1].used[0].views[0].geometry);
  eq(files.size,pictures.length);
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
    const got=fs.readdirSync('deliver').filter(f=>pictures.some(p=>f.startsWith('Horror VR Game - '+p.n+' - ')));
    eq(got.sort(),pictures.map(p=>p.name).sort());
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
