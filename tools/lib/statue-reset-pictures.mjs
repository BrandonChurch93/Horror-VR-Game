// R474. Compare the two real second nights, never substitute a fresh
// page for a restart. Preserve the first study (803–805) and its inputs.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
import {cfg,per} from './catch-routes.mjs';
import {wide} from './report-route.mjs';
import {sha} from './locker-night.mjs';
import {releases} from './statue-reset-release.mjs';
import {loadVisit} from './statue-restart-read.mjs';
import {marks,base,hit} from './statue-restart-route.mjs';

const [mode,old,trial,before,after,evidence,out,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,bytes=v=>Buffer.from(JSON.stringify(v,null,2)+'\n');
assert(['store','read'].includes(mode));eq(extra,[]);
for(const p of [old,trial,before,after,evidence,out])eq(dirname(resolve(p)),resolve('out/work'));
const {status}=cfg,{jpgQuality:quality,pictureMaxHeight,pictureWidth}=status;
const {width,height}=wide,raw={width,height,channels:3};
eq([cfg.project.name,quality,width,height],['Horror VR Game',88,1280,720]);
assert(pictureWidth[0]<=width&&width<=pictureWidth[1]);
sharp.cache(false);sharp.concurrency(1);
const {a,b}=releases(old,trial),record=read(evidence),cross=JSON.parse(record);
eq(bytes(cross),record);eq(cross.games,[a.summary,b.summary]);
eq(cross.checks.map(v=>[v.asleep,v.moonlight]),[[false,false],[true,true]]);
assert(Object.values(cross.checks[1]).every(Boolean));
const runs={before:await loadVisit(a,before,'restart'),now:await loadVisit(b,after,'restart')};
a.site.clean();b.site.clean();
const archives=Object.values(runs).map(v=>v.record.archive);
eq(archives,cross.archives.restart);
const proof={games:cross.games.map(v=>v.game),replays:cross.replays,cross:sha(record),archives,quality,pictures:[]};
const {ready,dark,held,run,loss}=marks,near=loss-per,impact=loss+hit;
eq([ready,dark,held,run,near,impact],[454,544,17701,17776,17836,17904]);
const check=k=>cross.changedPixels.restart.find(t=>t.id==='step'+k);
eq(check(dark).n,1420);assert(check(ready).n>0);
for(const k of [held,run,near,impact])eq(check(k).n,0);
if(mode==='store')mkdirSync(out);
function keep(name,buf){
  const path=join(out,name),d=statfsSync('.');
  assert(d.bavail*d.bsize>2101248*1024+buf.length+65536);
  if(mode==='store')write(path,buf,{flag:'wx',flush:true});
  assert(read(path).equals(buf),name);
}

// Labels sit in their own strips. The same pixel in each crop has
// exactly the same coordinate in the original 1280 by 720 camera.
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2000000});
function title(left,right,h,pair,first){
  const cmd=['-size',width+'x'+h,'xc:'+(first?'#142b37':'#08151e'),'-gravity','West'];
  let end=0;
  for(const [i,word] of [left,right].entries()){
    const bold=pair||i===0,pt=pair?30:(i===0?33:28);
    const a=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
    const [w,y]=mag([...a,'label:'+word,'-format','%w %h','info:']).toString().split(' ').map(Number);
    const x=pair?Math.floor((width/2-w)/2)+i*width/2:(i?width-w-24:24);
    assert(y<h-8&&x>=end+(i?36:16)&&x+w<=width-16&&(!pair||w<width/2-36),word);
    cmd.push(...a,'-fill',i?'#a4e4db':(pair?'#ffcc8b':'#fff7e8'),'-annotate','+'+x+'+0',word);
    end=x+w;
  }
  const strip=mag([...cmd,'-depth','8','rgb:-']);
  eq(strip.length,3*width*h);return strip;
}
const head={left:496,top:218,width:80,height:72};
const full=k=>({key:'now',k,scale:1});
const halves=k=>({key:'now',k,scale:.5});
const pair=k=>['before','now'].map(key=>({key,k,scale:8,crop:head}));
async function page(n,description,h,rows){
  const parts=[],used=[];
  let top=0;
  for(const [left,right,panels] of rows){
    parts.push(title(left,right,h,panels.length===2,!top));top+=h;
    const rowWidth=width/panels.length;
    let strip,t;
    for(const [i,{key,k,crop=null,scale}] of panels.entries()){
      const v=runs[key],id='step'+k,src=v.images[id];
      const frame=v.r.frames.find(f=>f.k===base+k),source=sha(src);
      eq([source,frame.width,frame.height,frame.screen.black,frame.seed,frame.night],
        [v.record.screens[id],width,height,0,6,2]);
      assert(frame.synced);eq(frame.phase,k===impact?'caught':'night');
      const w=(crop?.width??width)*scale,y=(crop?.height??height)*scale;
      eq(w,rowWidth);
      if(!i){t=y;strip=Buffer.alloc(width*t*3);}
      eq(y,t);
      let rgb=src;
      if(crop)rgb=await sharp(src,{raw}).extract(crop).resize(w,y,{kernel:'nearest'}).raw().toBuffer();
      else if(scale!==1)rgb=await sharp(src,{raw}).resize(w,y,{kernel:'lanczos3'}).raw().toBuffer();
      eq(rgb.length,3*w*y);
      for(let j=0;j<y;j++)rgb.copy(strip,3*(j*width+i*w),3*j*w,3*(j+1)*w);
      used.push({key,id,k,phase:frame.phase,t:frame.t,body:frame.body,step:frame.k,source,
        x:i*w,y:top,width:w,height:y,crop,scale,pixels:sha(rgb)});
    }
    parts.push(strip);top+=t;
  }
  const canvas=Buffer.concat(parts);
  assert(top<=pictureMaxHeight);eq(canvas.length,3*width*top);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',description)
    .replace('<width>',width).replace('<height>',top);
  const jpg=await sharp(canvas,{raw:{width,height:top,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const decoded=await sharp(jpg,{failOn:'warning'}).removeAlpha().raw().toBuffer();
  eq(decoded.length,canvas.length);keep(name,jpg);
  const info={n,name,width,height:top,bytes:jpg.length,before:sha(canvas),sha:sha(jpg),rgb:sha(decoded),used};
  proof.pictures.push(info);console.log(name,info.bytes,info.sha,info.rgb);
}
const at=k=>runs.now.r.frames.find(f=>f.k===base+k);
eq([at(held).game.facts[6],at(run).game.facts[6],at(run).pose.beam,at(near).pose.beam],[true,false,false,false]);
eq([at(held).t,at(run).t,at(near).t,at(impact).t,at(impact).caught.who],[295,296.25,297.25,297.5,'statue']);
await page(806,'Statue on the second night before and after the reset fix',68,[
  ['Night 2   /   Sculpture court','After reset   ·   Quest graphics',[full(dark)]],
  ['Before   /   Light off   ·   8×','Fixed   /   Light off   ·   8×',pair(dark)],
  ['Before   /   Light on   ·   8×','Fixed   /   Light on   ·   8×',pair(ready)]
]);
await page(807,'From the flashlight hold to the second Statue catch',76,[
  ['Held in the beam   ·   295 s','Moving again   ·   296.25 s',[halves(held),halves(run)]],
  ['Night 2   /   A quarter second left','Flashlight off',[full(near)]],
  ['The Statue at impact','Stand-in   ·   Quest graphics',[full(impact)]]
]);
const count=proof.pictures.length;
assert(count>=status.attachments[0]&&count<=status.attachments[1]);
const saved=bytes(proof);keep('record.json',saved);
eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(saved));
