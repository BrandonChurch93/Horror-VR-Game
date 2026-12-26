// R727. Native stereo pairs plus one labelled 2x detail. 'stock' and
// 'hem' are stopped redraws on the very same display as 'live'. Never
// substitute earlier photographs, interpolate a pose or lift the exposure.
// node tools/lib/ledge-stills.mjs labels|write|read|delivered RUN PAGES
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {current} from './ledge-build.mjs';
import {load,verify} from './ledge-check.mjs';
const read=fs.readFileSync,eq=assert.deepStrictEqual;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,rh=band+eye,width=2*eye,quality=cfg.jpgQuality;



const row=(step,buffer,left,right)=>({step,buffer,left,right});
export const spec=[
  [1555,'Statue and grip instruction at the start of the turn in three emulated VR layouts at 2x',[
    row(38993,'stock','2x   /   Game height','Test redraw'),
    row(38993,'hem','2x   /   Earlier trial','Test redraw'),
    row(38993,'live','2x   /   New trial','Player view')]],
  [1556,'Grip instruction rising during the turn in the earlier VR test',[
    row(38999,'hem','Earlier trial   /   Turning to the lid','Test redraw'),
    row(39002,'stock','50 ms later   /   Back at game height','Test redraw')]],
  [1557,'The same turn toward the sarcophagus in the new VR test',[
    row(38999,'live','New trial   /   Turning to the lid','Player view'),
    row(39002,'live','50 ms later   /   Still below the usual height','Player view')]],
  [1558,'Taking the left grip and hiding from the Statue in the new VR test',[
    row(39015,'live','Taking the edge','Left grip'),
    row(39028,'live','Pulling the lid open','200 mm'),
    row(39121,'live','First view from inside','Flashlight off')]]
];
function labels([,,items]){
  return items.map(({buffer,left,right})=>heading(left,right,buffer!=='live'));
}
const area={x:132,y:174,side:320,scale:2};
function detail(input){
  const out=Buffer.alloc(input.length),{x,y,side,scale}=area;
  eq(side*scale,eye);assert(x+side<=eye&&y+side<=eye);
  for(let j=0;j<eye;j++)for(let i=0;i<width;i++){
    const origin=i<eye?0:eye;
    const u=origin+x+Math.floor((i-origin)/scale),v=y+Math.floor(j/scale);
    const a=3*(v*width+u),b=3*(j*width+i);
    out[b]=input[a];out[b+1]=input[a+1];out[b+2]=input[a+2];
  }
  return out;
}
export async function plates(op,dir,dest,loaded=null,metrics=null){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const data=loaded??await load(dir),{prev,trial}=data,analysis=metrics??await verify(data);
  const {game,tree,manifest}=current,{store}=trial,renderer=trial.result.beam.v.card;
  eq([trial.result.beam.v.summary,analysis.trial,analysis.code,hz,quality,analysis.control],
    [current,hash(store),current.trial,60,88,hash(prev.store)]);
  eq(prev.result.beam.v.card,renderer);assert(renderer.includes('SwiftShader'));
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    const crop=n===1555?area:null;
    for(const [j,{step:k,buffer,left,right}] of list.entries()){
      const kind='trial',mode='beam',age=0,d=trial;
      const key=[k,buffer].join(':');assert(!seen.has(key));seen.add(key);
      const obs=trial.result.beam.observations.filter(({s})=>s.step===k);
      eq(obs.length,1);
      const [{s,r,b}]=obs,base=prev.result.beam.v.log[s.index],hidden=k===39121;
      const projection=hash(s.draw.eyes),live=sha(b.live),captured=sha(b[buffer]);
      const f=s.frames.find(o=>o.mode===buffer),beam=r.game.torch,pixels=headings[j];
      eq([s.draw.mode,s.frames[0].mode,r.i,r.game.steps,r.views,r.count,live,b.live.length,r.game.tablet],
        ['moving','live',s.index,k,2,s.frames[0].frame,s.frames[0].rgb,3*width*eye,false]);
      eq([r.veil.dark,captured,r.night,r.phase,r.game.phase,r.player.hidden,beam,r.caught],
        [0,f.rgb,1,'night',hidden?'hidden':'free',hidden?'H17':null,!hidden,null]);
      eq([base.game,base.head,base.controls],[r.game,r.head,r.controls]);
      assert(b.live.equals(b.held)&&b.live.equals(b.again));
      if(!hidden){
        const q=analysis.sight.records.find(t=>t.step===k);
        const src={live:'now',stock:'stock',hem:'previous'}[buffer];
        eq([projection,live,captured,sha(b.bare)],[q.lens,q.now.frame,q[src].frame,q.bare]);
        if(n===1556)eq(captured,q.previous.frame);
        if(buffer!=='live')assert(s.heights[buffer]!==r.board.y&&f.frame>r.count);
      }else{
        const old=prev.result.beam.observations.find(t=>t.s.index===s.index);
        eq([buffer,projection,live,k],['live',hash(old.s.draw.eyes),sha(old.b.live),analysis.using.inside]);
      }
      if(k===39015||k===39028){
        eq([r.cur.code,r.cur.held,r.controls.left.buttons[1],r.edge.d,!!r.intent.use],
          ['H17',true,1,k===39015?0:.2,k===39028]);
      }
      const pic=crop?detail(b[buffer]):b[buffer];
      rows.push(Buffer.concat([pixels,pic]));
      used.push({mode,k,age,kind,frame:r.count,visit:d.store.records[mode],live,projection,buffer,captured,
        imageFrame:f.frame,crop,shown:sha(pic),beam,veil:r.veil.dark,y:band+j*rh,left,right});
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
  eq(new Set(pictures.map(p=>p.sha)).size,spec.length);
  eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer,store,control:prev.store.records,
    tests:hash(analysis),analysis,band,quality,pictures};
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
