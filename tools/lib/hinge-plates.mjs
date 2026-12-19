// Lead 954. Contact sheets of unmodified stereo captures. Every annotation
// is in a separate strip; the close-ups are the corresponding left eye.
// node tools/lib/hinge-plates.mjs PAIR_DIR/witness336.json OUTPUT [read]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {hinged,outage} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const [source,out,mode,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(out&&!extra.length&&(!mode||mode==='read'));
const w=resolve('out/work'),cfg=JSON.parse(read('config/showcase.json'));
for(const name of [source,out])eq(dirname(resolve(name)),w);
const data=read(source),pair=JSON.parse(data),width=1280,quality=cfg.status.jpgQuality;
eq([pair.old,pair.game,pair.tree],[outage.game,hinged.game,hinged.tree]);
eq(pair.pairs.map(p=>p.hand),['left','right']);
const proofs={match:sha(data),game:pair.game,quality,records:{},pictures:[]};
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
  async function view(item,h,{box,zoom=1,column=null}={}){
    const {file,hash,identity,...detail}=item,b=read(file);
    eq(sha(b),hash);const img=sharp(b,{failOn:'warning'}).removeAlpha();
    const meta=await img.metadata();
    eq([meta.width,meta.height],[identity.width,identity.height]);
    if(identity.rgb)eq(sha(await img.clone().raw().toBuffer()),identity.rgb);
    if(box)img.extract(box);
    const original=box??identity;
    const W=Math.round(original.width*zoom),H=Math.round(original.height*zoom);
    if(zoom!==1)img.resize(W,H,{fit:'fill'});
    const pixels=await img.raw().toBuffer(),x=column===null?0:column*width/2;
    const top=y+Math.floor((h-H)/2);
    eq(W,column===null?width:width/2);eq(H,h);
    add(pixels,x,top,W,H);
    used.push({file,hash,...detail,box,zoom,x,y:top,w:W,h:H,rgb:sha(pixels)});
    if(column!==0)y+=h;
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
  return {view,bar,finish};
}
async function picture(version,hand,label){
  const folder=join(version+'Eyes336','hinge-'+hand);
  const key=join(folder,'visit.json'),bytes=read(join(dirname(source),key));
  eq(sha(bytes),pair.hashes[key]);proofs.records[key]=sha(bytes);
  const visit=JSON.parse(bytes),oldBuild=version==='old',release=oldBuild?outage:hinged;
  eq([visit.identity.game,visit.served,visit.eye,visit.test.hand,visit.test.code,visit.start.eyes],
    [release.game,release.js,640,hand,'H22',2]);
  const row=pair.pairs.find(p=>p.hand===hand),images=oldBuild?row.old:row.now;
  const v=visit.views.find(x=>x.label===label),q=visit.trace.find(x=>x.label===label);
  eq(images.find(x=>x[0]===label),[label,v.step,v.stored,v.rgb]);
  eq([v.step,v.prompt,v.rig,q.room,q.gloves,q.trigger],[q.step,q.prompt,q.rig,'office','on',false]);
  if(['recatch','draw-back'].includes(label)){
    eq([q.edge.held,q.use,q.grab,q.phase],[!oldBuild,false,true,'free']);
    if(label==='draw-back')eq(Math.round(q.edge.d*1000),oldBuild?165:80);
  }else if(label==='in-cross'){
    eq([q.edge.held,q.grab,q.use,q.edge.d,q.edge.spent,q.edge.mode],[true,true,true,.2,true,'in']);
  }else{
    eq([q.code,q.phase,q.torch,q.shell,q.cut,q.use],['H22','hidden',false,true,0,false]);
    if(label==='out-short-by-mm')eq([q.edge.mode,q.grab,q.edge.held,Math.round(1000*q.edge.d)],['out',true,true,149]);
  }
  const file=join(dirname(source),folder,label+'.png'),png=read(file),rgb=await sharp(png).raw().toBuffer();
  eq(sha(png),v.stored);eq(sha(rgb),v.rgb);eq(v.gl,[gl(rgb,640,0),gl(rgb,640,1)]);
  return {file,hash:v.stored,identity:{width,height:640,rgb:v.rgb},version,hand,label,step:v.step};
}
{
  const s=plate(753,'Catching the swinging office locker handle with the left grip before and now',2058);
  s.bar(88,'Before: the grip misses','Office locker   /   Left hand',old);
  await s.view(await picture('old','left','recatch'),640);
  s.bar(88,'Now: the grip catches','Same squeeze   /   12 cm away');
  await s.view(await picture('new','left','recatch'),640);
  s.bar(72,'One step later','Left eye   /   2× detail',mint,36);
  const box={left:196,top:263,width:320,height:225};
  for(const [column,key] of ['old','new'].entries())
    await s.view(await picture(key,'left','draw-back'),450,{box,zoom:2,column});
  s.bar(80,'Before: 165 mm open','Now: 80 mm open',mint,34);
  await s.finish();
}
{
  const s=plate(754,'Pulling the locker open and starting to push out with the right hand in emulated VR',2100);
  s.bar(60,'Right hand: 200 mm pull','Quest 3 emulator',mint,37);
  await s.view(await picture('new','right','in-cross'),640);
  s.bar(60,'Inside the locker','Flashlight off',mint,37);
  await s.view(await picture('new','right','in-settle'),640);
  s.bar(60,'Pushing the door out','149 mm   /   Still hidden',mint,37);
  await s.view(await picture('new','right','out-short-by-mm'),640);
  await s.finish();
}
const proof=Buffer.from(JSON.stringify(proofs,null,2)+'\n');
store('record.json',proof);
eq(readdirSync(out).sort(),[...proofs.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(proof));
