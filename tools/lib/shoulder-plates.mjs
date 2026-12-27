// R756. Three looks, two outcomes. The trial trolley replaces only N6
// for a single draw. No moving the player, the Listener or the lenses.
// node tools/lib/shoulder-plates.mjs labels
// node tools/lib/shoulder-plates.mjs write|read|delivered out/work/plates513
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
import {sight} from './castor-sight.mjs';
import {trolley,instead,duration} from './castor-object.mjs';
import {compare} from './shoulder-route.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth at the replayed guard lenses. Not game lighting, a headset recording or a performance test.';

export const spec=[
  [1650,'Looking back at the falling Workshop trolley in stereo depth',[
    ['start','Trolley in amber   /   First tilt','Stereo depth   ·   0 ms',false],
    ['tip','Running past the rear wheels','Stereo depth   ·   300 ms',false],
    ['stop','Trolley down   /   Listener closing in','Stereo depth   ·   450 ms',true]]],
  [1651,'Looking ahead then low and high on the same sprint in stereo depth',[
    ['ahead','Facing forward   /   Listener ahead','Stereo depth   ·   4465',false],
    ['low','Low turn   /   Both in view','Stereo depth   ·   4465',false],
    ['high','Higher turn   /   Trolley out of view','Stereo depth   ·   4465',true]]],
  [1652,'Listener at the catch and the same stride after a longer wait in stereo depth',[
    ['caught','Caught   /   Last glimpse of the jaw','Stereo depth   ·   4725',true],
    ['head','Next step   /   Head hides the jaw','Stereo depth   ·   4726',true],
    ['clear','Later exit   /   Same stride, no hunt','Stereo depth   ·   4741',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));

// Do not feed this selection to the controller. It only indexes poses
// that the measured paths visit, including the failed higher turn.
const selection=[
  ['run','left','low',{4441:'start',4459:'tip',4465:'low',4468:'stop'},{4465:'ahead'}],
  ['run','left','high',{4465:'high'},{}],
  ['before','right','low',{4725:'caught',4726:'head'},{}],
  ['after','right','low',{4741:'clear'},{}]
];
const count=frame=>frame.marks.map(m=>[m.object.seen,m.through,m.count.head??0,
  m.count.ear0??0,m.count.ear1??0,m.count.jaw??0]);
async function replay(pool){
  const model=trolley(),view=await sight(),cache=view.batches(),images=new Map(),sessions=[];
  for(const [key,hand,style,turn,straight] of selection){
    const r=await compare(pool,key,hand,(q,p,glance,fit)=>{
      const k=q.b.steps,name=(glance?turn:straight)[k];if(!name)return;
      assert(!images.has(name));
      const frame=instead(q,model,t=>{
        const picture=view.frame(t,cache,fit);
        const {notes}=picture;eq([notes.trial,notes.step],[true,k]);
        Object.assign(notes,{key,hand,look:glance?style:'ahead',offset:k-p.marks.free,age:t.age});
        return picture;
      });
      eq(model.parent,null);assert(q.pool.api.copyAt('N6').shown);
      images.set(name,frame);console.log('Exposure',name,k,JSON.stringify(count(frame.notes)),sha(frame.pixels));
    },false,style);
    sessions.push([key,hand,style,hash(r)]);
    console.log('Replay',...sessions.at(-1));
  }
  const get=name=>images.get(name).notes;
  eq(['start','tip','stop'].map(n=>get(n).age),[0,.3*hz,duration]);
  eq(duration/hz,.45);
  for(const n of ['ahead','low','high'])eq([get(n).step,get(n).offset,get(n).age],[4465,54,24]);
  eq(new Set(['ahead','low','high'].map(n=>hash(get(n).lenses))).size,3);
  eq(['start','tip','stop','ahead','low','high'].map(n=>count(get(n)).map(v=>v[0])),
    [[25362,24732],[12605,13432],[6274,8675],[0,0],[6429,9218],[0,0]]);
  for(const n of ['stop','ahead','low','high','caught'])assert(count(get(n)).every(v=>v.slice(1).every(Boolean)));
  eq(['caught','head','clear'].map(n=>[get(n).offset,...count(get(n)).map(v=>v[5])]),
    [[104,125,113],[105,0,0],[105,0,0]]);
  eq(get('head').lenses,get('clear').lenses);
  eq(count(get('head')).map(v=>v[2]),[7127,7059]);eq(count(get('clear')).map(v=>v[1]),[0,0]);
  return {images,sessions};
}
export async function plates(op,dest='out/work/plates513'){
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
