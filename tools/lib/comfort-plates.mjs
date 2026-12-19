// Lead 946. Keep captions outside the game and integer pixel edges in the
// enlargements. No new text inside a sample, relighting or rendering here.
// node tools/lib/comfort-plates.mjs WORK NEW_OUTPUT --make|--read [board] [dial] [edge] [xr]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync,readdirSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {original,corrected} from './comfort-release.mjs';
import {raw,inspectCase} from './comfort-read.mjs';
import {native} from './report-evidence.mjs';

const [w,out,mode,...keys]=process.argv.slice(2);
const eq=assert.deepEqual,parse=p=>JSON.parse(read(p));
assert(w&&out&&['--make','--read'].includes(mode));eq(existsSync(out),mode==='--read');
eq(keys,["board","dial","edge","xr"].filter(k=>keys.includes(k)));
const config=parse('config/showcase.json'),status=config.status,W=1280;
eq(status.jpgQuality,88);
const book={version:1,inputs:{},quality:status.jpgQuality,pictures:[]},pages={};
async function settings(name,base,id,file,pin){
  const dir=join(w,base),p=join(w,file);
  const v=await inspectCase(dir,id),{photos}=await raw(dir,id);
  eq(parse(p),v);eq(v.identity.game,pin.game);
  book.inputs[name]=[v.hash,sha(read(p))];
  pages[name]=Object.fromEntries(Object.entries(photos).map(([key,ph])=>[key,{...ph,left:0,top:0}]));
  return v;
}
const old=await settings('right','comfort328-a','right','right328.json',original);
eq(old.messages.map(a=>[a.active,a.stored]),[[true,true],[false,true],[true,true],[false,false],[false,false]]);
eq(old.eyes.map(a=>[a.changedOff,a.changedOn,a.blackened]),[[7541,0,7541],[7579,0,7579]]);
eq(old.hash,'ec3b3dd88d18e4c4969c3fcc175f50b79afb0ef13338871e501c3691f4b6d05a');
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
    assert([1,2,8].includes(scale));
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
  function board(key,tag,top=0,h=576){
    clip(key,tag,0,top,1024,h,1,128);y+=h;
  }
  function clocks(i){
    for(const [k,x] of [['then',0],['now',640]])clip(k,'strip'+i,0,0,80,22,8,x);
    y+=176;
  }
  function halves(a,b){
    line(72,ink,[[a,32,gold,.25],[b,32,mint,.75]]);
  }
  function eyes(key,tag){
    for(const x of [0,640])clip(key,tag,x+160,238,320,204,2,x);
    y+=408;
  }
  async function finish(subject,description){
    const n=729+files.size,[min,max]=status.pictureWidth;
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
  return {header,row,part,board,clocks,halves,eyes,note,finish};
}

{
  const p=sheet();
  p.header('The edge of the turn','Great Hall   /   Emulated VR');
  p.row('Facing the Statue stand-in','6 metres away');
  p.part('right','full-front',64,538);
  p.row('Turn left after switching the border off','Save failed',gold);
  p.part('right','full-rim',52,550);
  p.row('Repeat the turn after reloading','Border back on',gold);
  p.part('right','return-rim',52,550);
  p.note('Look at the far right of each eye. The optional border hides the figure.');
  await p.finish('The Statue at the edge of both eyes before and after a reload',
    'Staged in the Great Hall on the previous build. The optional border was on, then the browser refused to save off. The stand-in was visible for that visit but completely covered on the same turn after reloading. The border is off by default.');
}
if(keys.includes('board')){
  const p=sheet(),v=await settings('left','comfort328-b','left','left328.json',corrected);
  eq([v.messages[1].active,v.messages[1].stored,v.messages[1].refused,v.messages[4].stored],[false,true,1,false]);
  assert(/this visit|not saved|not kept|could not|can.t save/i.test(v.messages[1].words));
  p.header('Did the change save?','VR settings   /   Board detail');
  p.row('Before   /   Standing','Incorrect message',gold);
  p.board('right','full-canvas');
  p.row('Now   /   Seated','Storage full',gold);
  p.board('left','full-canvas');
  p.row('After freeing space and trying again','Reloaded');
  p.board('left','last-canvas',220,356);
  p.note('These are the board textures, not a measure of headset readability.');
  await p.finish('VR settings when the browser refuses a save and after a successful retry',
    'The original standing board wrongly said a change had been kept. The revised seated board warns about the failed save. Switching the border off again with space available carried through to the next visit. Captures from actual VR menu input in emulation.');
}else{
  const p=sheet(),v=await settings('mouse','comfort328-a','flat','flat328.json',original);
  eq(v.moves.map(m=>[m.speed,Math.sign(m.pitch)]),[[1.25,1],[1.25,-1],[1.25,1],[1.75,-1],[1.75,-1]]);
  p.header('Mouse controls','Desktop   /   Real reloads');
  p.row('Swapped up and down','Saved');
  p.part('mouse','save-board',56,524);
  p.row('Back to normal with the browser full','This visit only',gold);
  p.part('mouse','full-board',370,206,2);
  p.row('After a retry and another reload','Faster and saved');
  p.part('mouse','last-board',370,206,2);
  p.note('The same downward mouse movement now looks down instead of up.');
  await p.finish('Mouse speed and vertical look through five desktop visits',
    'Real mouse input and browser storage. With storage full, changing vertical look worked until the next reload. A successful retry kept both the direction and the faster speed. Two lower details enlarged twice.');
}
if(keys.includes('dial')){
  const {dial}=await import('./comfort-time.mjs');
  const {r,images,receipt}=await dial(join(w,'dial328-a'));
  const test=parse(join(w,'dial328.json')),base=join(w,'tablet312-b'),prev=read(join(base,'record.json.gz'));
  eq([test.receipt,test.prior,test.game],[receipt,sha(prev),corrected.game]);
  eq(test.samples.slice(3,6).map(x=>[x.t,x.old,x.clock]),
    [[25.75,'12:12 AM','12:12 AM'],[26,'12:12 AM','12:13 AM'],[26.25,'12:13 AM','12:13 AM']]);
  const reference=JSON.parse(gunzipSync(prev));pages.then={};pages.now=images;
  book.inputs.tablet=[receipt,test.prior,sha(read(join(w,'dial328.json')))];
  for(const [tag,im] of Object.entries(images)){
    const f=r.photos.find(t=>t.file===tag+'.webp');im.p={rgb:f.rgb,stored:f.webp};
  }
  for(const i of [103,104,105]){
    const {crop,rgb}=reference.frames.find(f=>f.name==='tick'+(i+1)),b=read(join(base,crop.name));
    const data=await sharp(b).removeAlpha().raw().toBuffer();
    eq([sha(b),sha(data)],[crop.sha,rgb]);
    pages.then['strip'+i]={rgb:data,width:crop.width,height:crop.height,left:0,top:0,p:{rgb,stored:crop.sha}};
  }
  const p=sheet();
  p.header('Camera 4 at 12:13 AM','Security office   /   Quest graphics');
  p.part('now','whole104',0,720);
  p.halves('Before   /   8×','Corrected   /   8×');
  p.row('25.75 seconds','Before the change');
  p.clocks(103);
  p.row('26.00 seconds','The minute changes here');
  p.clocks(104);
  p.row('26.25 seconds','Both clocks agree');
  p.clocks(105);
  p.note('The same camera, checked from the corridor before and the office now.');
  await p.finish('Camera 4 and the corrected minute on the tablet at 26 seconds',
    'Security office, Quest graphics in a flat browser. The left crops are from the prior corridor test. The right crops show the new tablet clock in the office. Both visits used Camera 4 and the same seed. The digits were enlarged eight times without redrawing them.');
}
if(keys.includes('edge')){
  const p=sheet();
  for(const key of ['edge',...(keys.includes('xr')?['xr']:[])]){
    const a=await native(join(w,'title327-b'),key),b=await native(join(w,'title328-a'),key);
    const t=parse(join(w,key+'328.json'));
    eq([t.prior,t.receipt,t.earlier.clock,t.view.book.clock,t.view.book.endT],[a.receipt,b.receipt,'12:30 AM','12:31 AM',62]);
    eq(a.r.rows,b.r.rows);book.inputs[key]=[a.receipt,b.receipt,sha(read(join(w,key+'328.json')))];
    pages[key]=b.pictures;pages['old'+key]=a.pictures;
  }
  p.header('Caught at 62 seconds','Sculpture court   /   Night 1');
  if(keys.includes('xr')){
    p.row('Desktop   /   Before','One minute late',gold);p.part('oldedge','report',195,165,2);
    p.row('Desktop   /   Now','12:31 AM');p.part('edge','report',195,165,2);
    p.row('Emulated VR   /   Before','One minute late',gold);p.eyes('oldxr','report');
    p.row('Emulated VR   /   Now','12:31 AM');p.eyes('xr','report');
    p.note('The new time is also in the saved night report. Details enlarged twice.');
  }else{
    p.row('The Statue stand-in closes in','Flashlight off');p.part('edge','approach',38,642);
    p.row('Before','One minute late',gold);p.part('oldedge','report',188,188,2);
    p.row('Now','12:31 AM');p.part('edge','report',188,188,2);
    p.note('Desktop reports enlarged twice. The time is also in the night history.');
  }
  await p.finish('The same Statue catch at 62 seconds before and after the clock fix',
    'The guard walked the same path and turned the flashlight off at 60.50 seconds. The Statue caught the guard at the same instant. The title and stored history now agree with the elapsed minute.');
}
const rec=Buffer.from(JSON.stringify(book,null,2)+'\n');
eq(files.size,2+Number(keys.includes('dial'))+Number(keys.includes('edge')));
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
