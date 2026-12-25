// R678. Full-sized moving frames from each direction of the comparison.
// The only added pixels are in the caption band above each pair of eyes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {open} from './vitrine-run.mjs';
import {game,manifest,delivery} from './vitrine-id.mjs';
import {game as prior} from './casket-id.mjs';
const eq=assert.deepStrictEqual,w='out/work/',rd=fs.readFileSync;
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
  ...[35914,35986,36135].map((k,i)=>{
    const topic=['Approaching the open case','Swinging the case door shut','The last key countdown'][i];
    return [1392+i,topic+' before and during the VR placement test',[
      ['old',k,topic,'Installed game'],
      ['fresh',k,['Same approach','Same left grip','Same wrist turn'][i],'Trial A, tablet down']]];
  }),
  [1395,'Releasing the case door and taking the key with the left glove in emulated VR',[
    ['fresh',36033,'Let go of the door','Trial A, 1.5 s left'],
    ['fresh',36046,'Take the key with a new squeeze','Trial A, 1.5 s left'],
    ['fresh',36136,'Green light after the turn','Trial A, repair complete']]]
];
async function run(){
  const dest=w+'proof435',mode='secure';
  const [op,...rest]=process.argv.slice(2);eq(rest,[]);
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const files=new Map(),pictures=[],seen=new Set();
  sharp.cache(false);sharp.concurrency(1);
  const proof=Object.fromEntries(['old','fresh'].map(k=>[k,JSON.parse(rd(w+'vitrine525-'+k+'.eyes.json'))])),cache={old:open('old'),fresh:open('fresh')};
  const fresh=cache.fresh.visits.secure,old=cache.old.visits.secure;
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
      const [s]=shots,[q]=audit,r=v.log[s.index],f=s.frames[0],done=k===36136;
      eq([q.live,r.game.steps,r.clock,r.views,f.frame,f.mode,f.copy,s.draw.mode],
        [f.rgb,k,s.clock,2,r.count,'live',null,'moving']);
      eq([r.phase,r.player.room,r.player.hidden,r.game.torch,r.game.tablet,r.tablet,r.game.phase,r.veil.dark],
        ['night','antiq',null,true,false,false,'free',0]);
      eq([r.cabinet.parts.map(p=>p.held),q.prompt,q.led],
        [[k===35986,k===36046||k===36135],r.prompt,done?'#30d060':[35986,36046].includes(k)?'#400000':'#ff2a1a']);
      if(!done){
        eq([q.prompt,s.letters.width,s.letters.height,q.lens],
           [s.draw.prompt.join(' '),1024,256,proof.old.views.find(o=>o.k===k).lens]);
        const pair=proof.fresh.pair.recovered.find(([t])=>t===k);
        eq(pair,[k,...proof.old.views.find(o=>o.k===k).eyes.map(a=>a.door.lost)]);
        assert(pair[1]>0&&pair[2]>0);
        if(side==='fresh')for(const e of q.eyes)eq([e.words.out,e.door.lost,e.door.altered],[0,0,0]);
      }else{
        eq([r.prompt,q.fixed],[null,602.25]);for(const a of q.eyes)assert(a.lens.green&&a.tell.green);
      }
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
