// R709. DIORAMA=out/work/diorama532 node tools/lib/farwatch-stills.mjs labels|write|read [folder]
// Paired emulated views, not new headset captures. Only the middle and
// bottom rows of 1489 are enlarged; its last row is NOT a game view.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {current} from './sunrise-build.mjs';
import {current as original} from './unveil-build.mjs';
import {frames} from './daylight-check.mjs';
import {sha,hash,hz,per} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {space} from './van-xr-live.mjs';
import {recording,measure} from './farwatch-check.mjs';
import {verify} from './farwatch-verify.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
const crop=[318,248,40],zoom=16;
export const spec=[
  [1488,'Looking back at the Listener stand-in from the same spot on two sprints in emulated VR',[
    ['rush',43155,'live','Early sprint  /  The Listener closes in','1.87 m'],
    ['beat',43155,'live','Later sprint  /  Behind the pedestal','23.68 m']]],
  [1489,'First look on the later sprint and a 16x map of the Listener behind the pedestal in emulated VR',[
    ['beat',43111,'live','Later sprint  /  First look back','22.53 m'],
    ['beat',43111,'crop','Right edge of the pedestal','16× detail'],
    ['beat',43111,'mask','Amber: post    Blue: hall    White: clear','16× ray test']]],
  [1490,'The Listener stand-in rounding the seat and closing in on the early sprint in emulated VR',[
    ['rush',43096,'live','The Listener rounds the seat','6.62 m'],
    ['rush',43125,'live','Clear of the seat','4.28 m'],
    ['rush',43149,'live','Closing in on the guard','2.34 m']]]
];
export function labels(){
  for(const [,,list] of spec)for(const [,,layer,left,right] of list)heading(left,right,layer==='mask');
}
// One square per original pixel. A clear centre need not change the RGB,
// and at the silhouette, even a blocked centre can have partial coverage.
function detail(layer,trace,live,independent){
  const [x0,y0,size]=crop;
  eq(size*zoom,eye);
  const out=Buffer.alloc(live.length),legend=[],dark=[13,26,36];
  for(const [e,q] of trace.entries()){
    const classes=[...q.shape.keys()].sort((a,b)=>a-b).map(k=>[k,q.mask.get(k)??'open']);
    eq(hash(classes),independent[e].mask);
    const tally={pedestal:0,hall:0,open:0};
    for(const [k,c] of classes){
      const x=k%eye-x0,y=Math.floor(k/eye)-y0;
      assert(x>=0&&y>=0&&x<size&&y<size);
      assert(['pedestal','hall_plaster','hall_wood','open'].includes(c));
      tally[c.startsWith('hall_')?'hall':c]++;
    }
    legend.push(tally);
    for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
      const a=x0+Math.floor(x/zoom),b=y0+Math.floor(y/zoom),k=eye*b+a;
      const to=3*(width*y+e*eye+x),from=3*(width*b+e*eye+a);
      if(layer==='crop'){out[to]=live[from];out[to+1]=live[from+1];out[to+2]=live[from+2];continue;}
      const c=q.mask.get(k);
      out.set(!q.shape.has(k)?dark:c==='pedestal'?[241,166,72]:c?[55,153,229]:[249,250,246],to);
    }
  }
  eq(legend,[{pedestal:71,hall:11,open:23},{pedestal:50,hall:21,open:32}]);
  return out;
}
function choose([id,step,layer,left,right],d,v,archive){
  const {row,trace,raw:{s,r,b}}=d,{renderer,build,visit}=archive;
  frames(d.raw);
  eq([build,r.phase,r.game.phase,r.player.room,r.views,s.step,s.actor,s.frames[0].mode],
    [original,'night','free','lobby',2,step,2,'live']);
  eq([s.draw.mode,s.draw.drawn,r.game.steps,r.game.torch,r.game.tablet,r.veil.dark,r.t],
    ['moving',false,step,false,false,0,Math.floor((step-1)/per)*per/hz]);
  const warm=layer==='mask',live=sha(b.live);
  eq([row.mode,row.k,row.live,row.removed],[id,step,live,sha(b.pursuer)]);
  if(layer==='live')eq(right,row.metres.toFixed(2)+' m');
  else eq([id,step],['beat',43111]);
  const pixels=layer==='live'?b.live:detail(layer,trace,b.live,v.eyes);
  assert(renderer.includes('SwiftShader'));eq(pixels.length,3*width*eye);
  const info={id,step,age:0,t:r.t,eye,left,right,warm,frame:r.count,layer,phase:r.phase,
    live,view:sha(pixels),manifest:build.manifest,visit,metres:row.metres,
    matched:v.eyes.map(a=>a.mask),crop:layer==='live'?null:crop};
  return {info,pixels:Buffer.concat([heading(left,right,warm),pixels])};
}
export async function plates(op,dest='out/work/proof466'){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const views=new Map(),pictures=[],files=new Map(),seen=new Set();
  const data=await recording(),traced=await measure(data),checked=verify(traced);
  const {archives,same}=data,{renderer}=archives.rush,proof={},visits={};
  for(const [id,a] of Object.entries(archives)){
    eq(a.renderer,renderer);proof[id]=a.proof;visits[id]=a.visit;
  }
  const summary={original,primary:checked.primary,verification:hash(checked),same};
  const pose=traced.details.filter(d=>d.row.k===43155);
  eq(pose.length,2);eq(pose[0].raw.s.draw.eyes,pose[1].raw.s.draw.eyes);
  assert(pose[0].raw.b.pursuer.equals(pose[1].raw.b.live));
  for(const [,,list] of spec)for(const key of list){
    const [id,k]=key,i=traced.details.findIndex(d=>d.row.k===k&&d.row.mode===id);assert(i>=0);
    views.set(key,choose(key,traced.details[i],checked.rows[i],archives[id]));
  }
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [n,title,list] of spec){
    const used=[],rows=[];
    for(const key of list){
      const {info,pixels}=views.get(key);
      assert(!seen.has(info.view));seen.add(info.view);
      used.push({...info,y:band+rows.length*rh});rows.push(pixels);
    }
    const height=rh*rows.length;assert(height<=cfg.pictureMaxHeight);
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const buf=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(buf).removeAlpha().raw().toBuffer();
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(row.length*j,row.length*(j+1));
      let sum=0;for(let i=0;i<row.length;i++)sum+=Math.abs(row[i]-decoded[i]);
      const mean=+(sum/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    files.set(name,buf);
    pictures.push({n,name,width,height,used,bytes:buf.length,sha:sha(buf),master:sha(master),rgb:sha(rgb),metric});
    console.log(name,buf.length,sha(buf));
  }
  eq(files.size,spec.length);
  const {game,tree,manifest}=current;
  const doc={game,tree,manifest,renderer,proof,visits,summary,band,quality,pictures};
  const serial=Buffer.from(JSON.stringify(doc,null,2)+'\n');files.set('record.json',serial);
  if(op==='write'){
    space([...files.values()].reduce((t,b)=>t+b.length+4096,8192));
    fs.mkdirSync(dest);
    for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
  }
  for(const [name,b] of files)assert(read(join(dest,name)).equals(b),name);
  eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
  console.log('record.json',op,sha(serial));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest,...args]=process.argv.slice(2);eq(args,[]);
  if(op==='labels')labels();else await plates(op,dest);
}
