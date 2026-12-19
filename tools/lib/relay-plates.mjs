// Lead 958. Only label strips are drawn here. Use the complete game
// frames, never raise the exposure or paint over the image. No projection
// of the second eye; both halves come from the recorded XR framebuffer.
// node tools/lib/relay-plates.mjs out/work/witness340.json OUT [read]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {cased,relayed} from './comfort-release.mjs';
import {decode} from './mist-save.mjs';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const [source,out,mode,...args]=process.argv.slice(2),eq=assert.deepEqual;
const home=resolve('out/work'),cfg=JSON.parse(read('config/showcase.json'));
assert(out&&!args.length&&(!mode||mode==='read'));
for(const p of [source,out])eq(dirname(resolve(p)),home);
const data=read(source),pair=JSON.parse(data);
eq([pair.old,pair.game,pair.tree],[cased.game,relayed.game,relayed.tree]);
eq([pair.totals.sessions,pair.totals.pictures,pair.guards.length],[6,4,59]);
const quality=cfg.status.jpgQuality;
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
    const v=pair.visits[key],pin=key.startsWith('old-')?cased:relayed;
    eq(dirname(resolve(v.dir)),home);
    const b=read(join(v.dir,'session.json.gz'));
    eq(sha(b),v.session);proofs.records[key]=v.session;
    const a=JSON.parse(gunzipSync(b,{maxOutputLength:8e6}));
    eq([a.release,a.served,a.kind,a.hand,a.errors],[pin,pin.js,v.kind,v.hand,[]]);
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
function page(n,caption,width=1280){
  const layers=[],used=[];
  let height=0;
  const add=(input,left,w,h)=>{
    eq(input.length,3*w*h);
    layers.push({input,left,top:height,raw:{width:w,height:h,channels:3}});
  };
  const label=(left,right,{h=84,two=false,bg=blue}={})=>{
    const opts=['-size',width+'x'+h,'xc:'+bg];
    if(two){
      type(opts,left,32,width/2-58,39,true,white,h);
      type(opts,right,width/2+32,width/2-58,39,true,mint,h);
    }else{
      type(opts,left,30,width-520,h<=62?34:38,true,white,h);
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
      const original=key.startsWith('old-'),pulled=tag==='on',beam=original||pulled;
      eq([a.query.seed,s.k,s.t,s.room,s.jobs[0].code,s.fx.haze,s.panel[0]],
        [83,pulled?2266:2251,t,'paintings','J3',true,false]);
      eq([s.phase,s.torch,s.beam,s.spot.on,f.eyes.trigger,f.eyes.views,f.eyes.veil.dark],
        [v.kind==='hide'?'hidden':'free',beam,beam,+beam,+pulled,2,0]);
      eq(f.gl,[gl(rgb,f.height,0),gl(rgb,f.height,1)]);
      eq(v.hand,n===766?'left':'right');
      if(!original&&!pulled&&v.hand==='right')eq(raw,pair.pictures[key].manual);
      if(original)eq(a.history.inputs,[]);
      else eq(a.history.inputs[0],['trigger',v.hand,1,2251,true]);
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
for(const [n,kind,where,name] of [
  [764,'open','In the gallery','Paintings gallery on VR entry before and after, then one right trigger pull'],
  [765,'hide','Inside the confessional','Hiding in the confessional before and after VR entry was fixed, then one pull']
]){
  const p=page(n,name);
  p.label(where+'   /   Before','Quest 3 emulator   /   37.50 s',{h:60});
  await p.row(['old-'+kind,'settled',37.5]);
  p.label('Now: no pull, no beam','Both eyes   /   37.50 s',{h:60});
  await p.row(['right-'+kind,'settled',37.5]);
  p.label('One right trigger pull','Both eyes   /   37.75 s',{h:60});
  await p.row(['right-'+kind,'on',37.75]);
  await p.done();
}
{
  const p=page(766,'Left flashlight hand in both emulated eyes at entry and after one pull',1600);
  p.label('Flashlight in the left hand','Quest 3 emulator',{h:80});
  for(const [kind,where] of [['open','Gallery'],['hide','Confessional']]){
    p.label(where+'   /   No pull',where+'   /   One pull',{two:true,h:80,bg:ink});
    await p.row(['left-'+kind,'settled',37.5],['left-'+kind,'on',37.75]);
  }
  await p.done();
}
const proof=Buffer.from(JSON.stringify(proofs,null,2)+'\n');
store('record.json',proof);
eq(readdirSync(out).sort(),[...proofs.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(proof));
