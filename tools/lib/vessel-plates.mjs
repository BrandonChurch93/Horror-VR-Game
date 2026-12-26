// R710. Inspect the mesh in a work light. No headset or browser pixels.
// node tools/lib/vessel-plates.mjs write|read ROOT OUT
import ok from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {PerspectiveCamera} from 'three';
import sharp from 'sharp';
import {digest,crc,parent} from './vessel-check.mjs';
import {measure,eye} from './vessel-views.mjs';
import {room,x,z} from './vessel-raster.mjs';
import {study,scans} from './vessel-light.mjs';
import {heading} from './second-xr-stills.mjs';
const eq=ok.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const width=1280,side=640,band=60,quality=cfg.jpgQuality;
const rows=[
  [1491,'Antiquities jar and two-handled amphora under a work light',[
    ['Original jar   /   Amphora trial','Model check, not gameplay',false],
    ['The trial on the same oak stand','Rim and handles',false]]],
  [1492,'Jar fragments and the twelve amphora pieces around the oak stand under a work light',[
    ['Original pieces   /   Amphora trial','Model check, not gameplay',false],
    ['Handle, painted shard and foot','Floor detail',false]]],
  [1493,'Sneak and walk at the same head position in a stereo model check',[
    ['Sneak   /   Pot still standing','Stereo model check',false],
    ['Walk   /   The pot breaks','Same view, test light',true],
    ['Walk   /   The hunt begins','Test light, not gameplay',true]]]
];
function frame(w,from,to,fov){
  const c=new PerspectiveCamera(fov,w/side,.015,140);
  c.position.set(x+from[0],from[1],z+from[2]);
  c.lookAt(x+to[0],to[1],z+to[2]);c.updateMatrixWorld(true);return c;
}
export function panels(poses){
  const pair=(list,from,to,fov)=>list.map(group=>({group,c:frame(side,from,to,fov),width:side,studio:true}));
  const single=(group,from,to,fov)=>[{group,c:frame(width,from,to,fov),width,studio:true}];
  const both=(group,k)=>[0,1].map(e=>({group,c:eye(poses[k].heads[group%2],e),width:side,studio:false}));
  return [
    [pair([0,2],[.53,1.30,-.79],[0,1.031,0],25.7),
      single(2,[.43,1.54,-.315],[0,1.12,0],20.7)],
    [pair([1,3],[.31,.77,-.23],[0,.006,0],56),
      single(3,[.735,.185,-.13],[.26,.025,-.03],26.4)],
    [both(2,2),both(3,2),both(3,3)]
  ];
}
function merge(list){
  if(list.length===1){eq(list[0].length,3*width*side);return list[0];}
  eq(list.length,2);const out=Buffer.alloc(width*side*3);
  for(let j=0;j<side;j++)for(const [e,b] of list.entries()){
    eq(b.length,3*side*side);
    b.copy(out,(j*width+e*side)*3,j*side*3,(j+1)*side*3);
  }
  return out;
}
export async function make(mode,root,dir){
  sharp.concurrency(1);sharp.cache(false);
  ok(['write','read','labels'].includes(mode));
  const bars=rows.map(([,,list])=>list.map(a=>heading(...a)));
  if(mode==='labels'){console.log('Checked labels',bars.flat().length);return;}
  const {scene,poses,report}=await measure(root);
  const textures=await scans(),orders=panels(poses);
  const save=(name,b)=>{
    const f=join(dir,name);
    if(mode==='write'){
      const s=fs.statfsSync('.');ok(s.bavail*s.bsize>2101248*1024+b.length+524288);
      fs.writeFileSync(f,b,{flag:'wx',flush:true});
    }
    eq(fs.realpathSync(f),resolve(f));eq(fs.lstatSync(f).nlink,1);
    ok(read(f).equals(b),f);
    console.log('Verified',name,mode,b.length,digest(b));
  };
  if(mode==='write')fs.mkdirSync(dir);
  eq(resolve(dir),fs.realpathSync(dir));
  const pictures=[];
  for(const [page,[n,title,list]] of rows.entries()){
    const stack=[],used=[],height=(side+band)*list.length;
    ok(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
    for(const [k,order] of orders[page].entries()){
      const parts=[],images=[];
      for(const {group,c,width:w,studio} of order){
        const rgb=await study(scene,group,c,w,side,studio);
        parts.push(rgb);
        images.push({group,studio,width:w,matrix:c.matrixWorld.toArray(),fov:c.fov,sha:digest(rgb)});
      }
      const pixels=merge(parts);
      stack.push(bars[page][k],pixels);used.push({label:list[k],images,sha:digest(pixels)});
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const raw=Buffer.concat(stack);eq(raw.length,width*height*3);
    const b=await sharp(raw,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const q=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([q.info.width,q.info.height,q.info.channels],[width,height,3]);
    let loss=0;for(let i=0;i<raw.length;i++)loss+=Math.abs(raw[i]-q.data[i]);
    const mean=+(loss/raw.length).toFixed(5);ok(mean<8);
    pictures.push({n,name,width,height,used,master:digest(raw),rgb:digest(q.data),bytes:b.length,sha:digest(b),mean});
    save(name,b);
  }
  const doc={parent,models:crc,room:room.sha256,textures,report,quality,band,
    renderer:'CPU diagnostic, fixed studio light, not live gameplay',pictures};
  save('record.json',Buffer.from(JSON.stringify(doc)+'\n'));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,root,dir,...other]=process.argv.slice(2);eq(other,[]);
  await make(mode,root,dir);
}
