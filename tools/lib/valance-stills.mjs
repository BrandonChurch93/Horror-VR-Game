// R697. The two turn comparisons are full stereo frames from the
// live visits. In the last sheet ONLY the bottom row is a paused
// omission. The two crops use identical rectangles and no relighting.
// node tools/lib/valance-stills.mjs write|read [output]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash} from './listener-walk.mjs';
import {current} from './valance-build.mjs';
import {current as prior} from './sill-build.mjs';
import {pair as readPair} from './valance-run.mjs';
import {targets,panel,order} from './valance-live.mjs';
import {obstruction,match,letters} from './valance-eyes.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
const pair=(id,index,caption)=>['before','after'].map(side=>
  [side,id,targets[id][index],0,side==='before'?'Before  /  '+caption:'Trial  /  '+caption,'live',1]);
export const spec=[
  [1452,'Turning toward the gallery curtain at half stick tilt before and during the VR test',
    pair('sneak',0,'Quiet approach, 120° turn')],
  [1453,'Last turn to the curtain on the sprint and the Listener catch in emulated VR',[
    ...pair('run',1,'After the sprint, 165° turn'),
    ['after','run',32056,42,'Listener stand-in  /  Caught going in','live',1]]],
  [1454,'Tablet from hiding and a paused check without the exit grip in emulated VR at 4x',[
    ['after','sneak',panel,0,'From hiding  /  Checking the Lobby camera','live',1],
    ['after','sneak',panel,0,'Live detail  /  Exit grip in place','live',4],
    ['after','sneak',panel,0,'Paused test  /  Only the grip omitted','noInner',4]]]
];
// Preserve exact integer samples and the full width of the message.
const crop={x:[160,86],y:400,w:160,h:160};
function zoom(b){
  const out=Buffer.alloc(b.length);
  for(let y=0;y<eye;y++)for(let e=0;e<2;e++)for(let x=0;x<eye;x++){
    const dst=3*((2*y+e)*eye+x);
    const src=3*((2*(crop.y+(y>>2))+e)*eye+crop.x[e]+(x>>2));
    out[dst]=b[src];out[dst+1]=b[src+1];out[dst+2]=b[src+2];
  }
  return out;
}
export async function plates(op,dest='out/work/proof454'){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const sets=await readPair();
  const {game,tree,manifest}=current,renderer=sets.after.result.run.v.card;
  assert(renderer.includes('SwiftShader'));
  const pictures=[],files=new Map(),shown=new Set(),proof={},visits={};
  for(const [side,{store,result}] of Object.entries(sets)){
    proof[side]=hash(store);visits[side]=Object.fromEntries(order.map(id=>[id,result[id].visit]));
  }
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [n,title,list] of spec){
    const used=[],rows=[];
    for(const [side,id,step,age,left,layer,scale] of list){
      const pick=k=>sets[k].result[id].observations.filter(({s})=>s.step===step&&(s.age??0)===age);
      const {v,visit}=sets[side].result[id],selected=pick(side);eq(selected.length,1);
      const [o]=selected,{s,b,r}=o,source=side==='before'?prior:current;
      const warm=step===32056,lcd=step===panel,turn=!warm&&!lcd;
      const f=s.frames.find(a=>a.mode===layer),bytes=b[layer];
      eq([v.card,v.summary,v.eye,r.views,r.i,r.night,r.seed,r.player.room,r.game.steps,r.game.pace],
        [renderer,source,eye,2,s.index,1,9,'paintings',step,'still']);
      eq([s.draw.mode,r.phase,r.game.phase,r.game.tablet,s.draw.drawn,r.veil.dark,r.game.torch,r.catch?.steps??0],
        ['moving',warm?'caught':'night',warm?'entering':lcd?'hidden':'free',lcd,lcd,0,false,age]);
      eq([s.frames[0].mode,s.frames[0].frame,f.copy,sha(bytes),bytes.length,f.gl],
        ['live',r.count,null,f.rgb,3*width*eye,[0,1].map(e=>gl(bytes,eye,e))]);
      assert(b.live.equals(b.held)&&b.again.equals(b.live));
      eq(match(pick('before')[0],pick('after')[0]),turn);
      if(turn){
        const line=await letters(o);
        eq([r.edge.code,line.yaw,line.box.map(a=>a.whole)],
          ['H19',id==='run'?165:120,[0,1].map(()=>side==='after')]);
        if(side==='after')for(const a of line.box)eq([a.clipped,a.over],[0,[0,0,0]]);
      }else if(warm)eq([r.catch.who,r.result.caughtBy,age,v.beats.at(-1).caught],[2,'listener',42,'getting in']);
      else{
        eq([r.player.hidden,r.tabletWords.jobs,s.draw.strip[1]],['H19',[],'Nothing broken right now.']);
        for(const e of [0,1])obstruction(o,e);
      }
      eq(layer==='noInner',n===1454&&rows.length===2);
      const key=f.rgb+':'+scale;assert(!shown.has(key));shown.add(key);
      const pixels=scale===1?bytes:zoom(bytes);
      const right=scale===4?'4x':r.t+' s';
      used.push({side,id,step,age,t:r.t,eye,beam:r.torch.on,left,right,warm,y:band+rows.length*rh,
        frame:f.frame,layer,live:s.frames[0].rgb,raw:f.rgb,view:sha(pixels),
        manifest:source.manifest,visit,scale,crop:scale===1?'whole':crop});
      rows.push(Buffer.concat([heading(left,right,warm),pixels]));
    }
    const height=rh*rows.length;assert(height<=cfg.pictureMaxHeight);
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const buf=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(buf).removeAlpha().raw().toBuffer();
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(row.length*j,row.length*(j+1));
      let sum=0;for(let i=0;i<row.length;i++)sum+=Math.abs(row[i]-decoded[i]);
      const mean=+(sum/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    files.set(name,buf);
    pictures.push({n,name,width,height,used,bytes:buf.length,sha:sha(buf),master:sha(master),rgb:sha(rgb),metric});
    console.log(name,buf.length,sha(buf));
  }
  eq(files.size,spec.length);
  const doc={game,tree,manifest,renderer,proof,visits,band,quality,pictures};
  const serial=Buffer.from(JSON.stringify(doc,null,2)+'\n');files.set('record.json',serial);
  if(op==='write'){
    space([...files.values()].reduce((t,b)=>t+b.length+4096,8192));
    fs.mkdirSync(dest);
    for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
  }
  for(const [name,b] of files)assert(read(join(dest,name)).equals(b),name);
  eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
  console.log('record.json',op,sha(serial));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest,...args]=process.argv.slice(2);eq(args,[]);
  await plates(op,dest);
}
