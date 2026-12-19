// Leads 960 and 961. Only label strips are drawn here. Use the complete game
// frames, never raise the exposure or paint over the image. No projection
// of the second eye; both halves come from the recorded XR framebuffer.
// node tools/lib/plug-plates.mjs out/work/witness342.json OUT [read]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import * as pins from './comfort-release.mjs';
import {arcPlates} from './arc-plates.mjs';
import {decode} from './mist-save.mjs';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const [source,out,mode,...args]=process.argv.slice(2),eq=assert.deepEqual;
const home=resolve('out/work'),cfg=JSON.parse(read('config/showcase.json'));
assert(out&&!args.length&&(!mode||mode==='read'));
for(const p of [source,out])eq(dirname(resolve(p)),home);
const data=read(source),pair=JSON.parse(data);
const hinge=pair.old===pins.pulled.game;
const before=hinge?pins.pulled:pins.signalled,after=hinge?pins.swung:pins.pulled;
eq([pair.old,pair.game,pair.tree],[before.game,after.game,after.tree]);
eq([pair.totals.sessions,Object.keys(pair.pairs).length,pair.guards.length],hinge?[14,7,88]:[10,5,48]);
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
    const v=pair.visits[key],pin=key.startsWith('old-')?before:after;
    eq(dirname(resolve(v.dir)),home);
    const b=read(join(v.dir,'session.json.gz'));
    eq(sha(b),v.session);proofs.records[key]=v.session;
    const a=JSON.parse(gunzipSync(b,{maxOutputLength:8e6}));
    eq([a.release,a.served,a.errors],[pin,pin.js,[]]);
    if(key.endsWith('key'))eq(a.view,'quest');
    else eq([a.hand,a.test],key.split('-').slice(1));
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
    for(const [index,[key,tag,k,t,work]] of specs.entries()){
      const {a,v,cache}=session(key),f=a.frames.find(x=>x.tag===tag);
      const {state:s,raw}=f;
      eq([f.width,f.height,raw],[a.size.width,a.size.height,v.images[tag]]);
      const rgb=await decode(v.dir,a.files,raw,cache);eq(sha(rgb),raw);
      eq([s.t,s.room,s.job.code,s.torch,s.tablet],[t,'sculpture','J9',true,tag==='clear']);
      eq([s.job.worked,s.k],[work,k]);
      assert(s.piece.matrix[12]>.4);
      eq([s.fx.pa,s.job.fixedAt<0,s.piece.colour==='#30d060'],[work<2,work<2,work===2]);
      eq([s.piece.actual,s.piece.grips],[[null,null,null],[]]);
      if(s.xr){
        eq([f.eyes.views,s.xr.real,s.xr.hand,s.xr.adopted],[2,false,a.hand,false]);
        eq(f.gl,[gl(rgb,f.height,0),gl(rgb,f.height,1)]);
        if(tag==='park')eq(v.controller.parked,work);
        if(tag==='free')eq(s.xr.grab,false);
      }else eq(key,'new-key');
      if(tag==='clear')eq(s.words.sheet,'Nothing broken right now.');
      eq(f.width,w);h??=f.height;eq(h,f.height);
      const pixels=rgb;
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
// One pair of eyes on each line. The paired keyboard pictures are
// 640 x 360 each. Nothing is scaled, cropped, brightened or redrawn.
if(hinge)await arcPlates(page);
else await plugPlates();
async function plugPlates(){
const left='new-left-late',right='new-right-snap';
{
  const p=page(770,'Still left grip before and after the fix, then a 60 mm pull in emulated VR');
  p.label('Before: a still grip finished it','Left glove   /   48.75 s',{h:60});
  await p.row(['old-left-late','park',2927,48.75,2]);
  p.label('Now: one second still to go','Same grip   /   48.75 s',{h:60});
  await p.row([left,'park',2927,48.75,1]);
  p.label('Halfway through the pull','60 mm   /   49.50 s',{h:60});
  await p.row([left,'out2',2973,49.5,1.5]);
  await p.done();
}
{
  const p=page(771,'Quick pull and release, then holding still with the right glove in emulated VR');
  p.label('Released after a quick pull','Right glove   /   46.75 s',{h:60});
  await p.row([right,'free',2819,46.75,1.25]);
  p.label('Before: holding still finished it','Re-grip   /   49.75 s',{h:60});
  await p.row(['old-right-snap','park',3000,49.75,2]);
  p.label('Now: no extra time counted','Same grip   /   49.75 s',{h:60});
  await p.row([right,'park',3000,49.75,1.25]);
  await p.done();
}
{
  const p=page(772,'Completed PA repair with either glove in emulated VR and with E on keyboard');
  p.label('Left: a full 120 mm pull','Both eyes   /   50.00 s',{h:60});
  await p.row([left,'out4',3003,50,2]);
  p.label('Right: pulled again and let go','Both eyes   /   52.00 s',{h:60});
  await p.row([right,'release',3135,52,2]);
  p.label('Holding E   /   46.00 s','Clear tablet   /   48.50 s',{h:60,two:true});
  await p.row(['new-key','half',2761,46,1],['new-key','clear',2911,48.5,2]);
  await p.done();
}
}
const proof=Buffer.from(JSON.stringify(proofs,null,2)+'\n');
store('record.json',proof);
eq(readdirSync(out).sort(),[...proofs.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(proof));
