// R711. Inspect the posed clay in fixed diagnostic illumination. No
// gameplay, headset pixels, live room lighting or simulated exposure.
// node tools/lib/splinter-plates.mjs write|read ROOT OUT
import ok from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {PerspectiveCamera,Vector3} from 'three';
import sharp from 'sharp';
import {measure,first} from './splinter-views.mjs';
const eq=ok.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const width=1280,side=640,band=60,quality=cfg.jpgQuality;
const rows=[
  [1494,'The amphora before impact and after 50 and 117 ms under a work light',[
    ['Before contact   /   50 ms later','Model test, not gameplay',false],
    ['The Listener starts hunting','117 ms after contact',true]]],
  [1495,'The pieces clearing the oak stand and landing under a work light',[
    ['The pieces clear the tabletop','450 ms  /  Work light',false],
    ['First pieces on the floor','600 ms  /  Work light',true],
    ['Both handles and the rim at rest','1 second  /  Work light',false]]],
  [1496,'Looking back at the falling pieces in a stereo model test',[
    ['Walking past the stand','117 ms  /  Stereo test',false],
    ['Looking back while walking','450 ms  /  Test light',false],
    ['The last pieces have landed','1 second  /  Test light',false]]]
];
function panels({x,z,look}){
  function shot(delta,from,to,fov,w=width){
    const c=new PerspectiveCamera(fov,w/side,.015,140);
    c.position.set(x+from[0],from[1],z+from[2]);
    c.lookAt(x+to[0],to[1],z+to[2]);c.updateMatrixWorld(true);
    return {delta,c,width:w,view:'detail'};
  }
  const pair=[-1,3].map(d=>shot(d,[.53,1.32,-.79],[0,1.086,0],28.4,side));
  const stereo=delta=>[0,1].map(e=>({delta,c:look(first+delta,e),width:side,view:e?'right':'left'}));
  return [
    [pair,[shot(7,[.94,1.235,-.45],[-.007,1.126,.023],31)]],
    [[shot(27,[1.05,1.12,-1.42],[-.06,.78,0],28)],
     [shot(36,[1.14,.86,-1.30],[-.06,.257,0],34)],
     [shot(60,[1.14,.86,-1.30],[-.07,-.04,0],22.2)]],
    [stereo(7),stereo(27),stereo(60)]
  ];
}
function bounds(obj,c){
  const v=new Vector3(),a=new Vector3(Infinity,Infinity,Infinity),b=a.clone().negate();
  for(const part of obj)for(const p of part.pts){
    v.fromArray(p).project(c);a.min(v);b.max(v);
  }
  return [...a,...b].map(n=>+n.toFixed(4));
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
  ok(['write','read','labels','framing'].includes(mode));
  // The trial must bind before importing the control game, including
  // indirectly via the common caption and texture helper modules.
  const data=mode==='labels'?null:await measure(root);
  const {heading}=await import('./second-xr-stills.mjs');
  const bars=rows.map(([,,list])=>list.map(a=>heading(...a)));
  if(mode==='labels'){console.log('Checked labels',bars.flat().length);return;}
  const {scene,pose,report,extra,room,hz}=data;
  const {digest,models,registry}=await import('./splinter-check.mjs');
  const {raster,count}=await import('./vessel-raster.mjs');
  const {study,scans}=await import('./vessel-light.mjs');
  const {current}=await import('./sunrise-build.mjs');
  const index=registry(root),textures=await scans(),orders=panels(data);
  const parent='f508a26c7bc63e71a09af380fe75e2cc81c73631';
  const crc=models.map(k=>index[k].sha256);
  // The display case can fill a shot even when every vertex projects
  // inside the frame. Keep it in the depth buffer, not out of the room.
  function visible(group,c,w,delta){
    const v=count(raster(c,w/2,side/2,scene.groups[group],scene.arch));
    const pieces=Object.keys(v.pieces).length;
    console.log('Detail coverage',delta,v.seen,v.footprint,pieces,JSON.stringify(v.obstacles));
    ok(v.footprint&&v.seen>=.9*v.footprint&&!v.obstacles.case,'obstructed detail '+delta);
    if(delta>=27)eq(pieces,12,'missing piece in landing detail '+delta);
    return v;
  }
  if(mode==='framing'){
    for(const {delta,c,view,width:w} of orders.flat(2)){
      const group=pose(delta),span=bounds(scene.groups[group],c);
      console.log('Panel',view,delta,span.join(' '));
      if(view==='detail')visible(group,c,w,delta);
    }
    return;
  }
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
      for(const {delta,c,width:w,view} of order){
        const group=pose(delta);
        const span=bounds(scene.groups[group],c);
        console.log('Panel',n,k,delta,view,span.join(' '));
        if(view==='detail')ok(span.every(x=>Math.abs(x)<1),'cropped material in '+n+' row '+k);
        const coverage=view==='detail'?visible(group,c,w,delta):undefined;
        const rgb=await study(scene,group,c,w,side,false);
        parts.push(rgb);
        images.push({delta,group,view,span,coverage,width:w,matrix:c.matrixWorld.toArray(),fov:c.fov,sha:digest(rgb)});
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
  const doc={parent,models:crc,game:current.game,room:room.sha256,textures,report,extra,hz,quality,band,
    renderer:'CPU diagnostic, fixed work light, not live gameplay',pictures};
  save('record.json',Buffer.from(JSON.stringify(doc)+'\n'));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,root,dir,...other]=process.argv.slice(2);eq(other,[]);
  await make(mode,root,dir);
}
