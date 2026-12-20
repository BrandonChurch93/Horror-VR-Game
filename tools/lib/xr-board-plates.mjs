// Two different pages in the Quest emulator, not a full benchmark.
// node tools/lib/xr-board-plates.mjs CANDIDATE write|read OUT
// Keep the entire stereo pair for each and show the same two boards at
// an integer enlargement. No substituted text, sharpening or new light.
import assert from 'node:assert/strict';
import {lstatSync,readFileSync as read,writeFileSync,mkdirSync,statfsSync,readdirSync,realpathSync} from 'node:fs';
import {basename,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {plates} from './xr-strike-plates.mjs';
import {candidate,sha} from './xr-split-evidence.mjs';
import {heading} from './second-xr-stills.mjs';
import {intro,inspect} from './xr-pace-read.mjs';

const eq=assert.deepEqual;
const {status,export:pattern}=JSON.parse(read('config/showcase.json'));
const width=1280,height=1400;
const magnifier={left:34,top:96,width:256,height:128};

function detail(pixels){
  eq(pixels.length,3*640*320);
  const {left,top,width:w,height:h}=magnifier;
  assert(left>=0&&top>=0&&left+w<=320&&top+h<=320);
  eq([5*w,5*h],[width,640]);
  const b=Buffer.alloc(3*width*640);
  for(let y=0;y<h;y++){
    const dest=y*5*width*3;
    for(let x=0;x<w;x++){
      const v=pixels.readUIntBE(((y+top)*640+left+x)*3,3);
      for(let i=0;i<5;i++)b.writeUIntBE(v,dest+3*(5*x+i),3);
    }
    for(let i=1;i<5;i++)b.copy(b,dest+i*width*3,dest,dest+width*3);
  }
  return b;
}

export async function boards(c){
  const q=await inspect(c),r=c.reports(3).runs[0].probe;
  const full=r.person.probe,short=r.quest.probe;
  eq([full.done,full.n,short.done,short.n],[false,0,true,24]);
  eq(intro(full).at(-1),'Pull a trigger to start.');
  eq(q.normal,{scheduled:3600,completed:0});
  eq(q.quest.headset.map(v=>v.intervals),[11,11]);
  eq(q.quest.trip.moves.map(m=>[m.at,m.black]),[4,8,12,16,20].map(i=>[i,true]));
  const {record,files}=await plates(c,true);
  const both=record.pictures.find(p=>p.n===921),views=['probe-start','probe'];
  eq(both.used.map(s=>s.id),views);
  const original=files.find(([name])=>name===both.name);
  eq(sha(original[1]),both.sha);
  const frames={},used=[],rows=[];
  for(const [i,id] of views.entries()){
    const f=record.summary.frames[id];
    const b=read(join(c.root,f.path));eq(sha(b),f.file);
    eq(f.file,q.boards[1-i].sha256);
    const pixels=await sharp(b).removeAlpha().raw().toBuffer();
    eq(sha(pixels),f.decoded);frames[id]=f;
    const part=detail(pixels);
    const [left,right]=i===0?['Pull a trigger to start','Full test waiting   /   Left eye at 5x']:
      ['Two short laps','Emulated left eye at 5x   /   24 frames'];
    const bar=heading(left,right,!i);
    rows.push(bar,part);
    used.push({left,right,y:60+700*i,height:640,kind:'left',id,region:magnifier,scale:5,sha:sha(part)});
  }
  const n=922,pixels=Buffer.concat(rows);
  eq([both.width,both.height],[width,height]);
  const name=pattern.statusPicture.replace('NN',n).replace('<what it shows>',
    'Enlarged trigger instructions and results from two separate VR tests')
    .replace('<width>',width).replace('<height>',height);
  eq(pixels.length,width*height*3);eq(name,basename(name));
  assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  const jpg=await sharp(pixels,{raw:{width,height,channels:3}}).jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=sha(await sharp(jpg).raw().toBuffer());
  const pictures=[both,{n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(pixels)}];
  const summary={identity:q.identity,frames,speed:record.summary.speed,scope:q.scope};
  eq(summary.speed,{board:q.normal,report:q.result.readings[0].sha256});
  return {record:{quality:status.jpgQuality,summary,pictures},files:[original,[name,jpg]]};
}

export function store({record,files},op,dir){
  assert(op==='write'||op==='read');eq(realpathSync(resolve(dir,'..')),resolve(dir,'..'));
  assert(record.pictures.length>=status.attachments[0]&&record.pictures.length<=status.attachments[1]);
  const all=[...files,['record.json',Buffer.from(JSON.stringify(record,null,2)+'\n')]];
  eq(new Set(all.map(([f])=>f)).size,all.length);
  if(op==='write'){
    const st=statfsSync('.');
    assert(st.bsize*st.bavail>2101248*1024+2e6+all.reduce((n,[,b])=>n+b.length,0));
    mkdirSync(dir);
  }
  eq(realpathSync(dir),resolve(dir));
  for(const [f,b] of all){
    eq(f,basename(f));assert(Buffer.byteLength(f)<255);
    const p=join(dir,f);
    if(op==='write')writeFileSync(p,b,{flag:'wx',flush:true});
    const s=lstatSync(p);assert(s.isFile()&&s.nlink===1&&b.equals(read(p)));
    console.log(f,b.length,sha(b));
  }
  eq(readdirSync(dir).sort(),all.map(([f])=>f).sort());
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [game,op,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await boards(candidate(game)),op,dir);
}
