// Reconstruct the Night 203 controller-return comparisons. No exposure
// changes. Captions live between pictures. Only the row marked 4× is a
// crop, enlarged from the left image by repeating each source pixel.
// node tools/lib/held-pictures.mjs store|read CHECKOUT PREFIX REPORT OUT
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {inspectBuild,listenerReset} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {local} from './inset-saved.mjs';
import {readOne,examine,key} from './held-audit.mjs';
import {prior} from './held-check.mjs';
const [mode,checkout,prefix,report,out,...extra]=process.argv.slice(2);
const eq=assert.deepEqual;
assert(['store','read'].includes(mode)&&!extra.length);
local(checkout,prefix,report,out);
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg;
const width=1280,quality=status.jpgQuality,raw=(w,h)=>({width:w,height:h,channels:3});
const pkg=inspectBuild(checkout),buf=read(report),result=JSON.parse(buf);
eq(pkg.summary.game,listenerReset.game);eq(result.release,listenerReset);
eq(result.result,'faults reproduced, not a pass');
const proof={game:listenerReset.game,report:sha(buf),quality,archives:{},pictures:[]};
const shots={};
sharp.cache(false);sharp.concurrency(1);
for(const [hand,which] of [['right','play'],['left','play'],['right','double']]){
  const id=key(hand,which),v=await readOne(pkg,prefix,hand,which);
  eq(JSON.parse(JSON.stringify(examine(v,prior))),result.records[id]);
  proof.archives[id]=v.meta.session;shots[id]=v;
}
pkg.site.clean();
const {right:r,left:l,'right-double':m}=shots;
eq(r.frames['left-menu-first'].raw,m.frames.select.raw);
eq([r.frames['left-menu-back'].phase,m.frames.return.game.steps,m.frames.held.game.steps],
  ['title',1,60]);
eq([r.frames['tab-gone-wait'].tab.visible,r.frames['tab-gone-end'].tab.tile],[false,4]);
eq([l.frames['tab-pose-wait'].tab.tile,l.frames['tab-gone-wait'].tab.visible],[4,false]);
if(mode==='store')mkdirSync(out);
function keep(name,b){
  const path=join(out,name),f=statfsSync('.');
  assert(f.bavail*f.bsize>2101248*1024+b.length+65536);
  if(mode==='store')write(path,b,{flag:'wx',flush:true});
  assert(read(path).equals(b),name);
}
const paper='#fff7e8',mint='#a7e5dc',gold='#ffc37c',ink='#08151e',blue='#142b37';
const fonts='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2000000});
function page(n,title){
  const layers=[],used=[];
  let height=0;
  function place(input,h){
    eq(input.length,width*h*3);
    layers.push({input,raw:raw(width,h),left:0,top:height});height+=h;
  }
  function bar(left,right,tint=mint){
    const h=n===819?80:60,first=!height;
    const measure=(word,pt,bold)=>{
      const style=['-font',fonts+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
      const [w,tall]=mag([...style,'label:'+word,'-format','%w %h','info:']).toString().split(' ').map(Number);
      assert(tall<h);return {style,w};
    };
    const a=measure(left,first?32:30,true),b=measure(right,27,false),x=width-b.w-24;
    assert(x>a.w+62,[left,right,a.w,b.w]);
    place(mag(['-size',width+'x'+h,'xc:'+(first?blue:ink),'-gravity','West',
      ...a.style,'-fill',paper,'-annotate','+22+0',left,...b.style,'-fill',tint,
      '-annotate','+'+x+'+0',right,'-depth','8','rgb:-']),h);
  }
  function show(id,tag,crop=null){
    const visit=shots[id],f=visit.frames[tag],src=visit.rgb(tag);
    eq(sha(src),f.raw);eq([f.width,f.height],[width,640]);
    let im=src,h=640;
    if(crop){
      eq(crop,[168,255,320,48,4]);
      const [u,v,w,t,s]=crop;h=t*s;eq(w*s,width);assert(u+w<=640&&v+t<=640);
      im=Buffer.alloc(width*h*3);
      for(let y=0;y<h;y++)for(let x=0;x<width;x++){
        const p=((v+Math.floor(y/s))*width+u+Math.floor(x/s))*3;
        im.set(src.subarray(p,p+3),(y*width+x)*3);
      }
    }
    used.push({id,tag,frame:f.frame,k:f.k,phase:f.phase,steps:f.game.steps,raw:f.raw,
      crop,left:0,top:height,w:width,h,rgb:sha(im)});
    place(im,h);
  }
  function settings(){
    bar('Turn setting    /    Left trigger','Quest 3 emulator     ·     Both eyes');
    show('right','left-gone-first');
    const names=['First pull','Controller returns, still held','Release, then pull again'];
    for(const [j,k] of ['first','back','fresh'].entries()){
      const tag='left-gone-'+k,s=r.frames[tag].settings;
      eq(s.active,['snap','smooth','snap'][j]);eq(JSON.parse(s.stored).turn,s.active);
      eq(s.writes,9+j);
      bar(names[j],'Left eye at 4×     ·     Save '+s.writes,j===1?gold:mint);
      show('right',tag,[168,255,320,48,4]);
    }
  }
  function camera(){
    bar('X raises Camera 4','Quest 3 emulator     ·     Flashlight on right');
    show('right','tab-gone-first');
    bar('Controller returns, X still down','Tablet drops',gold);
    show('right','tab-gone-wait');
    bar('Release, then press X again','Camera 4 opens again');
    show('right','tab-gone-end');
  }
  function tracking(){
    bar('Right hand out of view','Quest 3 emulator     ·     Flashlight on left');
    show('left','tab-pose-gap');
    bar('Pose returns, A still down','Camera 4 stays up');
    show('left','tab-pose-wait');
    bar('Controller reconnects, A still down','Camera 4 drops',gold);
    show('left','tab-gone-wait');
  }
  function menu(){
    bar('Left trigger selects a row','Quest 3 emulator     ·     Two runs');
    show('right-double','select');
    bar('One paused frame, trigger held','Back at the title');
    show('right','left-menu-back');
    bar('Two paused frames, trigger held','Night starts without a new pull',gold);
    show('right-double','held');
  }
  return async()=>{
    [settings,camera,tracking,menu][n-819]();
    eq(height,n===819?1536:2100);
    assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const whole=await sharp({create:{...raw(width,height),background:ink}}).composite(layers).removeAlpha().raw().toBuffer();
    eq(whole.length,width*height*3);
    const jpg=await sharp(whole,{raw:raw(width,height)}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const pixels=await sharp(jpg).removeAlpha().raw().toBuffer();
    eq(pixels.length,whole.length);keep(name,jpg);
    const p={n,name,width,height,bytes:jpg.length,before:sha(whole),sha:sha(jpg),rgb:sha(pixels),used};
    proof.pictures.push(p);console.log(name,p.bytes,p.sha,p.rgb);
  };
}
const titles=[
  'Turn setting changing twice on one left trigger pull in emulated VR',
  'Camera 4 dropping on reconnect and reopening on the next X press',
  'Camera 4 with A held after losing the hand pose or the controller',
  'One or two paused frames with the left trigger held in Settings'
];
for(const [i,t] of titles.entries())await page(819+i,t)();
assert(proof.pictures.length>=status.attachments[0]&&proof.pictures.length<=status.attachments[1]);
const saved=Buffer.from(JSON.stringify(proof,null,2)+'\n');
keep('record.json',saved);eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(saved));
