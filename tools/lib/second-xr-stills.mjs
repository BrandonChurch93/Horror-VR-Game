// R484. Preserve the complete left and right eyes, with labels outside them.
// node tools/lib/second-xr-stills.mjs GAME CONTROL VISIT REPORT write|read OUT
import assert from 'node:assert/strict';
import {execFileSync as run} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {basename,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {local,receipt} from './inset-saved.mjs';
import {sha} from './locker-night.mjs';
import {inspect} from './second-xr-check.mjs';
import {eye} from './plant-xr-steps.mjs';

const eq=assert.deepEqual,band=60,width=eye*2;
const style='/usr/share/fonts/truetype/dejavu/DejaVuSans';
export function heading(left,right,alarm){
  const mag=args=>run('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:1000000});
  const font=b=>['-font',style+(b?'-Bold':'')+'.ttf','-pointsize',b?'35':'32'];
  const measure=(s,b)=>{
    const [w,h]=mag([...font(b),'label:'+s,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(h<=band-10&&w>0);return w;
  };
  const x=width-measure(right,false)-26;assert(x>=measure(left,true)+74,left);
  const ink=alarm?'#ffcb87':'#a5dae5';
  const pixels=mag(['-size',width+'x'+band,'xc:'+(alarm?'#30251d':'#122631'),'-gravity','West',
    '-fill',ink,'-draw','rectangle 0,0 7,'+(band-1),
    ...font(true),'-fill','#fbf7ed','-annotate','+26+0',left,
    ...font(false),'-fill',ink,'-annotate','+'+x+'+0',right,'-depth','8','rgb:-']);
  eq(pixels.length,3*width*band);return pixels;
}
export function layout(a){
  const {setting,second,leave,path,fix,cover}=a;
  eq([setting.works,setting.light,setting.changes],['left','right',0]);
  eq([second.page.line,leave.code,leave.need,leave.moves.at(-2).edge,leave.discontinuity],
    ['Broken: Tap (Restrooms)','H7',150,149,0]);
  eq([fix.body,fix.credited,fix.cleared.line,cover.code,cover.caught.t,cover.result.caughtBy],
    ['tap_handle@J12',2,'Nothing broken right now.','H23',382.25,'statue']);
  assert(fix.credited>0&&path.metres>0);
  // Only name what the actual pictures show. Seeing a projected head
  // does not tell us whether the guard could see through a wall.
  const walk=[
    ['night','west','Turning down the Service corridor','Flashlight off',false],
    ['night','return-hall','Passing through the Great Hall','Moving quietly',false],
    ['night','rest-door','The Restrooms doorway','Red light at the tap',true]];
  return [
    [877,'Tap alert and sliding out from between the boilers in emulated VR',[
      ['night','second-alert','Between the boilers','Tap fault on the tablet',true],
      ['night','exit-short','Sliding the edge aside','149 of 150 mm',true],
      ['night','outside-clear','Back in the Plant room','Flashlight still off',false]]],
    [878,'Sneaking through the Service corridor and Great Hall to the Restrooms in emulated VR',walk],
    [879,'Turning the tap handle with the left glove in emulated VR',[
      ['night','tap-dark','The running tap','Flashlight off',true],
      ['night','wrist','Left wrist halfway through the turn','Flashlight on',true],
      ['night','tap-done','The tap is off','Repair complete',false]]],
    [880,'Clear tablet, Statue on the turn and the dark catch by the stall in emulated VR',[
      ['night','list-empty','No active faults','377 s',false],
      [a.original?'replay':'night','toward-stalls','The Statue on the turn',a.original?'381 s   /   5× replay':'381 s',true],
      ['night','near-stall','Caught by the Statue before hiding','382.25 s',true]]]
  ];
}
export async function make(game,control,dir,report,mode,out){
  assert(['write','read'].includes(mode));local(report,out,control,dir);
  sharp.cache(false);sharp.concurrency(1);
  const r=await inspect(game,control,dir);
  receipt('read',report,r,'Second VR repair');
  const cfg=JSON.parse(read('config/showcase.json')),st=cfg.status,quality=st.jpgQuality;
  const plates=layout(r),sources={night:r.record};
  if(r.original)sources.replay=r.trace.record;
  const labels=plates.flatMap(q=>q[2].map(t=>t[1]));
  eq(new Set(labels).size,labels.length);
  eq(r.trace.pairs.filter(s=>labels.includes(s.label)).map(s=>s.label),labels);
  assert(width>=st.pictureWidth[0]&&width<=st.pictureWidth[1]);
  assert(plates.length>=st.attachments[0]&&plates.length<=st.attachments[1]);
  const record={game:r.game.game,audit:sha(read(report)),sources,band,quality,pictures:[]};
  if(mode==='write')mkdirSync(out);
  function keep(name,b){
    eq(basename(name),name);const file=join(out,name);
    if(mode==='write'){
      const s=statfsSync('.');
      assert(s.bavail*s.bsize>2101248*1024+b.length+65536);
      write(file,b,{flag:'wx',flush:true});
    }
    assert(read(file).equals(b),name);
  }
  for(const [n,what,rows] of plates){
    const used=[],parts=[],height=rows.length*(band+eye);
    assert(height<=st.pictureMaxHeight);
    for(const [source,label,left,right,alarm] of rows){
      const small=source==='replay',size=small?r.trace.size:eye;
      const f=(small?r.trace.pairs:r.photos).find(i=>i.label===label);
      const img=read(join(!small&&r.original?'out/work/second376':dir,label+'.webp'));
      const raw=await sharp(img).removeAlpha().raw().toBuffer();
      eq([raw.length,sha(raw)],[6*size*size,f.rgb]);
      // Only one view was absent from the first recording. Enlarge
      // each replay pixel to an exact 5x5 square; do not synthesise
      // detail, blend the two eyes or change the light.
      if(small)eq([label,size*5],['toward-stalls',eye]);
      const b=small?await sharp(img).removeAlpha().resize(width,eye,{kernel:'nearest'}).raw().toBuffer():raw;
      eq(b.length,3*width*eye);
      parts.push(heading(left,right,alarm),b);
      used.push({source,label,left,right,alarm,visit:sources[source],
        step:f.step,t:f.t,y:used.length*(eye+band)+band,height:eye,size,rgb:f.rgb,eyes:f.eyes,panel:sha(b)});
    }
    const raw=Buffer.concat(parts);
    eq(raw.length,3*width*height);
    const jpg=await sharp(raw,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();
    eq(rgb.length,raw.length);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',what)
      .replace('<width>',width).replace('<height>',height);
    keep(name,jpg);
    record.pictures.push({n,name,width,height,used,before:sha(raw),bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb)});
    console.log(name,jpg.length,sha(jpg),sha(rgb));
  }
  const body=Buffer.from(JSON.stringify(record,null,2)+'\n');
  keep('record.json',body);
  eq(readdirSync(out).sort(),[...record.pictures.map(p=>p.name),'record.json'].sort());
  console.log('Second VR pictures',sha(body));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);eq(args.length,6);
  await make(...args);
}
