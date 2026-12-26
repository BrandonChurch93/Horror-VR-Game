// R733. A saved moving catch, an annotated close-up and a separate
// projected depth test. No browser recording or game assets written.
// node tools/lib/filament-stills.mjs labels
// AMBER=out/work/amber561 node tools/lib/filament-stills.mjs write|read|delivered out/work/catchplate567 out/work/plates490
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
import {trace,fingerprint} from './filament-depth.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
export const spec=[
  [1573,'The Lamplighter catch outside the Staff locker in saved emulated VR',[
    ['dark','Missed the locker   /   Step 6','Saved VR   ·   Left and right eyes',true],
    ['lunge','The Lamplighter lunges','Step 22   /   Stand-in',true],
    ['late','Before the cut to black','Step 82   /   Stand-in',true]]],
  [1574,'What hides the bulb at step 82 in the Staff locker depth test',[
    ['crop','Step 82   /   Lower edge at 4×','Saved VR   ·   Left and right eyes',true],
    ['cover','Depth   /   First surface','Blue: head    Pink: stalk    Gray: locker',false],
    ['omit','Depth   /   Both steel layers out','Gold: exposed bulb on the right',false]]],
  [1575,'A sliver of the bulb clears one eye at a time in the stereo depth test',[
    ['right','Depth   /   Step 44   /   2×','Bulb in gold    ·    Left 0    Right 106',false],
    ['left','Depth   /   Step 50   /   2×','Bulb in gold    ·    Left 556    Right 0',false],
    ['none','Depth   /   Step 82   /   2×','Bulb in gold    ·    Left 0    Right 0',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));

// No exposure change or interpolation. Keep the bottom edge of the
// original 640-square image. Each crop is fixed per eye, not recentered
// when hiding a layer. Check every expanded square against its input.
const windowOf=(scale,e,age)=>{
  const w=eye/scale,y=eye-w;
  const x=scale===1?0:scale===4?(e?294:320):age===82?224:48;
  assert(Number.isInteger(w)&&x>=0&&x+w<=eye&&y>=0);
  return {e,x,y,w};
};
function put(dst,e,u,v,scale,colour){
  for(let j=0;j<scale;j++){
    const p=3*((v*scale+j)*width+e*eye+u*scale);
    dst.fill(colour,p,p+3*scale);
  }
}
function photo({raw:{s,r,b},row},scale){
  const pixels=scale===1?b.live:Buffer.alloc(b.live.length),live=sha(b.live),{age}=row;
  eq([s.step,s.draw.mode,s.frames[0].mode,r.i,r.game.steps,r.views,r.count,live,b.live.length],
    [24076,'moving','live',s.index,24076,2,s.frames[0].frame,s.frames[0].rgb,3*eye*width]);
  eq([r.phase,s.age,r.game.torch,r.game.tablet,r.player.room],['caught',age,false,false,'staff']);
  for(const k of ['held','bulb','again'])assert(b.live.equals(b[k]));
  const eyes=row.eyes.map(({image},e)=>{
    const win=windowOf(scale,e,age),{x,y,w}=win;
    if(scale!==1)for(let v=0;v<w;v++)for(let u=0;u<w;u++){
      const k=3*((v+y)*width+e*eye+x+u);
      put(pixels,e,u,v,scale,b.live.subarray(k,k+3));
    }
    return {...win,changed:image.changed,bulb:image.bulb};
  });
  eq(sha(b.live),live);
  return {pixels,notes:{source:'saved',age,live,frame:r.count,scale,eyes}};
}

// Diagrams are never game draws. Behind the projected bulb outline
// show a low-contrast map of the nearest modelled part for orientation.
// Within the outline use the first opaque intersection. For the final
// 4× row, skip the plate AND the front of the cabinet, not the figure.
const shade={head:[89,179,228],stalk:[250,123,134],plate:[207,212,208],bulb:[255,205,63]};
const back={4:[31,62,83],5:[60,48,58],6:[15,22,29],7:[90,47,59],8:[101,80,22],
  13:[47,59,67],14:[42,54,62]};
function diagram({row,both},scale,omit=false){
  const pixels=Buffer.alloc(3*width*eye),{age}=row;
  const eyes=both.map(({mask,cells,model:q},e)=>{
    const win=windowOf(scale,e,age),{x,y,w}=win;
    eq([hash(cells),cells.length,mask.length],[q.mask,q.bulb,eye*eye]);
    const first={},sites=new Map();
    for(const [a,b,live,noPlate,noSteel] of cells){
      const at=b*eye+a,base=mask[at];
      assert(a>=x&&a<x+w&&b>=y&&b<y+w&&!sites.has(at));
      let tag=({4:'head',7:'stalk',8:'bulb',13:'plate'})[base];assert(shade[tag]);
      eq(live,({head:1,stalk:1,plate:3,bulb:0})[tag]);
      if(omit){
        eq(age,82);eq(noPlate,tag==='plate'?4:1);
        eq(noSteel,tag==='plate'?0:1);
        if(tag==='plate')tag='bulb';
      }
      sites.set(at,tag);first[tag]=(first[tag]??0)+1;
    }
    if(!omit)eq(first,q.first);
    else eq(first.bulb??0,q.through.noSteel??0);
    for(let v=0;v<w;v++)for(let u=0;u<w;u++){
      const at=(y+v)*eye+x+u,tag=sites.get(at);
      let rgb=tag?shade[tag]:back[mask[at]]??[17,33,43];
      // A quiet gutter separates the diagrams; never paint a sample.
      if((e===1&&u===0||e===0&&u===w-1)){
        assert(!tag);rgb=[10,15,20];
      }
      put(pixels,e,u,v,scale,Buffer.from(rgb));
    }
    return {...win,first,mask:q.mask,layout:sha(mask),count:sites.size};
  });
  return {pixels,notes:{source:'depth',age,scale,omit,eyes}};
}
export async function plates(op,dir='out/work/catchplate567',dest='out/work/plates490'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const {proof,maps,report,renderer,edges,rgb}=await trace(dir);
  assert(renderer.includes('SwiftShader'));eq(archive.game,'856034ec4579f9cd9f31c101ff161e378db49e87');
  eq(hash(proof),fingerprint);
  eq(rgb.map(r=>[r.age??0,r.black,...r.eyes.map(q=>q.centre.edge)]),[
    [0,false,'behind','behind'],[1,false,'behind','behind'],[6,false,'below','below'],
    [22,false,'below','below'],[82,false,'inside','inside'],[85,true,'above','above']]);
  for(const [,l,r] of edges)eq([l.awayFromEdge,r.awayFromEdge],[0,0]);
  const evidence={archive,renderer,store:report.store,visit:report.visit,metrics:report.rgb,depth:fingerprint,
    replay:hash(report),summary:proof.summary,edges};
  const images=new Map();
  for(const [k,age,scale] of [['dark',6,1],['lunge',22,1],['late',82,1],['crop',82,4]]){
    images.set(k,photo(maps.get(age),scale));
  }
  images.set('cover',diagram(maps.get(82),4));
  images.set('omit',diagram(maps.get(82),4,true));
  for(const [k,age,visible] of [['right',44,[0,106]],['left',50,[556,0]],['none',82,[0,0]]]){
    const result=diagram(maps.get(age),2);
    eq(result.notes.eyes.map(q=>q.first.bulb??0),visible);images.set(k,result);
  }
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
