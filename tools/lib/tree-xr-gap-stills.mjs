// R568. No redraw or enhancement. Three full pairs with separate captions.
// node tools/lib/tree-xr-gap-stills.mjs OLD NEW write|read OUT
import fs from 'node:fs';
import {resolve,join,dirname,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {load} from './tree-xr-gap-live.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {heading} from './second-xr-stills.mjs';

const eq=assert.deepEqual,read=fs.readFileSync;
const games=['15b5f9892f469546638dbfee107a8e7b3bfb232f','508d5ce01f6937d57ec4cc018c102684fd459fd2'];
const title='Recorder tracking loss before and after the fix and a pause halfway in emulated VR';
const specs=[
  ['old hover','Before: hovering 30 mm clear','0.25 s credited',true],
  ['new hover','Now: the same hover','No time credited',false],
  ['new missing','Now: tracking lost halfway','4.0 s kept',false]
];
function regular(file){
  eq(fs.realpathSync(file),resolve(file));const s=fs.lstatSync(file);
  assert(s.isFile()&&!s.isSymbolicLink());return read(file);
}
export async function print(dirs,op,folder){
  eq(dirs.length,2);assert(['write','read'].includes(op));
  const {status:cfg}=JSON.parse(read('config/showcase.json'));
  const quality=cfg.jpgQuality,n=1057,width=1280,h=640,band=60,channels=3,height=3*(h+band);
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  const dest=resolve(folder),root=resolve('out/work');
  eq(dirname(dest),root);eq(fs.realpathSync(root),root);
  if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';eq(name,basename(name));
  const data=dirs.map((d,i)=>load(d,games[i])),[a,b]=data.map(t=>t.v);
  eq([a.commands,a.eye,a.version,a.card],[b.commands,h,b.version,b.card]);eq(b.eye,h);
  const items=[],parts=[],rgbSet=new Set();
  sharp.cache(false);sharp.concurrency(1);
  for(const [j,spec] of specs.entries()){
    const [tag,left,right,warn]=spec,[which,label]=tag.split(' ');
    const k=which==='old'?0:1,v=data[k].v;
    const expected=j===2?980:963;
    const hits=v.shots.filter(q=>q.label===label);eq(hits.length,1);
    const [s]=hits,[f]=s.frames,x=v.log[expected],prior=v.log[expected-1],q=x.recorder.parts[0];
    eq([s.index,s.frames.length,f.frame,s.clock,s.step,f.glError,f.refresh,f.mask],
      [expected,1,x.count,x.clock,x.game.steps,0,false,false]);
    eq([x.tracking,x.controls.left,x.controls.right,x.grasp.tip],
      [{gap:true,grip:1,ray:1,masked:1},prior.controls.left,prior.controls.right,a.log[expected].grasp.tip]);
    eq([x.controls,b.log[expected].controls],[a.log[expected].controls,a.log[expected].controls]);
    eq([q.body,x.alerts[2].code,x.recorder.pressed,x.player.fixing,x.out,x.torch.on],
      ['recorder_restart@J11','J11',k?-1:0,k?null:'J11',true,true]);
    const worked=x.alerts[2].worked;
    eq([worked,prior.alerts[2].worked],[j===0?.25:j===1?0:4,j===2?4:0]);
    eq(+prior.recorder.parts[0].fromRest.toFixed(6),j===2?.008:-.03);
    eq(q.fromRest===null?null:+q.fromRest.toFixed(6),k?null:.011001);
    eq(x.lines,['Hold the recorder button until the timer ends ('+(8-worked).toFixed(1)+' s)']);
    eq(x.inside.map(e=>e.ahead&&e.whole),[true,true]);
    const [rgb]=await unpack(s,t=>regular(join(dirs[k],t)),h);
    assert(!rgbSet.has(sha(rgb)));rgbSet.add(sha(rgb));
    const block=Buffer.concat([heading(left,right,warn),rgb]);
    eq(block.length,(h+band)*width*channels);parts.push(block);
    items.push({spec,step:s.step,t:x.t,worked,visit:data[k].visit,webp:f.image.webp,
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
  const pictures=[{n,name,width,height,items,master:sha(master),sha:sha(bfr),bytes:bfr.length,rgb:sha(rgb),metric}];
  const serial=Buffer.from(JSON.stringify({games,visits:data.map(x=>x.visit),quality,band,pictures},null,2)+'\n');
  if(op==='write'){
    const s=fs.statfsSync('.');
    assert(s.bavail*s.bsize>2101248*1024+bfr.length+serial.length+16384);
    fs.mkdirSync(dest);for(const [key,bytes] of [[name,bfr],['record.json',serial]])
      fs.writeFileSync(join(dest,key),bytes,{flag:'wx',flush:true});
  }
  eq(fs.readdirSync(dest).sort(),[name,'record.json'].sort());
  eq(regular(join(dest,name)).equals(bfr),true);eq(regular(join(dest,'record.json')).equals(serial),true);
  console.log(n,name,sha(bfr),bfr.length);console.log('record.json',op,sha(serial));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,4);await print(args.slice(0,2),args[2],args[3]);
}
