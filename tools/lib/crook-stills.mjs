// R737. Same shutter, different Lamplighter blocking. The last sheet
// pairs one eye with a plan of the two solids hit on a voluntary turn.
// node tools/lib/crook-stills.mjs labels
// node tools/lib/crook-stills.mjs write|read|delivered out/work/plates494
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {reader,id} from './tambour-depth.mjs';
import {stage} from './tambour-visit.mjs';
import {compare,count} from './crook-depth.mjs';
import {inspect} from './crook-turn.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth and plan only, no WebGL colour';
export const spec=[
  [1585,'The same Lamplighter lunge before and after the turn in a stereo depth test',[
    ['old28','Earlier pull   /   Old lunge','Depth +28   ·   Bulb hidden',true],
    ['new28','Earlier pull   /   New turn','Depth +28   ·   Bulb in gold',false]]],
  [1586,'Bulb first and then the Lamplighter head at the Staff locker in a stereo depth test',[
    ['bulb','Later pull   /   Bulb first','Depth +11   ·   Fade omitted',false],
    ['head','Head enters both eyes','Depth +14   ·   Fade omitted',false],
    ['clear','First step without fade','Depth +18   ·   Jaw in coral',false]]],
  [1587,'Lamplighter on both Staff locker pulls one step before black in a stereo depth test',[
    ['early','Earlier pull   /   New turn','Depth +84   ·   Before black',false],
    ['late','Later pull   /   New turn','Depth +84   ·   Before black',false]]],
  [1588,'Right glove and flashlight crossing the steel on a stick turn in a depth test and plan',[
    ['ready','Stick turn +20   /   Clear','Right eye   ·   Plan from above',false],
    ['side','Stick turn +24   /   Side hit','Right eye   ·   Red marks contact',true],
    ['post','Stick turn +36   /   Post hit','Right eye   ·   Red marks contact',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const take={
  '24030':{28:['old28','new28'],84:['early']},
  '24060':{11:['bulb'],14:['head'],18:['clear'],84:['late']}
};
const turns={20:'ready',24:'side',36:'post'};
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
function stereo(name,row,data,j){
  const {k,t,age,travel,fade,views}=row,eyes=row.eyes.map(e=>e[j]);
  const rgb=data.map((pair,e)=>{
    eq(eyes[e],count(pair[j]));
    return eyePixels(pair[j]);
  });
  const collisions=j?row.changed:row.old;
  return {pixels:together(...rgb),notes:{source:'depth',name,t,k,age,travel,fade,views,collisions,
    version:j?'turn':'old',eyes}};
}
// Scale and axes never follow the moving hand. The two solids are the
// measured east side panel and post, not their projected silhouettes in
// the eye. Only the polygons actually clipped in 3D appear in red.
async function plan({walls,footprint,red}){
  const scale=1300,xy=([x,z])=>[378+(x-49.6)*scale,302+(z-.95)*scale];
  const num=p=>p.map(a=>a.toFixed(3)).join(',');
  const path=(points,fill)=>{
    const d=points.map(poly=>{
      const pts=poly.map(xy);
      let twice=0;
      for(const [i,[x,y]] of pts.entries()){
        const [u,v]=pts[(i+1)%pts.length];twice+=x*v-y*u;
      }
      // Consistent winding makes a footprint a union, never a hole.
      if(twice<0)pts.reverse();
      return 'M'+pts.map(num).join('L')+'Z';
    }).join('');
    return d?'<path fill="#'+fill+'" d="'+d+'"/>':'';
  };
  const paper=['<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640">',
    '<rect width="640" height="640" fill="#101a26"/>'];
  for(let i=0;i<10;i++){
    const s=53+65*i;
    paper.push('<path d="M'+s+' 0v560 M0 '+s+'h640" stroke="#1f3040"/>');
  }
  const label=(x,y,text,fill='d8e4ec',size=22)=>'<text x="'+x+'" y="'+y+'" font-family="DejaVu Sans" font-size="'+size+'" fill="#'+fill+'">'+text+'</text>';
  for(const [i,{a,b}] of walls.entries()){
    const [x,y]=xy(a),[r,s]=xy(b);
    paper.push('<rect x="'+x+'" y="'+y+'" width="'+(r-x)+'" height="'+(s-y)+'" fill="#976552" stroke="#ebaa81" stroke-width="2"/>');
    const z=i?392:161;
    paper.push('<path d="M'+(r+8)+' '+z+'H477" stroke="#ebaa81" stroke-width="2"/>');
    paper.push(label(490,z+7,i?'Post':'Side panel','ffd2ae'));
  }
  for(const [j,o] of footprint.entries()){
    const [l,h]=xy(o.a),[r,s]=xy(o.b);
    assert(l>0&&r<640&&h>60&&s<555);
    paper.push(path(o.triangles,j?'9998d9':'dce5e9'));
  }
  paper.push(path(red,'ff3d46'),label(30,46,'PLAN   /   5 cm grid','93bccc',22),
    '<path d="M32 507v14m0-7h130m0-7v14" stroke="#d8e4ec" stroke-width="3"/>',
    label(30,493,'10 cm','d8e4ec',20),'<rect y="559" width="640" height="81" fill="#162734"/>');
  for(const [x,c,name] of [[30,'dce5e9','Glove'],[184,'9998d9','Flashlight'],[395,'ff3d46','Inside steel']]){
    paper.push('<rect x="'+x+'" y="588" width="21" height="21" rx="3" fill="#'+c+'"/>',label(x+32,607,name));
  }
  paper.push('</svg>');
  return sharp(Buffer.from(paper.join(''))).removeAlpha().raw().toBuffer();
}
export async function plates(op,dest='out/work/plates494'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const f=await stage(),images=new Map(),reports={},sessions={};
  for(const name of Object.keys(take)){
    const r=await compare(f,name,'marks',(n,t,row,data)=>{
      for(const k of take[n][t]??[])images.set(k,stereo(n,row,data,k==='old28'?0:1));
    });
    reports[name]=r.proof;sessions[name]=r.controller;
  }
  const probes=[],readers=[reader(eye),reader(eye)];
  const angled=await inspect(f,'24030',(row,geometry,q,shot)=>{
    if(!turns[row.t])return;
    eq(row.plan,hash(geometry));
    const views=readers.map((fn,i)=>fn({...q,actor:shot.actor},i,null,true)[1]);
    probes.push({row,geometry,eyes:views.map(count),right:eyePixels(views[1])});
  });
  for(const {row,geometry,right,eyes} of probes){
    const {t,k,views,travel,fade,yaw,found}=row;
    eq(fade,0);
    images.set(turns[t],{pixels:together(right,await plan(geometry)),notes:{source:'right and plan',
      name:angled.name,t,k,views,travel,fade,yaw,found,eyes,version:'turn',plan:row.plan}});
  }
  const notes=k=>images.get(k).notes,measure=(k,part)=>notes(k).eyes.map(e=>e[part]);
  eq(images.size,10);eq(notes('old28').views,notes('new28').views);
  eq(measure('old28','bulb'),[0,0]);eq(measure('new28','bulb'),[7277,7795]);
  eq(measure('new28','maw'),[3030,3635]);eq(measure('old28','maw'),[57354,56824]);
  eq(measure('bulb','head'),[0,0]);eq(measure('bulb','bulb'),[12993,9892]);
  eq(measure('head','head'),[31022,7125]);eq(measure('clear','jaw'),[173,176]);
  eq(measure('early','bulb'),[6419,7174]);eq(measure('late','bulb'),[9462,10517]);
  for(const [k,{notes:v}] of images){
    if(v.source==='depth')eq(!!v.collisions.length,k==='old28');
    eq(v.fade>0,['bulb','head'].includes(k));
  }
  eq(Object.keys(notes('ready').found),[]);
  eq(Object.keys(notes('side').found),['hand: right / east return','hand: right / post','torch / east return']);
  eq(Object.keys(notes('post').found),['hand: right / post','torch / post']);
  const evidence={renderer,palette,reports,sessions,turn:hash(angled),stereo:hash(probes.map(p=>p.eyes))};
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
