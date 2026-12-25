// R676. Full-sized moving frames from each direction of the comparison.
// The only added pixels are in the caption band above each pair of eyes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {open} from './casket-run.mjs';
import {text,missed} from './casket-live.mjs';
import {game,manifest,delivery} from './casket-id.mjs';
import {game as prior} from './chiller-id.mjs';
const eq=assert.deepStrictEqual,w='out/work/',rd=fs.readFileSync;
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
  ...['Both margins cross the edge','Right eye at the edge','First letters cut off'].map((left,i)=>{
    const k=missed[i],description=['Turning to the sarcophagus','Left edge of the sarcophagus instruction','Clipped words at the sarcophagus'][i];
    return [1384+i,description+' before and during the VR test',[
      ['old',k,left,'Before'],
      ['fresh',k,'Same turn, same text size','Earlier recenter']]];
  }),
  [1387,'Left hand pulling 199 and 201 mm and the view from the sarcophagus in emulated VR',[
    ['fresh',37876,'Left hand at 199 mm','Still outside'],
    ['fresh',37877,'Left hand at 201 mm','Entry requested'],
    ['fresh',38146,'Looking out from cover','Flashlight off']]]
];
async function run(){
  const dest=w+'proof433',mode='veil';
  const [op,...rest]=process.argv.slice(2);eq(rest,[]);
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const files=new Map(),pictures=[],seen=new Set();
  sharp.cache(false);sharp.concurrency(1);
  const proof=JSON.parse(rd(w+'pixels523.json')),cache={old:open('old'),fresh:open('fresh')};
  const fresh=cache.fresh.visits.veil,old=cache.old.visits.veil;
  eq([old.summary.game,fresh.summary.game,fresh.summary.tree,fresh.summary.manifest],
    [prior,game,delivery.expectedTree,manifest]);
  eq([old.version,old.card,old.commands,old.beats],[fresh.version,fresh.card,fresh.commands,fresh.beats]);
  assert(old.card.includes('SwiftShader'));
  for(const [n,title,items] of spec){
    const used=[],blocks=[];
    for(const [side,k,left,right] of items){
      const {record,visits,layers,digest}=cache[side],v=visits[mode];
      eq([digest,v.device,v.eye,v.first.night,v.first.seed],[proof[side].record,'Meta Quest 3',640,1,12]);
      const shots=v.shots.filter(s=>s.step===k&&!(s.age??0));
      const audit=proof[side].views.filter(q=>q.m===mode&&q.k===k&&!q.age);
      eq([shots.length,audit.length],[1,1]);
      const [s]=shots,[q]=audit,r=v.log[s.index],f=s.frames[0],hidden=k===38146;
      eq([q.live,r.game.steps,r.clock,r.views,f.frame,f.mode,f.copy,s.draw.mode],
        [f.rgb,k,s.clock,2,r.count,'live',null,'moving']);
      eq([r.phase,r.player.room,r.player.hidden,r.game.torch,r.game.tablet,r.tablet,r.game.phase,r.veil.dark],
        ['night','antiq',hidden?'H17':null,!hidden,false,false,hidden?'hidden':'free',0]);
      if(!hidden)eq([q.prompt,r.prompt,s.letters.width,s.letters.height],[text,text,1024,256]);
      if(missed.includes(k)){
        eq([q.letters,q.lens],[sha(s.letters.png),proof.old.views.find(o=>o.k===k).lens]);
        assert(proof.changes.includes(k));
      }else if(!hidden){
        const start=v.log.find(row=>row.game.steps===37852);
        eq(Math.round(1000*(start.grasp.grip[2]-r.grasp.grip[2])),k===37876?199:201);
        eq([r.cur.held,r.intent.use,r.cur.spent],[true,k===37877,k===37877]);
      }else assert(r.prompt.endsWith('get out'));
      const b=await layers(mode,s),out=b.live;
      eq([sha(out),out.length],[q.live,width*640*channels]);
      assert(out.equals(b.held)&&out.equals(b.again));
      assert(!seen.has(f.rgb));seen.add(f.rgb);
      used.push({side,visit:record.entries[mode+'/visit.json.gz'][1],mode,step:k,age:0,layer:'live',
        eye:v.eye,source:f.image.webp,game:v.summary.game,live:f.rgb,rgb:f.rgb,frame:f.frame,
        display:sha(out),left,right,crop:'whole',scale:1,onGPU:false,y:band+blocks.length*heightPerRow});
      blocks.push(Buffer.concat([heading(left,right,side==='old'),out]));
    }
    const height=blocks.length*heightPerRow;assert(height<=config.pictureMaxHeight);
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(blocks);eq(master.length,width*height*channels);
    const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(b).removeAlpha().raw().toBuffer();
    const metric=blocks.map((v,i)=>{
      const a=rgb.subarray(v.length*i,v.length*(i+1));let sum=0;
      for(let j=0;j<a.length;j++)sum+=Math.abs(v[j]-a[j]);
      const mean=+(sum/v.length).toFixed(5);assert(mean<8);
      return {y:i*heightPerRow,rgb:sha(a),mean};
    });
    files.set(name,b);pictures.push({name,n,width,height,used,bytes:b.length,master:sha(master),rgb:sha(rgb),sha:sha(b),metric});
    console.log(name,b.length,sha(b));
  }
  eq(seen.size,9);
  const record={game,tree:fresh.summary.tree,manifest,render:'software',software:true,
    prior,index:cache.fresh.digest,original:cache.old.digest,renderer:fresh.card,band,quality,pictures};
  const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');files.set('record.json',serial);
  if(op==='write'){
    const s=fs.statfsSync('.');
    assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((t,b)=>t+b.length+4096,8192));
    fs.mkdirSync(dest);
    for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
  }
  for(const [name,b] of files)assert(rd(join(dest,name)).equals(b),name);
  eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
  console.log('record.json',op,sha(serial));
}
await run();
