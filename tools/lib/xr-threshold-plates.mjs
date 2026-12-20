// R492. One held left-eye pair per doorway. The turning comparison uses two
// independent visits with the optional effect on. The last two scenes are
// separate nights; neither is a full-length playthrough.
// node tools/lib/xr-threshold-plates.mjs CHECKOUT SHOTS PRIOR write|read OUT
import fs from 'node:fs';
import {join,basename} from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './xr-split-evidence.mjs';
import {inspect} from './xr-threshold-read.mjs';

const read=fs.readFileSync,eq=assert.deepEqual;
const {status,export:format}=JSON.parse(read('config/showcase.json'));
const width=1280,raw=height=>({raw:{width,height,channels:3}});
const layouts=[
  [915,'Tablet held on both sides of three doorways and the old bell prompt on Camera 3 in emulated VR',[
    ['Dock to corridor','Camera 3   /   Old bell prompt',['door-D1-before','door-D1-past'],true],
    ['Dock to Storage','Camera 4   /   Sculpture court',['door-D6-before','door-D6-past']],
    ['Corridor to Great Hall','Camera 5   /   Antiquities',['door-D11-before','door-D11-past']]]],
  [916,'Optional dark border during a right stick turn in both emulated eyes before and now',[
    ['Earlier turn','Dark border on   /   Both eyes',['older-edge-on'],true],
    ['Current turn','Dark border on   /   Both eyes',['edge-on']]]],
  [917,'Statue stand-in catch and title followed by a separate short dawn test in emulated VR',[
    ['Statue stand-in','Extended catch test',['catch'],true],
    ['After the cut to black','Night 1 report',['ended']],
    ['Separate 12-second night','Front doors at dawn',['dawn']]]]
];

export async function plates(root,folder,previous) {
  const {summary,rgb}=await inspect(root,folder,previous,true);
  const f=summary.frames['edge-on'];
  eq(f.turn.map(a=>[a.oldBlack,a.newBlack,a.centre[0].changed]),[[58483,0,0],[58474,0,0]]);
  const {doorways:d,controls:c,ending:e}=summary.visit;
  eq([d.positions,c.edge,e.who],[12,1,'statue']);assert(d.excess<=d.allowance);
  const older={file:f.prior,decoded:sha(rgb['older-edge-on'])};
  const pictures=[],images=[];
  for(const [n,title,rows] of layouts){
    const parts=[],used=[];
    for(const [left,right,ids,warn=false] of rows){
      eq(ids.length,n===915?2:1);eq(warn,used.length===0);
      const bar=heading(left,right,warn);
      eq(bar.length,60*width*3);
      // Two adjacent 320x320 views, pixel doubled. No interpolation,
      // desaturation, exposure change, cropping within an eye or overlays.
      const band=Buffer.alloc(640*width*3);
      const eyes=[0,1].map(i=>[ids[i]??ids[0],ids.length===2?0:i]);
      for(const [j,[tag,k]] of eyes.entries()){
        const b=rgb[tag];eq(b.length,320*640*3);
        for(let y=0;y<320;y++)for(let x=0;x<320;x++){
          const v=b.readUIntBE(3*(y*640+k*320+x),3);
          const dst=3*(y*2*width+j*640+x*2);
          band.writeUIntBE(v,dst,3);band.writeUIntBE(v,dst+3,3);
        }
      }
      for(let h=0;h<640;h+=2)band.copy(band,(h+1)*3*width,h*3*width,(h+1)*3*width);
      used.push({left,right,eyes,y:60+700*used.length,sha:sha(band)});
      parts.push(bar,band);
    }
    const height=700*rows.length;
    assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
    const name=format.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    eq(basename(name),name);assert(Buffer.byteLength(name)<255);
    const pixels=Buffer.concat(parts);eq(pixels.length,height*width*3);
    const jpg=await sharp(pixels,raw(height)).jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const decoded=await sharp(jpg).raw().toBuffer();eq(decoded.length,pixels.length);
    images.push([name,jpg]);
    pictures.push({n,name,width,height,used,sha:sha(jpg),bytes:jpg.length,rgb:sha(decoded),master:sha(pixels)});
  }
  eq(new Set(pictures.map(p=>p.name)).size,pictures.length);
  assert(pictures.length>=status.attachments[0]&&pictures.length<=status.attachments[1]);
  return {images,record:{quality:status.jpgQuality,summary,older,pictures}};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,shots,previous,op,folder,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(folder&&['write','read'].includes(op));
  const {images,record}=await plates(root,shots,previous);
  images.push(['record.json',Buffer.from(JSON.stringify(record,null,2)+'\n')]);
  if(op==='write'){
    const st=fs.statfsSync('.');
    assert(st.bsize*st.bavail>2101248*1024+2e6+images.reduce((n,[,b])=>n+b.length,0));
    fs.mkdirSync(folder);
  }
  for(const [name,b] of images){
    const file=join(folder,name);
    if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
    assert(b.equals(read(file)));console.log(name,b.length,sha(b));
  }
  eq(fs.readdirSync(folder).sort(),images.map(([name])=>name).sort());
}
