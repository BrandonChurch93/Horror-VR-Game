// R679. Never replace the moving camera exposure with a later diagnostic.
// The only added pixels are in the caption band above each pair of eyes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {open} from './lockstep-run.mjs';
import {game,manifest} from './casket-id.mjs';
const eq=assert.deepStrictEqual,w='out/work/',rd=fs.readFileSync;
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const set=(side,k,text,label=null)=>[side,k,text,label];
const live=(k,text,label)=>set('game',k,text,label);
function sheets(paired){
  const arms=paired?[
    [1396,'First lift of Camera 2 during the key turn before and during the VR trial',[
      live(36057,'Press X without letting go','Installed game'),
      set('trial',36057,'Same left grip and X press','Trial B')]],
    [1397,'Camera 2 and key timer before and during the VR placement test',[
      live(36091,'Tablet raised','Installed game'),
      set('trial',36091,'Same wrist turn','Trial B')]],
    [1398,'Case instruction as the tablet drops before and during the VR trial',[
      live(36092,'Press X to lower the tablet','Installed game'),
      set('trial',36092,'Same step down','Trial B')]]
  ]:[
    [1396,'Left grip on the key and Camera 2 rising in both emulated eyes',[
      live(36056,'Keep turning the key'),
      live(36057,'Press X with the grip closed'),
      live(36061,'Camera 2 rises into view')]],
    [1397,'Key countdown and repair list on Camera 2 in emulated VR',[
      live(36066,'The open case alert'),
      live(36076,'The key is still turning'),
      live(36091,'Last view before lowering')]],
    [1398,'Second X press and the tablet lowering in both emulated eyes',[
      live(36092,'Press X again'),
      live(36096,'The tablet drops'),
      live(36108,'The tablet is down')]]
  ];
  const side=paired?'trial':'game';
  return arms.concat([[1399,'Last key turn, green signal and clear repair list in emulated VR',[
    set(side,36135,'Last turn of the key'),
    set(side,36136,'Open the left glove','Green light'),
    set(side,36213,'Check Camera 2 again','Nothing broken')]]]);
}
async function run(){
  const dest=w+'proof436',mode='secure';
  const [op,selection,...rest]=process.argv.slice(2);eq(rest,[]);
  assert(['write','read'].includes(op)&&['game','paired'].includes(selection));
  const paired=selection==='paired',spec=sheets(paired);
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const files=new Map(),pictures=[],seen=new Set(),cache={},proof={};
  sharp.cache(false);sharp.concurrency(1);
  for(const side of paired?['game','trial']:['game']){
    const a=await open(side);cache[side]=a;
    const doc=JSON.parse(rd(w+'lockstep526-'+side+'.eyes.json'));proof[side]=doc;
    eq([doc.record,a.visit.device,a.visit.eye,a.visit.first.night,a.visit.first.seed],
      [a.digest,'Meta Quest 3',640,1,12]);
  }
  const old=cache.game.visit;
  eq([old.summary.game,old.summary.manifest],[game,manifest]);assert(old.card.includes('SwiftShader'));
  if(paired){
    const v=cache.trial.visit;
    eq([v.version,v.card,v.commands,v.beats,v.program],[old.version,old.card,old.commands,old.beats,old.program]);
    assert(v.summary.js!==old.summary.js);
  }
  for(const [n,title,items] of spec){
    const used=[],blocks=[];
    for(const [side,k,caption,label] of items){
      const {record,visit:v,images}=cache[side],shots=v.shots.filter(s=>s.step===k);
      const audit=proof[side].views.filter(q=>q.k===k);
      eq([shots.length,audit.length],[1,1]);
      const [s]=shots,[q]=audit,r=v.log[s.index],f=s.frames[0],done=k>36135;
      const active=k>=36057&&k<36092||k===36213,drawn=k>=36057&&k<=36107||k===36213;
      eq([q.live,r.game.steps,r.clock,r.views,f.frame,f.mode,f.copy,s.draw.mode],
        [f.rgb,k,s.clock,2,r.count,'live',null,'moving']);
      eq([r.phase,r.player.room,r.player.hidden,r.game.torch,r.game.tablet,r.game.phase,r.veil.dark,s.draw.drawn],
        ['night','antiq',null,k<36167,active,'free',0,drawn]);
      eq([r.cabinet.parts[1].held,q.prompt,q.led,r.alerts[2].fixedAt],
        [!done,r.prompt,r.lampCase.set,done?602.25:-1]);
      if(done)eq([r.prompt,q.led],[null,'#30d060']);
      else eq(q.prompt,'Turn the key until the light is green ('+(3-r.alerts[2].worked).toFixed(1)+' s)');
      if(drawn)eq(q.strip[1],done?'Nothing broken right now.':'Broken: Open case (Antiquities)');
      if(active)eq(r.tabletWords.camera,2);
      if([36057,36092].includes(k))eq(r.controls.left.buttons[4],1);
      const left=(paired&&n===1399?'Trial B: ':'')+caption;
      const right=label??((3-r.alerts[2].worked).toFixed(1)+' s left');
      const b=await images(s),out=b.live;
      eq([sha(out),out.length,sha(b.held)],[q.live,width*640*channels,q.held]);
      assert(b.held.equals(b.again));
      assert(!seen.has(f.rgb),'repeated frame '+k);seen.add(f.rgb);
      const warm=paired?side==='game':!done;
      used.push({side,visit:record.entries['visit.json.gz'][1],mode,step:k,age:0,layer:'live',
        eye:v.eye,source:f.png,game:v.summary.game,live:f.rgb,rgb:f.rgb,frame:f.frame,
        display:sha(out),left,right,warm,crop:'whole',scale:1,onGPU:false,y:band+blocks.length*heightPerRow});
      blocks.push(Buffer.concat([heading(left,right,warm),out]));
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
  eq(seen.size,paired?9:12);
  const record={game,tree:old.summary.tree,manifest,render:'software',software:true,selection,
    index:cache.trial?.digest??null,original:cache.game.digest,renderer:old.card,band,quality,pictures};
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
