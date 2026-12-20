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
import {comparison} from './lamp-restart-check.mjs';
import {stop,hit,base,hunt,wake} from './lamp-restart-route.mjs';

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
const pair=(k,when,crop,scale)=>({
  id:'step'+k,left:when+'   /   Restart   ·   '+scale+'×',right:'Fresh game   ·   '+scale+'×',crop,scale
});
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
    const k=Number(id.slice(4)),v=result.rows.find(a=>a.k===k);
    assert(v.visible&&!v.torch&&v.rgb.head.changed>0&&v.motion.screenPx>0);
    eq(v.calls,[1,1]);
    for(const view of [restart,fresh]){
      const f=view.r.frames.find(a=>a.k===base+k);
      const [x0,y0,x1,y1]=f.pose.bounds;
      assert(x0*width>=crop.left&&y0*size>=crop.top&&x1*width<crop.left+crop.width&&y1*size<crop.top+crop.height,
        'both heads must fit the same crop at '+k);
    }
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
// The left-hand panel on each comparison is the real second start on
// the original game. The right is a clean page, not a proposed change.
eq([wake,hunt,stop,hit],[3001,3301,3391,27]);
eq(restart.r.prior.end.result.caughtBy,'lamp');
eq(restart.r.prior.end.result.line,restart.r.start.last);
eq(restart.r.end.result.seed,fresh.r.end.result.seed);
const early={left:574,top:274,width:160,height:144};
const late={left:368,top:348,width:320,height:288};
await page(808,'Lamplighter waking beside the van after a restart and in a fresh game',[
  single('step3061','Night 2   /   One second after waking','Flashlight off   ·   Quest graphics'),
  pair(wake,'At wake',early,4),
  pair(wake+60,'One second later',early,4)
]);
await page(809,'Lamplighter head and bulb during the same chase with the flashlight off',[
  single('step3375','Night 2   /   Loading dock','Flashlight off   ·   Quest graphics'),
  pair(stop-30,'30 steps before the catch',late,2),
  pair(stop-16,'16 steps before the catch',late,2)
]);
await page(810,'Flashlight back on and the second Lamplighter catch at the Loading dock',[
  single('step'+(stop-8),'Night 2   /   Flashlight back on','Stand-in   ·   Quest graphics'),
  single('step'+(stop+hit),'The second catch','At full reach')
]);
const count=proof.pictures.length;
assert(count>=status.attachments[0]&&count<=status.attachments[1]);
const bytes=Buffer.from(JSON.stringify(proof,null,2)+'\n');
archive('record.json',bytes);
eq(readdirSync(out).sort(),[...proof.pictures.map(t=>t.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(bytes));
