// Lead 957. Only label strips are drawn here. Use the complete game
// frames, never raise the exposure or paint over the image. No projection
// of the second eye; both halves come from the recorded XR framebuffer.
// node tools/lib/case-plates.mjs out/work/witness339.json OUT [read]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {misty,cased} from './comfort-release.mjs';
import {decode} from './mist-save.mjs';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const [source,out,mode,...args]=process.argv.slice(2),eq=assert.deepEqual;
const home=resolve('out/work'),cfg=JSON.parse(read('config/showcase.json'));
assert(out&&!args.length&&(!mode||mode==='read'));
for(const p of [source,out])eq(dirname(resolve(p)),home);
const data=read(source),pair=JSON.parse(data);
eq([pair.old,pair.game,pair.tree],[misty.game,cased.game,cased.tree]);
eq([pair.totals.sessions,pair.totals.pictures,pair.guards.length],[6,4,12]);
const quality=cfg.status.jpgQuality,width=1280;
const proofs={match:sha(data),game:pair.game,quality,records:{},pictures:[]};
sharp.cache(false);
if(!mode)mkdirSync(out);
function store(name,b){
  const path=join(out,name),f=statfsSync('.');
  assert(f.bavail*f.bsize>2101248*1024+b.length+65536);
  if(!mode)write(path,b,{flag:'wx'});
  assert(read(path).equals(b),name);
}
const records=new Map();
function session(key){
  if(!records.has(key)){
    const v=pair.visits[key],pin=key.startsWith('old-')?misty:cased;
    eq(dirname(resolve(v.dir)),home);
    const b=read(join(v.dir,'session.json.gz'));
    eq(sha(b),v.session);proofs.records[key]=v.session;
    const a=JSON.parse(gunzipSync(b,{maxOutputLength:8e6}));
    eq([a.release,a.served,a.view,a.errors],[pin,pin.js,key.split('-')[1],[]]);
    records.set(key,{a,v,cache:new Map()});
  }
  return records.get(key);
}
const face='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:1600000});
const blue='#122534',ink='#08151e',white='#fff6e8',mint='#9ce1d8';
function type(opts,text,x,w,pt,bold,colour,h,side='West'){
  const font=['-font',face+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
  const [dx,dy]=mag([...font,'label:'+text,'-format','%w %h','info:']).toString().split(' ').map(Number);
  assert(dx<=w&&dy<h,text+' '+dx+'x'+dy+' exceeds '+w+'x'+h);
  opts.push(...font,'-gravity',side,'-fill',colour,'-annotate','+'+x+'+0',text);
}
function page(n,caption){
  const layers=[],used=[];
  let height=0;
  const add=(input,left,w,h)=>{
    eq(input.length,3*w*h);
    layers.push({input,left,top:height,raw:{width:w,height:h,channels:3}});
  };
  const label=(left,right,{h=84,two=false,bg=blue}={})=>{
    const opts=['-size',width+'x'+h,'xc:'+bg];
    if(two){
      type(opts,left,28,584,32,true,white,h);
      type(opts,right,668,584,32,true,mint,h);
    }else{
      type(opts,left,30,742,h<=62?34:38,true,white,h);
      type(opts,right,30,470,h<=62?29:31,false,mint,h,'East');
    }
    add(mag([...opts,'-depth','8','rgb:-']),0,width,h);height+=h;
  };
  async function row(...specs){
    const w=width/specs.length;
    let h;
    for(const [index,[key,tag,t]] of specs.entries()){
      const {a,v,cache}=session(key),f=a.frames.find(x=>x.tag===tag);
      const {state:s,raw}=f;
      eq([f.width,f.height,raw],[a.size.width,a.size.height,v.images[tag]]);
      const rgb=await decode(v.dir,a.files,raw,cache);eq(sha(rgb),raw);
      eq([s.t,s.room,s.job.code,s.torch,s.tablet],[t,'antiq','J7',true,false]);
      eq(!!s.piece.lens,key.startsWith('new-'));
      if(a.view==='stereo')eq(f.gl,[gl(rgb,f.height,0),gl(rgb,f.height,1)]);
      if(tag==='green')eq([s.piece.colour,s.job.worked,s.piece.grips.map(q=>q.value)],
        ['#30d060',3,[0,90]]);
      else eq(s.job.fixedAt,-1);
      const rawSize={...a.size,channels:3};
      const rh=w*f.height/f.width;assert(Number.isInteger(rh)&&w<=f.width);
      h??=rh;eq(h,rh);
      const pixels=w===f.width?rgb:await sharp(rgb,{raw:rawSize}).resize(w,h,{fit:'fill'}).raw().toBuffer();
      add(pixels,index*w,w,h);
      used.push({key,tag,t,k:s.k,raw,rgb:sha(pixels),left:index*w,top:height,w,h});
    }
    height+=h;
  }
  async function done(){
    const s=cfg.status;
    assert(width>=s.pictureWidth[0]&&width<=s.pictureWidth[1]&&height<=s.pictureMaxHeight);
    const bytes=await sharp({create:{width,height,channels:3,background:ink}}).composite(layers)
      .jpeg({quality,chromaSubsampling:'4:4:4',mozjpeg:false}).toBuffer();
    const rgb=await sharp(bytes,{failOn:'warning'}).removeAlpha().raw().toBuffer();
    eq(rgb.length,3*width*height);
    const name=cfg.export.statusPicture.replace('NN',String(n)).replace('<what it shows>',caption)
      .replace('<width>',String(width)).replace('<height>',String(height));
    assert(basename(name)===name&&name.endsWith('.jpg'));store(name,bytes);
    proofs.pictures.push({n,name,width,height,used,bytes:bytes.length,sha:sha(bytes),rgb:sha(rgb)});
    console.log(name,bytes.length,sha(bytes));
  }
  return {row,label,done};
}
const desk='new-desktop',quest='new-quest',xr='new-stereo';
{
  const p=page(761,'Open case warning in Antiquities before and after, with both halves of the blink');
  p.label('Before: the door hides the light','Desktop   /   42.50 s');
  await p.row(['old-desktop','red',42.5]);
  p.label('Now: a light on the left post','Desktop   /   42.50 s');
  await p.row([desk,'red',42.5]);
  p.label('Quest setting   /   42.50 s','Quest setting   /   42.75 s',{two:true});
  await p.row([quest,'red',42.5],[quest,'dim',42.75]);
  await p.done();
}
{
  const p=page(762,'Closing the case and turning the key with the left glove in emulated VR');
  p.label('Open case in Antiquities','Quest 3 emulator   /   42.50 s',{h:60});
  await p.row([xr,'red',42.5]);
  p.label('Closing the door','Both eyes   /   44.00 s',{h:60});
  await p.row([xr,'swing',44]);
  p.label('Turning the key','Both eyes   /   45.50 s',{h:60});
  await p.row([xr,'key',45.5]);
  await p.done();
}
{
  const p=page(763,'Green lights after the repair on desktop, Quest graphics and in both emulated eyes');
  p.label('Case locked','Desktop   /   47.00 s');
  await p.row([desk,'green',47]);
  p.label('Halfway   /   Quest setting','Locked   /   Quest setting',{two:true});
  await p.row([quest,'half',44.5],[quest,'green',47]);
  p.label('After the glove lets go','Quest 3 emulator   /   47.25 s');
  await p.row([xr,'green',47.25]);
  await p.done();
}
const proof=Buffer.from(JSON.stringify(proofs,null,2)+'\n');
store('record.json',proof);
eq(readdirSync(out).sort(),[...proofs.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(proof));
