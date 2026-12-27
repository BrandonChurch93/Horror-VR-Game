// R757. Follow the real game inputs up to (not through) a catch,
// then repeat a later escape in the original and trial openings.
// node tools/lib/pew-plates.mjs labels
// node tools/lib/pew-plates.mjs write|read|delivered out/work/plates514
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
import {trace} from './pew-route.mjs';
import {check,counts} from './pew-sight.mjs';
import {galleryEyes} from './pew-depth.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth at the replayed guard lenses. Not game lighting, a headset recording or a performance test.';

export const spec=[
  [1653,'Listener stand-in closing in on the sprint from the gallery window in stereo depth',[
    ['rush','Sprint   /   Look to the far left','Stereo depth   ·   6695',false],
    ['left','The Listener cuts across the aisle','Stereo depth   ·   6711',false],
    ['last','Last stride before the catch','Stereo depth   ·   6720',true]]],
  [1654,'Left and right grips and the Listener at the confessional in stereo depth',[
    ['take','Left hand   /   Take the grip','Stereo depth   ·   6909',false],
    ['pull','Right hand   /   Pull 199 mm','Stereo depth   ·   6921',false],
    ['hunter','Inside   /   The Listener approaches','Stereo depth   ·   7050',true]]],
  [1655,'The Listener dropping below the opening and coming back into view in stereo depth',[
    ['search','Search begins   /   One ear in view','Stereo depth   ·   7066',false],
    ['lost','Below the opening   /   Out of sight','Stereo depth   ·   7090',true],
    ['return','On the way back   /   Both ears','Stereo depth   ·   7380',false]]],
  [1656,'Closest pass standing still then leaning and testing a lower opening in stereo depth',[
    ['still','Standing still   /   No clear view','Stereo depth   ·   7083',true],
    ['lean','Lean 18 cm   /   Body only','Stereo depth   ·   7083',false],
    ['lower','Lower sill trial   /   One ear returns','Stereo depth   ·   7083',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));

// The selection never supplies controller, body, face or camera state.
const selection=[
  ['rush','left','still',{6695:'rush',6711:'left',6720:'last'}],
  ['inside','left','still',{6909:'take',7083:'still'}],
  ['inside','right','still',{6921:'pull',7050:'hunter',7066:'search',7090:'lost',7380:'return'}],
  ['inside','left','lean',{7083:'lean'}],
  ['inside','left','lower',{7083:'lower'}]
];
async function replay(pool){
  const view=await galleryEyes(),cache=view.batches(),images=new Map(),sessions=[];
  for(const [key,hand,version,poses] of selection){
    function show(q,p){
      const k=q.b.steps,name=poses[k];if(!name)return;
      assert(!images.has(name));eq(q.headMotion.dark,0);
      const hidden=q.b.phase==='hidden';
      const frame=view.frame(q,cache,eye,hidden),a=frame.notes;
      eq(a.step,k);eq(hidden,['hunter','search','lost','return','still','lean','lower'].includes(name));
      if(name==='take'||name==='pull'){
        const v=q.way.state().cur;
        eq([v.code,v.mode,v.held,v.spent],['H20','in',true,false]);
        eq(Math.round(v.d*1000),name==='take'?0:199);
        eq(k,name==='take'?p.marks.grasp:p.marks.under);
      }
      Object.assign(a,{sample:hash(a),key,hand,version,lean:q.headMotion.lean});
      images.set(name,frame);
      console.log('Exposure',name,k,JSON.stringify(counts(a)),a.sample,sha(frame.pixels));
    }
    const r=key==='inside'?await check(pool,hand,version,show):await trace(pool,hand,key,show);
    eq([r.caught,r.hidden],key==='inside'?[null,7005]:[6720,null]);
    sessions.push([key,hand,version,hash(r)]);
    console.log('Replay',...sessions.at(-1));
  }
  const get=name=>images.get(name).notes,both=(n,test)=>assert(counts(get(n)).every(test),n);
  for(const n of ['rush','left','last'])both(n,v=>v[0]>0);
  both('last',v=>v[1]>0&&v[2]>0);
  both('hunter',v=>v.every(Boolean));
  both('search',v=>!v[1]&&!v[2]&&v[3]>0);
  both('lost',v=>!v[0]);assert(get('lost').upper.every(v=>!v.max[0]));
  both('return',v=>v[1]>0&&v[2]>0&&v[3]>0);
  both('still',v=>!v[0]);both('lean',v=>v[0]>0&&v.slice(1).every(n=>!n));
  both('lower',v=>v[0]>0&&!v[1]&&!v[2]&&v[3]>0&&!v[4]);
  const turn=['still','lean','lower'].map(get);
  for(const k of ['guard','pose','at','step','time','mode'])eq(new Set(turn.map(v=>hash(v[k]))).size,1,k);
  eq(turn.map(v=>Math.round(v.lean*1e6)),[0,180000,0]);eq(get('still').lenses,get('lower').lenses);
  eq(get('still').pane,get('lean').pane);
  assert(get('still').pane!==get('lower').pane);
  return {images,sessions};
}
export async function plates(op,dest='out/work/plates514'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await museum(),{images,sessions}=await replay(pool);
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
  eq(new Set(pictures.flatMap(p=>p.used.map(u=>u.input))).size,seen.size);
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
