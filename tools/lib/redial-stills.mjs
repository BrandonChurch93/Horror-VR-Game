// R741. Paired opaque depth from replayed Touch Plus inputs.
// No WebGL, game light, headset performance, glass, text, feed pixels or fade.
// node tools/lib/redial-stills.mjs labels
// node tools/lib/redial-stills.mjs write|read|delivered out/work/plates498
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {inspect,marks,id} from './redial-depth.mjs';
import {stage,rooms} from './redial-room.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth, not WebGL colour; fixed crops for each comparison; flat landing is a trial';
export const spec=[
  [1601,'Leaving the sentry box and sprinting across the court before a separate Statue catch in stereo depth',[
    ['push','Sentry box   /   Push out','Depth 2x   ·   537.75 s',false],
    ['court','Sprint across the Sculpture court','Depth   ·   548.75 s',false],
    ['beam','Flashlight run   /   Statue catch','Depth   ·   0.70 s after contact',true]]],
  [1602,'Two finger positions on Restart and the return of Camera 4 in stereo depth',[
    ['miss','Restart at 5 mm   /   Still offline','Depth 4x   ·   561.50 s',true],
    ['fix','Restart at 8 mm   /   Repaired','Depth 4x   ·   561.50 s',false],
    ['feed','Camera 4   /   Feed requested','Depth   ·   563.25 s',false]]],
  [1603,'Listener catch at the recorder and the Statue passing the locker on the escape in stereo depth',[
    ['caught','Late run   /   Listener catch','Depth   ·   0.30 s after contact',true],
    ['pull','Early run   /   Pull the locker','Depth 2x   ·   574.75 s',false],
    ['pass','The Statue walks past the slot','Depth   ·   697.50 s',false]]],
  [1604,'Chained doors and the installed and trial landings of the lock at dawn in stereo depth',[
    ['lost','Two repairs   /   Still chained','Depth 4x   ·   Dawn + 3 s',true],
    ['win','Three repairs   /   Lock sinks','Depth 4x   ·   Dawn + 3 s',true],
    ['flat','Trial only   /   Lock lands flat','Depth 4x   ·   Dawn + 3 s',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
export const take={
  locker:{'push-away':'push','below-bust':'court','work-j11-32':'fix','check-court':'feed',
    'pull-last':'pull','step-41855':'pass','dawn-180':'win',flat:'flat'},
  beam:{42:'beam'},wait:{18:'caught'},unfixed:{'work-j11-32':'miss','dawn-180':'lost'}
};
const palette={
  background:'101c2a',body:'51abc9',head:'80e6f4','arms 0':'63abcc','hands 0':'b8deec',
  'arms 1':'70b8d9','hands 1':'b0d8e5','legs 0':'4485a9','legs 1':'5397bc',
  jaw:'f77252',ear0:'b7eff1',ear1:'a2d6e9',front0:'6db1cb',front1:'84c6df',rear0:'5085a6',rear1:'5d98b1',
  'hand: left':'fff0cb','hand: right':'c7d2d9',torch:'9794be',
  'way panel':'8e6642','way edge':'ffbe61','way edge inside':'deb67d',
  restart:'294056',lens:'dae6ed','ring J11':'ffd48b',red:'ff5241',dim:'cf4934',green:'4bdfa7',
  chain:'cddde8',lock:'ffd07a',
  frame:'142537',feed:'4ca292',strip:'213e53',warning:'c56c45',tiles:'8299ab',mask:'090e17',
  corridor_floor:'486073',corridor_metal:'596d7e',corridor_plaster:'384b5c',corridor_wood:'6e5e54',
  armour_floor:'536b7e',armour_metal:'8097a9',armour_plaster:'465c70',armour_wood:'947457',
  office_floor:'516579',office_metal:'425770',office_plaster:'698197',office_wood:'a8835b',
  lobby_floor:'59788d',lobby_metal:'628099',lobby_plaster:'47647b',lobby_wood:'886349',
  sculpture_floor:'617d92',sculpture_plinth:'9caaaf',sculpture_wall:'899eac',sculpture_ceiling:'51667b',
  sculpture_sky:'a6c8dc',sculpture_oak:'856d59',sculpture_iron:'33425a',sculpture_trim:'c4cac8',
  sculpture_well:'657f94',sculpture_cloth:'997b5e',sculpture_brass:'d2a566',sculpture_steel:'93a3af',
  sculpture_reveal:'6d8d9c',sculpture_boards:'9c7a5f',other:'54657b'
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
// All details use a single rectangle in both eyes. No moving a
// crop to re-centre an object, including across the three dawns.
const crop={
  door:{x:80,y:104,w:320,h:320,zoom:2},
  recorder:{x:278,y:306,w:160,h:160,zoom:4},
  locker:{x:160,y:216,w:320,h:320,zoom:2},
  chain:{x:240,y:324,w:160,h:160,zoom:4}
};
const detail=kind=>({push:crop.door,miss:crop.recorder,fix:crop.recorder,pull:crop.locker,
  lost:crop.chain,win:crop.chain,flat:crop.chain})[kind];
function draw(data,kind){
  const src=eyePixels(data),region=detail(kind);
  if(!region)return src;
  const {x,y,w,h,zoom}=region;
  eq([w*zoom,h*zoom],[eye,eye]);assert(x>=0&&y>=0&&x+w<=eye&&y+h<=eye);
  const target=region===crop.chain?['chain','lock']:region===crop.recorder?
    ['restart','hand: left','lens',...(kind==='miss'?['ring J11']:['green'])]:
    [kind==='push'?'way edge inside':'way edge','hand: left'];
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
export async function plates(op,dest='out/work/plates498'){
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
      const source=detail(kind)?'depth '+detail(kind).zoom+'x':'depth';
      images.set(kind,{pixels,notes:{source,name,...row}});
    });
    reports[name]=hash(r);sessions[name]=r.vr;
  }
  const info=k=>images.get(k).notes;
  const feature=(k,part)=>info(k).eyes.map(e=>e.count[part]??0);
  eq(images.size,12);
  eq(spec.flatMap(s=>s[2].map(([key])=>info(key).night)),
    [537.75,548.75,552.75,561.5,561.5,563.25,595.5,574.75,697.5,719.75,719.75,719.75]);
  const cam=k=>[info(k).views,info(k).at,info(k).look];
  eq(info('push').grip,['H11','out',.15,true,true]);eq(info('court').torch,false);
  eq([info('beam').age,info('caught').age],[.7*hz,.3*hz]);
  eq(feature('beam','head'),[178594,179737]);eq(feature('caught','jaw'),[22563,22465]);
  eq(cam('miss'),cam('fix'));eq(info('miss').k,info('fix').k);
  eq(feature('fix','restart'),[98,98]);eq(feature('fix','ring J11'),[0,0]);
  for(const n of feature('miss','ring J11'))assert(n>0);
  assert(['red','dim'].includes(info('miss').signal));eq(info('fix').signal,'green');
  eq(feature('feed','feed'),[37040,38113]);eq(info('feed').tablet,true);
  eq(info('pull').grip,['H22','in',.2,true,true]);eq(feature('pull','way edge'),[763,902]);
  eq(info('pass').hide,true);eq(info('pass').eyes.map(e=>e.visible),[19995,20593]);
  eq(feature('pass','head'),[0,0]);eq(cam('win'),cam('flat'));
  for(const k of ['lost','win','flat'])eq([info(k).elapsed,info(k).phase],[180,'dawn']);
  eq(feature('win','lock'),[104,104]);eq(feature('flat','lock'),[182,182]);
  for(const i of [0,1])assert(info('lost').eyes[i].bounds.lock[3]<info('win').eyes[i].bounds.lock[1]);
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
