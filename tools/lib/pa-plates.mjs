// Lead 959. Only label strips are drawn here. Use the complete game
// frames, never raise the exposure or paint over the image. No projection
// of the second eye; both halves come from the recorded XR framebuffer.
// node tools/lib/pa-plates.mjs out/work/witness341.json OUT [read]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {relayed,signalled} from './comfort-release.mjs';
import {decode} from './mist-save.mjs';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const [source,out,mode,...args]=process.argv.slice(2),eq=assert.deepEqual;
const home=resolve('out/work'),cfg=JSON.parse(read('config/showcase.json'));
assert(out&&!args.length&&(!mode||mode==='read'));
for(const p of [source,out])eq(dirname(resolve(p)),home);
const data=read(source),pair=JSON.parse(data);
eq([pair.old,pair.game,pair.tree],[relayed.game,signalled.game,signalled.tree]);
eq([pair.totals.sessions,pair.totals.pictures,pair.guards.length],[8,6,30]);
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
    const v=pair.visits[key],pin=key.startsWith('old-')?relayed:signalled;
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
      eq([s.t,s.room,s.job.code,s.torch,s.tablet],[t,'sculpture','J9',true,tag==='clear']);
      eq(s.piece.matrix[12]>.4,key.startsWith('new-'));
      eq([s.piece.actual,s.piece.grips],[[null,null,null],[]]);
      if(s.xr)eq(f.gl,[gl(rgb,f.height,0),gl(rgb,f.height,1)]);
      if(tag==='green'||tag==='clear')eq([s.piece.colour,s.job.worked],['#30d060',2]);
      else eq(s.job.fixedAt,-1);
      if(tag==='take')eq([s.xr.real,s.job.worked,a.rest.count],[false,.25,25]);
      if(tag==='pull')eq([s.xr.real,s.xr.held,s.job.worked],[false,[false,true],1.5]);
      if(tag==='clear')eq(s.words.sheet,'Nothing broken right now.');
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
const desk='new-desktop',quest='new-quest',left='new-left',right='new-right';
{
  const p=page(767,'PA warning on the oak cupboard before and after, then the clear tablet');
  const both={two:true,h:80};
  p.label('Desktop   /   Before','Now   /   44.50 s',both);
  await p.row(['old-desktop','red',44.5],[desk,'red',44.5]);
  p.label('Quest graphics   /   Before','Now   /   44.50 s',both);
  await p.row(['old-quest','red',44.5],[quest,'red',44.5]);
  p.label('Desktop   /   Dim   44.75 s','Bright again   /   45.00 s',both);
  await p.row([desk,'dim',44.75],[desk,'ready',45]);
  p.label('Repaired   /   48.00 s','Tablet   /   48.50 s',both);
  await p.row([desk,'green',48],[desk,'clear',48.5]);
  await p.done();
}
{
  const p=page(768,'PA warning before and after, then a still left grip in both emulated eyes');
  p.label('Before: hidden by the wood','Quest 3 emulator   /   44.50 s',{h:60});
  await p.row(['old-left','red',44.5]);
  p.label('Now: on the upper board','Both eyes   /   44.50 s',{h:60});
  await p.row([left,'red',44.5]);
  p.label('Still grip: 0.25 s counted','Left glove   /   46.50 s',{h:60});
  await p.row([left,'take',46.5]);
  await p.done();
}
{
  const p=page(769,'Right glove at the stand-in plug and the green signal in both emulated eyes');
  p.label('Before: no warning in view','Quest 3 emulator   /   45.00 s',{h:60});
  await p.row(['old-right','ready',45]);
  p.label('Pulling the stand-in plug','Right glove   /   47.75 s',{h:60});
  await p.row([right,'pull',47.75]);
  p.label('Green after the repair','Both eyes   /   49.25 s',{h:60});
  await p.row([right,'green',49.25]);
  await p.done();
}
const proof=Buffer.from(JSON.stringify(proofs,null,2)+'\n');
store('record.json',proof);
eq(readdirSync(out).sort(),[...proofs.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(proof));
