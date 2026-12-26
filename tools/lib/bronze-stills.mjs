// R724. Left and right native-sized eye buffers from the two matched
// browser runs. All captions outside, no simulated lighting, no crops.
// node tools/lib/bronze-stills.mjs labels
// AMBER=out/work/amber561 CLASP=out/work/clasp569 node tools/lib/bronze-stills.mjs write|read|delivered out/work/bronze571 out/work/PAGES
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {current,pair} from './bronze-run.mjs';
import {measure} from './bronze-eyes.mjs';

const read=fs.readFileSync,eq=assert.deepStrictEqual;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,rh=band+eye,width=2*eye,quality=cfg.jpgQuality;
const mode='sneak',k=39046;
export const spec=[
  [1543,'Sarcophagus at the end of the turn before and during the VR trial',[
    ['stock',12,'Original   /   End of the turn'],
    ['trial',12,'Trial   /   Lid open during the fade']]],
  [1544,'Statue stand-in in the dark after the fade in the game and the VR trial',[
    ['stock',22,'Original   /   Fade over'],
    ['trial',22,'Trial   /   Flashlight off'],
    ['trial',27,'Trial   /   Five steps later']]],
  [1545,'Statue stand-in as the flashlight returns in the game and the VR trial',[
    ['stock',42,'Original   /   Flashlight on'],
    ['trial',42,'Trial   /   Same instant']]],
  [1546,'Statue stand-in just before the cut to black in the game and the VR trial',[
    ['stock',84,'Original   /   Last lit view'],
    ['trial',84,'Trial   /   Last lit view']]]
];
function labels([,,items]){
  return items.map(([kind,age,left])=>{
    const right=(age/hz).toFixed(2)+' s after contact';
    return {left,right,pixels:heading(left,right,kind==='trial')};
  });
}
export async function plates(op,dir,dest){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const data=await pair(dir),{stock,trial}=data,analysis=await measure(data);
  const {game,tree,manifest}=current,{store}=trial,renderer=trial.result[mode].v.card;
  eq([trial.result[mode].v.summary,analysis.trial,analysis.code,hz,quality],
    [current,hash(store),current.trial,60,88]);
  eq(stock.result[mode].v.card,renderer);assert(renderer.includes('SwiftShader'));
  eq(analysis.rows.find(x=>x.age===22).stock,analysis.rows.find(x=>x.age===27).stock);
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const [j,[kind,age]] of list.entries()){
      const d=data[kind],key=kind+':'+age;
      assert(!seen.has(key));seen.add(key);
      const raw=d.result[mode].observations.filter(({s})=>s.step===k&&s.age===age);
      eq(raw.length,1);
      const [{s,b,r}]=raw,live=sha(b.live),record=analysis.rows.find(x=>x.age===age);
      const field=kind==='trial'?'live':'stock',projection=hash(s.draw.eyes);
      eq([s.draw.mode,s.frames[0].mode,r.i,r.game.steps,r.views,r.count,live,live,b.live.length],
        ['moving','live',s.index,k,2,s.frames[0].frame,s.frames[0].rgb,record[field],3*width*eye]);
      eq([r.phase,r.game.phase,r.game.hidden,r.caught.black,r.caught.who,r.game.tablet,r.catch.steps],
        ['caught','entering',16,false,'statue',false,age]);
      eq([record.frame,record.lens,r.caught.beam,record.beam,r.torch.on,record.veil>0],
        [r.count,projection,age>=42,age>=42,age>=42,age===12]);
      assert(b.live.equals(b.held)&&b.live.equals(b.again));
      const {left,right,pixels}=headings[j];
      rows.push(Buffer.concat([pixels,b.live]));
      used.push({mode,k,age,kind,frame:r.count,visit:d.store.records[mode],live,projection,
        beam:record.beam,veil:record.veil,y:band+j*rh,left,right});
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
  const doc={game,tree,manifest,hz,renderer,store,control:stock.store.records.sneak,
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
