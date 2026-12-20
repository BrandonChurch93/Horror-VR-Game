// R482. Rebuild the four status pictures from complete stereo pairs.
// node tools/lib/plant-xr-stills.mjs GAME REPORT write|read OUT VISIT [APPROACH]
import assert from 'node:assert/strict';
import {execFileSync as run} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {basename,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {local,receipt} from './inset-saved.mjs';
import {clockText} from '../../src/game/session.js';
import {rules} from './listener-walk.mjs';
import {sha} from './locker-night.mjs';
import {inspect} from './plant-xr-check.mjs';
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
export function layout(r){
  const {tablet,lever,cover}=r;
  const alert=r.first?.photos??r.full.photos;
  const time=clockText(alert.find(i=>i.label==='alert').t,rules.night);
  eq([tablet.first.line,tablet.cleared.line],['Broken: Breaker (Plant room)','Nothing broken right now.']);
  eq([lever.stationary.steps,lever.stationary.credited,lever.stationary.travel,lever.moving.credited],
    [180,.25,0,2.75]);
  eq([cover.need,cover.moves.at(-2).pad,cover.moves.at(-2).pulses,cover.moves.at(-1).pulses,
    cover.atRequest,cover.after.torch],[200,199,0,1,null,false]);
  return [
    [869,'Past the mammoth to the Plant room breaker in emulated VR',[
      ['hall','Running past the mammoth','Great Hall',false],
      ['alert','Breaker alert on the tablet',time,true],
      ['cabinet','The red warning light','Plant room',true]]],
    [870,'Holding the breaker still and lifting it with the left glove in emulated VR',[
      ['warning','The breaker is down','Plant room',true],
      ['still','Three seconds holding still','Still broken',true],
      ['lift','Lifting with the left glove','Repair in progress',false]]],
    [871,'Power restored and the alert cleared from the tablet in emulated VR',[
      ['green','The breaker is back up','Power restored',false],
      ['cleared','Checking the tablet again','No active faults',false]]],
    [872,'Sliding into the gap between the boilers in emulated VR',[
      ['offer','Between the boilers','Hiding place open',false],
      ['short','One millimetre short','Still outside',true],
      ['inside','Looking out from cover','Flashlight off',false]]]
  ];
}
export async function make(game,report,mode,out,visit,approach){
  assert(['write','read'].includes(mode));local(report,out,visit);if(approach)local(approach);
  sharp.cache(false);sharp.concurrency(1);
  const r=await inspect(game,visit,approach);
  receipt('read',report,r,'Plant XR');
  const cfg=JSON.parse(read('config/showcase.json')),st=cfg.status,quality=st.jpgQuality;
  const all=[...(r.first?.photos??[]),...r.full.photos],plates=layout(r);
  eq(plates.flatMap(q=>q[2].map(t=>t[0])),all.map(f=>f.label));
  assert(width>=st.pictureWidth[0]&&width<=st.pictureWidth[1]);
  assert(plates.length>=st.attachments[0]&&plates.length<=st.attachments[1]);
  const record={game:r.game.game,audit:sha(read(report)),full:r.full.record,
    approach:r.first?.record??null,band,quality,pictures:[]};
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
    for(const [label,left,right,alarm] of rows){
      const f=all.find(i=>i.label===label),earlier=r.first?.photos.includes(f)??false;
      const img=read(join(earlier?approach:visit,label+'.webp'));
      const b=await sharp(img).removeAlpha().raw().toBuffer();
      eq([b.length,sha(b)],[3*width*eye,f.rgb]);
      parts.push(heading(left,right,alarm),b);
      used.push({label,left,right,alarm,visit:earlier?r.first.record:r.full.record,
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
  console.log('Plant XR pictures',sha(body));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);assert([5,6].includes(args.length));
  await make(...args);
}
