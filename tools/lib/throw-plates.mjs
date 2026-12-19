// Four moments of each recorded visit, without scaling, relighting or
// overwriting any game pixel. Left and right are the two eyes, not trials.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {eye} from './throw-screen.mjs';
import {matrix,recorded} from './throw-rendered.mjs';
import {setup} from './throw-lab.mjs';
import {near,distance} from './xr-shelter-stick.mjs';

const [game,raw,base,report,geometry,reach,out,mode,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,parse=file=>JSON.parse(read(file));
assert(game&&raw&&base&&report&&geometry&&reach&&out&&!extra.length&&['--make','--read'].includes(mode));
eq(existsSync(out),mode==='--read');
const config=parse('config/showcase.json'),status=config.status,W=eye*2;
eq([eye,status.jpgQuality],[640,88]);
const trials=parse(report),solid=parse(geometry),grips=parse(reach);
const book={version:1,matrix:sha(read(raw)),receipts:sha(read(report)),geometry:sha(read(geometry)),
  reach:sha(read(reach)),quality:status.jpgQuality,pictures:[]};
const lab=await setup(game),pages={};
try{
  const m=matrix(lab,raw);
  eq(m.stats.pairs,72);eq(grips.matrix,book.matrix);
  eq(trials.map(t=>t.id),['office','lobby','hall']);
  for(const t of trials){
    const p=await recorded(lab,m,base,t.id);
    eq(p.result,t);pages[t.id]=p;
    eq([t.requests,t.hz,p.s.events.length,p.s.events[0].step],[121,60,1,t.due]);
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
  function area(key,tag,x,top,width,height,left){
    const {pixels,s}=pages[key],b=pixels.get(tag),f=s.views.find(v=>v.label===tag);
    eq(sha(b),f.rgb);
    assert(x>=0&&x+width<=W&&top>=0&&top+height<=eye);
    const buf=Buffer.alloc(width*height*3);
    for(let j=0;j<height;j++){
      const offset=3*((top+j)*W+x);
      eq(b.copy(buf,j*width*3,offset,offset+3*width),3*width);
    }
    regions.push({key,tag,step:f.step,rgb:f.rgb,webp:f.stored,crop:[x,top,width,height],
      place:[left,y],scale:1,placed:sha(buf)});
    layer(buf,width,height,left);
  }
  function sample(key,tag,top,title,tone=mint){
    const f=pages[key].s.views.find(q=>q.label===tag);
    assert(f&&(!regions.length||regions.at(-1).step<f.step));
    row(title,'Step '+f.step,tone);
    area(key,tag,0,top,W,400,0);y+=400;
  }
  async function finish(subject,description){
    const n=722+files.size,[min,max]=status.pictureWidth;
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
  return {header,sample,note,finish};
}

const take=(key,tag)=>pages[key].s.trace.find(v=>v.label===tag);
{
  const k='office',p=sheet(),{result:r}=pages[k];
  eq([r.code,r.method,r.mark,r.floor,r.due,r.receipt,r.breaks],['N31','left',309,347,361,solid.receipt,true]);
  eq([solid.crossings.map(h=>h.step),solid.stop],[[323,324],325]);
  eq(solid.views[1].eyes.map(e=>e.unblocked),[0,0]);
  near(solid.wallDepth,.025144,.000001);
  assert(take(k,'held').prompt.includes('mugs')&&take(k,'edge').air&&take(k,'floor').pieces);
  p.header('Security office','Left hand   /   Emulated VR');
  p.sample(k,'held',210,'The jar stands in for the mugs',muted);
  p.sample(k,'release',150,'The jar leaves the glove');
  p.sample(k,'edge',108,'The jar disappears into the locker',gold);
  p.sample(k,'floor',80,'The game registers a break at the floor',gold);
  p.note('The jar’s centre went 25 mm past the wall before it fell straight down.');
  await p.finish('Office jar disappearing into a locker in emulated VR',
    'Both eyes at the last hold, release, wall crossing and break. The jar stands in for mugs. Its centre crossed the locker and then the wall before the game stopped its forward motion.');
}
{
  const k='lobby',p=sheet(),{result:r}=pages[k];
  const t=grips.trials.find(q=>q.key==='N29-right-drop').received.find(v=>v.pose==='unchanged');
  eq([r.code,r.method,r.mark,r.floor,r.due,r.plan,r.breaks],['N29','right',360,387,391,t.receipt,false]);
  const again=take(k,'again'),air=take(k,'early'),floor=take(k,'floor');
  eq([air.air,air.grab,air.curl,floor.air,again.grab,again.holding],[true,false,true,false,true,r.retake]);
  near(distance(again.point,t.point),0,.0001);
  near(t.rise,.8323);near(t.ground,.300832,.000001);
  assert(take(k,'held').prompt.includes('coins'));
  p.header('Lobby','Right hand   /   Emulated VR');
  p.sample(k,'held',214,'A tray of rods stands in for the coins',muted);
  p.sample(k,'early',156,'A squeeze cannot catch it in midair');
  p.sample(k,'floor',68,'The tray lands intact');
  p.sample(k,'again',68,'A fresh squeeze lifts it 83 cm in one step',gold);
  p.note('The hand stayed 1.17 m above the floor during the second pickup.');
  await p.finish('Dropping the Lobby tray and picking it back up in emulated VR',
    'A squeeze in midair does not catch the tray. After it lands intact, a fresh squeeze lifts it 83 cm to the right glove. The last two views have the same crop and flashlight aim.');
}
{
  const k='hall',p=sheet(),{result:r}=pages[k];
  eq([r.code,r.method,r.arc.steps,r.arc.stop,r.arc.handSteps,r.breaks],['N21','right',39,null,43,true]);
  near(r.arc.length,3.9,.0001);near(r.arc.oldMiss,.4,.0001);
  assert(take(k,'release').air&&take(k,'half').air&&take(k,'floor').pieces);
  p.header('Great Hall','Right hand   /   Emulated VR');
  p.sample(k,'ready',62,'The jar stands in for bottles and glasses',muted);
  p.sample(k,'release',112,'The right hand releases the jar');
  p.sample(k,'half',80,'In flight beside the mammoth display');
  p.sample(k,'floor',60,'The jar breaks 3.90 m from release');
  p.note('A throw starting at glove height would land 40 cm farther away.');
  await p.finish('Great Hall jar in flight and broken on the floor in emulated VR',
    'The right hand releases the jar across the Great Hall. Both eyes show the approach, release, flight and landing. The throw travelled 3.90 m horizontally from the base of the held jar.');
}

const rec=Buffer.from(JSON.stringify(book,null,2)+'\n');
eq(files.size,3);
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
