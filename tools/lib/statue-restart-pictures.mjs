// R474. Full-size screens and two matching crops on one fixed grid.
// No redrawing the scene or normalising the light or the figure's pose.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync,mkdirSync,readdirSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
import {cfg} from './catch-routes.mjs';
import {sha} from './locker-night.mjs';
import {wide} from './report-route.mjs';
import {inspectBuild} from './comfort-release.mjs';
import {comparison} from './statue-restart-check.mjs';
import {marks,hit,base} from './statue-restart-route.mjs';

const [mode,game,shelf,evidence,out,...rest]=process.argv.slice(2);
const eq=assert.deepEqual;
assert(out&&['store','read'].includes(mode));eq(rest,[]);
for(const p of [game,shelf,evidence,out])eq(dirname(resolve(p)),resolve('out/work'));
const {status}=cfg,{jpgQuality:quality,pictureMaxHeight,pictureWidth}=status;
const {width,height:size}=wide;
eq([cfg.project.name,quality,width,size],['Horror VR Game',88,1280,720]);
assert(pictureWidth[0]<=width&&width<=pictureWidth[1]);
sharp.cache(false);sharp.concurrency(1);
const pkg=inspectBuild(game),{result,restart,fresh}=await comparison(pkg,shelf);
pkg.site.clean();
const saved=read(evidence);assert(saved.equals(Buffer.from(JSON.stringify(result,null,2)+'\n')));
const proof={game:result.identity.game,replay:sha(saved),quality,
  records:{restart:restart.record.archive,fresh:fresh.record.archive},pictures:[]};
if(mode==='store')mkdirSync(out);
function archive(name,bytes){
  const dest=join(out,name),f=statfsSync('.');
  assert(f.bavail*f.bsize>2101248*1024+bytes.length+65536);
  if(mode==='store')write(dest,bytes,{flag:'wx',flush:true});
  assert(read(dest).equals(bytes),name);
}

const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2000000});
function band(left,right,h,first){
  const study=(word,pt,bold)=>{
    const args=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
    const [w,y]=mag([...args,'label:'+word,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(y<h-6);return {args,w};
  };
  const l=study(left,first?32:30,true),r=study(right,27,false);
  assert(width-l.w-r.w>75,left+' / '+right);
  const pixels=mag(['-size',width+'x'+h,'xc:'+(first?'#142b37':'#08151e'),'-gravity','West',
    ...l.args,'-fill','#fff7e8','-annotate','+21+0',left,
    ...r.args,'-fill',first?'#ffcc8b':'#a4e4db','-annotate','+'+(width-23-r.w)+'+0',right,'-depth','8','rgb:-']);
  eq(pixels.length,3*h*width);return pixels;
}
function take(key,id){
  const v=key==='restart'?restart:fresh;
  const raw=v.images[id],p=v.r.photos.find(p=>p.name===id);
  const before=id.startsWith('prior'),k=Number(id.slice(before?5:4));
  const f=before?v.r.prior.frames.find(t=>t.offset===k):v.r.frames.find(t=>t.k===base+k);
  eq([p.rgb,f.width,f.height,f.screen.black],[sha(raw),width,size,0]);
  assert(f.synced&&raw.length===width*size*3);
  return {raw,used:{key,id,k,phase:f.phase,body:f.body,t:f.t,step:f.k,source:p.rgb}};
}
const single=(id,left,right)=>({id,left,right});
const pair=(id,left,right)=>({id,left,right,crop:{left:496,top:218,width:80,height:72},scale:8});
async function page(n,title,rows){
  const parts=[],used=[],h=rows.length===2?80:68;
  let height=0;
  for(const {id,left,right,crop,scale} of rows){
    parts.push(band(left,right,h,!height));height+=h;
    const raw={width,height:size,channels:3};
    if(!crop){
      const v=take('restart',id);
      used.push({...v.used,x:0,y:height,width,height:size,crop:null,scale:1});
      parts.push(v.raw);height+=size;continue;
    }
    const w=crop.width*scale,t=crop.height*scale;
    eq(2*w,width);
    const strip=Buffer.alloc(width*t*3);
    const k=Number(id.slice(4)),box=result.rows.find(a=>a.k===k).rgb.box;
    assert(box[0]>=crop.left&&box[1]>=crop.top&&box[2]<=crop.left+crop.width&&box[3]<=crop.top+crop.height);
    for(const [i,key] of ['restart','fresh'].entries()){
      const v=take(key,id);
      const pixels=await sharp(v.raw,{raw}).extract(crop).resize(w,t,{kernel:'nearest'}).raw().toBuffer();
      eq(pixels.length,3*w*t);
      for(let r=0;r<t;r++)pixels.copy(strip,3*(r*width+i*w),3*w*r,3*w*(r+1));
      used.push({...v.used,x:i*w,y:height,width:w,height:t,crop,scale});
    }
    parts.push(strip);height+=t;
  }
  const whole=Buffer.concat(parts);
  assert(height<=pictureMaxHeight);eq(whole.length,width*height*3);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
    .replace('<width>',width).replace('<height>',height);
  const jpg=await sharp(whole,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();
  eq(rgb.length,whole.length);
  archive(name,jpg);
  const item={n,name,width,height,bytes:jpg.length,before:sha(whole),sha:sha(jpg),rgb:sha(rgb),used};
  proof.pictures.push(item);console.log(name,item.bytes,item.sha,item.rgb);
}
const {ready,dark,held,loss}=marks;
const close=loss-15;
eq([hit,ready,dark,held,close],[53,454,544,17701,17836]);
eq(restart.r.prior.end.result.caughtBy,'statue');
eq(restart.r.prior.end.result.line,restart.r.entry.last);
assert(result.rows.find(v=>v.k===held).facts[6]&&!result.rows.find(v=>v.k===close).torch);
await page(803,'Statue catch and night report before pressing Enter again',[
  single('prior'+hit,'Night 1   /   Statue at impact','Stand-in   ·   Quest graphics'),
  single('prior182','Back at the title','Before the second Enter press')
]);
await page(804,'The Statue under the skylight after a catch and in a fresh game',[
  single('step'+dark,'Night 2   /   Sculpture court','Flashlight off   ·   Quest graphics'),
  pair('step'+dark,'After the catch   /   8×','Fresh game   /   8×'),
  pair('step'+ready,'After the catch   /   Light on','Fresh game   /   Light on')
]);
await page(805,'Statue held in the flashlight and closing in after it goes out',[
  single('step'+held,'Night 2   /   Held in the beam','Stand-in   ·   Quest graphics'),
  single('step'+close,'Flashlight off','A quarter second before the catch')
]);
const count=proof.pictures.length;
assert(count>=status.attachments[0]&&count<=status.attachments[1]);
const bytes=Buffer.from(JSON.stringify(proof,null,2)+'\n');
archive('record.json',bytes);
eq(readdirSync(out).sort(),[...proof.pictures.map(t=>t.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(bytes));
