// QA 5. A mixed run on one fresh tab is not B alone for every B.
// node tools/lib/film-repeat.mjs CLEAN_GAME OUT_DIR sample|native [--verify]
// The game is read-only. The optional Film JPGs come from the lead's local
// texture cache, NOT the published site or the installed desktop package.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {game,tree,js,digest,sha} from './locker-night.mjs';
import {inspect,entry,serve,admit} from './static-night-package.mjs';

const eq=assert.deepEqual,write=(p,b)=>writeFileSync(p,b,{flag:'wx'});
const prefix={0:'8d2d679286eddc0c',45:'8cd2bfe6ba7f0bf6',123:'81d21b5a14ed4a24',
  240:'db2257d64ee3976e',359:'4ca2247e431a0520'};
const sweep='court-sweep',wide='court-wide';
const suites={
  sample:{w:960,h:540,samples:2,shots:Object.keys(prefix).map(n=>[sweep,+n])},
  native:{w:1280,h:720,shots:[[sweep,45],[sweep,240],[wide,240],[wide,45]]}
};
const key=([take,n])=>take+'-'+n;
const order=shots=>[...shots.map(k=>[k]),[...shots,shots[0]]];
const original=(id,suite)=>id+(suite==='native'?'.webp':'.png');
const manifest='6b28755026bc0bbaa810c6bcad999cee946377c5c4f11fe0c6d3edd7d38f322e';

export function localFilm(root){
  const pkg=inspect(root),{site,summary}=pkg,files=new Map(pkg.files),extra=[];
  eq([summary.game,summary.tree,summary.manifest,files.get(entry).hash],[game,tree,manifest,js]);
  const folder='public/tex';
  for(const d of readdirSync(folder).sort())for(const f of readdirSync(join(folder,d)).sort()){
    if(!f.endsWith('_2k.jpg'))continue;
    const name='tex/'+d+'/'+f,b=readFileSync(join('public',name)),hash=sha(b);
    assert(!files.has(name));files.set(name,{b,hash,type:'image/jpeg'});extra.push([name,b.length,hash]);
  }
  const textures=digest(extra);
  eq([extra.length,textures],[24,'b4fc69c11ecd9fff8a80a12cf3168ed13ff5a92aa8848f5ea5fcd8e7f698a6ef']);
  const show=JSON.parse(site.read('config/showcase.json'));
  const pin={game,tree,js,manifest,textures,seed:show.seed,defaults:show.tiers.film.draw.samples};
  eq([pin.seed,pin.defaults],[1912,16]);
  return {site,files,pin};
}

// Image rows begin at the top. The game's hash reads unencoded
// gl.RGBA bytes beginning at the bottom. Flip row order only, never grade.
export async function unpack(b,w,h){
  const {data,info}=await sharp(b).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,data.length],[w,h,4,w*h*4]);
  const rgba=Buffer.allocUnsafe(data.length),stride=w*4;
  for(let y=0;y<h;y++)data.copy(rgba,(h-y-1)*stride,y*stride,(y+1)*stride);
  return rgba;
}
function differences(a,b){
  eq(a.length,b.length);
  if(a.equals(b))return {pixels:0,peak:0};
  let pixels=0,peak=0;
  for(let i=0;i<a.length;i+=4){
    let d=0;
    for(let j=i;j<i+4;j++)d=Math.max(d,Math.abs(a[j]-b[j]));
    if(d)pixels++;peak=Math.max(d,peak);
  }
  return {pixels,peak};
}
function checkInfo(info,name,{pin},{w,h}){
  const {mode,tier,seed,commit,format,step,take,gl}=info;
  eq([mode,tier,seed,commit,format,step,take.name,take.frames,take.fps,gl.webgl2,gl.losses,gl.lost],
    ['capture','film',pin.seed,game.slice(0,7),{width:w,height:h},0,name,360,60,true,0,false]);
  assert(gl.card.includes('SwiftShader'));return gl;
}
function verifyTraffic(rows,files,q){
  const names=[];
  for(const r of rows){
    const f=files.get(r.key);assert(f,r.url);
    eq([r.method,r.rejected,r.status,r.hash,r.n,r.type],['GET',null,200,f.hash,f.b.length,f.type]);
    names.push(r.key);
  }
  eq(rows[0].url,'/?'+new URLSearchParams(q));
  eq(names.filter(x=>x===entry||x==='index.html'),['index.html',entry]);
  const extra=names.filter(n=>n.endsWith('_2k.jpg')).sort();
  eq(extra,[...files.keys()].filter(n=>n.endsWith('_2k.jpg')).sort());
  assert(!names.some(n=>n.endsWith('_1k.jpg')));
  return {requests:rows.length,extra,resources:digest(names.sort())};
}
async function pageRun(ctx,server,browser,openGame,sequence,base,dir){
  const {w,h,samples}=ctx.plan,first=sequence[0][0],offset=server.requests.length,fail=[];
  const q={mode:'capture',tier:'film',take:first,w,h,...samples?{samples}:{}};
  // Attach guards BEFORE openGame navigates. New browser.newPage() creates
  // an independent context. No other document precedes this document.
  const guarded={async newPage(opts){
    const p=await browser.newPage({...opts,serviceWorkers:'block'});
    eq(p.url(),'about:blank');
    p.on('requestfailed',r=>fail.push(['failed',r.url(),r.failure()]));
    p.on('websocket',s=>fail.push(['socket',s.url()]));
    await p.route('**/*',route=>{
      const req=route.request(),why=admit(req.url(),server.origin,'/',req.method());
      if(why){fail.push([why,req.url()]);return route.abort();}
      return route.continue();
    });
    return p;
  }};
  const {page,info,errors}=await openGame(guarded,server.url,q,{width:w,height:h});
  const frames=[];
  try{
    checkInfo(info,first,ctx,ctx.plan);
    for(const shot of sequence){
      const [take,n]=shot,id=key(shot);
      const result=await page.evaluate(async ([name,frame])=>{
        const g=window.__game;
        if(g.info().take.name!==name)g.loadTake(name);
        const draw=g.renderFrame(frame),hash=await g.hash(),png=await g.png();
        return {draw,hash,png,view:g.filmState(frame),after:g.info(),clock:g.clock(),night:g.night()};
      },shot);
      const {png,...row}=result,b=Buffer.from(png,'base64'),raw=await unpack(b,w,h);
      eq(sha(raw),row.hash.sha256,'PNG does not reproduce raw GL pixels');
      let diff=null;
      if(sequence.length===1){
        assert(!base.has(id));base.set(id,raw);
        // Save the original once. A lossless WebP for the larger suite
        // leaves headroom for the other pages. Require the exact bytes
        // of every decoded GL pixel, not an image-similarity threshold.
        const saved=ctx.suite==='native'?await sharp(b).webp({lossless:true,effort:4}).toBuffer():b;
        if(saved!==b){
          assert((await unpack(saved,w,h)).equals(raw));
          row.losslessSha=sha(saved);
        }
        write(join(dir,original(id,ctx.suite)),saved);
      }else{
        diff=differences(base.get(id),raw);
        if(diff.pixels)write(join(dir,id+'-mismatch-'+frames.length+'.png'),b);
      }
      frames.push({id,...row,pngSha:sha(b),diff});
      console.log(sequence.length===1?'first':'after '+(frames.at(-2)?.id??'boot'),id,
        row.hash.sha256,'scene passes',row.after.gl.frame?.passes?.scene,diff??'');
    }
  }finally{await page.close();}
  const requests=server.requests.slice(offset);
  console.log('GET',requests.length,'2K',requests.filter(r=>r.key?.endsWith('_2k.jpg')).length,'issues',errors,fail);
  return {q,info,frames,errors,fail,requests};
}
async function run(ctx,dir){
  mkdirSync(dir);
  const {launch,openGame}=await ctx.site.load('tools/lib/harness.mjs');
  const server=await serve(ctx.files,'/'),base=new Map(),pages=[];
  try{
    const browser=await launch(),version=browser.version();
    try{
      for(const seq of order(ctx.plan.shots)){
        const page=await pageRun(ctx,server,browser,openGame,seq,base,dir);
        pages.push(page);write(join(dir,'page-'+pages.length+'.json'),JSON.stringify(page)+'\n');
      }
    }finally{await browser.close();}
    const record={pin:ctx.pin,suite:ctx.suite,version,pages:pages.map(digest)};
    write(join(dir,'run.json'),JSON.stringify(record)+'\n');
  }finally{await server.close();}
}
export async function verifyFilm(ctx,dir){
  const {pin,files,suite,plan}=ctx,{w,h,shots,samples}=plan;
  const src=p=>readFileSync(join(dir,p)),r=JSON.parse(src('run.json'));
  eq(r.pin,pin);eq(r.suite,suite);assert(r.version);
  const seqs=order(shots),first=new Map(),pairs=[],traffic=[];
  eq(r.pages.length,seqs.length);
  for(const [i,seq] of seqs.entries()){
    const page=JSON.parse(src('page-'+(i+1)+'.json'));
    eq(digest(page),r.pages[i]);eq([page.errors,page.fail],[[],[]]);
    eq(page.q,{mode:'capture',tier:'film',take:seq[0][0],w,h,...samples?{samples}:{}});
    // The setup reflection can use a shadow map. It must not already have
    // run a scene or screen pass for a shot before the first request.
    const initial=checkInfo(page.info,seq[0][0],ctx,plan).frame.passes;
    eq([initial.scene,initial.screen],[0,0]);
    traffic.push(verifyTraffic(page.requests,files,page.q));
    eq(page.frames.map(f=>f.id),seq.map(key));
    for(const [j,f] of page.frames.entries()){
      const [take,n]=seq[j],gl=checkInfo(f.after,take,ctx,plan),hash=f.hash.sha256;
      eq([f.hash.width,f.hash.height,f.draw.frame,f.clock,f.night,gl.frame.drew,gl.frame.passes.scene],
        [w,h,n,{steps:0,pictures:0},null,[w,h],samples??pin.defaults]);
      eq([gl.frame.calls,gl.frame.triangles],[f.draw.calls,f.draw.triangles]);
      assert(f.draw.calls>0&&f.draw.triangles>0&&/^[a-f0-9]{64}$/.test(hash));
      eq([f.view.t,f.view.torch.on],[n/60,true]);
      if(seq.length===1){
        const photo=src(original(f.id,suite));eq(sha(photo),suite==='native'?f.losslessSha:f.pngSha);
        eq(sha(await unpack(photo,w,h)),hash);eq(f.diff,null);
        first.set(f.id,f);
      }else{
        const alone=first.get(f.id);
        eq(f.view,alone.view);eq(f.hash,alone.hash);eq(f.diff,{pixels:0,peak:0});
        if(j)pairs.push([page.frames[j-1].id,f.id]);
      }
    }
  }
  eq(new Set([...first.values()].map(f=>f.hash.sha256)).size,shots.length);
  eq(pairs.map(([,b])=>b).sort(),shots.map(key).sort());
  for(const t of traffic)eq(t,traffic[0]);
  const controls=[Buffer.alloc(12),Buffer.alloc(12)];controls[1].set([1,2,3],4);
  eq(differences(...controls),{pixels:1,peak:3});
  const hashes=Object.fromEntries([...first].map(([id,f])=>[id,f.hash.sha256]));
  // The historical reports retained only 16 hex digits. Separate that
  // continuity comparison from equality within the new captures.
  const drift=suite==='sample'?shots.filter(s=>!hashes[key(s)].startsWith(prefix[s[1]])).map(key):[];
  return {suite,version:r.version,card:first.values().next().value.after.gl.card,w,h,
    samples:samples??pin.defaults,first:shots.length,after:pairs.length,frames:2*shots.length+1,
    pages:seqs.length,requests:traffic.reduce((n,t)=>n+t.requests,0),resources:traffic[0],
    hashes,pairs,drift,run:sha(src('run.json'))};
}
export function context(root,suite){
  assert(Object.hasOwn(suites,suite));return {...localFilm(root),suite,plan:suites[suite]};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [root,out,suite,flag]=process.argv.slice(2);
  eq(dirname(resolve(out)),resolve('out/work'));assert(!flag||flag==='--verify');
  const ctx=context(root,suite);
  if(!flag)await run(ctx,out);
  const result=await verifyFilm(ctx,out);
  ctx.site.clean();console.log(JSON.stringify(result,null,1));
  console.log('FRAME ORDER PASS',digest(result));
  process.exit(result.drift.length?2:0);
}
