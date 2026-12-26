// R713. Matched neutral-colour motion comparison, then two unboosted
// stereo lighting estimates. No WebGL frame, gameplay or headset claim.
// node --import ./tools/lib/terracotta-hook.mjs tools/lib/terracotta-plates.mjs write|read ROOT BEAM OUT
import ok from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Box3,Matrix4,Vector3,PerspectiveCamera} from 'three';
import sharp from 'sharp';
import {measure,first} from './splinter-views.mjs';
import {mask,original} from './terracotta-check.mjs';

const eq=ok.deepStrictEqual,read=fs.readFileSync,side=640,width=2*side,band=60;
const cfg=JSON.parse(read('config/showcase.json')).status,quality=cfg.jpgQuality;
const times=[7,36,60],ms=['117 ms','600 ms','1 second'];
const titles=[
  'First and revised amphora breaks under the same work light',
  'Looking back at the break with the flashlight off in a stereo light estimate',
  'Aiming the flashlight at the stand in the same stereo light estimate'
];
function caption(page,row,scale){
  if(!page)return ['First break    /    Revised break',ms[row]+'   ·   Work light',false];
  return [ms[row]+'   /   Flashlight '+(page===1?'off':'on'),
    'Level 3 model   ·   '+(scale===1?'full eyes':'2x crop'),page===2];
}

function merge(list,region){
  const [x,y,n]=region,scale=side/n,out=Buffer.alloc(3*side*width);
  ok(x>=0&&y>=0&&x+n<=side&&y+n<=side&&[1,2].includes(scale));
  for(const [eye,rgb] of list.entries()){
    eq(rgb.length,3*side*side);
    for(let j=0;j<side;j++){
      const from=3*(side*(y+Math.floor(j/scale))+x),to=3*(j*width+eye*side);
      if(scale===1)rgb.copy(out,to,from,from+3*side);
      else for(let i=0;i<side;i++){
        const p=from+3*Math.floor(i/scale);out.writeUIntBE(rgb.readUIntBE(p,3),to+3*i,3);
      }
    }
  }
  return out;
}
// Use a single window for both eyes and both lighting conditions.
// Never choose a crop using how easy or hard a piece is to see.
function detail(pair){
  const extents=pair.map(p=>p.report.extent),start=[];
  for(let i=0;i<2;i++){
    const a=Math.min(...extents.map(t=>t[i])),b=Math.max(...extents.map(t=>t[i+2]));
    if(b-a>=294)return [0,0,side];
    const x=Math.max(0,Math.min(320,Math.floor((a+b+1)/2)-160));
    ok(a>=x&&b<x+320);start.push(x);
  }
  return [...start,320];
}
function older(data,rules,map){
  const {s,scene,hz}=data,rig=original(s),obj=structuredClone(scene.groups[3]);
  const spans=[];
  for(const b of rig.batches)for(const {name,first,last} of b.spans){
    const item=obj.find(p=>p.piece===name&&p.surface===b.mesh.userData.part);
    eq(item.pts.length,last-first);spans.push({first,item,b});
  }
  eq(spans.length,obj.length);
  const where=new Vector3();
  return t=>{
    rig.pose(t/hz,map.noise[21].on,rules.hand.gravity);
    for(const {first,item,b} of spans)for(const [i,row] of item.pts.entries()){
      where.fromBufferAttribute(b.xyz,first+i).applyMatrix4(s.mat).toArray(row);
      where.fromBufferAttribute(b.ns,first+i).transformDirection(s.mat).toArray(row,3);
    }
    return obj;
  };
}
// This inspection camera belongs to the paper comparison only. Both
// columns share its exact matrix and the unmodified R711 study light.
function frame(t,models,room,raster,count){
  const pts=models.flatMap(obj=>obj.flatMap(p=>p.pts.map(a=>new Vector3(...a))));
  const centre=new Box3().setFromPoints(pts).getCenter(new Vector3());
  const directions=t===7?[[.86,.48,-.94],[.97,.6,-.5],[.94,.18,-.45]]:
    [[.68,2.35,-.75],[.34,2.55,-.32],[.28,2.55,.06],[1.14,1.9,-1.3],[.02,2.7,-.1]];
  const choices=directions.map(d=>{
    const c=new PerspectiveCamera(90,1,.015,140);
    c.position.copy(centre).add(new Vector3(...d));c.lookAt(centre);c.updateMatrixWorld(true);
    const bound=()=>pts.reduce((b,v)=>{
      const q=v.clone().project(c);ok(q.z>0&&q.z<1);
      return Math.max(b,Math.abs(q.x),Math.abs(q.y));
    },0);
    c.fov=360*Math.atan(bound()/.9)/Math.PI;c.updateProjectionMatrix();ok(bound()<.901);
    const views=models.map(p=>count(raster(c,320,320,p,room)));
    const score=Math.min(...views.map(v=>Object.keys(v.pieces).length+v.seen/v.footprint));
    return {c,d,views,score};
  });
  const {c,d,views,score}=choices.sort((a,b)=>b.score-a.score)[0];
  console.log('Work angle',t,d,'coverage',views.map(v=>[v.seen,v.footprint,Object.keys(v.pieces).length,v.obstacles]));
  ok(score>12.8&&views.every(v=>!v.obstacles.case),'obstructed work-light plate');
  return {c,views};
}

export async function make(mode,root,file,dir){
  sharp.cache(false);sharp.concurrency(1);
  ok(['write','read','framing','labels'].includes(mode));
  if(mode==='labels'){
    const {heading}=await import('./second-xr-stills.mjs');
    for(let p=0;p<3;p++)for(let r=0;r<3;r++)for(const z of [1,2])heading(...caption(p,r,z));
    console.log('Checked heading widths.');return;
  }
  const data=await measure(root),{s,scene,room,look,pose,hz}=data;
  const {count,raster}=await import('./vessel-raster.mjs');
  const {eye}=await import('./vessel-views.mjs');
  const {heading}=await import('./second-xr-stills.mjs');
  const {study,scans}=await import('./vessel-light.mjs');
  const {setupLight}=await import('./terracotta-light.mjs');
  const {map,rules,hash,sha}=await import('./listener-walk.mjs');
  const {trial}=await import('./terracotta-stage.mjs');
  const {schedule}=await import('./glaze-live.mjs');
  const {files}=trial(root),previous=older(data,rules,map),m=mask(s);
  const beam=JSON.parse(read(file));
  eq(hash(beam),'9b5b3f0b6a2c10930fb85c403dc20d0c0fefff13ce45cc7add4a6b3bbb2d09bc');
  eq([beam.base,beam.pulls,beam.views.length,beam.reset.length,hz],[schedule('turn').commands,[-8,64],72,16,60]);
  const pages=[[],[],[]],full=[0,0,side],checks=[];
  const {light,hashes}=await setupLight(scene,m.indices),textures=await scans();
  const images=(page,t,region,buffers,meta)=>{
    const pixels=merge(buffers,region),row=pages[page].length,scale=side/region[2];
    eq(t,times[row]);
    const label=caption(page,row,scale);
    pages[page].push({bar:heading(...label),pixels,record:{t,label,region,scale,gain:1,
      sources:buffers.map(sha),sha:sha(pixels),...meta}});
  };
  for(const t of [-1,0,...times]){
    const group=pose(t),v=beam.views.find(o=>o.t===t),head=new Matrix4().fromArray(v.head);
    if(group===3){
      const mid=s.kind.mid.clone().applyMatrix4(s.mat);
      ok(mid.distanceTo(new Vector3(...v.middle))<.00001);
    }
    const inspect=light(v,group),pair=[0,1].map(e=>{
      const c=eye(head,e),test=look(first+t,e);
      eq(c.matrixWorld.elements,test.matrixWorld.elements);
      const image=inspect(c);
      return {...image,c};
    });
    const reports=pair.map(p=>p.report);
    const region=t===7||t<=0?full:detail(pair);
    console.log('Both eyes',t,region,JSON.stringify(reports.map(o=>[o.cover.seen,o.clay,o.cast,o.edgeGain,o.extent])));
    checks.push({t,head:v.head,from:v.from,dir:v.dir,eyes:reports});
    if(t<=0){
      for(const r of reports)eq(r.clay,0,'exposed clay through the closed surface');
      continue;
    }
    for(const r of reports)ok(r.clay&&r.changedByBeam&&r.cast,'missing ceramic or projected shadow');
    const list=[previous(t),scene.groups[3]],{c,views}=frame(t,list,scene.arch,raster,count);
    if(mode==='framing')continue;
    const buffers=[];
    for(const parts of list)buffers.push(await study({arch:scene.arch,groups:[null,null,null,parts]},3,c,side,side,false));
    images(0,t,full,buffers,{views,matrix:c.matrixWorld.toArray(),fov:c.fov});
    for(const [i,key] of ['off','on'].entries())images(1+i,t,region,pair.map(p=>p[key]),{key});
  }
  if(mode==='framing')return;
  if(mode==='write')fs.mkdirSync(dir);
  eq(fs.realpathSync(dir),resolve(dir));
  function save(name,bytes){
    const f=join(dir,name);
    if(mode==='write'){
      const q=fs.statfsSync('.');ok(q.bavail*q.bsize>2101248*1024+bytes.length+2097152);
      fs.writeFileSync(f,bytes,{flag:'wx',flush:true});
    }
    eq(fs.realpathSync(f),resolve(f));eq(fs.lstatSync(f).nlink,1);
    ok(read(f).equals(bytes),name);
    console.log('Verified',name,mode,bytes.length,sha(bytes));
  }
  const pictures=[];
  for(const [page,rows] of pages.entries()){
    const height=rows.length*(side+band),n=1500+page;
    ok(height<=cfg.pictureMaxHeight&&width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
    const name='Horror VR Game - '+n+' - '+titles[page]+' - '+width+'x'+height+'.jpg';
    const raw=Buffer.concat(rows.flatMap(r=>[r.bar,r.pixels]));eq(raw.length,3*width*height);
    const jpg=await sharp(raw,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const {data:rgb,info}=await sharp(jpg).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[width,height,3]);
    let sum=0;for(let i=0;i<rgb.length;i++)sum+=Math.abs(rgb[i]-raw[i]);
    const mean=+(sum/raw.length).toFixed(5);ok(mean<8);
    pictures.push({n,width,height,name,bytes:jpg.length,sha:sha(jpg),mean,rgb:sha(rgb),master:sha(raw),used:rows.map(r=>r.record)});
    save(name,jpg);
  }
  const out={parent:'1123498255c5adacafbe50eaafd395a0a3926bd0',game:'856034ec4579f9cd9f31c101ff161e378db49e87',
    renderer:'CPU model only: neutral work light, estimated level 3 off and on',beam:hash(beam),
    room:room.sha256,hashes,textures,files,checks,hz,quality,band,pictures};
  save('record.json',Buffer.from(JSON.stringify(out)+'\n'));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,root,file,dir,...rest]=process.argv.slice(2);eq(rest,[]);await make(mode,root,file,dir);
}
