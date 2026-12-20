// R477. Full stereo frames of the original visits, as drawn. The bars
// occupy their own rows; no brightening, crop or annotation on the game.
// node tools/lib/stick-plates.mjs store|read CHECKOUT PREFIX REPORT OUT
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {heldReturn} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';
import {audit} from './stick-audit.mjs';
import {near} from './stick-read.mjs';

const [mode,base,prefix,path,out,...extra]=process.argv.slice(2);
const eq=assert.deepEqual;
assert(['store','read'].includes(mode)&&!extra.length);
local(base,prefix,path,out);
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg;
const width=1280,quality=status.jpgQuality,raw=(w,h)=>({width:w,height:h,channels:3});
sharp.cache(false);sharp.concurrency(1);
const {report,visits}=await audit(base,prefix,true);
receipt('read',path,report,'R477 SHA-256');
eq(report.release,heldReturn);
const proof={games:[heldReturn.game],reports:[sha(read(path))],quality,
  archives:Object.fromEntries(Object.entries(visits).map(([s,v])=>[s,v.meta.session])),pictures:[]};
if(mode==='store')mkdirSync(out);
function keep(name,b){
  const file=join(out,name),f=statfsSync('.');
  assert(f.bavail*f.bsize>2101248*1024+b.length+65536);
  if(mode==='store')write(file,b,{flag:'wx',flush:true});
  assert(read(file).equals(b),name);
}
const paper='#fff7e8',mint='#a7e5dc',gold='#ffc37c',ink='#08151e',blue='#142b37';
const fonts='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2000000});
function bar(left,right,tint,first){
  const measure=(word,pt,bold)=>{
    const style=['-font',fonts+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
    const [w,h]=mag([...style,'label:'+word,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(h<60);return {style,w};
  };
  const a=measure(left,34,true),b=measure(right,32,false),x=width-b.w-24;
  assert(x>a.w+62,[left,right,a.w,b.w]);
  return mag(['-size',width+'x60','xc:'+(first?blue:ink),'-gravity','West',
    ...a.style,'-fill',paper,'-annotate','+22+0',left,...b.style,'-fill',tint,
    '-annotate','+'+x+'+0',right,'-depth','8','rgb:-']);
}

async function page(n,title,id,rows){
  const v=visits[id],used=[],layers=[];
  const add=(input,h)=>{
    eq(input.length,width*h*3);
    layers.push({input,raw:raw(width,h),left:0,top:height});height+=h;
  };
  let height=0;
  for(const [tag,left,measure,warn] of rows){
    const f=v.frames[tag],src=v.rgb(tag);
    eq(sha(src),f.raw);eq([f.width,f.height,f.phase],[width,640,'night']);
    const right=measure(f);
    add(bar(left,right,warn?gold:mint,!height),60);
    used.push({id,tag,frame:f.frame,k:f.k,phase:f.phase,steps:f.game.steps,raw:f.raw,
      crop:null,left:0,top:height,w:width,h:640,rgb:sha(src),labels:[left,right]});
    add(src,640);
  }
  eq(height,2100);
  assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
    .replace('<width>',width).replace('<height>',height);
  const whole=await sharp({create:{...raw(width,height),background:ink}}).composite(layers).removeAlpha().raw().toBuffer();
  eq(whole.length,width*height*3);
  const jpg=await sharp(whole,{raw:raw(width,height)}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const pixels=await sharp(jpg).removeAlpha().raw().toBuffer();
  eq(pixels.length,whole.length);keep(name,jpg);
  const p={n,name,width,height,bytes:jpg.length,before:sha(whole),sha:sha(jpg),rgb:sha(pixels),used};
  proof.pictures.push(p);console.log(name,p.bytes,p.sha,p.rgb);
}

const level=f=>{
  for(const eye of f.eyes)near(eye[1],f.head.y,f.tag+' level eyes');
  return f.head.y.toFixed(2)+' m eye height';
};
const pace=f=>{
  const {pace:k,speed}=f.game;
  near(speed,report.cfg.speeds[k],f.tag+' speed');
  return ({still:'Stopped',sneak:'Sneak',walk:'Walk',run:'Run'})[k]+'    /    '+speed.toFixed(0)+' m/s';
};
const travel=f=>{
  const a=visits.left.frames[f.tag.replace(/held$/,'walk')];
  eq(f.game.steps-a.game.steps,report.cfg.hz/4);
  const d=Math.hypot(f.game.x-a.game.x,f.game.z-a.game.z);
  near(d,f.game.speed/4,f.tag+' displacement');
  return d.toFixed(2)+' m in 0.25 s';
};
await page(827,'The view rising on a held right stick in the Quest 3 emulator','right',[
  ['kneel-gone-first','Right stick  /  Crouch',level],
  ['kneel-gone-held','Reconnected, still held',level,true],
  ['kneel-gone-fresh','Release and click again',level]
]);
await page(828,'Sneaking toward the cast and standing up on reconnect in emulated VR','left',[
  ['walk-gone-first','Moving while crouched',pace],
  ['walk-gone-held','Same tilt on reconnect',pace,true],
  ['walk-gone-fresh','Back at the start, new click',level]
]);
await page(829,'Walking and two unintended sprints from the same spot in emulated VR','left',[
  ['run-plain-held','Left stick  /  Normal hold',travel],
  ['run-gone-held','Held across reconnect',travel,true],
  ['run-late-held','Pressed during the menu',travel,true]
]);
await page(830,'The left controller dropping out during a sprint in emulated VR','left',[
  ['active-first','Click to sprint',pace],
  ['active-gap','No left controller',pace],
  ['active-held','Back without a new click',pace,true]
]);
assert(proof.pictures.length>=status.attachments[0]&&proof.pictures.length<=status.attachments[1]);
const saved=Buffer.from(JSON.stringify(proof,null,2)+'\n');
keep('record.json',saved);
eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(saved));
