// node tools/lib/return-plates.mjs GRIP_REPORT TORCH_REPORT|- OUT [read]
// Native stereo frames, plus explicitly marked grip details. Only the
// enlarged details carry a 4x RGB gain. No geometry substitute.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {mounted,pins} from './comfort-release.mjs';
import {decode} from './mist-save.mjs';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {local} from './inset-saved.mjs';

const [gripReport,torchReport,out,mode,...args]=process.argv.slice(2),eq=assert.deepEqual;
assert(out&&!args.length&&(!mode||mode==='read'));local(out,gripReport);
const data=read(gripReport),grips=JSON.parse(data),cfg=JSON.parse(read('config/showcase.json'));
eq([grips.inputs.game,grips.decision,grips.guards.length],[mounted.game,'HOLD',20]);
const quality=cfg.status.jpgQuality,width=1280;
const proofs={match:sha(data),game:mounted.game,quality,records:{},pictures:[]};
let flash;
if(torchReport!=='-'){
  local(torchReport);const b=read(torchReport);
  flash=JSON.parse(b);eq([flash.old,flash.result],[mounted.game,'verified']);
  proofs.torch=sha(b);proofs.candidate=flash.game;
}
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
    const [kind,hand]=key.split('-'),dip=kind==='dip';
    const v=dip?grips.visits[hand]:flash.visits[key];
    const pin=kind==='new'?pins(flash.game):mounted;
    local(v.dir);
    const b=read(join(v.dir,'session.json.gz'));
    eq(sha(b),v.session);proofs.records[key]=v.session;
    const a=JSON.parse(gunzipSync(b,{maxOutputLength:12e6}));
    eq([a.release,a.served,a.errors,a.hand,a.query.seed],[pin,pin.js,[],hand,dip?54:83]);
    if(dip)eq([a.test,a.view,!!a.hatch],['dip',hand,false]);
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
  const label=(left,right,{h=60,two=false,bg=blue}={})=>{
    const opts=['-size',width+'x'+h,'xc:'+bg];
    if(two){
      type(opts,left,28,584,32,true,white,h);
      type(opts,right,668,584,32,true,mint,h);
    }else{
      type(opts,left,30,745,34,true,white,h);
      type(opts,right,30,456,29,false,mint,h,'East');
    }
    add(mag([...opts,'-depth','8','rgb:-']),0,width,h);height+=h;
  };
  async function row(key,tag){
    const {a,v,cache}=session(key),f=a.frames.find(f=>f.tag===tag);
    assert(f);
    const {raw,width:w,height:h}=f;
    eq([w,h],[width,640]);
    const pixels=await decode(v.dir,a.files,raw,cache);
    eq(sha(pixels),raw);eq(f.gl,[gl(pixels,640,0),gl(pixels,640,1)]);
    const {k,t}=f.state??f;
    if(key.startsWith('dip-')){
      const {xr,job,room,torch}=f.state,mark=v.progress.path.find(v=>v.tag===tag);
      eq([job.code,room,torch,xr.hand,xr.light,xr.real,f.eyes.views],['J9','sculpture',true,a.view,
        a.view==='left'?'right':'left',false,2]);
      eq([k,t,raw],[mark.k,mark.t,v.images[tag].raw]);
      eq([job.worked,xr.held,xr.grab,xr.travel],[0,[mark.held,false],mark.held,[0,0]]);
      const pose=grips.fit[a.view].rows.find(q=>q.k===k);
      eq([mark.downMm,mark.held],{low:[150,true],edge:[199,true],centre:[0,true],let:[0,false]}[tag]);
      if(tag==='edge')assert(pose.temporary.gapMm>0);
    }else{
      const desired={dark:false,waiting:key.startsWith('old-'),after:key.startsWith('new-'),
        wait3:key.startsWith('new-')}[tag];
      assert(typeof desired==='boolean');
      eq([f.which,f.game.torch,f.beam,f.torch.on,f.wish.flashlight,f.rules,f.trigger,f.view],
        [a.hand,desired,desired,desired,desired,desired,1,2]);
      eq(v.images[tag].raw,raw);
    }
    add(pixels,0,w,h);
    used.push({key,tag,k,t,left:0,top:height,w,h,raw,rgb:sha(pixels)});
    height+=h;
  }
  async function details(key){
    const {a,v,cache}=session(key);
    label('199 mm down   /   At centre','Enlarged, 4× brighter');
    for(const [index,tag] of ['edge','centre'].entries()){
      const f=a.frames.find(f=>f.tag===tag),{k,t,xr,job}=f.state;
      const pose=grips.fit[a.view].rows.find(q=>q.k===k);
      eq([xr.hand,xr.grab,xr.held,job.worked,pose.downMm],[a.view,true,[true,false],0,index?0:199]);
      eq([a.size.width,a.size.height,f.raw],[1280,640,v.images[tag].raw]);
      const rgb=await decode(v.dir,a.files,f.raw,cache);
      const crop={left:236,top:216,width:320,height:320};
      const w=640,h=640,left=index*w;
      const pixels=await sharp(rgb,{raw:{...a.size,channels:3}}).extract(crop)
        .resize(w,h,{kernel:'nearest'}).linear(4,0).raw().toBuffer();
      add(pixels,left,w,h);
      used.push({key,tag,k,t,left,top:height,w,h,raw:f.raw,rgb:sha(pixels),crop,gain:4});
    }
    height+=640;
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
  return {row,label,details,done};
}

async function sheet(n,caption,steps){
  const p=page(n,caption);
  for(const [key,tag,left,right] of steps){
    if(tag==='details'){await p.details(key);continue;}
    p.label(left,right);
    await p.row(key,tag);
  }
  await p.done();
}
await sheet(782,'Left glove below the PA handle in emulated VR',[
  ['dip-left','low','Left glove: 150 mm down','Grip still registered'],
  ['dip-left','edge','199 mm below the handle','Door travel: 0°'],
  ['dip-left','details']
]);
await sheet(783,'Right glove returning to the PA handle and letting go in emulated VR',[
  ['dip-right','edge','Right glove: 199 mm down','Grip still registered'],
  ['dip-right','details'],
  ['dip-right','let','Grip released','Both eyes   /   48.50 s']
]);
if(flash){
  await sheet(784,'Flashlight before and after reconnecting the right controller in emulated VR',[
    ['old-right','dark','Right trigger held','Before disconnection'],
    ['old-right','waiting','Old: the light switches on','No new press'],
    ['new-right','waiting','Fixed: the light stays off','Same held trigger']
  ]);
  await sheet(785,'Left trigger held on return and pulled again in emulated VR',[
    ['new-left','waiting','Left trigger held on return','Flashlight off'],
    ['new-left','after','Release, then pull','Flashlight on'],
    ['new-left','wait3','Back with the trigger down','Light stays on']
  ]);
}
const proof=Buffer.from(JSON.stringify(proofs,null,2)+'\n');
store('record.json',proof);
eq(readdirSync(out).sort(),[...proofs.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(proof));
