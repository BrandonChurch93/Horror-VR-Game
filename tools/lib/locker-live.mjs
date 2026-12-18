// node tools/lib/locker-live.mjs <clean compiled game checkout> <fresh tag>
// One ordinary desktop night, with the public R199 test stop at input and
// photo boundaries. No virtual clock, bot, speed setting, tuning or spawn.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve,sep} from 'node:path';
import {gzipSync} from 'node:zlib';
import {checkout,game,js,query,sha,size,small,stops,predict} from './locker-night.mjs';

const [dir,tag,...extras]=process.argv.slice(2);
assert(dir && tag && !extras.length && (tag==='--plan'||/^[a-z][a-z0-9-]*$/.test(tag)));
const site=checkout(dir),plan=await predict(site);
const {root,git,asset,clean}=site;
const {ROOT,serve,launch,openGame}=await site.load('tools/lib/harness.mjs');
assert.equal(ROOT,root);
assert.equal(plan.head.stops,'c88fc1b7557e04891a21f1130433b6372cbb4f4f34e5619e58f0c81dd21a2d93');
assert.equal(plan.head.trace,'39045ca593839ddc58d362efe124560b690c9202ffe11b5b246cf6d3b18201e8');
assert.equal(plan.head.rules,'9cc5e4532d00933f8096b82b26fa9746a11f9033681df77df252ca9fdd5fb14e');
console.log('Single route',plan.head.rules,'prediction:',plan.head.count,plan.head.clock,plan.head.result.reason);
if(tag!=='--plan') await run();

// Only watch the real three.js scene. The empty group in front of the
// doors is a marker. The last ten boxes are the actual nine links and lock
// in this revision of src/game/things.js; save those matrices as well.
function observeScene(){
  const scenes=[];
  const tap=new EventTarget();
  tap.addEventListener('observe',e=>{if(e.detail?.isScene) scenes.push(e.detail);});
  window.__THREE_DEVTOOLS__=tap;
  window.__doorSnapshot=()=>{
    const group=scenes.map(s=>s.children.find(c=>c.name==='night things')).find(Boolean);
    const ref=group?.children.find(c=>c.name==='front door chain');
    const boxes=group?.children.find(c=>c.name==='night things: boxes');
    if(!ref||!boxes)return null;
    const end=boxes.count*16;
    return {at:ref.position.toArray(),rx:ref.rotation.x,group:group.visible,visible:boxes.visible,
      count:boxes.count,m:Array.from(boxes.instanceMatrix.array.slice(end-160,end))};
  };
}

function observe(){
  const g=window.__game, d=window.__locker={keys:[],phases:[],beats:[],end:[],times:[],loss:0};
  const round=x=>Number(x.toFixed(7));
  const target=b=>[b.steps,round(b.x),round(b.z),round(b.yaw),round(b.pitch),b.phase,b.hidden,b.torch,b.tablet,b.cam];
  const stamp=()=>({run:g.clock().steps,pictures:g.clock().pictures,ms:Math.round(performance.now())});
  d.pose=()=>d.session?target(d.session.body.state):null;
  d.visible=text=>{
    if(!text)return null;
    const els=[...document.querySelectorAll('#screens div')].filter(e=>e.textContent===text&&e.offsetHeight>0);
    if(els.length!==1)return {count:els.length};
    const e=els[0],b=e.getBoundingClientRect();
    return {text:e.innerText,visible:e.checkVisibility({opacityProperty:true,visibilityProperty:true}),
      inside:b.left>=0&&b.top>=0&&b.right<=innerWidth&&b.bottom<=innerHeight,
      rect:[b.left,b.top,b.width,b.height]};
  };
  g.holdAt(0);
  const view=document.getElementById('view');
  view.addEventListener('webglcontextlost',()=>d.loss++);
  for(const type of ['keydown','keyup','mousedown','mouseup','mousemove']) addEventListener(type,e=>{
    const value=type==='mousemove'?[e.movementX,e.movementY]:e.code??e.button;
    d.keys.push({type,value,step:g.clock().steps,phase:g.screen().phase,
      repeat:!!e.repeat,locked:document.pointerLockElement===view,trusted:e.isTrusted});
  },true);
  g.onScreen(phase=>d.phases.push({phase,...stamp()}));
  g.onSounds((audio,events,s)=>{
    d.session=s;
    const n=s.night,b=s.body.state;
    // As in the Node prediction: before this body's movement, after the rule.
    d.beats.push({t:n.t,step:n.step,pose:target(b),hidden:n.P.hidden,flash:n.P.flash,tablet:n.P.tablet,
      jobs:n.jobs.map(j=>[j.code,j.prog,j.fixedAt]),events,
      cues:audio.filter(a=>!['music','heartbeat','breath','creature','fault'].includes(a.what)),
      near:audio.find(a=>a.what==='music').near,
      actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node]),...stamp(),
      clock:s.clock,seed:s.seed,speed:g.speed(),brain:!!s.brain,locked:document.pointerLockElement===view});
  });
  // Native animation frames only; observing the transition does not hold it.
  const watch=()=>{
    if(d.phases.length>=3){
      const sc=g.screen(),n=g.night();
      d.end.push({...stamp(),phase:sc.phase,t:n.t,step:n.step,words:sc.words,closing:sc.closing,
        clock:n.clock,mask:sc.hidden,black:sc.black,title:sc.title,last:sc.last,
        dom:d.visible(sc.words||sc.last),chain:window.__doorSnapshot()});
      if(sc.title||d.end.length>900)return;
    }
    requestAnimationFrame(watch);
  };
  requestAnimationFrame(watch);
}

function sample(name){
  const g=window.__game,d=window.__locker,s=g.screen(),n=g.night();
  const view=document.getElementById('view');
  const m=[...document.querySelectorAll('#screens div')].find(x=>x.style.background.includes('linear-gradient'));
  return {name,ts:Math.round(performance.now()),phase:n.phase,night:n.night,clock:n.clock,step:n.step,t:n.t,
    page:g.clock(),speed:g.speed(),brain:!!n.brain,player:n.player,pose:d.pose(),seed:n.seed,order:n.order,
    viewport:[innerWidth,innerHeight,view.width,view.height],mouse:g.mouse(),result:n.result,faults:n.faults,
    prompt:s.prompt,said:s.said,tablet:s.tablet,words:s.tabletWords,tiles:s.tabletTiles,face:s.tabletFace,
    mask:s.hidden,gradient:m?.style.background,opacity:m?.style.opacity,title:s.title,last:s.last,starts:s.starts,
    closing:s.words,black:s.black,dom:d.visible(s.prompt||s.words||s.last),history:s.nights,
    chain:window.__doorSnapshot()};
}

async function run(){
  const out=resolve('out/work/locker-'+tag);
  fs.mkdirSync(out);
  const report={prediction:plan.head,asset,query,shots:{},holds:[],samples:[],beats:[],requests:[],errors:[],bad:[],complete:false};
  function save(){
    const tmp=join(out,'save.gz');
    fs.writeFileSync(tmp,gzipSync(JSON.stringify(report),{level:4}));
    fs.renameSync(tmp,join(out,'record.json.gz'));
  }
  const pub=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n').map(p=>p.slice(7)));
  save();
  const server=await serve({dist:true});
  let browser,page,script;
  async function collect(){
    const piece=await page.evaluate(start=>{
      const d=window.__locker;
      return {keys:d.keys,phases:d.phases,beats:d.beats.slice(start),end:d.end,loss:d.loss};
    },report.beats.length);
    report.beats.push(...piece.beats);
    const {keys,phases,end,loss}=piece;
    Object.assign(report,{keys,phases,end,loss});save();
  }
  try {
    browser=await launch();
    const ctx={newPage:async opts=>{
      const p=await browser.newPage(opts);
      await p.addInitScript(observeScene);
      p.on('response',r=>{
        if(r.url()===server.url+asset)script=r;
        if(!r.ok()&&r.status()!==304)report.bad.push([r.url(),r.status()]);
      });
      p.on('requestfailed',r=>report.bad.push([r.url(),r.failure()?.errorText]));
      await p.route('**/*',route=>{
        const req=route.request(),u=new URL(req.url()),key=decodeURIComponent(u.pathname).slice(1);
        if(req.method()!=='GET'||u.origin!==new URL(server.url).origin)return route.abort();
        report.requests.push(key);
        if(!key||key.startsWith('assets/'))return route.continue();
        if(!pub.has(key))return route.abort();
        const file=fs.realpathSync(join(root,'public',key));
        if(!file.startsWith(join(root,'public')+sep))return route.abort();
        return route.fulfill({path:file});
      });
      return p;
    }};
    const visit=await openGame(ctx,server.url,query,size);
    page=visit.page;
    const {info,errors}=visit;
    report.errors=errors;
    report.version=browser.version();
    report.served=sha(await script.body());
    assert.equal(report.served,js);
    report.info={mode:info.mode,tier:info.tier,seed:info.seed,commit:info.commit};
    assert(game.startsWith(info.commit));
    assert.deepEqual([info.mode,info.tier,info.seed],['live','desktop',query.seed]);
    await page.waitForFunction(()=>window.__game.screen().starts.key);
    await page.mouse.move(size.width/2,size.height/2);
    await page.evaluate(observe);
    report.start=await page.evaluate(sample,'start');save();
    console.log(report.version,report.info,report.served,report.requests.length,'local requests');
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.screen().phase==='night'&&window.__game.mouse().locked);
    const base=await page.evaluate(()=>window.__game.clock().steps);
    report.base=base;
    let large=true;
    async function format(wide){
      if(wide===large)return;
      const v=wide?size:small;
      await page.setViewportSize(v);
      await page.waitForFunction(({width,height})=>{
        const c=document.querySelector('#view');return c.width===width&&c.height===height;
      },v,{timeout:60000});
      await page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))));
      large=wide;
    }
    async function photo(a){
      const data=await page.screenshot({type:'jpeg',quality:95,timeout:60000});
      const after=await page.evaluate(sample,a.name+'-after');
      fs.writeFileSync(join(out,a.name+'.jpg'),data,{flag:'wx'});
      report.shots[a.name]={sha:sha(data),bytes:data.length,before:a.page,after:after.page,
        from:a.phase,to:after.phase,words:[a.closing,after.closing],dark:[a.black,after.black]};
      save();
      if(a.phase==='night')assert.equal(after.page.steps,a.page.steps);
    }
    for(const row of stops){
      if(row.rule){
        const start=await page.evaluate(n=>{
          const g=window.__game;
          return [g.holdAt(n),g.clock().steps,Math.round(performance.now())];
        },row.rule);
        report.holds.push(start);
        // Keep useful evidence even if a very slow machine hits its job limit.
        let done=false;
        while(!done){
          const state=await page.evaluate(target=>new Promise(res=>{
            const g=window.__game,d=window.__locker,last=d.beats.length;
            const test=()=>{
              const n=g.night();
              if(n.phase!=='night'||n.step>=target||d.beats.length-last>=120)res([n.phase,n.step,n.t]);
              else requestAnimationFrame(test);
            };
            test();
          }),row.rule);
          done=state[0]!=='night'||state[1]>=row.rule;
          if(!done||state[0]!=='night'){
            await collect();
            console.log('Saved',report.beats.length,'callbacks through',state[2],'s at',new Date().toISOString());
          }
          assert.equal(state[0],'night');
        }
      }
      if(row.photo)await format(true);
      const a=await page.evaluate(sample,row.name);
      report.samples.push(a);
      await collect();
      console.log(row.name,a.step,a.page.steps-base,a.clock,a.pose?.[5],a.words?.lines??a.prompt);
      assert.deepEqual([a.phase,a.night,a.seed,a.step,a.brain,a.speed,a.mouse.locked,a.page.steps-base],
        ['night',1,1,row.rule,false,1,true,row.steps]);
      if(row.rule)assert.deepEqual(a.pose,plan.points.find(p=>p.name===row.name).pose);
      if(row.photo)await photo(a);
      if(['quiet','first','second','third'].includes(row.name))await format(false);
      for(const [type,value] of row.events){
        if(type==='mousemove')await page.mouse.move(size.width/2+value[0],size.height/2+value[1]);
        else if(type==='keydown')await page.keyboard.down(value);
        else await page.keyboard.up(value);
      }
    }
    report.release=await page.evaluate(()=>window.__game.holdAt());
    await page.waitForFunction(()=>window.__locker.phases.length>=3,null,{timeout:90000});
    // Keep the real page, including the overlay, not a canvas with added type.
    const early=await page.evaluate(sample,'doors');
    report.samples.push(early);
    if(early.phase==='dawn')await photo(early);
    await page.waitForFunction(()=>{
      const s=window.__game.screen();return s.closing||s.title;
    },null,{timeout:90000});
    const late=await page.evaluate(sample,'words');
    report.samples.push(late);
    if(late.phase==='dawn')await photo(late);
    await page.waitForFunction(()=>window.__game.screen().starts.key,null,{timeout:90000});
    const last=await page.evaluate(sample,'back');
    report.samples.push(last);await photo(last);
    await collect();
    clean();
    console.log('Return',report.phases,report.beats.length,last.last,report.end.length,'end frames');
    assert.deepEqual(report.errors,[]);assert.deepEqual(report.bad,[]);assert.equal(report.loss,0);
    report.complete=true;save();
  } catch(e){
    report.failure=String(e);
    try {if(page)await collect();}catch{}
    save();throw e;
  } finally {
    await browser?.close();await server.close();
  }
}
