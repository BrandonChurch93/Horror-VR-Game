// R492. Head movement, the exit grip and exit text. Finished pictures are
// useful before the owner closes part 1. Never read an incomplete report.
// node tools/lib/xr-cover-read.mjs CHECKOUT SHOTS PRIOR [--booth|--complete]
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,candidate} from './xr-split-evidence.mjs';
import {site,size,lens,field,world,board,BAR,BOARD,OUTER,PANE} from './xr-cover-field.mjs';

const eq=assert.deepEqual;
const close=(v,n,e=1e-6)=>assert(Number.isFinite(v)&&Math.abs(v-n)<e,v+' vs '+n);
const checks=[
  ['forward','hidden','H5',0,'front','caac70fc955b14fcef92e83b1012d9115d3bef199456c13c48a0be7bc4fdb79b'],
  ['side','hidden-turned','H5',90,'left','1134f780d8564c2bfa8d6f491ed8c87d746205e204cdffe155a29d76fa9269d4'],
  ['back','hidden-turned-back','H5',180,'back','ac7d692afb20a46cac2dbdaeb5b8d8d95b7b525ccf854ee70d32fb0de95c7237'],
  ['van','hidden-look-point','H2',0,'front','ca1e31bee5d3dbeab0b9d50b4d632cf66f0010eca9a14dc50343cc9589e2ebc3']
];
export const earlier='1bdbc595a51caa16da1d9c3e7d1b5d59f70b03310894dd804503c87b50b57992';

// Optional archive for the historical test only, deliberately kept as
// a failed report. Inflate one member, without restoring an old directory.
export function older() {
  const store='out/work/coldmetrics343',idx=read(store+'.json.gz');
  eq(sha(idx),'da412444af5a027e47f9a83ea9ad66f6b78db396de9e8856eecdd8d154646742');
  const list=JSON.parse(gunzipSync(idx)),item=list[98];
  eq([item.p,item.sha],['out/work/accept301/out/work/xrtest-part-1-of-3.json',earlier]);
  const offset=list[96].z+list[97].z;
  const block=read(store+'/96.block').subarray(offset,offset+item.z);
  eq(sha(block),item.digest);
  const b=gunzipSync(block,{maxOutputLength:item.b});eq([b.length,sha(b)],[item.b,earlier]);
  const r=JSON.parse(b);
  eq([r.commit,r.verdict,r.passed,r.failed,r.pass],['8ecbec4','FAIL',72,1,false]);
  return r;
}

function checkShell(q,s) {
  eq([q.on,q.i,q.place,q.aimed,q.dim,q.byBand],[true,s.i,s.place,s.code==='H2',s.dim,true]);
  close(q.look,s.yaw);
  const a=world(s,[0,0,s.f]);
  eq(q.at.length,3);q.at.forEach((x,i)=>close(x,a[i]));
  for(const [k,n] of Object.entries({left:s.halfWidth,right:s.halfWidth,wide:2*s.halfWidth,
    over:s.top,under:-s.floor,tall:s.top-s.floor,room:s.side}))close(q[k],n);
  for(const [k,n] of Object.entries({left:s.side-s.halfWidth,right:s.side-s.halfWidth,
    over:s.ceil-s.top,under:s.floor-s.bottom}))close(q.soft[k],n);
}

function checkBoard(q,s) {
  const p=board(s,q.turn,q.wall);
  eq([q.lines,q.through,q.inPlane],[81,0,q.wall==='front']);
  close(q.wide,p.w);close(q.high,p.h);close(q.top,p.up+p.h/2);close(q.bottom,p.up-p.h/2);
  const xs=p.corners.map(c=>c[0]);
  close(q.left,Math.min(...xs));close(q.right,Math.max(...xs));
  eq([q.box.x.length,q.box.y.length],[2,2]);
  close(q.box.x[0],-s.side);close(q.box.x[1],s.side);
  close(q.box.y[0],s.bottom);close(q.box.y[1],s.ceil);
  const a=world(s,p.centre);eq(q.at.length,3);
  q.at.forEach((x,k)=>close(x,a[k]));
  if(q.inPlane)close(q.gap,s.bottom-q.top);
  if(!('via' in q))return;
  const toEye=i=>{
    const v=lens(i,q.turn).extent(p.corners);
    assert(v.whole);
    const frac=d=>Math.round(1000*d/size)/1000;
    return {...v,across:v.across.map(frac),down:v.down.map(frac)};
  };
  eq(q.eyes,[toEye(0),toEye(1)],'projected corners must match the recorded view matrices');
}

// Recalculate the angle from map vectors using a cross/dot pair, rather
// than reusing either of the yaw values returned by the running game.
export function aim(rows) {
  const map=JSON.parse(read('data/map.json')).hides;
  eq(rows.map(q=>q.code),map.map(h=>h.code));eq(rows.length,23);
  const independent=[];
  for(const [i,h] of map.entries()){
    const q=rows[i],dx=h.ex-h.x,dz=h.ey-h.y;
    const [u,v]=h.look??[h.ex,h.ey],a=u-h.x,b=v-h.y;
    const separate=Math.hypot(u-h.ex,v-h.ey)>1e-6;
    assert(Math.hypot(dx,dz)>0&&Math.hypot(a,b)>0);
    eq([q.aimed,q.said],[separate,separate]);
    for(const x of [q.off,q.outOff])assert(Number.isFinite(x)&&x>=0&&x<.01);
    const d=Math.atan2(Math.abs(dx*b-dz*a),dx*a+dz*b)*180/Math.PI;
    close(q.apart,d);
    if(separate)independent.push({code:h.code,degrees:d});
  }
  return independent;
}

export function control(r,folder) {
  eq([r.part.part,r.window,r.seed],[1,{width:640,height:320},1]);
  const h=r.hide,booth=h.inn,van=r.hideLook.lk,s=site('H5'),v=site('H2');
  eq([h.code,h.name,booth.room,booth.aimed,booth.way,booth.torch],['H5',s.name,'workshop',false,[0,-1],false]);
  eq([van.code,van.name,van.phase,van.outPhase,van.shellOut,van.light],['H2',v.name,'hidden','free',false,true]);
  eq(booth.turned.same,true);close(booth.turned.off,90,.001);
  checkShell(booth.shell,s);checkShell(van.shell,v);
  close(van.to.off,0);close(van.to.far,v.f);close(van.lookOff,0);close(van.outOff,90);
  close(van.apart,90);close(van.outAt,0);close(van.outNode,.05);
  eq(booth.boards.map(q=>[q.turn,q.wall]),[[0,'front'],[90,'left'],[180,'back'],[270,'right'],[0,'front']]);
  eq(booth.slides.map(q=>[q.turn,q.via,q.wall]),[[30,null,'front'],[45,null,'front'],[60,null,'left'],[40,90,'front'],
    [-30,null,'front'],[-45,null,'front'],[-60,null,'right'],[-40,-90,'front']]);
  for(const q of [...booth.boards,...booth.slides])checkBoard(q,s);
  const shots=r.pictures.filter(p=>checks.some(([,tag])=>p.tag===tag));
  eq(shots.map(p=>p.tag),checks.map(([,tag])=>tag));
  for(const [j,p] of shots.entries()){
    eq([p.phase,p.catchStep,p.file],['night',null,folder+'/eye-'+p.tag+'.png']);
    assert(Number.isSafeInteger(p.step)&&p.step>(shots[j-1]?.step??0));
  }
  return {directions:r.hideLook.rows.length,separate:aim(r.hideLook.rows),steps:shots.map(p=>p.step),
    boardPoses:booth.boards.length,projectedEyes:2*booth.slides.length,gap:booth.boards[0].gap,
    toward:booth.toward,turned:{lit:booth.turned.lit,mean:booth.turned.mean},outAt:van.outAt,outNode:van.outNode};
}

export async function load(p) {
  eq(realpathSync(p),resolve(p));
  const st=lstatSync(p);assert(st.isFile());
  const b=read(p);eq(b.subarray(-12).toString('hex'),'0000000049454e44ae426082','unclosed PNG');
  const im=sharp(b,{limitInputPixels:2*size*size,failOn:'warning'}),md=await im.metadata();
  eq([md.width,md.height,md.format,md.space,md.channels,md.depth],[640,320,'png','srgb',4,'uchar']);
  const rgba=await im.raw().toBuffer();
  for(let i=3;i<rgba.length;i+=4)assert(rgba[i]===255);
  const rgb=await sharp(b).removeAlpha().raw().toBuffer();
  eq([st.ino,st.size],[lstatSync(p).ino,b.length]);assert(read(p).equals(b));
  return {rgb,file:sha(b),bytes:b.length,decoded:sha(rgb)};
}

// The colours are signatures, not object IDs. The first is the exact
// neutral grip colour of way.js. The second picks out bright warm ink
// in these four controls. Never apply it to an arbitrary room or enemy.
export function meter(rgb,ref,facets,i) {
  eq([i===0||i===1,rgb.length,ref.length,facets.length],[true,size*size*6,size*size*6,size*size]);
  let n=0,sum=0,changed=0,under=0,through=0,outside=0,over=0;
  const grey=[],warm=[],stray=[];
  for(let j=0;j<facets.length;j++){
    const x=j%size,y=Math.floor(j/size),k=3*((2*y+i)*size+x);
    const r=rgb[k],g=rgb[k+1],b=rgb[k+2],f=facets[j];
    if(r!==ref[k]||g!==ref[k+1]||b!==ref[k+2])changed++;
    if(r+g+b>9){
      n++;sum+=(r+g+b)/3;
      if(f&BOARD)under++;
      if(!(f&(BOARD|BAR|OUTER))){
        outside++;
        // Report edge samples, too. The centre test does not account
        // for a partially covered pixel on the antialiased handle.
        const adjacent=(x>0&&facets[j-1]&BAR)||(x<size-1&&facets[j+1]&BAR)||
          (y>0&&facets[j-size]&BAR)||(y<size-1&&facets[j+size]&BAR);
        stray.push({x,y,r,g,b,adjacent:!!adjacent});
      }
    }
    if(r===138&&g===143&&b===150)grey.push(j);
    if(r>=96&&r>=g&&g>=b&&r>b)warm.push(j);
    if(f&BAR&&f&BOARD&&r>=96&&r>=g&&g>=b&&r>b)over++;
    if(f&OUTER&&f&BOARD)through++;
  }
  function info(indices,flag) {
    const bounds=indices.length?[size,size,-1,-1]:null;
    let off=0,pane=0,soft=0;
    for(const j of indices){
      const x=j%size,y=Math.floor(j/size),f=facets[j];
      bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
      bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
      if(!(f&flag))off++;if(f&PANE)pane++;else if(f&OUTER)soft++;
    }
    return {n:indices.length,bounds,off,pane,soft};
  }
  const other=stray.length?{
    first:stray[0],last:stray.at(-1),nextToGrip:stray.filter(q=>q.adjacent).length,
    colours:new Set(stray.map(q=>(q.r<<16)|(q.g<<8)|q.b)).size}:null;
  return {eye:i,changed,n,lit:n/(size*size),mean:n?sum/n:0,inBoard:under,unclassified:outside,other,
    grey:info(grey,BAR),warm:info(warm,BOARD),warmOnBar:over,boardInOuter:through};
}

function compareLevels(frames,c) {
  for(const [id,prop] of [['forward','toward'],['side','turned']]){
    const {lit,mean}=frames[id].eyes[0].pixels;
    eq({lit,mean},c[prop]);
  }
}

export async function cover(root,dir,old,mode='all') {
  assert(['booth','all','complete','historical'].includes(mode));
  assert(/^out\/work\/[A-Za-z0-9-]+$/.test(dir));
  const c=mode==='historical'?null:candidate(root);
  const frames={},rgb={};
  for(const [key,tag,code,turn,wall,pin] of checks){
    if(mode==='booth'&&key==='van')continue;
    const name='eye-'+tag+'.png',prior=await load(join(old,name));eq(prior.file,pin);
    const path=dir+'/'+name,s=site(code);
    const {rgb:pixels,...original}=c?await load(join(root,path)):prior;
    rgb[key]=pixels;
    const eyes=[0,1].map(i=>{
      const {facets,stats}=field(s,i,turn,0,wall);
      const a=meter(pixels,prior.rgb,facets,i);
      eq(a.boardInOuter,stats.boardInOuter);
      return {field:stats,pixels:a};
    });
    frames[key]={tag,code,path,prior:pin,...original,eyes};
  }
  const unique=Object.values(frames).map(r=>r.decoded);
  eq(new Set(unique).size,unique.length,'repeated control frame');
  const test={frames,eye:size,identity:c?.identity??null,scope:c?'closed frames only':'earlier failed visit only'};
  if(!c){
    test.archive=control(older(),dir);
    compareLevels(frames,test.archive);
  }
  if(mode==='complete'){
    const {runs:[r],pictures,result}=c.reports(1);
    for(const f of Object.values(frames))eq(pictures.find(p=>p.path===f.path)?.sha256,f.file);
    test.owner=control(r,dir);compareLevels(frames,test.owner);
    test.report=result.readings[0].sha256;test.scope='part 1 only';
  }
  return {test,rgb};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,dir,old,flag,...extra]=process.argv.slice(2);
  assert(root&&dir&&old&&[undefined,'--booth','--complete'].includes(flag)&&!extra.length);
  const {test}=await cover(root,dir,old,flag?.slice(2));
  console.log(test.scope);
  for(const [k,v] of Object.entries(test.frames)){
    console.log(k,v.file);
    for(const {field:f,pixels:p} of v.eyes)console.log(p.eye,p.changed,'changed',p.n,'lit',p.grey.n,'grey',
      p.grey.pane,'grey in clear area',p.warm.n,'warm',p.warmOnBar,'warm on grip',f.boardInOuter,'text panel in opening');
  }
  console.log(JSON.stringify(test));
}
