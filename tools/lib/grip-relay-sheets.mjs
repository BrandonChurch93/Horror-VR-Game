// Use the accepted held-trigger walks. Never reconstruct or brighten the
// scene. The labels occupy separate 60-pixel bands outside the two eyes.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {decode} from './mist-save.mjs';
import {local,hands} from './inset-saved.mjs';
import {stickReturn} from './comfort-release.mjs';

const [held,report,mode,out,...extra]=process.argv.slice(2),eq=assert.deepEqual;
eq(extra,[]);local(held,report,out);assert(['write','read'].includes(mode));
const proof=read(report),data=JSON.parse(proof),cfg=JSON.parse(read('config/showcase.json'));
const {status}=cfg,quality=status.jpgQuality,eye=640,full=2*eye;
const raw=(width,height)=>({width,height,channels:3});
eq(data.release,stickReturn);eq(data.visits.map(v=>v.hand),hands);eq(data.rejected.length,20);
const record={witness:sha(proof),quality,pictures:[],comparison:[]};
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
function heading(width,title,note,lit){
  const style=b=>['-font',font+(b?'-Bold':'')+'.ttf','-pointsize',b?'40':'36'];
  const size=(s,b)=>{
    const [w,h]=mag([...style(b),'label:'+s,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(h<60);return w;
  };
  const x=width-size(note,false)-24;assert(x>size(title,true)+64);
  const rgb=mag(['-size',width+'x60','xc:'+(lit?'#3d2a1b':'#132838'),'-gravity','West',
    ...style(true),'-fill','#fff9ed','-annotate','+22+0',title,
    ...style(false),'-fill',lit?'#ffdeae':'#c5e7f0','-annotate','+'+x+'+0',note,'-depth','8','rgb:-']);
  eq(rgb.length,3*60*width);return rgb;
}
const pixels={};
for(const v of data.visits){
  const dir=held+'-'+v.hand,b=read(join(dir,'session.json.gz')),a=JSON.parse(gunzipSync(b));
  eq([sha(b),a.hand,a.release],[v.hash,v.hand,stickReturn]);
  const cache=new Map(),p=pixels[v.hand]={};
  for(const tag of ['held','up','on']){
    const f=a.frames.find(f=>f.tag===tag),s=f.state,e=f.eyes,t=v.pictures[tag],lit=tag==='on';
    eq([f.raw,f.png,f.gl,s.k,e.frame],[t.raw,t.png,t.views,t.k,t.frame]);
    eq([s.k,s.phase,s.hidden,s.room,s.torch,s.beam,e.rules,e.light,e.views,e.veil.dark],
      [lit?1336:1321,'hidden',19,'paintings',lit,lit,lit,v.hand,2,0]);
    eq(e.down,hands.map(h=>[h,+(h===v.hand&&tag!=='up')]));
    const rgb=p[tag]=await decode(dir,a.files,f.raw,cache);eq(sha(rgb),f.raw);
    eq(f.gl,[gl(rgb,eye,0),gl(rgb,eye,1)]);
  }
  assert(p.held.equals(p.up));
}
// Count pixels on the native RGB before any display crop. Enforce equal
// *signed changes* under the two hand assignments, not just equal counts.
const crop={left:125,top:214,width:400,height:374};
for(const [i,side] of hands.entries()){
  let changed=0,between=0;
  const bounds=[eye,-1,eye,-1],{left:l,right:r}=pixels;
  for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
    const p=3*((2*y+i)*eye+x);
    let different=false,hand=false;
    for(let j=p;j<p+3;j++){
      const d=l.on[j]-l.held[j];eq(d,r.on[j]-r.held[j]);
      different||=!!d;hand||=l.held[j]!==r.held[j];
    }
    if(hand)between++;
    if(!different)continue;
    changed++;
    bounds[0]=Math.min(x,bounds[0]);bounds[1]=Math.max(x,bounds[1]);
    bounds[2]=Math.min(y,bounds[2]);bounds[3]=Math.max(y,bounds[3]);
    assert(x>=crop.left&&x<crop.left+crop.width&&y>=crop.top&&y<crop.top+crop.height);
  }
  for(const v of data.visits)eq(v.delta[i],{eye:side,changed,lighter:changed,darker:0,tied:0});
  assert(between>0);record.comparison.push({side,bounds,changed,between});
}
async function sheet(n,hand,title,zoom){
  const part=zoom===1?{left:0,top:0,width:eye,height:eye}:crop;
  const width=2*part.width*zoom,h=part.height*zoom,height=2*(60+h),used=[],parts=[];
  assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  const cap=hand==='left'?'Left':'Right';
  const v=data.visits.find(v=>v.hand===hand);
  for(const [i,tag] of ['held','on'].entries()){
    const pix=pixels[hand][tag],src=v.pictures[tag];
    const labels=[cap+' trigger '+(i?'pulled again':'held on entry'),
      'Light '+(i?'on':'off')+'   /   '+(zoom===1?'Emulated VR':'Emulated VR at 2×')];
    const panel=Buffer.alloc(width*h*3);
    for(let y=0;y<h;y++)for(let x=0;x<width;x++){
      const sx=Math.floor(2*x/width)*eye+part.left+Math.floor((x%(width/2))/zoom);
      const j=3*((part.top+Math.floor(y/zoom))*full+sx),p=3*(y*width+x);
      panel[p]=pix[j];panel[p+1]=pix[j+1];panel[p+2]=pix[j+2];
    }
    if(zoom===1)assert(panel.equals(pix));
    parts.push(heading(width,...labels,i===1),panel);
    used.push({hand,tag,frame:src.frame,step:src.k,source:src.raw,crop:part,zoom,labels,
      y:60+i*(60+h),height:h,panel:sha(panel)});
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
await sheet(853,'right','Right trigger held and pulled again inside the confessional in emulated VR',1);
await sheet(854,'left','Gallery from hiding before and after a fresh left trigger pull in both emulated eyes at 2x',2);
console.log('Native bounds and counts',record.comparison);
const meta=Buffer.from(JSON.stringify(record,null,2)+'\n');keep('record.json',meta);
eq(readdirSync(out).sort(),['record.json',...record.pictures.map(p=>p.name)].sort());
console.log('Sheet record SHA-256',sha(meta));
