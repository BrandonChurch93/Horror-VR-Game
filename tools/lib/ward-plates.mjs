// R759. Stereo depth only, made from the same tapes as ward-route.
// node tools/lib/ward-plates.mjs labels
// node tools/lib/ward-plates.mjs write|read|delivered out/work/plates516
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {museum} from './strips-route.mjs';
import {trace} from './ward-route.mjs';
import {eyes,counts} from './ward-depth.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth at the replayed guard lenses. Not game lighting, a headset recording or a performance test.';

export const spec=[
  [1661,'Blocked grip and the Listener stand-in before and after a stick turn in stereo depth',[
    ['fold','Sheeted figures   /   Boarded off','Stereo depth   ·   22722',true],
    ['ahead','Facing the sheets   /   Last step','Stereo depth   ·   22845',false],
    ['back','Same step   /   Turn to the Listener','Stereo depth   ·   22845',true]]],
  [1662,'Sprinting from the pipe and pulling the Storage wardrobe open in stereo depth',[
    ['west','After Camera 8   /   Sprint west','Stereo depth   ·   22685',false],
    ['pull','Right grip   /   Pull the door open','Stereo depth   ·   22833',false],
    ['in','Inside   /   Look back into Storage','Stereo depth   ·   22950',false]]],
  [1663,'The Listener stand-in passing the wardrobe opening on the escape in stereo depth',[
    ['ears','The Listener approaches','Stereo depth   ·   23420',false],
    ['expire','The sound has expired','Stereo depth   ·   23460',false],
    ['pass','Closest pass   /   1.15 m away','Stereo depth   ·   23512',false]]],
  [1664,'The Listener stand-in at the wardrobe with a still head and a forward lean in stereo depth',[
    ['closing','Later entry   /   The Listener turns','Stereo depth   ·   23430',false],
    ['still','Before the catch   /   Head still','Stereo depth   ·   23475',true],
    ['lean','Same instant   /   Lean forward 18 cm','Stereo depth   ·   23475',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const selection=[
  ['sheets','left',{22722:'fold',22845:'ahead'}],
  ['turn','left',{22845:'back'}],
  ['checkRun','right',{22685:'west',22833:'pull',22950:'in'}],
  ['early','right',{23420:'ears',23460:'expire',23512:'pass'}],
  ['check','left',{23430:'closing',23475:'still'}],
  ['lean','left',{23475:'lean'}]
];
async function replay(pool){
  const view=await eyes(),cache=view.batches(),images=new Map(),sessions=[];
  for(const [key,hand,poses] of selection){
    const r=await trace(pool,hand,key,q=>{
      const k=q.b.steps,name=poses[k];if(!name)return;
      assert(!images.has(name));eq(q.headMotion.dark,0);
      const frame=view.frame(q,cache),a=frame.notes;
      eq([a.step,a.phase],[k,k>=22950?'hidden':'free']);
      const {hand:position}=a,sample=hash(a);
      frame.notes={...a,hand,position,sample,key};
      images.set(name,frame);
      console.log('Exposure',name,k,JSON.stringify(counts(a)),sample,sha(frame.pixels));
    });
    if(key==='early'){
      eq(r.closest,[23512,1.15,'search']);
      eq(r.atRule.slice(0,4),[23460,391,388.25,2]);
    }
    if(['lean','check'].includes(key))eq(r.caught,23475);
    if(['sheets','turn'].includes(key))eq(r.caught,22845);
    if(key==='checkRun')eq([r.caught,r.hidden],[null,22921]);
    sessions.push([key,hand,hash(r)]);
    console.log('Replay',...sessions.at(-1));
  }
  const get=n=>images.get(n).notes;
  eq(get('fold').grip.slice(0,4),['H4','in',true,true]);
  eq(get('pull').grip,['H3','in',true,true,.2]);
  eq(get('in').grip.slice(0,2),['H3','out']);
  for(const [x,y] of [['ahead','back'],['still','lean']]){
    for(const k of ['step','guard','time','at','mode','pose','pane'])eq(get(x)[k],get(y)[k]);
    assert(hash(get(x).lenses)!==hash(get(y).lenses));
  }
  eq([get('still').lean,get('lean').lean],[0,.18]);
  assert(counts(get('ahead')).every(a=>!a[0])&&counts(get('back')).every(a=>a.every(Boolean)));
  for(const n of ['ears','closing','lean'])assert(counts(get(n)).every(a=>a[1]>0));
  for(const n of ['expire','still']){
    assert(counts(get(n)).every(a=>a[0]&&!a[1]));
    assert(get(n).upper.every(a=>!a.max[1]));
  }
  // A control, not a repeated capture. With the Listener below the
  // slice at its closest pass the exit looks just like the empty view.
  const entry=get('in'),pass=get('pass');
  eq([entry.key,entry.step,pass.key,pass.step],['checkRun',22950,'early',23512]);
  for(const k of ['pose','sample','at'])assert.notDeepEqual(entry[k],pass[k]);
  for(const k of ['pane','lenses'])eq(entry[k],pass[k]);
  for(const a of [entry,pass])eq(counts(a).map(c=>c[0]),[0,0]);
  eq(pass.upper.map(a=>a.max[0]),[2,3]);
  assert(images.get('in').pixels.equals(images.get('pass').pixels));
  return {images,sessions};
}
export async function plates(op,dest='out/work/plates516'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await museum({storage:true}),{images,sessions}=await replay(pool);
  eq(images.size,spec.flatMap(s=>s[2]).length);
  const evidence={renderer,sessions,selection,assets:pool.assets};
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
      used.push({row:kind,y:band+j*rh,left,right,input:sha(pixels),...notes});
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
  const used=pictures.flatMap(p=>p.used);
  eq(new Set(used.map(u=>u.sample)).size,seen.size);
  eq(new Set(used.filter(u=>u.row!=='pass').map(u=>u.input)).size,seen.size-1);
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
  if(op==='labels')spec.forEach(labels);
  else await plates(op,dest);
}
