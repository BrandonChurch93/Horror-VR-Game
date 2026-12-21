// R542, R545. The original two eyes at their original exposure. Only the
// strips above the eyes are added. Never take a mesh-off control as a still.
// node tools/lib/storage-turn-stills.mjs write|check PACED_REPORT NEWDIR TURN EASE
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
  [1024,'Looking back as the Listener stand-in runs behind a Storage rack in emulated VR',[
    ['step-7860','Looking back on the run','Listener in sight',false],
    ['step-7875','Behind the rack','Both eyes blocked',true],
    ['step-7890','Back in view','Still sprinting',true]]],
  [1025,'The hiding prompt and the Listener lunge on the turn in emulated VR',[
    ['step-7901','Five steps to contact','No hide prompt',false],
    ['step-7902','Four steps to contact','Hide prompt appears',true],
    ['lunge-18','Caught before the squeeze','Listener stand-in',true]]],
  [1026,'Slowing to a sneak and hiding among the sheeted figures in emulated VR',[
    ['step-7950','Looking back at a sneak','Flashlight off',false],
    ['last-free','Left grip squeezed','Entry queued',false],
    ['step-8880','The Listener passes the hiding place','Grip still closed',false]]]
];

export async function plates(op,report,out,dirs){
  assert(['write','check'].includes(op));eq(dirs.length,2);
  assert(realpathSync(dirs[0])!==realpathSync(dirs[1]));
  eq(realpathSync(report),resolve(report));eq(dirname(resolve(out)),realpathSync('out/work'));
  const audit=read(report),a=JSON.parse(audit);
  eq([a.game,a.tree],[game,tree]);
  eq(a.results.map(r=>[r.seed,r.name,r.pace,r.contact?.who??null,r.cover?.hidden??null]),
    [[666,'listener','run','listener',null],[666,'listener','ease',null,a.check.entry[0]]]);
  eq(a.results[0].contact.step,7906);eq(a.check.motion,{walk:160,sneak:508});
  const cfg=JSON.parse(read('config/showcase.json')).status,quality=cfg.jpgQuality;
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  assert(layout.length>=cfg.attachments[0]&&layout.length<=cfg.attachments[1]);
  sharp.cache(false);sharp.concurrency(1);
  const make=op==='write',all=new Map(),pictures=[];
  for(const [i,source] of [0,0,1].entries()){
    const dir=dirs[source],{id,v}=open(dir),r=a.results[source];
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
      if(i===0)eq(f.view.eyes.map(e=>e.head>0),[j!==1,j!==1]);
      if(i===1&&j!==2){
        eq([!!q.prompt,!!f.view.words,q.way.pulses],[j===1,j===1,0]);
        eq(f.view.eyes.map(e=>e.overHead),[0,0]);
        assert(f.view.eyes.every(e=>e.head>0));
      }
      if(tag==='lunge-18')eq([q.phase,q.catch.steps],['caught',18]);
      if(tag==='step-7950')eq([q.game.pace,q.game.phase],['sneak','free']);
      if(tag==='last-free')eq([q.game.phase,q.way.pulses,q.player.gettingIn],['free',1,false]);
      if(tag==='step-8880'){
        eq([q.game.phase,q.way.pulses,q.raw.left.buttons[1],f.mode],['hidden',1,1,'patrol']);
        assert(f.view.eyes.every(e=>e.head>0&&e.overRig===0));
        assert(r.cover.exit.bar<q.clock&&q.clock<r.cover.exit.still);
        eq(r.cover.exit.still-r.cover.exit.bar,12*v.plan.hz);
      }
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
