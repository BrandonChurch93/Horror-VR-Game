// R571–572. Unedited stereo game frames with separate labels. The shirt
// is a test only and does not appear in either repair run.
// node tools/lib/tree-xr-split-stills.mjs OLD NEW AIMED FIXED write|read DEST SHIRT_REV
import fs from 'node:fs';
import {resolve,join,dirname,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {load,original} from './tree-xr-split-live.mjs';
import {readShirt} from './tree-xr-shirt.mjs';
import {heading} from './second-xr-stills.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {contrast} from './xr-booth-meter.mjs';

const eq=assert.deepEqual,read=fs.readFileSync;
const keys=['old','new','aim','still'];
const specs=[
  [1061,'Storage valve before and after a missed grip between steps in emulated VR',[
    ['new missing-at-take','Squeeze with tracking lost','No step yet',true],
    ['old back-closed','Before: grip returns closed','0.25 s credited',true],
    ['new back-closed','Now: grip returns closed','No time credited',false]]],
  [1062,'Halfway through the valve repair and back on the tablet after a fresh grip in emulated VR',[
    ['old tracked-closed','Before: hand returns farther round','3.5 s credited',true],
    ['new tracked-closed','Now: same hand position','3.0 s saved',false],
    ['new after-wheel','After a fresh grip and turn','No faults left',false]]],
  [1063,'Trial shirt on the Statue stand-in in the dark, in the beam and at the lunge in emulated VR',[
    ['aim approach','Shirt test: Lobby approach','Flashlight off',true],
    ['aim beam-on','Two inputs later','Flashlight on',false],
    ['still lunge','Separate run: fixed wrist','Statue lunges',true]]]
];
function regular(file){
  eq(fs.realpathSync(file),resolve(file));const s=fs.lstatSync(file);
  assert(s.isFile()&&!s.isSymbolicLink());return read(file);
}
function checkWheel(k,s,x,a){
  const expected={
    'missing-at-take':[225,125.75,true,0,false],
    'back-closed':[226,126,false,k?0:.25,!k],
    'tracked-closed':[242,129.25,false,k?3:3.5,!k],
    'after-wheel':[266,133.5,false,6,false]
  };
  eq([x.i,x.t,x.tracking.gap,x.wheel.work,x.wheel.left.held],expected[s.label]);
  eq([s.frames.length,x.controls,x.raw,x.head,x.rig,x.wheel.body,x.alerts[0].worked],
    [1,a.controls,a.raw,a.head,a.rig,'valve_wheel@J4',x.wheel.work]);
  if(x.wheel.work===6){
    eq([x.alerts[0].fixedAt,x.prompt,x.water,x.game.tablet,x.tabletWords.sheet,x.tabletWords.jobs],
      [132.25,null,[],true,'Nothing broken right now.',[]]);
  }else{
    eq([x.controls.left.buttons[1],x.wheel.broken,x.inside.map(q=>q.ahead&&q.whole)],[1,true,[true,true]]);
    eq(x.prompt,'Turn the wheel valve shut ('+(6-x.wheel.work).toFixed(1)+' s)');
    eq(x.wheel.use,x.wheel.left.held);
  }
}
export async function print(dirs,op,folder,shirt){
  const games=[original,'da59d968669581718a0afdad4e5338fae0230054',shirt,shirt];
  eq(dirs.length,4);assert(['write','read'].includes(op));
  const {status:cfg}=JSON.parse(read('config/showcase.json'));
  const quality=cfg.jpgQuality,width=1280,h=640,band=60,channels=3,height=3*(h+band);
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  const dest=resolve(folder),root=resolve('out/work');
  eq(dirname(dest),root);eq(fs.realpathSync(root),root);
  if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
  const data=dirs.map((d,i)=>i>=2?readShirt(d,i===2?'center':'fixed',shirt):load(d,games[i]));
  const [a,b,c,d]=data.map(t=>t.v);
  eq(a.commands,b.commands);
  for(const v of [a,b,c,d])eq([v.eye,v.version,v.card,v.device],[h,a.version,a.card,'Meta Quest 3']);
  eq([c.final.result.win,c.final.result.jobsFixed],[true,3]);
  eq([d.final.result.win,d.final.result.jobsFixed],[false,3]);
  const pictures=[],output=new Map(),used=new Set();
  sharp.cache(false);sharp.concurrency(1);
  for(const [n,title,list] of specs){
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';eq(name,basename(name));
    const items=[],parts=[];
    for(const spec of list){
      const [tag,left,right,warn]=spec,[which,label]=tag.split(' '),k=keys.indexOf(which);
      assert(!used.has(tag)&&k>=0);used.add(tag);
      const {v,visit}=data[k];
      const hits=v.shots.filter(q=>q.label===label);eq(hits.length,1);
      const [s]=hits,[f]=s.frames,x=v.log[s.index];
      eq([s.clock,s.step,f.glError,f.refresh,f.mask],[x.clock,x.game.steps,0,false,false]);
      eq(f.gl.map(g=>g.eye),['left','right']);assert(f.gl.every(g=>g.lit>0));
      const [rgb,without,again]=await unpack(s,t=>regular(join(dirs[k],t)),h);
      let extra;
      if(k<2){
        checkWheel(k,s,x,a.log[s.index]);extra={worked:x.wheel.work,held:x.wheel.left.held};
      }else{
        const light=label!=='approach',index={approach:878,'beam-on':880,lunge:1012}[label];
        eq([s.index,s.frames.length,f.torch.on,x.torch.on],[index,3,light,light]);
        assert(rgb.equals(again));eq(s.frames.map(t=>t.mask),[false,true,false]);
        extra={cells:contrast(rgb,without,h).map(q=>q.changed),light};
      }
      const block=Buffer.concat([heading(left,right,warn),rgb]);
      eq(block.length,(h+band)*width*channels);parts.push(block);
      items.push({spec,step:s.step,t:x.t,visit,webp:f.image.webp,...extra,
        rgb:sha(rgb),displayed:sha(rgb),master:sha(block)});
    }
    const master=Buffer.concat(parts);
    const bfr=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(bfr).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=parts.map((p,i)=>{
      const shown=rgb.subarray(i*p.length,(i+1)*p.length);
      let sum=0;for(let j=0;j<p.length;j++)sum+=Math.abs(p[j]-shown[j]);
      const mean=+(sum/p.length).toFixed(5);assert(mean<8);
      return {y:i*(h+band),height:h+band,rgb:sha(shown),mean};
    });
    pictures.push({n,name,width,height,items,master:sha(master),sha:sha(bfr),bytes:bfr.length,rgb:sha(rgb),metric});
    output.set(name,bfr);
  }
  const serial=Buffer.from(JSON.stringify({games,visits:data.map(x=>x.visit),quality,band,pictures},null,2)+'\n');
  output.set('record.json',serial);eq(output.size,4);
  if(op==='write'){
    const s=fs.statfsSync('.');
    assert(s.bavail*s.bsize>2101248*1024+[...output.values()].reduce((t,b)=>t+b.length+8192,0));
    fs.mkdirSync(dest);for(const [key,bytes] of output)
      fs.writeFileSync(join(dest,key),bytes,{flag:'wx',flush:true});
  }
  eq(fs.readdirSync(dest).sort(),[...output.keys()].sort());
  for(const [k,v] of output)assert(regular(join(dest,k)).equals(v));
  for(const p of pictures)console.log(p.n,p.name,p.sha,p.bytes);
  console.log('record.json',op,sha(serial));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,7);await print(args.slice(0,4),args[4],args[5],args[6]);
}
