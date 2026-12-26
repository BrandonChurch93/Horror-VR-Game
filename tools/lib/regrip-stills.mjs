// R734. Unaltered R720 views for context, then two R728 visibility tests.
// Only the first sheet has game pixels. The diagrams use the installed
// controller loop, NOT a new record, simulated light or a brighter image.
// node tools/lib/regrip-stills.mjs labels
// AMBER=out/work/amber561 node tools/lib/regrip-stills.mjs write|read|delivered out/work/catchplate567 out/work/plates491
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {current as archive} from './sunrise-build.mjs';
import {open} from './catchplate-run.mjs';
import {measure} from './catchplate-eyes.mjs';
import {compare,key} from './regrip-sight.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
export const spec=[
  [1576,'A short pull and a separate patrol from the Staff locker in saved emulated VR',[
    ['short','Grip stops at 199 mm','Saved VR   /   365 s',true],
    ['release','Still outside after release','Saved VR   /   365.25 s',true],
    ['patrol','Separate run   /   From cover','Saved VR   /   526.25 s',false]]],
  [1577,'Caught inside the Staff locker in a stereo depth test',[
    ['contact','Caught inside   /   Step 0','Depth test   ·   Bulb in gold',true],
    ['advance','Closing in   /   Step 18','Depth test   ·   Head in blue',true],
    ['hold','Before black   /   Step 82','Depth test   ·   Jaw in red',true]]],
  [1578,'The Lamplighter clears the locker during entry in a stereo depth test',[
    ['hidden','Caught entering   /   Step 18','Depth test   ·   Stripes: blocked',false],
    ['edge','First glimpse   /   Step 19','Depth test   ·   Head in blue',false],
    ['rush','The lunge   /   Step 22','Depth test   ·   Jaw in red',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));

function photo(data,measured,mode,k){
  const {v,observations,visit}=data.result[mode],{s,b,r}=observations.find(o=>o.s.step===k);
  const row=measured.rows.find(q=>q.mode===mode&&q.k===k);
  const live=sha(b.live),{body,cover,veil,lamp,room,t}=row;
  eq([v.summary,v.eye,r.phase,r.player.room,s.draw.mode,s.frames[0].mode,r.i,r.game.steps,r.views,r.count],
    [archive,eye,'night','staff','moving','live',s.index,k,2,s.frames[0].frame]);
  eq([live,live,b.live.length,veil,room,lamp,r.game.torch,r.game.tablet],
    [s.frames[0].rgb,row.live,3*width*eye,0,'staff','patrol',false,false]);
  const grip=r.cur,mm=grip?Math.round(1000*grip.d):null;
  if(mode==='short'){
    eq([body,cover,grip.code,grip.held,grip.spent,r.pulses],['free',null,'H6',k===21903,false,2]);
    if(k===21903)eq([mm,Math.round(1000*row.handle.d),t],[199,199,365]);
    else {eq([k,t],[21916,365.25]);assert(mm<199);}
  }else eq([k,body,cover,row.sees,row.knows,t],[31576,'hidden','H6',false,-1,526.25]);
  const eyes=row.eyes.map(e=>[e.bodyStrong,e.head,e.bulb.strong]);
  eq(eyes,mode==='pull'?[[14403,1456,518],[13996,1417,508]]:[[0,0,0],[0,0,0]]);
  return {pixels:b.live,notes:{source:'saved',mode,k,t,body,cover,mm,eyes,frame:r.count,live,visit}};
}

// A flat part key at the centre of every sample in the two eye buffers.
// Show only the first opaque surface. A red hatch marks where a piece
// of the stand-in projected farther away than that first room surface.
const palette={
  background:'0a121b',body:'247293','lower neck':'4c8794','upper neck':'63b7b9',
  head:'62c4ef',jaw:'f46961',maw:'571f37',stalk:'b58962',bulb:'ffcf49',
  'arm 0':'5485a5','arm 1':'6192af','leg 0':'356582','leg 1':'31627b',
  plate:'34464e',cabinet:'253541','hand: left':'8a939e','hand: right':'748391',
  staff_floor:'1c2a33',staff_metal:'415861',staff_plaster:'293540',
  staff_wood:'493e3a',staff_glow:'827362',other:'5c696e'
};
eq(Object.keys(key),Object.keys(palette));
const colors=Object.values(palette).map(hex=>Buffer.from(hex,'hex'));
const stripe=Buffer.from('de897c','hex');
function diagram({maps,reports},k,age){
  const report=reports.find(t=>t.k===k),row=report.rows.find(t=>t.age===age);
  const pair=maps.get(k).get(age),pixels=Buffer.alloc(3*width*eye),{outcome,clear,head}=report;
  eq(row.veil,0);
  const eyes=pair.map(({mask,blocked},e)=>{
    const q=row.eyes[e];eq([sha(mask),mask.length,blocked.length],[q.mask,eye*eye,eye*eye]);
    let front=0,heads=0,behind=0,bulb=0;
    for(let i=0;i<mask.length;i++){
      const tag=mask[i],local=i%eye,y=Math.floor(i/eye),idx=3*(y*width+eye*e+local);
      const actor=tag>=key.body&&tag<=key['leg 1'];
      if(actor)front++;
      if(tag===key.head)heads++;
      if(tag===key.bulb)bulb++;
      if(blocked[i]){assert(!actor);behind++;}
      const hatch=blocked[i]&&(local+y)%12<4;
      const color=hatch?stripe:colors[tag];
      pixels[idx]=color[0];pixels[idx+1]=color[1];pixels[idx+2]=color[2];
    }
    eq([front,heads,bulb,behind],[q.front,q.head,q.bulb,q.behind]);
    return {...q,blocked:sha(blocked)};
  });
  return {pixels,notes:{source:'depth',k,age,outcome,clear,head,eyes}};
}
export async function plates(op,dir='out/work/catchplate567',dest='out/work/plates491'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const data=await open(dir),measured=await measure(data);
  const renderer=data.result.pull.v.card,store=hash(data.store);
  eq(renderer,data.result.short.v.card);assert(renderer.includes('SwiftShader'));
  eq(store,'cf6adcd3f29b8a7847888655384465c24bc2fa53f6f8095e7606639a45daf09a');
  eq(archive.game,'856034ec4579f9cd9f31c101ff161e378db49e87');
  const images=new Map();
  for(const [name,mode,k] of [['short','short',21903],['release','short',21916],['patrol','pull',31576]])
    images.set(name,photo(data,measured,mode,k));
  const turns=[[23941,[0,18,82]],[23986,[18,19,22]]];
  const sight=await compare([7,9],(k,a)=>turns.some(([t,ages])=>t===k&&ages.includes(a)));
  const conditions=sight.reports.map(r=>[r.k,r.outcome,r.contact,r.clear,r.head]);
  eq(conditions,[[23941,'inside',24076,0,[0,0]],[23986,'entering',24061,17,[19,19]]]);
  for(const [i,[k,ages]] of turns.entries())for(const [j,age] of ages.entries()){
    const tag=spec[i+1][2][j][0],view=diagram(sight,k,age);
    if(tag==='hidden')eq(view.notes.eyes.map(q=>[q.front,q.behind]),[[0,55719],[0,55723]]);
    if(tag==='contact')eq(view.notes.eyes.map(q=>q.bulb),[934,931]);
    if(tag==='edge')eq(view.notes.eyes.map(q=>q.head),[23005,22900]);
    images.set(tag,view);
  }
  const evidence={archive,renderer,store,metrics:hash(measured),palette,conditions,
    reports:sight.reports.map(hash),sessions:sight.reports.map(x=>x.session)};
  eq(images.size,9);
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const [j,[kind,left,right]] of list.entries()){
      const {pixels,notes}=images.get(kind);
      eq(pixels.length,eye*width*3);assert(!seen.has(kind));seen.add(kind);
      rows.push(Buffer.concat([headings[j],pixels]));
      used.push({kind,y:band+j*rh,left,right,input:sha(pixels),...notes});
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(j*row.length,(j+1)*row.length);
      let err=0;for(let i=0;i<row.length;i++)err+=Math.abs(row[i]-decoded[i]);
      const mean=+(err/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb),master:sha(master),metric});
    files.set(name,jpg);
  }
  eq(new Set(pictures.map(p=>p.sha)).size,spec.length);eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer,evidence,proof:hash(evidence),band,quality,pictures};
  files.set('record.json',Buffer.from(JSON.stringify(doc,null,2)+'\n'));
  if(op==='write'){
    space([...files.values()].reduce((total,b)=>total+b.length+4096,8192));fs.mkdirSync(dest);
    for(const [f,b] of files)fs.writeFileSync(join(dest,f),b,{flag:'wx',flush:true});
  }
  const shipped=op==='delivered';
  eq(fs.readdirSync(dest).sort(),shipped?['record.json']:[...files.keys()].sort());
  if(shipped){
    eq(fs.realpathSync('deliver'),resolve('deliver'));
    const expected=pictures.map(p=>p.name).sort();
    const got=fs.readdirSync('deliver').filter(f=>pictures.some(p=>f.startsWith('Horror VR Game - '+p.n+' - ')));
    eq(got.sort(),expected);
  }
  for(const [f,b] of files){
    const p=join(shipped&&f!=='record.json'?'deliver':dest,f);
    eq(fs.realpathSync(p),resolve(p));eq(fs.lstatSync(p).nlink,1);
    assert(read(p).equals(b),f);console.log('Verified',f,op,b.length,sha(b));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dir,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dir,dest);
}
