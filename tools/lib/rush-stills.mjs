// R729. Intact 640-square left and right eye buffers in each row. The
// grip is the installed game. Open means a separate in-memory test, not
// a change to play. No changes to image brightness, position or timing.
// node tools/lib/rush-stills.mjs labels|write|read|delivered [RUN [PAGES]]
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed,current} from './rush-build.mjs';
import {pair,folder} from './rush-run.mjs';
import {verify,samples} from './rush-route.mjs';
import {contact} from './rush-replay.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const after=(age,left,build='open')=>({k:contact,age,left,build});
const approach=(k,left)=>({k,age:null,left,build:'stock'});
export const spec=[
  [1563,'Listener stand-in at the shut and open sarcophagus in emulated VR',[
    after(12,'Installed   /   200 ms after contact','stock'),
    after(12,'Open lid trial   /   Same moment')]],
  [1564,'First glimpse of the Listener stand-in in the open lid trial in emulated VR',[
    after(7,'Open lid trial   /   117 ms'),
    after(10,'Open lid trial   /   167 ms'),
    after(11,'Open lid trial   /   183 ms')]],
  [1565,'Listener stand-in lunging at the guard in the open lid trial in emulated VR',[
    after(22,'Open lid trial   /   367 ms'),
    after(42,'Open lid trial   /   700 ms'),
    after(84,'Open lid trial   /   Last view before black')]],
  [1566,'Sprint from the case and left grip on the upright sarcophagus in emulated VR',[
    approach(38381,'Installed   /   Turning to the lid'),
    approach(38431,'Installed   /   Left glove on the edge'),
    approach(38438,'Installed   /   Full pull')]]
];
function labels([,,list]){
  return list.map(({left,build})=>heading(left,'Emulated VR',build==='stock'));
}
export async function plates(op,dir=folder,dest='out/work/plates486'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const data=await pair(dir),evidence=await verify(data);
  const {game,tree,manifest}=installed,{renderer}=evidence;
  eq([hz,quality],[60,88]);assert(renderer.includes('SwiftShader'));
  eq([data.stock.v.summary,data.open.v.summary],[installed,current]);
  const afterByKey=Object.fromEntries(['stock','open'].map(k=>[k,samples(data[k])]));
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const [j,{k,age,build,left}] of list.entries()){
      const key=[build,k,age].join(':'),run=data[build];
      assert(!seen.has(key));seen.add(key);
      const obs=age===null?run.observations.filter(t=>t.s.step===k):[afterByKey[build].get(age)];
      eq(obs.length,1);
      const [{s,r,b}]=obs,f=s.frames[0],live=sha(b.live),projection=hash(s.draw.eyes);
      eq([s.draw.mode,r.i,r.game.steps,r.views,r.night,r.count,live,f.mode,b.live.length,r.game.tablet],
        ['moving',s.index,k,2,1,f.frame,f.rgb,'live',3*width*eye,false]);
      assert(b.live.equals(b.held)&&b.live.equals(b.again));
      if(age===null){
        eq([build,r.phase,r.game.phase,r.caught,r.veil.dark,r.light],['stock','night','free',null,0,'right']);
        eq(sha(data.open.observations.find(t=>t.s.index===s.index).b.live),live);
        if(k===38438)eq([r.cur.code,r.cur.held,r.cur.d,r.controls.left.buttons[1],!!r.intent.use],
          ['H17',true,.2,1,true]);
      }else{
        eq([s.age,r.catch.steps,r.caught.black,r.caught.who,r.phase,r.game.phase,r.game.hidden],
          [age,age,false,'listener','caught','entering',16]);
        eq(s.draw.eyes,afterByKey.stock.get(age).s.draw.eyes);
      }
      rows.push(Buffer.concat([headings[j],b.live]));
      used.push({build,k,age,frame:r.count,visit:run.store.records.run,live,projection,veil:r.veil.dark,
        without:b.pursuer?sha(b.pursuer):null,y:band+j*rh,left,right:'Emulated VR'});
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
  const [op,dir,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dir,dest);
}
