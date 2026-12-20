// R473. Real displays from the two archived runs, on the same input.
// No re-rendering, changes of exposure or text over the game. The turn
// row is enlarged from the left eye by repeating pixels, not sharpening.
// node tools/lib/held-plates.mjs store|read OLD PREFIX REPORT NEW PREFIX REPORT PAIR OUT
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {inspectBuild,listenerReset,heldReturn} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {local} from './inset-saved.mjs';
import {readOne,examine,key} from './held-audit.mjs';
import {prior,corrected} from './held-check.mjs';
const [mode,base,first,report,trial,second,next,paired,out,...extra]=process.argv.slice(2);
const eq=assert.deepEqual;
assert(['store','read'].includes(mode)&&!extra.length);
local(base,first,report,trial,second,next,paired,out);
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg;
const width=1280,quality=status.jpgQuality,raw=(w,h)=>({width:w,height:h,channels:3});
const pair=JSON.parse(read(paired));
const proof={games:[listenerReset.game,heldReturn.game],reports:[report,next,paired].map(f=>sha(read(f))),
  quality,archives:{},pictures:[]};
eq(pair.games.map(g=>g.game),proof.games);eq(pair.reports,proof.reports.slice(0,2));
eq(pair.totals,{frames:270,same:96,changed:24});
const shots={};
sharp.cache(false);sharp.concurrency(1);
for(const [j,dir] of [base,trial].entries()){
  const pkg=inspectBuild(dir),result=JSON.parse(read(j?next:report));
  eq(pkg.summary,pair.games[j]);eq(result.release,j?heldReturn:listenerReset);
  for(const [hand,which] of [['left','play'],['right','double'],['left','opposite']]){
    const id=key(hand,which),name=(j?'new-':'old-')+id,v=await readOne(pkg,j?second:first,hand,which);
    eq(JSON.parse(JSON.stringify(examine(v,j?corrected:prior))),result.records[id]);
    eq(pair.pairs[id].sessions[j],v.meta.session);
    proof.archives[name]=v.meta.session;shots[name]=v;
  }
  pkg.site.clean();
}
for(const [id,v] of Object.entries(shots)){
  if(!id.startsWith('new-'))continue;
  eq(v.a.actions,shots[id.replace('new-','old-')].a.actions);
}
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
    const h=n===823?80:60,first=!height;
    const measure=(word,pt,bold)=>{
      const style=['-font',fonts+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
      const [w,tall]=mag([...style,'label:'+word,'-format','%w %h','info:']).toString().split(' ').map(Number);
      assert(tall<h);return {style,w};
    };
    const a=measure(left,first?32:31,true),b=measure(right,28,false),x=width-b.w-24;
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
  function turn(){
    const a=shots['old-left'].frames,b=shots['new-left'].frames;
    eq(a['right-gone-first'].raw,b['right-gone-first'].raw);
    eq(a['right-gone-first'].raw,b['right-gone-back'].raw);
    eq(a['right-gone-back'].raw,b['right-gone-fresh'].raw);
    bar('Right trigger    /    Turn setting','Quest 3 emulator     ·     Both eyes');
    show('new-left','right-gone-first');
    for(const [id,key,label,name,save] of [
      ['new-left','first','First pull in both versions','snap',9],
      ['old-left','back','Before    /    Held on return','smooth',10],
      ['new-left','back','After    /    Held on return','snap',9],
      ['new-left','fresh','After    /    Release and pull again','smooth',10]]){
      const tag='right-gone-'+key,s=shots[id].frames[tag].settings;
      eq([s.active,JSON.parse(s.stored).turn,s.writes],[name,name,save]);
      bar(label,'Left eye at 4×     ·     Save '+s.writes,id==='old-left'?gold:mint);
      show(id,tag,[168,255,320,48,4]);
    }
  }
  function tablet(){
    const a=shots['old-left'].frames,b=shots['new-left'].frames;
    eq([a['tab-gone-wait'].game.steps,b['tab-gone-wait'].game.steps,b['tab-gone-end'].game.steps],[451,451,475]);
    eq([a['tab-gone-wait'].tab.visible,b['tab-gone-wait'].tab.tile,b['tab-gone-end'].tab.visible],[false,4,false]);
    eq([b['tab-gone-back'].tab.tile,b['tab-gone-fresh'].game.steps,b['tab-gone-fresh'].tab.tile],[4,452,null]);
    bar('Before    /    A still held','Step 451     ·     Tablet down',gold);
    show('old-left','tab-gone-wait');
    bar('After    /    Same held button','Step 451     ·     Camera 4');
    show('new-left','tab-gone-wait');
    bar('After    /    Release and press A','Step 475     ·     Tablet down');
    show('new-left','tab-gone-end');
  }
  function menu(){
    const before=shots['old-right-double'].frames,after=shots['new-right-double'].frames;
    eq([before.held.k,after.held.k,before.held.game.steps,after.held.phase,after.confirm.game.steps],
      [123,123,60,'title',60]);
    bar('Before    /    Left trigger held','Two paused frames     ·     In play',gold);
    show('old-right-double','held');
    bar('After    /    Same held trigger','Two paused frames     ·     Title');
    show('new-right-double','held');
    bar('After    /    Release and pull again','New night     ·     Step 60');
    show('new-right-double','confirm');
  }
  function beam(){
    const before=shots['old-left-opposite'].frames,after=shots['new-left-opposite'].frames;
    eq([before.confirm.k,after.confirm.k],[183,183]);
    eq([before.pull.game.steps,before.confirm.game.steps,before.confirm.light],[61,120,false]);
    eq([after.pull.game.steps,after.confirm.game.steps,after.confirm.light],[1,60,true]);
    bar('Before    /    Next left trigger pull','Night step 120     ·     Light off',gold);
    show('old-left-opposite','confirm');
    bar('After    /    Same trigger pull','Night step 60     ·     Light on');
    show('new-left-opposite','confirm');
  }
  return async()=>{
    [turn,tablet,menu,beam][n-823]();
    eq(height,[1808,2100,2100,1400][n-823]);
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
  'Right trigger held on reconnect and the saved turn setting before and after',
  'Camera 4 while holding A on return and after pressing again in emulated VR',
  'Title screen after two paused frames and a fresh left trigger pull in emulated VR',
  'Left flashlight after the next trigger pull in the early start and the corrected start'
];
for(const [i,t] of titles.entries())await page(823+i,t)();
assert(proof.pictures.length>=status.attachments[0]&&proof.pictures.length<=status.attachments[1]);
const saved=Buffer.from(JSON.stringify(proof,null,2)+'\n');
keep('record.json',saved);eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(saved));
