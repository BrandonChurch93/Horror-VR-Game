// QA 2: replay prefixes of the *same* tapes through the production page.
// node tools/lib/night-window.mjs GAME LEDGER out/work/NEW live|read court1912 ...
import assert from 'node:assert/strict';
import {dirname,resolve,join} from 'node:path';
import {readFileSync as read,writeFileSync as write,existsSync,mkdirSync,statfsSync} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {chromium} from 'playwright-core';
import sharp from 'sharp';
import {serve,admit,entry} from './static-night-package.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {chrome,flags} from './noise-speakers.mjs';
import {sha,digest,size} from './locker-night.mjs';
import {setup,tape,observe} from './night-draw.mjs';
import {play,summarize} from './night-ledger.mjs';
import {branch} from './night-distance.mjs';

const [dir,ledger,out,op,...names]=process.argv.slice(2);
const eq=assert.deepEqual,plain=x=>JSON.parse(JSON.stringify(x));
const cases=['court1912','court1913','office1912','office1913','plant1912','escape1914'];
assert(['live','read','plan'].includes(op)&&names.length&&names.every(n=>cases.includes(n)));
eq(new Set(names).size,names.length);eq(dirname(resolve(out)),resolve('out/work'));
const raw=read(ledger),study=JSON.parse(raw),m=await setup(dir),{pkg,hz,period}=m;
eq([study.pin,study.seeds,study.summary],[m.pin,m.seeds,summarize(study.rows)]);
if(!existsSync(out)&&op!=='plan'){eq(op,'live');mkdirSync(out);}
const report=name=>join(out,name+'.json.gz');
const records=new Map();

function plan(id){
  const escape=id==='escape1914';
  const row=study.rows.find(r=>r.route+r.seed===(escape?'court1914':id)),{route,seed}=row;
  const input=tape(m,route),{marks}=input.head,trace=[];
  eq(plain(input.head),study.routes.find(r=>r.name===route));
  eq(plain(play(m,input,seed,trace)),row);
  const frames=[],add=(label,k,picture=true)=>frames.push({label,k,picture});
  const taxi=escape?branch(m,input,row,trace,false,true):null;
  if(!escape){
    if(marks.approach)add('approach',marks.approach);
    add('offer',marks.offer);
  }
  if(escape){
    // Same route, through the last fault inclusive. After that the
    // guard moves instead of waiting in front of the Statue.
    const {due,doors,steps}=taxi.output;
    add('break',due);add('leaving',doors[0].k-23);
    add('office',doors[0].k+22);add('lobby',doors[1].k+22);
    add('door',doors[2].k+18);add('prompt',steps);
    add('light',steps+hz/2);add('list',steps+2*hz);
  }else if(route==='court'){
    add('watch',marks.watch);
    add('due',30*hz+1,false);add('wake',50*hz+1,false);
    add('before',55*hz-1);
    add('moving',55*hz+2*period+1);
    add('near',56*hz+1);
    // The last common step before the catch, then the terminal callback.
    add('last',56*hz+period);add('outcome',56*hz+period+1,false);
  }else{
    add('inside',marks.inside);
    add('first',row.breaks[0].at*hz+1,false);
    add('tablet',marks.tablet);
  }
  const end=frames.at(-1).k;
  assert(end<=(escape?taxi.commands.length:row.steps)&&frames.every((v,i)=>!i||v.k>frames[i-1].k));
  const commands=(escape?taxi.commands:input.commands).slice(0,end);
  const expected=plain((escape?taxi.trace:trace).slice(0,Math.ceil(end/period)));
  const header={id,pin:m.pin,ledger:sha(raw),size,query:{mode:'live',tier:'quest',sound:0,seed},
    frames,intent:digest(commands),trace:digest(expected),end};
  if(escape)header.sprint=plain(taxi.output);
  return {row,header,expected,commands,foot:taxi?.foot};
}

// On the page. Bind the normal input source after entering the night.
// Keep the view, the actors and all the clocks owned by the game.
function attach({commands,hz,width,height,seed,sprint}){
  const d=window.__court,g=window.__game,r=d.renderers[0],clock=()=>g.clock().steps;
  const need=(ok,msg)=>{if(!ok)throw Error(msg);};
  const t=d.record={reads:0,starts:[],rules:[],screens:[],closed:[]};
  need(g.speed()===1&&!clock()&&g.night().phase==='night'&&g.night().seed===seed,'wrong start');
  g.onScreen(p=>t.screens.push([p,t.reads]));
  g.onSounds((sounds,events,s)=>{
    need(s.seed===seed&&(!d.session||s===d.session),'session changed');
    d.session=s;
    t.rules.push(window.__reading(sounds,events,s));
    t.closed.push(s.night.hideOpen.join(''));
  });
  if(sprint)t.foot=[];
  need(g.source({words:'keys',start(v){t.starts.push(v);},read(b,s){
    need(b.steps===t.reads&&d.session===s&&commands[b.steps],'missing input '+t.reads);
    if(sprint&&b.steps>sprint.due&&b.steps<=sprint.steps){
      t.foot.push([b.steps,b.x,b.z,b.yaw,Math.hypot(b.x-b.px,b.z-b.pz),b.prompt]);
    }
    return commands[t.reads++];
  }}),'commands refused');
  const tick=k=>{
    const ms=1000+(k+.5)*1000/hz;
    need(ms>d.now,'backwards display');d.loops[0](d.now=ms);
    need(clock()===k&&t.reads===k&&Math.abs(g.clock().alpha-.5)<1e-7,'bad stop '+k);
  };
  d.stop=f=>{
    const {k,picture}=f;
    if(k-clock()>120){
      g.setFormat({width:256,height:144});
      while(k-clock()>58)tick(clock()+Math.min(58,k-clock()-30));
      g.setFormat({width,height});
    }
    while(k-clock()>58)tick(clock()+58);
    tick(k);
    const s=d.session,b=s.body.state,a=g.night(),u=g.screen();
    need(!r.getContext().isContextLost()&&!r.xr.isPresenting&&b.steps===k,'frame lost');
    const cameras=[...d.scenes].flatMap(sc=>sc.children.filter(x=>x.isCamera&&x.children.some(o=>o.name==='tablet')));
    need(cameras.length===1,'first person camera');
    const cam=cameras[0],v=r.domElement;
    if(picture)need(v.toDataURL('image/png').length>22,'blank canvas');
    return {k,t:a.t,seed:a.seed,night:a.night,phase:a.phase,time:a.clock,clock:g.clock(),
      viewport:[innerWidth,innerHeight,v.width,v.height],brain:a.brain,player:a.player,
      body:[b.x,b.z,b.yaw,b.pitch,b.eye,b.phase,b.hidden,b.torch,b.tablet,b.cam],
      view:cam.matrixWorld.toArray(),projection:cam.projectionMatrix.toArray(),
      order:a.order,hides:a.hides,actors:a.creatures,shown:u.creatures,faults:a.faults,
      prompt:u.prompt,said:u.said,words:u.tabletWords,tablet:u.tablet,feed:u.feed,
      callbacks:t.rules.length,result:a.result};
  };
}

async function visit(p){
  const {header,commands}=p,{id,query}=header;
  assert(!existsSync(report(id)));
  const {GL_FLAGS}=await pkg.site.load('tools/lib/harness.mjs');
  const browser=await chromium.launch({headless:true,executablePath:chrome,args:[...GL_FLAGS,...flags]});
  const srv=await serve(pkg.files,'/');
  const z={header,version:browser.version(),requests:srv.requests,errors:[],failed:[],workers:[],frames:[]};
  const key=u=>u.startsWith(srv.url)?u.slice(srv.url.length):'outside';
  try{
    const ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
    await ctx.route('**/*',q=>{
      const req=q.request(),why=admit(req.url(),srv.origin,'/',req.method());
      if(why){z.errors.push(why);return q.abort('blockedbyclient');}return q.continue();
    });
    await ctx.routeWebSocket('**/*',s=>{z.errors.push('socket');return s.close();});
    const page=await ctx.newPage();await page.addInitScript(observePage);
    page.on('worker',w=>z.workers.push(key(w.url())));
    page.on('pageerror',e=>z.errors.push(String(e)));
    page.on('console',q=>{if(q.type()==='error')z.errors.push(q.text());});
    page.on('requestfailed',q=>z.failed.push([key(q.url()),q.failure()?.errorText]));
    const script=page.waitForResponse(srv.url+entry,{timeout:120000});
    eq((await page.goto(srv.url+'?'+new URLSearchParams(query),{waitUntil:'load',timeout:120000})).status(),200);
    z.script=sha(await (await script).body());eq(z.script,m.pin.js);
    await page.waitForFunction(()=>!!window.__game,null,{timeout:120000});
    await page.evaluate(()=>window.__game.ready);
    z.info=await page.evaluate(()=>{
      const {mode,tier,seed,commit}=window.__game.info();
      return {mode,tier,seed,commit,sound:new URL(location.href).searchParams.get('sound')};
    });
    z.title=await page.evaluate(title);eq(z.title,[true,'statue',true,0]);
    await page.evaluate(()=>addEventListener('keydown',e=>{
      if(e.code==='Enter')window.__court.enter=[e.isTrusted,window.__game.clock().steps];
    },true));
    await page.mouse.move(size.width/2,size.height/2);await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night().phase==='night',null,{timeout:30000});
    z.initial=await page.evaluate(()=>window.__game.night());
    await page.evaluate('window.__reading=('+observe+');void 0');
    await page.evaluate(attach,{commands,hz,...size,seed:query.seed,sprint:header.sprint});
    for(const f of header.frames){
      const a=await page.evaluate(f=>window.__court.stop(f),f);
      const v={...f,a};z.frames.push(v);
      if(f.picture){
        const png=await page.screenshot({type:'png',timeout:120000});
        eq(await page.evaluate(()=>window.__game.clock()),a.clock);
        const jpg=await sharp(png).jpeg({quality:95,chromaSubsampling:'4:4:4'}).toBuffer();
        v.path=id+'-'+f.label+'.jpg';v.png=sha(png);v.hash=sha(jpg);records.set(join(out,v.path),jpg);
      }
      console.log(id,f.label,a.k,a.t,a.phase,a.prompt||'-',a.words?.lines??'',a.actors[0].mode,a.shown[0].at);
    }
    Object.assign(z,await page.evaluate(()=>{
      const {enter,record}=window.__court;return {enter,record};
    }));
    await ctx.close();
  }finally{await browser.close();await srv.close();}
  records.set(report(id),gzipSync(JSON.stringify(z)));
  const need=[...records.values()].reduce((n,b)=>n+b.length+4096,0),st=statfsSync('.');
  assert(st.bsize*st.bavail>2101248*1024+need);
  for(const path of records.keys())assert(!existsSync(path));
  for(const [path,b] of records)write(path,b,{flag:'wx'});
  console.log('saved',id,z.record.reads,'commands',z.record.rules.length,'callbacks',
    z.requests.length,'requests',z.errors,z.failed,need,'bytes incl. allowance');
  records.clear();
}

async function verify(p){
  const {row,expected,header}=p,{id,query:q}=header;
  const raw=read(report(id)),z=JSON.parse(gunzipSync(raw)),t=z.record;
  eq(z.header,header);eq(z.script,m.pin.js);
  eq(z.info,{...q,sound:'0',commit:m.pin.game.slice(0,7)});
  eq([z.enter,z.title,t.starts,t.reads],[[true,0],[true,'statue',true,0],[q.seed],header.end]);
  eq([z.errors,z.workers,z.failed],[[],[],[]]);
  eq(z.requests.filter(v=>v.key===entry).map(v=>v.hash),[m.pin.js]);
  for(const v of z.requests)eq([v.method,v.rejected,v.status,v.hash],['GET',null,200,pkg.files.get(v.key).hash]);
  const {open,shut,wakes}=row.plan,order=wakes.map(x=>x.who);
  eq([z.initial.hides,z.initial.order,z.initial.faults,z.initial.faultsToCome],[{open,shut},order,[],3]);
  const bits=m.data.nav.hides.map(h=>+open.includes(h.code)).join('');
  eq(t.closed,expected.map(()=>bits));eq(t.rules.length,expected.length);
  for(const [i,v] of t.rules.entries())eq(v,expected[i],id+' callback '+i);
  eq(digest(t.rules),header.trace);
  if(header.sprint){
    const {steps,due,metres}=header.sprint;
    eq([t.foot.length,p.foot.length],[steps-due,steps-due]);
    for(const [i,a] of t.foot.entries()){
      const b=p.foot[i];eq([a[0],a[5]],[b[0],b[5]]);
      for(const j of [1,2,3,4])assert(Math.abs(a[j]-b[j])<1e-8,'stride '+i+' field '+j);
    }
    eq(+t.foot.reduce((d,a)=>d+a[4],0).toFixed(6),metres);
    const stop=name=>z.frames.find(f=>f.label===name).a;
    eq(stop('break').faults.map(j=>j.code),row.breaks.map(j=>j.code));
    eq(stop('prompt').prompt,header.sprint.stops.at(-1).prompt);
    eq(stop('light').player.flashlight,true);eq(stop('light').prompt,stop('prompt').prompt);
    eq(stop('list').words.jobs.map(j=>j.code),row.breaks.map(j=>j.code));
    eq(stop('list').words.noPicture,null);
  }
  eq(z.frames.map(({k,label,picture})=>({k,label,picture})),header.frames);
  for(const {k,label,picture,a,path,hash} of z.frames){
    const callbacks=Math.ceil(k/period),last=expected[callbacks-1];
    eq([a.k,a.clock.steps,a.seed,a.night,a.brain,a.viewport,a.callbacks,a.t,a.hides,a.order],
      [k,k,q.seed,1,null,[size.width,size.height,size.width,size.height],callbacks,last[3],{open,shut},order]);
    eq(a.actors.map(c=>[c.id,c.awake,c.mode]),last[15].map(c=>c.slice(0,3)));
    eq(a.faults.map(j=>[j.code,j.brokeAt,j.fixedAt]),last[16]);
    const stop=row.stills[label];
    if(stop)eq([k,a.time,a.player],[stop.step,stop.clock,stop.player]);
    if(label==='offer')eq(a.prompt,stop.prompt);
    if(label==='tablet'){
      eq([a.tablet,a.words.camera,a.words.jobs.map(j=>j.code),a.words.clock],[true,4,stop.faults,stop.clock]);
      eq(a.words.lines[1],'Broken: '+a.words.jobs[0].words);
      eq(!!a.words.noPicture,stop.faults.includes('J3'));
      eq(a.feed.drawn>0,!a.words.noPicture);
    }
    const ended=!header.sprint&&k===row.steps;
    eq(a.phase,ended?'caught':'night');eq(a.result,ended?row.end:null);
    if(!picture){assert(!path);continue;}
    eq(path,id+'-'+label+'.jpg');
    const bytes=read(join(out,path)),meta=await sharp(bytes).metadata();
    eq([sha(bytes),meta.format,meta.width,meta.height],[hash,'jpeg',size.width,size.height]);
  }
  console.log('verified',id,sha(raw),t.reads,expected.length,'callbacks',z.frames.filter(f=>f.picture).length,'pictures',t.screens);
}
for(const name of names){
  const p=plan(name);
  if(op==='plan'){console.log(name,p.header.end,p.header.intent,p.header.trace,p.header.frames);continue;}
  if(op==='live')await visit(p);
  await verify(p);
}
pkg.site.clean();
