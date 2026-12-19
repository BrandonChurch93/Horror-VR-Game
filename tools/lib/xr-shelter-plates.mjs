// Lead 942. Use the original per-eye buffers. The only enlargement is
// integer pixel repetition in the handle detail. No exposure change.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {eye} from './xr-shelter-screen.mjs';
import {recorded} from './xr-shelter-rendered.mjs';
import {loadNight} from './xr-shelter-stick.mjs';
import {audit} from './xr-shelter-check.mjs';
import {checkInputs} from './xr-shelter-inputs.mjs';

const [game,walk,matrix,stream,visits,report,out,mode,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,parse=file=>JSON.parse(read(file));
assert(out&&!extra.length&&['--make','--read'].includes(mode));
eq(existsSync(out),mode==='--read');
const config=parse('config/showcase.json'),status=config.status,W=eye*2;
eq([eye,status.jpgQuality],[640,88]);
const {tests}=parse(report),raw=parse(matrix),inputs=checkInputs(raw,read(stream));
const book={version:1,receipts:sha(read(report)),streams:inputs.streams,mesh:inputs.geometry,
  matrix:inputs.matrix,quality:status.jpgQuality,pictures:[]};
const lab=await loadNight(game,walk),pages={};
try{
  const auditResult=audit(lab,raw);
  eq([auditResult.measured,auditResult.falseEntries,auditResult.handRequired],[inputs.matrix,38,false]);
  eq([inputs.hinges,inputs.affected.length,inputs.falseBarRejected],[72,12,true]);
  eq(tests.map(t=>t.key),['locker-picture','locker-stick','curtain-picture','curtain-stick']);
  for(const t of tests){
    const p=await recorded(lab,visits,t.key);
    eq(p.result,t);pages[t.key]=p;
  }
}finally{await lab.close();}
const ink='#0e1922',band='#1a2d38',white='#faf6eb',mint='#9ee1d5',gold='#ffcc88',muted='#c6d7df';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2e6});
const shape=(width,height)=>({width,height,channels:3});
const files=new Map();

function sheet(){
  const layers=[],regions=[],captions=[];
  let y=0;
  function layer(input,width,height,left=0){
    assert(input.length===width*height*3&&left>=0&&left+width<=W);
    layers.push({top:y,left,raw:shape(width,height),input});
  }
  function line(height,bg,labels){
    const cmd=['-size',W+'x'+height,'xc:'+bg];
    let edge=0;
    for(const [text,pt,color,at,bold=true] of labels){
      const style=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
      const [w,h]=mag([...style,'label:'+text,'-format','%w %h','info:']).toString().split(' ').map(Number);
      const left=at==='left'?36:at==='right'?W-36-w:Math.floor(W*at-w/2);
      assert(left>=edge+22&&left+w<=W-22&&h<=height-10,text+' '+[w,h,left,edge]);
      cmd.push(...style,'-gravity','West','-fill',color,'-annotate','+'+left+'+0',text);
      edge=left+w;
    }
    captions.push([y,height,labels.map(v=>v[0])]);
    layer(mag([...cmd,'-depth','8','rgb:-']),W,height);y+=height;
  }
  const header=(title,sub)=>line(102,ink,[[title,47,white,'left'],[sub,31,mint,'right',false]]);
  const row=(label,value,color=mint)=>line(76,band,[[label,34,white,'left'],[value,32,color,'right']]);
  const note=label=>line(86,ink,[[label,30,muted,.5,false]]);
  function area(key,tag,x,top,width,height,left,scale=1){
    const {pixels,s}=pages[key],b=pixels.get(tag),f=s.views.find(v=>v.label===tag);
    eq(sha(b),f.rgb);
    assert(x>=0&&x+width<=W&&top>=0&&top+height<=eye);
    assert(scale===1||scale===2);
    const buf=Buffer.alloc(width*height*scale*scale*3);
    if(scale===1){
      for(let j=0;j<height;j++){
        const offset=3*((top+j)*W+x);
        eq(b.copy(buf,j*width*3,offset,offset+3*width),3*width);
      }
    }else{
      for(let j=0;j<height*2;j++)for(let i=0;i<width*2;i++){
        const off=3*(W*(top+(j>>1))+x+(i>>1)),to=3*(2*width*j+i);
        buf[to]=b[off];buf[to+1]=b[off+1];buf[to+2]=b[off+2];
      }
    }
    regions.push({key,tag,step:f.step,rgb:f.rgb,png:f.stored,crop:[x,top,width,height],
      place:[left,y],scale,placed:sha(buf)});
    layer(buf,width*scale,height*scale,left);
  }
  function stereo(key,tag){
    const h=524;
    area(key,tag,0,74,W,h,0);y+=h;
  }
  function detail(key,tag){
    for(const a of [0,eye])area(key,tag,a+160,263,320,276,a,2);
    y+=552;
  }
  function pair(tag,top){
    const h=520;
    area('locker-picture',tag,2,top,636,h,0);
    area('curtain-picture',tag,2,top,636,h,644);
    y+=h;
  }
  async function finish(subject,description){
    const n=714+files.size,[min,max]=status.pictureWidth;
    assert(W>=min&&W<=max&&y<=status.pictureMaxHeight);
    const name=config.export.statusPicture.replace('NN',n).replace('<what it shows>',subject)
      .replace('<width>',W).replace('<height>',y);
    assert(!files.has(name)&&!name.includes('/')&&Buffer.byteLength(name)<240);
    const before=await sharp({create:{...shape(W,y),background:ink}}).composite(layers).removeAlpha().raw().toBuffer();
    eq(before.length,W*y*3);
    // Independently re-open every crop on the unencoded montage.
    for(const v of regions){
      const [left,top]=v.place,width=v.crop[2]*v.scale,height=v.crop[3]*v.scale;
      eq(sha(await sharp(before,{raw:shape(W,y)}).extract({left,top,width,height}).raw().toBuffer()),v.placed);
    }
    const b=await sharp(before,{raw:shape(W,y)}).jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const im=sharp(b,{failOn:'warning'}),m=await im.metadata(),rgb=await im.raw().toBuffer();
    eq([m.format,m.width,m.height,m.chromaSubsampling,m.channels],['jpeg',W,y,'4:4:4',3]);
    book.pictures.push({n,name,width:W,height:y,description,sha:sha(b),rgb:sha(rgb),bytes:b.length,regions,captions});
    files.set(name,b);
  }
  return {header,row,line,note,stereo,detail,pair,finish};
}

for(const place of ['locker','curtain']){
  const moving=place+'-picture',fixed=place+'-stick',a=pages[moving],b=pages[fixed];
  const [arm,exit]=a.result.actions,[stick]=b.result.actions;
  const door=place==='locker',side=door?'Left':'Right',title=door?'Office locker':'Gallery curtain';
  eq([arm.handMm,arm.walkMm,stick.handMm,exit.handMm,exit.walkMm],[202,0,0,152,0]);
  eq([arm.rule,arm.accepted],[stick.rule,stick.accepted]);
  eq([arm.edgeMm,stick.edgeMm,a.result.side,b.result.side],[200,200,side.toLowerCase(),side.toLowerCase()]);
  const step=b.result.margin?'margin-stop':'fixed-stop';
  eq(b.s.views.find(f=>f.label===step).step,stick.request);
  const page=sheet(),move=door?'Pull back':'Slide sideways',walk=door?'Step back':'Sidestep';
  page.header(title,side+' hand   /   Emulated VR');
  page.row('Grip closed on the handle','No entry yet',muted);
  page.stereo(moving,'in-squeeze');
  page.row(move+' '+arm.handMm+' mm, feet still','Entry triggered');
  page.stereo(moving,'in-cross');
  page.row(walk+' '+stick.walkMm+' mm, hand still','Entry triggered',gold);
  page.stereo(fixed,step);
  page.note('The last view is a separate test. Only the stick moved after the grip closed.');
  await page.finish(door?'Pulling the office locker open and stepping back with a still grip':
    'Sliding the gallery curtain and sidestepping with a still grip',
    title+' in both emulated eyes. A '+arm.handMm+' mm '+(door?'pull':'slide')+
    ' and a separate '+stick.walkMm+' mm stick movement with the controller fixed both triggered hiding.');
}

const close=sheet(),key='locker-picture';
close.header('The locker handle','Both eyes   /   2× detail');
for(const [i,tag,travel,label] of [[0,'in-squeeze',0,'Grip closes'],[5,'in-short-by-mm',199,'199 mm pull, still outside'],[6,'in-cross',200,'202 mm pull, entry triggered']]){
  const q=pages[key].s.trace.find(v=>v.label===tag);
  eq([q.use,Math.round(q.drawn.d*1000)],[i===6,travel]);
  const mm=(inputs.separationMetres[i]*1000).toFixed(1);
  close.row(label,mm+' mm gap',i?gold:mint);
  close.detail(key,tag);
}
close.note('Gap from the visible handle centre to the grip target, measured in the model.');
await close.finish('Office locker handle moving away from the grip target during the pull',
  'Twofold enlargements of both eyes at first contact, just short of entry and at the request. The drawn bar swings about a hinge while the grip target moves straight.');

const leave=sheet();
leave.header('Leaving cover','Emulated VR   /   Left eye');
leave.line(72,band,[['Office locker',37,mint,.25],['Gallery curtain',37,mint,.75]]);
for(const [tag,top,label] of [['in-settle',96,'Inside, looking back into the room'],['out-short-by-mm',48,'149 mm of hand travel, still hidden'],['out-settle',52,'After 152 mm, back outside']]){
  leave.line(72,ink,[[label,34,white,.5]]);
  for(const name of ['locker-picture','curtain-picture']){
    const t=pages[name].s.trace.find(v=>v.label===tag);
    eq(t.phase,tag==='out-settle'?'free':'hidden');
    if(tag==='out-short-by-mm')eq([Math.round(1000*t.edge.d),t.use],[149,false]);
  }
  leave.pair(tag,top);
}
leave.note('The left hand pushed the locker door. The right hand slid the curtain.');
await leave.finish('Leaving the office locker and gallery alcove by hand in emulated VR',
  'Left-eye views from the two deliberate hand tests. The guard is inside, one millimetre short of the exit action, then back in the room with the flashlight off.');

const rec=Buffer.from(JSON.stringify(book,null,2)+'\n');
assert.equal(files.size,4);
if(mode==='--make')mkdirSync(out);
for(const [file,bytes] of [...files,['record.json',rec]]){
  const p=join(out,file);
  if(mode==='--make')write(p,bytes,{flag:'wx'});
  assert(bytes.equals(read(p)),file);
  console.log(file,bytes.length,sha(bytes));
}
eq(readdirSync(out).sort(),[...files.keys(),'record.json'].sort());
console.log('Sheet record SHA-256',sha(rec));
console.log('Selection digest',digest(book.pictures.flatMap(p=>p.regions)));
