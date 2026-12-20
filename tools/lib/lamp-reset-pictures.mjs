// R474. Real restarts on both releases; then two separate first-night
// controls on the new one. No clean-start substitute for a second night.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
import {cfg,per} from './catch-routes.mjs';
import {wide} from './report-route.mjs';
import {sha} from './locker-night.mjs';
import {statueReset,lampReset} from './comfort-release.mjs';
import {releases,count} from './statue-reset-release.mjs';
import {readVisit} from './lamp-restart-read.mjs';
import {base,stop,dark} from './lamp-restart-route.mjs';
import {visit} from './lamp-jaw-read.mjs';
import {seed,hit} from './lamp-jaw-route.mjs';
import {readSet} from './lamp-clear-check.mjs';

const [mode,old,trial,before,after,evidence,jaw,duck,crouch,out,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,bytes=v=>Buffer.from(JSON.stringify(v,null,2)+'\n');
assert(['store','read'].includes(mode));eq(extra,[]);
for(const p of [old,trial,before,after,evidence,jaw,duck,crouch,out])eq(dirname(resolve(p)),resolve('out/work'));
const {status}=cfg,{jpgQuality:quality,pictureMaxHeight,pictureWidth}=status;
const {width,height}=wide,raw={width,height,channels:3};
eq([cfg.project.name,quality,width,height],['Horror VR Game',88,1280,720]);
assert(pictureWidth[0]<=width&&width<=pictureWidth[1]);
sharp.cache(false);sharp.concurrency(1);

const {a,b}=releases(old,trial,statueReset,lampReset);
const record=read(evidence),cross=JSON.parse(record);
eq(bytes(cross),record);eq(cross.games,[a.summary,b.summary]);
eq(cross.checks.map(v=>Object.values(v).filter(Boolean).length),[2,9]);
const x=await readVisit(a,before,'restart'),y=await readVisit(b,after,'restart');
const fresh=await readVisit(b,after,'fresh');
eq([x.record.archive,y.record.archive],cross.archives.restart);
eq(fresh.record.archive,cross.archives.fresh[1]);
eq(x.r.end.result,y.r.end.result);eq(y.r.end.result.line,cross.reports[1]);
const near=stop-3*per,last=stop-per-1;
eq([near,last,seed,hit],[3346,3375,7,27]);
for(const k of [near,last]){
  assert(dark(k));
  const id='step'+k,diff=count(x.images[id],y.images[id]);
  eq({id,...diff},cross.pixels.restart.find(t=>t.id===id));assert(diff.n>0);
  assert(y.images[id].equals(fresh.images[id]));
  const sample=t=>t.r.frames.find(f=>f.k===base+k);
  const prior=sample(x),now=sample(y);eq(prior.pose.camera,now.pose.camera);
  eq(prior.pose.view,now.pose.view);
  assert(prior.turns.every(a=>a!==0));eq(now.turns,[0,0]);
}
const walk=await visit(b,jaw,'stereo');
const low=(await readSet(b,duck,crouch)).stereo;
eq(walk.r.end.result,low.r.end.result);
eq([walk.r.end.result.seed,walk.r.end.result.night,walk.r.end.result.line],[seed,1,cross.reports[0]]);
const runs={before:x,after:y,walk,low};
const proof={games:cross.games.map(v=>v.game),cross:sha(record),archives:cross.archives,
  stereo:{walk:walk.info.archive,low:low.info.archive},quality,pictures:[]};
a.site.clean();b.site.clean();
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

function panel(key,k){
  const run=runs[key],id='step'+k;
  const stereo=key==='walk'||key==='low';
  const frame=run.r.frames.find(t=>stereo?t.offset===k:t.k===base+k);
  const pixels=stereo?run.pictures.get(k):run.images[id];
  const {width:w,height:h}=run.r.size;
  eq([w,h,pixels.length,frame.seed],[width,stereo?640:height,3*w*h,stereo?7:12]);
  const source=sha(pixels);
  eq(source,run.r.photos.find(t=>t.name===id).full);
  if(stereo){
    eq([frame.phase,frame.black,frame.gl.map(t=>t.eye)],[k<0?'night':'caught',0,['left','right']]);
    eq(frame.pose.lenses.map(t=>t.viewport),[[0,0,640,640],[640,0,640,640]]);
    if(key==='low')assert(frame.controls.eye<1.2);
  }else{
    eq([frame.night,frame.phase,frame.screen.black,frame.pose.beam,frame.pose.calls],[2,'night',0,false,1]);
    assert(frame.visible&&frame.synced);
  }
  return {pixels,h,frame,meta:{key,id,k,phase:frame.phase,body:frame.body,offset:frame.offset,source}};
}
const single=(key,k)=>[{key,k}];
const pair=(k,left,top,h)=>['before','after'].map(key=>({key,k,crop:{left,top,width:320,height:h}}));
async function page(n,description,h,rows){
  const parts=[],used=[];
  let top=0;
  for(const [left,right,panels] of rows){
    parts.push(title(left,right,h,panels.length===2,!top));top+=h;
    const w=width/panels.length;
    let strip,t;
    for(const [i,{key,k,crop=null}] of panels.entries()){
      const {pixels,frame,h:sourceHeight,meta}=panel(key,k);
      const scale=crop?2:1,y=crop?crop.height*scale:sourceHeight;
      if(!i){t=y;strip=Buffer.alloc(width*t*3);}
      eq(y,t);
      let rgb=pixels;
      if(crop){
        eq(w,crop.width*scale);
        const [x0,y0,x1,y1]=frame.pose.bounds;
        assert(x0*width>=crop.left&&y0*height>=crop.top&&
          x1*width<crop.left+crop.width&&y1*height<crop.top+crop.height);
        rgb=await sharp(pixels,{raw}).extract(crop).resize(w,y,{kernel:'nearest'}).raw().toBuffer();
      }
      eq(rgb.length,3*w*y);
      for(let j=0;j<y;j++)rgb.copy(strip,3*(j*width+i*w),3*j*w,3*(j+1)*w);
      used.push({...meta,x:i*w,y:top,width:w,height:y,crop,scale,pixels:sha(rgb)});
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
for(const run of [x,y]){
  const at=k=>run.r.frames.find(f=>f.k===base+k);
  for(const k of [near,last]){
    const f=at(k);
    eq([f.body,f.offset,f.game.player.room,f.game.actor.mode,f.game.facts[6],f.pose.beam],
      [k,k-stop,'dock','chase',false,false]);
  }
  eq([at(stop).phase,at(stop).caught.who,at(stop).t],['caught','lamp',56.5]);
  eq(run.r.frames.at(-1).phase,'title');
}
eq(y.r.frames.at(-1).turns,[0,0]);

await page(811,'Lamplighter on the second night before and after the neck reset',68,[
  ['Night 2   /   Loading dock','After reset   ·   Flashlight off',single('after',near)],
  ['Before   /   Approach   ·   2×','After   /   Approach   ·   2×',pair(near,402,338,210)],
  ['Before   /   Closing in   ·   2×','After   /   Closing in   ·   2×',pair(last,344,340,320)]
]);
await page(812,'Standing approach and a separate crouching catch in both emulated eyes',60,[
  ['Standing   /   Loading dock','Emulated VR   ·   Stand-in',single('walk',-per)],
  ['Second run   /   Crouching','Start of the lunge',single('low',2)],
  ['Crouching   /   Full reach','Left and right eyes',single('low',hit)]
]);
const pages=proof.pictures.length;
assert(pages>=status.attachments[0]&&pages<=status.attachments[1]);
const saved=bytes(proof);keep('record.json',saved);
eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(saved));
