// Lead QA 14: a normal first night in the accepted build. No game changes.
// node tools/lib/listener-live.mjs CHECKOUT NEW_TAG 0|1|16|early|late [--plan]
import assert from 'node:assert/strict';
import {isDeepStrictEqual} from 'node:util';
import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,realpathSync,existsSync,mkdirSync} from 'node:fs';
import {join,resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {observePage,title} from './statue-light-frame.mjs';
import {archive} from './statue-light-pixels.mjs';
import {sha,hash,visit,program,record,foot,note,plain,hz,per,rules} from './listener-walk.mjs';
import {audit} from './listener-memory.mjs';

const [checkout,tag,offset,flag,...other]=process.argv.slice(2);
assert(!other.length && (!flag||flag==='--plan'));
assert(checkout && tag && /^[a-z][a-z0-9-]*$/.test(tag));
const {plan,steps,hiding}=visit(offset),delay=hiding?offset:+offset;
const dir=resolve('out/work/listener-'+tag),root=realpathSync(checkout);
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const read=p=>readFileSync(join(root,p)),json=p=>JSON.parse(read(p));
const load=p=>import(pathToFileURL(join(root,p)).href);
const rev='8ecbec4b6e2a602e7b6b7004517f0bd011d29b61',bundle='9ea3fde9a5f0eab9fcae31549ddb1899a27aa925804a6592d36c22c253ac0232';
const path=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
function clean(){
  assert.equal(git('rev-parse','HEAD'),rev);
  assert.equal(git('rev-parse','HEAD^{tree}'),'3aa3576d63b7b85a195005d554a0fd75bded0d73');
  assert.equal(git('status','--porcelain','--','src','data','config','public','tools','package*.json','index.html','vite.config.js'),'');
  assert.equal(sha(read('dist/'+path)),bundle);
  assert.equal(json('node_modules/three/package.json').version,'0.187.0');
}
clean();
const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
assert.equal(ROOT,root);
assert.deepEqual(json('config/rules.json'),rules);
const seq=program(plan),reference=record(plan),before=audit(reference);
const {seed}=plan,width=1280,height=720,tier='quest';
assert.deepEqual(before.failures,[]);
if(hiding){
  const event=before.history.find(r=>r.sounds.some(v=>v.kind==='entry')),heard=offset==='late';
  assert.equal(event.sounds[0].d,(heard?250:380)*.01); // nav distances are in integer cm
  assert.deepEqual([before.touch.t,before.touch.state,before.touch.age,before.touch.matching,before.end.caught],
    [58.75,'hidden',heard ? .25 : 2,heard,heard]);
  console.log('cupboard',event.t,event.sounds[0],'at contact',before.touch);
}
const study={rev,bundle,seed,delay,tier,width,height,hz,per,plan,commands:hash(seq),
  network:[],frames:[],steps};
assert.equal(study.commands,reference.commands);
console.log('seed',seed,'delay',delay,'intent SHA-256',study.commands,'steps',steps,'through',plan.end);

// The display clock is not the night clock. At a catch the body stops
// reading inputs; the display continues through the lunge and title.
function drive({hz,width,height,seq}) {
  const g=window.__game,d=window.__court,r=d.renderers[0];
  const check=(v,why)=>{if(!v)throw Error(why);};
  const trace=d.trace={feet:[],rows:[]};
  check(g.night().phase==='night' && g.clock().steps===0,'not a new night');
  d.changes=[];g.onScreen(p=>d.changes.push([p,trace.feet.length]));
  g.onSounds((sounds,told,s)=>{
    check(!d.session||d.session===s,'night changed');
    d.session=s;trace.rows.push(window.__note(sounds,told,s));
  });
  check(g.source({name:'QA 14 corridor',read(b,s){
    check(b.steps===trace.feet.length && d.session===s && seq[b.steps],'missing input');
    trace.feet.push(window.__foot(b));
    return seq[b.steps];
  }}),'source');
  d.to=k=>{
    const ms=1000+(k+.5)*1000/hz;
    check(ms>d.now,'repeated display');
    d.loops[0](d.now=ms);
    const clock=g.clock();
    check(clock.steps===k && Math.abs(clock.alpha-.5)<1e-8,'display debt '+JSON.stringify(clock));
    check(g.night().phase!=='night'||trace.feet.length===k,'body count');
  };
  d.advance=k=>{
    while(k-g.clock().steps>58)d.to(g.clock().steps+58);
    d.to(k);
  };
  d.sample=k=>{
    d.advance(k);
    const {phase,t,player,caught,result}=g.night(),clock=g.clock();
    const rig=d.scene.getObjectByName('night creatures').getObjectByName('listener');
    check(r.domElement.width===width && r.domElement.height===height,'format');
    check(!r.getContext().isContextLost(),'graphics lost');
    const drawn=rig.position.toArray();
    if(phase==='night'){
      const p=d.session.creature(2,clock.alpha);
      check(Math.hypot(p.x-drawn[0],p.z-drawn[2])<1e-8,'draw and session');
    }
    return {k,clock,body:trace.feet.length,phase,t,player,caught,result,drawn,
      pose:g.screen().creatures.find(c=>c.name==='listener'),image:r.domElement.toDataURL('image/png')};
  };
}
async function run(){
  assert(!existsSync(dir),'use a new tag');mkdirSync(dir);
  const files=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n').map(p=>p.slice(7)));
  const site=await serve({dist:true});
  const store=archive(dir,width,height);
  let browser,js,base;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const p=await browser.newPage(opts);
      await p.addInitScript(observePage);
      p.on('response',r=>{
        if(r.url()===site.url+path)js=r;
        if(r.status()>=400)study.network.push([r.url(),r.status()]);
      });
      p.on('requestfailed',r=>study.network.push([r.url(),r.failure()?.errorText]));
      await p.route('**/*',route=>{
        const req=route.request(),u=new URL(req.url()),key=decodeURIComponent(u.pathname).slice(1);
        if(req.method()!=='GET'||u.origin!==new URL(site.url).origin)return route.abort();
        if(!key||key.startsWith('assets/'))return route.continue();
        // The tested dist omits a second copy of public/. Only tracked
        // paths from the very same checkout may supply those responses.
        if(!files.has(key))return route.abort();
        const disk=realpathSync(join(root,'public',key));
        if(!disk.startsWith(join(root,'public')+sep))return route.abort();
        return route.fulfill({path:disk});
      });
      return p;
    }};
    const {page,info,errors}=await openGame(ctx,site.url,{mode:'live',tier,seed,sound:0},{width,height});
    study.errors=errors;study.card=info.gl.card;study.loaded=sha(await js.body());
    assert.equal(study.loaded,bundle);assert(rev.startsWith(info.commit));
    assert.deepEqual([info.tier,info.seed,info.mode],[tier,seed,'live']);
    study.title=await page.evaluate(title);
    console.log('title',study.title,study.card);
    assert.deepEqual(study.title,[true,'statue',true,0]);
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    // Install the same pure observers used in Node, before the first tick.
    await page.evaluate('window.__foot=('+foot.toString()+');window.__note=('+note.toString()+');void 0');
    await page.evaluate(drive,{hz,width,height,seq});
    const approach=await page.evaluate(({width,height,k})=>{
      const g=window.__game,d=window.__court;
      g.setFormat({width:width/4,height:height/4});
      d.advance(k);
      g.setFormat({width,height});
      return {feet:d.trace.feet.length,rows:d.trace.rows.length,start:d.trace.feet[0],recent:d.trace.rows.at(-1)};
    },{width,height,k:steps[0]-per});
    console.log('approach',approach.feet,approach.rows,approach.start,approach.recent.t,approach.recent.heardAt);
    for(const step of steps){
      const f=await page.evaluate(k=>window.__court.sample(k),step);
      if(hiding){
        // The browser draws the slit and the prompts outside of WebGL.
        // Preserve the composed page for this pair. Do not substitute a
        // brighter raw canvas for the actual view from the hiding place.
        f.canvasPNG=sha(Buffer.from(f.image.split(',')[1],'base64'));
        f.overlay=await page.evaluate(()=>{
          const {prompt,said,hidden,black,dot}=window.__game.screen();
          return {prompt,said,hidden,black,dot};
        });
        const png=await page.screenshot({type:'png',timeout:12000});
        f.image='data:image/png;base64,'+png.toString('base64');
        assert.deepEqual(await page.evaluate(()=>window.__game.clock()),f.clock);
        console.log('page',f.overlay,'bytes',png.length);
      }
      study.frames.push(f);
      console.log(step,f.phase,f.t,f.body,f.drawn,f.caught?.k);
    }
    const {trace,changes,end}=await page.evaluate(k=>{
      const g=window.__game,d=window.__court;
      g.setFormat({width:320,height:180});
      d.advance(k);
      const {phase,t,result}=g.night();
      return {trace:d.trace,changes:d.changes,end:{phase,t,result,clock:g.clock(),nights:g.screen().nights}};
    },plan.end);
    study.changes=changes;study.end=end;
    console.log('end',end.phase,end.t,changes,'rules',trace.rows.length,'body',trace.feet.length);
    await page.close();
    await browser.close();browser=null;
    const bytes=Buffer.from(JSON.stringify(trace)),gz=gzipSync(bytes,{level:9});
    study.raw=sha(bytes);study.packed=sha(gz);
    writeFileSync(join(dir,'trace.json.gz'),gz,{flag:'wx'});
    for(const f of study.frames){
      const rgb=await store.save(f,base);
      base??=rgb;
    }
    // Browser {feet,rows} and Node {rows,feet} have different key order.
    // Object order is immaterial; array order and every value matter.
    study.match=isDeepStrictEqual(plain(trace),plain(reference.trace));
    if(!study.match)for(const key of ['feet','rows']){
      const j=trace[key].findIndex((v,i)=>hash(plain(v))!==hash(plain(reference.trace[key][i]??null)));
      console.log('first different',key,j,trace[key][j],reference.trace[key][j]);
    }
    console.log('playback match',study.match,'raw',study.raw,'network',study.network,'browser',errors);
  }finally{
    if(browser)await browser.close();
    await site.close();
    if(study.errors?.length || study.network.length)console.error(study.errors,study.network);
  }
  clean();
  const result=JSON.stringify(study)+'\n';
  writeFileSync(join(dir,'study.json'),result,{flag:'wx'});
  console.log('study SHA-256',sha(result),'pictures',study.frames.length);
  assert.deepEqual(study.errors,[]);assert.deepEqual(study.network,[]);
  assert(study.match,'replay differs');
}
if(!flag){
  try{await run();}catch(e){console.error(e);process.exit(1);}
  process.exit(0);
}
