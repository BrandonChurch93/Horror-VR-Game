// R492. Three complete approved targets above ONE staged, normal-speed
// catch per creature. A target is not the movie frame or an in-game skin.
// node tools/lib/xr-strike-plates.mjs CANDIDATE write|read OUT [--boards]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {candidate,sha} from './xr-split-evidence.mjs';
import {readVisit} from './xr-strike-read.mjs';
import {inspect as pace} from './xr-pace-read.mjs';

const eq=assert.deepEqual,read=fs.readFileSync;
const {status,export:format,units,keys}=JSON.parse(read('config/showcase.json'));
const width=1280,raw=height=>({raw:{width,height,channels:3}});
const specs=[['statue','Statue'],['lamp','Lamplighter'],['listener','Listener']];
sharp.cache(false);sharp.concurrency(1);

// Double every source pixel, without interpolation or a change of exposure.
function stereo(rgb){
  eq(rgb.length,640*320*3);const out=Buffer.alloc(640*width*3);
  for(let y=0;y<320;y++){
    const at=2*y*width*3;
    for(let x=0;x<640;x++){
      const v=rgb.readUIntBE((y*640+x)*3,3);
      out.writeUIntBE(v,at+6*x,3);out.writeUIntBE(v,at+6*x+3,3);
    }
    out.copy(out,at+3*width,at,at+3*width);
  }
  return out;
}
async function targets(ids){
  eq(ids.length,3);const refs=[],pixels=Buffer.alloc(560*width*3,12);
  const manifest=read(keys.manifest,'utf8').split('\n');
  for(const [k,id] of ids.entries()){
    const path=join(keys.catches,id+'.png'),png=read(path);
    assert(manifest.includes(sha(png)+'  ./catches/'+id+'.png'));
    const image=sharp(png,{failOn:'warning'}),m=await image.metadata();
    eq([m.format,m.width,m.height,m.channels,m.space],['png',1086,1448,3,'srgb']);
    const b=await image.resize(420,560,{fit:'inside'}).raw().toBuffer();
    eq(b.length,420*560*3);
    const x=k*430;
    for(let y=0;y<560;y++)b.copy(pixels,3*(width*y+x),y*1260,(y+1)*1260);
    refs.push({id,path,x,file:sha(png),reduced:sha(b)});
  }
  return {pixels,refs};
}
export async function plates(c,boards=false){
  const {summary,images}=await readVisit(c);
  const files=[],pictures=[];
  async function sheet(n,title,strips){
    const used=[],stack=[];let height=0;
    for(const [left,right,kind,id] of strips){
      const top=height,bar=heading(left,right,top===0);
      eq(bar.length,60*width*3);height+=60;
      const {pixels,refs}=kind==='art'?await targets(id):{pixels:stereo(images[id])};
      const h=kind==='art'?560:640;eq(pixels.length,h*width*3);
      stack.push(bar,pixels);
      used.push({left,right,y:height,height:h,kind,id,refs,sha:sha(pixels)});
      height+=h;
    }
    assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
    const name=format.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    eq(basename(name),name);assert(Buffer.byteLength(name)<255);
    const pixels=Buffer.concat(stack);eq(pixels.length,width*height*3);
    const jpg=await sharp(pixels,raw(height)).jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const decoded=await sharp(jpg).raw().toBuffer();eq(pixels.length,decoded.length);
    files.push([name,jpg]);
    pictures.push({n,name,width,height,used,sha:sha(jpg),bytes:jpg.length,rgb:sha(decoded),master:sha(pixels)});
  }
  for(const [i,[code,name]] of specs.entries()){
    const frame=summary.after[i],id='catch-'+code,ids=units.catches.slice(3*i,3*i+3);
    eq([frame.who,summary.frames[id].catchStep],[code,frame.start]);
    eq(ids,[1,2,3].map(k=>'C'+(3*i+k)));assert(frame.shotSeconds>0);
    await sheet(918+i,name+' catch in both emulated eyes and approved targets '+ids[0]+' to '+ids[2],[
      ['The '+name,'Approved artwork   /   '+ids.join('   '),'art',ids],
      ['In-game stand-in','Emulated VR   /   '+frame.shotSeconds.toFixed(2)+' s into the catch','stereo',id]
    ]);
  }
  if(boards){
    const q=await pace(c);eq(q.normal.completed,0);
    summary.speed={board:q.normal,report:q.result.readings[0].sha256};
    for(const p of q.boards){
      const id=basename(p.path,'.png').slice(4),jpg=read(join(c.root,p.path));
      eq(sha(jpg),p.sha256);eq(p.format,'jpeg');
      const b=images[id]=await sharp(jpg).removeAlpha().raw().toBuffer();
      summary.frames[id]={tag:id,path:p.path,file:p.sha256,decoded:sha(b),eyes:p.eyes};
    }
    await sheet(921,'Full speed test waiting for a trigger and separate short test results in emulated VR',[
      ['Full test','Waiting for the trigger   /   Emulated VR','stereo','probe-start'],
      ['Separate short test','Emulator results   /   Not headset speed','stereo','probe']
    ]);
  }
  eq(new Set(pictures.map(p=>p.name)).size,pictures.length);
  assert(pictures.length>=status.attachments[0]&&pictures.length<=status.attachments[1]);
  return {files,record:{quality:status.jpgQuality,summary,pictures}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,op,folder,flag,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(folder&&['write','read'].includes(op)&&(!flag||flag==='--boards'));
  const {files,record}=await plates(candidate(root),flag==='--boards');
  files.push(['record.json',Buffer.from(JSON.stringify(record,null,2)+'\n')]);
  if(op==='write'){
    const st=fs.statfsSync('.');
    assert(st.bsize*st.bavail>2101248*1024+2e6+files.reduce((n,[,b])=>n+b.length,0));
    fs.mkdirSync(folder);
  }
  for(const [name,b] of files){
    const file=join(folder,name);
    if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
    assert(b.equals(read(file)));console.log(name,b.length,sha(b));
  }
  eq(fs.readdirSync(folder).sort(),files.map(([name])=>name).sort());
}
