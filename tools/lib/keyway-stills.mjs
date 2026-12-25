// R681. The BEFORE views come from the old installed game. The other
// rows are from the actually played B program, not a new headset run.
// Accept only after checking the merged code and both site manifests.
// No extra light, held redraw, interpolation or replacement camera frame.
import {gunzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {open as endings} from './casket-run.mjs';
import {game as installed,current,recorded,match,delivery} from './keyway-id.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {open} from './lockstep-run.mjs';
import {game,manifest} from './casket-id.mjs';
import {game as alternate,manifest as trialManifest} from './lockstep-id.mjs';
const eq=assert.deepStrictEqual,w='out/work/',rd=fs.readFileSync;
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
  [1404,'Camera buttons as the tablet rises before and after the VR fix at 4x',[
    ['game',36061,'Camera 2 rising at 4x','Before'],
    ['trial',36061,'Camera 2 rising at 4x','Now']]],
  [1405,'One second left on the key with Camera 2 up in emulated VR',[
    ['game',36076,'One second left on the key','Before'],
    ['trial',36076,'One second left on the key','Now']]],
  [1406,'Countdown below the tablet as it drops out of both emulated eyes',[
    ['trial',36093,'Lowering the tablet'],
    ['trial',36107,'Last view of the tablet'],
    ['trial',36108,'Turning the key with the tablet down']]],
  [1407,'Statue catch on the sprint and the flashlight escape to dawn in emulated VR',[
    ['dash',36406,'Sprint: the Statue catches the guard','5:03 AM',22],
    ['veil',37170,'Second run: flashlight on the Statue','5:09 AM',0],
    ['veil',43186,'Second run: the front doors at dawn','6:00 AM',90]]]
];
const visits={
  dash:'97be64a5f9a7f45032bed11e16dba463ac1fa5b84d5b7f11085122929eab40ba',
  veil:'dcba1cf716c46dd2133cb7a055740488c8afc459b21a9f479cf0212dccc07bca'
};
function collection(){
  // R680 captured each ending on B and verified every frame against
  // R676. Images whose RGB was identical were stored only once.
  const common=endings('fresh','1976df75835da260f5b3861f00a27c0581b487a0786b2744cb9a7a8e810ab5b5');
  const rows={};
  for(const [id,seal] of Object.entries(visits)){
    const data=gunzipSync(rd(w+'clearance527-'+id+'/observed.json.gz'));eq(sha(data),seal);
    const v=JSON.parse(data),u=common.visits[id],h=v.interruption.result;
    eq([v.summary,v.mode,v.eye,v.device,v.card,v.first.seed,v.first.night],[recorded,id,640,'Meta Quest 3',u.card,12,1]);
    eq([v.commands,v.program,v.beats,v.nextBeats],[u.commands,u.program,u.beats,u.nextBeats]);
    eq([h.win,h.jobsFixed,h.caughtBy,h.hides],id==='dash'?[false,3,'statue',3]:[true,3,null,4]);
    rows[id]=v;
  }
  return async function ending(id,step,age){
    const v=rows[id],a=common.visits[id];
    const which=v.shots.map((s,i)=>s.step===step&&(s.age??0)===age?i:-1).filter(i=>i!==-1);
    eq(which.length,1);
    const [i]=which,s=v.shots[i],s0=a.shots[i],r=v.log[s.index],f=s.frames[0];
    eq([s.step,s.age,s.index],[s0.step,s0.age,s0.index]);
    eq([r.views,r.count,r.clock,r.game.steps,r.game.tablet,r.veil.dark,r.player.room,f.mode,f.copy,s.draw.mode],
       [2,f.frame,s.clock,step,false,0,'antiq','live',null,'moving']);
    eq([r.phase,r.player.hidden,r.game.torch],id==='dash'?['caught',null,false]:
      age?['dawn','H17',false]:['night',null,true]);
    eq(r.alerts.map(x=>x.fixedAt),[116.75,343.5,602.25]);
    const {live}=await common.layers(id,s0);
    eq([sha(live),s0.frames[0].rgb,f.image.webp],[f.rgb,f.rgb,s0.frames[0].image.webp]);
    return {out:live,visit:visits[id],frame:f.frame,game:v.summary.game,source:f.image.webp};
  };
}
function detail(out,q){
  const pixels=Buffer.alloc(out.length),crop=[[300,140,160,160],[272,140,160,160]];
  for(const [eye,[x,y,w,h]] of crop.entries()){
    for(const face of ['picture','tiles','strip']){
      const [a,b,c,d]=q.eyes[eye][face].box;
      assert(x<=a&&y<=b&&x+w>=c&&y+h>=d,face);
    }
    for(let j=0;j<640;j++)for(let i=0;i<640;i++){
      const a=3*((y+(j>>2))*width+640*eye+x+(i>>2)),b=3*(j*width+640*eye+i);
      pixels[b]=out[a];pixels[b+1]=out[a+1];pixels[b+2]=out[a+2];
    }
  }
  return {pixels,crop,scale:4};
}
async function run(){
  const dest=w+'proof438',mode='secure';
  const [op,selection,...rest]=process.argv.slice(2);eq(rest,[]);
  assert(['write','read'].includes(op)&&selection==='equivalent');
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const files=new Map(),pictures=[],seen=new Set(),cache={},proof={};
  sharp.cache(false);sharp.concurrency(1);
  for(const side of ['game','trial']){
    const a=await open(side);cache[side]=a;
    const doc=JSON.parse(rd(w+'lockstep526-'+side+'.eyes.json'));proof[side]=doc;
    eq([doc.record,a.visit.device,a.visit.eye,a.visit.first.night,a.visit.first.seed],
      [a.digest,'Meta Quest 3',640,1,12]);
  }
  const old=cache.game.visit;
  eq([old.summary.game,old.summary.manifest],[game,manifest]);assert(old.card.includes('SwiftShader'));
  {
    const v=cache.trial.visit;
    eq([v.version,v.card,v.commands,v.beats,v.program],[old.version,old.card,old.commands,old.beats,old.program]);
    eq([v.summary.game,v.summary.manifest],[alternate,trialManifest]);
    assert(v.summary.js!==old.summary.js);
    eq(cache.game.digest,'b5ff32554e72685f79d679294274f1e40896a4d44aca83ee35ee51a5e55339e0');
  }
  const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
  eq(git('rev-parse',installed+'^{tree}'),delivery.expectedTree);
  eq(git('diff','--name-only',installed,'--','src','public','config','data','index.html','vite.config.js'),'');
  eq(JSON.parse(rd(w+'trial528.package')),current);
  eq([cache.trial.visit.summary,cache.trial.digest],[recorded,'007e7fc4d65feb035b618c1e7aefba7b4483d27e332d0b56fa1e5d0c24c91f2b']);
  const fromEnding=collection();
  for(const [n,title,items] of spec){
    const used=[],blocks=[];
    for(const [side,k,caption,label,age=0] of items){
      let item;
      if(Object.hasOwn(visits,side)){
        item=await fromEnding(side,k,age);
      }else{
        const {record,visit:v,images}=cache[side],shots=v.shots.filter(s=>s.step===k);
        const audit=proof[side].views.filter(q=>q.k===k);
        eq([shots.length,audit.length],[1,1]);
        const [s]=shots,[q]=audit,r=v.log[s.index],f=s.frames[0];
        const active=k<36092,drawn=k<=36107;
        eq([q.live,r.game.steps,r.clock,r.views,f.frame,f.mode,f.copy,s.draw.mode],
          [f.rgb,k,s.clock,2,r.count,'live',null,'moving']);
        eq([r.phase,r.player.room,r.player.hidden,r.game.torch,r.game.tablet,r.game.phase,r.veil.dark,s.draw.drawn],
          ['night','antiq',null,true,active,'free',0,drawn]);
        eq([r.cabinet.parts[1].held,q.prompt,q.led,r.alerts[2].fixedAt],[true,r.prompt,r.lampCase.set,-1]);
        const time=(3-r.alerts[2].worked).toFixed(1)+' s';
        eq(q.prompt,'Turn the key until the light is green ('+time+')');
        if(drawn)eq(q.strip[1],'Broken: Open case (Antiquities)');
        if(active)eq(r.tabletWords.camera,2);
        const b=await images(s);
        eq([sha(b.live),sha(b.held)],[q.live,q.held]);assert(b.held.equals(b.again));
        item={out:b.live,visit:record.entries['visit.json.gz'][1],frame:f.frame,game:v.summary.game,source:f.png,q,time};
      }
      const {out,visit,frame,game:sourceGame,source,q,time}=item;
      const live=sha(out),warm=side==='game'||side==='dash',left=caption,right=label??time+' left';
      eq(out.length,width*640*channels);assert(!seen.has(live));seen.add(live);
      const {pixels,crop,scale}=n===1404?detail(out,q):{pixels:out,crop:'whole',scale:1};
      used.push({side,visit,mode:q?mode:side,step:k,age,layer:'live',eye:640,source,game:sourceGame,live,rgb:live,frame,
        display:sha(pixels),left,right,warm,crop,scale,onGPU:false,y:band+blocks.length*heightPerRow});
      blocks.push(Buffer.concat([heading(left,right,warm),pixels]));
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
  eq(seen.size,10);
  const record={game:installed,tree:current.tree,manifest:current.manifest,match,visits,render:'software',software:true,selection,
    index:cache.trial.digest,original:cache.game.digest,renderer:old.card,band,quality,pictures};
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
