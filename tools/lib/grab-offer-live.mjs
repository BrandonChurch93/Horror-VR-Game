// R431 B — observe the actual seated desktop player. No item or inventory writes.
// node tools/lib/grab-offer-live.mjs BUILD NEW_TAG [--cases run,first,held,break,tablet,drag,edge,through] [--free] [--small] [--photos]
// Refusal is a separate test. Do not change the original mandatory-pickup controls.
// The stand trials use the existing foot/gaze fixture. Edge and through get ONLY
// keys and mouse events from the title. A frozen test clock never drops a body step.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
import {routePlan} from './grab-route-plan.mjs';
import {checkOffers} from './grab-offer-check.mjs';
const {positionals,values}=parseArgs({allowPositionals:true,options:{
  free:{type:'boolean'},small:{type:'boolean'},photos:{type:'boolean'},cases:{type:'string'}
}});
assert.equal(positionals.length,2);
const [root,tag]=positionals,free=!!values.free;
assert(/^[a-z0-9-]+$/i.test(tag));
const wanted=(values.cases??(free?'run,first,held,break,tablet,drag':'run,first,held,break,tablet,edge,through')).split(',');
assert(wanted.length>0&&new Set(wanted).size===wanted.length);
const base=path.resolve(root),folder=path.resolve('out/work/grab-offer-'+tag);
const read=p=>fs.readFileSync(path.resolve(base,p));
const load=p=>import(pathToFileURL(path.resolve(base,p)).href);
const git=(...a)=>execFileSync('git',a,{encoding:'utf8',cwd:base}).trimEnd();
const sha=b=>createHash('sha256').update(b).digest('hex');
const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
const {framesCtx,framesOf}=await load('tools/play-lib.mjs');
const {BODY_DT:dt,BODY_PER_RULE:bpr}=await load('src/core/time.js');
assert.equal(base,ROOT);
const revision=git('rev-parse','HEAD'),short=git('rev-parse','--short','HEAD'),tree=git('rev-parse','HEAD^{tree}');
const script=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[\w-]+\.js)"/)[1];
const hash=sha(read('dist/'+script)),map=JSON.parse(read('data/map.json')),rules=JSON.parse(read('config/rules.json'));
const assets=fs.realpathSync(path.join(base,'public'));
const clean=()=>{
  assert.equal(git('rev-parse','HEAD'),revision);
  assert.equal(git('status','--porcelain','--','src','data','config','public','index.html','tools/play-lib.mjs','tools/lib/harness.mjs','vite.config.js'),'');
  assert.equal(sha(read('dist/'+script)),hash);
};
clean();
const names=['N3','N7'],[bottle,tin]=names.map(c=>map.noise.find(o=>o.code===c));
const size=values.small?{width:640,height:360}:{width:1280,height:720},seed=1,tier='desktop';
// Same fixture as grab-desktop-check. N7 must still be picked up and actually thrown.
const initial=[38.55,7.55,tin.x,tin.y,.15];
const landing=[11.527474581506537,8.290028221488296],sendX=10.035610657656942;
const send=[sendX,landing[1],...landing,rules.hand.eye+(landing[0]-sendX)*Math.tan(-.9)];
const stands={far:[10.513737290753268,7.4950141107441475],near:[11.113737290753267,8.095014110744147]};
const run=['ShiftLeft','KeyA'];
const cases={run,first:run,held:run,break:[...run,'KeyW'],tablet:[],drag:[],edge:['ShiftLeft','KeyW'],through:run};
assert(wanted.every(k=>Object.hasOwn(cases,k)&&(free?!['edge','through'].includes(k):k!=='drag')));
const report={revision,tree,script,hash,seed,tier,size,dt,bpr,wanted,free,
  scope:free?'Pointer lock API unavailable by page setup. Trusted press, drag and release.':'Browser pointer lock required at all mouse events.',
  initial,send,landing,stands,rows:[],complete:false};
const save=()=>fs.writeFileSync(path.join(folder,'trace.json'),JSON.stringify(report,null,2)+'\n');
fs.mkdirSync(folder);save();
const browser=await launch(),server=await serve({dist:true});
async function trial(name){
  const keys=cases[name],route=['through','edge'].includes(name);
  const stand=route?null:[...stands[name==='break'?'near':'far'],bottle.x,bottle.y,.25];
  const row={name,keys,stand,bad:[],snapshots:[],photos:{},files:0,puts:[]};
  report.rows.push(row);save();
  let served;
  const ctx=framesCtx({browser:{newPage:async opts=>{
    const p=await browser.newPage(opts);
    if(free)await p.addInitScript(()=>{delete Element.prototype.requestPointerLock;});
    p.on('response',r=>{
      if(r.url()===server.url+script)served=r;
      if(r.status()>=400)row.bad.push([r.url(),r.status()]);
    });
    p.on('requestfailed',r=>row.bad.push([r.url(),r.failure()?.errorText]));
    await p.route('**/*',async route=>{
      const req=route.request(),url=new URL(req.url());
      if(url.origin!==new URL(server.url).origin||req.method()!=='GET')return route.abort();
      const key=decodeURIComponent(url.pathname).slice(1);
      if(key===''||key.startsWith('assets/'))return route.continue();
      const file=path.resolve(assets,key);
      if(!file.startsWith(assets+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()||
         !fs.realpathSync(file).startsWith(assets+path.sep))return route.abort();
      row.files++;
      return route.fulfill({path:file});
    });
    return p;
  }}});
  const {page,info,errors}=await openGame(ctx.browser,server.url,{mode:'live',tier,seed},size);
  const G=(fn,x)=>page.evaluate(fn,x),frames=framesOf({G});
  row.errors=errors;
  try{
    assert.equal(info.tier,tier);assert.equal(info.commit,short);
    assert(served?.ok());row.served=sha(await served.body());assert.equal(row.served,hash);
    await page.waitForFunction(()=>window.__game.screen().starts.key);
    await page.mouse.move(size.width/2,size.height/2);
    await G(()=>{
      const g=window.__game;
      window.__frames.inc=0;g.holdAt(0);
      const t=window.__offer={events:[],moves:[],sounds:[],ticks:[]};
      t.show=()=>{
        const screen=g.screen(),b=t.body;
        const els=[...document.querySelectorAll('#screens > div')].filter(o=>
          screen.prompt&&o.textContent===screen.prompt&&o.offsetHeight>0&&getComputedStyle(o).visibility==='visible');
        const rect=els.length===1?els[0].getBoundingClientRect():null;
        const pickupInDom=[...document.querySelectorAll('#screens > div')].some(o=>
          o.offsetHeight>0&&getComputedStyle(o).visibility==='visible'&&o.innerText.startsWith('Click: pick up '));
        return {step:g.clock().steps,body:b?.state.steps,locked:document.pointerLockElement===document.querySelector('#view'),
          shown:screen.offer,prompt:screen.prompt,dom:rect?els[0].innerText:null,
          visible:!!rect&&rect.x>=0&&rect.y>=0&&rect.right<=innerWidth&&rect.bottom<=innerHeight,
          viewport:[innerWidth,innerHeight],box:rect?[rect.x,rect.y,rect.width,rect.height]:null,
          pickupInDom,nearest:b?.takeable(),bodyOffer:b?.state.offer,tablet:b?.state.tablet};
      };
      for(const type of ['keydown','keyup','mousedown','mouseup'])addEventListener(type,e=>{
        t.events.push({type,key:e.code??e.button,canvas:e.target===document.querySelector('#view'),
          trusted:e.isTrusted,repeat:!!e.repeat,...t.show()});
      },true);
      addEventListener('mousemove',e=>t.moves.push([g.clock().steps,e.movementX,e.movementY,e.buttons,e.isTrusted]),true);
      g.onSounds((sounds,_,session)=>{
        const b=t.body=session.body,s=b.state;
        t.ticks.push([s.steps,s.x,s.z,s.yaw,s.pitch,s.holding]);
        t.sounds.push(...sounds.filter(o=>['knocked','landed'].includes(o.what)).map(o=>({...o,body:s.steps})));
      });
    });
    await page.keyboard.press('Enter');await frames.wait(2);
    await page.waitForFunction(()=>{const m=window.__game.mouse();return m.locked||m.free;});
    row.mouse=await G(()=>window.__game.mouse());
    assert(free?row.mouse.free&&!row.mouse.locked&&!row.mouse.can:row.mouse.locked&&!row.mouse.free);
    assert.deepEqual(await G(()=>{const n=window.__game.night();return [n.phase,n.seed,n.step,n.player.holding];}),['night',seed,0,null]);
    const place=async a=>{
      assert(!route);assert(await G(p=>window.__game.put(...p),a),'stand '+a);row.puts.push(a);
    };
    const click=async()=>{await page.mouse.down();await page.mouse.up();};
    const down=async keys=>{for(const k of keys)await page.keyboard.down(k);};
    const up=async keys=>{for(const k of [...keys].reverse())await page.keyboard.up(k);};
    const hold=async target=>{
      assert(!route);await G(k=>window.__game.holdAt(k),target);await frames.on(.95);
      assert.equal(await G(()=>window.__game.night().step),target);
    };
    // As in grab-route-plan: every requested step, at most 58 between pictures.
    const advance=n=>G(([n,dt])=>new Promise((ok,no)=>{
      const g=window.__game,f=window.__frames;g.holdAt();
      function feed(remaining){
        const {steps,alpha}=g.clock(),k=Math.min(remaining,58);
        f.inc=(k+.25-alpha)*dt;
        requestAnimationFrame(()=>{
          f.inc=0;
          if(g.clock().steps!==steps+k)return no(new Error('wrong clock at '+steps+' wanted '+k+' got '+(g.clock().steps-steps)));
          if(remaining>k)feed(remaining-k);else ok(g.clock().steps);
        });
      }
      feed(n);
    }),[n,dt]);
    const snap=async(stage,photo=false)=>{
      const a=await G(stage=>{
        const g=window.__game,t=window.__offer,n=g.night(),things=g.things(),b=t.body,s=b.state;
        const obj=things.makers.filter(o=>['N3','N7'].includes(o.code)).map(o=>({
          code:o.code,i:o.i,x:o.x,y:o.y,z:o.z,drawn:o.drawn,as:o.as,take:o.take,knock:o.knock,
          air:o.air,broken:b.makers[o.i].broken,moved:b.makers[o.i].moved,pieces:o.pieces
        }));
        return {stage,...t.show(),phase:n.phase,brain:n.brain,rule:n.step,at:[s.x,s.z],look:g.look(),pace:s.pace,torch:s.torch,
          holding:n.player.holding,held:s.holding,hand:things.hand,drawn:things.makers.filter(m=>m.drawn==='in the hand').map(m=>m.code),
          air:things.makers.filter(o=>o.air).map(o=>o.code),obj,mouse:g.mouse(),eventCount:t.events.length};
      },stage);
      row.snapshots.push(a);save();
      if(photo&&values.photos){
        const image=await page.screenshot({type:'jpeg',quality:96,timeout:60000});
        assert.equal(await G(()=>window.__game.clock().steps),a.step);
        const file=name+'-'+stage+'.jpg';
        fs.writeFileSync(path.join(folder,file),image,{flag:'wx'});
        row.photos[stage]={file,bytes:image.length,sha:sha(image)};save();
      }
      return a;
    };
    if(route){
      // Match the existing plan only up to the last pre-click picture. Its
      // no-want prediction past that picture is deliberately NOT the oracle.
      const plan=await routePlan(base,true,name==='edge'?'edge':null);
      const stop=plan.commands.findIndex(c=>c.label===(name==='edge'?'nearby':'offer'));
      assert(stop>0);
      const commands=plan.commands.slice(0,stop+1);
      row.route={commands,ticks:plan.ticks.filter(t=>t[0]<commands.at(-1).end.step),rooms:plan.rooms,seed:plan.seed};
      row.start=await G(()=>{const g=window.__game;g.holdAt();return g.clock().steps;});
      let x=size.width/2,y=size.height/2;
      for(const c of commands){
        if(c.dx||c.dy){x+=c.dx;y+=c.dy;await page.mouse.move(x,y);}
        await down(c.keys);if(c.click)await click();
        const at=await advance(c.n);assert.equal(at-row.start,c.end.step);await up(c.keys);
        const a=await snap(c.label,['office','hall','find-tins','west','land','nearby','offer'].includes(c.label));
        assert.equal(a.body,c.end.step);assert.equal(a.holding,c.end.held);
        console.log(name,c.label,a.body,a.holding,a.dom??'-');
      }
    }else{
      await place(initial);await hold(1);await snap('home');
      await click();await advance(1);await snap('carrying');
      await place(send);await advance(1);await click();await advance(1);await snap('flight');
      await hold(4);await snap('landed');
      await place(stand);await hold(5);await snap('offer',true);
    }
    if(name==='tablet'){
      await page.keyboard.press('Tab');await advance(30);await snap('up',true);
    }
    if(name==='first')await click();
    if(name==='held'||name==='drag')await page.mouse.down();
    await down(keys);
    if(name==='drag')await page.mouse.move(size.width/2+30,size.height/2);
    if(name==='drag')await page.mouse.up();
    else if(!['first','held'].includes(name))await click();
    await advance(1);await up(keys);await snap('result',true);
    if(name==='held'){await page.mouse.up();await advance(1);await snap('released',true);}
    if(name==='tablet'){await page.keyboard.press('Tab');await advance(1);await snap('down');}
    await advance(30);await snap('settled');
    if(name!=='held'||!free){
      await click();await advance(1);await snap('retry',true);
      await advance(30);await snap('carried');
    }
    Object.assign(row,await G(()=>{
      const {events,moves,ticks,sounds}=window.__offer;return {events,moves,ticks,sounds};
    }));
    save();row.verdict=checkOffers(report,row,map,rules);
    row.complete=true;save();console.log(name,JSON.stringify(row.verdict));
  }finally{
    if(!row.events)try{Object.assign(row,await G(()=>{
      const {events,moves,ticks,sounds}=window.__offer;return {events,moves,ticks,sounds};
    }));}catch{}
    save();await page.close();
  }
}
try{
  for(const name of wanted)await trial(name);
  clean();report.complete=true;save();console.log('OFFER LIVE PASS',revision,hash,wanted.join(','));
}catch(e){report.incomplete=String(e);save();throw e;}
finally{await browser.close();await server.close();}
