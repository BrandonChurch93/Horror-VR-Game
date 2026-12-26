// R739. Paired opaque depth from replayed Touch Plus inputs.
// No WebGL, game lighting, headset performance, glass, text or fade.
// node tools/lib/backtrack-stills.mjs labels
// node tools/lib/backtrack-stills.mjs write|read|delivered out/work/plates496
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {inspect,marks,id} from './backtrack-depth.mjs';
import {stage,rooms} from './backtrack-room.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth, not WebGL colour; the three keypad details use one fixed 4x crop';
export const spec=[
  [1593,'Two corridor catches on the walk and the sneak in a stereo depth test',[
    ['walk','Walking   /   The Lamplighter','Depth   ·   312.75 s',true],
    ['behind','Sneaking   /   Caught from behind','Depth   ·   319 s',true],
    ['lunge','The Listener swings into view','Depth   ·   0.30 s after contact',true]]],
  [1594,'Sprinting through the Armour hall to the motion sensor in a stereo depth test',[
    ['door','Sprint   /   Armour hall doorway','Depth   ·   306.75 s',false],
    ['horse','Across the aisle','Depth   ·   309 s',false],
    ['panel','Motion sensor   /   First key','Depth   ·   313 s',false]]],
  [1595,'Pressing 9 and trying Enter at two depths in a stereo keypad test at 4x',[
    ['nine','Hold 9   /   Left glove','Depth 4x   ·   316.50 s',false],
    ['short','After 5 mm   /   Alarm still on','Depth 4x   ·   318.25 s',true],
    ['fixed','After 10 mm   /   Alarm off','Depth 4x   ·   318.25 s',false]]],
  [1596,'Lowering the tablet one step apart and the Lamplighter closing in during a stereo depth test',[
    ['far','Lower early   /   Patrol','Depth   ·   326.25 s',false],
    ['near','One step later   /   Pursuit','Depth   ·   326.25 s',true],
    ['rush','The Lamplighter lunges','Depth   ·   0.30 s after contact',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
export const take={
  walk:{0:'walk'},quiet:{0:'behind',18:'lunge'},
  sprint:{'face-south':'door',cannon:'horse','at-keys':'panel','hold-reset_key_9-2':'nine','lift-reset_key_enter':'fixed'},
  shallow:{'lift-reset_key_enter':'short'},
  glance:{'aisle-8':'far'},linger:{'aisle-8':'near',18:'rush'}
};
const palette={
  background:'111b27',body:'699eb8','lower neck':'6ea3bc','upper neck':'75bdd0',head:'59cfff',
  jaw:'ff7856',maw:'df4232',stalk:'ffd586',bulb:'ffb43a','arm 0':'83aed3','arm 1':'9bc6dc',
  'leg 0':'4c80aa','leg 1':'5991b6',ear0:'ffc26a',ear1:'ffdc7d',
  front0:'6fa6cc',front1:'8bb7d2',rear0:'477da3',rear1:'5792b5',
  'hand: left':'fff0cb','hand: right':'c7d2d9',torch:'9794be',
  reset_key_1:'213448',reset_key_5:'213448',reset_key_9:'213448',reset_key_enter:'213448',
  'ring J6':'fff29d',red:'ff644e',dim:'ae403c',green:'5ff1ac',
  frame:'152334',feed:'5a9789',strip:'183449',tiles:'778ba1',
  corridor_floor:'486073',corridor_metal:'596d7e',corridor_plaster:'384b5c',corridor_wood:'6e5e54',
  armour_floor:'526575',armour_metal:'758da0',armour_plaster:'455968',armour_wood:'9a7353',
  other:'54657b'
};
eq(Object.keys(id),Object.keys(palette));
const colors=Object.values(palette).map(hex=>Buffer.from(hex,'hex'));
// Shading is a depth slope for relief, not a game light. Never fill an
// occluded sample. Colour is keyed only by the front triangle label.
function slope(d,m,i,x,step){
  const a=x>0&&m[i-step]===m[i]?d[i]-d[i-step]:Infinity;
  const b=x<eye-1&&m[i+step]===m[i]?d[i+step]-d[i]:Infinity;
  const best=Math.abs(a)<Math.abs(b)?a:b;
  return Number.isFinite(best)?best*eye/2:0;
}
function eyePixels(input){
  const {depth,mask,out,band:window}=input;
  eq([mask.length,depth.length,!!window],[eye*eye,eye*eye,false]);
  eq(sha(mask),out.mask);
  const pixels=Buffer.alloc(3*eye*eye);
  for(let i=0;i<mask.length;i++){
    const x=i%eye,y=Math.floor(i/eye),col=colors[mask[i]],s=depth[i];
    let light=1;
    if(s>0){
      const a=slope(depth,mask,i,x,1),b=-slope(depth,mask,i,y,eye);
      const c=s-a*((2*x+1)/eye-1)-b*(1-(2*y+1)/eye);
      light=.54+.48*Math.max(0,(.42*a-.51*b+.74*c)/Math.hypot(a,b,c));
    }
    for(let k=0;k<3;k++)pixels[3*i+k]=Math.min(255,Math.round(col[k]*light));
  }
  return pixels;
}
function together(left,right){
  const out=Buffer.alloc(3*width*eye);
  for(const [i,buffer] of [left,right].entries()){
    eq(buffer.length,3*eye*eye);
    for(let y=0;y<eye;y++)buffer.copy(out,(y*width+i*eye)*3,y*eye*3,(y+1)*eye*3);
  }
  return out;
}
// A common crop in eye coordinates. No recentering to the moving
// finger or the ring. Enlarge the original winning samples, no smoothing.
const crop={x:250,y:228,w:160,h:160,zoom:4};
const detail=kind=>['nine','short','fixed'].includes(kind);
function draw(data,kind){
  const src=eyePixels(data);
  if(!detail(kind))return src;
  const {x,y,w,h,zoom}=crop;
  eq([w*zoom,h*zoom],[eye,eye]);
  for(const b of Object.values(data.out.bounds))
    assert(b[0]>=x&&b[1]>=y&&b[2]<x+w&&b[3]<y+h);
  const rgb=Buffer.alloc(src.length);
  for(let j=0;j<eye;j++)for(let i=0;i<eye;i++){
    const a=((y+Math.floor(j/zoom))*eye+x+Math.floor(i/zoom))*3;
    rgb.set(src.subarray(a,a+3),3*(j*eye+i));
  }
  return rgb;
}
export async function plates(op,dest='out/work/plates496'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const f=await stage(),images=new Map(),reports={},sessions={};
  for(const [name,targets] of Object.entries(take)){
    const select=marks[name].filter(t=>Object.hasOwn(targets,t));
    const r=await inspect(f,name,select,(m,row,eyes)=>{
      eq(m,name);eq(row.fade,0);eq(eyes.length,2);
      const kind=targets[row.t];assert(kind&&!images.has(kind));
      const pixels=together(...eyes.map(e=>draw(e,kind)));
      const source=detail(kind)?'depth 4x':'depth';
      images.set(kind,{pixels,notes:{source,name,...row}});
    });
    reports[name]=hash(r);sessions[name]=r.vr;
  }
  const info=k=>images.get(k).notes;
  const feature=(k,part)=>info(k).eyes.map(e=>e.count[part]??0);
  eq(images.size,12);
  eq(spec.flatMap(s=>s[2].map(([key])=>info(key).night)),
    [312.75,319,319,306.75,309,313,316.5,318.25,318.25,326.25,326.25,326.5]);
  eq(['walk','behind','lunge','rush'].map(k=>info(k).age),[0,0,.3*hz,.3*hz]);
  eq(feature('walk','bulb'),[2543,2500]);
  eq(info('behind').eyes.map(e=>e.projected),[0,0]);
  eq(feature('lunge','head'),[111729,112009]);
  eq(feature('panel','ring J6'),[61,61]);
  eq(info('nine').pressed,2);eq(info('nine').work,2.5);
  eq(['short','fixed'].map(k=>[info(k).work,info(k).turn,info(k).strobe,info(k).signal]),
     [[3,3,true,'dim'],[4,-1,false,'green']]);
  eq(feature('short','ring J6'),[34,32]);eq(feature('fixed','ring J6'),[0,0]);
  for(const [a,b] of [['short','fixed'],['far','near']]){
    const camera=k=>[info(k).k,info(k).views,info(k).at,info(k).look];
    eq(camera(a),camera(b));
  }
  eq(feature('far','head'),[52,51]);eq(feature('near','head'),[2523,2548]);
  eq(feature('rush','head'),[70076,69490]);
  eq(feature('rush','maw'),[10805,10660]);
  eq(feature('rush','bulb'),[0,0]);
  const evidence={renderer,palette,crop,rooms,reports,sessions};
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
  const [op,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dest);
}
