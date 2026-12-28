// R809. Inspection colours for the winning depth samples, not game
// lighting or a headset capture. No transparent text, glass or fade.
// node --max-old-space-size=3900 tools/crossfire-views.mjs labels
// node --max-old-space-size=3900 tools/crossfire-views.mjs write|check out/work/crossfire566
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash,hz} from './lib/listener-walk.mjs';
import {labels} from './lib/alms-plates.mjs';
import {fixtures} from './crossfire-run.mjs';
import {visit,size as w,names,id} from './crossfire-depth.mjs';
const eq=assert.deepStrictEqual;
const {status,export:patterns}=JSON.parse(fs.readFileSync('config/showcase.json'));
const width=w*2,band=60,height=3*(w+band);
eq([w,hz,status.jpgQuality],[640,60,88]);
assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
sharp.cache(false);sharp.concurrency(1);

const spec=[
  [1799,'Looking back at the Listener and turning toward the Lamplighter on the sprint in stereo depth',[
    ['16959','Looking back   /   Listener','Stereo depth   ·   282.5 s',false],
    ['17031','Facing forward   /   Lamplighter','Stereo depth   ·   283.75 s',false],
    ['17085','Last stride before the catch','Stereo depth   ·   Step 17085',true]]],
  [1800,'Left grip on the trolley and the Listener searching outside in stereo depth',[
    ['16845','Taking the sheet with the left hand','Stereo depth   ·   280.5 s',false],
    ['17041','Listener at the left edge','Stereo depth   ·   284 s',false],
    ['17101','Lamplighter in the distance','Stereo depth   ·   285 s',false]]],
  [1801,'The Listener entering from the lower left after contact at the trolley in stereo depth',[
    ['c0','Caught   /   Listener out of view','Stereo depth   ·   Contact',true],
    ['c7','Head in the left eye only','Stereo depth   ·   +7 steps',true],
    ['c18','Head in both eyes','Stereo depth   ·   +18 steps',false]]]
];
const takes=[
  ['shoulder','f1161553e409bc0e01773bc694e589eaf392cbf26bdc25226a3332920dbb768b'],
  ['hush','f94dc83714a9b615c6f8f819dcd67eb27c13d3416745b34cbb37611fa9305bd0'],
  ['heel','00ee0efcddd8afa45ed42606e0c1c2baff5da5454e171624f1b6302386a867cd']
];
// Separate colours for the two rigs. A bulb, jaw or ear is not a
// sample of the head. Leave both eyes uncropped at the recorded scale.
const palette={
  background:'142539',
  'lamp:body':'ef7649','lamp:lower neck':'f09852','lamp:upper neck':'ffa961','lamp:head':'ffd082',
  'lamp:jaw':'e66243','lamp:maw':'672f27','lamp:stalk':'f49047','lamp:bulb':'fff092',
  'lamp:arm 0':'eb724c','lamp:arm 1':'e07646','lamp:leg 0':'b55738','lamp:leg 1':'bb6745',
  'listener:body':'48b5bd','listener:head':'92f5eb','listener:jaw':'f57c59',
  'listener:ear0':'c1f5ec','listener:ear1':'ade7ee','listener:front0':'69c3d4','listener:front1':'76cbd3',
  'listener:rear0':'549bac','listener:rear1':'529ebc',
  'hand: left':'fff0cb','hand: right':'c7d2d9',torch:'a5a2c7',
  'way panel':'876b51','way edge':'ffc571','way edge inside':'d69d5d',shell:'0b111c',
  corridor_floor:'546f85',corridor_metal:'607d93',corridor_plaster:'435a6e',corridor_wood:'826e61',
  hall_floor:'657a8f',hall_metal:'7690a9',hall_plaster:'4a6476',hall_wood:'8a7761',
  armour_floor:'536b7e',armour_metal:'8097a9',armour_plaster:'465c70',armour_wood:'947457',
  workshop_floor:'50677b',workshop_metal:'597490',workshop_plaster:'607d94',workshop_wood:'896851',
  other:'5a6f84',
  lever:'f8b247',red:'ff4333',dim:'912a27',green:'4bee96',
  frame:'293f57',feed:'487573',strip:'89b5b5',tiles:'567e87',
  'J6:1':'9aceeb','J6:5':'9aceeb','J6:9':'9aceeb','J6:enter':'8cdef1',
  'J11:restart':'8cdef1','J11:lens':'ccc0a1',
  ...Object.fromEntries(['J6','J11'].flatMap(k=>Object.entries({
    idle:'472435',red:'ff4333',dim:'912a27',green:'4bee96',ring:'ffce56'
  }).map(([name,c])=>[k+':'+name,c]))),
  'door:chain':'b9cdd8','door:lock':'fcc05e'
};
eq(Object.keys(palette),names);
const colors=names.map(n=>Buffer.from(palette[n],'hex'));
// Depth-slope relief as in redial-stills. Do not use a sample across
// a boundary to estimate the normal, or paint a silhouette over it.
function slope(d,m,i,x,step){
  const a=x>0&&m[i-step]===m[i]?d[i]-d[i-step]:Infinity;
  const b=x<w-1&&m[i+step]===m[i]?d[i+step]-d[i]:Infinity;
  const best=Math.abs(a)<Math.abs(b)?a:b;
  return Number.isFinite(best)?best*w/2:0;
}
function draw({mask:m,depth:d,out},side,pixels){
  eq([m.length,d.length,sha(m),sha(Buffer.from(d.buffer))],[w*w,w*w,out.mask,out.depth]);
  for(let i=0;i<m.length;i++){
    const x=i%w,y=Math.floor(i/w),j=m[i],col=colors[j],s=d[i];
    let relief=1;
    if(s>0){
      const a=slope(d,m,i,x,1),b=-slope(d,m,i,y,w);
      const c=s-a*((2*x+1)/w-1)-b*(1-(2*y+1)/w);
      relief=.45+.62*Math.max(0,(.42*a-.51*b+.74*c)/Math.hypot(a,b,c));
      if(j>=id.corridor_floor){
        relief*=.60+.40*s/(s+.22);
        if((x&&d[i-1]>1.08*s)||(x<w-1&&d[i+1]>1.08*s)||
           (y&&d[i-w]>1.08*s)||(y<w-1&&d[i+w]>1.08*s))relief*=.60;
      }
    }
    const start=3*(y*width+side*w+x);
    for(let k=0;k<3;k++)pixels[start+k]=Math.min(255,Math.round(col[k]*relief));
  }
}
function confirm(key,frames){
  const values=fn=>frames.map(f=>f.marks.map(fn));
  const head=role=>values(m=>m[role].head[2]);
  const [a,b,c]=frames;
  if(key==='shoulder'){
    eq(frames.map(d=>[d.pace,d.body,d.shell,d.torch,d.dark]),Array(3).fill(['run','free',false,true,0]));
    eq(frames.map(d=>d.time),[282.5,283.75,284.5]);
    eq(head('listener'),[[240,237],[0,0],[0,0]]);
    eq(head('lamp'),[[0,0],[77,76],[7193,7258]]);
  }else if(key==='hush'){
    eq(a.grip,['H9','in',true,true]);
    eq(values(m=>m.count['way edge']??0)[0],[2315,2320]);
    eq(frames.map(d=>d.time),[280.5,284,285]);
    eq(head('listener'),[[0,0],[951,879],[181,94]]);
    eq(head('lamp'),[[0,0],[0,0],[7,7]]);
    for(const f of [b,c]){
      eq([f.body,f.shell,f.mode,f.dark],['hidden',true,['patrol','search'],0]);
      for(const m of f.marks)eq([m.clear,m.bounds['listener:head'][0]],[194560,0]);
    }
  }else{
    eq(key,'heel');
    eq(frames.map(d=>[d.age,d.dark]),[[0,.111111],[7,0],[18,0]]);
    for(const f of frames)eq([f.phase,f.time,f.shell,f.eyes],['caught',282.25,false,a.eyes]);
    for(const m of a.marks)eq(m.listener.rigPlane.out,['left','bottom','near']);
    eq(values(m=>m.listener.shown),[[0,0],[21993,10123],[207529,208804]]);
    eq(head('listener'),[[0,0],[2651,0],[104189,104416]]);
    eq(b.marks[1].listener.headPlane.out,['left']);
  }
}
// R810 reuses the exact field of view and JPEG checks. Keep the
// inputs, labels, assertions and output directories separate.
export async function plates(spec,takes,fixtures,visit,confirm,detail=null){
const sheets=spec.map(([n,title,rows],i)=>{
  const file=patterns.statusPicture.replace('NN',n).replace('<what it shows>',title)
    .replace('<width>x<height>',width+'x'+height);
  return {n,file,bands:labels(spec[i]),marks:rows.map(r=>r[0])};
});
async function build(){
  const f=await fixtures(),outputs=[];
  for(const [i,{n,file,bands,marks}] of sheets.entries()){
    const [key,expected]=takes[i],rows=[];
    const result=await visit(f,key,marks,({data,notes})=>{
      eq(notes.mark,marks[rows.length]);eq(data.length,2);
      const row=Buffer.alloc(width*w*3);
      for(const [side,eye] of data.entries())draw(eye,side,row);
      // A detail is cut from the finished, measured pair. Never
      // move the cameras or enlarge a mesh to improve its reading.
      const pixels=detail?detail(row,notes,key):row;
      eq(pixels.length,row.length);rows.push(pixels);
    });
    eq(result.stamp,expected);confirm(key,result.frames);
    eq(new Set(rows.map(r=>sha(r))).size,3);
    const src=Buffer.concat(rows.flatMap((row,j)=>[bands[j],row])),raw={width,height,channels:3};
    eq(src.length,width*height*3);
    const jpg=await sharp(src,{raw}).jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const decoded=await sharp(jpg).removeAlpha().raw().toBuffer();eq(decoded.length,src.length);
    let e=0;for(let j=0;j<src.length;j++)e+=Math.abs(src[j]-decoded[j]);
    const mean=+(e/src.length).toFixed(5);assert(mean<2);
    outputs.push({file,jpg,proof:{n,pose:hash(result.frames),source:sha(src),mean,bytes:jpg.length,
      jpg:sha(jpg),rgb:sha(decoded)}});
  }
  return outputs;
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
  for(const {file,jpg,proof} of outputs){
    const path=join(dir,file);
    if(write)fs.writeFileSync(path,jpg,{flag:'wx',flush:true});
    eq(fs.realpathSync(path),resolve(path));eq(fs.lstatSync(path).nlink,1);
    const bytes=fs.readFileSync(path);if(write)assert(bytes.equals(jpg));
    const m=await sharp(bytes).metadata();
    eq([m.format,m.width,m.height,m.space],['jpeg',width,height,'srgb']);
    eq(sha(await sharp(bytes).removeAlpha().raw().toBuffer()),proof.rgb);
    console.log('Verified',mode,JSON.stringify({...proof,actual:sha(bytes),size:bytes.length}));
  }
  eq(fs.readdirSync(dir).sort(),outputs.map(s=>s.file).sort());
}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  await plates(spec,takes,fixtures,visit,confirm);
