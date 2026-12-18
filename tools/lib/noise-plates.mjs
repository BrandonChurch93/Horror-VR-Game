// QA 8. Make the four comparisons directly from verified player images.
// node tools/lib/noise-plates.mjs WITNESS.json out/work/NEW_DIR
// After noise-live read and noise-witness. No redraw, lift or scaling.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,statfsSync} from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,tree,js,sha} from './locker-night.mjs';

const [record,out]=process.argv.slice(2),eq=assert.deepEqual,src=read(record);
const {pin,study,schedule,root,records,visits}=JSON.parse(src),reports=new Map();
const {status}=JSON.parse(read('config/showcase.json'));
eq(dirname(resolve(out)),resolve('out/work'));eq(dirname(resolve(root)),resolve('out/work'));
eq([pin.game,pin.tree,pin.js],[game,tree,js]);
eq(visits.map(v=>v.base),['N10-throw','N27-lure','N8-lure','N18-knock']);
eq(Object.keys(records).length,8);
for(const [id,checksum] of Object.entries(records)){
  assert(/^(N10-throw|N27-lure|N8-lure|N18-knock)-(on|off)$/.test(id));
  const raw=read(join(root,id+'.json.gz')),v=JSON.parse(gunzipSync(raw)),h=v.header;
  eq([sha(raw),h.pin,h.pairs,h.audio,h.id,v.script,h.size,v.errors],
    [checksum,pin,study,schedule,id,js,{width:1280,height:720},[]]);
  reports.set(id,v);
}
const W=1280,head=88,strip=64,inputs={},pictures=[],selections=[],files=[];
const ink='#f7f2e6',mint='#a9e4db',gold='#ffcf93',night='#0d1922',bar='#192e3b';
const mag=a=>execFileSync('magick',a,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const one=(msg,label,key,y=48,h=600)=>({msg,label,key,x:0,y,h});
const twin=(msg,label,key,x,y,h)=>({msg,label,key,x,y,h,twin:true});
sharp.cache(false);
async function sheet(n,room,title,file,rows){
  const v=visits[n-686],id=v.base+'-on',quiet=v.base+'-off';
  const H=head+rows.reduce((s,r)=>s+strip+r.h,0),selection=[],layers=[];
  assert(W>=status.pictureWidth[0]&&W<=status.pictureWidth[1]&&H<=status.pictureMaxHeight);
  function put(data,left,top,width,height){
    eq(data.length,width*height*3);
    assert(left>=0&&top>=0&&left+width<=W&&top+height<=H);
    for(const p of layers)assert(left>=p.left+p.raw.width||left+width<=p.left||
       top>=p.top+p.raw.height||top+height<=p.top);
    layers.push({input:data,left,top,raw:{width,height,channels:3}});
  }
  function barAt(top,left,right,pair=false){
    const height=top?strip:head,pad=24,bold=font+'-Bold.ttf',normal=font+'.ttf';
    const args=['-size',W+'x'+height,'xc:'+(top?bar:night)];
    let stop=0;
    for(const [i,txt] of [left,right].entries()){
      const pt=top?(pair?30:29):(i?26:36);
      const style=['-font',i&&!pair?normal:bold,'-pointsize',String(pt)];
      const [w,h]=mag([...style,'label:'+txt,'-format','%w %h','info:']).toString().split(' ').map(Number);
      const x=i?(pair?W/2+pad:W-w-pad):pad;
      assert(x>=stop+pad&&x+w<=W-pad&&h<=height-4&&(!pair||i||x+w<=W/2-pad),txt);
      stop=x+w;
      args.push(...style,'-gravity','West','-fill',i?mint:(top?ink:gold),'-annotate','+'+x+'+0',txt);
    }
    put(mag([...args,'-depth','8','rgb:-']),0,top,W,height);
  }
  function frame(code,key){return reports.get(code).frames.find(q=>q.label===key);}
  async function photo(code,r,left,top){
    const f=frame(code,r.key),{state:s,hash,png}=f,path=join(root,f.path);
    const w=r.twin?W/2:W,h=r.h,crop={left:r.x,top:r.y,width:w,height:h};
    eq(basename(f.path),code+'-'+r.key+'.jpg');assert(!inputs[path]);
    eq([s.clock.steps,s.torch,s.viewport],[s.k,true,[W,720,W,720]]);
    const data=read(path);eq(sha(data),hash);inputs[path]=hash;
    const b=await sharp(data).extract(crop).removeAlpha().raw().toBuffer();
    put(b,left,top,w,h);
    selection.push({code,key:r.key,path,original:hash,png,seconds:s.t,k:s.k,
      phase:s.phase,mode:s.mode,crop,x:left,y:top,w,h,rgb:sha(b)});
    return s;
  }
  barAt(0,title,room+'   /   '+n);
  let top=head;
  for(const r of rows){
    barAt(top,r.msg,r.label,r.twin);
    const a=await photo(id,r,0,top+strip);
    if(r.twin){
      const b=await photo(quiet,r,W/2,top+strip);
      eq([a.k,a.t,a.camera,a.projection],[b.k,b.t,b.camera,b.projection]);
      eq([b.mode,b.phase],['patrol','night']);
      assert(selection.at(-2).rgb!==selection.at(-1).rgb);
    }
    top+=strip+r.h;
  }
  eq(top,H);
  const jpeg=await sharp({create:{width:W,height:H,channels:3,background:night}})
    .composite(layers).removeAlpha().jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  const name='Horror VR Game - '+n+' - '+file+' - '+W+'x'+H+'.jpg';
  assert(Buffer.byteLength(name)<250);
  pictures.push({n,name,width:W,height:H,sha:sha(jpeg),bytes:jpeg.length});
  selections.push({n,title,room,rows,selection});files.push([name,jpeg]);
  console.log(n,sha(jpeg),jpeg.length,name);
}
const [jar,bell,radio,mop]=visits;
eq([jar.release.after-jar.release.before,jar.active.voices.length,jar.mode],[1,1,'search']);
eq([bell.active.voices.length,bell.active.signals,bell.quiet.signals],[2,1,0]);
eq([radio.loop.seconds,radio.active.signals,radio.quiet.signals],[15,60,0]);
eq([mop.finish,mop.answer-mop.hit,mop.quiet.signals],['caught',1.75,0]);
await sheet(686,'Staff room','The jar jumps on release',
  'Jar in hand, first step of the throw and the Listener at the pieces',[
  one('The prompt says mugs. The player holds a jar.','Step '+jar.release.before,'held'),
  one('The jar jumps to the centre. The camera stays still.','Step '+jar.release.after,'first'),
  one('The Listener stand-in searches by the pieces.','After impact','answer')
]);
await sheet(687,'Lobby','One press starts the bell sound twice',
  'Ticket bell and the Listener behind the desk with and without a press',[
  one('The bell is in the middle of the desk.','Before pressing E','ready',40,640),
  twin('Bell on: ears above the desk','No press: same view','incoming',400,64,472),
  twin('At the far end of the desk','No press: still on patrol','answer',0,100,436)
]);
await sheet(688,'Workshop','The radio draws the Listener',
  'Radio on the bench and the Listener approaching with the radio on and off',[
  one('One press starts the radio. It runs for '+radio.loop.seconds+' game seconds.','Before pressing E','ready',40,640),
  twin('Radio on: approaching','Radio off: same view','incoming',272,68,530),
  twin('Half a second later','Radio off: still on patrol','answer',516,128,568)
]);
await sheet(689,'Sculpture court','The mop bucket gives the guard away',
  'Mop bucket knocked over and the Listener closing in for the catch',[
  one('The guard walks into the bucket.','First clatter','sound'),
  one('The Listener stand-in closes in.','Half a second before the catch','incoming'),
  one('The Listener catches the guard.','1.75 seconds after the noise','answer')
]);
const receipt=Buffer.from(JSON.stringify({witness:sha(src),study,schedule,pin,root,records,inputs,selections,pictures},null,2)+'\n');
files.push(['record.json',receipt]);
const free=statfsSync('.'),need=files.reduce((n,[,b])=>n+b.length+free.bsize,0);
assert(free.bavail*free.bsize>2101248*1024+need);
mkdirSync(out);
for(const [name,bytes] of files)write(join(out,name),bytes,{flag:'wx'});
console.log('input images',Object.keys(inputs).length,'receipt',sha(receipt));
