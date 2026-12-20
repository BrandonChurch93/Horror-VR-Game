// R491. From the original stereo frames at unchanged exposure. The
// two details for each object share one crop in both eyes at both times.
// node tools/lib/floor-stills.mjs GAME DOCK DROPS REPORT write|read OUT
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {basename,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {local,receipt} from './inset-saved.mjs';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {eye} from './dock-throw-route.mjs';
import {inspect} from './floor-check.mjs';

const eq=assert.deepEqual,band=60,width=4*eye;
const modes=['tins','tins-held','cart','cart-held'];
export function layout(a){
  const {N7:t,N12:c}=a.checked;
  eq([t.flight,t.old.onFloor,c.flight,c.old.onFloor],[26,false,29,true]);
  eq([t.travel,c.travel,t.gesture.speed,c.gesture.speed,c.gesture.gap],[0,0,0,0,.2]);
  const used=new Set();
  function row(source,label,left,right,alarm=false,detail=false){
    const f=a.visits[source].pixels.photos.find(r=>r.label===label);
    // The complete view of the bottles at contact also supplies the
    // last close-up. No repeated view at the same magnification.
    const id=f?.rgb+':'+detail;
    assert(f&&!f.black&&!used.has(id),source+' '+label);used.add(id);
    return [source,label,left,right+(detail?'   /   4× detail':'   /   2×'),alarm];
  }
  const cm=y=>(100*y).toFixed(1)+' cm above the floor';
  return [
    [905,'Paint tins held and dropped in the Workshop in both emulated eyes',[
      row('tins','approach','A tray stands in for paint tins','Workshop'),
      row('tins-held','at-23','Keeping the left grip shut','Step 23'),
      row('tins','at-23','Grip open: '+cm(t.old.observed[1]),'Step 23',true)]],
    [906,'Spray bottles held and released at the cleaning cart in emulated VR',[
      row('cart','approach','The cleaning cart','Service corridor'),
      row('cart-held','at-29','Grip shut: a box for the bottles','Step 29'),
      row('cart','at-29','Grip open: pickup prompt returns','Step 29',true)]],
    [907,'Last airborne step and first floor contact for both drops in emulated VR',[
      row('tins','at-25','Tins: '+cm(t.lastAir[1]),'Step 25',false,true),
      row('tins','at-26','Tins on the floor','Step 26',true,true),
      row('cart','at-28','Bottles: '+cm(c.lastAir[1]),'Step 28',false,true),
      row('cart','at-29','Bottles on the floor','Step 29',true,true)]]
  ];
}

// Centre one crop per pair on the union of the lower change boxes.
// The upper band is visible in 906. Never track the object between frames.
export function regionOf(a,source,detail){
  if(!detail)return [0,0,eye,eye,2];
  const {change}=source==='tins'?a.checked.N7:a.checked.N12;
  const intervals=change.bands.lower.map(b=>b.box);
  const start=(i,w)=>{
    const lo=Math.min(...intervals.map(b=>b[i])),hi=Math.max(...intervals.map(b=>b[i+2]));
    assert(hi-lo<w);
    return Math.max(0,Math.min(eye-w,Math.floor((lo+hi+1-w)/2)));
  };
  return [start(0,160),start(1,115),160,115,4];
}

export async function make(game,dock,dir,report,mode,out){
  local(game,dock,dir,report,out);assert(['write','read'].includes(mode));
  sharp.cache(false);sharp.concurrency(1);
  const a=await inspect(game,dock,dir);
  receipt('read',report,a,'Floor audit');
  const cfg=JSON.parse(read('config/showcase.json')),st=cfg.status,quality=st.jpgQuality;
  const plates=layout(a),sources=Object.fromEntries(modes.map(k=>[k,a.visits[k].record]));
  eq(width,1280);assert(width>=st.pictureWidth[0]&&width<=st.pictureWidth[1]);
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
    let height=0;const used=[],parts=[];
    for(const [source,label,left,right,alarm] of rows){
      const region=regionOf(a,source,n===907),[x,y,w,h,scale]=region,panelHeight=h*scale;
      eq(2*w*scale,width);
      const {n:size,photos}=a.visits[source].pixels,f=photos.find(o=>o.label===label);
      eq(size,eye);const webp=read(join(dir,source,label+'.webp'));eq(sha(webp),f.webp);
      const image=sharp(webp).removeAlpha();
      eq(sha(await image.clone().raw().toBuffer()),f.rgb);
      const b=Buffer.alloc(3*width*panelHeight);
      for(const side of [0,1]){
        const pixels=await image.clone().extract({left:x+side*size,top:y,width:w,height:h})
          .resize(width/2,panelHeight,{kernel:'nearest'}).raw().toBuffer();
        const pitch=3*width/2;eq(pixels.length,pitch*panelHeight);
        for(let i=0;i<panelHeight;i++)pixels.copy(b,(2*i+side)*pitch,i*pitch,(i+1)*pitch);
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
  console.log('Floor pictures',sha(bytes));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2);eq(args.length,6);await make(...args);
}
