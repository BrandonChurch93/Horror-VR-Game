// R740. Paired opaque depth from replayed Touch Plus inputs.
// No WebGL, game light, headset performance, glass, text, feed pixels or fade.
// node tools/lib/postern-stills.mjs labels
// node tools/lib/postern-stills.mjs write|read|delivered out/work/plates497
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {inspect,marks,id} from './postern-depth.mjs';
import {stage,rooms} from './postern-room.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth, not WebGL colour; 2x details use a fixed crop in each eye';
export const spec=[
  [1597,'Two tablet timings and a Lamplighter catch on the short route in a stereo depth test',[
    ['early','Short route   /   Tablet down early','Depth   ·   324.75 s',false],
    ['late','Tablet down one step later','Depth   ·   324.75 s',true],
    ['attack','Caught by the Lamplighter','Depth   ·   0.30 s after contact',true]]],
  [1598,'Looking ahead and turning left while sprinting past the mounted knight in a stereo depth test',[
    ['front','Long route   /   Straight ahead','Depth 2x   ·   325.50 s',false],
    ['turn','Same stride   /   Look 45° left','Depth 2x   ·   325.50 s',true],
    ['far','Still running   /   Look 75° left','Depth 2x   ·   326.25 s',true]]],
  [1599,'Left glove on the sentry box door and the view from hiding in a stereo depth test',[
    ['grip','Sentry box   /   Take the edge','Depth 2x   ·   331 s',false],
    ['pull','Pull with the left glove','Depth 2x   ·   331.75 s',false],
    ['hide','Inside   /   The search continues','Depth   ·   333.50 s',false]]],
  [1600,'Raising the tablet in hiding and getting caught inside the sentry box in a stereo depth test',[
    ['raise','Tablet up   /   Spotted in hiding','Depth   ·   333.75 s',true],
    ['close','Tablet down   /   Too late','Depth   ·   336 s',true],
    ['lunge','The Lamplighter gets inside','Depth   ·   0.30 s after contact',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
export const take={
  early:{cannon:'early'},late:{cannon:'late',18:'attack'},
  around:{'east-7':'front',grip:'grip',full:'pull',slit:'hide'},
  gaze:{'east-7':'turn',east:'far'},
  check:{'light-1':'raise','search-2':'close',18:'lunge'}
};
const palette={
  background:'121e2a',body:'58b0d1','lower neck':'6ab7d6','upper neck':'87dfea',head:'64e3ff',
  jaw:'ff8868',maw:'ea4130',stalk:'ffd586',bulb:'ffb43a','arm 0':'83b9de','arm 1':'9bd3e4',
  'leg 0':'4c80aa','leg 1':'5991b6','arms 0':'77a8be','hands 0':'a9cada',
  'arms 1':'78a3bc','hands 1':'bcdce1','legs 0':'4c80aa','legs 1':'5991b6',
  'hand: left':'fff0cb','hand: right':'c7d2d9',torch:'9794be',
  'way panel':'997046','way edge':'ffc16a','way edge inside':'deb67d',
  frame:'152334',feed:'5a9789',strip:'183449',warning:'c56c45',tiles:'778ba1',mask:'090e17',
  corridor_floor:'486073',corridor_metal:'596d7e',corridor_plaster:'384b5c',corridor_wood:'6e5e54',
  armour_floor:'536b7e',armour_metal:'8097a9',armour_plaster:'465c70',armour_wood:'947457',
  other:'54657b'
};
eq(Object.keys(id),Object.keys(palette));
const colors=Object.values(palette).map(hex=>Buffer.from(hex,'hex'));
// Shading is a depth slope for relief, not a game light. Never fill an
// occluded sample. Colour is keyed only by the front triangle label.
function slope(d,m,i,x,step){
  const a=x>0&&m[i-step]===m[i]?d[i]-d[i-step]:Infinity;
  const b=x<eye-1&&m[i+step]===m[i]?d[i+step]-d[i]:Infinity;
  const best=Math.abs(a)<Math.abs(b)?a:b;
  return Number.isFinite(best)?best*eye/2:0;
}
function eyePixels(input){
  const {depth,mask,out}=input;
  eq([mask.length,depth.length],[eye*eye,eye*eye]);
  eq(sha(mask),out.mask);
  const pixels=Buffer.alloc(3*eye*eye);
  for(let i=0;i<mask.length;i++){
    const x=i%eye,y=Math.floor(i/eye),col=colors[mask[i]],s=depth[i];
    let light=1;
    if(s>0){
      const a=slope(depth,mask,i,x,1),b=-slope(depth,mask,i,y,eye);
      const c=s-a*((2*x+1)/eye-1)-b*(1-(2*y+1)/eye);
      light=.45+.62*Math.max(0,(.42*a-.51*b+.74*c)/Math.hypot(a,b,c));
      // Darken far walls and the far side of a sharp depth break.
      // Nothing is drawn outside its actual winning samples.
      if(mask[i]>=id.corridor_floor){
        light*=.60+.40*s/(s+.22);
        if((x&&depth[i-1]>1.08*s)||(x<eye-1&&depth[i+1]>1.08*s)||
           (y&&depth[i-eye]>1.08*s)||(y<eye-1&&depth[i+eye]>1.08*s))light*=.60;
      }
    }
    for(let k=0;k<3;k++)pixels[3*i+k]=Math.min(255,Math.round(col[k]*light));
  }
  return pixels;
}
function together(left,right){
  const out=Buffer.alloc(3*width*eye);
  for(const [i,buffer] of [left,right].entries()){
    eq(buffer.length,3*eye*eye);
    for(let y=0;y<eye;y++)buffer.copy(out,(y*width+i*eye)*3,y*eye*3,(y+1)*eye*3);
  }
  return out;
}
// Use the same region 32 samples below centre for every detail.
// The moving cuff reaches row 480 in both eyes on the full pull.
// No tracking the guard's hand, no moving to centre a creature.
const crop={x:160,y:192,w:320,h:320,zoom:2};
const detail=kind=>['front','turn','far','grip','pull'].includes(kind);
function draw(data,kind){
  const src=eyePixels(data);
  if(!detail(kind))return src;
  const {x,y,w,h,zoom}=crop;
  eq([w*zoom,h*zoom],[eye,eye]);
  const target=['turn','far'].includes(kind)?['head','bulb']:kind==='front'?[]:['way edge','hand: left'];
  for(const name of target){
    assert(data.out.count[name]>0);
    for(let i=0;i<data.mask.length;i++)if(data.mask[i]===id[name]){
      const u=i%eye,v=Math.floor(i/eye);assert(u>=x&&v>=y&&u<x+w&&v<y+h,kind+' '+name);
    }
  }
  const rgb=Buffer.alloc(src.length);
  for(let j=0;j<eye;j++)for(let i=0;i<eye;i++){
    const a=((y+Math.floor(j/zoom))*eye+x+Math.floor(i/zoom))*3;
    rgb.set(src.subarray(a,a+3),3*(j*eye+i));
  }
  return rgb;
}
export async function plates(op,dest='out/work/plates497'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const f=await stage(),images=new Map(),reports={},sessions={};
  for(const [name,targets] of Object.entries(take)){
    const select=marks[name].filter(t=>Object.hasOwn(targets,t));
    const r=await inspect(f,name,select,(m,row,eyes)=>{
      eq(m,name);eq(row.fade,0);eq(eyes.length,2);
      const kind=targets[row.t];assert(kind&&!images.has(kind));
      const pixels=together(...eyes.map(e=>draw(e,kind)));
      const source=detail(kind)?'depth 2x':'depth';
      images.set(kind,{pixels,notes:{source,name,...row}});
    });
    reports[name]=hash(r);sessions[name]=r.vr;
  }
  const info=k=>images.get(k).notes;
  const feature=(k,part)=>info(k).eyes.map(e=>e.count[part]??0);
  eq(images.size,12);
  eq(spec.flatMap(s=>s[2].map(([key])=>info(key).night)),
    [324.75,324.75,325.25,325.5,325.5,326.25,331,331.75,333.5,333.75,336,336.25]);
  eq(['attack','lunge'].map(k=>info(k).age),[.3*hz,.3*hz]);
  const cam=k=>[info(k).views,info(k).at,info(k).look];
  eq(cam('early'),cam('late'));eq(cam('grip'),cam('pull'));
  eq(cam('hide'),cam('raise'));eq(cam('hide'),cam('close'));
  eq(info('front').k,info('turn').k);
  assert(Math.hypot(...info('front').at.map((x,i)=>x-info('turn').at[i]))<1e-6);
  for(const [k,degrees] of [['turn',45],['far',75]])
    assert(Math.abs((info(k).look-info('front').look)*180/Math.PI-degrees)<1e-5);
  for(const k of ['early','front'])eq(info(k).eyes.map(e=>e.projected),[0,0]);
  eq(feature('late','head'),[1003,988]);eq(feature('attack','head'),[92935,92324]);
  eq(feature('turn','head'),[98,97]);eq(feature('far','head'),[44,42]);
  eq(feature('turn','bulb'),[30,30]);eq(feature('far','bulb'),[14,12]);
  eq(info('grip').grip,['H11','in',0,true,false]);
  eq(info('pull').grip,['H11','in',.2,true,true]);
  eq(info('hide').grip,['H11','out',0,false,false]);
  eq(feature('pull','hand: left'),[1987,1984]);eq(feature('hide','head'),[36,35]);
  eq(info('raise').eyes.map(e=>[e.visible,e.projected,e.blocked]),[[0,781,{feed:781}],[0,790,{feed:790}]]);
  eq(feature('close','head'),[1182,1195]);eq(feature('lunge','head'),[40186,40395]);
  eq(feature('lunge','maw'),[4539,4520]);eq(feature('lunge','bulb'),[4275,4365]);
  const evidence={renderer,palette,crop,rooms,reports,sessions};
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
