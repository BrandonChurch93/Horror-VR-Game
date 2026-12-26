// R722. Only the moving game view, as delivered, in the two eye buffers.
// All captions sit in a separate strip. No test redraws or exposure lift.
// node tools/lib/clasp-stills.mjs labels
// AMBER=out/work/amber561 node tools/lib/clasp-stills.mjs write|read out/work/VISITS out/work/PAGES
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {current} from './sunrise-build.mjs';
import {open} from './clasp-run.mjs';
import {check} from './clasp-check.mjs';
import {measure} from './clasp-eyes.mjs';

const read=fs.readFileSync,eq=assert.deepStrictEqual;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,rh=band+eye,width=2*eye,quality=cfg.jpgQuality;
// Mode / last movement step / age of catch / left caption / right caption.
export const spec=[
  [1535,'The Listener stand-in catching the sprint at the sarcophagus in emulated VR',[
    ['run',38425,0,'Sprint   /   Left hand on the edge','640.25 s'],
    ['run',38461,12,'Listener   /   Coming into view','0.20 s after contact'],
    ['run',38461,22,'Listener   /   The lunge','0.37 s after contact']]],
  [1536,'The Statue stand-in catching the quiet approach in emulated VR',[
    ['sneak',38855,0,'Quiet approach   /   Flashlight off','647.5 s'],
    ['sneak',39013,0,'Full pull   /   Still outside','650 s'],
    ['sneak',39046,72,'Statue   /   In both eyes','1.20 s after contact']]],
  [1537,'Backing away from the Statue and pulling the sarcophagus open in emulated VR',[
    ['beam',38831,0,'Backing away   /   Statue in the beam','647 s'],
    ['beam',38990,0,'Stopping at the edge   /   Looking back','649.75 s'],
    ['beam',39028,0,'Left hand   /   Full pull','650.25 s']]],
  [1538,'Hiding inside the sarcophagus and reaching dawn in emulated VR',[
    ['beam',39421,0,'Inside   /   The Statue searches outside','657 s'],
    ['beam',43186,120,'6 AM   /   The front doors','Dawn'],
    ['beam',43186,450,'The night report','Three repairs']]]
];
export function labels(){
  for(const [,,rows] of spec)for(const [mode,,,left,right] of rows)heading(left,right,mode!=='beam');
}
function choose(data,measured,[mode,k,age,left,right]){
  const {v,observations}=data.result[mode];
  const raw=observations.filter(({s})=>s.step===k&&(s.age??0)===age);
  eq(raw.length,1);
  const [{s,b,r}]=raw,live=sha(b.live);
  const row=measured.rows.find(a=>a.mode===mode&&a.k===k&&a.age===age);
  eq([s.draw.mode,s.frames[0].mode,r.i,r.game.steps,r.views,r.count,live,live,b.live.length],
    ['moving','live',s.index,k,2,s.frames[0].frame,s.frames[0].rgb,row.live,3*width*eye]);
  eq([v.summary,v.eye,r.player.room,r.phase,row.black,r.game.tablet],
    [current,eye,row.room,!age?'night':mode!=='beam'?'caught':age<390?'dawn':'title',false,false]);
  assert(row.veil<1&&row.eyes.every(a=>a.mean>0));
  if(right.endsWith(' s'))eq(Number.parseFloat(right),row.t);
  if(age&&mode!=='beam')eq(right,(age/hz).toFixed(2)+' s after contact');
  eq(row.torch,mode==='beam'&&k>=38210&&k<=39106);
  const info={mode,k,age,t:row.t,phase:row.phase,player:row.body,room:row.room,actor:row.actor,
    action:row.action,cover:row.cover,body:row.eyes.map(e=>e.body?.strong??null),lit:row.lit,
    handle:row.handle,torch:row.torch,tablet:row.tablet,
    frame:r.count,left,right,live,projection:row.projection,visit:data.store.records[mode]};
  return {info,pixels:Buffer.concat([heading(left,right,mode!=='beam'),b.live])};
}
export async function plates(op,dir,dest){
  assert(['write','read'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const data=await open(dir),checked=await check(data),measured=await measure(data);
  const {nights:{run,sneak,beam}}=checked;
  const at=(m,k,a=0)=>measured.rows.find(q=>q.mode===m&&q.k===k&&q.age===a);
  eq([run.world.report,sneak.world.report,beam.world.report],
    [['caught','listener',2,3],['caught','statue',2,3],['dawn',null,3,3]]);
  eq([run.world.entryToContact,sneak.world.entryToContact,beam.world.nearest[0]],[15,30,39420]);
  eq([at('run',38425).handle[2],at('sneak',39013).handle[3],at('beam',39028).handle[3]],
    [true,true,true]);
  eq([at('beam',39421).cover,at('beam',39421).action,at('beam',43186,450).summary],
    ['H17','search',beam.line]);
  for(const [m,k] of [['run',38461],['sneak',39046]])eq(at(m,k,85).black,true);
  // Check the selected frames, not an actor's position in the scene.
  // The Statue still contributes no pixels at the Listener's lunge age.
  for(const [m,k,a] of [['run',38461,12],['run',38461,22],['sneak',39046,72],
    ['beam',38831,0],['beam',38990,0]])
    assert(at(m,k,a).eyes.every(e=>e.body.headStrong>0&&e.grid.clears));
  assert(at('beam',39421).eyes.every(e=>e.body.strong>0&&e.grid.clears));
  eq(at('beam',38831).lit,true);
  const {store,result}=data,{game,tree,manifest}=current,renderer=result.run.v.card;
  eq(renderer,result.sneak.v.card);eq(renderer,result.beam.v.card);assert(renderer.includes('SwiftShader'));
  eq([hz,quality],[60,88]);
  const files=new Map(),seen=new Set(),pictures=[];
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [n,title,list] of spec){
    const height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const q of list){
      const {info,pixels}=choose(data,measured,q);
      eq(pixels.length,width*rh*3);assert(!seen.has(info.live));seen.add(info.live);
      used.push({...info,y:band+rows.length*rh});rows.push(pixels);
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(j*row.length,(j+1)*row.length);
      let sum=0;for(let i=0;i<row.length;i++)sum+=Math.abs(row[i]-decoded[i]);
      const mean=+(sum/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb),master:sha(master),metric});
    files.set(name,jpg);
  }
  eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer,store,control:hash(checked),measure:hash(measured),band,quality,pictures};
  files.set('record.json',Buffer.from(JSON.stringify(doc,null,2)+'\n'));
  if(op==='write'){
    space([...files.values()].reduce((total,b)=>total+b.length+4096,8192));
    fs.mkdirSync(dest);
    for(const [f,b] of files)fs.writeFileSync(join(dest,f),b,{flag:'wx',flush:true});
  }
  eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
  for(const [f,b] of files){
    const t=join(dest,f);
    eq(fs.realpathSync(t),resolve(t));eq(fs.lstatSync(t).nlink,1);
    assert(read(t).equals(b),f);
    console.log('Verified',f,op,b.length,sha(b));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dir,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')labels();else await plates(op,dir,dest);
}
