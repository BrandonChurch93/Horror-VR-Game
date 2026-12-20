// R463. Matched crops of the compiled control and the unmerged layout.
// Use the head recordings only after the sweep has verified a side switch.
// No drawn markers, simulation of the new layout, or changes to exposure.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {hands,local} from './inset-saved.mjs';
import {stickReturn,exitTrial} from './comfort-release.mjs';
import {at} from './escape-pair.mjs';
import {angles} from './escape-look.mjs';

const [prior,trial,oldLook,newLook,straight,turn,mode,out,...extra]=process.argv.slice(2);
const eq=assert.deepEqual;
eq(extra,[]);local(prior,trial,oldLook,newLook,straight,turn,out);
assert(['write','read'].includes(mode));
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg,quality=status.jpgQuality;
const proof=read(straight),witness=read(turn),pair=JSON.parse(proof),sweep=JSON.parse(witness);
eq(sweep.paired,sha(proof));eq(sweep.angles,angles);
eq(pair.summary.eyes,60);eq(sweep.records.map(t=>t.hand),hands);
const width=1280,pairs=640,raw=(width,height)=>({width,height,channels:3});
const record={paired:sha(proof),turns:sha(witness),quality,pictures:[]};
sharp.cache(false);sharp.concurrency(1);
if(mode==='write')mkdirSync(out);
function keep(file,b){
  const path=join(out,file),s=statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+b.length+65536);
  if(mode==='write')write(path,b,{flag:'wx',flush:true});
  assert(read(path).equals(b),file);
}
const fonts='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{maxBuffer:1e6,env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
function heading(title,note,first){
  function text(s,pt,bold){
    const style=['-font',fonts+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
    const [w,h]=mag([...style,'label:'+s,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(h<60);return {style,w};
  }
  const a=text(title,34,true),b=text(note,32,false),x=width-b.w-24;
  assert(x>a.w+62,[title,note,a.w,b.w]);
  return mag(['-size',width+'x60','xc:'+(first?'#142b37':'#08151e'),'-gravity','West',
    ...a.style,'-fill','#fff7e8','-annotate','+22+0',title,
    ...b.style,'-fill','#a7e5dc','-annotate','+'+x+'+0',note,'-depth','8','rgb:-']);
}


async function get(hand,side,move,step){
  const next=side==='trial',h=hands.indexOf(hand);assert(h>=0);
  assert(['control','trial'].includes(side));
  const folder=join(move?(next?newLook:oldLook):(next?trial:prior),(move?'look-':'escape-')+hand);
  const bytes=read(join(folder,'visit.json')),v=JSON.parse(bytes);
  const x=sweep.records[h][side],y=pair.matched[h];
  eq([x.hand,y.hand,x.straight],[hand,hand,next?y.trial:y.old]);
  eq([sha(bytes),v.identity.game],[move?x.visit:x.straight,(next?exitTrial:stickReturn).game]);
  const f=at(v.views,step),k=at(v.trace,step);
  eq([k.grab,k.phase,k.code,k.use,k.edge.held,Math.round(k.edge.d*1000)],[true,'hidden','H22',false,true,149]);
  const png=read(join(folder,f.label+'.png'));
  eq(sha(png),f.stored);
  const {data,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,sha(data)],[width,pairs,3,f.rgb]);
  if(move)eq(x.photos.find(t=>t[0]===step),[step,f.stored,f.rgb]);
  const angle=move?at(x.frames,step).angle:0;
  assert(Math.abs(f.head.yaw-(h?-angle:angle))<.001);
  return {data,frame:f.frame,source:f.rgb,angle};
}

async function sheet(n,title,hand=null,which=0){
  const parts=[],used=[];
  let height=0;
  const move=!!hand,choices=move?[hand]:hands;
  const rows=[];
  if(move){
    const r=sweep.results.find(v=>v.hand===hand);
    eq(r.original.jumps,[]);eq(r.candidate.jumps.length,2);
    const gap=r.candidate.jumps[which];assert(gap.deltaMM>r.widthMM);
    eq(gap.degrees,which?[11,10]:[14,15]);
    for(const side of ['control','trial'])for(const step of gap.steps)rows.push([side,hand,step]);
  }else for(const h of choices)for(const side of ['control','trial'])rows.push([side,h,441]);
  for(const [side,h,step] of rows){
    const {data,frame,source,angle}=await get(h,side,move,step);
    const label=side==='trial'?'Trial':'Current game',whichEye=hands.indexOf(h);
    const cap=whichEye?'Right':'Left';
    const caption=label+'   /   '+(move?angle+'° '+h:cap+' grip');
    const note=move?(which?'Turning back':'Turning toward the grip')+'   /   '+cap+' eye':'149 mm   /   Both eyes';
    const crops=move?[{left:whichEye*pairs,top:290,width:pairs,height:210}]:
      [0,1].map(i=>({left:i*pairs+160,top:290,width:320,height:210}));
    const bar=heading(caption,note,side==='control');eq(bar.length,3*60*width);parts.push(bar);height+=60;
    const buffers=[];
    for(const c of crops){
      const image=await sharp(data,{raw:raw(width,pairs)}).extract(c)
        .resize(c.width*2,c.height*2,{kernel:'nearest'}).raw().toBuffer();
      eq(image.length,12*c.width*c.height);buffers.push(image);
    }
    const tall=420,rgb=Buffer.alloc(width*tall*3),stride=3*width/crops.length;
    for(const [i,b] of buffers.entries())for(let j=0;j<tall;j++){
      b.copy(rgb,(j*crops.length+i)*stride,j*stride,(j+1)*stride);
    }
    parts.push(rgb);
    used.push({side,hand:h,step,frame,kind:move?'turn':'straight',angle,source,crops,zoom:2,
      labels:[caption,note],y:height,height:tall,panel:sha(rgb)});
    height+=tall;
  }
  eq(height,1920);eq(new Set(used.map(v=>v.source)).size,4);
  const [low,high]=status.pictureWidth;
  assert(width>=low&&width<=high&&height<=status.pictureMaxHeight);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
    .replace('<width>',width).replace('<height>',height);
  const whole=Buffer.concat(parts);eq(whole.length,width*height*3);
  const jpg=await sharp(whole,{raw:raw(width,height)}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const pixels=await sharp(jpg,{failOn:'warning'}).removeAlpha().raw().toBuffer();
  eq(pixels.length,whole.length);keep(name,jpg);
  const p={n,name,width,height,bytes:jpg.length,before:sha(whole),sha:sha(jpg),rgb:sha(pixels),used};
  record.pictures.push(p);console.log(name,p.bytes,p.sha);
}

await sheet(841,'Office locker at 149 mm with either grip before and during the VR text trial');
await sheet(842,'Left grip at 14 and 15 degrees in the current game and VR trial','left',0);
await sheet(843,'Right grip turning back from 11 to 10 degrees in the current game and VR trial','right',1);
const manifest=Buffer.from(JSON.stringify(record,null,2)+'\n');
keep('record.json',manifest);eq(readdirSync(out).sort(),['record.json',...record.pictures.map(p=>p.name)].sort());
console.log('Sheet record SHA-256',sha(manifest));
