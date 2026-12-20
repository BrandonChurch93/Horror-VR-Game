// R467: use the original stereo framebuffers, never re-typeset the board.
// Titles occupy separate bands. The detail uses integer sample replication.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {local} from './inset-saved.mjs';
import {stickReturn,introGame} from './comfort-release.mjs';

const [before,after,report,mode,out,...extra]=process.argv.slice(2),eq=assert.deepEqual;
eq(extra,[]);local(before,after,report,out);assert(['write','read'].includes(mode));
const proof=read(report),data=JSON.parse(proof),cfg=JSON.parse(read('config/showcase.json'));
const {status}=cfg,quality=status.jpgQuality,eye=640,full=2*eye;
const raw=(width,height)=>({width,height,channels:3});
eq(data.builds.map(b=>b.pin),[stickReturn,introGame]);eq(data.rejected.length,17);
const record={witness:sha(proof),quality,pictures:[]};
sharp.concurrency(1);sharp.cache(false);
if(mode==='write')mkdirSync(out);
function keep(file,bytes){
  const s=statfsSync('.'),p=join(out,file);
  assert(s.bavail*s.bsize>2101248*1024+bytes.length+65536);
  if(mode==='write')write(p,bytes,{flag:'wx',flush:true});
  assert(read(p).equals(bytes));
}
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{maxBuffer:1e6,env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
function heading(width,title,note,revised){
  const style=b=>['-font',font+(b?'-Bold':'')+'.ttf','-pointsize',b?'40':'36'];
  const size=(s,b)=>{
    const [w,h]=mag([...style(b),'label:'+s,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(h<60);return w;
  };
  const x=width-size(note,false)-24;assert(x>size(title,true)+64);
  const rgb=mag(['-size',width+'x60','xc:'+(revised?'#143342':'#30291f'),'-gravity','West',
    ...style(true),'-fill','#fff9ed','-annotate','+22+0',title,
    ...style(false),'-fill',revised?'#c5e7f0':'#ffdeae','-annotate','+'+x+'+0',note,'-depth','8','rgb:-']);
  eq(rgb.length,3*60*width);return rgb;
}

async function sheet(n,title,zoom,shots){
  const crop=zoom===1?{left:0,top:0,width:eye,height:eye}:{left:120,top:177,width:400,height:286};
  const width=2*crop.width*zoom,h=crop.height*zoom,height=shots.length*(60+h),used=[],parts=[];
  assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  for(const [build,key,caption] of shots){
    const pkg=data.builds[build],v=pkg.visits.find(s=>s.key===key),dir=join([before,after][build],key);
    const bin=read(join(dir,'visit.json.gz')),shot=read(join(dir,'start.webp'));
    const a=JSON.parse(gunzipSync(bin)),p=a.photos.find(x=>x.name==='start');
    eq([sha(bin),a.identity.game,p.stored,p.crop,p.rgb],[v.receipt,pkg.pin.game,sha(shot),null,v.rgb]);
    eq(a.start.words.screenLines,v.intro.texts);
    const {data:pix,info}=await sharp(shot,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(pix)],[full,eye,3,v.rgb]);
    eq(v.eyes,[gl(pix,eye,0),gl(pix,eye,1)]);
    for(const {box:[x,y,r,b]} of data.changed[key])
      assert(x>=crop.left&&y>=crop.top&&r<crop.left+crop.width&&b<crop.top+crop.height);
    const panel=Buffer.alloc(width*h*3);
    for(let y=0;y<h;y++)for(let x=0;x<width;x++){
      const sx=Math.floor(2*x/width)*eye+crop.left+Math.floor((x%(width/2))/zoom);
      const j=3*((crop.top+Math.floor(y/zoom))*full+sx),p=3*(y*width+x);
      panel[p]=pix[j];panel[p+1]=pix[j+1];panel[p+2]=pix[j+2];
    }
    if(zoom===1)assert(panel.equals(pix));
    const labels=[caption,zoom===1?'Emulated VR   /   Both eyes':'Emulated VR   /   Both eyes at 2×'];
    parts.push(heading(width,...labels,build===1),panel);
    used.push({build,key,source:v.rgb,crop,zoom,labels,y:60+used.length*(60+h),height:h,panel:sha(panel)});
  }
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
    .replace('<width>',width).replace('<height>',height);
  const bytes=Buffer.concat(parts);eq(bytes.length,width*height*3);
  const jpg=await sharp(bytes,{raw:raw(width,height)}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(jpg,{failOn:'warning'}).removeAlpha().raw().toBuffer();eq(rgb.length,bytes.length);
  keep(name,jpg);
  record.pictures.push({n,name,width,height,bytes:jpg.length,before:sha(bytes),sha:sha(jpg),rgb:sha(rgb),used});
  console.log(name,jpg.length,sha(jpg));
}
await sheet(855,'Standard speed test instructions before and after in both emulated eyes',1,[
  [0,'normal','Standard test   /   Before'],[1,'normal','Standard test   /   Revised']
]);
await sheet(856,'Short test timing and the moving view warning in emulated VR at 2x',2,[
  [0,'probe','Short test   /   Before'],[1,'probe','Short test   /   Revised'],[1,'glide','Moving view   /   Revised']
]);
const meta=Buffer.from(JSON.stringify(record,null,2)+'\n');keep('record.json',meta);
eq(readdirSync(out).sort(),['record.json',...record.pictures.map(p=>p.name)].sort());
console.log('Sheet record SHA-256',sha(meta));
