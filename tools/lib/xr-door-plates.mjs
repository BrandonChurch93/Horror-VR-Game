// Lead 943. Captions and game pixels never overlap. Keep the pairs
// at source size; these pages neither brighten the room nor retime a frame.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {eye} from './xr-door-screen.mjs';
import {recorded} from './xr-door-rendered.mjs';
import {doorLab,visits} from './xr-door-route.mjs';

const [game,base,report,paths,out,mode,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,parse=file=>JSON.parse(read(file));
assert(game&&base&&out&&!extra.length&&['--make','--read'].includes(mode));
eq(existsSync(out),mode==='--read');
const config=parse('config/showcase.json'),status=config.status,W=eye*2;
eq([eye,status.jpgQuality],[640,88]);
const trials=parse(report),flow=parse(paths);
const book={version:1,receipts:sha(read(report)),paths:sha(read(paths)),quality:status.jpgQuality,pictures:[]};
const lab=await doorLab(game),pages={};
try{
  eq(trials.map(t=>t.key),flow.recordings);
  eq(flow.recordings,flow.recordings.length===2?['hall','workshop']:['hall','workshop','dock','antiquities']);
  eq(flow.routes.length,112);
  for(const t of trials){
    const p=await recorded(lab,base,t.key);
    eq(p.result,t);pages[t.key]=p;
    const f=flow.routes.find(r=>r.key===visits[t.key].key);
    eq([f.recording,f.clocks.eye,f.clocks.tick,f.shots.length,f.los],[t.key,t.across,t.bang,1,true]);
    eq([f.sprint.speed,f.sprint.full,f.sprint.centre],[4,t.across-1,t.across]);
    eq(f.shots[0].id,'door.bang');
    assert(f.states.find(q=>q.label==='wide').closed&&t.bang>t.across);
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
    regions.push({key,tag,step:f.step,rgb:f.rgb,png:f.stored,crop:[x,top,width,height],
      place:[left,y],scale:1,placed:sha(buf)});
    layer(buf,width,height,left);
  }
  function stereo(key,tag){
    area(key,tag,0,100,W,528,0);y+=528;
  }
  function pair(keys,tag){
    for(const [i,key] of keys.entries())area(key,tag,2,94,636,520,i*644);
    y+=520;
  }
  async function finish(subject,description){
    const n=718+files.size,[min,max]=status.pictureWidth;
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
  return {header,row,line,note,stereo,pair,finish};
}

const snap=(k,l)=>pages[k].s.trace.find(t=>t.label===l);
const ang=(k,l)=>Math.abs(snap(k,l).pair.degrees[0]);
for(const key of ['hall','workshop']){
  const hall=key==='hall',a=pages[key].result;
  const title=hall?'Great Hall':'Workshop',role=hall?'Left glove':'Right flashlight';
  const begin=hall?'outside':'closed';
  const page=sheet();
  eq([ang(key,begin),ang(key,'first'),ang(key,'wide'),a.sensorMm],[0,6,90,999]);
  const [outside,first,,wide]=a.clearance.results;
  eq([outside.mmFromPlane,first.mmFromPlane,wide.mmFromPlane],[1001,999,850]);
  eq([a.role,a.hand,a.light],hall?['grip','left','right']:['beam','right','right']);
  page.header(title,role+'   /   Emulated VR');
  page.row(hall?'Grip sensor 1,001 mm from the doorway':'After the alarm, before reaching','Doors shut',muted);
  page.stereo(key,begin);
  page.row(hall?'Hand moves 2 mm closer':'Beam starts 999 mm from the doorway','6° open',gold);
  page.stereo(key,'first');
  page.row(hall?'Left hand extended, feet still':'Flashlight extended, feet still','90° open');
  page.stereo(key,'wide');
  const gap=first.nearestMm.toLocaleString('en-US');
  page.note(hall?'At 6°, the nearest moving panel is '+gap+' mm from the fingertip.':
    'At 6°, the nearest moving panel is '+gap+' mm from the beam origin.');
  if(!hall){
    for(const f of a.sourceFocus)eq([f.kind,f.index,f.text],['switch',2,'Left trigger: light on']);
    page.line(66,band,[['The trigger prompt is for the wall switch, not the doors.',31,white,.5]]);
  }
  await page.finish(hall?'Great Hall fire doors opening ahead of the left glove in emulated VR':
    'Workshop fire doors opening ahead of the right flashlight in emulated VR',
    'Both eyes from the '+title+' approach. '+(hall?
      'The open glove moves 2 mm across the trigger. When the doors start moving the index fingertip is still '+first.planeMm+' mm from their closed plane.':
      'The right flashlight moves into range, without a grab or a step. The distance is measured from the beam origin to the nearest glass or metal triangle.'));
}

const straight=['hall','workshop'],sprint=sheet();
sprint.header('The run into the corridor','Emulated VR   /   Left eye');
sprint.line(72,band,[['From the Great Hall',35,mint,.25],['From the Workshop',35,mint,.75]]);
for(const [tag,text] of [['open','Before the fire alarm'],['running','Running with both hands back'],['through','Crossing the doorway at 4 m/s']]){
  for(const key of straight){
    const q=snap(key,tag);
    if(tag==='open')eq([q.fire,q.pace],[false,'still']);
    else{
      eq([q.fire,q.pace,ang(key,tag)],[true,'run',tag==='running'?48:90]);
      eq(q.pads,snap(key,'hips').pads);
    }
  }
  sprint.line(72,ink,[[text,34,white,.5]]);
  sprint.pair(straight,tag);
}
sprint.note('One bang was scheduled on each room change. Reaching triggered none.');
await sprint.finish('Sprinting into the Service corridor from the Great Hall and Workshop',
  'Left-eye views before the alarm, on the run and crossing the doorway with hands back. Each room change scheduled one bang. Audio was off.');

if(pages.dock){
  const swapped=['dock','antiquities'],swap=sheet();
  eq(swapped.map(k=>[pages[k].result.light,pages[k].result.hand]),[['left','left'],['left','right']]);
  swap.header('Flashlight in the left hand','Emulated VR   /   Left eye');
  swap.line(72,band,[['Into the Loading dock',35,mint,.25],['From Antiquities',35,mint,.75]]);
  for(const [tag,text,value] of [['closed','After the fire alarm',0],['first','Left flashlight at the dock, right glove in Antiquities',6],['wide','Both pairs open, guard standing still',90]]){
    for(const key of swapped)eq([ang(key,tag),snap(key,tag).pace],[value,'still']);
    swap.line(72,ink,[[text,34,white,.5]]);
    swap.pair(swapped,tag);
  }
  swap.note('In both tests, the doors moved without a button press.');
  await swap.finish('Left flashlight at the Loading dock and right glove in Antiquities',
    'With the flashlight hand swapped, the two pairs of fire doors still open at the same distance. These are separate visits from the Security office.');
}

const rec=Buffer.from(JSON.stringify(book,null,2)+'\n');
assert.equal(files.size,pages.dock?4:3);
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
