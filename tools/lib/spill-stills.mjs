// R673–674. Only unaltered moving frames. Validate the specific events
// before captioning. Every sheet keeps both 640 px eyes intact.
// Recreate with node tools/lib/spill-stills.mjs write, then read.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
const eq=assert.deepStrictEqual,w='out/work',rd=fs.readFileSync;
const render='software',pin=JSON.parse(rd(w+'/trial519.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);

export async function sheets({job,status,prefix,spec,validate,check,visits=6}){
  const dest=w+'/proof'+status;
  const [op,...rest]=process.argv.slice(2);eq(rest,[]);
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const files=new Map(),pictures=[],seen=new Set(),cache=new Map();
  sharp.cache(false);sharp.concurrency(1);
  const proof=JSON.parse(rd(w+'/pixels'+job+'.json')),root=w+'/'+prefix+job+'-cpu/';
  const bytes=rd(root+'index.json'),index=JSON.parse(bytes);
  eq([index.software,proof.software,index.game,index.passes.length,sha(bytes),index.renderer],
     [true,true,pin.game,visits,proof.index,proof.renderer]);
  assert(!proof.receipt&&!index.test&&index.renderer.includes('SwiftShader'));
  validate(proof);
  for(const [n,title,items] of spec){
    const used=[],blocks=[];
    for(const [mode,k,age,left,right] of items){
      const build=pin;
      const dir=root+mode,layer='live',id=dir+' '+k+' '+age;
      if(!cache.has(dir)){
        const b=rd(dir+'/visit.json.gz'),visit=sha(b),v=JSON.parse(gunzipSync(b));
        eq(v.summary,build);eq(index.entries[mode+'/visit.json.gz'],[b.length,visit]);
        eq([v.mode,v.eye,v.device,v.card,v.version],[mode,640,'Meta Quest 3',index.renderer,index.browser]);
        cache.set(dir,{visit,v});
      }
      const {visit,v}=cache.get(dir);
      const shots=v.shots.filter(t=>t.step===k&&(t.age??0)===age);
      assert(!seen.has(id));seen.add(id);
      const audit=proof.views.filter(x=>x.m===mode&&x.k===k&&x.age===age);
      eq([shots.length,audit.length],[1,1],id);
      const [q]=audit,[s]=shots,row=v.log[s.index],f=s.frames[0];
      eq([row.game.steps,s.clock,f.frame,row.views,s.draw.mode,f.mode,f.copy],
         [k,row.clock,row.count,2,'moving',layer,null]);
      check({mode,k,age,q,s,row,v,f});
      const images=await decode(s,v.eye,name=>{
        const bytes=rd(dir+'/'+name);
        eq(index.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
        return bytes;
      });
      const out=images.live;
      eq([f.image.file,f.image.delta,f.rgb],['step-'+(k+age)+'-live.webp',false,sha(out)]);
      if(images.held){
        assert(images.again.equals(images.held));
        eq(!images.held.equals(out),job===521&&mode==='secure'&&k===36213);
      }else{
        eq([job,Object.keys(images)],[522,['live']]);
        assert(row.night===2||row.phase==='dawn'||row.phase==='title');
      }
      used.push({dir,visit,mode,step:k,age,layer,eye:v.eye,source:f.image.webp,game:build.game,
        live:f.rgb,rgb:f.rgb,frame:f.frame,draw:f.frame,display:sha(out),left,right,crop:'whole',
        scale:1,x0:[0,0],y0:0,onGPU:false,y:band+blocks.length*heightPerRow});
      blocks.push(Buffer.concat([heading(left,right,false),out]));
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
  eq(new Set(pictures.flatMap(p=>p.used.map(u=>u.rgb))).size,12);
  const {game,tree,manifest}=pin,record={game,tree,manifest,render,software:true,index:proof.index,
    renderer:index.renderer,band,quality,pictures};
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

const spec=[
  [1372,'Camera outage and the left grip exit from the boiler gap in emulated VR',[
    ['restore',17537,0,'Camera server down','Between the boilers'],
    ['restore',17611,0,'Sliding the edge with the left grip','Exit requested'],
    ['restore',17671,0,'First step back in the Plant room','294.5 s']]],
  [1373,'Listener stand-in closing in beside the mammoth on the delayed sprint in emulated VR',[
    ['later',19080,0,'Listener to the left of the mammoth','317.75 s'],
    ['later',19140,0,'Running into the Great Hall','At the right edge, 318.75 s'],
    ['later',19171,42,'The lunge on the delayed run','Caught at 319.5 s']]],
  [1374,'Quiet approach and the recorder repair with the left glove in emulated VR',[
    ['restore',20041,0,'Sneaking through the Great Hall','334 s'],
    ['restore',21981,0,'Holding Restart with the left finger','4 of 8 seconds'],
    ['restore',22216,0,'The recorder turns green','370.25 s']]],
  [1375,'Camera 2 after a shallow press and both restored feeds in emulated VR',[
    ['shallow',22403,0,'5 mm press: no picture','Camera 2 still offline'],
    ['restore',22356,0,'8 mm press: picture restored','Camera 1: Lobby'],
    ['restore',22403,0,'After switching cameras','Camera 2: Great Hall']]]
];
function validate(proof){
  eq([proof.totals.shots,proof.totals.packets,proof.totals.drift],[58,4023,0]);
  eq(proof.stats.map(x=>x.mode),['probe','sprint','later','shallow','restore','walk']);
  eq(proof.pairs.pressure.map(p=>[p[0],p[2]]),[['shallow',0],['restore',8]]);
}
function check({mode,k,age,q,s,row,v,f}){
  const caught=age>0,inside=k<17671,cover=inside?'hidden':'free';
  const up=k===17537||k>=22356,done=mode==='restore'&&k>=22216;
  const room=k<=17671?'plant':k===19080?'antiq':k<21701?'hall':'office';
  eq([row.phase,row.game.tablet,row.game.phase,f.rgb,v.first.night,v.first.seed],
     [caught?'caught':'night',up,cover,q.live,1,12]);
  eq([row.game.torch,row.player.room,row.player.hidden,q.black,row.t,row.veil.dark],
     [false,room,inside?'H7':null,false,Math.floor((k-1)/15)/4,0]);
  assert(q.range.every(e=>e.lit>0));
  eq([row.alerts[0].fixedAt,row.alerts[1].code,row.alerts[1].fixedAt,row.outage,s.draw.drawn],
     [116.75,'J11',done?370.25:-1,!done,up]);
  if(inside)eq(row.cur.code,'H7');
  if(k===17611)eq(q.edge,[151,150,true,true,4,true]);
  if(k===17671)eq([row.game.x,row.game.z],[53.6,3.5]);
  if(k===19080||k===19140){
    eq([q.mode,q.pace],['hunt',k===19080?'still':'run']);
    eq(q.eyes.map(e=>e.seen.headStrong),k===19080?[82,86]:[859,1143]);
    assert(q.eyes.every(e=>e.grid.clears===(k===19140)));
  }
  if(k===20041)eq([q.mode,q.pace],['patrol','sneak']);
  if(caught){
    eq([row.catch.steps,row.caught.who,row.caught.black,q.prompt],[age,'listener',false,null]);
    eq([v.interruption.step,q.t],[k,mode==='sprint'?313.75:319.5]);
    assert(q.eyes.every(e=>e.seen.headStrong>0&&e.grid.clears));
  }
  if(k===21981)eq([Math.round(q.travel),q.down,q.use,q.worked],[8,0,true,4]);
  if(k===22216)eq([q.signal,q.worked,q.prompt],['#30d060',8,null]);
  if(up){
    eq([q.face,q.cam+1,q.strip[1]],[done?'picture':'card',k===22403?2:1,
      done?'Nothing broken right now.':'Broken: Cameras (Security office)']);
    eq(q.strip,row.tabletWords.lines);
    assert(q.eyes.every(e=>e.face.parts[0].visible>0&&e.strip.parts[1].bright>0));
    if(k===22403)eq([q.strip[0],q.worked],['3:06 AM    Camera 2 of 9: Great Hall',done?8:0]);
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  await sheets({job:520,status:430,prefix:'spill',spec,validate,check});
