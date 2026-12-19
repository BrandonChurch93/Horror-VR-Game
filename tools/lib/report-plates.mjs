// Lead 945. Enlarge crops by whole pixels only. No correction of the
// reported minute, relighting, text placed over the game, or staged UI.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {native} from './report-evidence.mjs';
import {books} from './report-books.mjs';

const [base,loss,win,catches,report,out,mode,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,parse=p=>JSON.parse(read(p));
assert(base&&loss&&win&&catches&&report&&out&&!extra.length&&['--make','--read'].includes(mode));
eq(existsSync(out),mode==='--read');
const config=parse('config/showcase.json'),status=config.status,W=1280;
const test=parse(report);
eq(status.jpgQuality,88);
eq(test.saved,books(loss,win,catches));
eq(test.wrong,['edge','xr']);
const book={version:1,receipt:sha(read(report)),quality:status.jpgQuality,pictures:[]},pages={};
for(const k of ['early','edge','late','xr']){
  const {pictures,receipt}=await native(base,k);
  eq(receipt,test.runs[k].receipt);
  eq(Object.keys(pictures),test.runs[k].pictures.map(v=>v[0]));
  pages[k]=pictures;
}
for(const [k,dir] of [['win',win],['loss',loss]]){
  const outcome=test.saved.outcomes[k];pages[k]={};
  for(const tag of ['doors','back']){
    const b=read(join(dir,tag+'.jpg')),stored=sha(b);
    eq(stored,outcome.shots[tag].sha);
    const {info,data:rgb}=await sharp(b,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[W,720,3]);
    pages[k][tag]={rgb,width:W,height:720,left:0,top:0,p:{rgb:sha(rgb),stored}};
  }
}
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
  function clip(key,tag,x,y0,width,height,scale=1,left=0){
    const source=pages[key][tag],b=source.rgb;
    eq(sha(b),source.p.rgb);
    const l=x-source.left,t=y0-source.top;
    assert(l>=0&&t>=0&&l+width<=source.width&&t+height<=source.height);
    assert(scale===1||scale===2);
    const buf=Buffer.alloc(width*height*scale*scale*3);
    for(let i=0;i<height*scale;i++){
      const src=((t+Math.floor(i/scale))*source.width+l)*3;
      const target=width*scale*i*3;
      if(scale===1)eq(b.copy(buf,target,src,src+3*width),3*width);
      else for(let j=0;j<width;j++)for(let c=0;c<3;c++){
        buf[target+j*6+c]=buf[target+j*6+3+c]=b[src+j*3+c];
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
  function stereo(tag,top,height){
    for(const x of [0,640])clip('xr',tag,x+160,top,320,height,2,x);
    y+=height*2;
  }
  async function finish(subject,description){
    const n=725+files.size,[min,max]=status.pictureWidth;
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
  return {header,row,part,stereo,note,finish};
}

{
  const p=sheet(),q=test.runs.edge.view;
  eq([q.off,q.book.caughtBy,q.book.endT,q.book.jobsFixed],[60.5,'statue',62,0]);
  p.header('Sculpture court','Desktop   /   Night 1');
  p.row('The Statue in the flashlight beam','Flashlight on');
  p.part('edge','lit',0,650);
  p.row('One update before the catch','Flashlight off');
  p.part('edge','approach',46,648);
  p.row('The stand-in fills the view','Caught',gold);
  p.part('edge','face',168,364);
  p.note('The guard stayed still. The screen went black before the title returned.');
  await p.finish('The Statue stand-in closing in after the flashlight goes out',
    'The guard walked from the Security office to the Sculpture court. The first two crops show the same view with the beam on and off. The last is the unfinished stand-in during the catch.');
}
{
  const p=sheet(),keys=['early','edge','late'];
  eq(keys.map(k=>test.runs[k].view.book.clock),['12:30 AM','12:30 AM','12:31 AM']);
  eq(keys.map(k=>test.runs[k].view.correct.clock),['12:30 AM','12:31 AM','12:31 AM']);
  p.header('The missing minute','Desktop   /   2× detail');
  p.row('Before the first night','No report',muted);
  p.part('edge','first',188,188,2);
  for(const k of keys){
    const {book,wrong,correct}=test.runs[k].view;
    p.row('Catch at '+book.endT.toFixed(2)+' seconds',
      (wrong?'Should read ':'Correct at ')+correct.clock,wrong?gold:mint);
    p.part(k,'report',188,188,2);
  }
  p.note('At 62 seconds the minute was wrong in both the title and the saved result.');
  await p.finish('Three Statue catches a quarter second apart and a late minute on the title',
    'The title before play and five seconds after each return. The catch at 62 seconds still says 12:30 AM instead of 12:31 AM. The earlier and later reports are correct. Each crop is enlarged twice.');
}
{
  const p=sheet();
  eq([test.saved.outcomes.loss.book.jobsFixed,test.saved.outcomes.win.book.jobsFixed],[0,3]);
  p.header('The front doors at dawn','Two full desktop nights');
  p.row('No repairs','Still chained',gold);
  p.part('loss','doors',112,490);
  p.part('loss','back',195,192,2);
  p.row('All three repairs','Chain on the floor');
  p.part('win','doors',112,490);
  p.part('win','back',195,192,2);
  p.note('Each doorway is paired with its own end report, enlarged twice.');
  await p.finish('Front doors and night reports with zero or three repairs at dawn',
    'Two saved full-length desktop nights. The guard hid in the office without making repairs in the first and fixed all three faults in the second. The reports match the different outcomes at the front doors.');
}
{
  const p=sheet(),q=test.runs.xr.view;
  eq([q.book.endT,q.wrong,q.readAfter,q.book.clock,q.correct.clock],[62,true,5,'12:30 AM','12:31 AM']);
  p.header('The right trigger','Emulated Quest 3   /   Both eyes');
  p.row('Facing the Statue stand-in','Light on');
  p.part('xr','lit',120,394);
  p.row('The Statue comes closer','Trigger down');
  p.part('xr','approach',120,394);
  p.row('The report stays up for five seconds','Still held   /   2×',gold);
  p.stereo('report',238,204);
  p.row('Back in the Security office','Fresh pull');
  p.part('xr','next',118,386);
  p.note('The emulated headset also showed 12:30 AM instead of 12:31 AM.');
  await p.finish('Statue catch report and a fresh trigger pull for Night 2 in emulated VR',
    'Both eyes from one stick walk. The right trigger turned the light off and stayed down through the catch, blackout and return to title. Only a new pull started Night 2. The title crops are enlarged twice.');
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
