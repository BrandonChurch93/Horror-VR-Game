// R463 · Native pairs for context. The close-ups use the same capture,
// immediately before and after the game's own text draw, not a second
// playthrough. There is no no-text mode in the build.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {stickReturn} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {hands,local} from './inset-saved.mjs';
import {loadNight} from './xr-shelter-stick.mjs';
import {audit,result} from './escape-audit.mjs';
import {undoPrompt} from './escape-ink.mjs';

const [dir,walk,root,receipt,mode,out,...rest]=process.argv.slice(2);
const eq=assert.deepEqual;
eq(rest,[]);assert(['write','read'].includes(mode));local(receipt,root,out);
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg,quality=status.jpgQuality;
const proof=read(receipt),prior=JSON.parse(proof),data={};
eq(prior.game,stickReturn.game);eq(prior.groups[441].both,4);
sharp.cache(false);sharp.concurrency(1);
const lab=await loadNight(dir,walk,stickReturn);
try{
  for(const hand of hands)data[hand]=await audit(lab,root,hand);
  eq(prior,result(stickReturn.game,hands.map(h=>data[h].record)));
}finally{await lab.close();}
const width=1280,pairs=640,raw=(width,height)=>({width,height,channels:3});
const record={game:prior.game,witness:sha(proof),quality,pictures:[]};
if(mode==='write')mkdirSync(out);
function keep(file,b){
  const path=join(out,file),s=statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+b.length+65536);
  if(mode==='write')write(path,b,{flag:'wx',flush:true});
  assert(read(path).equals(b),file);
}
const fonts='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{maxBuffer:1e6,env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
function heading(title,note,first){
  function text(s,pt,bold){
    const style=['-font',fonts+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
    const [w,h]=mag([...style,'label:'+s,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(h<60);return {style,w};
  }
  const a=text(title,34,true),b=text(note,32,false),x=width-b.w-24;
  assert(x>a.w+62,[title,note,a.w,b.w]);
  return mag(['-size',width+'x60','xc:'+(first?'#142b37':'#08151e'),'-gravity','West',
    ...a.style,'-fill','#fff7e8','-annotate','+22+0',title,
    ...b.style,'-fill','#a7e5dc','-annotate','+'+x+'+0',note,'-depth','8','rgb:-']);
}

async function sheet(n,title,rows){
  const parts=[],used=[];
  let height=0;
  function add(rgb,h){eq(rgb.length,width*h*3);parts.push(rgb);height+=h;}
  for(const [hand,step,caption,note,kind='full'] of rows){
    const {v,images,record:r}=data[hand],src=images.get(step),photo=v.views.find(q=>q.step===step);
    eq(sha(src),photo.rgb);
    const row={hand,step,frame:photo.frame,kind,source:photo.rgb,labels:[caption,note]};
    add(heading(caption,note,!height),60);row.y=height;
    let rgb=src,h=pairs;
    if(kind!=='full'){
      assert(['before','after'].includes(kind));eq(step,441);
      const frame=r.frames.find(t=>t.step===step),m=photo.render;
      eq([frame.edgeMM,frame.held,frame.signal],[149,true,false]);
      assert(frame.eyes.every(e=>e.bands.every(b=>b.pale>0)));
      // Centre the detail on the measured contact in each eye. Never
      // move a crop between the two stages of the same frame.
      const w=160,tall=108,zoom=4;h=tall*zoom;
      row.crops=[];const eyes=[];
      for(const i of [0,1]){
        const {bands}=frame.eyes[i],a=bands[0].letters,b=bands[1].letters;
        const cx=Math.round((Math.min(a[0],b[0])+Math.max(a[1],b[1]))/2);
        const cy=Math.round((a[2]+b[3])/2);
        const crop={left:i*pairs+cx-w/2,top:cy-tall/2,width:w,height:tall};
        const slot=m.draws.findIndex(d=>d.eye===i&&d.name==='xr words prompt');
        const {bare}=undoPrompt(src,i,m.pairs[slot]);
        const input=kind==='before'?bare:src;
        const buf=await sharp(input,{raw:raw(width,pairs)}).extract(crop)
          .resize(w*zoom,h,{kernel:'nearest'}).raw().toBuffer();
        eq(buf.length,3*pairs*h);eyes.push(buf);row.crops.push({...crop,zoom});
      }
      rgb=Buffer.alloc(width*h*3);
      for(let i=0;i<2;i++)for(let y=0;y<h;y++){
        const k=pairs*3*y;eyes[i].copy(rgb,(width*y+i*pairs)*3,k,k+3*pairs);
      }
    }
    row.panel=sha(rgb);row.height=h;used.push(row);add(rgb,h);
  }
  const [low,high]=status.pictureWidth;
  assert(width>=low&&width<=high&&height<=status.pictureMaxHeight);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
    .replace('<width>',width).replace('<height>',height);
  const whole=Buffer.concat(parts);eq(whole.length,width*height*3);
  const jpg=await sharp(whole,{raw:raw(width,height)}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const pixels=await sharp(jpg,{failOn:'warning'}).removeAlpha().raw().toBuffer();
  eq(pixels.length,whole.length);keep(name,jpg);
  const p={n,name,width,height,bytes:jpg.length,before:sha(whole),sha:sha(jpg),rgb:sha(pixels),used};
  record.pictures.push(p);console.log(name,p.bytes,p.sha);
}

await sheet(838,'Pulling the Security office locker open with the left grip and stepping back out in emulated VR',[
  ['left',307,'Pull the locker open','Left grip'],
  ['left',421,'Look out from hiding','Flashlight off'],
  ['left',526,'Back in the Security office','After the push']
]);
await sheet(839,'Right grip at the start of the push and at 149 and 150 mm in both emulated eyes',[
  ['right',432,'Take the handle','Right grip'],
  ['right',441,'Still inside','149 mm'],
  ['right',442,'Exit requested','150 mm at the handle']
]);
await sheet(840,'Where the exit instructions cross the handle with each grip at 149 mm',[
  ['left',441,'Left grip before the text','4× detail','before'],
  ['left',441,'Left grip with the text','Same frame','after'],
  ['right',441,'Right grip before the text','4× detail','before'],
  ['right',441,'Right grip with the text','Same frame','after']
]);
for(const i of [0,2]){
  const rows=record.pictures.at(-1).used,[a,b]=rows.slice(i,i+2);
  eq([a.frame,a.crops,a.source],[b.frame,b.crops,b.source]);assert(a.panel!==b.panel);
}
const manifest=Buffer.from(JSON.stringify(record,null,2)+'\n');
keep('record.json',manifest);eq(readdirSync(out).sort(),['record.json',...record.pictures.map(p=>p.name)].sort());
console.log('Sheet record SHA-256',sha(manifest));
