// R490. All 320 x 320 pixels of each eye, repeated 2 x 2 at their
// actual exposure. Picture 903 repeats both originals as two paired
// 10x details below them. Captions occupy rows outside the views.
// node tools/lib/dock-throw-stills.mjs GAME VISITS REPORT write|read OUT
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {basename,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {local,receipt} from './inset-saved.mjs';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {eye} from './dock-throw-route.mjs';
import {inspect} from './dock-throw-check.mjs';

const eq=assert.deepEqual,band=60,heightOfEye=eye*2,width=4*eye;
export function layout(a){
  const s=a.swing.result,d=a.drop.result;
  eq([s.flight,s.hand.prediction[2],s.hand.within,s.base.within,a.hold.result.cue],[41,45,false,true,null]);
  eq([d.flight,d.travel,a.late.result.flight,a.late.result.travel],[29,0,29,0]);
  const used=new Set();
  const row=(source,label,left,right,alarm=false)=>{
    const f=a[source].pixels.photos.find(r=>r.label===label);
    assert(f&&!f.black&&!used.has(f.rgb),source+' '+label);used.add(f.rgb);
    return [source,label,left,right+'   /   2×',alarm];
  };
  return [
    [901,'The Loading dock jar on the floor and held in the left glove in emulated VR',[
      row('swing','approach','One jar stands in for the bottles','Loading dock'),
      row('swing','turned','Turning toward the van','Left grip shut'),
      row('hold','at-3','End of the swing, still holding','Grip shut')]],
    [902,'Letting go and throwing the jar past the pallets in emulated VR',[
      row('swing','at-3','Letting go at the same spot','Step 3',true),
      row('swing','at-12','The jar clears the glove','Step 12'),
      row('swing','at-25','Falling past the pallets','Step 25')]],
    [903,'The jar breaking beside the pallets with close-ups of both emulated eyes',[
      row('swing','at-40','Just above the floor','Step 40'),
      row('swing','at-41','The jar breaks by the van','Step 41',true),
      ['swing','at-40','At the edge of the pallets','Step 40   /   10×',false],
      ['swing','at-41','Shards on the floor','Step 41   /   10×',true]]],
    [904,'Dropping the jar straight down and breaking it in both emulated eyes',[
      row('drop','at-3','Letting go without a swing','Step 3'),
      row('drop','at-25','Still falling straight down','Step 25'),
      row('drop','at-29','Pieces on the floor','Step 29',true)]]
  ];
}

export async function make(game,dir,report,mode,out){
  local(game,dir,report,out);assert(['write','read'].includes(mode));
  sharp.cache(false);sharp.concurrency(1);
  const a=await inspect(game,dir);
  receipt('read',report,a,'Dock throw audit');
  const cfg=JSON.parse(read('config/showcase.json')),st=cfg.status,quality=st.jpgQuality;
  const plates=layout(a),sources=Object.fromEntries(['swing','hold','drop'].map(k=>[k,a[k].record]));
  eq([width,heightOfEye],[1280,640]);
  assert(width>=st.pictureWidth[0]&&width<=st.pictureWidth[1]);
  assert(plates.length>=st.attachments[0]&&plates.length<=st.attachments[1]);
  const record={game:a.game.game,audit:sha(read(report)),sources,band,quality,pictures:[]};
  if(mode==='write')mkdirSync(out);
  function keep(name,b){
    eq(basename(name),name);const file=join(out,name);
    if(mode==='write'){
      const s=statfsSync('.');assert(s.bavail*s.bsize>2101248*1024+b.length+65536);
      write(file,b,{flag:'wx',flush:true});
    }
    assert(read(file).equals(b),name);
  }
  for(const [n,what,rows] of plates){
    const used=[],parts=[];
    let height=0;
    for(const [source,label,left,right,alarm] of rows){
      const detail=n===903&&used.length>=2;
      const region=detail?[138,147,64,28,10]:[0,0,eye,eye,2];
      const [x,y,w,h,scale]=region,panelHeight=h*scale;
      eq(2*w*scale,width);
      if(detail){
        for(const {box:[x0,y0,x1,y1]} of a.impact.swing.boxes)
          assert(x<=x0&&x1<x+w&&y<=y0&&y1<y+h);
      }
      const {n:size,photos}=a[source].pixels,f=photos.find(o=>o.label===label);
      eq(size,eye);const webp=read(join(dir,source,label+'.webp'));eq(sha(webp),f.webp);
      const image=sharp(webp).removeAlpha();
      eq(sha(await image.clone().raw().toBuffer()),f.rgb);
      const b=Buffer.alloc(3*width*panelHeight);
      for(const side of [0,1]){
        const view=await image.clone().extract({left:x+side*size,top:y,width:w,height:h})
          .resize(width/2,panelHeight,{kernel:'nearest'}).raw().toBuffer();
        const pitch=3*width/2;eq(view.length,pitch*panelHeight);
        for(let i=0;i<panelHeight;i++)view.copy(b,(2*i+side)*pitch,i*pitch,(i+1)*pitch);
      }
      parts.push(heading(left,right,alarm),b);
      used.push({source,label,left,right,alarm,visit:sources[source],
        step:f.step,t:f.t,y:height+band,height:panelHeight,size,region,
        rgb:f.rgb,eyes:f.eyes,panel:sha(b)});
      height+=band+panelHeight;
    }
    assert(height<=st.pictureMaxHeight);
    const raw=Buffer.concat(parts);eq(raw.length,3*width*height);
    const jpg=await sharp(raw,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,raw.length);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',what)
      .replace('<width>',width).replace('<height>',height);
    keep(name,jpg);
    record.pictures.push({n,name,width,height,used,before:sha(raw),bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb)});
    console.log(name,jpg.length,sha(jpg),sha(rgb));
  }
  const bytes=Buffer.from(JSON.stringify(record,null,2)+'\n');keep('record.json',bytes);
  eq(readdirSync(out).sort(),[...record.pictures.map(p=>p.name),'record.json'].sort());
  console.log('Dock throw pictures',sha(bytes));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2);eq(args.length,5);await make(...args);
}
