// Lead 947. Frame selections from held emulator pictures or the browser
// after a test. No captions over imagery, exposure change, or reconstruction
// from measurements. node tools/lib/probe-plates.mjs WORK FRESH_DIR --make|--read
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync,readdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {original,corrected,measured} from './comfort-release.mjs';
import {readPair,actors} from './xr-edge-pair.mjs';
import {native} from './report-evidence.mjs';

const [w,out,mode,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,parse=p=>JSON.parse(read(p));
assert(w&&out&&!extra.length&&['--make','--read'].includes(mode));eq(existsSync(out),mode==='--read');
const config=parse('config/showcase.json'),status=config.status;
eq(status.jpgQuality,88);
const book={version:1,inputs:{},quality:status.jpgQuality,pictures:[]},pages={};
const pin=p=>sha(read(join(w,p)));
const turn=parse(join(w,'turn329.json'));
eq([turn.low.n,turn.high.n,turn.low.identical,turn.high.identical],[320,800,27,27]);
eq([turn.low.failures,turn.high.failures],[[],[]]);
book.inputs.turn=[turn.low.previous,turn.low.trial,turn.high.previous,turn.high.trial,pin('turn329.json')];
for(const [key,where,rev] of [['then','edge-hall-large',original],['now','edge-hall-329-high',measured]]){
  const path=join(w,where),items=pages[key]={};
  const stamp=pin(where+'/study.json');eq(stamp,turn.high[key==='then'?'previous':'trial']);
  const report=await readPair(path,(r,[a,b],n)=>{
    eq(n,800);
    if(r.yaw)eq(r.yaw,40.5);
    for(const [id,rgb] of r.yaw?[['open',a[0]],['edge',b[0]]]:[['front',a[0]]]){
      items[r.actor+'-'+id]={rgb,left:0,top:0,width:2*n,height:n,p:{rgb:sha(rgb),stored:stamp}};
    }
  });
  eq(report.rev,rev.game);eq(report.title,'aligned');
}
const xr=parse(join(w,'xr329.json'));
for(const [id,path,rev] of [['oldxr','title327-b',original],['xr','title329-a',corrected]]){
  const v=await native(join(w,path),'xr');
  eq(v.r.identity.game,rev.game);eq(v.receipt,xr[id==='oldxr'?'prior':'receipt']);
  pages[id]=v.pictures;
}
eq([xr.earlier.clock,xr.view.book.clock,xr.view.book.endT,xr.view.input.walk],['12:30 AM','12:31 AM',62,378]);
book.inputs.xr=[xr.prior,xr.receipt,pin('xr329.json')];
const probe=parse(join(w,'walk329.json')),file=join(w,'walk329-a/probe'),b=read(join(file,'visit.json.gz'));
eq([probe.receipt,probe.identity.game,probe.stats.target,probe.stats.cuts],[sha(b),measured.game,72,5]);
assert(probe.stats.afterText&&probe.stats.stereo.labelled&&probe.stats.flat.labelled);
book.inputs.walk=[sha(b),pin('walk329.json')];
const shots=pages.walk={};
for(const p of JSON.parse(gunzipSync(b)).photos){
  const body=read(join(file,p.name+'.webp'));
  const {data:rgb,info:{width,height}}=await sharp(body,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([width,height,sha(body),sha(rgb)],[1280,640,p.stored,p.rgb]);
  shots[p.name]={rgb,width,height,left:0,top:0,p};
}
const ink='#0e1922',band='#1a2d38',white='#faf6eb',mint='#9ee1d5',gold='#ffcc88',muted='#c6d7df';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2e6});
const shape=(width,height)=>({width,height,channels:3});
const files=new Map();

function sheet(W){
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
  function clip(key,tag,x,y0,width,height,scale=1,left=0){
    const source=pages[key][tag],b=source.rgb;
    eq(sha(b),source.p.rgb);
    const l=x-source.left,t=y0-source.top;
    assert(l>=0&&t>=0&&l+width<=source.width&&t+height<=source.height);
    assert([1,2].includes(scale));
    const buf=Buffer.alloc(width*height*scale*scale*3);
    for(let i=0;i<height*scale;i++){
      const src=((t+Math.floor(i/scale))*source.width+l)*3;
      const target=width*scale*i*3;
      if(scale===1)eq(b.copy(buf,target,src,src+3*width),3*width);
      else for(let j=0;j<width;j++)for(let c=0;c<3;c++){
        for(let v=0;v<scale;v++)buf[target+(scale*j+v)*3+c]=b[src+j*3+c];
      }
    }
    regions.push({key,tag,stored:source.p.stored,rgb:source.p.rgb,crop:[l,t,width,height],
      place:[left,y],scale,placed:sha(buf)});
    layer(buf,width*scale,height*scale,left);
  }
  function part(key,tag,top,height,scale=1){
    const width=W/scale;
    clip(key,tag,(W-width)/2,top,width,height,scale);
    y+=height*scale;
  }
  function triptych(actor){
    for(const [i,[key,tag,x]] of [['now','front',144],['now','open',288],['now','edge',288]].entries()){
      clip(key,actor+'-'+tag,x,156,512,500,1,512*i);
    }
    y+=500;
  }
  function columns(){
    line(80,band,[['Before turning',33,white,1/6],['Turn   /   Border off',33,mint,.5],['Turn   /   Border on',33,mint,5/6]]);
  }
  function eyes(key,tag){
    for(const x of [0,640])clip(key,tag,x+160,238,320,204,2,x);
    y+=408;
  }
  async function finish(subject,description){
    const n=733+files.size,[min,max]=status.pictureWidth;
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
  return {header,row,part,eyes,columns,triptych,note,finish};
}

{
  const p=sheet(1600);
  p.header('The Statue in a left turn','Great Hall   /   Emulated VR');
  p.row('Before   /   Border on','Look at the right edge of each eye',gold);
  p.part('then','statue-edge',0,800);
  p.row('Now   /   Border on','Same turn, same light');
  p.part('now','statue-edge',0,800);
  p.note('The stand-in is six metres away. The border stays off by default.');
  await p.finish('Statue at the edge of both eyes before and after the VR border change',
    'The same 40.5 degree left turn in the Great Hall, with the optional dark border on. The old border covers the Statue stand-in. The new one dims the room without turning the sides black. Full stereo frames from the emulator.');
}
{
  const p=sheet(1536);
  p.header('Three stand-ins at six metres','Great Hall   /   Left eye');
  p.columns();
  for(const [i,key] of actors.entries()){
    p.row(['The Statue','The Lamplighter','The Listener'][i],'Flashlight on');
    p.triptych(key);
  }
  p.note('These are staged views. The last two columns show the same turn.');
  await p.finish('Three stand-ins before turning and at the right edge with the border off and on',
    'Left-eye details from the revised game at the original brightness. The first view is straight ahead. The two on the right compare the same stage of a left turn with and without the optional border. These are test poses, not a chase.');
}
{
  const p=sheet(1280);
  p.header('What the speed test counts','Short test   /   Emulator');
  p.row('Before entering VR','One flat view');
  p.part('walk','flat',0,438);
  p.row('Results in both eyes','Three stops per lap');
  p.part('walk','result',40,560);
  p.row('After leaving VR','Both eyes counted');
  p.part('walk','after',0,496);
  p.note('72 is the target. The measured rates are not Quest hardware results.');
  await p.finish('Speed test on screen and in both eyes of the Quest emulator',
    'Two short laps in a software browser. The Quest setting on a flat screen estimates the two-eye workload. The emulator counts both eyes. The recorded rates come from browser callbacks, not a physical headset.');
}
{
  const p=sheet(1280);
  p.header('Caught at 62 seconds','Sculpture court   /   Emulated VR');
  p.row('The Statue stand-in closes in','Flashlight off');
  p.part('xr','approach',0,640);
  p.row('Previous report','12:30 AM',gold);
  p.eyes('oldxr','report');
  p.row('Corrected report','12:31 AM');
  p.eyes('xr','report');
  p.note('The clock and saved night history agree. Report details enlarged twice.');
  await p.finish('Statue catch and corrected night report in both emulated eyes',
    'The same 378 steps from the office and the same 62-second catch on Night 1. The corrected title and history show 12:31 AM. This is the follow-up on the clock build, separate from the border trial.');
}
const rec=Buffer.from(JSON.stringify(book,null,2)+'\n');
eq(files.size,4);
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
