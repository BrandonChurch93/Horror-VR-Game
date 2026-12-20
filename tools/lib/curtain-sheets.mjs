// Four action-matched proof sheets from the accepted game only.
// No lift of black, no replacement type and no captions on the game.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {local} from './inset-saved.mjs';
import {stickReturn} from './comfort-release.mjs';
import {routes,keyFor,once} from './curtain-exit.mjs';
import {eye} from './xr-shelter-screen.mjs';

const eq=assert.deepEqual;
const [root,report,mode,out,...extra]=process.argv.slice(2);
eq(extra,[]);local(root,report,out);assert(['write','read'].includes(mode));
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg,quality=status.jpgQuality;
const proof=read(report),data=JSON.parse(proof),width=eye*2,raw=(width,height)=>({width,height,channels:3});
eq(data.current,stickReturn.game);eq(data.records.map(r=>r.method),routes);
const [pull,turn]=data.records;
const record={witness:sha(proof),quality,pictures:[]};
sharp.cache(false);sharp.concurrency(1);
if(mode==='write')mkdirSync(out);
function keep(file,b){
  const path=join(out,file),s=statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+b.length+65536);
  if(mode==='write')write(path,b,{flag:'wx',flush:true});
  assert(read(path).equals(b),file);
}
const fonts='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{maxBuffer:1e6,env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
function heading(title,note,colour){
  const style=bold=>['-font',fonts+(bold?'-Bold':'')+'.ttf','-pointsize',bold?'35':'32'];
  const size=(s,bold)=>{
    const [w,h]=mag([...style(bold),'label:'+s,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(h<60);return w;
  };
  const left=size(title,true),x=width-size(note,false)-24;
  assert(x>left+62,[title,note,left,x]);
  return mag(['-size',width+'x60','xc:'+colour,'-gravity','West',
    ...style(true),'-fill','#fff9ed','-annotate','+22+0',title,
    ...style(false),'-fill','#c5e7f0','-annotate','+'+x+'+0',note,'-depth','8','rgb:-']);
}

const shots=new Map();
for(const r of [pull,turn]){
  const base=join(root,keyFor(r.method)),b=read(join(base,'visit.json')),v=JSON.parse(b);
  eq([sha(b),v.identity.game,v.plan,v.test.hand],[r.visit,stickReturn.game,r.plan,'right']);
  shots.set(r,{v,base});
}
function row(r,tag,title,note,i=null){
  const {v,base}=shots.get(r),f=once(v.views,tag),q=once(v.trace,tag),shot=once(r.shots,tag);
  eq([f.step,f.rgb,f.stored,f.step],[q.step,shot.rgb,shot.stored,shot.step]);
  const isTurn=r===turn;
  let crop={left:0,top:0,width,height:eye},zoom=1,bounds=[];
  if(i!==null){
    assert([0,1].includes(i)&&f.render&&q.grab&&q.phase==='hidden');
    crop={left:eye*i,top:306,width:eye,height:226};zoom=2;
    // Unlike the entry and return pictures these rows show one eye at
    // twice size. Preserve *all* letters and the entire coloured handle.
    bounds=f.render.pairs.filter((p,j)=>f.render.draws[j].eye===i).map(p=>p.bounds);
    eq(bounds.length,2);
    for(const [l,u,t,b] of bounds)
      assert(l>=0&&u<eye&&t>=crop.top&&b<crop.top+crop.height,JSON.stringify({tag,i,l,u,t,b}));
  }else if(tag==='out-end'){
    // The centre band at the very first free step; the next row is the
    // full view once the fade has cleared. Keep both at their native size.
    crop={left:0,top:175,width,height:290};
    assert(q.cut>0&&q.cut<1&&q.phase==='free'&&!q.shell&&!q.code);
  }else if(tag==='out-settle')eq([q.cut,q.phase,q.shell,q.code],[0,'free',false,null]);
  else if(tag==='in-cross')eq([q.phase,q.use,q.edge.spent,q.edge.kind],['free',true,true,'soft']);
  else eq([tag,q.phase,q.code,q.cut],['in-settle','hidden','H19',0]);
  const colour=tag==='in-settle'?'#162a37':isTurn?'#22233b':'#112e37';
  return {r,f,base,i,crop,zoom,bounds,labels:[title,note],colour};
}

async function sheet(n,title,rows){
  const parts=[],used=[];let height=0;
  for(const {r,f,base,i,crop,zoom,bounds,labels,colour} of rows){
    const bytes=read(join(base,f.label+'.png'));eq(sha(bytes),f.stored);
    const {data:src,info}=await sharp(bytes,{limitInputPixels:width*eye,failOn:'warning'}).raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(src)],[width,eye,3,f.rgb]);
    const bar=heading(...labels,colour);eq(bar.length,3*60*width);
    parts.push(bar);height+=60;
    const tall=crop.height*zoom;eq(crop.width*zoom,width);
    let im=sharp(src,{raw:raw(width,eye)}).extract(crop);
    if(zoom>1)im=im.resize(width,tall,{kernel:'nearest'});
    const pixels=await im.raw().toBuffer();
    eq(pixels.length,width*tall*3);parts.push(pixels);
    used.push({method:r.method,label:f.label,step:f.step,frame:f.frame,eye:i,source:f.rgb,crop,
      zoom,bounds,labels,y:height,height:tall,panel:sha(pixels)});
    height+=tall;
  }
  eq(new Set(used.map(t=>t.panel)).size,rows.length);
  const [lo,hi]=status.pictureWidth;
  assert(width>=lo&&width<=hi&&height<=status.pictureMaxHeight);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
    .replace('<width>',width).replace('<height>',height);
  const full=Buffer.concat(parts);eq(full.length,width*height*3);
  const jpg=await sharp(full,{raw:raw(width,height)}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(jpg,{failOn:'warning'}).removeAlpha().raw().toBuffer();
  eq(rgb.length,full.length);keep(name,jpg);
  record.pictures.push({n,name,width,height,bytes:jpg.length,before:sha(full),sha:sha(jpg),rgb:sha(rgb),used});
  console.log(name,jpg.length,sha(jpg));
}
const pair=[pull,turn];
eq(once(pull.shots,'in-settle').rgb,once(turn.shots,'in-settle').rgb);
eq([Math.round(pull.actions[0].handMM),turn.actions[0].handMM,turn.actions[0].inputRight],[202,0,24]);
await sheet(847,'Entering the gallery alcove with a pull or a stick turn in both emulated eyes',[
  row(pull,'in-cross','Right hand pulls 202 mm','Entry requested'),
  row(turn,'in-cross','Grip stays still on a 24° turn','Entry requested'),
  row(pull,'in-settle','Hidden behind the curtain','Same view after either entry')
]);

function comparison(atRequest){
  return pair.flatMap(r=>{
    const motion=r.actions[1],step=atRequest?motion.request:motion.short;
    const frame=r.frames.find(f=>f.step===step);assert(frame?.grip);eq(frame.signal,atRequest);
    const isTurn=r===turn;
    eq([frame.bar,Math.round(frame.edgeMM),frame.inputRight,frame.shownRight],
      [atRequest?'58c070':'e6a23c',atRequest?150:149,isTurn?(atRequest?30:28.5):0,isTurn?(atRequest?28.5:27):0]);
    const title=isTurn?'Still grip   /   '+frame.inputRight+'° stick turn':'Pull   /   '+(atRequest?'152':'149')+' mm by hand';
    return [0,1].map(i=>row(r,frame.label,title,(i?'Right':'Left')+' eye   /   '+(atRequest?'Exit requested':'No exit yet'),i));
  });
}
await sheet(848,'Gallery curtain one step before the exit request with a pull and a stick turn',comparison(false));
await sheet(849,'Exit words crossing the gallery handle on the stick turn but not the pull',comparison(true));
await sheet(850,'Back in the gallery on the first free step and after the fade in both emulated eyes',
  pair.flatMap(r=>{
    const title=r===pull?'Pull':'Still grip and turn';
    return [row(r,'out-end',title+'   /   First free step','Fade still visible'),
      row(r,'out-settle',title+'   /   View restored','Outside the alcove')];
  }));
const manifest=Buffer.from(JSON.stringify(record,null,2)+'\n');
keep('record.json',manifest);eq(readdirSync(out).sort(),['record.json',...record.pictures.map(p=>p.name)].sort());
console.log('Sheet record SHA-256',sha(manifest));
