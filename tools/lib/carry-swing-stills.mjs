// R573 and R574 are two separate comparisons with the same parent.
// Left eye first, nearest-neighbour doubling. No game pixel is painted over.
// node tools/lib/carry-swing-stills.mjs OLD FIXED BASE DRAWING write|read DEST
import fs from 'node:fs';
import {basename,dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {sha,hz} from './listener-walk.mjs';
import {load,original} from './carry-loss-live.mjs';
import {readSwing,sourceOf} from './carry-swing-live.mjs';
import {heading} from './second-xr-stills.mjs';
import {unpack} from './van-xr-pixels.mjs';

const eq=assert.deepEqual,read=fs.readFileSync;
const keys=['old','new','base','drawing'];
const games=[original,'4e69c095ac7ce2bc8989786e81263ad2d3f5a7af',
  original,'591eb48a0808e201f478fef3192128b34d490380'];
const sheets=[
  [1064,'Still left hand and a missing grip reading before and after the fix in emulated VR',[
    ['new held','Loading dock: holding still','Both eyes at 2×',false],
    ['old four','Before: an unintended throw','3.14 m/s at release',true],
    ['new four','Now: the jar drops','0 m/s at release',false]]],
  [1065,'The jar falling straight down and breaking on the Loading dock floor in emulated VR',[
    ['new ten','Falling below the glove','Base 90 cm above floor',false],
    ['new eighteen','Still directly below the release','Base 56 cm above floor',false],
    ['new down','Looking down at the pieces','No sideways drift',false]]],
  [1066,'Jar position on tracking loss and return in the rejected drawing trial in emulated VR',[
    ['base lost','Original: hand tracking lost','Jar shifts left',true],
    ['drawing lost','Rejected trial: same moment','Jar stays put',true],
    ['drawing open','Tracking returns with grip open','55 cm jump in trial',true]]]
];
function regular(f){
  eq(fs.realpathSync(f),resolve(f));assert(fs.lstatSync(f).isFile());return read(f);
}
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
function where(v,label){
  const rows=v.log.filter(q=>q.label===label);eq(rows.length,1);return rows[0];
}
function checkDrop(a,b){
  eq(hz,60);
  for(const l of ['held','open','four','ten','eighteen','down']){
    const x=where(a,l),y=where(b,l);
    for(const p of ['controls','rig','grip','loss','clock','asked','head'])eq(x[p],y[p]);
    eq(y.item.code,'N3');eq(x.item.code,'N3');
  }
  eq(a.shots[0].frames[0].image,b.shots[0].frames[0].image);
  for(const [i,v] of [a,b].entries()){
    const held=where(v,'held'),open=where(v,'open'),four=where(v,'four');
    eq([held.game.steps,held.body.holding,held.swing.speed,held.loss],[1092,2,0,null]);
    eq([open.game.steps,open.loss,open.body.holding,open.body.air],[1093,'grip',-1,true]);
    eq([four.game.steps,four.body.air,four.thrown],[1097,true,open.thrown]);
    eq(+open.thrown.speed.toFixed(2),i?0:3.14);
  }
  const launch=where(b,'open').thrown.foot;
  eq(launch,where(a,'open').thrown.foot);
  eq(Math.round(distance(launch,where(b,'held').body.position)*1000),52);
  for(const [label,step,y] of [['ten',1103,90],['eighteen',1111,56],['down',1121,0]]){
    const r=where(b,label);
    eq([r.game.steps,Math.round(r.item.y*100),r.body.broken,r.body.air],[step,y,!y,!!y]);
    eq([r.item.x,r.item.z],[launch[0],launch[2]]);
  }
}
function checkDrawing(a,b){
  eq(a.commands,b.commands);eq(a.beats,b.beats);
  for(const [i,v] of [a,b].entries()){
    const lost=where(v,'lost'),last=where(v,'unseen'),open=where(v,'open');
    eq([lost.game.steps,lost.loss,lost.body.holding,lost.shown],[1168,'both',2,false]);
    eq([last.game.steps,last.loss,last.body.holding,last.controls.left.buttons[1]],[1172,'both',2,0]);
    eq(last.carrier.at,lost.carrier.at);
    eq([open.game.steps,open.loss,open.thrown.speed,open.body.air],[1173,null,0,true]);
    const p=last.carrier.at.slice();p[1]-=last.body.height/2;
    eq(Math.round(distance(p,open.thrown.foot)*100),i?55:10);
    eq(Math.round(distance(p,last.body.position)*100),i?63:0);
  }
  eq(a.shots.at(-1).frames[0].image.rgb,b.shots.at(-1).frames[0].image.rgb);
}
export async function print(dirs,op,folder){
  const cfg=JSON.parse(read('config/showcase.json')).status;
  const quality=cfg.jpgQuality,width=1280,h=640,band=60,channels=3,height=(h+band)*3;
  eq(dirs.length,4);assert(['write','read'].includes(op));eq(new Set(dirs.map(f=>resolve(f))).size,4);
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  const dest=resolve(folder),w=resolve('out/work');
  eq(dirname(dest),w);eq(fs.realpathSync(w),w);
  if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
  const data=dirs.map((d,i)=>(i<2?readSwing:load)(d,games[i]));
  const [a,b,c,d]=data.map(q=>q.v);
  eq(sourceOf(games[1]),b.summary.tree);
  eq(a.summary,c.summary);eq(a.commands,b.commands);eq(a.program,b.program);eq(c.program,d.program);
  for(const v of [a,b,c,d])eq([v.eye,v.version,v.card,v.iwer],[320,a.version,a.card,a.iwer]);
  checkDrop(a,b);checkDrawing(c,d);
  const pictures=[],files=new Map(),used=new Set();
  sharp.cache(false);sharp.concurrency(1);
  for(const [n,title,rows] of sheets){
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    eq(name,basename(name));
    const items=[],parts=[];
    for(const spec of rows){
      const [tag,left,right,warn]=spec,[key,label]=tag.split(' '),k=keys.indexOf(key);
      assert(k>=0&&!used.has(tag));used.add(tag);
      const {v,visit}=data[k],shots=v.shots.filter(q=>q.label===label);
      eq(shots.length,1);const [s]=shots,[f]=s.frames,x=v.log[s.index];
      eq([s.label,s.clock,s.step,s.frames.length,f.rig,f.mask],[x.label,x.clock,x.game.steps,1,x.rig,false]);
      eq(f.gl.map(g=>g.eye),['left','right']);assert(f.gl.every(g=>g.lit>0&&g.width===320&&g.height===320));
      const [raw]=await unpack(s,t=>regular(join(dirs[k],t)),v.eye);
      const doubled=await sharp(raw,{raw:{width:640,height:320,channels}})
        .resize(width,h,{kernel:'nearest'}).raw().toBuffer();
      eq(doubled.length,raw.length*4);
      const block=Buffer.concat([heading(left,right,warn),doubled]);
      eq(block.length,(h+band)*width*channels);parts.push(block);
      items.push({spec,step:s.step,visit,webp:f.image.webp,rgb:sha(raw),displayed:sha(doubled),master:sha(block)});
    }
    const master=Buffer.concat(parts);
    const bfr=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(bfr).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=parts.map((p,i)=>{
      const shown=rgb.subarray(i*p.length,(i+1)*p.length);
      let sum=0;for(let j=0;j<p.length;j++)sum+=Math.abs(p[j]-shown[j]);
      const mean=+(sum/p.length).toFixed(5);assert(mean<8);
      return {y:i*(h+band),height:h+band,rgb:sha(shown),mean};
    });
    pictures.push({n,name,width,height,items,master:sha(master),sha:sha(bfr),bytes:bfr.length,rgb:sha(rgb),metric});
    files.set(name,bfr);
  }
  const serial=Buffer.from(JSON.stringify({games,visits:data.map(x=>x.visit),quality,band,pictures},null,2)+'\n');
  files.set('record.json',serial);eq(files.size,4);
  if(op==='write'){
    const s=fs.statfsSync('.');
    assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((t,b)=>t+b.length+8192,0));
    fs.mkdirSync(dest);for(const [key,bytes] of files)
      fs.writeFileSync(join(dest,key),bytes,{flag:'wx',flush:true});
  }
  eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
  for(const [k,v] of files)assert(regular(join(dest,k)).equals(v));
  for(const p of pictures)console.log(p.n,p.name,p.sha,p.bytes);
  console.log('record.json',op,sha(serial));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,6);await print(args.slice(0,4),args[4],args[5]);
}
