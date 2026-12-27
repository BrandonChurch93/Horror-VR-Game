// R760. Stereo depth only, made from the same tapes as sally-route.
// node tools/lib/sally-plates.mjs labels
// node tools/lib/sally-plates.mjs write|read|delivered out/work/plates517
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {load,trace} from './sally-route.mjs';
import {stereo,counts,panel} from './sally-depth.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth at the replayed guard lenses. Not game lighting, a headset recording or a performance test.';

export const spec=[
  [1665,'Pushing out of the wardrobe and meeting the Listener stand-in on the sprint in stereo depth',[
    ['push','Storage   /   Right grip, push out','Stereo depth   ·   31559',false],
    ['run','Sprint past the rack','Stereo depth   ·   31626',false],
    ['rush','Listener   /   Last free step','Stereo depth   ·   31665',true]]],
  [1666,'Looking back at the Listener stand-in after two exits a quarter second apart in stereo depth',[
    ['ahead','Earlier exit   /   Facing ahead','Stereo depth   ·   32580',false],
    ['back','Same stride   /   Look back','Stereo depth   ·   32580',true],
    ['later','Later exit   /   Same look back','Stereo depth   ·   32595',false]]],
  [1667,'Sprinting past the mounted knight and cannon to the Armour hall keypad in stereo depth',[
    ['enter','Into the Armour hall','Stereo depth   ·   32755',false],
    ['horse','Past the knight and cannon','Stereo depth   ·   32866',false],
    ['panel','Stop at the motion sensor','Stereo depth   ·   33088',true]]],
  [1668,'Holding 9 and releasing Enter after a shallow or a full press in stereo depth at 4x',[
    ['nine','Left glove   /   Hold 9','Depth 4x   ·   33316',false],
    ['short','After 5 mm   /   One key left','Depth 4x   ·   33421',true],
    ['clear','After 10 mm   /   Alarm cleared','Depth 4x   ·   33421',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const selection=[
  ['rush','right',{31559:'push',31626:'run',31665:'rush'}],
  ['early','left',{32580:'ahead'}],
  ['behind','left',{32580:'back'}],
  ['reverse','left',{32595:'later'}],
  ['late','left',{32755:'enter',32866:'horse',33088:'panel',33316:'nine',33421:'clear'}],
  ['halt','left',{33421:'short'}]
];
async function replay(pool){
  const frame=await stereo(),images=new Map(),sessions=[];
  for(const [key,hand,poses] of selection){
    const r=await trace(pool,hand,key,(q,p)=>{
      const k=q.b.steps,name=poses[k];if(!name)return;
      assert(!images.has(name));eq(q.headMotion.dark,0);
      const item=frame(q,p),a=item.notes;
      eq([a.step,a.phase],[k,name==='push'?'hidden':'free']);
      eq(!!a.crop,['nine','short','clear'].includes(name));
      const {hand:position}=a,sample=hash(a);
      item.notes={...a,hand,position,sample,key};
      images.set(name,item);
      console.log('Exposure',name,k,JSON.stringify(counts(a)),sample,sha(item.pixels));
    });
    if(key==='rush')eq(r.caught,31665);
    if(['early','behind'].includes(key))eq(r.caught,32580);
    if(['late','reverse'].includes(key))eq([r.caught,r.fixed],[null,33420]);
    if(key==='halt')eq([r.caught,r.fixed,r.jobs.at(-1).at(-1)],[null,null,3]);
    sessions.push([key,hand,hash(r)]);
    console.log('Replay',...sessions.at(-1));
  }
  const get=n=>images.get(n).notes;
  eq(get('push').grip,['H3','out',true,true,.15]);
  for(const [x,y] of [['ahead','back'],['short','clear']]){
    for(const k of ['step','time','at','mode','pose'])eq(get(x)[k],get(y)[k]);
    eq(get(x).guard.map(v=>+v.toFixed(6)),get(y).guard.map(v=>+v.toFixed(6)));
  }
  assert(hash(get('ahead').lenses)!==hash(get('back').lenses));
  eq(get('back').lenses,get('later').lenses);
  eq([get('back').mode,get('later').mode],['hunt','patrol']);
  assert(counts(get('ahead')).every(a=>!a[0]));
  for(const k of ['lenses','guard','tip','pad','crop'])eq(get('short')[k],get('clear')[k]);
  eq(get('nine').pressed,2);
  eq([get('short').progress,get('clear').progress],[3,4]);
  assert(panel(get('short')).every(c=>c[4]&&c[5]+c[6]&&!c[7]));
  assert(panel(get('clear')).every(c=>!c[4]&&!c[5]&&!c[6]&&c[7]));
  return {images,sessions};
}
export async function plates(op,dest='out/work/plates517'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await load(),{images,sessions}=await replay(pool);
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
  eq(new Set(used.map(u=>u.input)).size,seen.size);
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
