// R636: keyboard hand-offs in one live, compiled night. No actor placement,
// edits to a running body, audio exports or camera replacements. Recorded
// intent does the long walk and head turns; real keys choose the lane.
// node tools/lib/shield-desktop.mjs stock knock out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {join,resolve,dirname} from 'node:path';
import {mkdirSync,writeFileSync as save,readFileSync as read,realpathSync} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {observeNight,stock} from './shield-live.mjs';
import {rehearse,seed,modes} from './shield-route.mjs';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {compile as original} from './tent-lower-build.mjs';
const eq=assert.deepStrictEqual,size={width:1280,height:720};
const query={mode:'live',tier:'desktop',seed};
const record='desktop.json.gz';
function setup({seq,hz,size}){
  const g=window.__game,d=window.__court,a=window.__sound,watch=window.__watch();
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const clock=()=>g.clock().steps,cv=d.renderers[0],gl=cv.getContext();
  check(a.ready()&&a.facts().made&&a.facts().steps===0&&clock()===0&&g.speed()===1,'not first start');
  const keys=[],switches=[],read=[],pulses=[];
  for(const type of ['keydown','keyup'])addEventListener(type,e=>keys.push([type,e.code,clock(),e.isTrusted]),true);
  g.onSounds((sounds,events,s)=>{
    const f=a.facts(),k=s.body.state.steps;
    check(f.context==='running'&&f.steps===watch.beats.length,'unexpected audio step '+k);
    const count=f.played['knock.N17']??0;
    if(count!==(pulses.at(-1)?.count??0)||sounds.some(q=>q.thing))
      pulses.push({k,t:s.night.t,count,sounds,dropped:f.dropped});
  });
  const source={words:'keys',read(b){
    check(seq[b.steps],'out of steps '+b.steps);read.push(b.steps);return seq[b.steps];
  }};
  d.change=script=>{
    check(g.source(script?source:null),'input handoff failed');switches.push([clock(),script]);
  };
  d.change(true);
  const small={width:240,height:135};
  let previous=true;
  const to=(k,full)=>{
    if(full!==previous){g.setFormat(full?size:small);previous=full;}
    const ms=1000+(k+.5)*1000/hz;
    check(ms>d.now,'order');d.loops[0](d.now=ms);
    check(clock()===k&&Math.abs(g.clock().alpha-.5)<1e-6,'wrong step '+clock()+' vs '+k);
  };
  d.stop=async(k,full)=>{
    // Allow ended events to reach Web Audio during the office walk and
    // both stationary waits. Don't change the game or its audio limits.
    while(k-clock()>58){
      const due=performance.now()+58000/hz;
      to(clock()+58,false);
      do {await new Promise(done=>setTimeout(done,Math.max(0,Math.ceil(due-performance.now()))));}
      while(performance.now()<due);
    }
    to(k,full);
    const q=watch.sample(),f=a.facts(),s=g.screen();
    check(q.k===k&&s.phase==='night'&&!cv.xr.isPresenting&&!gl.isContextLost()&&!gl.getError(),'lost view');
    return {now:q,clock:g.clock(),room:g.night().player.room,prompt:s.prompt,
      viewport:[innerWidth,innerHeight,cv.domElement.width,cv.domElement.height],
      audio:{count:f.played['knock.N17']??0,dropped:f.dropped,steps:f.steps}};
  };
  d.finish=()=>{
    const f=a.facts();
    return {beats:watch.beats,keys,switches,read,pulses,gl:g.info().gl,
      audio:{on:f.on,made:f.made,context:f.context,steps:f.steps,ear:f.earSteps,dropped:f.dropped,
        missing:f.missing,unknown:f.unknown,count:f.played['knock.N17']??0},end:g.night().phase};
  };
}
function schedule(mode){
  const {plan,seq}=rehearse(mode),L=plan.labels;
  const side=mode==='miss'?'s':'w';
  // While pressing A we have not pitched the head down yet. Apply the
  // deferred look with the first scripted turn, not to a character pose.
  eq(seq[L.click].turn[0],0);
  seq[L.closest].turn[1]+=seq[L.click].turn[1];
  // A single running sidestep north or south. A remains down for the
  // next 27 steps. Hand back for the look over the moving shoulder.
  const frames=[
    ['wall',false,'keys','f'],['lit',false,'route'],['front',true],
    ['lane',false,'keys','+w'],['split',false,'-w','+ShiftLeft','+'+side],
    ['click',false,'-'+side,'+a'],['closest',false,'-a','-ShiftLeft','route'],
    ['afterRule',false],['passed',true],['across',true],['overShoulder',false],
    ['away',false],['door',false,'keys','f'],['off',false],
    ['short',false,'+e'],['pull',false,'-e'],['inside',false],
    ['listen',false],['near',true],['search',false],['safe',false]
  ].map(([label,full,...actions])=>({label,k:L[label],full,actions}));
  assert(frames.every((f,i)=>Number.isInteger(f.k)&&f.k>(frames[i-1]?.k??0)));
  return {frames,seq,header:{mode,seed,query,size,commands:hash(seq),frames}};
}
export async function recordDesk(dir,mode,b){
  assert(modes.includes(mode)&&read('out/work/slot.lock/who.txt','utf8').includes('testDesk'));
  eq(realpathSync(dirname(dir)),resolve('out/work'));mkdirSync(dir);
  const p=schedule(mode),{summary,files,site}=b;
  const write=(name,bytes)=>save(join(dir,name),bytes,{flag:'wx',flush:true});
  const srv=await serve(files,'/'),r={header:p.header,summary,errors:[],frames:[],requests:srv.requests};
  let browser;
  try{
    browser=await launch();r.version=browser.version();
    const ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
    await ctx.route('**/*',q=>{
      const req=q.request(),why=admit(req.url(),srv.origin,'/',req.method());
      if(!why)return q.continue();r.errors.push(why);return q.abort();
    });
    await ctx.routeWebSocket('**/*',s=>{r.errors.push('socket');return s.close();});
    const page=await ctx.newPage();
    await page.addInitScript(observePage);
    page.on('pageerror',e=>{r.errors.push(String(e));console.log('error',String(e));});
    page.on('console',q=>{if(q.type()==='error')r.errors.push(q.text());});
    page.on('requestfailed',q=>r.errors.push(q.failure()?.errorText));
    const script=page.waitForResponse(srv.url+site.asset,{timeout:120000});
    eq((await page.goto(srv.url+'?'+new URLSearchParams(query),{timeout:120000})).status(),200);
    r.js=sha(await (await script).body());eq(r.js,summary.js);
    await page.waitForFunction(()=>!!window.__game&&window.__sound?.facts().made,null,{timeout:120000});
    await page.evaluate(()=>window.__game.ready);
    r.info=await page.evaluate(()=>{
      const {mode,tier,seed,commit}=window.__game.info();return {mode,tier,seed,commit};
    });
    eq(r.info,{...query,commit:summary.game.slice(0,7)});
    r.title=await page.evaluate(title);eq(r.title,[true,'statue',true,0]);
    await page.mouse.move(size.width/2,size.height/2);await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night()?.phase==='night'&&window.__sound.ready(),null,{timeout:30000});
    await page.evaluate('window.__watch=('+observeNight+');void 0');
    await page.evaluate(setup,{seq:p.seq,hz,size});
    console.log('Desktop',mode,summary.game,r.version);
    for(const {label,k,full,actions} of p.frames){
      const state=await page.evaluate(([k,full])=>window.__court.stop(k,full),[k,full]);
      const row={label,k,...state};r.frames.push(row);
      console.log(label,k,state.now.at,state.now.torch,state.now.item.drawn,state.now.mode,state.now.phase,
        state.audio.count,state.audio.dropped,state.prompt);
      if(full){
        eq(row.viewport,[1280,720,1280,720]);
        const png=await page.screenshot({type:'png',timeout:90000});
        eq(await page.evaluate(()=>window.__game.clock()),row.clock);
        const jpg=await sharp(png).jpeg({quality:97,chromaSubsampling:'4:4:4'}).toBuffer();
        row.png=sha(png);row.jpg=sha(jpg);write(label+'.jpg',jpg);
      }
      for(const action of actions){
        if(['keys','route'].includes(action))await page.evaluate(v=>window.__court.change(v),action==='route');
        else if(action.startsWith('+'))await page.keyboard.down(action.slice(1));
        else if(action.startsWith('-'))await page.keyboard.up(action.slice(1));
        else await page.keyboard.press(action);
      }
    }
    Object.assign(r,await page.evaluate(()=>window.__court.finish()));
    await browser.close();browser=null;site.clean();
    console.log('Audio',JSON.stringify(r.audio),JSON.stringify(r.pulses),'errors',JSON.stringify(r.errors));
    write(record,gzipSync(JSON.stringify(r),{level:9}));
  }finally{await browser?.close();await srv.close();}
  readDesk(dir,mode,summary);
}
export function readDesk(dir,mode,summary){
  const raw=read(join(dir,record)),r=JSON.parse(gunzipSync(raw)),p=schedule(mode),hit=mode==='knock'?1:0;
  eq(r.header,p.header);eq(r.summary,summary);eq(r.js,summary.js);eq(r.errors,[]);
  eq(r.info,{...query,commit:summary.game.slice(0,7)});eq(r.title,[true,'statue',true,0]);
  eq([r.end,r.beats.length,r.audio.steps,r.audio.ear,r.audio.context,r.audio.on,r.audio.made,r.audio.count],
    ['night',Math.ceil(p.seq.length/per),234,234,'running',true,true,hit]);
  eq(r.requests.filter(q=>q.key===summary.asset).map(q=>q.hash),[summary.js]);
  assert(r.requests.every(q=>q.status===200&&!q.rejected));
  eq(r.frames.map(f=>[f.k,f.label,!!f.jpg]),p.frames.map(f=>[f.k,f.label,f.full]));
  for(const row of r.frames)if(row.jpg)eq(sha(read(join(dir,row.label+'.jpg'))),row.jpg);
  assert(r.keys.every(q=>q[3]));
  eq(r.keys.filter(q=>q[0]==='keydown').map(q=>q[1]),['KeyF','KeyW','ShiftLeft',mode==='miss'?'KeyS':'KeyW','KeyA','KeyF','KeyE']);
  const at=label=>r.frames.find(f=>f.label===label).now;
  eq([at('front').torch,at('closest').pace,at('door').pace,at('off').torch,at('safe').phase],
    [true,'run','run',false,'hidden']);
  console.log('Desktop checked',mode,sha(raw),r.frames.length,r.beats.length,r.audio.count,r.audio.dropped);
  return r;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,mode,dir,pin,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='stock')await recordDesk(dir,mode,await original('.',stock.game));
  else {eq(op,'read');readDesk(dir,mode,pin?JSON.parse(read(pin)):stock);}
}
