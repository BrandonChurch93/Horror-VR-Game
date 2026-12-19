// R475: all photographs are from recorded game visits. Only the labelled
// diagnostic row is marked, using the full-resolution near-plane mask.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import sharp from 'sharp';
import {cfg} from './catch-routes.mjs';
import {sha,digest} from './locker-night.mjs';
import {hit} from './lamp-jaw-route.mjs';
import {keys,releases,readSet} from './lamp-clear-check.mjs';

const [old,oldDuck,oldShelf,next,newDuck,newShelf,file,out,mode,...other]=process.argv.slice(2);
const eq=assert.deepEqual;
assert(out&&[undefined,'read'].includes(mode)&&!other.length);
for(const p of [old,oldDuck,oldShelf,next,newDuck,newShelf,file,out])eq(dirname(resolve(p)),resolve('out/work'));
const report=read(file),rows=JSON.parse(report),{a,b}=releases(old,next);
eq(rows.map(t=>t.key),keys);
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
for(const [side,pkg,duck,dir,control] of [['old',a,oldDuck,oldShelf,'before'],['new',b,newDuck,newShelf,'after']]){
  const visits=await readSet(pkg,duck,dir);
  for(const row of rows){
    const v=visits[row.key],key=side+'-'+row.key;
    eq(digest(v.info),digest(row[control]));
    eq(v.r.end.result.caughtBy,'lamp');
    proof.records[key]=v.info.archive;shots[key]=v;
  }
}
eq(rows[0].positions.old,24202);
for(const row of rows)assert(row.after.masks.every(v=>v.lost===0));
eq(rows[1].match,[[2,false],[hit,true],[rows[1].after.cut,true]]);
eq(rows[2].match.slice(1),[[hit,true],[rows[2].after.cut,true]]);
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
    bar('Loading dock  /  Last-second crouch','Before    ·    Desktop',80,{first:true,tint:gold});
    await full('old-desktop',2);
    bar('The same run, stop and crouch','Now    ·    Lamplighter stand-in',80);
    await full('new-desktop',2);
  }
  async function stereo(){
    bar('Crouching with the right stick','Before    ·    Emulated VR',60,{first:true,tint:gold});
    await full('old-stereo',2);
    bar('Same inputs and head position','Now    ·    Left and right eyes');
    await full('new-stereo',2);
    bar('The Lamplighter at impact','Stand-in    ·    Unchanged');
    await full('new-stereo',hit);
  }
  async function crop(key,marked=false){
    const v=shots[key],src=v.pictures.get(2),input=Buffer.from(src),mask=v.mask;
    eq(v.r.size,{width,height:720});
    const area={left:280,top:0,width:640,height:144};
    if(marked){
      let count=0;
      for(let n=0;n<mask.length;n++)if(mask[n]){
        assert(n%width>=area.left&&n%width<area.left+area.width&&n<area.height*width);
        input.set([244,96,64],3*n);count++;
      }
      eq(count,24202);
    }
    const pixels=await sharp(input,{raw:raw(width,720)}).extract(area)
      .resize(width,288,{kernel:'nearest'}).raw().toBuffer();
    place(pixels,0,width,288,{key,kind:'crop',offset:2,raw:sha(src),area,marked,mask:sha(mask)});
    height+=288;
  }
  async function detail(){
    bar('Where the head was cut away','Quest graphics    ·    Flat view',68,{first:true});
    bar('Before the fix','Top edge    ·    2× crop',60,{tint:gold});
    await crop('old-duck');
    bar('The missing surface in red','24,202 positions    ·    Test overlay',60,{tint:'#ff9f83'});
    await crop('old-duck',true);
    bar('Same area after the fix','No surface cut away    ·    2× crop',60);
    await crop('new-duck');
    bar('The corrected view','Full frame    ·    No overlay',60);
    await full('new-duck',2);
  }
  return async()=>{
    await [desktop,stereo,detail][n-794]();
    eq(height,[1600,2100,1892][n-794]);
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
  'Last-second crouch before and after the Lamplighter fix on desktop',
  'Crouching with the right stick and the Lamplighter catch in both emulated eyes',
  'Where the camera cut through the Lamplighter on flat Quest graphics'
];
for(const [i,title] of captions.entries())await page(794+i,title)();
assert(captions.length>=status.attachments[0]&&captions.length<=status.attachments[1]);
const bytes=Buffer.from(JSON.stringify(proof,null,2)+'\n');store('record.json',bytes);
eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
a.site.clean();b.site.clean();
console.log('Sheet record SHA-256',sha(bytes));
