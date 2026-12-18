// QA 1: play the first three-repair win from sunrise-route.mjs through
// the compiled page. No bot, game source substitution or virtual clock.
// Trusted Enter and real pointer lock. Subsequent DOM events are scripted,
// at the same input boundaries as the Node prediction. R199 for photos only.
// node tools/lib/sunrise-live.mjs CHECKOUT PLAN NEW_OUTPUT_DIR
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {dirname,join,resolve,sep} from 'node:path';
import {gzipSync} from 'node:zlib';
import {checkout,game,js,sha,digest,atBody,size} from './locker-night.mjs';
import {stamp} from './sunrise-route.mjs';
const [root,planFile,out,...rest]=process.argv.slice(2),eq=assert.deepEqual;
assert(root&&planFile&&out&&!rest.length&&dirname(resolve(out))===resolve('out/work'));
const p=JSON.parse(fs.readFileSync(planFile)),win=p.trials.at(-1);
eq(digest(p),'e8b3994fc376cd987c00767fe99391b51b8c10ac68f8a915616b7ed668f10e10');
eq([p.pin.game,p.pin.js,win.seed,win.result.win,digest(p.commands)],[game,js,32,true,win.events]);
const site=checkout(root),{asset,git}=site;
const {serve,launch,openGame,ROOT}=await site.load('tools/lib/harness.mjs');
eq(site.root,ROOT);
const query={mode:'live',tier:'desktop',seed:p.seed},small={width:256,height:144};
const rows=['office','alert1','traveljob1','half1','green1','inside1','alert2',
  'half2','green2','inside2','alert3','focus3','half3','green3','offer3','inside3','last','slit']
  .map(name=>({name,rule:p.marks[name]}));
const pub=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n').map(f=>f.slice(7)));
fs.mkdirSync(out);
const rec={pin:p.pin,plan:digest(p),query,rows,size,small,asset,requests:[],bad:[],errors:[],
  beats:[],samples:[],shots:{},complete:false};
function save(){
  const tmp=join(out,'save.gz');
  fs.writeFileSync(tmp,gzipSync(JSON.stringify(rec),{level:4}));
  fs.renameSync(tmp,join(out,'record.json.gz'));
}
// Read the chain that is actually drawn, not just its empty marker.
function sceneTap(){
  const scenes=[],tap=window.__THREE_DEVTOOLS__=new EventTarget();
  tap.addEventListener('observe',e=>{if(e.detail?.isScene)scenes.push(e.detail);});
  window.__links=()=>{
    const g=scenes.map(s=>s.children.find(c=>c.name==='night things')).find(Boolean);
    const marker=g?.children.find(c=>c.name==='front door chain');
    const boxes=g?.children.find(c=>c.name==='night things: boxes');
    if(!marker||!boxes)return null;
    const n=boxes.count*16;
    return {at:marker.position.toArray(),rx:marker.rotation.x,group:g.visible,visible:boxes.visible,
      count:boxes.count,m:Array.from(boxes.instanceMatrix.array.slice(n-160,n))};
  };
}
function observe(commands){
  const g=window.__game,v=document.getElementById('view'),schedule=new Map(commands);
  const d=window.__sun={loss:0,phases:[],keys:[],beats:[],end:[],sent:0};
  const now=()=>({run:g.clock().steps,pictures:g.clock().pictures,ms:Math.round(performance.now())});
  d.dom=text=>{
    if(!text)return null;
    const found=[...document.querySelectorAll('#screens div')].filter(el=>el.textContent===text&&el.offsetHeight>0);
    if(found.length!==1)return {count:found.length};
    const el=found[0],r=el.getBoundingClientRect();
    return {text:el.innerText,visible:el.checkVisibility({opacityProperty:true,visibilityProperty:true}),
      inside:r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight,rect:[r.left,r.top,r.width,r.height]};
  };
  g.holdAt(0);
  v.addEventListener('webglcontextlost',()=>d.loss++);
  for(const type of ['keydown','keyup','mousemove','mousedown','mouseup'])addEventListener(type,e=>{
    const cmd=type==='mousemove'?[type,e.movementX,e.movementY]:[type,e.code??e.button];
    d.keys.push({cmd,body:d.session?.body.state.steps??null,phase:g.screen().phase,
      repeat:!!e.repeat,trusted:e.isTrusted,locked:document.pointerLockElement===v});
  },true);
  g.onScreen(phase=>d.phases.push({phase,...now()}));
  g.onSounds((a,e,s)=>{
    d.session=s;
    const k=s.body.state.steps;
    d.beats.push({actual:window.__measureNight(s,a,e),...now(),seed:s.seed,
      brain:!!s.brain,locked:document.pointerLockElement===v,speed:g.speed()});
    const group=schedule.get(k);
    if(!group)return;
    for(const [type,value,y] of group){
      const event=type==='mousemove'?new MouseEvent(type,{movementX:value,movementY:y,buttons:0}):
        new KeyboardEvent(type,{code:value,cancelable:true,repeat:false});
      window.dispatchEvent(event);
    }
    d.sent++;
  });
  const watch=()=>{
    if(d.phases.length>=3){
      const s=g.screen(),n=g.night();
      d.end.push({...now(),phase:s.phase,alpha:g.clock().alpha,t:n.t,step:n.step,words:s.words,
        closing:s.closing,clock:n.clock,mask:s.hidden,black:s.black,title:s.title,last:s.last,
        dom:d.dom(s.words||s.last),chain:window.__links()});
      if(s.title||d.end.length>900)return;
    }
    requestAnimationFrame(watch);
  };
  requestAnimationFrame(watch);
}
function sample(name){
  const g=window.__game,d=window.__sun,s=g.screen(),n=g.night(),v=document.querySelector('#view');
  const b=d.session?.body.state;
  return {name,ts:Math.round(performance.now()),phase:n.phase,night:n.night,clock:n.clock,step:n.step,t:n.t,
    page:g.clock(),speed:g.speed(),brain:!!n.brain,seed:n.seed,order:n.order,player:n.player,
    pose:b?[b.steps,b.x,b.z,b.eye,b.yaw,b.pitch,b.phase,b.torch,b.tablet,b.hidden]:null,
    viewport:[innerWidth,innerHeight,v.width,v.height],mouse:g.mouse(),result:n.result,faults:n.faults,
    prompt:s.prompt,said:s.said,tablet:s.tablet,words:s.tabletWords,mask:s.hidden,title:s.title,last:s.last,
    starts:s.starts,closing:s.words,black:s.black,dom:d.dom(s.prompt||s.words||s.last),history:s.nights,
    chain:window.__links()};
}
save();
let browser,page,script;
const server=await serve({dist:true});
async function collect(){
  const {beats,...fields}=await page.evaluate(start=>{
    const d=window.__sun;
    return {keys:d.keys,phases:d.phases,loss:d.loss,sent:d.sent,beats:d.beats.slice(start),end:d.end};
  },rec.beats.length);
  rec.beats.push(...beats);Object.assign(rec,fields);save();
}
async function photo(name){
  const a=await page.evaluate(sample,name);rec.samples.push(a);
  const buffer=await page.screenshot({type:'jpeg',quality:95,timeout:60000});
  const b=await page.evaluate(sample,name+'-after');
  fs.writeFileSync(join(out,name+'.jpg'),buffer,{flag:'wx'});
  rec.shots[name]={sha:sha(buffer),bytes:buffer.length,before:a.page,after:b.page,from:a.phase,to:b.phase,
    labels:[a.closing,b.closing],dark:[a.black,b.black],height:[a.chain?.at[1],b.chain?.at[1]]};
  await collect();
  console.log(name,a.phase,a.step,a.clock,a.pose?.[6],a.prompt||a.closing||a.last||'',a.chain?.at[1],'->',b.chain?.at[1]);
  if(a.phase==='night')eq(b.page.steps,a.page.steps);
  return a;
}
try{
  browser=await launch();
  const ctx={newPage:async opts=>{
    const pg=await browser.newPage(opts);
    await pg.addInitScript(sceneTap);
    await pg.addInitScript({content:'window.__measureNight=('+stamp.toString()+');'});
    pg.on('response',r=>{
      if(r.url()===server.url+asset)script=r;
      if(!r.ok()&&r.status()!==304)rec.bad.push([r.url(),r.status()]);
    });
    pg.on('requestfailed',r=>rec.bad.push([r.url(),r.failure()?.errorText]));
    await pg.route('**/*',route=>{
      const req=route.request(),u=new URL(req.url()),key=decodeURIComponent(u.pathname).slice(1);
      if(req.method()!=='GET'||u.origin!==new URL(server.url).origin)return route.abort();
      rec.requests.push(key);
      if(!key||key.startsWith('assets/'))return route.continue();
      if(!pub.has(key))return route.abort();
      const file=fs.realpathSync(join(site.root,'public',key));
      if(!file.startsWith(join(site.root,'public')+sep))return route.abort();
      return route.fulfill({path:file});
    });
    return pg;
  }};
  const visit=await openGame(ctx,server.url,query,size);
  page=visit.page;rec.errors=visit.errors;
  const {mode,tier,seed,commit}=visit.info;
  rec.version=browser.version();rec.served=sha(await script.body());rec.info={mode,tier,seed,commit};
  eq(rec.served,js);eq({mode,tier,seed},query);assert(game.startsWith(commit));
  await page.waitForFunction(()=>window.__game.screen().starts.key);
  await page.mouse.move(size.width/2,size.height/2);
  await page.evaluate(observe,p.commands);
  console.log(rec.version,rec.info,rec.served,rec.requests.length,'requests');
  await photo('title');
  await page.keyboard.press('Enter');
  await page.waitForFunction(()=>window.__game.screen().phase==='night'&&window.__game.mouse().locked);
  rec.base=await page.evaluate(()=>window.__game.clock().steps);
  let wide=true;
  async function format(large){
    if(wide===large)return;
    const target=large?size:small;
    await page.setViewportSize(target);
    await page.waitForFunction(({width,height})=>{
      const v=document.querySelector('#view');return v.width===width&&v.height===height;
    },target,{timeout:60000});
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
    wide=large;
  }
  for(const row of rows){
    eq(await page.evaluate(k=>window.__game.holdAt(k),row.rule),row.rule);
    let done=false;
    while(!done){
      const [phase,k,t]=await page.evaluate(target=>new Promise(resolve=>{
        const g=window.__game,d=window.__sun,start=d.beats.length;
        const check=()=>{
          const n=g.night();
          if(n.phase!=='night'||n.step>=target||d.beats.length-start>=120)resolve([n.phase,n.step,n.t]);
          else requestAnimationFrame(check);
        };check();
      }),row.rule);
      done=phase!=='night'||k>=row.rule;
      if(!done||phase!=='night'){
        await collect();console.log('Saved',rec.beats.length,'through',t,'s at',new Date().toISOString());
      }
      if(phase!=='night')break;
    }
    await format(true);
    const a=await photo(row.name);
    if(a.phase!=='night')break;
    eq([a.step,a.night,a.seed,a.brain,a.speed,a.mouse.locked,a.page.steps-rec.base],
      [row.rule,1,seed,false,1,true,atBody(row.rule)]);
    if(['office','alert1','inside1','alert2','inside2','alert3','green3','inside3'].includes(row.name))await format(false);
  }
  rec.release=await page.evaluate(()=>window.__game.holdAt());
  await page.waitForFunction(()=>window.__sun.phases.length>=3,null,{timeout:90000});
  await photo('doors');
  await page.waitForFunction(()=>{const s=window.__game.screen();return s.closing||s.title;},null,{timeout:90000});
  await photo('words');
  await page.waitForFunction(()=>window.__links().at[1]<.051||window.__game.screen().title,null,{timeout:90000});
  await photo('down');
  await page.waitForFunction(()=>window.__game.screen().starts.key,null,{timeout:90000});
  await photo('back');
  rec.inputs=digest(await page.evaluate(()=>window.__sun.session.inputs));
  rec.callbacks=digest(rec.beats.map(b=>b.actual));
  site.clean();rec.complete=true;save();
  console.log(rec.phases,rec.callbacks,rec.inputs,rec.beats.length,rec.sent,rec.errors,rec.bad);
  eq(rec.samples.at(-1).result,win.result);
}catch(error){
  rec.problem=String(error);
  if(page)await collect().catch(()=>{});
  save();throw error;
}finally{
  await browser?.close();await server.close();
}
