// Status 247. Only the gutters and the separately labelled replay are
// drawn here. The two eye buffers come from the actual compiled visit.
// node tools/lib/press-plates.mjs out/work/witness337.json OUTPUT [read]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {hinged,triggered} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const [source,out,mode,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(out&&!extra.length&&(!mode||mode==='read'));
const w=resolve('out/work'),cfg=JSON.parse(read('config/showcase.json'));
for(const name of [source,out])eq(dirname(resolve(name)),w);
const data=read(source),pair=JSON.parse(data),width=1280,quality=cfg.status.jpgQuality;
eq([pair.old,pair.game,pair.tree],[hinged.game,triggered.game,triggered.tree]);
eq(pair.pairs.map(p=>p.hand),['left','right']);
const proofs={match:sha(data),game:pair.game,quality,records:{},pictures:[]};
if(!mode)mkdirSync(out);
function store(name,b){
  const path=join(out,name);
  if(mode)assert(read(path).equals(b),name);else write(path,b,{flag:'wx'});
}
function load(key){
  const b=read(join(dirname(source),key));
  eq(sha(b),pair.hashes[key]);proofs.records[key]=sha(b);
  return JSON.parse(gunzipSync(b,{maxOutputLength:4e6}));
}
const trace=['old','new'].map((tag,i)=>{
  const p=load(tag+'Plan337.json.gz');
  eq(p.summary.game,i?triggered.game:hinged.game);
  const rows=p.cases.filter(c=>c.row.gap===1&&c.row.extra);
  eq(rows.map(c=>c.row.hand),['left','right']);
  for(const [j,c] of rows.entries()){
    const r=pair.pairs[j][i?'now':'old'].log[0];
    eq([r.t,r.releasedStep,r.body,r.up,r.extra,r.response],[27.5,1637,!i,1,1,i]);
    eq([c.row.missed,c.row.held.length,c.last.at(-1).events.length],[!i,15,i]);
    eq(c.row.held,Array.from({length:15},(_,k)=>!i||k!==0));
  }
  return rows[0].row.held;
});
sharp.cache(false);
const dark='#09151e',strip='#142837',white='#fff7e9',mint='#9ce1d8',amber='#ffbd88';
const face='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:5e6});
const font=(size,bold)=>['-font',face+(bold?'-Bold':'')+'.ttf','-pointsize',String(size)];
function lettering(opts,text,size,left,top,w,h,colour,bold=false,align='West'){
  const f=font(size,bold);
  const [x,y]=mag([...f,'label:'+text,'-format','%w %h','info:']).toString().split(' ').map(Number);
  assert(x<=w&&y<=h,text+' '+x+' × '+y+' vs '+w+' × '+h);
  opts.push(...f,'-fill',colour,'-gravity',align,'-annotate','+'+left+(top<0?'':'+')+top,text);
}
const block=(h,bg)=>['-size',width+'x'+h,'xc:'+bg];
function page(n,caption){
  const layers=[],used=[];
  let height=0;
  function add(input,h){
    eq(input.length,3*width*h);
    layers.push({input,left:0,top:height,raw:{width,height:h,channels:3}});height+=h;
  }
  const finish=(opts,h)=>add(mag([...opts,'-depth','8','rgb:-']),h);
  function header(main,minor){
    const h=86,opts=block(h,strip);
    lettering(opts,main,39,36,0,694,66,white,true);
    lettering(opts,minor,32,36,0,490,66,mint,false,'East');
    finish(opts,h);
  }
  async function shot(hand,label,box=null){
    const dir='press337-new-'+hand,visit=load(join(dir,'visit.json.gz'));
    eq([visit.summary.game,visit.script,visit.use,visit.eye],[triggered.game,triggered.js,hand,640]);
    const v=visit.views.find(x=>x.label===label),i=v.game.steps,beat=visit.beats[v.rule-1];
    const sample=pair.pairs.find(p=>p.hand===hand).now.images[label];
    eq([v.room,v.game.torch,v.dark,v.t,beat.sw,i,v.image.rgb],
      ['office',hand==='right',label!=='before',{before:26.75,click:27.5,beam:30.25,return:32.25}[label],
        label==='click'?13:-1,sample.step,sample.raw]);
    if(label==='click')eq(beat.events,[{type:'click',room:'office',why:'breaker'}]);
    const name=join(dir,label+'.webp'),file=join(dirname(source),name),bytes=read(file),hash=sha(bytes);
    eq([hash,v.image.lossless],[pair.hashes[name],hash]);
    const im=sharp(bytes,{failOn:'warning'}).removeAlpha(),pixels=await im.clone().raw().toBuffer();
    eq(sha(pixels),v.image.rgb);eq(v.gl,[gl(pixels,640,0),gl(pixels,640,1)]);
    const zoom=box?2:1,h=box?box.height*zoom:640,y=height;
    if(box)assert(box.left+box.width<=640&&box.width*zoom===width);
    const rgb=box?await im.extract(box).resize(width,h,{fit:'fill'}).raw().toBuffer():pixels;
    add(rgb,h);used.push({hand,label,file,hash,step:i,t:v.t,y,box,zoom,h,rgb:sha(rgb)});
  }
  function diagram(){
    const h=370,opts=block(h,dark);
    lettering(opts,'Trigger replay',39,36,-128,476,60,white,true);
    lettering(opts,'Same result with either hand',33,36,-128,698,56,mint,false,'East');
    for(const [i,values] of trace.entries()){
      const middle=143+i*80,colour=i?mint:amber;
      lettering(opts,i?'Now':'Before',36,36,middle-h/2,160,58,white,true);
      lettering(opts,i?'1 click':'Missed',36,36,middle-h/2,210,58,colour,true,'East');
      for(const [j,on] of values.entries()){
        const x=227+55*j;
        opts.push('-gravity','NorthWest','-stroke',colour,'-strokewidth','3','-fill',on?colour:dark,
          '-draw','rectangle '+x+','+(middle-20)+' '+(x+39)+','+(middle+20),'-stroke','none');
      }
    }
    lettering(opts,'Each box is one game step. The empty box is the release.',34,36,126,1208,58,white);
    finish(opts,h);
  }
  async function done(){
    assert(cfg.status.pictureWidth[0]<=width&&width<=cfg.status.pictureWidth[1]&&height<=cfg.status.pictureMaxHeight);
    const bytes=await sharp({create:{width,height,channels:3,background:dark}}).composite(layers)
      .jpeg({quality,chromaSubsampling:'4:4:4',mozjpeg:false}).toBuffer();
    const rgb=await sharp(bytes).removeAlpha().raw().toBuffer();eq(rgb.length,3*width*height);
    const name=cfg.export.statusPicture.replace('NN',String(n)).replace('<what it shows>',caption)
      .replace('<width>',String(width)).replace('<height>',String(height));
    assert(basename(name)===name&&name.endsWith('.jpg'));store(name,bytes);
    proofs.pictures.push({n,name,width,height,used,bytes:bytes.length,sha:sha(bytes),rgb:sha(rgb)});
    console.log(name,bytes.length,sha(bytes));
  }
  return {header,shot,diagram,done};
}
{
  const p=page(755,'Office switch at the second pull with the old and new trigger replay');
  p.header('Before the power cut','26.75 s   /   Quest 3 emulator');
  await p.shot('left','before');
  p.header('The second pull registers','27.50 s   /   Left trigger');
  await p.shot('left','click');
  p.diagram();await p.done();
}
{
  const p=page(756,'Flashlight on the dead switch and a turn toward the Sculpture court');
  p.header('The breaker is still out','30.25 s   /   Quest 3 emulator');
  await p.shot('right','beam');
  p.header('Turning back by stick','32.25 s   /   Both eyes');
  await p.shot('right','return');
  p.header('Sculpture court doorway','Left eye   /   2× detail');
  await p.shot('right','return',{left:0,top:220,width:640,height:236});
  await p.done();
}
const proof=Buffer.from(JSON.stringify(proofs,null,2)+'\n');
store('record.json',proof);
eq(readdirSync(out).sort(),[...proofs.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(proof));
