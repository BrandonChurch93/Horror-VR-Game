// R477 release: title, tablet and flashlight on the corrected stick build.
// Native stereo images only, with captions outside the two eye buffers.
// node tools/lib/stick-release-sheets.mjs store|read RUN REPORT OUT
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {local} from './inset-saved.mjs';
import {inspectBuild,heldReturn,stickReturn} from './comfort-release.mjs';
import {readOne} from './held-audit.mjs';
import {observe} from './torch-check.mjs';

const [mode,run,record,out,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(['store','read'].includes(mode)&&/^\d+$/.test(run)&&!extra.length);
local(record,out);
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg;
const width=1280,quality=status.jpgQuality,raw=(w,h)=>({width:w,height:h,channels:3});
sharp.cache(false);sharp.concurrency(1);
const w='out/work/',report=JSON.parse(read(record)),prefix=w+'held'+run+'-262';
const savedHeld=JSON.parse(read(prefix+'.json'));
eq(report.games,[heldReturn.game,stickReturn.game]);
eq(report.perBuild,{sessions:15,frames:452,requests:1815,rgb:128,signatures:14});
eq(savedHeld.release,stickReturn);eq(savedHeld.result,'corrected on these routes');
const pkg=inspectBuild(w+'trial361'),visits={};
try{
  eq(pkg.summary.game,stickReturn.game);
  for(const [hand,kind] of [['right','opposite'],['left','play']]){
    const tag=hand+(kind==='play'?'':'-'+kind),key='held-'+tag;
    const v=visits[key]=await readOne(pkg,prefix,hand,kind);
    eq(v.meta.session,report.pairs[key].trial);eq(v.meta.session,savedHeld.records[tag].session);
  }
  for(const hand of ['left','right']){
    const key='torch-'+hand;
    const v=await observe(w+'torch'+run+'-262-'+hand,hand,false,pkg,stickReturn);
    eq(v.meta.session,report.pairs[key].trial);
    const frames=Object.fromEntries(v.a.frames.map(f=>[f.tag,f]));
    visits[key]={...v,frames,rgb:tag=>v.cache.get(frames[tag].raw)};
  }
}finally{pkg.site.clean();}
for(const [key,{a,meta}] of Object.entries(visits)){
  eq([a.version,a.card,a.release,a.served,a.errors],[report.version,report.card,stickReturn,stickReturn.js,[]]);
  eq([a.frames.length,a.requests.length],[report.pairs[key].frames,report.pairs[key].requests]);
  assert(meta.session!==report.pairs[key].control);
}
const proof={games:report.games,reports:[sha(read(prefix+'.json')),sha(read(record))],quality,
  archives:Object.fromEntries(Object.entries(visits).map(([s,v])=>[s,v.meta.session])),pictures:[]};
if(mode==='store')mkdirSync(out);
function keep(name,b){
  const file=join(out,name),f=statfsSync('.');
  assert(f.bavail*f.bsize>2101248*1024+b.length+65536);
  if(mode==='store')write(file,b,{flag:'wx',flush:true});
  assert(read(file).equals(b),name);
}
const paper='#fff7e8',mint='#a7e5dc',ink='#08151e',blue='#142b37';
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

async function page(n,title,rows){
  const used=[],layers=[];
  const add=(input,h)=>{
    eq(input.length,width*h*3);
    layers.push({input,raw:raw(width,h),left:0,top:height});height+=h;
  };
  let height=0;
  for(const [id,tag,left,right] of rows){
    const v=visits[id],f=v.frames[tag],src=v.rgb(tag);
    eq([sha(src),f.width,f.height],[f.raw,width,640]);
    add(bar(left,right,mint,!height),60);
    used.push({id,tag,frame:f.frame,k:f.k,steps:f.game.steps,raw:f.raw,
      crop:null,left:0,top:height,w:width,h:640,rgb:sha(src),labels:[left,right]});
    add(src,640);
  }
  eq(height,700*rows.length);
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

const start='held-right-opposite',cam='held-left',t=visits[start].frames,m=visits[cam].frames;
eq(['select','held','confirm'].map(k=>[t[k].settings.shown,t[k].settings.active,t[k].night,t[k].game.steps]),
  [[true,'snap',0,0],[false,'snap',0,0],[false,'snap',1,60]]);
eq([t.blur.visibility.now,t.again.visibility.now,t.return.visibility.now],['visible-blurred','visible-blurred','visible']);
eq(['select','return','held','release','pull','confirm'].map(k=>t[k].pads.right[0]),[1,1,1,0,1,0]);
eq([t.held.phase,t.release.k,t.pull.k,t.pull.phase,t.confirm.game.torch],['title',t.held.k,t.held.k+1,'night',true]);
await page(835,'Right trigger in Settings and a deliberate new start in emulated VR',[
  [start,'select','Right trigger in Settings','Snap turn selected'],
  [start,'held','Still held after the menu','Title screen'],
  [start,'confirm','Release and pull again','Night 1']
]);
const tab=['first','gap','back','wait','lift','fresh','end'].map(s=>m['tab-menu-'+s]);
eq(tab.map(f=>f.pads.right?.[1]??null),[1,null,1,1,0,1,0]);
eq(tab.map(f=>f.game.tablet),[true,true,true,true,true,false,false]);
eq([tab[1].visibility.now,tab[2].visibility.now],['visible-blurred','visible']);
for(const i of [0,2,3])eq([tab[i].tab.tile,tab[i].tab.visible,tab[i].tab.words.camera],[4,true,4]);
eq([tab[6].tab.tile,tab[6].tab.visible,tab[6].game.tablet],[null,false,false]);
await page(836,'Camera 4 through the headset menu and a fresh press of A in emulated VR',[
  [cam,'tab-menu-first','Press A on the right controller','Camera 4'],
  [cam,'tab-menu-wait','Hold A through the headset menu','Feed stays up'],
  [cam,'tab-menu-end','Release A and press again','Tablet lowered']
]);
for(const side of ['left','right']){
  const v=visits['torch-'+side].frames;
  const cases=['dark','missing','back','waiting','up','new','after'].map(s=>v[s]);
  eq(cases.map(f=>f.trigger),[1,null,1,1,0,1,1]);
  eq(cases.map(f=>f.beam),[false,false,false,false,false,true,true]);
  eq(v.waiting.raw,v.dark.raw);assert.notEqual(v.after.raw,v.waiting.raw);
  eq(v.waiting.k,v.up.k);eq(v.new.k,v.up.k+1);
}
await page(837,'Flashlight after reconnecting and after a new pull with either hand in emulated VR',[
  ['torch-right','waiting','Right trigger held on return','Light stays off'],
  ['torch-right','after','Release and pull again','Right light on'],
  ['torch-left','after','Same test with the left hand','Left light on']
]);
assert(proof.pictures.length>=status.attachments[0]&&proof.pictures.length<=status.attachments[1]);
const saved=Buffer.from(JSON.stringify(proof,null,2)+'\n');
keep('record.json',saved);
eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(saved));
