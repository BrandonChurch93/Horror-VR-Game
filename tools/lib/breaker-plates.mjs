// Three office visits, never a retouch of the game's brightness.
// Crops and enlarged words are taken from the named exposure, not retyped.
// node tools/lib/breaker-plates.mjs REPORT TIMER_DIR OUTAGE_DIR IDLE_DIR out/work/NEW_DIR
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,sha,size,atBody} from './locker-night.mjs';
import {seeds} from './breaker-plan.mjs';

const [report,timer,outage,idle,out,...extra]=process.argv.slice(2);
assert(!extra.length&&dirname(resolve(out))===resolve('out/work')&&!existsSync(out));
const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json')),status=cfg.status;
const study=read(report),summary=JSON.parse(study),records={},visits={};
eq([summary.game,summary.localOnly,summary.physicalHeadset,summary.playedByHand],[game,true,false,false]);
for(const [which,dir] of Object.entries({timer,outage,idle})){
  const info=summary.visits[which],bytes=read(join(dir,'record.json.gz')),r=JSON.parse(gunzipSync(bytes));
  eq([info.record,r.complete,r.game,r.query,r.which,info.walk.metres],
    [sha(bytes),true,game,{mode:'live',tier:'quest',seed:seeds[which]},which,2]);
  records[which]=info.record;visits[which]={r,dir,info};
}
const frame=(which,key)=>visits[which].r.frames.find(f=>f.name===key);
const contact=summary.visits.timer.time,trip=summary.visits.outage.time;
eq(contact.elapsed,{on:25,lastRefusal:44.75,rest:45});
eq(trip.notices.map(v=>[v.name,v.t,v.shown]),[['trip',27,'E: light off']]);
eq(summary.wordOverlap.offAtTrip>0.9,true);
const wait=summary.visits.idle.time.wait;
eq([wait.seconds,wait.firstNotice,wait.withoutNotice],[8,35,32]);
const paper='#0f1a24',slate='#1a303e',white='#faf6eb',cool='#a1e3df',amber='#ffd29a';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=cmd=>execFileSync('magick',cmd,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:5e6});
const tall=104,cols=1280,pictures=[],inputs={},selections=[];
const sec=t=>t.toFixed(2)+' s';
const label=(txt,pt=36,colour=white,bold=true,align='West')=>({txt,pt,colour,bold,align});
const right=(txt,colour=cool,pt=32)=>label(txt,pt,colour,false,'East');
mkdirSync(out);sharp.cache(false);

function sheet(n,caption,width,height,which='timer'){
  assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  const layers=[],selection=[];
  function place(input,left,top,w,h){
    eq(input.length,w*h*3);
    assert(left>=0&&top>=0&&left+w<=width&&top+h<=height);
    for(const v of layers)assert(left+w<=v.left||top+h<=v.top||left>=v.left+v.raw.width||top>=v.top+v.raw.height);
    layers.push({input,left,top,raw:{width:w,height:h,channels:3}});
  }
  function bar(x,y,w,h,colour,...lines){
    const cmd=['-size',w+'x'+h,'xc:'+colour],margin=w<600?20:32;
    let room=w-2*margin;
    for(const {txt,pt,colour,bold,align} of lines){
      const args=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
      const [tw,th]=mag([...args,'label:'+txt,'-format','%w %h','info:']).toString().split(' ').map(Number);
      room-=tw;assert(room>=(lines.length===2?24:0)&&th<=h-6,'label bounds: '+txt);
      cmd.push(...args,'-gravity',align,'-fill',colour,'-annotate','+'+(align==='Center'?0:margin)+'+0',txt);
    }
    place(mag([...cmd,'-depth','8','rgb:-']),x,y,w,h);
  }
  function title(left,text){bar(0,0,width,tall,paper,label(left,48),right(text,cool,34));}

  async function picture(key,kind,x,y,w,h,crop=null,sourceVisit=which){
    const {r,dir,info}=visits[sourceVisit],f=frame(sourceVisit,key),{a,b}=f,item=f[kind];
    const path=join(dir,item.key),bytes=read(path);
    const test=info.time.views.find(v=>v.name===key);
    eq([a.clock.steps,b.clock.steps,a.rule,a.player.flashlight,a.player.room,a.prompt,a.time],
      [r.base+atBody(a.rule),a.clock.steps,b.rule,false,'office',test.words,test.t]);
    eq([info.pictures.files[item.key],sha(bytes),bytes.length],[item.hash,item.hash,item.n]);
    assert(!inputs[path]);inputs[path]=item.hash;
    const image=sharp(bytes);
    if(crop){
      eq(kind,'jpg');image.extract(crop);
      for(const focus of [f.words.box,f.band.box]){
        assert(crop.left<=focus.left&&crop.top<=focus.top);
        assert(crop.left+crop.width>=focus.left+focus.width&&crop.top+crop.height>=focus.top+focus.height);
      }
    }
    const source=crop??item.box??size;
    eq(Math.round(w*source.height/source.width),h);
    if(w!==source.width)image.resize(w);
    const {data,info:meta}=await image.removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([meta.width,meta.height,meta.channels],[w,h,3]);place(data,x,y,w,h);
    selection.push({path,original:item.hash,which:sourceVisit,key,kind,step:a.rule,seconds:a.time,before:a.clock.steps,
      after:b.clock.steps,x,y,w,h,crop,words:a.prompt,lit:!!a.lit.length,tripped:a.dark});
  }
  async function detail(key,x,y,w,h,factor=3,sourceVisit=which){
    const box=frame(sourceVisit,key).words.box;
    const W=box.width*factor,H=box.height*factor;
    assert(W<=w-20&&H<=h);
    await picture(key,'words',x+Math.floor((w-W)/2),y+Math.floor((h-H)/2),W,H,null,sourceVisit);
  }
  async function finish(){
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',caption)
      .replace('<width>',width).replace('<height>',height);
    eq(basename(name),name);assert(name.endsWith('.jpg'));
    const data=await sharp({create:{width,height,channels:3,background:paper}}).composite(layers)
      .removeAlpha().jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    write(join(out,name),data,{flag:'wx'});
    pictures.push({n,name,width,height,sha:sha(data),bytes:data.length});
    selections.push({n,selection});console.log(name,sha(data),data.length);
  }
  return {bar,title,picture,detail,finish};
}

{
  const s=sheet(670,'Security office switch with the room light off and on',cols,tall+2*800);
  s.title('At the office switch','Flashlight off');
  for(const [i,key] of ['ready','on'].entries()){
    const {a}=frame('timer',key),y=tall+800*i;
    eq(a.lit,i?['office']:[]);
    s.bar(0,y,cols,80,slate,label(i?'Room light on':'Before pressing E'),right(sec(a.time)+' into the night'));
    await s.picture(key,'jpg',0,y+80,cols,size.height);
  }
  await s.finish();
}
{
  const s=sheet(671,'Looking toward the Sculpture court as the office light cuts out',cols,tall+2*800);
  s.title('Automatic shutoff','Security office');
  const on=frame('timer','on').a.time;
  for(const [i,key] of ['lastLight','cut'].entries()){
    const {a}=frame('timer',key),y=tall+800*i;
    eq(a.lit,i?[]:['office']);eq(a.time-on,contact.elapsed.on-(1-i)*.25);
    s.bar(0,y,cols,80,slate,label(i?'Room light off':'Last lit view'),right(sec(a.time-on)+' since switch-on',i?amber:cool));
    await s.picture(key,'jpg',0,y+80,cols,size.height);
  }
  await s.finish();
}
{
  const stride=648,top=198,height=442;
  const s=sheet(672,'The last refused press, the first relight and switching off by hand',cols,tall+3*stride);
  s.title('Trying the switch again','Security office');
  const cut=frame('timer','cut').a.time;
  for(const [i,key] of ['rejected','again','manual'].entries()){
    const {a}=frame('timer',key),y=tall+i*stride;
    eq(a.time-cut,[44.75,45,45.25][i]);eq(a.lit,i===1?['office']:[]);
    eq(contact.events.find(e=>e[0]===a.time)[1],['resting','on','off'][i]);
    s.bar(0,y,cols,74,slate,label(['Still resting','Light back on','Switched off by hand'][i]),
      right(sec(a.time-cut)+' after shutoff',i===1?cool:amber,34));
    await s.picture(key,'jpg',0,y+74,cols,height,{left:0,top,width:cols,height});
    await s.detail(key,0,y+74+height,cols,stride-74-height);
  }
  await s.finish();
}
{
  const stride=398,side=336;
  const s=sheet(673,'Office switch warning after waiting eight seconds or pressing E',cols,tall+stride*5,'idle');
  s.title('When the breaker trips','Security office');
  const message=['Light on','Dark, same prompt','Still no explanation','Outage shown after 8 s','Outage shown on press'];
  const loss=frame('idle','trip').a.time;
  for(const [i,key] of ['lastPower','trip','lastWait','message','cleared'].entries()){
    const which=i<4?'idle':'outage',{a}=frame(which,key),y=tall+i*stride;
    eq([a.time,a.dark,a.point.latch,a.point.lit],[[26.75,27,34.75,35,27.25][i],i>0,i<3,i===0]);
    const rel=i<2?sec(a.time)+' into the night':sec(a.time-loss)+' after power fails';
    s.bar(0,y,cols,stride-side,slate,label(['Before the outage','Power fails','No press','Timer expires','Separate run: press E'][i]),
      right(rel,i===1||i===2?amber:cool));
    await s.picture(key,'band',0,y+stride-side,side,side,null,which);
    const top=y+stride-side;
    s.bar(side,top+44,cols-side,88,paper,label(message[i],42,i===1||i===2?amber:white,true,'Center'));
    await s.detail(key,side,top+144,cols-side,138,3,which);
  }
  await s.finish();
}
eq(Object.keys(inputs).length,20);
const ledger=JSON.stringify({study:sha(study),records,inputs,selections,pictures},null,2)+'\n';
write(join(out,'record.json'),ledger,{flag:'wx'});
console.log('Sheet record SHA-256',sha(ledger));
