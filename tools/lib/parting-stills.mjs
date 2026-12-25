// R700. Only the first (moving) eye pair; no paused comparisons, no lift.
// DIORAMA=out/work/diorama532 node tools/lib/parting-stills.mjs write|read [folder]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash} from './listener-walk.mjs';
import {current} from './aperture-build.mjs';
import {order,contacts} from './parting-route.mjs';
import {read as open,program} from './parting-run.mjs';
import {measure,match} from './parting-eyes.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1461,'Sliding the curtain and getting caught as the view returns in emulated VR',[
    ['near',37888,0,'Left grip  /  Just short of opening'],
    ['near',37936,0,'First step out  /  Statue catches the guard'],
    ['near',37936,42,'Statue stand-in  /  Mid-lunge']]],
  [1462,'Statue passing the curtain and catching the guard after the sprint in emulated VR',[
    ['passed',37936,0,'Still hiding  /  Statue passes the opening'],
    ['passed',38266,0,'Six metres east  /  End of the sprint'],
    ['passed',38326,42,'Statue stand-in  /  Caught after stopping']]],
  [1463,'Waiting five seconds longer and sprinting across the gallery in emulated VR',[
    ['clear',38429,0,'Later exit  /  Left grip slides the curtain'],
    ['clear',38521,0,'Halfway through the sprint'],
    ['clear',38626,0,'One second after stopping  /  Still free']]]
];

export async function plates(op,dest='out/work/proof457'){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const {game,tree,manifest}=current;
  const pictures=[],files=new Map(),shown=new Set(),proof={},visits={},sets={},audit={};
  for(const id of order){
    const visit=await open(id);
    audit[id]=measure(id,visit);
    proof[id]=hash(visit.store);visits[id]=visit.visit;
    sets[id]={v:visit.v,observations:visit.observations.filter(o=>
      spec.some(([, ,rows])=>rows.some(([m,k,a])=>id===m&&k===o.s.step&&a===(o.s.age??0))))};
  }
  const pairs=match(audit),renderer=sets.near.v.card;
  assert(renderer.includes('SwiftShader'));
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [n,title,list] of spec){
    const used=[],rows=[];
    for(const [id,step,age,left] of list){
      const {v,observations}=sets[id],p=program(id),warm=step===contacts[id];
      const chosen=observations.filter(({s})=>s.step===step&&(s.age??0)===age);
      eq(chosen.length,1);
      const [{s,r,b}]=chosen;
      const [f]=s.frames,pixels=b.live,phase=step<p.opts.exit?'hidden':'free';
      const a=audit[id].shots.find(x=>x.k===step&&x.a===age);
      eq([v.card,v.summary,v.eye,r.views,r.i,v.first.night,v.first.seed,r.player.room],
        [renderer,current,eye,2,s.index,1,9,'paintings']);
      eq([s.draw.mode,r.phase,r.game.phase,r.game.steps,r.game.tablet,s.draw.drawn,r.game.torch,r.catch?.steps??0],
        ['moving',warm?'caught':'night',phase,step,false,false,false,age]);
      eq([f.mode,f.frame,f.copy,sha(pixels),pixels.length,f.gl],
        ['live',r.count,null,f.rgb,3*width*eye,[0,1].map(e=>gl(pixels,eye,e))]);
      assert(pixels.equals(b.held)&&b.again.equals(pixels));
      eq([a.live,a.black,a.phase,a.t,a.cover],[f.rgb,false,r.phase,r.t,phase]);
      eq([r.result?.caughtBy??null,r.game.pace,r.alerts.map(j=>j.fixedAt)],
        [warm?'statue':null,step>p.opts.free&&step<=p.opts.free+90?'run':'still',[111.75,296.75,528]]);
      if(warm){
        eq([r.catch.who,s.actor,r.caught.black,r.result.jobsFixed],[0,0,false,3]);
        assert(a.eyes.every(e=>e.seen.changed>0));
        eq(r.veil.dark,age===0?17/18:0);
      }else{
        eq([r.veil.dark,r.result??null],[0,null]);
        if(step===37936)assert(a.eyes.every(e=>e.seen.changed>0));
        if(p.hands.includes(step)){
          eq([r.cur.code,r.cur.mode,r.cur.held,r.cur.spent],['H19','out',true,step===p.labels.grip151]);
          assert(a.eyes.every(e=>e.hand.gloves.shown.pixels>0&&e.hand.handle.shown.pixels>0));
        }
      }
      assert(!shown.has(f.rgb),'duplicate eye pair '+id+' '+step);shown.add(f.rgb);
      const right=age?'Catch  +'+age+' ticks':r.t+' s';
      used.push({id,step,age,t:r.t,eye,beam:r.torch.on,left,right,warm,y:band+rows.length*rh,
        frame:f.frame,layer:'live',live:f.rgb,view:sha(pixels),manifest,visit:visits[id]});
      rows.push(Buffer.concat([heading(left,right,warm),pixels]));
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
  const doc={game,tree,manifest,renderer,proof,visits,pairs,band,quality,pictures};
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
  await plates(op,dest);
}
