// Status 245. Every game view comes from a validated exposure. No redraw
// of the in-game text. The large type outside the pictures is a caption.
// node tools/lib/outage-plates.mjs PAIR LEFT_DIR RIGHT_DIR OUTPUT [read]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {basename,dirname,resolve,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {outage,rung} from './comfort-release.mjs';
import {atBody,sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const [source,left,right,out,mode,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(out&&!extra.length&&(!mode||mode==='read'));
const w=resolve('out/work'),cfg=JSON.parse(read('config/showcase.json'));
for(const name of [source,left,right,out])eq(dirname(resolve(name)),w);
const data=read(source),pair=JSON.parse(data),width=1280,quality=cfg.status.jpgQuality;
eq([pair.old.game,pair.now.game,pair.now.tree,pair.now.js],[rung.game,outage.game,outage.tree,outage.js]);
eq(pair.wait,[[34,35,32,8,80],[34,27,0,0,80]]);
const proofs={match:sha(data),game:pair.now.game,quality,records:{},pictures:[]};
if(!mode)mkdirSync(out);
const store=(f,bytes)=>{
  const path=join(out,f);
  if(mode)assert(bytes.equals(read(path)),f);else write(path,bytes,{flag:'wx'});
};
sharp.cache(false);
const paper='#0c1620',strip='#152737',white='#fff9ed',mint='#9de0d8',old='#f3be91';
const face='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:4e6});
const font=(px,bold)=>['-font',face+(bold?'-Bold':'')+'.ttf','-pointsize',String(px)];
function plate(n,caption,height){
  const images=[],used=[],raw=(width,height)=>({width,height,channels:3});
  let y=0;
  function add(input,x,top,w,h){
    eq(input.length,3*w*h);
    assert(x>=0&&top>=0&&top+h<=height&&x+w<=width);
    images.push({input,left:x,top,raw:raw(w,h)});
  }
  function bar(h,text,aside='',colour=mint,pt=40,bg=strip){
    const opts=['-size',width+'x'+h,'xc:'+bg];
    let budget=width-72;
    for(const [txt,align,fill,px,bold] of [[text,'West',white,pt,true],[aside,'East',colour,32,false]]){
      if(!txt)continue;
      const letters=font(px,bold);
      const [w,t]=mag([...letters,'label:'+txt,'-format','%w %h','info:']).toString().split(' ').map(Number);
      budget-=w;assert(budget>=24&&t<=h-10,txt);
      opts.push(...letters,'-fill',fill,'-gravity',align,'-annotate','+36+0',txt);
    }
    add(mag([...opts,'-depth','8','rgb:-']),0,y,width,h);y+=h;
  }
  async function view(item,h,{box,zoom=1,offset=0,pad=0}={}){
    const {file,hash,identity,...detail}=item,b=read(file);
    eq(sha(b),hash);const img=sharp(b,{failOn:'warning'}).removeAlpha();
    const meta=await img.metadata();
    eq([meta.width,meta.height],[identity.width,identity.height]);
    if(identity.rgb)eq(sha(await img.clone().raw().toBuffer()),identity.rgb);
    if(box)img.extract(box);
    const original=box??identity;
    const W=Math.round(original.width*zoom),H=Math.round(original.height*zoom);
    if(zoom!==1)img.resize(W,H,{fit:'fill'});
    const pixels=await img.raw().toBuffer(),x=offset+Math.floor((width-offset-W)/2);
    const top=y+Math.floor((h-H)/2);
    assert(W<=width-offset-2*pad&&H<=h-2*pad);
    add(pixels,x,top,W,H);
    used.push({file,hash,...detail,box,zoom,x,y:top,w:W,h:H,rgb:sha(pixels)});
    y+=h;
  }
  async function labelRow(text,item,colour){
    const h=156;
    const opts=['-size','278x'+h,'xc:'+paper,...font(36,true),'-gravity','West','-fill',colour,
      '-annotate','+36+0',text,'-depth','8','rgb:-'];
    add(mag(opts),0,y,278,h);
    await view(item,h,{zoom:4,offset:278,pad:8});
  }
  async function finish(){
    eq(y,height);
    assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]&&height<=cfg.status.pictureMaxHeight);
    const bytes=await sharp({create:{width,height,channels:3,background:paper}}).composite(images)
      .jpeg({quality,chromaSubsampling:'4:4:4',mozjpeg:false}).toBuffer();
    const rgb=await sharp(bytes).removeAlpha().raw().toBuffer();
    eq(rgb.length,3*width*height);
    const name=cfg.export.statusPicture.replace('NN',String(n)).replace('<what it shows>',caption)
      .replace('<width>',String(width)).replace('<height>',String(height));
    assert(basename(name)===name&&name.endsWith('.jpg'));
    const sha256=sha(bytes);store(name,bytes);
    proofs.pictures.push({n,name,width,height,used,bytes:bytes.length,sha:sha256,rgb:sha(rgb)});
    console.log(name,bytes.length,sha256);
  }
  return {view,bar,labelRow,finish};
}
const open=(dir,key)=>{
  const path=join(dir,key),b=read(path);
  proofs.records[path]=sha(b);return JSON.parse(gunzipSync(b));
};
function flat(which,label,part,words,time){
  const pin=pair[which],folder=pin.dirs[2],k='record.json.gz';
  const r=open(folder,k),f=r.frames.find(x=>x.name===label),{a,b}=f;
  eq([proofs.records[join(folder,k)],r.game,r.script,r.which,r.complete],[pin.visits[2],pin.game,pin.js,'idle',true]);
  eq([a.rule,a.time,a.clock.steps,b.clock.steps,a.prompt,b.prompt,a.dom[0].text,a.dom[0].inside,a.dom[0].visible],
    [time*4+1,time,r.base+atBody(a.rule),a.clock.steps,words,words,words,true,true]);
  eq([a.point.latch,a.point.lit,a.dark,a.player.flashlight,a.point.focus],[true,time<27,time>=27,false,['switch',13]]);
  eq(pair.pairs[2].photos.find(x=>x.name===label)[which],f.jpg.hash);
  const item=f[part];
  eq(item.key,label+(part==='jpg'?'.jpg':'.words.png'));
  return {file:join(folder,item.key),hash:item.hash,identity:item.box?{...item.box,rgb:item.rgb}:{width,height:720},
    words,time,which,part,rule:a.rule};
}
{
  const s=plate(751,'Security office at the power cut with the old and new keyboard prompts',2000);
  const present='Power out · E: switch off',before='E: light off';
  s.bar(88,'Security office','26.75 s   /   Light on');
  await s.view(flat('now','lastPower','jpg',before,26.75),720);
  s.bar(88,'The breaker trips','27.00 s   /   Power out');
  await s.view(flat('now','trip','jpg',present,27),720);
  s.bar(72,'Switch prompt at 27.00 s','4× detail',mint,33);
  await s.labelRow('Before',flat('old','trip','words',before,27),old);
  await s.labelRow('Now',flat('now','trip','words',present,27),mint);
  await s.finish();
}
{
  const s=plate(752,'Left and right trigger warnings in both eyes of an emulated Quest 3',1960);
  for(const [i,dir] of [left,right].entries()){
    const use=i?'right':'left',hand=i?'Right':'Left',r=open(dir,'visit.json.gz');
    const v=r.views.find(x=>x.label==='trip'),b=r.beats[108];
    eq([r.summary.game,r.summary.tree,r.script,r.name,r.eye,r.use,r.errors,r.blocked,r.failed],
      [outage.game,outage.tree,outage.js,'Meta Quest 3',640,use,[],[],[]]);
    const words='Power out · '+hand+' trigger: switch off';
    eq([v.t,v.rule,v.game.steps,v.words.prompt,v.prompt,v.game.prompt,v.words.at.prompt.fits,b.latch,b.dark,b.lit],
      [27,109,atBody(109),words,words,words,true,true,true,false]);
    const item={file:join(dir,'trip.webp'),hash:v.image.lossless,identity:{width,height:640,rgb:v.image.rgb},
      words,time:v.t,which:use,part:'eyes',rule:v.rule};
    const pixels=await sharp(read(item.file)).removeAlpha().raw().toBuffer();
    eq(v.gl,[gl(pixels,r.eye,0),gl(pixels,r.eye,1)]);
    assert(v.inside.length===2&&v.inside.every(p=>p.whole&&p.ahead));
    s.bar(88,hand+' trigger','Emulated Quest 3   /   27.00 s');
    await s.view(item,640);
    const p=v.inside[0],x=Math.floor(p.across[0]*r.eye),y=Math.floor(p.down[0]*r.eye);
    const box={left:x,top:y,width:Math.ceil(p.across[1]*r.eye)-x,height:Math.ceil(p.down[1]*r.eye)-y};
    const zoom=Math.floor(10*Math.min(1200/box.width,224/box.height))/10;
    assert(zoom>1&&box.left+box.width<=r.eye&&box.top+box.height<=r.eye);
    await s.view({...item,part:'left eye detail'},252,{box,zoom,pad:10});
  }
  await s.finish();
}
const proof=Buffer.from(JSON.stringify(proofs,null,2)+'\n');
store('record.json',proof);
eq(readdirSync(out).sort(),[...proofs.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(proof));
