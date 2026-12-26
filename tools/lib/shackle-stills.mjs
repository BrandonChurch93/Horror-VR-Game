// R742. Two work-light comparisons and one stereo depth comparison.
// node tools/lib/shackle-stills.mjs labels
// node tools/lib/shackle-stills.mjs write|read|delivered out/work/plates499
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {prepare} from './shackle-run.mjs';
import {inspect,parts,names} from './shackle-depth.mjs';
import {keep,light,load,angles,scans} from './shackle-light.mjs';
import {links,lock} from './redial-metal.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Work lights and fixed stereo depth crops, not WebGL colour. Both replacement chains are tests.';
export const spec=[
  [1605,'Door blocks and the trial iron chain with a brass lock under a work light',[
    ['old','Front doors   /   Original blocks','Work light   ·   Two repairs',true],
    ['hung','Trial   /   Nine interlocked links','Work light   ·   Two repairs',false],
    ['detail','Trial   /   The center link','Work light   ·   Close-up',false]]],
  [1606,'Three landings of the chain and lock on the Lobby floor under a work light',[
    ['low','Original   /   Lock below the floor','Work light   ·   Dawn + 3 s',true],
    ['flush','Flat trial   /   Links cut into door','Work light   ·   Dawn + 3 s',true],
    ['rest','New trial   /   All ten on stone','Work light   ·   Dawn + 3 s',false]]],
  [1607,'Two repairs keep the trial chain up and three release it in stereo depth at 4x',[
    ['hold','Two repairs   /   Locked','Trial depth 4x   ·   Dawn + 3 s',true],
    ['drop','Three repairs   /   Falling','Trial depth 4x   ·   Dawn + 2 s',false],
    ['down','Three repairs   /   On the floor','Trial depth 4x   ·   Dawn + 3 s',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const palette=['101f30',...links.map((k,i)=>k===lock?'ffc770':i%2?'90adc9':'e5f1fa'),
  'ca8f59','ca8f59','624632','3f6280','3f6280','48677e','836451','64758d','586c7b'];
eq(palette.length,names.length);
const colour=palette.map(s=>Buffer.from(s,'hex')),crop={x:240,y:324,w:160,h:160,zoom:4};
// One rectangle for the whole fall in both replayed eyes. No re-centring,
// no invented missing links, no smoothing across boundaries.
function stereo(report,eyes,mode){
  const {x,y,w,h,zoom}=crop;
  eq([w*zoom,h*zoom,eyes.length],[eye,eye,2]);
  const pixels=Buffer.alloc(width*eye*3);
  for(const [j,{forged:{mask,depth,out}}] of eyes.entries()){
    eq([sha(mask),sha(Buffer.from(depth.buffer))],[out.mask,out.depth]);
    eq(out,report.variants.forged[j]);eq([out.buried,out.lost],[{},{}]);
    for(const p of parts){
      const [x0,y0,x1,y1]=out.bounds[p];
      assert(x0>=x&&x1<x+w&&y0>=y&&y1<y+h,'crop '+[p,x0,y0,x1,y1]);
    }
    const totals={};
    for(let v=0;v<h;v++)for(let u=0;u<w;u++){
      const i=(v+y)*eye+u+x,l=mask[i],s=depth[i],k=names[l];
      assert(s>0&&l>0);
      if(parts.includes(k))totals[k]=(totals[k]??0)+1;
      const slope=d=>{
        const a=mask[i-d]===l?s-depth[i-d]:Infinity,b=mask[i+d]===l?depth[i+d]-s:Infinity;
        const near=Math.abs(a)<Math.abs(b)?a:b;return Number.isFinite(near)?near*eye*.5:0;
      };
      const a=slope(1),b=-slope(eye),c=s-a*((2*(u+x)+1)/eye-1)-b*(1-(2*(v+y)+1)/eye);
      const intensity=.54+.52*Math.max(0,(.38*a-.47*b+.83*c)/Math.hypot(a,b,c));
      const p=colour[l].map(n=>Math.min(255,Math.round(n*intensity)));
      for(let dy=0;dy<zoom;dy++)for(let dx=0;dx<zoom;dx++)
        pixels.set(p,3*((zoom*v+dy)*width+j*eye+zoom*u+dx));
    }
    eq(totals,out.visible);
  }
  return {pixels,notes:{source:'stereo depth 4x',mode,age:report.age,e:report.e,variant:'forged',
    views:report.views,pose:report.pose,eyes:report.variants.forged}};
}
export async function plates(op,dest='out/work/plates499'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const f=await prepare(),images=new Map(),reports={},sessions={},inputs=new Map();
  const modes={locker:[120,180],unfixed:[180]};
  for(const [mode,select] of Object.entries(modes)){
    const r=await inspect(f,mode,(row,eyes,packet,study)=>{
      eq(row.fade,0);
      const win=mode==='locker',kind=!win?'hold':row.age===180?'down':'drop';
      images.set(kind,stereo(row,eyes,mode));
      if(row.age!==180)return;
      const capture=variant=>keep(packet,study,variant);
      if(win){
        eq(packet.row.forged.on,links);
        inputs.set('low',[capture('installed'),'floor']);
        inputs.set('flush',[capture('flat'),'floor']);
        inputs.set('rest',[capture('forged'),'floor']);
      }else{
        assert(packet.row.forged.pin.contact);
        const full=capture('forged');
        inputs.set('old',[capture('installed'),'hanging']);
        inputs.set('hung',[full,'hanging']);inputs.set('detail',[full,'key']);
      }
    },select);
    reports[mode]=r;sessions[mode]=r.session;
    console.log('Selection',mode,hash(r));
  }
  await load();
  for(const [kind,[scene,angle]] of inputs){
    const result=await light(scene,angle,width,eye);images.set(kind,result);
    console.log('Light',kind,sha(result.pixels),JSON.stringify(result.notes.coverage));
  }
  eq(images.size,9);const info=k=>images.get(k).notes;
  eq(info('old').eye,info('hung').eye);eq(info('old').at,info('hung').at);
  eq(info('hung').geometry,info('detail').geometry);
  eq(info('low').eye,info('flush').eye);eq(info('low').eye,info('rest').eye);
  eq(new Set([...inputs.keys()].map(k=>info(k).setting)).size,1);
  eq(new Set(['hold','drop','down'].map(k=>info(k).views)).size,1);
  const pos=['hold','drop','down'].map(k=>info(k).eyes.map(e=>e.bounds[lock][1]));
  for(let j=0;j<2;j++)assert(pos[0][j]<pos[1][j]&&pos[1][j]<pos[2][j]);
  const evidence={renderer,names,palette,crop,scans,angles,reports,sessions};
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
      used.push({row:kind,y:band+j*rh,left,right,input:sha(pixels),...notes});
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
  const [op,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dest);
}
