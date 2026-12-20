// R483. Keep every stereo pair intact. Comparison labels live outside the eyes.
// node tools/lib/lever-prompt-stills.mjs ORIGINAL GAME REPORT write|read OUT CONTROL RIGHT LEFT
import assert from 'node:assert/strict';
import {execFileSync as run} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {basename,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {local,receipt} from './inset-saved.mjs';
import {sha} from './locker-night.mjs';
import {inspect} from './lever-prompt-check.mjs';
import {eye} from './plant-xr-steps.mjs';

const eq=assert.deepEqual,band=60,width=eye*2;
const style='/usr/share/fonts/truetype/dejavu/DejaVuSans';
function heading(left,right,alarm){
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
  const {right:r,left:l,reference:b}=a;
  eq([r.setting.works,l.setting.works,l.setting.changes],['left','right',1]);
  eq([r.repair.prompts[0],l.repair.prompts[0]],
    ['Lift the lever with your left hand (3.0 s)','Lift the lever with your right hand (3.0 s)']);
  eq(b.prompts[0],'Open the panel and throw the big lever back up (3.0 s)');
  for(const q of [r,l]){
    eq([q.repair.stationary,q.repair.credited,q.repair.moving,q.repair.fixed],[3,.25,2.75,46]);
    eq([q.hide.hidden,q.hide.torch,q.tablet.cleared.line],[52.25,false,'Nothing broken right now.']);
    assert(q.repair.prompts[1].endsWith(' (2.8 s)')&&q.repair.prompts[4].endsWith(' (1.5 s)'));
  }
  return [
    [873,'Breaker instruction before and after in both eyes of the Quest emulator',[
      ['reference','warning','Before: open the panel','No panel to open',true],
      ['right','warning','Now: lift with the left hand','Flashlight on the right',false]]],
    [874,'Left glove holding still and lifting the breaker in emulated VR',[
      ['right','still','Left grip held still for 3 seconds','2.8 s left',true],
      ['right','lift','Lifting with the left glove','1.5 s left',false]]],
    [875,'Switching the flashlight to the left and lifting with the right glove in emulated VR',[
      ['left','warning','Flashlight switched to the left','Right hand free',false],
      ['left','still','Right grip held still for 3 seconds','2.8 s left',true],
      ['left','lift','Lifting with the right glove','1.5 s left',false]]],
    [876,'Power restored and the view from between the boilers after swapping hands in emulated VR',[
      ['left','green','The breaker is back up','Power restored',false],
      ['left','cleared','Checking the tablet again','No active faults',false],
      ['left','inside','Between the boilers','Flashlight off',false]]]
  ];
}
export async function make(original,game,report,mode,out,control,right,left){
  assert(['write','read'].includes(mode));local(report,out,control,right,left);
  sharp.cache(false);sharp.concurrency(1);
  const r=await inspect(original,game,control,right,left);
  receipt('read',report,r,'Lever prompt');
  const cfg=JSON.parse(read('config/showcase.json')),st=cfg.status,quality=st.jpgQuality;
  const folders={reference:control,right,left},plates=layout(r);
  const sources=Object.fromEntries(Object.keys(folders).map(k=>[k,r[k].record]));
  for(const k of ['right','left']){
    const items=plates.flatMap(q=>q[2].filter(t=>t[0]===k).map(t=>t[1]));
    eq(items,r[k].photos.map(f=>f.label));
  }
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
      const f=r[source].photos.find(i=>i.label===label);
      const img=read(join(folders[source],label+'.webp'));
      const b=await sharp(img).removeAlpha().raw().toBuffer();
      eq([b.length,sha(b)],[3*width*eye,f.rgb]);
      parts.push(heading(left,right,alarm),b);
      used.push({source,label,left,right,alarm,visit:sources[source],
        step:f.step,t:f.t,y:used.length*(eye+band)+band,height:eye,rgb:f.rgb,eyes:f.eyes});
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
  console.log('Lever prompt pictures',sha(body));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);eq(args.length,8);
  await make(...args);
}
