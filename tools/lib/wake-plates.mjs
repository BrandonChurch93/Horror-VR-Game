// QA 4. First run wake-window read and wake-verdict verify. Preserve
// scale and brightness. Each caption occupies its own pixels.
// node tools/lib/wake-plates.mjs REPORT LIVE --write|--verify OUT
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,statfsSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,tree,js,sha,size,digest} from './locker-night.mjs';
import {names,pairs} from './wake-study.mjs';

const [report,root,op,out]=process.argv.slice(2),eq=assert.deepEqual;
assert(['--write','--verify'].includes(op));
for(const path of [report,root,out])eq(dirname(resolve(path)),resolve('out/work'));
const raw=read(report),v=JSON.parse(raw),{pin,study,bank,records,totals}=v;
const {status,export:naming}=JSON.parse(read('config/showcase.json'));
const {width:W,height:H}=size;
eq([W,H,pin.game,pin.tree,pin.js],[1280,720,game,tree,js]);
const off='statue-release-m6',on='statue-keep';
eq(Object.keys(records),[...pairs,off,on]);
const reports={},inputs={},pictures=[],selections=[],files=[];
const frame=(id,key)=>reports[id].frames.find(v=>v.label===key);
const at=(id,key)=>frame(id,key).a;
const visit=id=>v.visits.find(r=>r.id===id);
for(const [id,hash] of Object.entries(records)){
  const bytes=read(join(root,id+'.json.gz')),z=JSON.parse(gunzipSync(bytes));
  const h=z.header,r=visit(id);
  eq([sha(bytes),h.id,h.study,h.bank,h.pin,h.size,z.script,z.errors],
    [hash,id,study,bank,pin,size,js,[]]);
  eq(h.query,{mode:'live',tier:'quest',seed:r.seed});
  eq([z.trace.reads,z.trace.rows.length,digest(z.trace.rows),z.frames.filter(p=>p.photo).length],
    [r.commands,r.callbacks,h.trace,r.photos]);
  reports[id]=z;
}
const ends=[56.25,56.5,55.5],rooms=['sculpture','dock','storage'];
for(const [i,who] of names.entries()){
  const a=who+'-front',b=who+'-back',f=at(a,'last'),g=at(b,'last');
  for(const id of [a,b]){
    const {room,wake,music,caught,warning,before,seen,sting}=visit(id);
    eq([room,wake,music,caught,warning,before,seen,sting],
      [rooms[i],50,50,ends[i],ends[i]-50,true,true,55]);
    eq([at(id,'wake').t,at(id,'coming').t,at(id,'last').phase,at(id,'catch').phase],
      [50,caught-.5,'night','caught']);
    eq(at(id,'last').k+1,at(id,'catch').k);
  }
  eq([f.k,f.t,f.torch],[g.k,g.t,g.torch]);eq(f.torch,i!==0);
  assert(f.view.drawn>0&&f.view.inFrame>0&&g.view.hi[2]<0);
  eq(g.view.behind,g.view.vertices);
  const v=visit(b);eq(v.rear,v.observed);
}
eq(at('listener-front','down').t,51);
const release=at(off,'catch'),held=at(on,'other');
eq([visit(on).seed,visit(off).seed,at(on,'held').t,at(on,'held').phase],[1913,1913,274,'night']);
eq([held.k,held.t,held.torch,held.phase],[release.k,270,true,'night']);
eq([release.t,release.torch,release.phase,release.caught.who],[270,false,'caught','statue']);
eq([at(off,'torch').torch,at(off,'coming').torch,at(on,'coming').torch],[true,false,true]);
eq([at(off,'coming').t,at(on,'coming').t],[269.5,269.5]);
eq(at(off,'torch').lens,at(on,'torch').lens);
eq(at(off,'coming').lens,at(on,'coming').lens);
const changes=(id,t)=>reports[id].trace.rows.find(r=>r.t===t).events
  .filter(e=>e.type==='wake'||e.type==='caught').map(e=>[e.type,e.who]);
eq(changes(off,270),[['wake','listener'],['caught','statue']]);
eq(changes(on,270),[['wake','listener']]);
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const full=(a,b,id,key,y=0,h=H)=>({labels:[a,b],h,shots:[{id,key,x:0,y}]});
const half=(id,key,x,y)=>({id,key,x,y});
const pair=(a,b,h,left,right)=>({labels:[a,b],h,shots:[left,right]});
const ink='#f5f3eb',mint='#aae4d6',gold='#f6c884',night='#0d171f',bar='#1b2c37';
sharp.cache(false);
async function make(n,title,section,description,rows){
  const head=86,strip=64,height=head+rows.reduce((s,r)=>s+strip+r.h,0);
  const layers=[],crops=[];
  assert(W>=status.pictureWidth[0]&&W<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  function put(input,left,top,w,h){
    eq(input.length,w*h*3);assert(left>=0&&left+w<=W&&top>=0&&top+h<=height);
    for(const p of layers)assert(left+w<=p.left||p.left+p.raw.width<=left||
      top+h<=p.top||p.top+p.raw.height<=top);
    layers.push({input,left,top,raw:{width:w,height:h,channels:3}});
  }
  function line(top,words,twin=false){
    const h=top?strip:head,pad=24,labels=[];
    const args=['-size',W+'x'+h,'xc:'+(top?bar:night)];
    let edge=0;
    for(const [i,word] of words.entries()){
      const face=font+(i&&!twin?'':'-Bold')+'.ttf',pt=top?(twin?29:30):(i?24:37);
      const style=['-font',face,'-pointsize',String(pt)];
      const [w,hh]=mag([...style,'label:'+word,'-format','%w %h','info:']).toString().split(' ').map(Number);
      const x=!i?pad:twin?W/2+pad:W-w-pad;
      assert(x>=edge+pad&&x+w<=W-pad&&hh<=h-4&&(!twin||i||x+w<=W/2-pad),word);
      edge=x+w;
      labels.push(...style,'-fill',i?(twin?ink:mint):top?ink:gold,
        '-gravity','West','-annotate','+'+x+'+0',word);
    }
    put(mag([...args,...labels,'-depth','8','rgb:-']),0,top,W,h);
  }
  line(0,[title,section+'   /   '+n]);
  let top=head;
  for(const r of rows){
    const w=W/r.shots.length;
    line(top,r.labels,r.shots.length>1);top+=strip;
    for(const [i,{id,key,x,y}] of r.shots.entries()){
      const f=frame(id,key),path=join(root,f.path),crop={left:x,top:y,width:w,height:r.h};
      eq([f.photo,f.path,f.a.viewport],[true,id+'-'+key+'.jpg',[W,H]]);
      assert(!inputs[path]);const original=read(path);eq(sha(original),f.hash);inputs[path]=f.hash;
      const b=await sharp(original).extract(crop).removeAlpha().raw().toBuffer();
      put(b,i*w,top,w,r.h);
      crops.push({id,key,path,crop,rgb:sha(b),png:f.png,original:f.hash,k:f.k,t:f.a.t,left:i*w,top});
    }
    top+=r.h;
  }
  eq(top,height);eq(layers.reduce((s,p)=>s+p.raw.width*p.raw.height,0),W*height);
  const jpeg=await sharp({create:{width:W,height,channels:3,background:night}}).composite(layers)
    .removeAlpha().jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  const name=naming.statusPicture.replace('NN',n).replace('<what it shows>',description)
    .replace('<width>',W).replace('<height>',height);
  assert(Buffer.byteLength(name)<245&&name.endsWith('.jpg')&&!name.includes('/'));
  pictures.push({n,name,width:W,height,bytes:jpeg.length,sha:sha(jpeg)});
  selections.push({n,title,section,rows,crops});files.push([name,jpeg]);
  console.log(n,sha(jpeg),jpeg.length,name);
}
const last=(who,h,x,y,u,b)=>pair('Last step facing it','Same step facing away',h,
  half(who+'-front','last',x,y),half(who+'-back','last',u,b));
await make(694,'The Statue','Sculpture court',
  'Statue stand-in closing in under the skylight and the same step facing away',[
    full('Music starts as the stand-in wakes.','50.00 s','statue-front','wake',78,558),
    full('It advances in the dark.','6.25 s from music to catch','statue-front','coming',72,632),
    last('statue',620,245,0,421,68)
  ]);
await make(695,'The Lamplighter','Loading dock',
  'Lamplighter stand-in beside the van and the same step facing away',[
    full('Music starts as the stand-in wakes.','50.00 s','lamp-front','wake',35,540),
    full('It rounds the van.','6.50 s from music to catch','lamp-front','coming',85,635),
    last('lamp',622,170,98,460,57)
  ]);
await make(696,'The Listener','Storage',
  'Listener stand-in chasing a sprint across Storage and the same step facing away',[
    full('The stand-in enters from the right.','1 s after the music starts','listener-front','down',106,590),
    full('The guard sprints across the aisle.','5.50 s from music to catch','listener-front','coming',30,555),
    last('listener',650,350,54,295,35)
  ]);
await make(697,'The second wake','Sculpture court',
  'Statue stand-in with the beam held or switched off as the Listener wakes',[
    full('One last moment in the beam.','Before the switch at 268.50 s',off,'torch',88,558),
    full('A second after the beam goes out.','269.50 s',off,'coming',72,632),
    pair('270 s   /   Beam on: still free','270 s   /   Beam off: caught',620,
      half(on,'other',260,67),half(off,'catch',245,0))
  ]);
const receipt=Buffer.from(JSON.stringify({pin,study,bank,report:sha(raw),root,
  totals,records,inputs,selections,pictures},null,2)+'\n');
files.push(['record.json',receipt]);
if(op==='--write'){
  const space=statfsSync('.'),size=files.reduce((s,[,b])=>s+b.length+space.bsize,0);
  assert(space.bsize*space.bavail>2101248*1024+size+65536);
  mkdirSync(out);
  for(const [path,b] of files)write(join(out,path),b,{flag:'wx'});
}
for(const [path,b] of files)eq(read(join(out,path)).equals(b),true,path);
console.log(op,totals,'inputs',Object.keys(inputs).length,'receipt',sha(receipt));
