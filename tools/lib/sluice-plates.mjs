// R758. From the confessional to the burst pipe, with two possible
// catches en route. Diagnostic stereo surfaces, never lit game RGB.
// node tools/lib/sluice-plates.mjs labels
// node tools/lib/sluice-plates.mjs write|read|delivered out/work/plates515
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
import {trace} from './sluice-route.mjs';
import {pipeEyes,counts} from './sluice-sight.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth at the replayed guard lenses. Not game lighting, a headset recording or a performance test.';

export const spec=[
  [1657,'Leaving the confessional and sneaking through Antiquities to Storage in stereo depth',[
    ['push','Right grip   /   Push out of hiding','Stereo depth   ·   17253',false],
    ['arch','Sneak   /   Through Antiquities','Stereo depth   ·   18265',false],
    ['pipe','Storage   /   The pipe ahead','Stereo depth   ·   21799',false]]],
  [1658,'The Listener stand-in meeting the sprint in the Service corridor in stereo depth',[
    ['far','Sprint   /   Down the corridor','Stereo depth   ·   17863',false],
    ['near','The Listener closes in','Stereo depth   ·   17899',false],
    ['last','Last stride before the catch','Stereo depth   ·   17910',true]]],
  [1659,'The Listener behind the guard in Storage before and after looking back in stereo depth',[
    ['turn','Look back   /   Half a second left','Stereo depth   ·   20475',false],
    ['ahead','Face forward   /   Out of sight','Stereo depth   ·   20505',true],
    ['back','Same instant   /   Look back','Stereo depth   ·   20505',true]]],
  [1660,'Missing the Storage valve and closing it after a fresh right grip in stereo depth',[
    ['miss','Missed grip   /   Wheel stays open','Stereo depth   ·   22283',true],
    ['half','Fresh grip   /   60° of travel','Stereo depth   ·   22283',false],
    ['stop','Pipe fixed   /   Wheel at the stop','Stereo depth   ·   22456',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));

// These keys select saved pictures, not changes to the route or rig.
const selection=[
  ['retake','right',{17253:'push',18265:'arch',21799:'pipe',22283:'half',22456:'stop'}],
  ['run','left',{17863:'far',17899:'near',17910:'last'}],
  ['brake','left',{20505:'ahead'}],
  ['look','left',{20475:'turn',20505:'back'}],
  ['miss','right',{22283:'miss'}]
];
async function replay(pool){
  const view=await pipeEyes(),cache=view.batches(),images=new Map(),sessions=[];
  for(const [key,hand,poses] of selection){
    function show(q,p){
      const k=q.b.steps,name=poses[k];if(!name)return;
      assert(!images.has(name));eq(q.headMotion.dark,0);
      const frame=view.frame(q,cache),a=frame.notes;
      eq([a.step,a.phase],[k,name==='push'?'hidden':'free']);
      if(name==='push'){
        const v=q.way.state().cur;
        eq([v.code,v.mode,v.held,v.spent],['H20','out',true,true]);
        eq(Math.round(v.d*1000),150);eq(k,p.marks.push);
        assert(a.marks.every(m=>m.count['way edge inside']>0));
      }
      if(name==='arch')eq(k,p.marks.plinth);
      if(name==='pipe')eq(k,p.marks.line);
      Object.assign(a,{sample:hash(a),key,hand});
      images.set(name,frame);
      console.log('Exposure',name,k,JSON.stringify(counts(a)),a.sample,sha(frame.pixels));
    }
    const r=await trace(pool,hand,key,show);
    sessions.push([key,hand,hash(r)]);
    console.log('Replay',...sessions.at(-1));
  }
  const get=name=>images.get(name).notes,both=(n,test)=>assert(counts(get(n)).every(test),n);
  for(const n of ['far','near','last'])both(n,v=>v.slice(0,4).every(Boolean));
  for(const n of ['turn','back'])both(n,v=>v.every(Boolean));
  both('ahead',v=>!v[0]);
  for(const k of ['step','time','at','mode','pose'])eq(get('ahead')[k],get('back')[k]);
  const mm=a=>a.guard.map(x=>Math.round(x*1e6));
  eq(mm(get('ahead')),mm(get('back')));
  assert(hash(get('ahead').lenses)!==hash(get('back').lenses));
  for(const k of ['step','time','guard','head','pad','lenses','grip'])eq(get('miss')[k],get('half')[k]);
  eq(get('miss').valve,[-120,true,false,0]);
  eq(get('half').valve.slice(1),[true,true,60]);
  eq(get('stop').valve.slice(0,3),[0,false,false]);
  for(const name of ['pipe','miss','half','stop'])assert(get(name).marks.every(m=>m.wheel.visible>0),name);
  assert(get('half').marks.every(m=>m.wheel.right>0));
  return {images,sessions};
}
export async function plates(op,dest='out/work/plates515'){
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
