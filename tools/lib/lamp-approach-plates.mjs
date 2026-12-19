// R476. Full game pictures, never a mesh render or a stand-in for the
// captured view. The final sheet scales pairs of whole frames to half size.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import sharp from 'sharp';
import {cfg} from './catch-routes.mjs';
import {sha,digest} from './locker-night.mjs';
import {hit,modes} from './lamp-jaw-route.mjs';
import {builds,readApproach} from './lamp-approach-check.mjs';
import {run} from './lamp-clear-plan.mjs';

const [old,oldShelf,next,newShelf,file,out,mode,...other]=process.argv.slice(2);
const eq=assert.deepEqual;
assert(out&&[undefined,'read'].includes(mode)&&!other.length);
for(const p of [old,oldShelf,next,newShelf,file,out])eq(dirname(resolve(p)),resolve('out/work'));
const report=read(file),rows=JSON.parse(report),{a,b}=builds(old,next);
eq(rows.map(t=>t.key),modes);
const width=1280,half=width/2,{status}=cfg,quality=status.jpgQuality;
const proof={match:sha(report),game:a.summary.game,candidate:b.summary.game,quality,records:{},pictures:[]};
eq([cfg.project.name,quality,hit],['Horror VR Game',88,27]);
sharp.cache(false);sharp.concurrency(1);
if(!mode)mkdirSync(out);
function store(name,buf){
  const dest=join(out,name),f=statfsSync('.');
  assert(f.bavail*f.bsize>2101248*1024+buf.length+65536);
  if(!mode)write(dest,buf,{flag:'wx',flush:true});
  assert(read(dest).equals(buf),name);
}
const shots={};
for(const [side,pkg,dir,control] of [['old',a,oldShelf,'before'],['new',b,newShelf,'after']]){
  const visits=await readApproach(pkg,dir);
  for(const row of rows){
    const v=visits[row.key],key=side+'-'+row.key;
    eq(digest(v.metrics),digest(row[control]));
    eq(v.r.end.result.caughtBy,'lamp');
    proof.records[key]=v.info.archive;shots[key]=v;
  }
}
for(const t of rows){
  eq(t.shots.map(([n])=>n),[run,-1,0,2,hit,t.after.info.cut]);
  assert(t.shots.slice(-2).every(([,pixels])=>!pixels));
  assert(t.before.groups.every(g=>g.gaps.includes(-1)));
  eq(t.before.path.list.map(r=>r.eyes),t.after.path.list.map(r=>r.eyes));
}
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
  async function desktop(){
    bar('Loading dock  /  Last step before the catch','Before    ·    Desktop',80,{first:true,tint:gold});
    await full('old-desktop',-1);
    bar('Same crouch and camera','Trial    ·    Lamplighter stand-in',80);
    await full('new-desktop',-1);
  }
  async function stereo(){
    bar('Right stick crouch  /  Last step','Before    ·    Emulated VR',60,{first:true,tint:gold});
    await full('old-stereo',-1);
    bar('Same step, same eye positions','Trial    ·    Left and right eyes');
    await full('new-stereo',-1);
    bar('One step later: the catch begins','Trial    ·    Lamplighter stand-in');
    await full('new-stereo',0);
  }
  async function two(first,last){
    const h=await game(first[0],first[1],0,half);
    eq(h,await game(last[0],last[1],half,half));height+=h;
  }
  async function detail(){
    bar('The run toward the Lamplighter','Trial    ·    Flat Quest graphics',68,{first:true});
    await full('new-flat',run);
    bar('Before  /  Last step','Trial  /  Last step',60,{both:true});
    await two(['old-flat',-1],['new-flat',-1]);
    bar('Before  /  First catch pose','Trial  /  First catch pose',60,{both:true});
    await two(['old-flat',0],['new-flat',0]);
    bar('Trial  /  Two steps in','Trial  /  At impact',60,{both:true});
    await two(['new-flat',2],['new-flat',hit]);
  }
  return async()=>{
    await [desktop,stereo,detail][n-797]();
    eq(height,[1600,2100,2048][n-797]);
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
  'Last step before the Lamplighter catch on desktop before and in the trial',
  'Crouching before the Lamplighter catch and the next step in both emulated eyes',
  'Running toward the Lamplighter and the first catch poses on flat Quest graphics'
];
for(const [i,title] of captions.entries())await page(797+i,title)();
assert(captions.length>=status.attachments[0]&&captions.length<=status.attachments[1]);
const bytes=Buffer.from(JSON.stringify(proof,null,2)+'\n');store('record.json',bytes);
eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
a.site.clean();b.site.clean();
console.log('Sheet record SHA-256',sha(bytes));
