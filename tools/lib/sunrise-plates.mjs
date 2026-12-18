// QA 1. Native-scale crops only. Type sits outside the views. Read
// the actual ending photos before using them: the shutter does not hold
// the clock at dawn. No simulation, re-light or second night on this page.
// node tools/lib/sunrise-plates.mjs REPORT RECORD_DIR --write|--verify OUT
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,statfsSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,tree,js,sha,size} from './locker-night.mjs';
import {winning} from './sunrise-light.mjs';

const [report,root,op,out,...more]=process.argv.slice(2),eq=assert.deepEqual;
assert(['--write','--verify'].includes(op)&&!more.length);
for(const path of [report,root,out])eq(dirname(resolve(path)),resolve('out/work'));
const raw=read(report),v=JSON.parse(raw),saved=read(join(root,'record.json.gz'));
const rec=JSON.parse(gunzipSync(saved)),pin=rec.pin;
const {status,export:naming}=JSON.parse(read('config/showcase.json'));
const {width:W,height:H}=size;
eq([W,H,pin.game,pin.tree,pin.js,rec.served,rec.complete,rec.plan],[1280,720,game,tree,js,js,true,winning]);
eq([v.sha,v.game,v.seed,v.callbacks,v.inputs],[sha(saved),game,32,rec.callbacks,rec.inputs]);
eq([v.night.callbacks,v.night.body,v.night.closing],[2880,43186,390]);
assert(v.rejected.includes('markerOnly')&&v.rejected.includes('torch'));
const sample=id=>rec.samples.find(f=>f.name===id);
for(const [i,code] of ['J1','J12','J6'].entries()){
  const half=sample('half'+(i+1)),green=sample('green'+(i+1)),spot=sample('inside'+(i+1));
  const done=green.faults.at(-1),work=half.faults.at(-1);
  eq([half.player.fixing,work.worked,work.fixedAt,half.player.flashlight],[code,done.secs/2,-1,i!==2]);
  eq([done.code,done.worked,done.fixedAt],[code,done.secs,v.night.repairs[i].fixed]);
  eq([spot.player.hidden,spot.prompt,spot.mask],[v.night.entry[i].spot,'E: get out',1]);
}
eq([sample('traveljob1').player.pace,sample('traveljob1').player.room],['run','lobby']);
eq(sample('alert2').words.jobs[0].words,'Tap (Restrooms)');
eq([sample('alert3').words.jobs[0].words,sample('alert3').t,sample('alert3').words.clock],
  ['Motion sensor (Armour hall)',522,'4:20 AM']);
assert(v.night.lateWithTablet.some(([t,correct])=>t===522&&correct==='4:21 AM'));
eq(sample('last').words.lines.at(-1),'Nothing broken right now.');
eq([sample('doors').phase,sample('back').last,sample('back').result.win],['dawn',v.ending.report,true]);
assert(v.ending.snapshots.some(s=>s.phase==='dawn'&&s.rail===.05&&s.text));
const inputs={},pictures=[],selections=[],files=[];

const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const full=(label,id,y,h,clock=sample(id).clock)=>({labels:[label,clock],h,shots:[{id,x:0,y}]});
const pair=(a,left,b,right,h,y=H-h)=>({
  labels:[sample(left).clock+'   '+a,sample(right).clock+'   '+b],h,
  shots:[{id:left,x:320,y},{id:right,x:320,y}]
});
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
    for(const [i,{id,x,y}] of r.shots.entries()){
      const f=sample(id),q=rec.shots[id],path=join(root,id+'.jpg'),crop={left:x,top:y,width:w,height:r.h};
      eq(f.viewport,[W,H,W,H]);eq([q.before,q.from],[f.page,f.phase]);
      if(f.phase==='night')eq([q.before.steps,q.to],[q.after.steps,'night']);
      assert(x>=0&&x+w<=W&&y>=0&&y+r.h<=H);
      if(f.dom){
        const [l,t,d,k]=f.dom.rect;
        assert(l>=x&&t>=y&&l+d<=x+w&&t+k<=y+r.h,'caption outside crop: '+id);
      }
      assert(!inputs[id]);const original=read(path);eq(sha(original),q.sha);
      eq(v.shots[id],q.sha);inputs[id]=q.sha;
      const b=await sharp(original).extract(crop).removeAlpha().raw().toBuffer();
      put(b,i*w,top,w,r.h);
      crops.push({id,crop,rgb:sha(b),original:q.sha,k:f.step,t:f.t,clock:f.clock,from:q.from,to:q.to,
        steps:[q.before.steps,q.after.steps],heights:q.height,labels:q.labels,left:i*w,top});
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

await make(698,'The tripped breaker','Plant room',
  'Running past the mammoth, resetting the breaker and hiding between the boilers',[
    full('A sprint past the mammoth with the beam off','traveljob1',40,529),
    full('Halfway through the repair','half1',68,644),
    pair('Power restored','green1','Between the boilers','inside1',638)
  ]);
await make(699,'The running tap','Restrooms',
  'Tap alert from cover, the repair and the view from the middle stall',[
    full('The next alert reaches the guard in hiding','alert2',130,484),
    full('One second left to turn off the tap','half2',42,663),
    pair('Tap off','green2','Inside the middle stall','inside2',658)
  ]);
await make(700,'The last repair','Armour hall',
  'Motion sensor alert, flashlight off at the panel and the view from the campaign tent',[
    full('The tablet shows 4:20 for an extra quarter second','alert3',134,492,'Expected 4:21 AM'),
    full('Holding E with the flashlight off','half3',43,663),
    pair('Sensor reset','green3','In the campaign tent','inside3',656)
  ]);
await make(701,'All three fixed','Desktop night',
  'Clear tablet, front doors at dawn and the win on the title screen',[
    full('No repairs left on the tablet','last',158,438),
    full('Dawn at the front doors','doors',8,704),
    full('Back at the title after surviving the night','back',34,670)
  ]);
const receipt=Buffer.from(JSON.stringify({pin,plan:rec.plan,report:sha(raw),record:sha(saved),
  inputs,selections,pictures},null,2)+'\n');
files.push(['record.json',receipt]);
if(op==='--write'){
  const space=statfsSync('.'),need=files.reduce((s,[,b])=>s+b.length+space.bsize,0);
  assert(space.bsize*space.bavail>2101248*1024+need+65536);
  mkdirSync(out);
  for(const [path,b] of files)write(join(out,path),b,{flag:'wx'});
}
for(const [path,b] of files)eq(read(join(out,path)).equals(b),true,path);
console.log(op,'sources',Object.keys(inputs).length,'receipt',sha(receipt));
