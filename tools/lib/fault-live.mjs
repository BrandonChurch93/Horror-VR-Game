// QA 7, compiled game. Controlled display samples, not a speed test.
// node tools/lib/fault-live.mjs CHECKOUT PAIRS.json out/work/DIR live|read J3 [J4 ...]
// Feed movement and look, not poses. Give control back to the keyboard
// BEFORE touching the repair. Listen to every rules step through the game.
import assert from 'node:assert/strict';
import {existsSync,mkdirSync,readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {homedir} from 'node:os';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {chromium} from 'playwright-core';
import {observePage,title} from './statue-light-frame.mjs';
import {serve,admit,entry} from './static-night-package.mjs';
import {js,sha,digest} from './locker-night.mjs';
import {size} from './shelter-route.mjs';
import {setup,run,visits,reading} from './fault-route.mjs';

const [dir,pairs,out,op,...codes]=process.argv.slice(2),eq=assert.deepEqual;
eq(dirname(resolve(out)),resolve('out/work'));assert(['live','read'].includes(op));
assert(codes.length&&codes.every(c=>visits.some(v=>v.code===c))&&new Set(codes).size===codes.length);
const m=await setup(dir),{pkg,data,hz,period}=m,bytes=read(pairs),source=JSON.parse(bytes);
eq(source.pin,m.pin);eq(source.rows.length,visits.length*2);
const words=['Breaker','Phone','Climate alarm','Burst pipe','Roller door','Motion sensor','Open case',
  'Window','PA','Fire panel','Cameras','Tap'];
const plain=x=>JSON.parse(JSON.stringify(x));
const routes=codes.map(code=>{
  const v=visits.find(q=>q.code===code),p=run(m,v),{row,commands}=p;
  eq(row,source.rows.find(q=>q.code===code&&!q.interrupt));
  const query={mode:'live',tier:'quest',seed:v.seed,sound:0};
  const header={pin:m.pin,pairs:sha(bytes),code,query,size,hz,period,shots:row.shots,
    controls:digest(commands.slice(0,row.shots.ready)),prediction:row.trace};
  return {...p,header};
});
// This function is run in the page. Test actual tablet surfaces, not just
// strings from the session, and read each tell from its drawn instance.
function start({commands,width,height,hz}){
  const d=window.__court,g=window.__game,r=d.renderers[0];
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const tr=d.trace={rules:[],phases:[],moves:0,keys:[]};
  check(!g.clock().steps&&g.screen().phase==='night'&&g.speed()===1,'not at start');
  g.onScreen(phase=>tr.phases.push(phase));
  g.onSounds((sounds,events,s)=>{
    check(!d.session||d.session===s,'new session');
    d.session=s;tr.rules.push(window.__reading(s));
  });
  for(const event of ['keydown','keyup'])addEventListener(event,e=>{
    tr.keys.push([event,e.code,e.isTrusted,g.clock().steps]);
  },true);
  check(g.source({words:'keys',read(b,s){
    check(s===d.session&&b.steps===tr.moves&&commands[b.steps],'input '+b.steps);
    return commands[tr.moves++];
  }}),'input source');
  function to(k){
    const ms=1000+(k+.5)*1000/hz;
    check(ms>d.now,'backwards');d.loops[0](d.now=ms);
    const c=g.clock();check(c.steps===k&&Math.abs(c.alpha-.5)<1e-8,'display clock');
    check(tr.moves===Math.min(k,commands.length),'missing input');
  }
  function advance(k){
    while(k-g.clock().steps>58)to(g.clock().steps+58);
    to(k);
  }
  d.stopAt=k=>{
    if(k-g.clock().steps>120){
      g.setFormat({width:width/2,height:height/2});advance(k-30);g.setFormat({width,height});
    }
    advance(k);
    const c=g.clock(),n=g.night(),u=g.screen(),o=g.things(),b=d.session.body.state;
    check(!r.xr.isPresenting&&!r.getContext().isContextLost()&&b.steps===k,'bad page');
    const cams=[...d.scenes].flatMap(s=>s.children.filter(x=>x.isCamera&&x.children.some(v=>v.name==='tablet')));
    check(cams.length===1,'player camera');
    const camera=cams[0],tablet=camera.getObjectByName('tablet');
    const [,image,strip,blank,tiles]=tablet.children;
    check(image.material.map.isRenderTargetTexture&&tiles.name==='camera tiles'&&
      strip.material.map.isCanvasTexture&&blank.material.map.isCanvasTexture,'tablet parts');
    const rect=el=>{const a=el.getBoundingClientRect();return [a.x,a.y,a.width,a.height];};
    const print=u.prompt?[...document.querySelectorAll('div')].filter(x=>!x.childElementCount&&
      x.textContent===u.prompt&&getComputedStyle(x).visibility==='visible'&&+getComputedStyle(x).opacity>0).map(rect):[];
    return {k,clock:c,t:n.t,step:n.step,phase:n.phase,brain:!!n.brain,speed:g.speed(),room:n.player.room,
      view:[innerWidth,innerHeight,r.domElement.width,r.domElement.height],camera:camera.matrixWorld.toArray(),
      pose:[b.x,b.z,b.yaw,b.pitch,b.eye],torch:b.torch,focus:b.focus?.kind??null,
      prompt:u.prompt,print,said:u.said,fx:n.effects,faults:n.faults,tells:o.tellLight.tells,
      panel:[u.tablet,tablet.visible,image.visible,strip.visible,blank.visible,tiles.visible],
      tablet:u.tabletWords,feed:u.feed,leaf:o.leaves,beacon:o.dome};
  };
}

const records=new Map();
const keep=(name,buf)=>{assert(!records.has(name));records.set(name,buf);};
const metaName=code=>code+'.json.gz';
async function visit(browser,p){
  const {header,row,commands}=p,{code,query,shots}=header;
  assert(!existsSync(join(out,metaName(code))));
  const srv=await serve(pkg.files,'/'),ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
  const errors=[],frames=[],record={header,version:browser.version(),errors,frames,requests:srv.requests};
  try{
    await ctx.route('**/*',route=>{
      const q=route.request(),why=admit(q.url(),srv.origin,'/',q.method());
      if(why){errors.push(why);return route.abort('blockedbyclient');}
      return route.continue();
    });
    await ctx.routeWebSocket('**/*',s=>{errors.push('socket');return s.close();});
    const page=await ctx.newPage();await page.addInitScript(observePage);
    page.on('pageerror',e=>errors.push(String(e)));
    page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
    page.on('requestfailed',q=>errors.push(q.failure()?.errorText));
    const script=page.waitForResponse(srv.url+entry,{timeout:120000});
    eq((await page.goto(srv.url+'?'+new URLSearchParams(query),{waitUntil:'load',timeout:120000})).status(),200);
    record.script=sha(await (await script).body());eq(record.script,js);
    await page.waitForFunction(()=>!!window.__game,null,{timeout:120000});
    await page.evaluate(()=>window.__game.ready);
    record.info=await page.evaluate(()=>{
      const {mode,tier,seed,commit}=window.__game.info();return {mode,tier,seed,commit};
    });
    record.title=await page.evaluate(title);eq(record.title,[true,'statue',true,0]);
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    await page.evaluate('window.__reading=('+reading+');void 0');
    await page.evaluate(start,{commands:commands.slice(0,shots.ready),...size,hz});
    console.log(code,'seed',row.seed,'approach',shots.ready);
    for(const [name,k] of Object.entries(shots)){
      const state=await page.evaluate(k=>window.__court.stopAt(k),k);
      const png=await page.screenshot({type:'png',timeout:120000});
      eq(await page.evaluate(()=>window.__game.clock()),state.clock);
      const original=code==='J3'&&['before','break','floor'].includes(name);
      const buf=original?png:await sharp(png).jpeg({quality:93,chromaSubsampling:'4:4:4'}).toBuffer();
      // identical repeated frames still have separate readbacks and PNG
      // hashes. Keep one copy of the stored bytes within a single visit.
      const hash=sha(buf),prior=frames.find(f=>f.hash===hash);
      const file=prior?prior.file:code+'-'+name+(original?'.png':'.jpg');
      if(prior)assert(records.get(file).equals(buf));else keep(file,buf);
      frames.push({name,state,file,hash,png:sha(png)});
      console.log(code,name,k,state.t,state.tells.find(t=>t.code===code).colour,
        state.tablet?.lines[1]||state.prompt||state.said||'-',buf.length);
      if(name==='ready'){
        eq(await page.evaluate(()=>window.__game.source(null)),true);
        await page.keyboard.down('e');
      }
      if(name==='fixed')await page.keyboard.up('e');
      if(name==='green'||name==='clear')await page.keyboard.press('Tab');
    }
    record.trace=await page.evaluate(()=>window.__court.trace);
  }finally{
    await ctx.close();await srv.close();keep(metaName(code),gzipSync(JSON.stringify(record)));
  }
}
function room(){
  const {bsize,bavail}=statfsSync('.');return bsize*bavail;
}
if(op==='live'){
  // Hold intermediates in memory. Close the ephemeral browser profile
  // before saving the evidence, and never reuse a file from another visit.
  if(!existsSync(out))mkdirSync(out);
  const {GL_FLAGS}=await pkg.site.load('tools/lib/harness.mjs');
  const executablePath=process.env.CHROME||join(homedir(),'.cache/ms-playwright/chromium-1255/chrome-linux64/chrome');
  for(const p of routes){
    const browser=await chromium.launch({headless:true,executablePath,args:[...GL_FLAGS,'--hide-scrollbars',
      '--mute-audio','--disable-background-timer-throttling','--disable-renderer-backgrounding',
      '--disable-gpu-shader-disk-cache','--disk-cache-size=1','--media-cache-size=1']});
    try{await visit(browser,p);}
    finally{await browser.close();}
    const need=[...records.values()].reduce((a,b)=>a+b.length+4096,0);
    assert(room()>2101248*1024+need);
    for(const [name,b] of records)write(join(out,name),b,{flag:'wx'});
    console.log('saved',p.header.code,records.size,'files',Math.floor(room()/1024),'KiB free');
    records.clear();
  }
}

async function check(p){
  const {header,row,trace}=p,{code,shots,query}=header,raw=read(join(out,metaName(code)));
  const a=JSON.parse(gunzipSync(raw)),tr=a.trace;
  eq(a.header,header);eq(a.script,js);eq(a.errors,[]);eq(a.title,[true,'statue',true,0]);
  eq(a.info,{mode:'live',tier:'quest',seed:query.seed,commit:m.pin.game.slice(0,7)});
  eq(a.requests.filter(q=>q.key===entry).map(q=>q.hash),[js]);
  for(const q of a.requests)eq([q.method,q.status,q.rejected,q.hash],['GET',200,null,pkg.files.get(q.key).hash]);
  eq(tr.moves,shots.ready);eq(tr.phases,['night']);eq(tr.rules.length,trace.length);
  eq(digest(trace),a.header.prediction);
  eq(a.header.prediction,source.rows.find(v=>v.code===code&&!v.interrupt).trace);
  eq(tr.keys,[['keydown','KeyE',true,shots.ready],['keyup','KeyE',true,shots.fixed],
    ...[shots.green,shots.clear].flatMap(k=>[['keydown','Tab',true,k],['keyup','Tab',true,k]])]);
  // reading() records position to 5 decimal places. On a rounding
  // boundary V8 builds can differ by one last recorded unit. Keep the
  // raw result, count each such coordinate and compare all other fields
  // exactly (including the footstep sound location and creature state).
  let lastUnit=0;
  for(const [i,v] of tr.rules.entries()){
    const expected=plain(trace[i]),compare=[...v];
    for(const j of [2,3])if(v[j]!==expected[j]){
      assert(Number.isFinite(v[j])&&Number.isFinite(expected[j]));
      assert(Math.abs(v[j]-expected[j])<=.000010001,code+' coordinate '+j+' at '+i);
      eq(Math.abs(Math.round(v[j]*1e5)-Math.round(expected[j]*1e5)),1,code+' position '+i);
      compare[j]=expected[j];lastUnit++;
    }
    eq(compare,expected,code+' rule '+i);
  }
  console.log(code,'raw rules',digest(tr.rules),'last-unit coordinates',lastUnit);
  const job=data.map.jobs.find(q=>q.code===code),place=data.map.rooms.find(q=>q.id===job.room).name;
  const short=words[Number(code.slice(1))-1]+' ('+place+')',title='Broken: '+short;
  const b=Object.fromEntries(a.frames.map(q=>[q.name,q.state]));
  eq(a.frames.map(f=>f.name),Object.keys(shots));
  for(const {name,state:s,file,hash,png} of a.frames){
    const k=shots[name],beat=tr.rules[Math.floor((k-1)/period)],active=k>=shots.break&&k<shots.fixed;
    eq([s.k,s.clock.steps,s.t,s.step,s.phase,s.brain,s.speed,s.torch,s.view],
      [k,k,beat[1],Math.ceil(k/period),'night',false,1,true,[size.width,size.height,size.width,size.height]]);
    eq(s.faults,beat[6]);eq(s.fx,beat[7]);
    eq(s.tells.length,visits.length);
    for(const v of visits){
      const base=k<shots.break||v.code!==code;
      const colour=base?'#200000':active?((s.t*2)%1<.5?'#ff2a1a':'#400000'):'#30d060';
      eq(s.tells.find(q=>q.code===v.code),{code:v.code,colour,set:colour},code+' '+name+' '+v.code);
    }
    const tablet=['alarm','clear'].includes(name);eq(s.panel.slice(0,2),[tablet,tablet]);
    if(tablet){
      const blank=active&&['J3','J11'].includes(code);
      eq(s.panel.slice(2),[!blank,true,blank,true]);
      eq(s.tablet.noPicture,blank?['No picture.',code==='J3'?'The cameras see only haze.':'The camera server is down.']:null);
      eq(s.tablet.jobs,active?[{code,words:short,row:2}]:[]);
      eq(s.tablet.sheet,active?'Broken: '+job.what+' ('+place+')':'Nothing broken right now.');
      eq(s.tablet.lines.slice(1),[active?title:'Nothing broken right now.']);
      eq(s.prompt,'');eq(s.feed.drawn,blank?0:b[name==='alarm'?'before':'green'].feed.drawn+1);
    }else eq(s.tablet,null);
    if(k>=shots.red){
      eq(s.room,job.room);
      if(k<shots.fixed){
        eq(s.focus,'job');
        if(k<=shots.ready)eq(s.prompt,row.prompt);
        else{
          eq(s.faults[0].worked,row.expected/2);
          assert(s.prompt.includes(row.prompt.split(': ')[1].split(' (')[0]));
          assert(s.prompt.endsWith('('+(row.expected/2).toFixed(1)+' s)'));
        }
        eq(s.print.length,1);
        const [x,y,w,h]=s.print[0];assert(w>0&&h>0&&x>=-1&&y>=-1&&x+w<=size.width+1&&y+h<=size.height+1);
      }else assert(s.focus!=='job'&&!s.prompt.includes('held'));
    }
    const native=code==='J3'&&['before','break','floor'].includes(name);
    const path=code+'-'+name+(native?'.png':'.jpg');
    if(file!==path){
      const prior=a.frames.find(f=>f.hash===hash);
      eq(file,code+'-'+prior.name+(native?'.png':'.jpg'));assert(shots[prior.name]<k);
    }
    const buf=read(join(out,file));
    eq(sha(buf),hash);assert(/^[a-f0-9]{64}$/.test(png));if(native)eq(hash,png);
    const md=await sharp(buf).metadata();eq([md.width,md.height,md.format],[size.width,size.height,native?'png':'jpeg']);
  }
  eq([b.break.t,b.fixed.t,b.end.t],[row.break,row.fixed,row.fixed+2]);
  eq([b.fixed.faults[0].worked,b.end.faults[0].fixedAt],[row.expected,row.fixed]);
  eq(b.before.fx,b.fixed.fx);eq(b.before.fx,b.end.fx);
  const blink=n=>b[n].tells.find(t=>t.code===code).colour;
  eq([blink('red'),blink('dim')].sort(),['#400000','#ff2a1a']);eq(blink('ready'),blink('red'));
  if(code==='J3'){
    for(const s of [b.before,b.break,b.floor]){eq(s.room,'paintings');eq(s.pose,b.before.pose);eq(s.camera,b.before.camera);}
    eq(b.floor.t,row.break+4);eq([b.before.fx.haze,b.break.fx.haze,b.floor.fx.haze],[false,true,true]);
    const floor=[];
    for(const name of ['before','break','floor']){
      const shot=a.frames.find(f=>f.name===name);
      const image=await sharp(read(join(out,shot.file))).removeAlpha().raw().toBuffer();
      eq(image.length,size.width*size.height*3);floor.push(image);
      let changed=0;
      for(let i=0;i<image.length;i+=3)if(image[i]!==floor[0][i]||
        image[i+1]!==floor[0][i+1]||image[i+2]!==floor[0][i+2])changed++;
      console.log('gallery',name,b[name].t,'PNG',shot.png,'RGB',sha(image),'changed',changed,'of',image.length/3);
    }
  }
  console.log('verified',code,'callbacks',tr.rules.length,'steps',shots.end,'pictures',a.frames.length,
    'requests',a.requests.length,'first blink',blink('red'),'receipt',sha(raw));
  return [code,tr.rules.length,shots.end,a.frames.length,a.requests.length,sha(raw)];
}
const totals=[];
for(const p of routes)totals.push(await check(p));
pkg.site.clean();
console.log('total',...[1,2,3,4].map(i=>totals.reduce((n,v)=>n+v[i],0)),digest(totals));
