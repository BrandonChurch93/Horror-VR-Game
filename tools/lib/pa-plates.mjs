// Leads 959, 962 and 963. Only label strips are drawn here. Use the complete game
// frames, never raise the exposure or paint over the image. No projection
// of the second eye; both halves come from the recorded XR framebuffer.
// node tools/lib/pa-plates.mjs out/work/witness344.json OUT [read]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {relayed,signalled,swung,mounted} from './comfort-release.mjs';
import {decode} from './mist-save.mjs';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const [source,out,mode,...args]=process.argv.slice(2),eq=assert.deepEqual;
const home=resolve('out/work'),cfg=JSON.parse(read('config/showcase.json'));
assert(out&&!args.length&&(!mode||mode==='read'));
for(const p of [source,out])eq(dirname(resolve(p)),home);
const data=read(source),pair=JSON.parse(data);
const trial=!!pair.model,framePair=!trial&&pair.game===mounted.game;
const [prior,current]=trial?[mounted,mounted]:framePair?[swung,mounted]:[relayed,signalled];
eq([pair.old,pair.game,pair.tree],[trial?undefined:prior.game,current.game,current.tree]);
eq([pair.totals.sessions,pair.totals.pictures,pair.guards.length],trial?[10,7,34]:framePair?[9,7,38]:[8,6,30]);
const quality=cfg.status.jpgQuality,width=1280;
const proofs={match:sha(data),game:pair.game,quality,records:{},pictures:[]};
if(trial)proofs.model=pair.model.source;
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
    const v=pair.visits[key],pin=key.startsWith('old-')?prior:current;
    eq(dirname(resolve(v.dir)),home);
    const b=read(join(v.dir,'session.json.gz'));
    eq(sha(b),v.session);proofs.records[key]=v.session;
    const a=JSON.parse(gunzipSync(b,{maxOutputLength:8e6}));
    eq([a.release,a.served,a.view,a.errors],[pin,pin.js,key==='new-wide'?'quest':key.split('-')[1],[]]);
    if(key==='new-wide')eq([trial||framePair,a.size],[true,{width:1280,height:720}]);
    if(trial){
      const changed=key.startsWith('new-');
      eq(!!a.hatch,changed);
      if(changed)eq(a.hatch.source,proofs.model);
      else eq(v.seat.noLeaf,45);
    }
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
      eq([s.t,s.room,s.job.code,s.torch,s.tablet],[t,'sculpture','J9',true,tag==='clear']);
      const onOak=trial?false:framePair?key.startsWith('old-'):key.startsWith('new-');
      eq(s.piece.matrix[12]>.4,onOak);
      if(trial){
        eq(f.width,w);
        const view=key.slice(4);
        if(a.hatch){
          const item=a.hatch.views.find(x=>x.tag===tag);
          assert(item.seen&&item.held&&item.draws>0);
          eq(item.old,s.xr?false:null);
          assert(Math.abs(item.deg-90*(s.xr?s.xr.travel[0]:Math.min(1,s.job.worked)))<1e-5);
          for(const stream of pair.comparisons[view]){
            const row=stream.current[tag];eq([row.step,row.time,row.deg],[s.k,t,item.deg]);
            eq(row.colour,s.piece.colour);
          }
        }
        if(s.xr){
          eq([a.test,s.xr.hand,s.xr.real],['arc',a.view,false]);
          eq([s.job.worked,s.xr.held],({
            take:[0,[true,false]],swing:[.5,[true,false]],half:[1,[false,false]],
            pull:[1.5,[false,true]],green:[2,[false,false]]
          })[tag]);
        }
        if(!s.xr&&tag==='half')assert(s.message.startsWith('Keep E held'));
      }
      if(framePair){
        eq(v.seat[onOak?'afterExcludingLeaf':'noLeaf'],onOak?0:45);
        eq(f.width,w,'native comparison only');
        if(s.xr){
          eq([a.test,s.xr.hand,s.xr.real],['arc',a.view,false]);
          eq([s.job.worked,s.xr.held],({
            swing:[.5,[true,false]],half:[1,[false,false]],
            pull:[1.5,[false,true]],green:[2,[false,false]]
          })[tag]);
        }else if(tag==='half'){
          eq(s.job.worked,1);assert(s.message.startsWith('Keep E held'));
          const {prompt}=pair.comparisons[key==='new-wide'?'wide':a.view].current[tag];
          assert(prompt.strongRed>0);
          eq(prompt.inBox>0,f.width===640);
        }
      }
      eq([s.piece.actual,s.piece.grips],[[null,null,null],[]]);
      if(s.xr)eq(f.gl,[gl(rgb,f.height,0),gl(rgb,f.height,1)]);
      if(tag==='green'||tag==='clear')eq([s.piece.colour,s.job.worked],['#30d060',2]);
      else eq(s.job.fixedAt,-1);
      if(!trial&&!framePair&&tag==='take')eq([s.xr.real,s.job.worked,a.rest.count],[false,.25,25]);
      if(tag==='pull')eq([s.xr.real,s.xr.held,s.job.worked],[false,[false,true],1.5]);
      if(tag==='clear')eq(s.words.sheet,'Nothing broken right now.');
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
const desk='new-desktop',quest='new-quest',left='new-left',right='new-right';
if(trial){
  const p=page(779,'Game and trial PA hatch with E held on desktop and Quest graphics');
  const both={two:true,h:72};
  p.label('Desktop   /   Game','Trial   /   44.50 s',both);
  await p.row(['old-desktop','red',44.5],[desk,'red',44.5]);
  p.label('Quest graphics   /   Game','Trial   /   46.00 s',both);
  await p.row(['old-quest','half',46],[quest,'half',46]);
  p.label('Trial   /   Holding E','Repaired   /   48.00 s',both);
  await p.row([desk,'half',46],[desk,'green',48]);
  p.label('Trial   /   Holding E at 1280 × 720','Quest graphics   /   46.00 s',{h:72});
  await p.row(['new-wide','half',46]);
  await p.done();
  const l=page(780,'Left glove swinging the temporary door and the trial oak hatch in emulated VR');
  l.label('Game: temporary door','Left glove   /   50.50 s',{h:60});
  await l.row(['old-left','swing',50.5]);
  l.label('Trial: oak hatch halfway','Same swing   /   50.50 s',{h:60});
  await l.row([left,'swing',50.5]);
  l.label('Trial: hatch open','Left glove   /   52.75 s',{h:60});
  await l.row([left,'half',52.75]);
  await l.done();
  const r=page(781,'Right glove pulling the PA plug in the game and the trial hatch in emulated VR');
  r.label('Game: pulling the plug','Right glove   /   53.25 s',{h:60});
  await r.row(['old-right','pull',53.25]);
  r.label('Trial: pulling the plug','Same pull   /   53.25 s',{h:60});
  await r.row([right,'pull',53.25]);
  r.label('Trial: green light on the wall','After release   /   54.75 s',{h:60});
  await r.row([right,'green',54.75]);
  await r.done();
  // An unused control is verified in the paired audit; never pretend it
  // was printed. Keep the sheet inventory limited to actual placements.
  eq(Object.keys(proofs.records).sort(),Object.keys(pair.visits).filter(k=>k!=='old-wide').sort());
}
if(!framePair&&!trial){
  const p=page(767,'PA warning on the oak cupboard before and after, then the clear tablet');
  const both={two:true,h:80};
  p.label('Desktop   /   Before','Now   /   44.50 s',both);
  await p.row(['old-desktop','red',44.5],[desk,'red',44.5]);
  p.label('Quest graphics   /   Before','Now   /   44.50 s',both);
  await p.row(['old-quest','red',44.5],[quest,'red',44.5]);
  p.label('Desktop   /   Dim   44.75 s','Bright again   /   45.00 s',both);
  await p.row([desk,'dim',44.75],[desk,'ready',45]);
  p.label('Repaired   /   48.00 s','Tablet   /   48.50 s',both);
  await p.row([desk,'green',48],[desk,'clear',48.5]);
  await p.done();
}
if(!framePair&&!trial){
  const p=page(768,'PA warning before and after, then a still left grip in both emulated eyes');
  p.label('Before: hidden by the wood','Quest 3 emulator   /   44.50 s',{h:60});
  await p.row(['old-left','red',44.5]);
  p.label('Now: on the upper board','Both eyes   /   44.50 s',{h:60});
  await p.row([left,'red',44.5]);
  p.label('Still grip: 0.25 s counted','Left glove   /   46.50 s',{h:60});
  await p.row([left,'take',46.5]);
  await p.done();
}
if(!framePair&&!trial){
  const p=page(769,'Right glove at the stand-in plug and the green signal in both emulated eyes');
  p.label('Before: no warning in view','Quest 3 emulator   /   45.00 s',{h:60});
  await p.row(['old-right','ready',45]);
  p.label('Pulling the stand-in plug','Right glove   /   47.75 s',{h:60});
  await p.row([right,'pull',47.75]);
  p.label('Green after the repair','Both eyes   /   49.25 s',{h:60});
  await p.row([right,'green',49.25]);
  await p.done();
}
if(framePair){
  const p=page(776,'PA warning on the door and on the wall, with E held at two screen sizes');
  const two={two:true,h:72};
  p.label('Desktop   /   On the door','On the wall   /   44.50 s',two);
  await p.row(['old-desktop','red',44.5],[desk,'red',44.5]);
  p.label('Quest graphics   /   Before','On the wall   /   44.50 s',two);
  await p.row(['old-quest','red',44.5],[quest,'red',44.5]);
  p.label('E held   /   Desktop   640 × 360','Quest graphics   /   640 × 360',two);
  await p.row([desk,'half',46],[quest,'half',46]);
  p.label('E held   /   Quest graphics','1280 × 720   /   46.00 s',{h:72});
  await p.row(['new-wide','half',46]);
  await p.done();
}
if(framePair){
  const p=page(777,'Left glove swinging the PA door before and after the warning moved in emulated VR');
  p.label('Before: light on the door','Quest 3 emulator   /   50.50 s',{h:60});
  await p.row(['old-left','swing',50.5]);
  p.label('Now: light on the wall','Same swing   /   50.50 s',{h:60});
  await p.row([left,'swing',50.5]);
  p.label('Door open, light dim','Left glove   /   52.75 s',{h:60});
  await p.row([left,'half',52.75]);
  await p.done();
}
if(framePair){
  const p=page(778,'Right glove at the PA plug and the green signal after repair in emulated VR');
  p.label('Before: green on the door','Quest 3 emulator   /   54.75 s',{h:60});
  await p.row(['old-right','green',54.75]);
  p.label('Pulling the stand-in plug','Right glove   /   53.25 s',{h:60});
  await p.row([right,'pull',53.25]);
  p.label('Now: green on the wall','Both eyes   /   54.75 s',{h:60});
  await p.row([right,'green',54.75]);
  await p.done();
}
if(!trial)eq(Object.keys(proofs.records).sort(),Object.keys(pair.visits).sort());
const proof=Buffer.from(JSON.stringify(proofs,null,2)+'\n');
store('record.json',proof);
eq(readdirSync(out).sort(),[...proofs.pictures.map(p=>p.name),'record.json'].sort());
console.log('Sheet record SHA-256',sha(proof));
