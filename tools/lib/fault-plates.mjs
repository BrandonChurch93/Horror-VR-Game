// node tools/lib/fault-plates.mjs PAIRS.json VISITS out/work/NEW_DIR
// QA 7: use the saved player views, never a replacement camera. Read with
// fault-live first. Some 'red' samples fall in the dim part of the blink.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,basename,resolve,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
import {game,tree,js,sha} from './locker-night.mjs';
import {size} from './shelter-route.mjs';
import {visits} from './fault-route.mjs';

const [pairs,root,out]=process.argv.slice(2),eq=assert.deepEqual;
const study=read(pairs),{pin,rows}=JSON.parse(study);
eq([pin.game,pin.tree,pin.js,rows.length],[game,tree,js,24]);
eq(dirname(resolve(out)),resolve('out/work'));
const cfg=JSON.parse(read('config/showcase.json')),{status}=cfg;
const {jobs}=JSON.parse(read('data/map.json'));
const reports=new Map(),records={},inputs={},pictures=[],selections=[],repairs=[],signals=[];
for(const {code,seed} of visits){
  const raw=read(join(root,code+'.json.gz')),v=JSON.parse(gunzipSync(raw));
  const p=rows.find(r=>r.code===code&&!r.interrupt),h=v.header;
  eq([v.script,h.pin,h.size,h.code,h.pairs,h.query,v.errors],[js,pin,size,code,sha(study),
    {mode:'live',tier:'quest',seed,sound:0},[]]);
  eq([p.trace,p.shots,v.frames.map(f=>f.name)],[h.prediction,h.shots,Object.keys(p.shots)]);
  const frames=Object.fromEntries(v.frames.map(f=>[f.name,f]));
  const colour=f=>f.state.tells.find(t=>t.code===code).set;
  const samples=[frames.red,frames.dim];
  eq(samples.map(colour).sort(),['#400000','#ff2a1a']);
  const bright=samples.find(f=>colour(f)==='#ff2a1a'),green=frames.green;
  const job=jobs.find(j=>j.code===code);
  eq([bright.state.room,bright.state.prompt,bright.state.torch,bright.state.focus],
    [job.room,p.prompt,true,'job']);
  eq([green.state.pose,green.state.camera,green.state.torch,green.state.room],
    [bright.state.pose,bright.state.camera,true,job.room]);
  eq([green.state.faults[0].fixedAt,green.state.prompt,green.state.t,colour(green)],
    [p.fixed,'',p.fixed+1,'#30d060']);
  eq(frames.before.state.fx,green.state.fx);
  assert(bright.state.t<p.fixed&&bright.hash!==green.hash);
  reports.set(code,{job,frames,bright,green,p});records[code]=sha(raw);
}

const W=size.width*2,gap=56,head=80,row=size.height+gap;
eq([W,size.height],[1280,360]);
const dark='#0f1a24',bar='#1a303e',ink='#faf6eb',mint='#a1e3df',amber='#ffd29a';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
const line=(txt,pt,color=ink,bold=true)=>({txt,pt,color,bold});
const secs=n=>n+' second'+(n===1?'':'s');
sharp.cache(false);mkdirSync(out);
// Count paired pixels before the sheet is encoded, outside the keyboard
// prompt. The largest four-connected red-to-green patch is evidence of
// screen change, not a rating for readability or for the entire control.
function signal(code,a,b,[x,y,w,h]){
  const {width:W,height:H}=size,mask=new Uint8Array(W*H);
  const {frames}=reports.get(code);
  const blink=[frames.red,frames.dim,frames.ready].map(f=>f.png);
  // Also compare all decoded pixels in full-width rows away from the
  // prompt. Exclude its entire band plus a JPEG block margin on both
  // sides. A change here need not come from the colour of the control.
  const skip=[16*Math.floor(y/16)-16,16*Math.ceil((y+h)/16)+16];
  let total=0,best=0,box=null,compared=0,changed=0;
  for(let k=0;k<mask.length;k++){
    const i=k*3,u=k%W,v=Math.floor(k/W);
    if(v<skip[0]||v>=skip[1]){
      compared++;
      if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])changed++;
    }
    if(u>=x&&u<x+w&&v>=y&&v<y+h)continue;
    if(a[i]>155&&a[i]-a[i+1]>70&&a[i]-a[i+2]>60&&
       b[i+1]>145&&b[i+1]-b[i]>60&&b[i+1]-b[i+2]>25){
      mask[k]=1;total++;
    }
  }
  for(let k=0;k<mask.length;k++){
    if(!mask[k])continue;
    const q=[k];mask[k]=0;
    let x0=W,y0=H,x1=-1,y1=-1;
    for(let j=0;j<q.length;j++){
      const i=q[j],u=i%W,v=Math.floor(i/W);
      x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v);
      for(const p of [i-W,i+W,u?i-1:-1,u<W-1?i+1:-1]){
        if(mask[p]){mask[p]=0;q.push(p);}
      }
    }
    if(q.length>best){best=q.length;box=[x0,y0,x1,y1];}
  }
  const blinkPNGs=new Set(blink).size;
  signals.push({code,total,best,box,blinkPNGs,skip,compared,changed});
  console.log(code,'red to green',total,'largest patch',best,box,'blink PNGs',blinkPNGs,'away from prompt',changed,'of',compared);
}
async function sheet(n,title,caption,lines){
  const H=head+row*lines.length,selection=[],layers=[];
  assert(W>=status.pictureWidth[0]&&W<=status.pictureWidth[1]&&H<=status.pictureMaxHeight);
  function place(input,left,top,width,height){
    eq(input.length,width*height*3);
    assert(left>=0&&top>=0&&left+width<=W&&top+height<=H);
    for(const r of layers)assert(left>=r.left+r.raw.width||left+width<=r.left||
      top>=r.top+r.raw.height||top+height<=r.top);
    layers.push({input,left,top,raw:{width,height,channels:3}});
  }
  function strip(y,height,left,right,middle){
    const args=['-size',W+'x'+height,'xc:'+(y?bar:dark)],bounds=[],pad=24;
    for(const [item,anchor] of [[left,'West'],[right,'East'],[middle,'Center']]){
      if(!item)continue;
      const {txt,pt,bold,color}=item;
      const style=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
      const [w,h]=mag([...style,'label:'+txt,'-format','%w %h','info:']).toString().split(' ').map(Number);
      const x=anchor==='West'?pad:anchor==='East'?W-w-pad:(W-w)/2;
      assert(x>=pad&&x+w<=W-pad&&h<=height-4&&bounds.every(([l,r])=>x>=r+pad||x+w<=l-pad),txt);
      bounds.push([x,x+w]);
      args.push(...style,'-gravity',anchor,'-fill',color,'-annotate','+'+(anchor==='Center'?0:pad)+'+0',txt);
    }
    place(mag([...args,'-depth','8','rgb:-']),0,y,W,height);
  }
  async function photo(code,f,col,top){
    const {name:key,file,hash,png,state:s}=f,{p}=reports.get(code),x=col*size.width;
    const path=join(root,file),src=read(path);
    eq(basename(file),file);assert(file.startsWith(code+'-'));
    eq([s.k,s.clock.steps,s.view,s.torch,s.phase,sha(src)],
      [p.shots[key],p.shots[key],[size.width,size.height,size.width,size.height],true,'night',hash]);
    const {data,info}=await sharp(src).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[size.width,size.height,3]);
    assert(!inputs[path]);inputs[path]=hash;
    place(data,x,top,size.width,size.height);
    selection.push({path,original:hash,png,rgb:sha(data),code,key,seconds:s.t,k:s.k,x,y:top,w:size.width,h:size.height});
    return data;
  }
  if(n===682)strip(0,head,line(title,42),line('No visible floor mist',37,amber));
  else strip(0,head,line('Broken',41,amber),line('Fixed',41,mint),line(title,36));
  for(const [i,[code,description,kind='repair']] of lines.entries()){
    const {job,frames,bright,green,p}=reports.get(code);
    const top=head+i*row;
    let a,b,l,r;
    if(kind==='floor'){
      a=frames.before;b=frames.floor;
      const start=frames.break;
      eq([code,a.state.room,a.state.fx.haze,start.state.fx.haze,b.state.fx.haze],
        ['J3','paintings',false,true,true]);
      eq([a.state.t,b.state.t],[p.break-.25,p.break+4]);
      for(const f of [start,b]){
        eq([f.state.camera,f.state.pose],[a.state.camera,a.state.pose]);
        assert(f.file!==a.file&&f.file.endsWith('.png'));
      }
      l='Gallery  /  Before the alarm';r='4 seconds into the alarm';
    }else if(kind==='tablet'){
      a=frames.alarm;b=frames.clear;
      assert(['J3','J11'].includes(code));
      eq(a.state.panel,[true,true,false,true,true,true]);
      eq(b.state.panel,[true,true,true,true,false,true]);
      eq(a.state.tablet.jobs.map(q=>q.code),[code]);eq(b.state.tablet.jobs,[]);
      eq(b.state.tablet.noPicture,null);assert(a.state.tablet.noPicture&&b.state.feed.drawn>0);
      l='Tablet  /  '+description;r='Live feed restored';
    }else{
      eq(kind,'repair');a=bright;b=green;repairs.push(code);
      l=job.place+'  /  '+description;
      r=code==='J3'?'After the repair':secs(job.secs)+' to fix';
    }
    strip(top,gap,line(l,32),line(r,31,mint,false));
    const before=await photo(code,a,0,top+gap),after=await photo(code,b,1,top+gap);
    if(kind==='repair')signal(code,before,after,a.state.print[0]);
  }
  eq(layers.reduce((n,v)=>n+v.input.length,0),H*W*3);
  const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',caption)
    .replace('<width>',W).replace('<height>',H);
  eq(basename(name),name);assert(name.endsWith('.jpg'));
  const buf=await sharp({create:{width:W,height:H,channels:3,background:dark}}).composite(layers)
    .removeAlpha().jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  write(join(out,name),buf,{flag:'wx'});
  pictures.push({n,name,width:W,height:H,sha:sha(buf),bytes:buf.length});
  selections.push({n,selection});console.log(name,sha(buf),buf.length);
}
await sheet(682,'Climate alarm','Gallery floor before and during the climate alarm, Workshop controls and camera feed',[
  ['J3',null,'floor'],['J3','Alarm active'],['J3','Haze warning','tablet']
]);
await sheet(683,'Back rooms','Breaker, phone, burst pipe and roller door before and after repair',[
  ['J1','Breaker'],['J2','Ringing phone'],['J4','Burst pipe'],['J5','Roller door']
]);
await sheet(684,'Exhibit rooms','Motion sensor, open case, window and PA before and after repair',[
  ['J6','Motion sensor'],['J7','Open case'],['J8','Banging window'],['J9','PA loop']
]);
await sheet(685,'Public areas and office','Fire panel, camera recorder, tap and restored tablet feed',[
  ['J10','Fire panel'],['J11','Camera recorder'],['J12','Running tap'],['J11','Server down','tablet']
]);
eq(repairs.sort(),visits.map(v=>v.code).sort());eq(Object.keys(inputs).length,30);
const record=JSON.stringify({study:sha(study),pin,root,records,inputs,selections,pictures,signals},null,2)+'\n';
write(join(out,'record.json'),record,{flag:'wx'});
console.log('Sheet record SHA-256',sha(record));
