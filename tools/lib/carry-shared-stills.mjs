// R575. Read exactly the compared runs. Left eye, then right eye, at
// twice native size, no overlay or exposure change on either picture.
// node tools/lib/carry-shared-stills.mjs HOLD_A HOLD_B DROP_A DROP_B write|read DEST
import fs from 'node:fs';
import {basename,dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {sha,hz} from './listener-walk.mjs';
import {control,joined,readVisit} from './carry-shared-live.mjs';
import {heading} from './second-xr-stills.mjs';
import {unpack} from './van-xr-pixels.mjs';

const eq=assert.deepEqual,read=fs.readFileSync;
const keys=['old','new','before','now'];
const games=[control,joined,control,joined];
const sheets=[
  [1067,'Holding the jar when the left controller loses tracking in emulated VR',[
    ['new raised','Loading dock: jar in the left glove','Both eyes at 2×',false],
    ['old miss','Before: tracking lost','Jar jumps 479 mm',true],
    ['new miss','Now: same tracking loss','Jar stays put',false]]],
  [1068,'A still drop before and after the grip fix and the break on the floor in emulated VR',[
    ['before four','Before: just after release','52 mm jump at release',true],
    ['now four','Now: same opening','No jump at release',false],
    ['now down','Looking down at the pieces','One break',false]]],
  [1069,'The jar when the hand moves out of sight and returns open in emulated VR',[
    ['new away','Last tracked grip','Hand closed',false],
    ['new lost','Tracking lost','Same jar position',false],
    ['new open','Hand returns open elsewhere','546 mm jump',true]]]
];
function regular(f){
  eq(fs.realpathSync(f),resolve(f));assert(fs.lstatSync(f).isFile());return read(f);
}
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
function where(v,label){
  const rows=v.log.filter(q=>q.label===label);eq(rows.length,1);return rows[0];
}
const bottom=q=>[q.carrier.at[0],q.carrier.at[1]-q.body.height/2,q.carrier.at[2]];
function compare(a,b,c,d){
  eq(hz,60);
  for(const [first,next] of [[a,b],[c,d]]){
    eq(first.log.map(q=>[q.controls,q.rig,q.loss,q.clock]),next.log.map(q=>[q.controls,q.rig,q.loss,q.clock]));
    eq(first.shots[0].frames[0].image,next.shots[0].frames[0].image);
  }
  for(const [i,v] of [a,b].entries()){
    const raised=where(v,'raised'),miss=where(v,'miss'),lost=where(v,'lost'),open=where(v,'open');
    eq([raised.game.steps,miss.game.steps,miss.shown,miss.loss,miss.body.holding],[1092,1093,false,'both',2]);
    eq(Math.round(distance(bottom(raised),bottom(miss))*1000),i?0:479);
    eq([lost.game.steps,lost.loss,lost.body.holding,lost.shown],[1168,'both',2,false]);
    eq([open.game.steps,open.loss,open.thrown.speed,open.body.air],[1173,null,0,true]);
    eq(Math.round(distance(bottom(lost),open.thrown.foot)*1000),i?546:102);
    if(i)eq(where(v,'away').carrier,lost.carrier);
  }
  for(const [i,v] of [c,d].entries()){
    const held=where(v,'held'),open=where(v,'open'),four=where(v,'four'),down=where(v,'down');
    eq([held.body.holding,open.loss,open.thrown.speed,four.game.steps,four.body.air],[2,'grip',0,1097,true]);
    const p=open.thrown.foot??open.thrown.carry;
    eq(Math.round(distance(bottom(held),p)*1000),i?0:52);
    eq([down.body.broken,down.game.steps,down.body.position],[true,1121,[p[0],0,p[2]]]);
    eq(v.beats.flatMap(b=>b.sounds.filter(q=>q.thing==='N3').map(q=>q.kind)),['shatter']);
  }
}
export async function print(dirs,op,folder){
  const cfg=JSON.parse(read('config/showcase.json')).status;
  const quality=cfg.jpgQuality,width=1280,h=640,band=60,channels=3,height=(h+band)*3;
  eq(dirs.length,4);assert(['write','read'].includes(op));eq(new Set(dirs.map(f=>resolve(f))).size,4);
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  const dest=resolve(folder),w=resolve('out/work');
  eq(dirname(dest),w);eq(fs.realpathSync(w),w);
  if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
  const data=dirs.map((d,i)=>readVisit(i<2?'hold':'drop',d,games[i]));
  const [a,b,c,d]=data.map(q=>q.v);
  eq(a.summary,c.summary);eq(b.summary,d.summary);
  eq(a.commands,b.commands);eq(c.commands,d.commands);eq(a.program,b.program);eq(c.program,d.program);
  for(const v of [a,b,c,d])eq([v.eye,v.version,v.card,v.iwer],[320,a.version,a.card,a.iwer]);
  compare(a,b,c,d);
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
