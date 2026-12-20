// R474. Two releases, two ordinary nights in each browser. Keep the
// full camera and equal crops. Compare unlit frames to both clean starts.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
import {cfg,per} from './catch-routes.mjs';
import {wide} from './report-route.mjs';
import {sha} from './locker-night.mjs';
import {lampReset,listenerReset} from './comfort-release.mjs';
import {releases,count} from './statue-reset-release.mjs';
import {readVisit} from './listener-restart-read.mjs';
import {base,stop,wake,hunt,windows,dark,next} from './listener-restart-route.mjs';

const [mode,old,trial,before,after,evidence,out,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,bytes=v=>Buffer.from(JSON.stringify(v,null,2)+'\n');
assert(['store','read'].includes(mode));eq(extra,[]);
for(const p of [old,trial,before,after,evidence,out])eq(dirname(resolve(p)),resolve('out/work'));
const {status}=cfg,{jpgQuality:quality,pictureMaxHeight,pictureWidth}=status;
const {width,height}=wide,raw={width,height,channels:3};
eq([cfg.project.name,quality,width,height],['Horror VR Game',88,1280,720]);
assert(pictureWidth[0]<=width&&width<=pictureWidth[1]);
sharp.cache(false);sharp.concurrency(1);

const {a,b}=releases(old,trial,lampReset,listenerReset);
const record=read(evidence),cross=JSON.parse(record);
eq(bytes(cross),record);eq(cross.games,[a.summary,b.summary]);
eq(cross.checks.map(v=>Object.values(v).filter(Boolean).length),[2,9]);
const x=await readVisit(a,before,'restart'),y=await readVisit(b,after,'restart');
const l=await readVisit(a,before,'fresh'),r=await readVisit(b,after,'fresh');
eq([x.record.archive,y.record.archive],cross.archives.restart);
eq([l.record.archive,r.record.archive],cross.archives.fresh);
eq(x.r.end.result,y.r.end.result);eq(y.r.end.result.line,cross.reports[1]);
const early=wake+4*per,late=windows[1][0],near=hunt+per,last=stop-1;
eq([early,late,near,last,stop,next],[3061,3270,3316,3330,3331,4]);
const at=(run,k)=>run.r.frames.find(f=>f.k===base+k);
for(const k of [early,late,near,last,stop]){
  const id='step'+k,diff=count(x.images[id],y.images[id]);
  eq({id,...diff},cross.pixels.restart.find(t=>t.id===id));
  eq(diff.n>0,k<stop);
  if(dark(k)){
    for(const control of [l,r])assert(y.images[id].equals(control.images[id]));
    eq(cross.unlit.find(t=>t.k===k).before,diff.n);
  }
  const prior=at(x,k),now=at(y,k);
  eq(prior.pose.camera,now.pose.camera);eq(prior.pose.view,now.pose.view);
  eq(prior.env,now.env);eq(prior.hinges,now.hinges);eq(prior.game,now.game);
  eq(prior.roll!==0,k<stop);eq(now.roll,0);
  eq(now.pose.transforms,at(r,k).pose.transforms);
  eq([now.game.player.room,now.game.actor.mode,now.game.actor.id],
    ['storage',k<hunt?'patrol':'hunt','listener']);
}
eq([at(y,stop).caught.who,at(y,stop).t,y.r.frames.at(-1).roll],['listener',55.5,0]);
const runs={before:x,after:y};
const proof={games:cross.games.map(v=>v.game),cross:sha(record),archives:cross.archives,quality,pictures:[]};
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
  const run=runs[key],id='step'+k,frame=at(run,k),pixels=run.images[id];
  const {width:w,height:h}=run.r.size;
  eq([w,h,pixels.length,frame.seed],[width,height,3*w*h,next]);
  const source=sha(pixels);
  eq(source,run.r.photos.find(t=>t.name===id).full);
  eq([frame.night,frame.phase,frame.screen.black,frame.pose.beam,frame.pose.calls],
    [2,k===stop?'caught':'night',0,!dark(k),1]);
  assert(frame.visible&&frame.synced&&frame.draws.slice(1,5).every(Boolean));
  return {pixels,h,frame,meta:{key,id,k,phase:frame.phase,body:frame.body,offset:frame.offset,source}};
}
const single=k=>[{key:'after',k}];
const pair=(k,left,top,w,h)=>['before','after'].map(key=>({key,k,crop:{left,top,width:w,height:h}}));
async function page(n,description,h,rows){
  const parts=[],used=[];
  let top=0;
  for(const [left,right,panels] of rows){
    parts.push(title(left,right,h,panels.length===2,!top));top+=h;
    const w=width/panels.length;
    let strip,t;
    for(const [i,{key,k,crop=null}] of panels.entries()){
      const {pixels,frame,h:sourceHeight,meta}=panel(key,k);
      const scale=crop?w/crop.width:1,y=crop?crop.height*scale:sourceHeight;
      if(!i){t=y;strip=Buffer.alloc(width*t*3);}
      eq(y,t);
      let rgb=pixels;
      if(crop){
        assert([2,4].includes(scale));eq(w,crop.width*scale);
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
await page(813,'Listener on patrol in Storage before and after the second night reset',68,[
  ['Storage   /   Listener stand-in','Night 2   ·   Before the sprint',single(late)],
  ['Before   /   Beam off   ·   2×','After   /   Beam off   ·   2×',pair(early,818,360,320,260)],
  ['Before   /   Beam on   ·   2×','After   /   Beam on   ·   2×',pair(late,818,348,320,260)]
]);
await page(814,'Listener at the catch and the last two chase views before and after the reset',68,[
  ['First frame of the catch','Night 2   ·   Flashlight on',single(stop)],
  ['Before   /   Chase   ·   4×','After   /   Chase   ·   4×',pair(near,580,334,160,154)],
  ['Before   /   Last step   ·   2×','After   /   Last step   ·   2×',pair(last,530,418,320,272)]
]);
const pages=proof.pictures.length;
assert(pages>=status.attachments[0]&&pages<=status.attachments[1]);
const saved=bytes(proof);keep('record.json',saved);
eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(saved));
