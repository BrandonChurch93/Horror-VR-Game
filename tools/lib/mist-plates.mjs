// Lead 956. Only label strips are drawn here. Use the complete game
// frames, never raise the exposure or paint over the image. No projection
// of the second eye; both halves come from the recorded XR framebuffer.
// node tools/lib/mist-plates.mjs out/work/witness338.json OUT [read]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {triggered,misty} from './comfort-release.mjs';
import {names} from './mist-route.mjs';
import {decode} from './mist-save.mjs';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const [source,out,mode,...args]=process.argv.slice(2),eq=assert.deepEqual;
const home=resolve('out/work'),cfg=JSON.parse(read('config/showcase.json'));
assert(out&&!args.length&&(!mode||mode==='read'));
for(const p of [source,out])eq(dirname(resolve(p)),home);
const data=read(source),pair=JSON.parse(data);
eq([pair.old,pair.game,pair.tree],[triggered.game,misty.game,misty.tree]);
eq([pair.totals.sessions,pair.totals.eyes,pair.guards.length],[12,24,14]);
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
    const v=pair.visits['new-'+key];
    eq(dirname(resolve(v.dir)),home);
    const b=read(join(v.dir,'session.json.gz'));
    eq(sha(b),v.session);proofs.records[key]=v.session;
    const a=JSON.parse(gunzipSync(b,{maxOutputLength:8e6}));
    eq([a.release,a.served,a.view+'-'+a.kind,a.errors],[misty,misty.js,key,[]]);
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
      const on=t>=33.5&&t<58.75;
      eq([s.t,s.fx.haze,s.mist.visible,s.mist.mask],[t,on,on,1]);
      if(a.view==='stereo')eq(f.gl,[gl(rgb,f.height,0),gl(rgb,f.height,1)]);
      if(tag.endsWith('-fog')){
        const name=tag.split('-')[0],i=names.indexOf(name);
        eq([s.actors[i].slice(0,2),s.beam,s.phase,s.hidden],
          [[name,true],false,a.kind==='hide'?'hidden':'free',a.kind==='hide'?19:-1]);
        const mark=pair.figures.filter(r=>r.view===a.view&&r.kind===a.kind&&r.name===name);
        eq(mark.length,1);assert(mark[0].fog.grid.pass&&mark[0].air.grid.pass);
      }
      if(['alarm','clear'].includes(tag))eq([s.panel[0],s.feed,s.panel[4]],[true,on?0:1,on]);
      if(tag==='fixed')eq([s.tell.colour,s.jobs[0].fixedAt],['#30d060',58.75]);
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
const flat='desktop-main',xr='stereo-main';
{
  const p=page(757,'Floor mist at the climate alarm and after the Workshop repair');
  p.label('Before the alarm','33.25 s   /   Desktop');
  await p.row([flat,'before',33.25]);
  p.label('Four seconds of mist','37.50 s   /   Paintings');
  await p.row([flat,'floor',37.5]);
  p.label('First wisps   /   33.50 s','Back after repair   /   76.25 s',{two:true});
  await p.row([flat,'break',33.5],[flat,'return',76.25]);
  await p.done();
}
{
  const p=page(758,'Paintings before the alarm, in mist and clear again in both emulated eyes');
  p.label('Before the alarm','33.25 s   /   Quest 3 emulator',{h:60});
  await p.row([xr,'before',33.25]);
  p.label('Mist along the floor','37.50 s   /   Both eyes',{h:60});
  await p.row([xr,'floor',37.5]);
  p.label('Back after the repair','76.25 s   /   Second visit',{h:60});
  await p.row(['stereo-return','return',76.25]);
  await p.done();
}
{
  const p=page(759,'Three stand-ins in the mist from the gallery and from hiding with the flashlight off');
  p.label('Flashlight off in the mist','Quest graphics   /   3 m');
  p.label('In the gallery','Inside the confessional',{two:true,bg:ink});
  for(const [i,name] of names.entries()){
    p.label(['Statue','Lamplighter','Listener'][i],'Staged stand-in',{h:66});
    await p.row(['quest-open',name+'-fog',37.5],['quest-hide',name+'-fog',37.5]);
  }
  await p.done();
}
{
  const p=page(760,'Climate warning, Workshop controls and the restored Lobby camera');
  p.label('The feed goes dark','38.00 s   /   Desktop');
  await p.row([flat,'alarm',38]);
  p.label('Reset held   /   56.25 s','Repair complete   /   58.75 s',{two:true});
  await p.row([flat,'half',56.25],[flat,'fixed',58.75]);
  p.label('The Lobby feed returns','60.25 s   /   Camera 1');
  await p.row([flat,'clear',60.25]);
  await p.done();
}
const proof=Buffer.from(JSON.stringify(proofs,null,2)+'\n');
store('record.json',proof);
eq(readdirSync(out).sort(),[...proofs.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(proof));
