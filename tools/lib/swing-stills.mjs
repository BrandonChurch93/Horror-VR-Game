// R599. Both complete eyes. Heading outside the game. Only the final row
// of 1152 is a diagnostic: a 4x lift of the exact preceding RGB bytes.
// node tools/lib/swing-stills.mjs write|read OUT GAME TREE OLD DETAIL REVERSE LOW HIGH
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load} from './cover-audit.mjs';
import {drawn} from './shard-check.mjs';
import {hook} from './shard-live.mjs';
const eq=assert.deepEqual,width=1280,band=60,channels=3;
import {previous} from './swing-live.mjs';
const [op,folder,game,tree,prior,detail,reverse,low,high,...other]=process.argv.slice(2);
eq(other,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const records={old:load(prior),detail:load(detail),reverse:load(reverse),low:load(low),high:load(high)};
for(const [k,capture] of Object.entries(records)){
  const {v}=capture,follows=['old','detail','reverse'].includes(k);
  eq([v.config.name,v.config.suite,v.config.hand,v.config.eye,v.stop,v.errors,v.failed,v.blocked],
    [follows?(k==='reverse'?'reverse':'detail')+'-right':k,follows?'outside':'toss',follows?'right':'left',640,null,[],[],[]]);
  eq(v.hook,sha(hook));
  if(k==='old'){
    eq([v.summary.game,capture.visit],[previous,'6e58f3840aff06a47e4b8bb433bc83fb2358e771d40de2bdf3b25e9947081259']);
    eq(v.program,records.detail.v.program);eq(v.events,records.detail.v.events);
  }else{
    eq([v.summary.game,v.summary.tree],[game,tree]);eq(v.summary,records.detail.v.summary);
  }
}
const plates=[
 [1150,'Right glove at release before and after the swing fix in emulated VR',
  ['old','outside-release','Before: at release','Glove through the mug',true],
  ['detail','outside-release','Now: same throw','Glove clear of the rim',false]],
 [1151,'Right glove at the rim and the mugs clearing the hand in emulated VR',
  ['detail','outside-swing-3','Last moment held','Right hand',false],
  ['detail','outside-lane-1','Mugs in flight','One step after release',false],
  ['detail','outside-lane-2','Handle past the glove','Two steps after release',false]],
 [1152,'The opposite turn at the last grip and release with a brighter comparison in emulated VR',
  ['reverse','outside-swing-3','Opposite turn','Last moment held',false],
  ['reverse','outside-release','At release','Game lighting',false],
  ['reverse','outside-release','Same frame','4× brighter for inspection',true]],
 [1153,'Listener stand-in at the locker after the low and high throws in emulated VR',
  ['low','toss-lunge','Low throw','Caught in the locker',true],
  ['high','toss-lane','High throw','Searching by the desk',false],
  ['high','toss-gone','Still hidden','Back on patrol',false]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const pictures=[],files=new Map(),selected=new Set();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
}
for(const [n,title,...rows] of plates){
  const h=640,rh=h+band,height=rh*rows.length,blocks=[],used=[];
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,tag,left,right,alarm] of rows){
    const capture=records[visit],{v,part}=capture,lift=n===1152&&alarm?4:1;
    const key=n+':'+visit+':'+tag+':'+lift;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);assert(f,key);
    const row=v.visits.find(q=>tag.startsWith(q.id+'-')),img=f.frames[0];
    const a=(n===1153?row.watch:row.log).find(q=>row.id+'-'+q.key===tag);
    eq([a.frame,a.step??a.elapsed,a.cut,img.rig],[img.frame,f.step,0,a.rig]);
    if(n===1153){
      eq([v.config.arc,a.actor.id,a.spot,a.views],[visit,'listener','H22',2]);
      if(a.key==='lunge')eq([a.phase,a.catchView.steps,a.catchView.who],['caught',12,2]);
      else eq([a.phase,a.shell,a.actor.mode],['night',true,a.key==='lane'?'search':'patrol']);
    }else{
      drawn(a);
      const inHand=tag==='outside-swing-3';
      eq([a.phase,a.hidden,a.lit,a.shell,a.thing.holding,a.thing.air,a.thing.broken],
        ['free',-1,true,false,inHand?30:-1,!inHand,false]);
      if(n===1150&&visit==='detail'){
        const before=records.old.v.shots.find(s=>s.label===tag).frames[0];
        eq(before.rig,img.rig);assert(before.image.rgb!==img.image.rgb);
      }
    }
    const step=f.step,t=a.t??a.time,original=img.image.raw;
    const b=part(tag+'.webp');eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    if(img.gl)eq([gl(data,h,0),gl(data,h,1)],img.gl);
    assert(!data.every(b=>b===0),key+' black');
    const display=lift===1?data:data.map(x=>Math.min(255,lift*x));
    if(lift!==1)eq(used.at(-1).rgb,sha(data));
    used.push({visit,tag,left,right,alarm,step,t,lift,shown:sha(display),source:sha(b),rgb:sha(data),
      original,record:capture.visit,y:blocks.length*rh+band});
    blocks.push(Buffer.concat([heading(left,right,alarm),display]));
  }
  eq(used.map(r=>r.step),[[555,555],[554,556,557],[553,554,554],[4243,4276,4921]][n-1150]);
  const master=Buffer.concat(blocks);
  const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(b).removeAlpha().raw().toBuffer();
  const metric=blocks.map((row,i)=>{
    const shown=rgb.subarray(row.length*i,row.length*(i+1));
    let sum=0;for(let k=0;k<row.length;k++)sum+=Math.abs(row[k]-shown[k]);
    return {y:i*rh,height:rh,rgb:sha(shown),mean:+(sum/row.length).toFixed(5)};
  });
  add(name,b);pictures.push({n,name,width,height,used,master:sha(master),bytes:b.length,sha:sha(b),rgb:sha(rgb),metric});
  console.log(n,name,sha(b),b.length);
}
const record={game,tree,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
