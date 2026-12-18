// QA 15: compare the catches in nine *consecutive* nights, no reloads.
// node tools/lib/catch-live.mjs CHECKOUT NEW_TAG [--plan]
// Compiled game on disk, same SHA as the earlier XR, light and memory tests.
// No game settings or random calls changed. One WebGL view, sound disabled.
import {execFileSync} from 'node:child_process';
import {existsSync,mkdirSync,readFileSync,realpathSync,writeFileSync} from 'node:fs';
import {join,resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import {isDeepStrictEqual} from 'node:util';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {observePage,title} from './statue-light-frame.mjs';
import {archive} from './statue-light-pixels.mjs';
import {hz,per,C,cast,seeds,times,planAll,hitTime,keySteps,foot,listen,plain,
  hash,sha,cfg,rules,map} from './catch-routes.mjs';
import {mount} from './catch-stage.mjs';

const [checkout,tag,flag,...extra]=process.argv.slice(2);
assert(checkout && tag && /^[a-z][a-z0-9-]*$/.test(tag));
assert((flag===undefined||flag==='--plan')&&!extra.length);
const root=realpathSync(checkout),dir=resolve('out/work/catches-'+tag);
const load=p=>import(pathToFileURL(join(root,p)).href);
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const read=p=>readFileSync(join(root,p)),json=p=>JSON.parse(read(p));
const rev='8ecbec4b6e2a602e7b6b7004517f0bd011d29b61';
const bundle='9ea3fde9a5f0eab9fcae31549ddb1899a27aa925804a6592d36c22c253ac0232';
const path=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
function clean(){
  assert.equal(git('rev-parse','HEAD'),rev);
  assert.equal(git('rev-parse','HEAD^{tree}'),'3aa3576d63b7b85a195005d554a0fd75bded0d73');
  assert.equal(git('status','--porcelain','--','src','data','config','public','tools','package*.json','index.html','vite.config.js'),'');
  assert.equal(sha(read('dist/'+path)),bundle);
  assert.equal(json('node_modules/three/package.json').version,'0.187.0');
  assert.deepEqual(json('config/rules.json'),rules);
  assert.deepEqual(json('config/showcase.json'),cfg);
  assert.deepEqual(json('data/map.json'),map);
}
clean();
const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
assert.equal(ROOT,root);
const {inv,visits}=planAll(),width=1280,height=720,tier='quest',seed=seeds[0];
const book={rev,bundle,inv,seed,width,height,tier,hz,per,C,network:[],visits:[]};
const earlier=new Set();
function schedule({meta:{who,seed}}){
  const primary=!earlier.has(who);
  earlier.add(who);
  const {cut:b,return:r}=keySteps,hit=Math.ceil(hitTime(who)*hz)+3;
  const full=[hit,b-1,b,b+1,r-1,r,r+1];
  const keep=[];
  if(primary){full.push(-2*per);keep.push(-2*per,hit);}
  if(seed===seeds.at(-1))keep.push(b-1,b,r+1);
  const frames=times(who).map(offset=>({offset,full:full.includes(offset),keep:keep.includes(offset)}));
  assert.equal(frames.filter(f=>f.keep).length,keep.length);
  assert.equal(frames.filter(f=>f.full).length,full.length);
  assert(frames.every(f=>!f.keep||f.full));
  return frames;
}
const schedules=visits.map(schedule);
console.log('nine routes',hash(visits.map(v=>v.meta)),'first',seed,'last',seeds.at(-1),
  'samples',schedules.flat().length,'composed pages',schedules.flat().filter(x=>x.full).length,
  'retained full RGB',schedules.flat().filter(x=>x.keep).length);
async function pageBytes(png,keep,store){
  const {data,info}=await sharp(png,{limitInputPixels:width*height}).removeAlpha().raw().toBuffer({resolveWithObject:true});
  assert.deepEqual([info.width,info.height,info.channels],[width,height,3]);
  let nonblack=0,peak=0;
  for(let i=0;i<data.length;i+=3){
    const v=Math.max(data[i],data[i+1],data[i+2]);
    if(v)nonblack++;
    if(v>peak)peak=v;
  }
  const rgb=sha(data),record={nonblack,peak,rgb,png:sha(png)};
  if(keep){
    record.image='data:image/png;base64,'+png.toString('base64');
    assert((await store.save(record,null)).equals(data));
    assert.equal(record.rgb,rgb);
  }
  return record;
}
// Only the normal compiled page, supplied by the same clean checkout as
// the asset corpus. Reject any outside origin, untracked asset or POST.
async function run(){
  assert(!existsSync(dir),'use a new tag');mkdirSync(dir);
  const files=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n').map(p=>p.slice(7)));
  const site=await serve({dist:true}),store=archive(dir,width,height);
  const scripts=[];let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const p=await browser.newPage(opts);
      await p.addInitScript(observePage);
      p.on('response',r=>{
        if(r.url()===site.url+path)scripts.push(r);
        if(r.status()>=400)book.network.push([r.url(),r.status()]);
      });
      p.on('requestfailed',r=>book.network.push([r.url(),r.failure()?.errorText]));
      await p.route('**/*',route=>{
        const req=route.request(),u=new URL(req.url()),key=decodeURIComponent(u.pathname).slice(1);
        if(req.method()!=='GET'||u.origin!==new URL(site.url).origin)return route.abort();
        if(!key||key.startsWith('assets/'))return route.continue();
        if(!files.has(key))return route.abort();
        const disk=realpathSync(join(root,'public',key));
        if(!disk.startsWith(join(root,'public')+sep))return route.abort();
        return route.fulfill({path:disk});
      });
      return p;
    }};
    const {page,info,errors}=await openGame(ctx,site.url,{mode:'live',seed,tier,sound:0},{width,height});
    book.errors=errors;book.card=info.gl.card;book.loaded=sha(await scripts[0].body());
    assert.equal(book.loaded,bundle);assert(rev.startsWith(info.commit));
    assert.deepEqual([info.tier,info.seed,info.mode],[tier,seed,'live']);
    book.title=await page.evaluate(title);
    assert.deepEqual(book.title,[true,'statue',true,0]);
    await page.evaluate('window.__foot=('+foot.toString()+');window.__listen=('+listen.toString()+');void 0');
    book.actors=await page.evaluate(mount,{hz,cast,width,height});
    console.log('loaded',book.loaded,book.card,'rig nodes/head vertices',book.actors.map(a=>[a.nodes.length,a.headVertices]));
    for(const [i,{meta,seq,trace}] of visits.entries()){
      const {seed,who}=meta,frames=[];
      const entry=await page.evaluate(x=>window.__court.prepare(x),{seed,who,seq});
      await page.keyboard.press('Enter');
      console.log('entered',entry,seed,who,meta.body);
      for(const s of schedules[i]){
        const f=await page.evaluate(x=>window.__court.frame(x),s);
        if(s.full){
          const png=await page.screenshot({type:'png',timeout:60000});
          assert.deepEqual(await page.evaluate(()=>window.__game.clock()),f.clock);
          f.page=await pageBytes(png,s.keep,store);
        }
        frames.push(f);
        if(s.full||s.offset===0)console.log(seed,s.offset,f.phase,'k',f.caught?.k??'-',
          'draw',f.pose?.calls??'-','head',f.pose?.distance.toFixed(4)??'-',
          'overlay',f.screen.black,'nonblack',f.page?.nonblack??'-','title',f.screen.starts.key);
      }
      const end=await page.evaluate(()=>window.__court.end());
      const match=isDeepStrictEqual(plain(end.trace),trace);
      const record={entry,meta,match,frames,...end};
      const bytes=Buffer.from(JSON.stringify(record)),gz=gzipSync(bytes,{level:9});
      assert(gunzipSync(gz).equals(bytes));
      const file='start-'+seed+'.json.gz';
      writeFileSync(join(dir,file),gz,{flag:'wx'});
      book.visits.push({file,seed,who,match,raw:sha(bytes),gz:sha(gz)});
      console.log('done',seed,match,sha(gz),end.result.line,end.transitions);
      if(!match)for(const key of ['feet','rows']){
        const j=end.trace[key].findIndex((v,j)=>hash(plain(v))!==hash(trace[key][j]??null));
        if(j>=0)console.log('different',key,j,end.trace[key][j],trace[key][j]);
      }
    }
    book.end=await page.evaluate(()=>window.__court.endRun());
    book.scripts=scripts.length;
    await page.close();await browser.close();browser=null;
  }finally{
    if(browser)await browser.close();
    await site.close();
    if(book.errors?.length || book.network.length)console.error(book.errors,book.network);
  }
  clean();
  const data=JSON.stringify(book)+'\n';
  writeFileSync(join(dir,'study.json'),data,{flag:'wx'});
  console.log('study SHA-256',sha(data),'scripts',book.scripts,'end',book.end.clock);
  assert.equal(book.scripts,1);
  assert.deepEqual(book.errors,[]);assert.deepEqual(book.network,[]);
  assert(book.visits.every(v=>v.match));
}
if(!flag){
  try{await run();}catch(e){console.error(e);process.exit(1);}
  process.exit(0);
}
