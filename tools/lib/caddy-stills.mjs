// R746. Draw from complete replays and verify against a fresh replay.
// node tools/lib/caddy-stills.mjs labels
// node tools/lib/caddy-stills.mjs write|read|delivered out/work/plates503
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {prepare,run} from './caddy-route.mjs';
import {summary,tape} from './caddy-check.mjs';
import {mount} from './caddy-object.mjs';
import {capture,views,light} from './caddy-light.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Work-light close-ups of game meshes in a separate test. Not gameplay or a headset recording.';
export const spec=[
  [1614,'Original box and trial spray bottles on the cleaning cart under a work light',[
    ['box','Cleaning cart   /   Original box','Work light   ·   In the game',true],
    ['bottles','Wash and wax   /   One carrier','Work light   ·   Trial',false],
    ['grip','Taking the handle','Trial   ·   Left glove',false]]],
  [1615,'Right glove lifting the bottles from the fallen cart under a work light',[
    ['fallen','On the tipped cart','Work light   ·   Trial',false],
    ['side','Taking the sideways grip','Trial   ·   Right glove',false],
    ['roll','Turning the wrist as it rises','Trial   ·   Right glove',false]]],
  [1616,'Throwing the carrier and picking it up again under a work light',[
    ['cast','First step out of the hand','Work light   ·   Trial',false],
    ['tile','First contact with the floor','Trial   ·   Before the clatter',false],
    ['again','Back for the handle','Trial   ·   After the search',false]]],
  [1617,'Low grip sinking the bottles into the cart and the same instant in cutaway',[
    ['buried','Low grip   /   Bottles lost in cart','Work light   ·   Failed trial',true],
    ['cut','Same grip   /   Cart removed','Red   ·   Below the cart top',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const scenes=[
  ['original','upright','left',false,[[886,'box','standing',false]]],
  ['lift','upright','left',true,[[886,'bottles','standing',false],[3160,'grip','seated',true],
    [3369,'cast','cast',true],[3410,'tile','tile',false],[4682,'again','tile',true]]],
  ['roll','fallen','right',true,[[886,'fallen','down',false],[3160,'side','down',true],[3177,'roll','turn',true]]],
  ['low','drop','left',true,[[967,'buried','low',true],[967,'cut','low',true,true]]]
];
export async function plates(op,dest='out/work/plates503'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await prepare(),sources=new Map(),images=new Map(),sessions={};
  for(const [id,k,hand,on,marks] of scenes){
    const r=await run(pool,tape(k).rows,{hand,mount:on?mount:null,observe:q=>{
      let source;
      for(const [s,key,camera,showHand,cut=false] of marks){
        if(q.b.steps!==s)continue;
        assert(!sources.has(key));
        source??=capture(q,{showHand});
        sources.set(key,{source,camera,cut,id});
      }
    }});
    sessions[id]={k,hand,on,run:summary(r)};
    console.log('Replay',id,hash(sessions[id].run));
  }
  eq(sessions.original.run,sessions.lift.run);
  eq(sources.size,spec.flatMap(s=>s[2]).length);
  for(const [key,{source,camera,cut,id}] of sources){
    const out=await light(source,camera,cut,width,eye);
    out.notes.id=id;images.set(key,out);
    const {coverage:c,coloured}=out.notes;
    console.log('Light',key,sha(out.pixels),c.seen,coloured,JSON.stringify(c.obstacles));
    assert(c.seen>0&&c.footprint>0);
    if(key==='buried')assert(c.obstacles.cart>0&&c.obstacles.cart>c.seen);
    else eq(c.obstacles,{});
    eq(coloured>0,cut);
    if(source.glove.length)assert(c.pieces.glove>0);
    if(key==='box')eq(c.seen,c.pieces.box);
    else if(key!=='buried')assert(c.pieces['wash body']>0&&c.pieces['wax body']>0,key);
  }
  const info=k=>images.get(k).notes;
  for(const [a,b] of [['box','bottles'],['fallen','side'],['tile','again'],['buried','cut']]){
    for(const k of ['view','deck','floor'])eq(info(a)[k],info(b)[k]);
  }
  eq(info('cut').prop,info('buried').prop);eq(info('cut').glove,info('buried').glove);
  eq(info('cast').air,true);eq(info('tile').air,false);eq(info('again').inHand,true);
  const evidence={renderer,sessions,views,scenes,assets:pool.assets};
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const [j,[kind,left,right]] of list.entries()){
      const {pixels,notes}=images.get(kind);
      eq(pixels.length,eye*width*3);assert(!seen.has(kind));seen.add(kind);
      rows.push(Buffer.concat([headings[j],pixels]));
      used.push({row:kind,y:band+j*rh,left,right,input:sha(pixels),...notes});
    }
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
  const [op,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dest);
}
