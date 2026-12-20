// R447. Rebuild four comparisons from *only* the archived game photographs.
// OLD and NEW are complete, pinned production packages. No overlays within
// a viewport, no altered exposures, no substitutions between eyes.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import sharp from 'sharp';
import {cfg,keySteps} from './catch-routes.mjs';
import {inspectBuild,listenerReset} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {visit} from './lamp-jaw-read.mjs';
import * as route from './listener-ear-route.mjs';
import {replayGaps} from './listener-ear-gaps.mjs';

const [mode,old,next,oldShelf,newShelf,file,out,gapShelf,measures,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,{modes,hit}=route;
assert(['store','read'].includes(mode)&&!extra.length);
for(const p of [old,oldShelf,next,newShelf,file,out,gapShelf,measures])eq(dirname(resolve(p)),resolve('out/work'));
const record=read(file),result=JSON.parse(record),a=inspectBuild(old),b=inspectBuild(next);
eq(a.summary.game,listenerReset.game);eq(result.games,[a.summary,b.summary]);
eq(b.site.git('diff','--name-only','HEAD^','HEAD'),'src/creatures/standins.js');
eq(result.walks.map(t=>t.key),modes);
const width=1280,half=width/2,{status}=cfg,quality=status.jpgQuality;
const proof={cross:sha(record),games:result.games.map(x=>x.game),quality,archives:{},pictures:[]};
eq([cfg.project.name,quality,hit],['Horror VR Game',88,27]);
sharp.cache(false);sharp.concurrency(1);
if(mode==='store')mkdirSync(out);
function store(name,buf){
  const dest=join(out,name),f=statfsSync('.');
  assert(f.bavail*f.bsize>2101248*1024+buf.length+65536);
  if(mode==='store')write(dest,buf,{flag:'wx',flush:true});
  assert(read(dest).equals(buf),name);
}
const shots={};
for(const row of result.walks){
  const {key}=row;
  for(const [j,[side,pkg,dir]] of [['old',a,oldShelf],['new',b,newShelf]].entries()){
    const v=await visit(pkg,dir,key,route),id=side+'-'+key;
    eq(v.info.archive,row.archives[j]);eq(v.r.end.result.caughtBy,'listener');
    eq(v.r.end.result.line,row.report);
    eq(v.info.pictures,row.pictures.map(p=>j?p.proposed:p.original));
    proof.archives[id]=v.info.archive;shots[id]=v;
  }
  const x=shots['old-'+key],y=shots['new-'+key];
  for(const f of x.r.frames){
    const g=y.r.frames.find(t=>t.offset===f.offset);
    eq([f.phase,f.body,f.steps,f.alpha,f.black],[g.phase,g.body,g.steps,g.alpha,g.black]);
    eq(f.pose?.lenses.map(c=>[c.camera,c.view]),g.pose?.lenses.map(c=>[c.camera,c.view]));
  }
  assert(row.pictures.find(v=>v.k===-13).same);
  assert(!row.pictures.find(v=>v.k===hit).same);
}
const repeat=await replayGaps(b,shots['new-stereo'],gapShelf,measures,result);
shots['gap-stereo']=repeat.revisit;
proof.archives['gap-stereo']=repeat.revisit.info.archive;
proof.gaps=repeat.extra;
a.site.clean();b.site.clean();
const paper='#fff7e8',mint='#9ce1d8',gold='#f7c07a',ink='#08151e',blue='#142b37';
const fonts='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2000000});
const raw=(width,height)=>({width,height,channels:3});
const fit=(src,w,h,pixels)=>sharp(src,pixels?{raw:pixels}:{}).resize(w,h,{fit:'contain',background:ink})
  .removeAlpha().toColourspace('srgb').raw().toBuffer();
function page(n,title){
  const layers=[],used=[];
  let height=0;
  const place=(input,left,w,h,meta)=>{
    eq(input.length,3*w*h);assert(left>=0&&left+w<=width);
    layers.push({input,raw:raw(w,h),left,top:height});
    if(meta)used.push({...meta,left,top:height,w,h,rgb:sha(input)});
  };
  function bar(left,right,h=60,{both=false,first=false,tint=mint}={}){
    const args=['-size',width+'x'+h,'xc:'+(first?blue:ink)];
    const measure=(word,pt,bold)=>{
      const style=['-font',fonts+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
      const [w,y]=mag([...style,'label:'+word,'-format','%w %h','info:']).toString().split(' ').map(Number);
      assert(y<h);
      return {style,w};
    };
    const l=measure(left,first?31:29,true),r=measure(right,both?29:25,both);
    const x=both?half+20:width-r.w-22;
    assert(x>l.w+50&&x+r.w<=width-15,[left,right,l.w,x,r.w]);
    args.push(...l.style,'-gravity','West','-fill',paper,'-annotate','+20+0',left,
      ...r.style,'-fill',tint,'-annotate','+'+x+'+0',right,'-depth','8','rgb:-');
    place(mag(args),0,width,h);height+=h;
  }
  async function game(key,offset,left=0,w=width){
    const v=shots[key],{r}=v,src=v.pictures.get(offset);
    assert(src);eq(src.length,3*r.size.width*r.size.height);
    const f=r.frames.find(o=>o.offset===offset);
    eq(f.phase,offset<0?'night':'caught');eq(f.black,Number(offset===v.info.cut));
    const h=w*r.size.height/r.size.width;
    assert(Number.isInteger(h)&&[half,width].includes(w));
    const rgb=w===width?src:await fit(src,w,h,raw(r.size.width,r.size.height));
    place(rgb,left,w,h,{key,offset,body:f.body,step:f.steps,raw:sha(src)});
    return h;
  }
  async function full(key,k){height+=await game(key,k);}
  async function pair(k,l,side='new'){
    const h=await game(side+'-flat',k,0,half);
    eq(await game(side+'-flat',l,half,half),h);height+=h;
  }
  async function desktop(){
    bar('The Listener    /    Before','Desktop     ·     Storage     ·     Stand-in',80,{first:true,tint:gold});
    await full('old-desktop',hit);
    bar('Ears spread    /    Rejected trial','Same catch     ·     Same camera',80,{first:true});
    await full('new-desktop',hit);
  }
  async function stereo(){
    bar('End of the sprint','Quest 3 emulator     ·     Left and right eyes',60,{first:true});
    await full('new-stereo',-13);
    bar('Before    /    Close-up','Listener stand-in     ·     Both eyes',60,{tint:gold});
    await full('old-stereo',hit);
    bar('Rejected trial    /    Close-up','Same stick movement     ·     Same instant');
    await full('new-stereo',hit);
  }
  async function sequence(){
    bar('Storage    /    Listener stand-in','Flat Quest graphics     ·     Rejected trial',72,{first:true});
    await full('new-flat',-13);
    bar('Lunge    /    Step 17','Step 21',68,{both:true});await pair(17,21);
    bar('Close-up    /    Step 27','Last view    /    Step 83',68,{both:true});await pair(hit,keySteps.cut-1);
  }
  async function gaps(){
    bar('Step 28    /    Right eye loses one ear','Quest 3 emulator     ·     Rejected trial',60,{first:true,tint:gold});
    await full('gap-stereo',28);
    bar('Step 33    /    Left eye loses one ear','Listener stand-in     ·     Storage');
    await full('gap-stereo',33);
    bar('Step 65    /    Each eye loses one ear','Look at the two inner edges');
    await full('gap-stereo',65);
  }
  return async()=>{
    await [desktop,stereo,sequence,gaps][n-815]();
    eq(height,[1600,2100,1648,2100][n-815]);
    assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const whole=await sharp({create:{...raw(width,height),background:ink}}).composite(layers).removeAlpha().raw().toBuffer();
    eq(whole.length,width*height*3);
    const jpg=await sharp(whole,{raw:raw(width,height)}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const pixels=await sharp(jpg).removeAlpha().raw().toBuffer();
    eq(pixels.length,whole.length);
    store(name,jpg);
    const line={n,name,width,height,bytes:jpg.length,before:sha(whole),sha:sha(jpg),rgb:sha(pixels),used};
    proof.pictures.push(line);console.log(name,line.bytes,line.sha,line.rgb);
  };
}
const captions=[
  'Listener catch in Storage on desktop before and during the ear trial',
  'Running backward and the Listener closing in on both emulated eyes',
  'Listener at the end of the sprint and through the lunge on flat Quest graphics',
  'Where the Listener loses one ear in each emulated eye in the rejected trial'
];
for(const [i,title] of captions.entries())await page(815+i,title)();
const pageCount=proof.pictures.length;
assert(pageCount>=status.attachments[0]&&pageCount<=status.attachments[1]);
const saved=Buffer.from(JSON.stringify(proof,null,2)+'\n');
store('record.json',saved);
eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(saved));
