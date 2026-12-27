// R754. Follow the same two controller tapes used in strips-check.
// Rebuild the view from the guard's pose; never aim at the creature.
// node tools/lib/strips-plates.mjs labels
// node tools/lib/strips-plates.mjs write|read|delivered out/work/plates511
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {museum,windowAt} from './strips-route.mjs';
import {play} from './strips-check.mjs';
import {boothEyes} from './strips-depth.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth at the booth, on the sprint and at the window. Not game lighting, a VR recording or a performance test.';

export const spec=[
  [1644,'Right glance and left grip exit in the Workshop booth in stereo depth',[
    ['band','Right glance   /   Steel to this side','Stereo depth   ·   4312',false],
    ['control','Mask off for this test only','Same pose   ·   4312',true],
    ['slide','Slide the exit grip to the left','Stereo depth   ·   4362',false]]],
  [1645,'Listener stand-in closing in on the sprint past the tool trolley in stereo depth',[
    ['first','The Listener comes into view','Stereo depth   ·   4441',false],
    ['rush','Both ears and jaw in view','Stereo depth   ·   4462',false],
    ['contact','Contact   /   Jaw out of view','Stereo depth   ·   4471',true]]],
  [1646,'Closing the gallery window and turning the latch with the right grip in stereo depth',[
    ['pull','Right grip   /   Pull the window shut','Stereo depth   ·   5780',false],
    ['closed','Take the latch   /   Still red','Stereo depth   ·   5866',false],
    ['turned','Wrist turned   /   Repair complete','Stereo depth   ·   5926',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const scenes=[
  ['run','left',[[4312,'band'],[4312,'control'],[4362,'slide'],[4441,'first'],[4462,'rush'],[4471,'contact']]],
  ['break','right',[[5780,'pull'],[5866,'closed'],[5926,'turned']]]
];
const features=n=>n.marks.map(m=>[m.through,m.projected,m.count.head??0,m.count.ear0??0,m.count.ear1??0,m.count.jaw??0]);
function booth(get){
  const a=get('band'),b=get('control'),c=get('slide');
  for(const k of ['step','guard','head','lenses','pose','band','time','mode'])eq(a[k],b[k]);
  eq([a.phase,a.time,a.mode,a.omitBand,b.omitBand,c.phase,c.time,c.band],
    ['hidden',71.75,'patrol',false,true,'hidden',72.5,a.band]);
  eq(features(a),[[0,369,0,0,0,0],[0,367,0,0,0,0]]);
  eq(a.marks.map(m=>m.overHead),[{mask:369},{mask:367}]);
  eq(features(b),[[3442,369,191,129,160,0],[3443,367,191,123,159,0]]);
  for(const m of b.marks){
    const {counts,faces,bounds}=m.shell;
    eq([counts,faces],[{east:191},144]);
    for(const [x,y,z] of bounds){eq(x,32.388);assert(y>1.37&&y<1.42&&z>8.97&&z<9.11);}
  }
  eq(c.marks.map(m=>m.count['way edge inside']),[4204,4457]);
  eq(c.grip,{distance:.15,spent:true,pulses:2});
}
function chase(get){
  const ns=['first','rush','contact'].map(get);
  eq(ns.map(n=>n.time),[74,74.25,74.5]);
  for(const n of ns)eq([n.band,n.phase,n.omitBand],[null,'free',false]);
  eq(ns.map(features),[
    [[1765,735,669,197,369,164],[1770,743,674,200,377,164]],
    [[17634,4825,4402,2445,1802,1016],[17858,4845,4460,2394,1925,1020]],
    [[47301,3993,312,0,4402,0],[46046,4704,1367,411,4269,0]]
  ]);
}
function sill(get){
  const ns=['pull','closed','turned'].map(get);
  eq(ns.map(n=>n.time),[96.25,97.75,98.75]);
  eq(ns.map(n=>n.job.worked),[1,2,3]);
  eq(ns.map(n=>n.job.signal.set),['#400000','#400000','#30d060']);
  eq(ns.map(n=>n.job.parts.map(t=>t[0])),[[true,false],[false,true],[false,true]]);
  eq(ns.map(n=>n.job.parts[1][1]),[-75,-75,0]);
  eq(ns.map(n=>n.job.fixed),[-1,-1,98.75]);
  // hand: left is the game's logical USE mesh. On this visit the
  // physical right controller operates it; its X scale is mirrored.
  for(const n of ns)for(const m of n.marks){
    assert(m.count['hand: left']>0);
    for(const part of ['leaf','pull','latch']){
      const {keep,alone,hidden}=m.hardware;
      assert(keep[part]>0);eq(keep[part]+hidden[part],alone[part]);
    }
  }
  eq(ns.map(n=>n.marks.map(m=>m.hardware.keep.latch)),[[294,284],[120,118],[252,248]]);
}
async function replay(pool){
  const {frame,batches}=await boothEyes(),images=new Map(),sessions={};
  for(const [which,hand,marks] of scenes){
    const cache=batches();
    function observe(q){
      for(const [k,key] of marks){
        if(q.b.steps!==k)continue;
        assert(!images.has(key));
        const shot=frame(q,cache,eye,key==='control'),{notes:n}=shot;
        if(key==='slide'){
          const {cur,pulses}=q.way.state();
          n.grip={distance:cur.d,spent:cur.spent,pulses};
        }
        if(which==='break')n.job=windowAt(q);
        images.set(key,shot);
        console.log('Depth',key,sha(shot.pixels),JSON.stringify(features(n)));
      }
    }
    const {info}=await play(pool,which,hand,false,observe);
    sessions[which]=info;
    console.log('Replay',which,info.full);
  }
  const get=k=>images.get(k).notes;
  booth(get);chase(get);sill(get);
  eq([get('slide').step,get('contact').time,get('turned').time],
    [sessions.run.push,sessions.run.caught,sessions.break.window.fixed]);
  return {images,sessions};
}
export async function plates(op,dest='out/work/plates511'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await museum(),{images,sessions}=await replay(pool);
  eq(images.size,spec.flatMap(s=>s[2]).length);
  const evidence={renderer,sessions,scenes,assets:pool.assets};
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
