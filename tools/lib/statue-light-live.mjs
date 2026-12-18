// QA 13, lead 924. One fresh page per route; no prior footage, bot,
// stand(), put(), tuning, time in a physical headset or video export.
// node tools/lib/statue-light-live.mjs CHECKOUT TAG beam|room|moon [quest|desktop] [--return] [--plan]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,realpathSync,existsSync,mkdirSync} from 'node:fs';
import {join,resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {archive,sha,pair,response} from './statue-light-pixels.mjs';
import {observePage,title,walk,installReadback} from './statue-light-frame.mjs';

const [checkout,tag,which,tier='quest',...opts]=process.argv.slice(2);
const plan=opts.includes('--plan'),returning=opts.includes('--return');
assert(checkout && tag && /^[a-z][a-z0-9-]*$/.test(tag));
assert(['beam','room','moon'].includes(which) && ['quest','desktop'].includes(tier));
assert(opts.length===Number(plan)+Number(returning) && (!returning||which==='beam'));
const root=realpathSync(checkout),dir=resolve('out/work/light-'+tag);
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
const {BODY_HZ:hz,BODY_PER_RULE:per,RULES_DT}=await load('src/core/time.js');
const {blankIntent}=await load('src/game/input.js');
const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
assert.equal(ROOT,root);
const map=json('data/map.json'),nav=json('data/nav.json'),rules=json('config/rules.json');
const cfg=json('config/showcase.json'),lamp=rules.stage.lamp;
const {moon,torch}=cfg.look,plinth=map.furn.find(f=>f.id==='home_plinth').h;
const lamps=json('data/lampspots.json').spots.filter(o=>o.room==='sculpture')
  .map(o=>[o.x,o.lamp,o.z,lamp.candelaOf[o.code]??lamp.candela]);
const {node}=nav.creatures[0],switchAt=nav.switches.find(v=>v.room==='sculpture');
const target=[nav.x[node],nav.y[node]],sw=[switchAt.x,switchAt.y],door=map.doors.find(p=>p.code==='D20');
const startWake=rules.wakes[0]+rules.wakeWait,w=startWake*hz,active=w+rules.wakeTell*hz;
const walking=5*hz/rules.player.walk,wall=which==='room';
const route={which,hz,blank:blankIntent(),target,sw,door,press:w-3*hz,start:w-2*hz,
  stop:wall?223:walking,look:wall?w-2*hz:walking,breakAt:active+hz,resumeAt:active+hz+2*per};
assert.deepEqual([hz,per,RULES_DT,w,active,walking,door.a,door.b,plinth,lamps.length,rules.stage.wakeStep],
  [60,15,.25,3000,3300,150,'office','sculpture',.5,2,1]);
const width=1280,height=720,seed=8;
const study={rev,bundle,tier,which,width,height,seed,route,w,active,per,moon,torch,plinth,lamps,
  path:cfg.tiers[tier].draw.path,shadow:cfg.tiers[tier].draw.moonShadowSize,
  court:json('data/rooms.json').sculpture.sha256,network:[],rows:[]};
assert.equal(study.court,sha(read('public/rooms/sculpture.glb')));
// Half-step timestamps, not the integer end poses in the previous ray test.
// A second beam visit fills the interval between the visible beam
// returning and the next reading of the rules, plus the next pose.
if(returning)study.segment='return';
const steps=returning?Array.from({length:per+2},(_,i)=>route.resumeAt+1+i)
  :which==='moon'?[0,1,6,7,8,9,10,15,30,45,60,66,75,105,150,180].map(k=>active+k)
  :[w,w+1,w+per,w+2*per,w+3*per,w+4*per,w+4*per+1,active-1,active,active+1,active+per,active+3*per,
    ...(which==='beam'?[route.breakAt+1,route.breakAt+per+1,route.resumeAt,
      route.resumeAt+1,route.resumeAt+per+1,route.resumeAt+2*per,route.resumeAt+3*per]:[])];
console.log('seed',seed,'walk',which,'setting',tier,study.path,'samples',steps.join(','));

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
    await page.evaluate(walk,route);
    await page.evaluate(installReadback,{width,height,plinth,lamps,moon,torch});
    // Only the approach uses the smaller drawing buffer. Preserve aspect,
    // all steps, map, settings, target and shadow maps. Restore before A.
    const approach=await page.evaluate(({width,height,k})=>{
      const g=window.__game,d=window.__court;
      g.setFormat({width:width/4,height:height/4});
      d.advance(k);
      g.setFormat({width,height});
      return {start:d.start,cross:d.cross,watch:d.watching,prompt:d.prompt,step:g.clock().steps};
    },{width,height,k:steps[0]-per});
    console.log('D20',approach);
    assert.deepEqual(approach.start.slice(0,2),[map.start.x,map.start.y]);
    assert(approach.cross && approach.watch && (!wall||approach.prompt==='E: light on'));
    for(const step of steps){
      const frames=await page.evaluate(({step,which})=>window.__court.sample(step,which),{step,which});
      const [a,b,c]=frames;
      const original=await store.save(a,base);
      const removed=await store.save(b,original);
      const restored=await store.save(c,original);
      assert(restored.equals(original),'restore failed');
      base??=original;
      pair(frames);
      const pose=a.pose;
      for(const x of frames)delete x.pose;
      assert.equal(pose.step,step);assert.equal(pose.shadow,study.shadow);
      const delta=response(original,removed,pose.bounds,width);
      const moonNode=nav.moon[pose.node];
      study.rows.push({pose,frames,delta,moonNode});
      console.log(which,step,pose.t,pose.lit?'lit':'free',pose.drawn.map(v=>v.toFixed(4)).join('/'),
        a.targets.join(','),'changed/head/receiver/other',delta.all.changed,delta.head.up,delta.receiver.up,
        delta.outside.changed,'peak',delta.all.peak);
      if(!a.targets.length)assert.equal(delta.all.changed,0);
      if(study.path==='direct')assert.equal(delta.outside.changed,0);
    }
    study.end=await page.evaluate(()=>window.__court.finish());
    assert.equal(study.end.count,steps.at(-1));
    assert(study.end.history.some(e=>e.type==='wake' && e.t===startWake && e.who==='statue'));
    assert.deepEqual(study.end.history.filter(e=>e.type==='light'),
      wall?[{type:'light',room:'sculpture',t:route.press/hz+RULES_DT}]:[]);
    assert.deepEqual(errors,[]);assert.deepEqual(study.network,[]);
    console.log('end',study.end.count,study.end.history,'browser errors',errors.length,'network errors',study.network.length);
    await page.close();
  }finally{
    if(browser)await browser.close();
    await site.close();
    if(study.errors?.length || study.network.length)console.error(study.errors,study.network);
  }
  clean();
  const result=JSON.stringify(study)+'\n';
  writeFileSync(join(dir,'study.json'),result,{flag:'wx'});
  console.log('study sha256',sha(result),'rows',study.rows.length);
}
if(!plan){
  try{await run();}catch(e){console.error(e);process.exit(1);}
  process.exit(0); // harness has a 90-second readiness timeout
}
