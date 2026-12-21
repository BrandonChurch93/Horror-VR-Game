// R539–541. The original two eyes at their original exposure. Only the
// strips above the eyes are added. Never take a mesh-off control as a still.
// node tools/lib/storage-cover-stills.mjs write|check REPORT NEWDIR LAMP-RUN LAMP-SNEAK EAR-RUN EAR-SNEAK
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,lstatSync,statfsSync,realpathSync} from 'node:fs';
import {resolve,dirname,basename,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {open,pixels} from './storage-cover-check.mjs';
import {game,tree} from './storage-cover-plan.mjs';
import {heading} from './second-xr-stills.mjs';
import {sha} from './locker-night.mjs';

const eq=assert.deepEqual,width=1280,eye=640,band=60,height=(band+eye)*3;
export const layout=[
  [1020,'Sprinting to cover and watching the Lamplighter pass in emulated VR',[
    ['green','Storage valve repaired','Green signal',false],
    ['last-free','After the sprint','Left grip to hide',false],
    ['step-7200','Looking out from cover','Lamplighter on patrol',true]]],
  [1021,'The Lamplighter catching the guard on the quiet approach in emulated VR',[
    ['step-6570','Same repair, quieter steps','Spotted at 109.25 s',true],
    ['step-6600','The Lamplighter closes in','Flashlight off',true],
    ['lunge-18','Caught before reaching cover','Lamplighter stand-in',true]]],
  [1022,'Hiding prompt and the Listener catch during a sprint in emulated VR',[
    ['step-7890','Running toward cover','Hide prompt',false],
    ['lunge-10','Caught before the squeeze','Listener in view',true],
    ['lunge-18','The lunge','Listener stand-in',true]]],
  [1023,'Sneaking past the Listener and stepping back out of hiding in emulated VR',[
    ['last-free','Quiet approach','Left grip to hide',false],
    ['held','Still inside after four seconds','Grip held shut',false],
    ['out','Back in Storage','Release and squeeze again',false]]]
];

export async function plates(op,report,out,dirs){
  assert(['write','check'].includes(op));eq(dirs.length,4);
  eq(realpathSync(report),resolve(report));eq(dirname(resolve(out)),realpathSync('out/work'));
  const audit=read(report),a=JSON.parse(audit);
  eq([a.game,a.tree],[game,tree]);
  eq(a.results.map(r=>[r.seed,r.name,r.pace,r.contact?.who??null,r.cover?.hidden??null]),
    [[2,'lamp','run',null,112.25],[2,'lamp','sneak','lamp',null],
      [666,'listener','run','listener',null],[666,'listener','sneak',null,144.5]]);
  const cfg=JSON.parse(read('config/showcase.json')).status,quality=cfg.jpgQuality;
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  assert(layout.length>=cfg.attachments[0]&&layout.length<=cfg.attachments[1]);
  sharp.cache(false);sharp.concurrency(1);
  const make=op==='write',all=new Map(),pictures=[];
  for(const [i,dir] of dirs.entries()){
    const {id,v}=open(dir),r=a.results[i];
    eq([id,v.summary.game,v.completed,v.errors],[r.id,game,true,[]]);
    const [n,what,rows]=layout[i],used=[],stack=[];
    const name='Horror VR Game - '+n+' - '+what+' - '+width+'x'+height+'.jpg';
    eq(name,basename(name));
    let last=-1;
    for(const [j,[tag,left,right,alarm]] of rows.entries()){
      const s=v.shots.find(f=>f.label===tag),f=r.frames.find(x=>x.label===tag);
      assert(s&&f&&s.clock>last);last=s.clock;
      const q=v.history.packets[s.index],frame=s.frames[0];
      eq([f.index,f.clock,f.step,f.t,f.rgb,frame.mask],[s.index,s.clock,s.step,q.t,frame.image.rgb,false]);
      const [raw]=await pixels(dir,s);
      eq([raw.length,sha(raw)],[width*eye*3,f.rgb]);
      if(i===0&&j===2){eq([q.actor.mode,q.game.phase],['patrol','hidden']);assert(f.pixels.every(x=>x>0));}
      if(i===1&&j===0)eq([q.t,q.actor.sees],[109.25,true]);
      if(i===2&&!j)assert(q.prompt?.includes('hide in here')&&q.way.pulses===0);
      if(tag.startsWith('lunge-'))eq([q.phase,q.catch.steps],['caught',+tag.slice(6)]);
      if(tag==='held')eq([q.clock,q.game.phase,q.way.pulses],[r.cover.exit.still,'hidden',1]);
      if(tag==='out')eq([q.clock,q.game.phase,q.way.pulses],[r.cover.exit.uncovered,'free',2]);
      stack.push(heading(left,right,alarm),raw);
      used.push({tag,clock:q.clock,step:q.game.steps,t:q.t,left,right,alarm,
        y:j*(band+eye)+band,source:frame.image.webp,rgb:f.rgb});
    }
    const master=Buffer.concat(stack);eq(master.length,height*width*3);
    const b=await sharp(master,{raw:{width,height,channels:3}})
      .jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const {data:decoded,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[width,height,3]);
    const metric=used.map(u=>{
      const from=(u.y-band)*width*3,to=(u.y+eye)*width*3;
      let sum=0;for(let k=from;k<to;k++)sum+=Math.abs(master[k]-decoded[k]);
      const mean=+(sum/(to-from)).toFixed(5);assert(mean<8);
      return {y:u.y-band,height:eye+band,rgb:sha(decoded.subarray(from,to)),mean};
    });
    pictures.push({n,name,width,height,record:id,used,metric,master:sha(master),bytes:b.length,sha:sha(b),rgb:sha(decoded)});
    all.set(name,b);
  }
  const index={game,tree,audit:sha(audit),quality,band,pictures};
  all.set('record.json',Buffer.from(JSON.stringify(index)+'\n'));
  if(make){
    const t=statfsSync('.');
    assert(t.bavail*t.bsize-2101248*1024>[...all.values()].reduce((s,b)=>s+b.length+4096,1048576));
    mkdirSync(out);
  }
  eq(realpathSync(out),resolve(out));
  for(const [name,b] of all){
    const path=join(out,name);
    if(make)write(path,b,{flag:'wx',flush:true});
    assert(lstatSync(path).isFile()&&read(path).equals(b));
    console.log(name,b.length,sha(b));
  }
  eq(readdirSync(out).sort(),[...all.keys()].sort());
  return index;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [op,report,out,...dirs]=process.argv.slice(2);await plates(op,report,out,dirs);
}
