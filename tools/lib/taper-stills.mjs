// R725. Native eye pairs with external captions, at the exposure of
// the recording. No relighting, reconstruction or crops. See taper-run
// for inputs. node tools/lib/taper-stills.mjs write|read|delivered RUN PAGES
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {current,pair} from './taper-run.mjs';
import {measure} from './taper-eyes.mjs';

const read=fs.readFileSync,eq=assert.deepStrictEqual;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,rh=band+eye,width=2*eye,quality=cfg.jpgQuality;

const contact=39046;
const catchView=(kind,age,left)=>[kind,'sneak',contact,age,left,(age/hz).toFixed(2)+' s after contact'];
export const spec=[
  [1547,'Statue stand-in emerging from behind the sarcophagus lid in emulated VR',[
    catchView('stock',22,'Before   /   Lid in the way'),
    catchView('trial',22,'Now   /   First glimpse in the dark'),
    catchView('trial',42,'Now   /   The flashlight returns')]],
  [1548,'Statue stand-in closing in during the last dark flicker in emulated VR',[
    catchView('trial',46,'Lights out   /   Step 46'),
    catchView('trial',47,'Lights out   /   Step 47'),
    catchView('trial',48,'Lights out   /   Step 48')]],
  [1549,'Statue stand-in on the last dark step and the first lit hold in emulated VR',[
    catchView('trial',49,'Last dark step'),
    catchView('trial',50,'Full reach   /   Light back on')]],
  [1550,'Backing away with the flashlight and reaching dawn from hiding in emulated VR',[
    ['trial','beam',38926,0,'Backing away   /   Flashlight on','648.75 s'],
    ['trial','beam',39121,0,'In the sarcophagus   /   Light off','652 s'],
    ['trial','beam',43186,180,'Front doors   /   All three repairs done','6 AM']]]
];
function labels([,,items]){
  return items.map(([kind,mode,,,left,right])=>({left,right,pixels:heading(left,right,mode==='sneak'&&kind!=='stock')}));
}
export async function plates(op,dir,dest,loaded=null,metrics=null){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const data=loaded??await pair(dir),{stock,trial}=data,analysis=metrics??await measure(data);
  const {game,tree,manifest}=current,{store}=trial,renderer=trial.result.sneak.v.card;
  eq([trial.result.sneak.v.summary,analysis.trial,analysis.code,hz,quality],
    [current,hash(store),current.trial,60,88]);
  eq(stock.result.sneak.v.card,renderer);assert(renderer.includes('SwiftShader'));
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const [j,[kind,mode,k,age]] of list.entries()){
      const d=data[kind],key=[kind,mode,k,age].join(':');
      assert(!seen.has(key));seen.add(key);
      eq(d.result[mode].v.card,renderer);
      const raw=d.result[mode].observations.filter(({s})=>s.step===k&&(s.age??0)===age);
      eq(raw.length,1);
      const [{s,b,r}]=raw,live=sha(b.live),projection=hash(s.draw.eyes);
      eq([s.draw.mode,s.frames[0].mode,r.i,r.game.steps,r.views,r.count,live,b.live.length,r.game.tablet],
        ['moving','live',s.index,k,2,s.frames[0].frame,s.frames[0].rgb,3*width*eye,false]);
      const {left,right,pixels}=headings[j];
      let beam;
      if(mode==='sneak'){
        const q=analysis.rows.find(x=>x.age===age),fresh=kind==='trial';
        eq([r.phase,r.game.phase,r.game.hidden,r.caught.black,r.caught.who,r.catch.steps],
          ['caught','entering',16,false,'statue',age]);
        eq([r.count,projection,live,r.torch.on,r.caught.beam,r.veil.dark],
          [fresh?q.frame:q.stockFrame,q.lens,fresh?q.live:q.stock,q.beam,q.beam,0]);
        assert(b.live.equals(b.held)&&b.held.equals(b.again));
        beam=q.beam;
      }else{
        const old=stock.result[mode].observations.find(({s:o})=>o.index===s.index);
        eq(old.s,s);assert(b.live.equals(old.b.live));
        eq([kind,mode,r.veil.dark,r.caught],[ 'trial','beam',0,null]);
        if(!age){
          eq([r.phase,r.game.phase,r.player.hidden,r.game.torch,r.t],
            ['night',k===39121?'hidden':'free',k===39121?'H17':null,k!==39121,parseFloat(right)]);
        }else eq([r.phase,r.result.win,r.result.jobsFixed,age],['dawn',true,3,180]);
        beam=r.game.torch;
      }
      rows.push(Buffer.concat([pixels,b.live]));
      used.push({mode,k,age,kind,frame:r.count,visit:d.store.records[mode],live,projection,
        beam,veil:r.veil.dark,y:band+j*rh,left,right});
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
