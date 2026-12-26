// R728. Saved R727 SwiftShader eye pairs, NOT fresh headset pictures.
// The recorded player frames use the exact source now installed. "Before"
// is the same stopped display redrawn once at the original prompt height.
// node tools/lib/ledge-frames.mjs labels|write|read|delivered [RUN [PAGES]]
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {audit} from './ledge-replay.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const area={x:132,y:174,side:320,scale:2};
const now=(k,left,right='Emulated VR')=>({k,left,right,buffer:'live'});
const before=(k,left)=>({k,left,right:'Emulated VR redraw',buffer:'stock'});
export const spec=[
  [1559,'Statue stand-in at the sarcophagus before and after lowering the grip instruction in emulated VR',[
    before(38990,'Before   /   At the end of the retreat'),
    now(38990,'Now   /   Same view, lower instruction')]],
  [1560,'Lower leg and grip instruction on the retreat in both emulated eyes at 2x',[
    before(38985,'Before   /   Lower leg at 2x'),
    now(38985,'Now   /   Same detail at 2x')]],
  [1561,'Turning from the Statue toward the sarcophagus lid in emulated VR',[
    now(39005,'Turning toward the lid'),
    now(39008,'Looking down at the edge'),
    now(39014,'Just before the left grip')]],
  [1562,'Left glove pulling the lid just short of hiding in emulated VR',[
    now(39018,'Left grip   /   About 50 mm'),
    now(39024,'Still outside   /   About 150 mm'),
    now(39027,'Just short   /   About 199 mm')]]
];
function labels([,,items]){
  return items.map(({buffer,left,right})=>heading(left,right,buffer!=='live'));
}
function detail(input){
  const out=Buffer.alloc(input.length),{x,y,side,scale}=area;
  eq(side*scale,eye);assert(x+side<=eye&&y+side<=eye);
  for(let j=0;j<eye;j++)for(let i=0;i<width;i++){
    const origin=i<eye?0:eye;
    const u=origin+x+Math.floor((i-origin)/scale),v=y+Math.floor(j/scale);
    const a=3*(v*width+u),b=3*(j*width+i);
    out[b]=input[a];out[b+1]=input[a+1];out[b+2]=input[a+2];
  }
  return out;
}
export async function plates(op,dir='out/work/ledge574',dest='out/work/plates485'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const {data:{prev,trial},analysis,evidence}=await audit(dir,undefined,false);
  const {installed:{game,tree,manifest},renderer}=evidence;
  eq([trial.result.beam.v.card,prev.result.beam.v.card,hz,quality],[renderer,renderer,60,88]);
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    const crop=n===1560?area:null;
    for(const [j,{k,buffer,left,right}] of list.entries()){
      const mode='beam',key=[k,buffer].join(':');
      assert(!seen.has(key));seen.add(key);
      const obs=trial.result.beam.observations.filter(({s})=>s.step===k);eq(obs.length,1);
      const [{s,r,b}]=obs,base=prev.result.beam.v.log[s.index];
      const projection=hash(s.draw.eyes),live=sha(b.live),captured=sha(b[buffer]);
      const f=s.frames.find(o=>o.mode===buffer),beam=r.game.torch;
      eq([s.draw.mode,s.frames[0].mode,r.i,r.game.steps,r.views,r.count,live,b.live.length,r.game.tablet],
        ['moving','live',s.index,k,2,s.frames[0].frame,s.frames[0].rgb,3*width*eye,false]);
      eq([r.veil.dark,captured,r.night,r.phase,r.game.phase,r.player.hidden,beam,r.caught],
        [0,f.rgb,1,'night','free',null,true,null]);
      eq([base.game,base.head,base.controls],[r.game,r.head,r.controls]);
      assert(b.live.equals(b.held)&&b.live.equals(b.again));
      const q=analysis.sight.records.find(t=>t.step===k),old=buffer==='stock';
      eq([projection,live,captured,sha(b.bare)],[q.lens,q.now.frame,old?q.stock.frame:q.now.frame,q.bare]);
      if(old){
        assert(s.heights.stock>r.board.y&&f.frame>r.count);
        for(const e of q.stock.eyes)assert(e.data.contact['legs 0'].shared>0);
      }
      for(const e of q.now.eyes)eq(Object.keys(e.data.contact),[]);
      if(n===1562){
        const distance=analysis.pull.find(x=>x.k===k).mm;
        eq([r.cur.code,r.cur.held,r.controls.left.buttons[1],Math.round(distance),!!r.intent.use],
          ['H17',true,1,[50,150,199][j],false]);
      }
      const pic=crop?detail(b[buffer]):b[buffer];
      rows.push(Buffer.concat([headings[j],pic]));
      used.push({mode,k,frame:r.count,visit:trial.store.records[mode],live,projection,buffer,captured,
        imageFrame:f.frame,crop,shown:sha(pic),beam,veil:r.veil.dark,y:band+j*rh,left,right});
    }
    if(n<1561)eq(new Set(used.map(x=>x.projection)).size,1);
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(j*row.length,(j+1)*row.length);
      let err=0;for(let i=0;i<row.length;i++)err+=Math.abs(row[i]-decoded[i]);
      const mean=+(err/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb),master:sha(master),metric});
    files.set(name,jpg);
  }
  eq(new Set(pictures.map(p=>p.sha)).size,spec.length);eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer,evidence,proof:hash(evidence),band,quality,pictures};
  files.set('record.json',Buffer.from(JSON.stringify(doc,null,2)+'\n'));
  if(op==='write'){
    space([...files.values()].reduce((total,b)=>total+b.length+4096,8192));fs.mkdirSync(dest);
    for(const [f,b] of files)fs.writeFileSync(join(dest,f),b,{flag:'wx',flush:true});
  }
  const shipped=op==='delivered';
  eq(fs.readdirSync(dest).sort(),shipped?['record.json']:[...files.keys()].sort());
  if(shipped){
    eq(fs.realpathSync('deliver'),resolve('deliver'));
    const expected=pictures.map(p=>p.name).sort();
    const got=fs.readdirSync('deliver').filter(f=>pictures.some(p=>f.startsWith('Horror VR Game - '+p.n+' - ')));
    eq(got.sort(),expected);
  }
  for(const [f,b] of files){
    const p=join(shipped&&f!=='record.json'?'deliver':dest,f);
    eq(fs.realpathSync(p),resolve(p));eq(fs.lstatSync(p).nlink,1);
    assert(read(p).equals(b),f);console.log('Verified',f,op,b.length,sha(b));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dir,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dir,dest);
}
