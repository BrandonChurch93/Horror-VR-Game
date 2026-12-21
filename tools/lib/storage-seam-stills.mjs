// R546–548. Plain game views. Each caption sits outside the entire desktop
// or the pair of eyes. The only old row is explicitly marked Before.
// node tools/lib/storage-seam-stills.mjs write|check OUT LIVE OLD NEW [CHASE EASE]
// OLD is a root with left2; NEW contains all six direct visits.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,lstatSync,statfsSync,realpathSync} from 'node:fs';
import {resolve,dirname,basename,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {open,pixels} from './storage-cover-check.mjs';
import {original,edge} from './storage-seam-plan.mjs';
import {heading} from './second-xr-stills.mjs';
import {sha} from './locker-night.mjs';

const eq=assert.deepEqual,width=1280,band=60;
export const layout=[
  [1027,'Floating grip and the new cloth fold under the left glove in emulated VR',[
    ['before','lit','Before: grip in open air','Left hand free',false],
    ['left2','lit','Cloth between the figures','Same reach',false],
    ['left2','press','Left grip on the fold','Entry requested',false]]],
  [1028,'Storage hiding place open and boarded off on two desktop nights',[
    ['keys2','lit','Open tonight','E to hide',false],
    ['keys1','lit','Boarded off on a different night','E refused',true]]],
  [1029,'Right glove at the cloth, the view from hiding and the boards in emulated VR',[
    ['right2','touch','Right hand at the fold','Flashlight in the left',false],
    ['right2','hidden','Inside the sheets','Grip still closed',false],
    ['right1','press','Another night: boards in place','No way in',true]]],
  [1029,'Hiding from the Listener stand-in and stepping back out in emulated VR',[
    ['ease','offer','After the walk and sneak','139 s',false],
    ['ease','step-8850','The Listener passes','147.25 s',true],
    ['ease','out','Outside again','154.75 s',false]]]
];
const one=(rows,f)=>{const list=rows.filter(f);eq(list.length,1);return list[0];};

export async function plates(op,out,live,prior,visits,chase,escape){
  assert(['write','check'].includes(op));
  eq(dirname(resolve(out)),realpathSync('out/work'));
  const audit=read(live),a=JSON.parse(audit),{game,tree}=a.release;
  eq([a.mode,a.changed,a.results.length],['live',true,6]);
  assert(game!==original.game&&tree!==original.tree);
  eq(a.results.map(r=>r.hand+r.seed).sort(),['keys1','keys2','left1','left2','right1','right2']);
  // The last slot can instead carry the verified chase. Never produce two
  // plates with that number or reuse a control picture as a new result.
  const use=[layout[0],layout[1],layout[chase?3:2]];
  eq(new Set(use.map(([n])=>n)).size,use.length);
  const audit2=chase?read(chase):null,c=chase&&JSON.parse(audit2);
  if(chase)eq([c.mode,c.changed,c.release],['chase',true,a.release]);
  const cfg=JSON.parse(read('config/showcase.json')).status,quality=cfg.jpgQuality;
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(use.length>=cfg.attachments[0]&&use.length<=cfg.attachments[1]);
  sharp.cache(false);sharp.concurrency(1);
  const make=op==='write',all=new Map(),pictures=[];
  for(const [n,what,rows] of use){
    const used=[],stack=[],eye=rows[0][0].startsWith('keys')?720:640,height=(eye+band)*rows.length;
    assert(height<=cfg.pictureMaxHeight);
    const name='Horror VR Game - '+n+' - '+what+' - '+width+'x'+height+'.jpg';
    eq(name,basename(name));
    for(const [j,[visit,tag,left,right,alarm]] of rows.entries()){
      const old=visit==='before',hunt=visit==='ease',key=old?'left2':visit;
      const dir=hunt?escape:join(old?prior:visits,key);
      const {id,v}=open(dir),row=hunt?one(c.results,r=>r.pace===key):one(a.results,r=>r.hand+r.seed===key);
      eq([id,v.summary,v.completed,v.errors],[old?row.from:row.to,old?original:a.release,true,[]]);
      const s=one(v.shots,s=>s.label===tag),x=one(row.rows,r=>r.label===tag);
      const packet=hunt?v.history.packets[s.index]:one(v.history.packets,q=>q.tag===s.tag);
      const picture=s.frames?.[0]?.image??s.image;
      eq([x.step,s.step,picture.rgb],[s.step,hunt?packet.game.steps:packet.step,old?x.old:x.rgb]);
      assert(!s.frames?.[0]?.mask&&!s.frames?.[0]?.words);
      if(hunt){
        eq([packet.t,packet.game.phase,packet.way.pulses],[[139,'free',0],[147.25,'hidden',1],[154.75,'free',2]][j]);
        if(j===1){assert(x.after.every(h=>h[2]>0&&h[3]===0));eq(packet.raw.left.buttons[1],1);}
      }else{
        // The game switches the light off on entry. Verify that too;
        // never substitute a lit view from before the guard hid.
        eq([v.hand+v.plan.seed,row.open,packet.torch],[key,key.endsWith('2'),tag!=='hidden']);
        if(!row.open)assert(row.message.includes('boarded off')&&row.phase==='free'&&!row.escaped);
        if(eye===640&&tag!=='hidden')eq(packet.marker,[edge,old?[.24,.035,.035]:[.035,.24,.035]]);
        if(tag==='press')eq([packet.way.pulses,packet.phase],[1,'free']);
        if(tag==='hidden')eq([packet.hidden,packet.handRaw.buttons[1]],['H4',1]);
      }
      const b=read(join(dir,tag+'.webp'));eq(sha(b),picture.webp);
      const raw=s.frames?(await pixels(dir,s))[0]:await sharp(b).removeAlpha().raw().toBuffer();
      eq([raw.length,sha(raw)],[width*eye*3,picture.rgb]);
      stack.push(heading(left,right,alarm),raw);
      used.push({visit,tag,record:id,step:s.step,t:packet.t,left,right,alarm,
        y:j*(band+eye)+band,source:picture.webp,rgb:picture.rgb});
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
    pictures.push({n,name,width,height,used,metric,master:sha(master),bytes:b.length,sha:sha(b),rgb:sha(decoded)});
    all.set(name,b);
  }
  const index={game,tree,audit:sha(audit),chase:audit2?sha(audit2):null,quality,band,pictures};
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
  await plates(...process.argv.slice(2));
}
