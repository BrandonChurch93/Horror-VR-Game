// QA 13 / 642–645. One view at native size and three matched 2x
// crops. Neither the JPEG nor the crop determines a test result.
// node tools/lib/statue-light-plates.mjs BEAM ROOM MOON [RETURN] EMPTY_DESTINATION
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,existsSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha} from './statue-light-pixels.mjs';
import {studyAt,movement,sameBeam} from './statue-light-check.mjs';
import {roof} from './statue-light-roof.mjs';

const args=process.argv.slice(2),out=args.pop();
assert([3,4].includes(args.length) && out && !existsSync(out));
if(args.length===4)sameBeam(args[0],args[3]);
const cfg=JSON.parse(read('config/showcase.json')),geometry=await roof();
const inputs={},pictures=[],selections=[];
const W=1280,H=720,ink='#101a22',light='#eff3ee',aqua='#a3dddb',sand='#f9d492';
const names=['beam','room','moon','return'];
const captions=[
  ['The flashlight stays on','The Statue steps down in the beam.','Flashlight',
    'Statue stepping off the plinth in the flashlight beam'],
  ['The room lights stay on','The thin figure steps out beside the marble cast.','Room lights',
    'Statue stepping off the plinth with the Sculpture court lights on'],
  ['Light from the skylight','The Statue moves in direct moonlight.','Moonlight',
    'Statue moving under the Sculpture court skylight with the flashlight off'],
  ['When the beam returns','The Statue moves another {cm} cm in the beam.','Flashlight',
    'Statue moving after the flashlight comes back on']
];
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=(...cmd)=>execFileSync('magick',cmd,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
function band(h,back,words){
  const cmd=['-size',W+'x'+h,'xc:'+back],line=[];
  for(const [t,size,colour,centre,bold=true] of words){
    const style=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(size)];
    const [w,z]=mag(...style,'label:'+t,'-format','%w %h','info:').toString().split(' ').map(Number);
    const left=Math.floor(centre-w/2);
    assert(left>=16 && left+w<=W-16 && z<h-4 && (!line.length || left>=line.at(-1)+18),'caption: '+t+' '+[w,h,z,left]);
    line.push(left+w);
    cmd.push(...style,'-gravity','West','-fill',colour,'-annotate','+'+left+'+0',t);
  }
  return mag(...cmd,'-depth','8','rgb:-');
}
const raw=(width,height)=>({width,height,channels:3});
const makeCrop=(img,frame)=>sharp(img,{raw:raw(W,H)}).extract(frame)
  .resize(frame.width*2,frame.height*2,{kernel:'nearest'}).raw().toBuffer();

async function picture(dir,index){
  const which=names[index],returning=which==='return',head=returning?3391:which==='moon'?3300:3001;
  const tail=head+(returning?15:60);
  const [main,template,label,subject]=captions[index];
  const data=new Map();
  const info=await studyAt(dir,geometry,(row,images,s)=>{
    assert.equal(s.segment??s.which,which);assert.equal(s.route.hz,60);
    if([head,tail].includes(row.pose.step))data.set(row.pose.step,{row,images});
  });
  const first=data.get(head),last=data.get(tail),m=movement(first.row,last.row);
  assert(m.both && m.moved && m.horizontal>0 && info.failed.length,'need verified images at both ends and a separate adjacent failure');
  if(returning){
    assert(!info.incomplete && info.rows.every(r=>r.positive && r.torch));
    assert(info.spans.slice(0,15).every(e=>e.moved && e.both && e.step===1));
    assert(!info.spans.at(-1).moved && last.row.pose.lit && !first.row.pose.lit);
  }
  const action=template.replace('{cm}',String(Math.round(100*m.horizontal)));
  inputs[join(dir,'study.json')]=info.sha;
  const bb=[first,last].flatMap(r=>Object.values(r.row.pose.bounds));
  const bounds=[0,1,2,3].map(i=>(i<2?Math.min:Math.max)(...bb.map(v=>v[i])));
  const [l,t,r,b]=bounds;
  // Same piece of the screen throughout. Do not follow the figure.
  const width=210,height=336,left=Math.floor((l+r-width)/2),top=Math.floor((t+b-height)/2);
  const frame={left,top,width,height};
  assert(left>=0 && top>=0 && left+width<=W && top+height<=H);
  assert(l-left>=8 && t-top>=8 && left+width-r>=8 && top+height-b>=8,'subject clipped: '+bounds);
  const layers=[];
  let y=0;
  function add(input,w,h,x=0){assert.equal(input.length,3*w*h);layers.push({input,raw:raw(w,h),top:y,left:x});}
  function strip(h,words,back=ink){add(band(h,back,words),W,h);y+=h;}
  strip(102,[[main,46,light,388],['Sculpture court',34,aqua,1050,false]]);
  // At the switch the foreground cast hides most of the figure at the
  // beginning. Show the end pose in the wide view, not just the cast.
  const endWide=which==='room';
  const wide=endWide?last:first;
  add(wide.images[0],W,H);y+=H;
  strip(84,[[action,39,light,640]]);
  const before=returning?'Beam returns':endWide?'1 second earlier':'First view';
  const after=returning?'0.25 s later':endWide?'Wide view':'1 second later';
  strip(76,[[before,36,aqua,210],[after,36,aqua,640],['Light test',36,sand,1070]],'#1d313d');
  for(const [j,input] of [first.images[0],last.images[0],last.images[1]].entries())
    add(await makeCrop(input,frame),width*2,height*2,j*430);
  y+=height*2;
  strip(84,[[label+' removed from the Statue only in the right crop.',35,sand,640,false]]);
  strip(76,[['Stand-in   /   Browser test with Quest graphics   /   2× crops',33,light,640,false]],'#1d313d');
  const n=642+index,{pictureWidth:[min,max],pictureMaxHeight,jpgQuality}=cfg.status;
  assert(W>=min && W<=max && y<=pictureMaxHeight);
  const name=cfg.export.statusPicture.replace('NN',String(n)).replace('<what it shows>',subject)
    .replace('<width>',String(W)).replace('<height>',String(y));
  const jpg=await sharp({create:{...raw(W,y),background:ink}}).composite(layers).removeAlpha()
    .jpeg({quality:jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  const meta=await sharp(jpg).metadata();
  assert.deepEqual([meta.format,meta.width,meta.height,meta.chromaSubsampling],['jpeg',W,y,'4:4:4']);
  const file=join(out,name);write(file,jpg,{flag:'wx'});
  assert.equal(sha(read(file)),sha(jpg));
  const description=action+' The wide view and the first two crops show the game in a browser with Quest graphics. The right crop repeats the second pose with just the tested light removed from the stand-in.';
  pictures.push({n,name,width:W,height:y,sha:sha(jpg),bytes:jpg.length,description});
  selections.push({which,wide:wide.row.pose.step,head,tail,m,bounds,frame,normal:[first.row.frames[0].rgb,last.row.frames[0].rgb],
    control:last.row.frames[1].rgb});
  console.log(n,name,jpg.length,sha(jpg),JSON.stringify(frame));
}
mkdirSync(out);
for(const [i,dir] of args.entries())await picture(dir,i);
write(join(out,'record.json'),JSON.stringify({inputs,pictures,selections},null,2)+'\n',{flag:'wx'});
