// Two views of the same five R492 frames. No lit "empty" image is inferred.
// node tools/lib/xr-opening-plates.mjs CHECKOUT SHOTS OLD write|read OUT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync as run} from 'node:child_process';
import {basename,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {opening} from './xr-opening-read.mjs';
import {sha} from './xr-split-evidence.mjs';
import {heading} from './second-xr-stills.mjs';

const eq=assert.deepEqual,read=fs.readFileSync;
const {status,export:names}=JSON.parse(read('config/showcase.json'));
const raw=(width,height)=>({raw:{width,height,channels:3}});
const write=(canvas,w,x,y,pixels,cw,ch)=>{
  eq(pixels.length,3*cw*ch);assert(x>=0&&y>=0&&x+cw<=w&&(y+ch)*w*3<=canvas.length);
  for(let j=0;j<ch;j++)pixels.copy(canvas,3*((y+j)*w+x),3*j*cw,3*(j+1)*cw);
};
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
function band(height,cells,background='#122631',key=false) {
  const w=1440,mag=a=>run('magick',a,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:1200000});
  const args=['-size',w+'x'+height,'xc:'+background,'-gravity','West'];
  let right=0;
  for(const [x,label,size,bold=false,color='#f8f4ea'] of cells) {
    const style=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(size)];
    const [width,h]=mag([...style,'label:'+label,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(x>=right&&x+width<=w-16&&h<=height-8&&width>0,'text: '+[label,width,h,x,right]);
    args.push(...style,'-fill',color,'-annotate','+'+x+'+0',label);right=x+width+12;
  }
  if(key)args.push('-fill','#58798d','-draw','rectangle 28,24 53,49','-fill','#ffb55b','-draw','rectangle 678,24 703,49');
  const b=mag([...args,'-depth','8','rgb:-']);eq(b.length,3*w*height);return b;
}

// The map is deliberately a separate column: the other two are in-game RGB.
// Left eye only. Verify the crop includes every difference above either cutoff.
function mask(a,b,r){
  const m=Buffer.alloc(3*320*320);
  let strong=0,weak=0,both=0;
  for(let y=0;y<320;y++)for(let x=0;x<320;x++){
    const k=3*(y*640+x),i=3*(y*320+x);
    const R=a[k]-b[k],G=a[k+1]-b[k+1],B=a[k+2]-b[k+2];
    const low=Math.abs(R+G+B)>9,high=Math.abs(2126*R+7152*G+722*B)>120000;
    if(low||high)assert(x>=100&&x<220&&y>=72&&y<232);
    strong+=+high;weak+=+(low&&!high);both+=+(low&&high);
    m.set(high?[255,181,91]:low?[88,121,141]:[8,16,22],i);
  }
  eq([strong,weak+both],[r.over12.bright+r.over12.dark,r.changed]);
  return {m,counts:{weak,strong,both}};
}
function scale(src,w,x,y,n,h,s){
  assert(x>=0&&y>=0&&x+n<=w&&(y+h)*w*3<=src.length);
  const tile=Buffer.alloc(n*h*s*s*3);
  for(let j=0;j<h*s;j++)for(let i=0;i<n*s;i++){
    const k=3*((y+Math.floor(j/s))*w+x+Math.floor(i/s));
    tile.writeUIntBE(src.readUIntBE(k,3),3*(j*n*s+i),3);
  }
  return tile;
}

export async function boards(root,shots,previous) {
  const {summary,rgb}=await opening(root,shots,previous),out=[];
  const rows=[],wide=[],crops=[],tight=[];
  for(const [id,name] of [['empty','Workshop   /   Empty lane'],['near','Statue stand-in   /   3 m'],['far','Statue stand-in   /   6 m']]){
    const tile=scale(rgb[id],640,0,0,640,320,2);
    wide.push(heading(name,'Both eyes   /   Flashlight off',false),tile);
    rows.push({id,x:0,y:rows.length*700+60,sha:sha(tile)});
  }
  tight.push(band(86,[[28,'Statue stand-in',42,true],[914,'Left eye   /   4× detail',39,false,'#a5dae5']]));
  for(const [id,d] of [['near',3],['far',6]]) {
    const {m,counts}=mask(rgb[id],rgb.empty,summary.pairs[id][0]);
    const labels=band(70,[[28,d+' m   /   Light off',36,true],[508,'Light on',36,true],
      [988,'Off vs. empty',36,true,'#ffcb87']],'#1a303e');
    const row=Buffer.alloc(1440*640*3),cells=[];
    for(const [col,src] of [id,id+'Lit','map'].entries()){
      const isMap=src==='map';
      const tile=scale(isMap?m:rgb[src],isMap?320:640,100,72,120,160,4);
      const x=480*col;
      write(row,1440,x,0,tile,480,640);
      cells.push({src,x,y:156+710*crops.length,sha:sha(tile)});
    }
    tight.push(labels,row);crops.push({id,counts,cells});
  }
  tight.push(band(74,[[72,'Small change from empty',34],[722,'Larger change in brightness',34]],'#122631',true));
  async function finish(n,title,w,h,parts,used){
    const pixels=Buffer.concat(parts);eq(pixels.length,3*w*h);
    assert(w>=status.pictureWidth[0]&&w<=status.pictureWidth[1]&&h<=status.pictureMaxHeight);
    const name=names.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',w).replace('<height>',h);
    eq(name,basename(name));
    const b=await sharp(pixels,raw(w,h)).jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const decoded=await sharp(b).raw().toBuffer();
    out.push({b,pixels,record:{n,name,width:w,height:h,used,sha:sha(b),bytes:b.length,rgb:sha(decoded),master:sha(pixels)}});
  }
  await finish(910,'Workshop spray booth with the lane empty and the Statue at three and six metres in emulated VR',
    1280,2100,wide,rows);
  await finish(911,'Flashlight off and on with a separate contrast map for the Statue in the left eye',
    1440,1580,tight,crops);
  assert(out.length>=status.attachments[0]&&out.length<=status.attachments[1]);
  return {out,record:{summary,quality:status.jpgQuality,pictures:out.map(v=>v.record)}};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,shots,old,op,path,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(path&&['write','read'].includes(op));
  const {out,record}=await boards(root,shots,old);
  if(op==='write'){
    const st=fs.statfsSync('.');assert(st.bsize*st.bavail>2101248*1024+2e6+out.reduce((m,p)=>m+p.b.length,0));
    fs.mkdirSync(path);
  }
  function file(name,b){
    const p=join(path,name);if(op==='write')fs.writeFileSync(p,b,{flag:'wx',flush:true});
    assert(b.equals(read(p)));console.log(name,b.length,sha(b));
  }
  out.forEach(p=>file(p.record.name,p.b));
  file('record.json',Buffer.from(JSON.stringify(record,null,2)+'\n'));
  eq(fs.readdirSync(path).sort(),[...out.map(p=>p.record.name),'record.json'].sort());
}
