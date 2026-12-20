// R485. Preserve the complete left and right eyes, with labels outside them.
// node tools/lib/stall-xr-stills.mjs GAME CONTROL PREFIX REPORT write|read OUT
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {basename,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {local,receipt} from './inset-saved.mjs';
import {sha} from './locker-night.mjs';
import {inspect} from './stall-xr-check.mjs';
import {eye} from './plant-xr-steps.mjs';

const eq=assert.deepEqual,band=60,width=eye*2;
import {heading} from './second-xr-stills.mjs';
export function layout(a){
  const {late,dark,low}=a;
  eq([low.route.turn.fixed,low.route.forward,low.route.eye],[376,.25,1]);
  eq([late.route.at.t,late.route.result.caughtBy,late.route.firstBlack],[382.25,'statue',85]);
  eq([dark.route.pull.code,dark.route.pull.moves.at(-2).edge,dark.route.hiddenFor],['H23',199,12.5]);
  eq([dark.sample.doorway.t,late.sample.doorway.t,a.doorway.steps],[378.25,381,169]);
  return [
    [881,'Crouching closer to the tap and turning it off in emulated VR',[
      ['low','tap-light','Closer to the running tap','Crouched   /   2×',true],
      ['low','wrist','Turning the handle','Left glove   /   2×',true],
      ['low','tap-done','Tap off','Repair complete   /   2×',false]]],
    [882,'The Statue coming into view and falling behind on the turn in emulated VR',[
      ['late','middle','Turning away from the basin','Flashlight on   /   2×',false],
      ['late','toward-stalls','Statue stand-in in the beam','381 s   /   2×',true],
      ['late','toward-door','Facing the stall','Statue behind   /   2×',true]]],
    [883,'Statue catch in the dark and in the beam before the night report in emulated VR',[
      ['late','lunge-23','The flashlight flickers off','During the catch   /   2×',true],
      ['late','lunge-84','Last view before black','Statue stand-in   /   2×',true],
      ['late','report','Back at the title','Two repairs   /   2×',false]]],
    [884,'Taking the stall door with the flashlight off and hiding in emulated VR',[
      ['dark','turn-90','Same turn, flashlight off','378.25 s   /   2×',false],
      ['dark','pull-short','Pulling with the left glove','199 of 200 mm   /   2×',true],
      ['dark','stay','Inside the stall','Still hidden   /   2×',false]]]
  ];
}
export async function make(game,control,dir,report,mode,out){
  assert(['write','read'].includes(mode));local(report,out,control,dir);
  sharp.cache(false);sharp.concurrency(1);
  const r=await inspect(game,control,dir);
  receipt('read',report,r,'Stall VR audit');
  return makePlates(r,layout(r),['dark','late','low'],dir,report,mode,out,'Stall VR pictures');
}
// R486 uses the same full-eye layout and integrity checks, with a
// different set of visits. Never substitute an omission or a crop.
export async function makePlates(r,plates,keys,dir,report,mode,out,caption,single=false,roots=null){
  assert(['write','read'].includes(mode));local(dir,report,out);
  if(single)eq(keys.length,1);
  // R489 compares two visits stored independently, not under a
  // common filename prefix. Use the same original-file checks.
  if(roots){
    assert(!single);eq(Object.keys(roots).sort(),[...keys].sort());
    local(...Object.values(roots));
  }
  const cfg=JSON.parse(read('config/showcase.json')),st=cfg.status,quality=st.jpgQuality;
  const sources=Object.fromEntries(keys.map(k=>[k,r[k].record]));
  const rows=plates.flatMap(q=>q[2]),labels=rows.map(([k,l])=>k+':'+l);
  eq(new Set(labels).size,labels.length);
  for(const k of Object.keys(sources)){
    const pick=rows.filter(([name])=>name===k).map(t=>t[1]);
    eq(r[k].pixels.photos.filter(s=>pick.includes(s.label)).map(s=>s.label),pick);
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
      const {n:size,photos}=r[source].pixels;
      const f=photos.find(i=>i.label===label);
      assert(f&&!f.black&&right.endsWith('2×'),label);
      const base=roots?roots[source]:single?dir:dir+'-'+source;
      const img=read(join(base,label+'.webp'));
      eq(sha(img),f.webp);
      const raw=await sharp(img).removeAlpha().raw().toBuffer();
      eq([size*2,raw.length,sha(raw)],[eye,6*size*size,f.rgb]);
      // Show the whole unmasked stereo pair. Repeat each pixel in a
      // two-by-two square; no cropping, exposure change or interpolation.
      const b=await sharp(img).removeAlpha().resize(width,eye,{kernel:'nearest'}).raw().toBuffer();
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
  console.log(caption,sha(body));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);eq(args.length,6);
  await make(...args);
}
