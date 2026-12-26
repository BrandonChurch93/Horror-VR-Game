// R747. Draw from complete replays and verify against a fresh replay.
// node tools/lib/trestle-stills.mjs labels
// node tools/lib/trestle-stills.mjs write|read|delivered out/work/plates504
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
import {summary} from './caddy-check.mjs';
import {mount} from './trestle-grip.mjs';
import {reel} from './trestle-input.mjs';
import {mount as before} from './caddy-object.mjs';
import {capture,views as previousViews,light} from './caddy-light.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Work-light close-ups of game meshes in a separate test. Not gameplay or a headset recording.';
// The original work light uses a named view table. Add the test lens
// only during this single render and restore the table, even on failure.
const views={
  under:[[15.60,1.034,10.616],[.54,.435,1.34],.858],
  fallen:[[15.60,.81,10.53],[.78,.75,.52],.424],
  roll:[[15.58,.992,10.90],[.64,.50,.80],.505],
  release:[[15.514,1.215,11.238],[.72,.30,.79],.537],
  fist:[[15.6,1.232,10.558],[.39,.25,1.05],.57],
  floor:previousViews.tile,
  whole:[[15.60,.685,10.61],[.96,.665,2.44],1.71]
};
async function expose(scene,camera,cut){
  const key='trestle:'+camera;
  assert(!Object.hasOwn(previousViews,key)&&Object.hasOwn(views,camera));
  previousViews[key]=views[camera];
  try{
    const out=await light(scene,key,cut,width,eye);
    eq(out.notes.view,key);out.notes.view=camera;
    return out;
  }finally{delete previousViews[key];}
}
export const spec=[
  [1618,'Low grip before and after supporting the bottles on the cleaning cart',[
    ['buried','Low grip   /   Lost in the cart','Work light   ·   Earlier trial',true],
    ['cut','Same grip   /   Cart removed','Red   ·   Below the cart top',true],
    ['fixed','Same grip   /   On the handle','Work light   ·   New trial',false]]],
  [1619,'Taking the low right grip on the tipped cart and letting go beyond the edge',[
    ['side','Tipped cart   /   Right glove','Work light   ·   New trial',false],
    ['roll','Rolling the handle upright','Trial   ·   Mid-lift',false],
    ['clear','Letting go past the edge','Trial   ·   First step free',false]]],
  [1620,'Missed squeeze and fresh grip on the cart then a separate pickup from the floor',[
    ['miss','Squeezed too soon','Trial   ·   Empty left glove',true],
    ['again','Open, then squeeze again','Trial   ·   On the handle',false],
    ['tile','Separate throw   /   Back for it','Work light   ·   Floor grip',false]]],
  [1621,'Bottles on the cart and their actual landing on the floor in cutaway',[
    ['top','After release   /   On the cart','Trial   ·   Base at 1 m',true],
    ['below','Same instant   /   Cart removed','Game position   ·   Floor',true]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
// The last row uses the earlier unconstrained carrier to show the real
// landing. Its base must match all three coordinates of the live object.
// No glove in this last pair; neither picture is a headset capture.
const scenes=[
  ['low','drop','left',false,[[967,'buried','under',true],[967,'cut','under',true,true]]],
  ['new','drop','left',true,[[967,'fixed','under',true]]],
  ['tilt','side','right',true,[[994,'side','fallen',true],[1033,'roll','roll',true],[1072,'clear','release',true]]],
  ['late','short','left',true,[[999,'miss','fist',true],[1006,'again','fist',true]]],
  ['return','tileside','left',true,[[4682,'tile','floor',true]]],
  ['deck','over','left',true,[[1033,'top','whole',false]]],
  ['rule','over','left',false,[[1033,'below','whole',false,true]]]
];
export async function plates(op,dest='out/work/plates504'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await prepare(),sources=new Map(),images=new Map(),sessions={};
  for(const [id,k,hand,on,marks] of scenes){
    const r=await run(pool,reel(k).rows,{hand,mount:on?mount:before,observe:q=>{
      let source;
      for(const [s,key,camera,showHand,cut=false] of marks){
        if(q.b.steps!==s)continue;
        assert(!sources.has(key));
        source??=capture(q,{showHand});
        const {o,i,b,trial:t,state}=q;
        const pos=t.mesh.position.toArray(),rule=[o.x,o.y,o.z];
        if(key==='below'||key==='top'){
          eq([b.holding,o.air,state.offer,o.y],[-1,false,i,0]);
          if(on){
            eq(t.state.mode,'supported');assert(Math.abs(pos[1]-1)<1e-6);
          }else assert(rule.every((a,j)=>Math.abs(pos[j]-a)<1e-6));
        }
        const extra={id,supported:on,mode:on?t.state.mode:'previous',pos,rule,offer:state.offer};
        sources.set(key,{source,camera,cut,extra});
      }
    }});
    sessions[id]={k,hand,on,run:summary(r)};
    console.log('Replay',id,hash(sessions[id].run));
  }
  eq(sessions.low.run,sessions.new.run);eq(sessions.deck.run,sessions.rule.run);
  eq(sources.size,spec.flatMap(s=>s[2]).length);
  for(const [key,{source,camera,cut,extra}] of sources){
    const out=await expose(source,camera,cut);
    Object.assign(out.notes,extra);images.set(key,out);
    const {coverage:c,coloured}=out.notes;
    console.log('Light',key,sha(out.pixels),c.seen,coloured,JSON.stringify(c.obstacles));
    assert(c.seen>0&&c.footprint>0);
    if(key==='buried')assert(c.obstacles.cart>c.seen);
    else eq(c.obstacles,{});
    eq(coloured>0,cut);
    if(source.glove.length)assert(c.pieces.glove>0);
    if(key!=='buried')assert(c.pieces['wash body']>0&&c.pieces['wax body']>0,key);
  }
  const info=k=>images.get(k).notes;
  for(const [a,b] of [['buried','cut'],['buried','fixed'],['miss','again'],['top','below']]){
    for(const k of ['view','deck','floor','grip'])eq(info(a)[k],info(b)[k],a+' vs '+b+' '+k);
    if(a!=='miss')for(const k of ['step','rule','offer'])eq(info(a)[k],info(b)[k],a+' vs '+b+' '+k);
  }
  // The two squeezes keep the same controller pose, not the same body
  // state. On a successful grab the simulation tracks the base from
  // the grip. Only the drawn carrier stays at its original position.
  const miss=info('miss'),again=info('again'),[x,y,z]=again.grip;
  eq([miss.step,miss.offer,miss.rule],[999,11,[15.6,0,10.55]]);
  eq([again.step,again.offer,again.rule],[1006,-1,[x,y-.3,z]]);
  eq(miss.pos,again.pos);
  eq(info('cut').prop,info('buried').prop);eq(info('cut').glove,info('buried').glove);
  eq(info('miss').prop,info('again').prop);assert.notEqual(info('miss').glove,info('again').glove);
  eq(info('miss').inHand,false);eq(info('again').inHand,true);
  eq(info('clear').air,true);eq(info('tile').air,false);eq(info('tile').inHand,true);
  eq(info('below').coverage.seen,info('below').coloured);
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
