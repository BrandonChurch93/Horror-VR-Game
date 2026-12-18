// Four status pictures. Place legends between, never over, browser pixels.
// node tools/lib/tablet-watch-plates.mjs REPORT VISIT out/work/NEW_DIR
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,sha,size,atBody} from './locker-night.mjs';
import {seed,edges} from './tablet-watch-plan.mjs';

const [report,dir,out,...extra]=process.argv.slice(2);
assert(!extra.length&&dirname(resolve(out))===resolve('out/work')&&!existsSync(out));
const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json')),status=cfg.status;
const study=read(report),summary=JSON.parse(study),raw=read(join(dir,'record.json.gz'));
const r=JSON.parse(gunzipSync(raw)),frame=name=>r.frames.find(v=>v.name===name);
eq([summary.game,summary.localOnly,summary.record,r.complete,r.game,r.query],
  [game,true,sha(raw),true,game,{mode:'live',tier:'quest',seed}]);
eq(summary.clock.late,[105]);eq(summary.journey.walked,35);eq(summary.journey.break,29.5);
eq(summary.clock.samples.map(v=>v.step),edges);
eq(summary.cameras.picks.map(p=>p.number),Array.from({length:18},(_,i)=>1+(i>>1)));
eq(summary.lenses.outages.slice().sort(),[1,2,3,4,5,6,7,8,9]);
const paper='#0f1a24',slate='#1a303e',white='#faf6eb',cool='#a1e3df',amber='#ffd29a';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=cmd=>execFileSync('magick',cmd,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:5e6});
const tall=104,cols=1280,pictures=[],inputs={},selections=[];
const sec=t=>t.toFixed(2)+' s';
const label=(txt,pt=36,colour=white,bold=true,align='West')=>({txt,pt,colour,bold,align});
const right=(txt,colour=cool,pt=32)=>label(txt,pt,colour,false,'East');
const mid=(txt,pt,colour=white)=>label(txt,pt,colour,true,'Center');
mkdirSync(out);sharp.cache(false);

function sheet(n,caption,width,height){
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
  async function picture(key,kind,x,y,w,h,crop=null){
    const f=frame(key),{a,b}=f,item=f[kind];
    const path=join(dir,item.name),bytes=read(path);
    eq([a.clock.steps,b.clock.steps,a.rule],[r.base+atBody(a.rule),a.clock.steps,b.rule]);
    eq([summary.files[item.name],sha(bytes),bytes.length],[item.sha,item.sha,item.n]);
    assert(!inputs[path]);inputs[path]=item.sha;
    const image=sharp(bytes);
    if(crop)image.extract(crop);
    if(key.startsWith('tick')){
      // Check both rows of clearance on each side of the letters at
      // source size. The job below must not enter the fivefold blow-up.
      const green=await image.clone().extractChannel(1).raw().toBuffer();
      eq(green.length,crop.width*crop.height);
      const peaks=Array.from({length:crop.height},(_,j)=>
        Math.max(...green.subarray(j*crop.width,(j+1)*crop.width)));
      assert([...peaks.slice(0,2),...peaks.slice(-2)].every(v=>v<16),key+' touches edge');
      assert(peaks.slice(2,-2).every(v=>v>50),key+' broken clock line');
    }
    const original=crop??item;
    eq(Math.round(w*original.height/original.width),h);
    if(w!==original.width)image.resize(w);
    const {data,info}=await image.removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[w,h,3]);
    place(data,x,y,w,h);
    selection.push({path,original:item.sha,key,kind,step:a.rule,seconds:a.time,before:a.clock.steps,
      after:b.clock.steps,x,y,w,h,crop,room:a.player.room,cam:a.words?.camera??null});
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
  return {bar,title,picture,finish};
}

{
  const s=sheet(666,'Running through the Lobby and Great Hall to the Service corridor',cols,tall+3*664);
  s.title('Leaving the Security office','35 m run');
  const keys=['lobby','hall','corridor'];
  for(const [i,key] of keys.entries()){
    const y=tall+i*664,a=frame(key).a;
    eq([a.player.flashlight,a.player.room],[true,key]);
    const metres=summary.journey.walked*(Math.min(a.pose[0],atBody(37))-atBody(2))/(atBody(37)-atBody(2));
    eq(metres,[5,20,35][i]);
    s.bar(0,y,cols,64,slate,label(['Lobby','Great Hall','Service corridor'][i]),right(metres+' m travelled'));
    await s.picture(key,'view',0,y+64,cols,600,{left:0,top:60,width:size.width,height:600});
  }
  await s.finish();
}

{
  const w=482,h=370,gap=12,row=h+66+gap;
  const s=sheet(667,'All nine museum cameras before the recorder fails',3*w+2*gap,tall+row*3-gap);
  s.title('Nine live views','Browser  /  Quest graphics');
  for(let i=0;i<9;i++){
    const key='cam'+(i+1),a=frame(key).a;
    eq([a.words.camera,a.words.noPicture],[i+1,null]);
    const x=(w+gap)*(i%3),y=tall+Math.floor(i/3)*row;
    s.bar(x,y,w,66,slate,label('0'+(i+1)+'   '+a.words.name,34));
    await s.picture(key,'crop',x,y+66,w,h);
  }
  await s.finish();
}

{
  const start=tall+size.height+76,stride=244;
  const s=sheet(668,'The tablet clock before and after three minute changes',cols,start+3*stride);
  const head=frame('before').a;
  eq([head.words.camera,head.words.clock],[4,'12:14 AM']);
  s.title('The tablet clock','Camera 4  /  '+sec(head.time));
  await s.picture('before','view',0,tall,cols,size.height);
  s.bar(0,start-76,cols,76,paper,label('Clock detail',38),right('Game time since the start of the night'));
  for(let i=0;i<3;i++){
    const y=start+i*stride,group=summary.clock.samples.slice(i*3,i*3+3),change=group[1];
    const late=change.drawn!==change.due;
    const verdict=late?sec(group[2].t-change.t)+' late':'On time';
    s.bar(0,y,cols,74,slate,label(change.due+' due at '+sec(change.t)),right(verdict,late?amber:cool,36));
    for(const [k,v] of group.entries()){
      const x=20+k*420,key='tick'+v.step,f=frame(key);
      eq([f.a.time,f.a.words.clock],[v.t,v.drawn]);
      const [px,py]=f.a.panel.corners[2][0];
      const crop={left:Math.floor(px)-f.box.left,top:Math.floor(py)-f.box.top-2,width:80,height:15};
      // Actual first-row pixels, not the detached alphabet. The next
      // line and the neighbouring camera label are outside this cut.
      s.bar(x,y+74,400,64,paper,mid(sec(v.t),34,late&&k===1?amber:white));
      await s.picture(key,'crop',x,y+140,400,75,crop);
    }
  }
  await s.finish();
}

{
  const w=806,h=Math.round(w*370/482),gap=12;
  const s=sheet(669,'Camera 4 at the outage and Camera 9 after switching',cols,tall+3*h+2*gap);
  s.title('Recorder failure','All nine feeds lost');
  for(const [i,key] of ['before','down4','down9'].entries()){
    const {a}=frame(key),y=tall+(h+gap)*i,left=cols-w;
    eq([a.effects.camerasOut,a.words.camera],[i>0,i===2?9:4]);
    s.bar(0,y+136,left,76,slate,label(sec(a.time),46,i?amber:cool));
    s.bar(0,y+236,left,72,paper,label('Camera '+a.words.camera,46));
    s.bar(0,y+308,left,58,paper,label(a.words.name,34,white,false));
    s.bar(0,y+410,left,72,paper,label(['Live picture','Signal lost','Still no picture'][i],36,i?amber:cool));
    await s.picture(key,'crop',left,y,w,h);
  }
  await s.finish();
}
eq(Object.keys(inputs).length,25);
const ledger=JSON.stringify({study:sha(study),record:sha(raw),inputs,selections,pictures},null,2)+'\n';
write(join(out,'record.json'),ledger,{flag:'wx'});
console.log('Sheet record SHA-256',sha(ledger));
