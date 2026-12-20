// R477. Matched samples from the game and the trial. Each image row
// is a complete pair of native eye buffers; the labels are separate.
// node tools/lib/stick-sheets.mjs store|read OLD PREFIX REPORT NEW PREFIX REPORT PAIRED DEST
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';
import {pair} from './stick-pair.mjs';
import {near} from './stick-read.mjs';

const [mode,base,prefix,was,test,next,now,record,out,...extra]=process.argv.slice(2);
const eq=assert.deepEqual;
assert(['store','read'].includes(mode)&&!extra.length);
local(record,out);
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg;
const width=1280,quality=status.jpgQuality,raw=(w,h)=>({width:w,height:h,channels:3});
sharp.cache(false);sharp.concurrency(1);
const {old,current,report}=await pair(base,prefix,was,test,next,now);
receipt('read',record,report,'R477 paired SHA-256');
const visits={};
for(const [key,set] of [['game',old],['trial',current]]){
  for(const [light,v] of Object.entries(set.visits))visits[key+'-'+light]=v;
}
const proof={games:report.games,reports:[...report.reports,sha(read(record))],quality,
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

async function page(n,title,hand,rows){
  const used=[],layers=[];
  const add=(input,h)=>{
    eq(input.length,width*h*3);
    layers.push({input,raw:raw(width,h),left:0,top:height});height+=h;
  };
  let height=0;
  for(const [which,tag,label,measure] of rows){
    const id=which+'-'+hand,v=visits[id],warn=which==='game';
    const left=(warn?'Game':'Trial')+'   /   '+label;
    const f=v.frames[tag],src=v.rgb(tag);
    eq(sha(src),f.raw);eq([f.width,f.height,f.phase],[width,640,'night']);
    const right=measure(f,v);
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
  const {eye,crouch}=current.report.cfg;
  near(f.head.y,f.game.crouch?crouch:eye,f.tag+' settled view');
  return (f.game.crouch?'Crouching':'Standing')+'   /   '+f.head.y.toFixed(2)+' m';
};
const pace=f=>{
  const {pace:k,speed}=f.game;
  near(speed,current.report.cfg.speeds[k],f.tag+' speed');
  return ({still:'Stopped',sneak:'Sneak',walk:'Walk',run:'Run'})[k]+'   /   '+speed.toFixed(0)+' m/s';
};
const travel=from=>(f,v)=>{
  const a=v.frames[from],ticks=f.game.steps-a.game.steps;
  eq(ticks,current.report.cfg.hz/4);
  const d=Math.hypot(f.game.x-a.game.x,f.game.z-a.game.z);
  near(d,f.game.speed/4,f.tag+' feet');
  const name={sneak:'Sneak',walk:'Walk',run:'Sprint'}[f.game.pace];assert(name);
  return name+'   /   '+d.toFixed(2)+' m in 0.25 s';
};
await page(831,'Staying crouched on reconnect and standing on the next click in emulated VR','right',[
  ['game','kneel-gone-held','Right stick still held',level],
  ['trial','kneel-gone-held','Same held click',level],
  ['trial','kneel-gone-fresh','Release and click again',level]
]);
await page(832,'Walking or sneaking toward the cast with the same stick tilt in emulated VR','left',[
  ['trial','walk-gone-first','Before the dropout',level],
  ['game','walk-gone-held','Held on return',travel('walk-gone-first')],
  ['trial','walk-gone-held','Same forward tilt',travel('walk-gone-first')]
]);
await page(833,'Walking on reconnect and sprinting on a fresh left stick click in emulated VR','right',[
  ['game','run-gone-held','Left stick still held',travel('run-gone-walk')],
  ['trial','run-gone-held','Same held click',travel('run-gone-walk')],
  ['trial','run-gone-fresh','Release and click again',travel('run-gone-release')]
]);
await page(834,'The missing left controller and the approach to the hiding crate in emulated VR','left',[
  ['trial','active-gap','Left controller lost',pace],
  ['game','active-held','Back with stick down',travel('active-gap')],
  ['trial','active-held','Same return',travel('active-gap')]
]);
assert(proof.pictures.length>=status.attachments[0]&&proof.pictures.length<=status.attachments[1]);
const saved=Buffer.from(JSON.stringify(proof,null,2)+'\n');
keep('record.json',saved);
eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(saved));
