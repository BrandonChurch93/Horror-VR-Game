// QA 5. Two independent instances of the compiled desktop game. The bot
// clock batches body steps into fewer pictures. "keyboard" is deliberately
// NOT a skill: verify the actual input source and null brain on every tick.
// No session.step calls, injected poses, altered game JS or shortened night.
// node tools/lib/replay-page.mjs GAME PLAN LIVE_RECORD_GZ OUT_DIR [--verify]
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {game,js,digest,sha} from './locker-night.mjs';
import {inspect,serve,admit,entry} from './static-night-package.mjs';
import {stamp} from './sunrise-route.mjs';
import {schedule,previous,detail} from './replay-night.mjs';

const eq=assert.deepEqual,put=(path,b)=>writeFileSync(path,b,{flag:'wx'});
const [root,plan,live,dir,flag]=process.argv.slice(2);
eq(dirname(resolve(dir)),resolve('out/work'));assert(!flag||flag==='--verify');
const files=schedule(plan),{p,win}=files,prior=previous(files,live),pkg=inspect(root);
eq(pkg.summary.manifest,p.pin.manifest);
const speeds=[240,719],target={width:320,height:180};
const query=speed=>({mode:'bot',tier:'desktop',seed:p.seed,bot:'keyboard',speed,sound:0});

function attach(commands){
  const g=window.__game,v=document.getElementById('view'),map=new Map(commands);
  const d=window.__replay={phases:[],keys:[],beats:[],raw:[],checks:[],fail:[]};
  g.holdAt(0);
  for(const type of ['keydown','keyup','mousemove','mousedown','mouseup'])addEventListener(type,e=>{
    const cmd=type==='mousemove'?[type,e.movementX,e.movementY]:[type,e.code??e.button];
    d.keys.push([d.s?.body.state.steps??null,cmd,e.isTrusted,e.repeat??false]);
  },true);
  g.onScreen(phase=>d.phases.push([phase,g.clock().steps,g.clock().pictures]));
  g.onSounds((a,e,s)=>{
    if(d.s&&s!==d.s)d.fail.push('second session');
    d.s=s;
    const k=s.body.state.steps,t=g.clock();
    d.checks.push([t.steps,t.pictures,k,s.seed,s.source.name,s.brain,document.pointerLockElement===v,g.speed()]);
    d.raw.push(window.__details(s,a,e));
    d.beats.push(window.__stamp(s,a,e));
    for(const [type,value,y] of map.get(k)??[]){
      window.dispatchEvent(type==='mousemove'?new MouseEvent(type,{movementX:value,movementY:y,buttons:0}):
        new KeyboardEvent(type,{code:value,repeat:false,cancelable:true}));
    }
  });
}

async function collect(){
  const d=window.__replay,g=window.__game;
  // Compress in the page so the protocol never rounds any session values.
  const json=JSON.stringify({raw:d.raw,beats:d.beats,story:d.s.story,inputs:d.s.inputs,body:d.s.body.state.steps,
    final:d.s.state(),nights:g.nights()});
  const zip=new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'));
  const b=new Uint8Array(await new Response(zip).arrayBuffer());
  let s='';
  for(let i=0;i<b.length;i+=16384)s+=String.fromCharCode(...b.subarray(i,i+16384));
  return {packed:btoa(s),checks:d.checks,fail:d.fail,phases:d.phases,keys:d.keys,gl:g.info().gl.losses};
}
async function visit(speed){
  const q=query(speed),server=await serve(pkg.files,'/'),bad=[];
  const {launch,openGame}=await pkg.site.load('tools/lib/harness.mjs');
  let script,browser;
  try{
    browser=await launch();
    const guarded={async newPage(opts){
      const pg=await browser.newPage({...opts,serviceWorkers:'block'});
      await pg.addInitScript({content:'window.__details=('+detail.toString()+');window.__stamp=('+stamp.toString()+');'});
      pg.on('response',r=>{if(r.url()===server.url+entry)script=r;if(!r.ok())bad.push(r.status());});
      pg.on('requestfailed',r=>bad.push([r.url(),r.failure()]));
      pg.on('websocket',s=>bad.push('socket '+s.url()));
      await pg.route('**/*',route=>{
        const r=route.request();
        if(admit(r.url(),server.origin,'/',r.method())){bad.push(r.url());return route.abort();}
        return route.continue();
      });
      return pg;
    }};
    const {page,info,errors}=await openGame(guarded,server.url,q,target),served=sha(await script.body());
    eq([served,info.mode,info.seed,info.tier,info.commit],[js,q.mode,p.seed,q.tier,game.slice(0,7)]);
    await page.waitForFunction(()=>window.__game.screen().starts.key);
    await page.mouse.move(target.width/2,target.height/2);
    await page.evaluate(attach,p.commands);
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.screen().phase==='night'&&window.__game.mouse().locked);
    const start=await page.evaluate(()=>{
      const g=window.__game,n=g.night();
      const v=[g.clock().steps,n.step,n.brain,n.seed,g.speed(),n.player.room];
      g.holdAt();return v;
    });
    eq(start.slice(1),[0,null,p.seed,speed,'office']);
    console.log('Started',speed,'steps per draw, base',start[0],served);
    await page.waitForFunction(()=>window.__game.nights().length===1,null,{timeout:180000,polling:250});
    const {packed,...rows}=await page.evaluate(collect),bytes=Buffer.from(packed,'base64');
    await page.close();
    const run={q,version:browser.version(),served,base:start[0],...rows,bad,errors,requests:server.requests,zip:sha(bytes)};
    put(join(dir,speed+'.gz'),bytes);put(join(dir,speed+'.json'),JSON.stringify(run)+'\n');
    console.log(speed,'rules',rows.beats?.length??rows.raw?.length??rows.checks.length,
      rows.phases,bytes.length,'packed',run.zip,'errors',errors,bad,rows.fail);
  }finally{await browser?.close();await server.close();}
}
function verify(speed){
  const x=JSON.parse(readFileSync(join(dir,speed+'.json'))),z=readFileSync(join(dir,speed+'.gz'));
  eq([x.q,x.zip,x.version,x.served,x.errors,x.bad,x.fail,x.gl],[query(speed),sha(z),prior.version,js,[],[],[],0]);
  for(const r of x.requests){
    const asset=pkg.files.get(r.key);assert(asset,r.url);
    eq([r.status,r.method,r.hash,r.n,r.rejected],[200,'GET',asset.hash,asset.b.length,null]);
  }
  eq(x.requests[0].url,'/?'+new URLSearchParams(x.q));eq(x.requests.filter(r=>r.key===entry).length,1);
  const bytes=gunzipSync(z),r=JSON.parse(bytes),photos=new Set();
  eq(x.phases.slice(0,3).map(s=>s[0]),['title','night','dawn']);
  eq([x.phases[1][1],x.phases[2][1]],[x.base,x.base+win.body-1]);
  eq(x.keys.slice(0,2),[[null,['keydown','Enter'],true,false],[null,['keyup','Enter'],true,false]]);
  eq(x.keys.slice(2),prior.keys.map(([k,cmd])=>[k,cmd,false,false]));
  eq([x.checks.length,r.beats.length,r.raw.length,r.inputs.length,r.body],
    [win.beats,win.beats,win.beats,win.beats,win.body]);
  for(const [i,b] of x.checks.entries()){
    const k=i*15;
    eq(b,[x.base+k,x.checks[0][1]+Math.floor(k/speed),k,p.seed,'keyboard and mouse',null,true,speed]);
    photos.add(b[1]);
    eq(r.beats[i],prior.beats[i],'normal desktop vs batch '+speed+', callback '+i);
    const [seed,step,time,index,clock,pose,input,,actors,jobs]=JSON.parse(r.raw[i]);
    eq([seed,step,time,index,clock,input],[p.seed,k,i/4,r.beats[i].step,r.beats[i].clock,r.inputs[i]]);
    eq(actors.map(([c])=>[c.id,c.awake,c.mode,c.node,c.lit??null]),r.beats[i].actors);
    eq(jobs.map(j=>[j.code,j.brokeAt,j.prog,j.fixedAt]),r.beats[i].jobs);
    assert(pose.slice(0,8).every(Number.isFinite));
  }
  eq(photos.size,Math.ceil(win.body/speed));
  eq([digest(r.beats),digest(r.inputs),r.final.result,r.final.clock,r.final.over],
    [win.callbacks,prior.inputs,win.result,win.clock,true]);
  eq(r.nights.length,1);eq([r.nights[0].seed,r.nights[0].win,r.nights[0].jobsFixed],[p.seed,true,3]);
  eq(r.story.filter(e=>['fixed','break','hide','unhide','hunt','caught','wake'].includes(e.type)),win.story);
  return {bytes,report:{speed,nightDraws:photos.size,requests:x.requests.length,
    resources:digest(x.requests.map(r=>r.key).sort()),evidence:sha(readFileSync(join(dir,speed+'.json'))),zip:x.zip,
    complete:sha(bytes),n:bytes.length,raw:digest(r.raw),inputs:digest(r.inputs),story:digest(r.story),
    callbacks:digest(r.beats),result:r.final.result}};
}
if(!flag){
  mkdirSync(dir);
  for(const speed of speeds)await visit(speed);
}
const [a,b]=speeds.map(verify);
assert(a.bytes.equals(b.bytes),'unrounded rule records diverged between schedules');
eq(a.report.resources,b.report.resources);
const summary={pin:p.pin,plan:digest(p),prior:prior.live,version:prior.version,body:win.body,
  callbacks:win.beats,results:[a.report,b.report]};
pkg.site.clean();console.log(JSON.stringify(summary,null,1));console.log('PAGE REPLAY PASS',digest(summary));
process.exit(0);
