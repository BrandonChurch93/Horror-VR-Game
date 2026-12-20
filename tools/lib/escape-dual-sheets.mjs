// R463. Take the full width of one emulated eye, including the two
// screen boundaries. Never reflow, brighten or paint over the letters.
// Verify that every changed text pixel in this eye is in the crop.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {hands,local} from './inset-saved.mjs';
import {stickReturn,exitPair} from './comfort-release.mjs';
import {at} from './escape-pair.mjs';
import {photos,poses,hold} from './escape-dual.mjs';

const [prior,trial,report,mode,out,...extra]=process.argv.slice(2);
const eq=assert.deepEqual;
eq(extra,[]);local(prior,trial,report,out);
assert(['write','read'].includes(mode));
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg,quality=status.jpgQuality;
const proof=read(report),pair=JSON.parse(proof);
eq(pair.records.map(t=>t.hand),hands);
eq([pair.poses,pair.photos],[poses,photos]);
eq(pair.candidate.short.twoPale,4);
assert(pair.candidate.photos.allCut>0);
const width=1280,pairs=640,raw=(width,height)=>({width,height,channels:3});
const record={dual:sha(proof),quality,pictures:[]};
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

const cap=h=>h[0].toUpperCase()+h.slice(1);
async function get(hand,side,step,eye){
  const next=side==='trial',h=hands.indexOf(hand);assert(h>=0);
  assert(['control','trial'].includes(side)&&[0,1].includes(eye));
  const folder=join(next?trial:prior,'dual-'+hand);
  const bytes=read(join(folder,'visit.json')),v=JSON.parse(bytes);
  const x=pair.records[h][side],q=at(x.frames,step),e=q.eyes[eye];
  eq([x.hand,sha(bytes),v.identity.game,x.plan],[hand,x.visit,(next?exitPair:stickReturn).game,v.plan]);
  eq([q.turn,q.pitch,q.mm,e.index],[...['turn','pitch','mm'].map(t=>poses[step-hold][t]),eye]);
  const f=at(v.views,step),k=at(v.trace,step);
  eq([k.grab,k.phase,k.code,k.use,k.edge.held,Math.round(k.edge.d*1000)],[true,'hidden','H22',false,true,149]);
  const png=read(join(folder,f.label+'.png'));eq(sha(png),f.stored);
  const {data,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,sha(data)],[width,pairs,3,f.rgb]);
  eq(x.shots.find(t=>t[0]===step),[step,f.stored,f.rgb]);
  assert(Math.abs(f.head.yaw-(h?-q.turn:q.turn))<.001&&Math.abs(f.head.pitch-q.pitch)<.001);
  const bounds=f.render.draws.flatMap((d,i)=>d.eye===eye&&d.name!=='way edge inside'&&f.render.pairs[i].n?
    [f.render.pairs[i].bounds]:[]);
  eq(bounds.length,e.visible);assert(bounds.length>0);
  return {data,frame:f.frame,source:f.rgb,bounds,q,e};
}

async function sheet(n,title,kind,rows){
  const parts=[],used=[];
  let height=0;
  for(const [side,h,step,eye] of rows){
    const {data,frame,source,bounds,q,e}=await get(h,side,step,eye);
    const current=side==='control',label=current?'Current game':'Trial';
    let caption,note;
    if(kind==='straight'){
      eq([step,q.turn,q.pitch,q.mm],[441,0,-20,0]);
      if(!current)assert(e.panels.every(t=>t.pale>0));
      caption=label+'   /   '+cap(h)+' grip';
      note='149 mm   /   '+cap(hands[eye])+' eye';
    }else if(kind==='turn'){
      eq([side,q.pitch,q.mm],['trial',-20,0]);
      caption='Trial   /   '+q.turn+'° '+h;
      note=(step===460?'Turning back':'Toward the grip')+'   /   '+cap(hands[eye])+' eye';
    }else{
      eq([kind,side,q.turn,q.pitch],['lean','trial',10,0]);
      caption='Trial   /   '+q.mm+' mm forward';
      note='10° '+h+'   /   '+cap(hands[eye])+' eye';
    }
    const c={left:eye*pairs,top:kind==='lean'?430:290,width:pairs,height:210};
    for(const [l,r,t,b] of bounds)
      assert(l>=0&&r<pairs&&t>=c.top&&b<c.top+c.height,[n,step,eye,l,r,t,b]);
    const bar=heading(caption,note,current||!used.length);eq(bar.length,3*60*width);
    parts.push(bar);height+=60;
    const tall=420,rgb=await sharp(data,{raw:raw(width,pairs)}).extract(c)
      .resize(width,tall,{kernel:'nearest'}).raw().toBuffer();
    eq(rgb.length,width*tall*3);parts.push(rgb);
    used.push({side,hand:h,step,frame,kind,eye,turn:q.turn,pitch:q.pitch,mm:q.mm,source,crops:[c],
      zoom:2,bounds,labels:[caption,note],y:height,height:tall,panel:sha(rgb)});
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

const a='control',b='trial';
await sheet(844,'Office locker with one exit instruction in the game and two in the VR trial','straight',
  hands.flatMap((hand,i)=>[a,b].map(side=>[side,hand,441,i])));
await sheet(845,'Left grip held in the locker at 14 and 15 degrees then turning back and farther left','turn',
  [450,451,460,471].map(step=>[b,'left',step,0]));
await sheet(846,'Leaning up to 100 mm toward the locker door while looking 10 degrees right','lean',
  [474,482,488,494].map(step=>[b,'right',step,1]));
const manifest=Buffer.from(JSON.stringify(record,null,2)+'\n');
keep('record.json',manifest);eq(readdirSync(out).sort(),['record.json',...record.pictures.map(p=>p.name)].sort());
console.log('Sheet record SHA-256',sha(manifest));
