// R738. Both simulated eyes from the same controller paths as riser-check.
// Each row uses the winning triangles. One labelled comparison hatches
// only the head samples behind the metal at catch step +17.
// node tools/lib/riser-stills.mjs labels
// node tools/lib/riser-stills.mjs write|read|delivered out/work/plates495
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {inspect,marks,id} from './riser-depth.mjs';
import {stage,roomHash} from './riser-room.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth, not WebGL colour; marked head behind metal in one comparison';
export const spec=[
  [1589,'Holding still or moving 16.7 mm during the Listener search in a stereo depth test',[
    ['stay','Hold still   /   Search continues','Depth   ·   270 s',false],
    ['caught','Move 16.7 mm   /   Caught','Depth   ·   270 s',true],
    ['lunge','The Listener lunges','Depth   ·   0.30 s after contact',true]]],
  [1590,'The Listener passing the guard by the Service corridor cupboard in a stereo depth test',[
    ['near','Hold still   /   Closest pass','Depth   ·   270.25 s',false],
    ['hidden','Head behind wall and body','Depth   ·   270.50 s',true],
    ['clear','Head and ears back in view','Depth   ·   270.75 s',false]]],
  [1591,'Where the metal hides the Listener during a cupboard catch in a stereo depth test',[
    ['joint','Caught on entry   /   Jaw in red','Depth +17   ·   Fade over',true],
    ['hatch','Same step   /   Cutaway','Stripes: head behind metal',true],
    ['impact','Head through the metal','Depth +19   ·   Two steps later',true]]],
  [1592,'Pulling the cupboard open and escaping down the corridor in a stereo depth test',[
    ['pull','Second pull   /   201 mm','Depth   ·   Left glove',false],
    ['push','Push out   /   151 mm','Depth   ·   Grip in green',false],
    ['free','Back in the corridor','Depth   ·   3 m east of cover',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
export const take={
  hold:{'search-1':['stay'],'search-2':['near'],'search-3':['hidden'],'search-4':['clear'],
    'again-201':['pull'],'push-151':['push'],end:['free']},
  twitch:{0:['caught'],18:['lunge']},
  clean:{17:['joint','hatch'],19:['impact']}
};
const palette={
  background:'111b27',body:'6ba4ba',head:'59cfff',jaw:'ff6652',ear0:'ffc26a',ear1:'ffdc7d',
  front0:'6fa6cc',front1:'8bb7d2',rear0:'477da3',rear1:'5792b5',
  'hand: left':'fff0cb','hand: right':'c7d2d9',torch:'9794be',
  'way panel':'978577','way edge':'6dedb5','way edge inside':'6dedb5',
  corridor_floor:'486073',corridor_metal:'596d7e',corridor_plaster:'384b5c',corridor_wood:'6e5e54',
  mask:'0e1621',other:'54657b'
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
  const {depth,mask,out,band:window}=input;
  eq([mask.length,depth.length,!!window],[eye*eye,eye*eye,false]);
  eq(sha(mask),out.mask);
  const pixels=Buffer.alloc(3*eye*eye);
  for(let i=0;i<mask.length;i++){
    const x=i%eye,y=Math.floor(i/eye),col=colors[mask[i]],s=depth[i];
    let light=1;
    if(s>0){
      const a=slope(depth,mask,i,x,1),b=-slope(depth,mask,i,y,eye);
      const c=s-a*((2*x+1)/eye-1)-b*(1-(2*y+1)/eye);
      light=.54+.48*Math.max(0,(.42*a-.51*b+.74*c)/Math.hypot(a,b,c));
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
// The alternate view is registered to the exact first clear pose. Only
// mark samples where the final owner was metal, not the jaw or glove.
function draw(data,kind){
  const rgb=eyePixels(data);
  if(kind!=='hatch')return rgb;
  const {behindMetal:mask,out}=data;
  let total=0;
  for(let i=0;i<mask.length;i++)if(mask[i]){
    eq(data.mask[i],id.corridor_metal);total++;
    const stripe=((i%eye+Math.floor(i/eye))%14)<5;
    if(!stripe&&mask[i-1]&&mask[i+1]&&mask[i-eye]&&mask[i+eye])continue;
    rgb[i*3]=255;rgb[i*3+1]=193;rgb[i*3+2]=78;
  }
  eq([total,out.overHead.corridor_metal],[out.projected,out.projected]);assert(total>0);
  return rgb;
}
export async function plates(op,dest='out/work/plates495'){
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
      for(const kind of targets[row.t]){
        const pixels=together(...eyes.map(e=>draw(e,kind)));
        const source=kind==='hatch'?'marked depth':'depth';
        images.set(kind,{pixels,notes:{source,name,...row}});
      }
    });
    reports[name]=hash(r);sessions[name]=r.vr;
  }
  const info=k=>images.get(k).notes;
  const feature=(k,part)=>info(k).eyes.map(e=>e.count[part]??0);
  eq(images.size,12);eq(info('stay').night,info('caught').night);eq(info('stay').night,270);
  eq([info('caught').age,info('lunge').age],[0,.3*hz]);
  eq(feature('near','head'),[0,184]);eq(feature('hidden','head'),[0,0]);
  eq(feature('clear','head'),[1099,1094]);
  eq(info('hidden').eyes.map(e=>e.overHead),[{corridor_plaster:621,body:115},{corridor_plaster:1432,body:94}]);
  eq([info('joint').age,info('impact').age],[17,19]);
  eq(info('hatch').eyes,info('joint').eyes);
  eq(feature('joint','jaw'),[1025,1021]);eq(feature('impact','head'),[52912,52946]);
  eq(info('pull').pull,['in',200,true,true]);eq(info('push').pull,['out',150,true,true]);
  eq(feature('push','way edge inside'),[3175,3420]);eq(info('free').phase,'free');
  eq(info('free').at.map(x=>+x.toFixed(4)),[51.95,11.65]);
  const evidence={renderer,palette,room:roomHash,reports,sessions};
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
