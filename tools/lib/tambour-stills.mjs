// R736. Stereo depth diagrams only. No browser or gameplay colours.
// node tools/lib/tambour-stills.mjs labels
// node tools/lib/tambour-stills.mjs write|read|delivered out/work/plates493
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {id,walk} from './tambour-depth.mjs';
import {stage} from './tambour-visit.mjs';
import {angles} from './tambour-angles.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth only, no WebGL colour';
export const spec=[
  [1581,'Left grip, sliding door and patrol at the Staff locker in a stereo depth test',[
    ['pull','Left grip   /   Door shut','Depth test   ·   Handles in green',false],
    ['slide','Door slides left   /   575 mm','Depth test   ·   Fade omitted',false],
    ['patrol','Patrol   /   Head in blue','Depth test   ·   Bulb in gold',false]]],
  [1582,'One step without the Lamplighter head in the sliding door depth test',[
    ['sliver','Step 8   /   Head at left edge','Depth test   ·   Fade omitted',false],
    ['gap','Step 9   /   Head blocked','Depth test   ·   Bulb in gold',true],
    ['return','Step 10   /   Head returns','Depth test   ·   Fade omitted',false]]],
  [1583,'Fixed and sliding fronts on the earlier Staff locker pull in a stereo depth test',[
    ['fixed','Step 18   /   Fixed front','Depth test   ·   Head blocked',true],
    ['open','Step 18   /   Door open','Depth test   ·   Head hits steel',true],
    ['late','Step 82   /   Door open','Depth test   ·   Body clips wall',true]]],
  [1584,'The post and sliding door blocking the Lamplighter head on patrol in a stereo depth test',[
    ['outside','Patrol   /   Fixed front','Depth test   ·   Head in blue',false],
    ['closed','Same view   /   Door shut','Depth test   ·   Head blocked',true],
    ['zoom','Fixed front   /   Door shut','Left eye   ·   Same detail at 4x',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const take={
  left:{21904:['pull'],21916:['slide'],31696:['patrol']},
  '24060':{8:['sliver'],9:['gap'],10:['return']},
  '24030':{18:['fixed','open'],82:['late']}
};
const palette={
  background:'101722',body:'497285','lower neck':'5592a6','upper neck':'75b5c1',
  head:'50c4ff',jaw:'f47260',maw:'5d1839',stalk:'e29d59',bulb:'ffdb52',
  'arm 0':'6187aa','arm 1':'799eb5','leg 0':'37628b','leg 1':'355679',
  'hand: left':'ebebdf','hand: right':'c7d2d9',torch:'8587ac',
  plate:'3c505d',cabinet:'2b414f',marker:'697c7e','way panel':'626d78','way edge':'759482',
  staff_floor:'425362',staff_metal:'526679',staff_plaster:'364652',staff_wood:'655149',
  staff_glow:'9a8b71','row front':'435362','row back':'324050','west return':'394758',
  'east return':'354353','rear return':'2a3949',foot:'5e687b',crown:'555f73',runner:'798495',
  tray:'384f63','tray lip':'536d85','tray side':'65798c',post:'955845',crossbar:'935a48',
  shutter:'b38c77',pull:'6dedb5',push:'54d4ad',lever:'88b999',pivot:'85b695',guide:'56857f',
  ram:'4c867e',other:'566473'
};
eq(Object.keys(id),Object.keys(palette));
const colors=Object.values(palette).map(hex=>Buffer.from(hex,'hex'));

// Use only the closest triangle for each sample. Add relief from the
// local slope of reciprocal depth, not the game's lights. Do not infer
// brightness or visibility from these colours. On patrol only, darken
// the area outside the hide mask's central pane so the boundary is clear.
function slope(d,m,i,x,step){
  const a=x>0&&m[i-step]===m[i]?d[i]-d[i-step]:Infinity;
  const b=x<eye-1&&m[i+step]===m[i]?d[i+step]-d[i]:Infinity;
  const best=Math.abs(a)<Math.abs(b)?a:b;
  return Number.isFinite(best)?best*eye/2:0;
}
function diagram(name,t,row,data,j){
  const pixels=Buffer.alloc(3*width*eye);
  const eyes=data.map((pair,e)=>{
    const {out,depth,mask,band:window}=pair[j];
    eq(out,row.eyes[e][j]);eq(sha(mask),out.mask);
    eq([mask.length,depth.length,!!window],[eye*eye,eye*eye,row.pane]);
    let front=0,head=0,bulb=0,body=0,inside=0,headIn=0,bulbIn=0,bodyIn=0;
    for(let i=0;i<mask.length;i++){
      const tag=mask[i],x=i%eye,y=Math.floor(i/eye),col=colors[tag],s=depth[i];
      const inBand=!window||window[i]!==0;
      if(tag>=id.body&&tag<=id['leg 1']){
        front++;if(inBand)inside++;
        if(tag===id.head){head++;if(inBand)headIn++;}
        if(tag===id.bulb){bulb++;if(inBand)bulbIn++;}
        if(tag===id.body){body++;if(inBand)bodyIn++;}
      }
      const idx=3*(y*width+eye*e+x);
      let light=1;
      if(s>0){
        const a=slope(depth,mask,i,x,1),b=-slope(depth,mask,i,y,eye);
        const c=s-a*((2*x+1)/eye-1)-b*(1-(2*y+1)/eye);
        const facing=(.42*a-.51*b+.74*c)/Math.hypot(a,b,c);
        light=.54+.48*Math.max(0,facing);
      }
      if(!inBand)light*=.31;
      for(let c=0;c<3;c++)pixels[idx+c]=Math.min(255,Math.round(col[c]*light));
    }
    eq([front,head,bulb,body,inside,headIn,bulbIn,bodyIn],
      [out.all,out.head,out.bulb,out.body,out.inPane,out.headIn,out.bulbIn,out.bodyIn]);
    return out;
  });
  const {k,age,travel,fade,pane,views,collisions}=row;
  return {pixels,notes:{source:'depth',name,t,k,age,travel,fade,pane,views,collisions,version:j?'trial':'stock',eyes}};
}

// The bottom pair on 1584 is not a stereo pair. Both halves are
// the same left-eye crop at the same instant, stock then trial.
function detail(stock,door,bounds){
  const [x1,y1,x2,y2]=bounds,mag=4,n=eye/mag;
  const start=(a,b)=>Math.max(0,Math.min(eye-n,Math.round((a+b+1-n)/2)));
  const x=start(x1,x2),y=start(y1,y2);
  assert(x1>=x&&x2<x+n&&y1>=y&&y2<y+n);
  const pixels=Buffer.alloc(3*width*eye);
  const input=[stock,door];
  for(const [h,q] of input.entries()){
    eq(q.notes.views,stock.notes.views);
    for(let j=0;j<eye;j++)for(let i=0;i<eye;i++){
      const a=3*((y+Math.floor(j/mag))*width+x+Math.floor(i/mag));
      const b=3*(j*width+h*eye+i);
      for(let k=0;k<3;k++)pixels[b+k]=q.pixels[a+k];
    }
  }
  return {pixels,notes:{...stock.notes,version:'detail',crop:{x,y,n,mag,eye:0},
    eyes:input.map(q=>q.notes.eyes[0])}};
}

export async function plates(op,dest='out/work/plates493'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const f=await stage(),images=new Map(),reports={},sessions={};
  for(const name of ['left','24060','24030']){
    const r=await walk(f,name,'marks',(n,t,row,data)=>{
      for(const tag of take[n][t]??[])images.set(tag,diagram(n,t,row,data,tag==='fixed'?0:1));
    });
    reports[name]=r.proof;sessions[name]=r.controller;
  }
  const late=await angles(f,'left','marks',(name,t,row,data)=>{
    if(t!==32958)return;
    const stock=diagram(name,t,row,data,0),door=diagram(name,t,row,data,1);
    images.set('outside',stock);images.set('closed',door);
    images.set('zoom',detail(stock,door,row.occlusion[0].bounds));
  });
  const notes=k=>images.get(k).notes,measure=(k,part)=>notes(k).eyes.map(e=>e[part]);
  eq(images.size,12);
  eq(notes('outside').views,notes('closed').views);eq(notes('patrol').views,notes('closed').views);
  assert(measure('outside','headIn').every(v=>v>0));eq(measure('closed','headIn'),[0,0]);
  eq(measure('closed','bodyIn'),[8,0]);eq(measure('closed','inPane'),[58,0]);
  eq(measure('closed','hiddenBy'),[{post:70},{shutter:87}]);
  eq(['pull','slide','patrol'].map(k=>Math.round(notes(k).travel*1000)),[0,575,0]);
  eq([notes('slide').fade,notes('patrol').pane],[1,true]);
  eq(measure('patrol','headIn'),[1459,1445]);eq(measure('patrol','bulbIn'),[564,553]);
  eq(['sliver','gap','return'].map(k=>measure(k,'head')),[[831,145],[0,0],[2224,2087]]);
  eq(measure('gap','bulb'),[2314,2406]);
  eq(notes('fixed').views,notes('open').views);
  eq(['fixed','open','late'].map(k=>measure(k,'head')),[[0,0],[32761,32478],[137071,143636]]);
  assert(notes('open').collisions.includes('head / rear return'));
  assert(notes('late').collisions.includes('body / beyond north plaster'));
  const evidence={renderer,palette,reports,sessions,late:{proof:late.proof,controller:late.controller}};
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
  const [op,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dest);
}
