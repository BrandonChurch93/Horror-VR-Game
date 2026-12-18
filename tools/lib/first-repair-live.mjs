// R437. node tools/lib/first-repair-live.mjs GAME_ROOT PACE NEW_TAG [--small]
// One fresh, live desktop page per recording. No editing a pose, source, session,
// tablet, light, sound or inventory. Run first-repair-check.mjs on the saved files.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {replay,checkpoints,photoSteps,revision,tree,seed,sha} from './first-repair-plan.mjs';

const [root,pace,tag,option] = process.argv.slice(2);
const small = option==='--small';
assert.equal(process.argv.length,small?6:5);
assert(/^[a-z0-9-]+$/i.test(tag) && ['run','walk','sneak'].includes(pace));
const base = path.resolve(root), out = path.resolve('out/work/first-repair-'+tag);
const git = (...args) => execFileSync('git',args,{cwd:base,encoding:'utf8'}).trimEnd();
const load = s => import(pathToFileURL(path.join(base,s)).href);
const {ROOT,serve,launch,openGame} = await load('tools/lib/harness.mjs');
const {framesCtx,framesOf} = await load('tools/play-lib.mjs');
assert.equal(base,ROOT);
const scripts = fs.readdirSync(path.join(base,'dist/assets')).filter(s=>/^index-.*\.js$/.test(s));
assert.equal(scripts.length,1);
const script = 'assets/'+scripts[0], scriptHash = () => sha(fs.readFileSync(path.join(base,'dist',script)));
const hash = scriptHash(), assets = fs.realpathSync(path.join(base,'public'));
function clean() {
  assert.equal(git('rev-parse','HEAD'),revision);
  assert.equal(git('rev-parse','HEAD^{tree}'),tree);
  assert.equal(git('status','--porcelain','--','src','data','public','config','index.html','package*.json','vite.config.js',
    'tools/lib/harness.mjs','tools/lib/world-node.mjs','tools/play-lib.mjs'),'');
  assert.equal(scriptHash(),hash);
}
clean();
const plan = await replay(base,pace), size = small ? {width:640,height:360} : {width:1280,height:720};
const query = {mode:'live',tier:'desktop',seed}, photos = new Set(photoSteps(pace));
const report = {revision,tree,script,hash,query,pace,size,inputs:plan.inputHash,prediction:plan.hash,
  samples:[],problems:[],photos:{},assets:0,complete:false};
fs.mkdirSync(out);
const save = () => fs.writeFileSync(path.join(out,'record.json'),JSON.stringify(report)+'\n');
save();
const browser = await launch();
let server;
try {
  server = await serve({dist:true});
  let served;
  const ctx = framesCtx({browser:{newPage:async opts=>{
    const p = await browser.newPage(opts);
    p.on('response',r=>{
      if (r.url()===server.url+script) served=r;
      if (r.status()>=400) report.problems.push([new URL(r.url()).pathname,r.status()]);
    });
    p.on('requestfailed',r=>report.problems.push([new URL(r.url()).pathname,r.failure()?.errorText]));
    await p.route('**/*',route=>{
      const req=route.request(), url=new URL(req.url());
      if (url.origin!==new URL(server.url).origin || req.method()!=='GET') return route.abort();
      const key=decodeURIComponent(url.pathname).slice(1);
      if (!key || key.startsWith('assets/')) return route.continue();
      // Vite may omit public/ from the compiled worktree. Never copy or replace it.
      const f=path.resolve(assets,key);
      if (!f.startsWith(assets+path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile() ||
          !fs.realpathSync(f).startsWith(assets+path.sep)) return route.abort();
      report.assets++;
      return route.fulfill({path:f});
    });
    return p;
  }}});
  const {page,info,errors} = await openGame(ctx.browser,server.url,query,size);
  const G = (fn,arg)=>page.evaluate(fn,arg), frames = framesOf({G});
  report.errors = errors; report.version = browser.version();
  report.info = {tier:info.tier,commit:info.commit};
  assert.equal(info.tier,query.tier);
  assert.equal(info.commit,git('rev-parse','--short','HEAD'));
  assert(served?.ok());
  report.served = sha(await served.body()); assert.equal(report.served,hash);
  await page.waitForFunction(()=>window.__game.screen().starts.key);
  await page.mouse.move(size.width/2,size.height/2);
  report.start = await G(()=>{
    const g=window.__game, screen=g.screen(), t=window.__trip={input:[],beats:[],pictures:[]};
    window.__frames.inc=0; g.holdAt(0);
    for (const type of ['keydown','keyup','mousedown','mouseup','mousemove']) addEventListener(type,e=>{
      const motion=type==='mousemove';
      t.input.push({type,step:g.clock().steps,code:motion?[e.movementX,e.movementY]:e.code??e.button,
        trusted:e.isTrusted,repeat:!!e.repeat,locked:!!document.pointerLockElement});
    },true);
    g.onSounds((sounds,told,session)=>{
      t.session=session;
      const b=session.body.state, n=session.night, listener=n.C.find(c=>c.id==='listener');
      const cue=sounds.find(a=>a.what==='music');
      t.beats.push({
        pose:[b.steps,b.x,b.z,b.yaw,b.pitch,Number(b.tablet)],work:[n.P.fixing,n.jobs[0]?.prog??0],
        step:b.steps,t:n.t,told,near:cue?.near,fixing:sounds.some(a=>a.what==='fixing' && a.job==='J4' && a.loud),
        listener:{awake:listener.awake,heardAt:listener.heardAt,mode:listener.mode},
        cues:sounds.filter(a=>['steps','knocked','wake','fault starts','hunt starts','fixing','scream','catch hit','fault fixed'].includes(a.what)),
      });
    });
    return {phase:g.night().phase,ready:screen.starts.key,previous:screen.last,steps:g.clock().steps};
  });
  await page.keyboard.press('Enter');
  await frames.wait(2);
  await page.waitForFunction(()=>window.__game.mouse().locked || window.__game.mouse().free);
  report.home = await G(()=>{
    const g=window.__game,n=g.night();
    g.holdAt();
    return {phase:n.phase,seed:n.seed,night:n.night,bot:n.brain,step:n.step,player:n.player,
      mouse:g.mouse(),steps:g.clock().steps};
  });
  const home=report.home;
  assert(home.mouse.locked && !home.mouse.free && !home.bot);
  assert.deepEqual([home.phase,home.night,home.seed,home.step],['night',1,seed,0]);
  console.log(pace,'seed',home.seed,'pointer locked, title to',home.player.room,hash);

  // On a slow CPU, park the next request for a *duplicate* picture at zero
  // elapsed game time. Release the queue in order through the original test
  // RAF, on a real animation frame. Don't call the game loop or edit the game.
  if (small) {
    report.parkedAt=await G(async()=>{
      const g=window.__game,f=window.__frames;
      const raf=window.requestAnimationFrame.bind(window),cancel=window.cancelAnimationFrame.bind(window);
      const queue=new Map();
      let key=0;
      window.requestAnimationFrame=fn=>{ queue.set(--key,fn);return key; };
      window.cancelAnimationFrame=id=>id<0?queue.delete(id):cancel(id);
      await new Promise(resolve=>raf(resolve)); // drain the old zero-time frame
      window.__trip.frame=after=>{
        for (const [id,fn] of queue) { queue.delete(id); raf(fn); }
        raf(after);
      };
      return g.clock();
    });
    assert.equal(report.parkedAt.steps,home.steps); save();
  }

  // Vary real seconds per picture, never the number/length of the body's steps.
  // All elapsed steps go through Clock.feed. Guard every individual draw.
  const advance = n => G(([n,dt])=>new Promise((resolve,reject)=>{
    const g=window.__game, f=window.__frames;
    function feed(left) {
      const {steps,alpha,pictures}=g.clock(), k=Math.min(58,left);
      f.inc=(k+.25-alpha)*dt;
      const draw=window.__trip.frame ?? window.requestAnimationFrame.bind(window);
      draw(()=>{
        f.inc=0;
        const next=g.clock().steps;
        if (window.__trip.frame && g.clock().pictures!==pictures+1) return reject(new Error('unexpected draw at '+steps));
        if (next!==steps+k) return reject(new Error('clock at '+steps+': '+(next-steps)+' instead of '+k));
        window.__trip.pictures.push([steps,next]);
        if (left>k) feed(left-k);
        else resolve(next);
      });
    }
    feed(n);
  }),[n,plan.dt]);
  async function snap(stage,photo) {
    const a = await G(stage=>{
      const g=window.__game, t=window.__trip, s=t.session, b=s.body.state, n=g.night(), sc=g.screen();
      const dom = text=>{
        if (!text) return null;
        const els=[...document.querySelectorAll('#screens div')].filter(e=>e.textContent===text && e.offsetHeight>0);
        if (els.length!==1) return {count:els.length};
        const el=els[0], r=el.getBoundingClientRect();
        return {text:el.innerText,x:r.left,y:r.top,w:r.width,h:r.height,
          inside:r.left>=0 && r.top>=0 && r.right<=innerWidth && r.bottom<=innerHeight,
          visible:el.checkVisibility({opacityProperty:true,visibilityProperty:true})};
      };
      return {stage,steps:g.clock().steps,pose:[b.steps,b.x,b.z,b.yaw,b.pitch,Number(b.tablet)],
        work:[s.night.P.fixing,s.night.jobs[0]?.prog??0],bodyPrompt:b.prompt,pace:b.pace,torch:b.torch,
        phase:n.phase,bot:n.brain,clock:n.clock,rule:n.step,t:n.t,player:n.player,water:n.effects.water,
        jobs:n.faults,result:n.result,mouse:g.mouse(),caught:n.caught,black:sc.black,
        prompt:sc.prompt,promptAt:sc.promptAt,dom:dom(sc.prompt),said:sc.said,tablet:sc.tablet,strip:sc.tabletWords,
        title:sc.title,last:sc.last,lastDOM:sc.title?dom(sc.last):null,starts:sc.starts};
    },stage);
    report.samples.push(a);
    if (small) {
      const partial=await G(()=>{
        const {input,beats,pictures}=window.__trip;
        return {input,beats,pictures};
      });
      Object.assign(report,partial);
      console.log('checkpoint',stage,'rule',a.rule,'steps',a.steps,'inputs',partial.input.length);
    }
    save();
    assert.equal(a.steps-home.steps,typeof stage==='number'?stage:plan.end+stage.after);
    if (photo) {
      const file = (typeof stage==='number'?'step-'+stage:stage.name)+'.jpg';
      const jpg = await page.screenshot({type:'jpeg',quality:96,timeout:60000});
      assert.equal(await G(()=>window.__game.clock().steps),a.steps);
      fs.writeFileSync(path.join(out,file),jpg,{flag:'wx'});
      report.photos[file]={steps:a.steps,sha:sha(jpg),bytes:jpg.length}; save();
    }
    return a;
  }
  let x=size.width/2,y=size.height/2,at=0;
  const stops=checkpoints(plan);
  for (const c of plan.list) {
    assert.equal(at,c.start);
    if (c.dx || c.dy) { x+=c.dx; y+=c.dy; await page.mouse.move(x,y); }
    for (const code of c.tap) await page.keyboard.press(code);
    for (const code of c.hold) await page.keyboard.down(code);
    for (const next of stops.filter(k=>k>c.start && k<=c.end)) {
      at=(await advance(next-at))-home.steps;
      assert.equal(at,next);
      if (at===c.end) for (const code of [...c.hold].reverse()) await page.keyboard.up(code);
      const a=await snap(at,photos.has(at));
      if (at===c.end || a.prompt) console.log(c.name,at,a.phase,a.pose.slice(1,3).map(v=>v.toFixed(3)),
        a.strip?.lines?.at(-1) || a.prompt || '-',a.work);
      assert.equal(a.pose[0],at);
      if (at<plan.end) assert(a.mouse.locked && a.phase==='night');
    }
  }
  const {turn,face,black}=plan.rules.stage.catch;
  for (const [name,time] of [['face',turn+face/2],['black',turn+face+black/2],['title',turn+face+black]]) {
    const after=Math.round(time/plan.dt),target=plan.end+after;
    at=(await advance(target-at))-home.steps;
    if (name==='title') {
      if (small) {
        report.unparkedAt=await G(async()=>{
          for(let n=0;n<3;n++) await new Promise(resolve=>window.__trip.frame(resolve));
          return window.__game.clock();
        });
        assert.equal(report.unparkedAt.steps,home.steps+target);
      } else await frames.wait(3);
    }
    const a=await snap({name,after},true);
    console.log(name,a.phase,a.caught?.k,a.black,a.last);
  }
  const observations=await G(()=>{
    const {input,beats,pictures}=window.__trip;
    return {input,beats,pictures};
  });
  Object.assign(report,observations); save();
  assert.deepEqual(report.problems,[]); assert.deepEqual(errors,[]);
  clean();
  report.complete=true; save();
  console.log('Recorded',pace,report.samples.length,'samples',report.beats.length,'rule steps',Object.keys(report.photos).length,'photos');
} catch (e) {
  report.incomplete=String(e); save(); throw e;
} finally {
  await browser.close(); await server?.close();
}
