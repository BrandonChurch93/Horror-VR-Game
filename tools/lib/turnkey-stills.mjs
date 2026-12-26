// R721. Only the moving game view, as delivered, in the two eye buffers.
// All captions sit in a separate strip. No test redraws or exposure lift.
// node tools/lib/turnkey-stills.mjs labels
// AMBER=out/work/amber561 node tools/lib/turnkey-stills.mjs write|read out/work/VISITS out/work/PAGES
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {current} from './sunrise-build.mjs';
import {open} from './turnkey-run.mjs';
import {check} from './turnkey-check.mjs';
import {measure} from './turnkey-eyes.mjs';

const read=fs.readFileSync,eq=assert.deepStrictEqual;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,rh=band+eye,width=2*eye,quality=cfg.jpgQuality;
// Mode / last movement step / age of catch / left caption / right caption.
export const spec=[
  [1531,'Pushing out of the Staff locker with the left glove in emulated VR',[
    ['sneak',34973,0,'Inside the locker   /   Take the handle','582.75 s'],
    ['sneak',34977,0,'Push   /   Exit requested','582.75 s'],
    ['sneak',35086,0,'Back in the Staff room','584.75 s']]],
  [1532,'The Listener stand-in catching the sprint to Antiquities in emulated VR',[
    ['run',35460,0,'Sprint   /   Last free step','590.75 s'],
    ['run',35461,22,'Listener   /   The lunge','0.37 s after contact'],
    ['run',35461,82,'Before the cut to black','1.37 s after contact']]],
  [1533,'Sneaking to the open case and swinging the door shut in emulated VR',[
    ['sneak',36601,0,'Quiet approach   /   Flashlight off','610 s'],
    ['sneak',37740,0,'Antiquities   /   Flashlight on','628.75 s'],
    ['sneak',37816,0,'Swing the door shut with the left glove','630.25 s']]],
  [1534,'Turning the key and checking the clear tablet in emulated VR',[
    ['sneak',37921,0,'Turn the key with the left wrist','632 s'],
    ['sneak',37996,0,'Locked   /   Third repair complete','633.25 s'],
    ['sneak',38043,0,'Camera 1   /   Clear repair list','634 s']]]
];
export function labels(){
  for(const [,,rows] of spec)for(const [mode,,,left,right] of rows)heading(left,right,mode==='run');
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
    [current,eye,row.room,age?'caught':'night',false,k===38043]);
  assert(row.veil<1&&row.eyes.every(a=>a.mean>0));
  if(right.endsWith(' s'))eq(Number.parseFloat(right),row.t);
  if(age)eq(right,(age/hz).toFixed(2)+' s after contact');
  eq(row.torch,k>=37710&&k<37997);
  const info={mode,k,age,t:row.t,phase:row.phase,player:row.body,room:row.room,actor:row.actor,
    action:row.action,cover:row.cover,body:row.eyes.map(e=>e.body?.strong??null),led:row.led,
    worked:row.worked,torch:row.torch,tablet:row.tablet,
    frame:r.count,left,right,live,projection:row.projection,visit:data.store.records[mode]};
  return {info,pixels:Buffer.concat([heading(left,right,mode==='run'),b.live])};
}
export async function plates(op,dir,dest){
  assert(['write','read'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const data=await open(dir),checked=await check(data),measured=await measure(data);
  const {nights:{run,sneak}}=checked;
  const at=(m,k,a=0)=>measured.rows.find(q=>q.mode===m&&q.k===k&&q.age===a);
  const quiet=k=>at('sneak',k);
  eq([run.edge,sneak.edge.free,sneak.edge.fork],[sneak.edge,[35026,583.75],[35086,584.75]]);
  eq([quiet(34973).cover,quiet(34977).handle[3],quiet(35086).body],['H6',true,'free']);
  eq(run.hunt.contactAt.map(x=>x.slice(0,2)),[[35461,591]]);
  eq([at('run',35460).pace,at('run',35461,85).black],['run',true]);
  assert(at('run',35461,82).eyes.every(e=>e.body.strong>0));
  eq([quiet(36601).pace,quiet(37740).room,quiet(37816).parts[0][1]],['sneak','antiq',true]);
  eq([quiet(37921).parts[1][1],quiet(37996).fixed,quiet(37996).led],[true,632.75,'#30d060']);
  eq([sneak.account.paid.length,sneak.account.paid.at(-1)],[12,[37965,632.75,3]]);
  const clear=quiet(38043);
  eq([clear.cover,clear.strip[1]],[null,'Nothing broken right now.']);
  assert(clear.eyes.every(e=>e.screen.whole&&e.screen.changed>0));
  const {store,result}=data,{game,tree,manifest}=current,renderer=result.run.v.card;
  eq(renderer,result.sneak.v.card);assert(renderer.includes('SwiftShader'));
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
