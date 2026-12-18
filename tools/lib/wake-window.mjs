// QA 4. Replay a saved route in a new loopback-only compiled game.
// node tools/lib/wake-window.mjs GAME NIGHTS STUDY BANK DIR live|read [--cross FILE] ID ...
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync,statfsSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {chromium} from 'playwright-core';
import sharp from 'sharp';
import {observePage,title} from './statue-light-frame.mjs';
import {serve,admit,entry,missing,worker} from './static-night-package.mjs';
import {tap,chrome,flags,checkPCM} from './noise-speakers.mjs';
import {size,sha,digest,game,js} from './locker-night.mjs';
import {layers,keys} from './wake-bank.mjs';
import {pairs,sample,site,meet} from './wake-study.mjs';
import {attach,finish} from './wake-frame.mjs';
import {adjacent,crossing,checkCross,compareCross} from './wake-cross-view.mjs';

const eq=assert.deepEqual,plain=q=>JSON.parse(JSON.stringify(q));
const [dir,nights,study,bank,out,op,...args]=process.argv.slice(2);
const extra=args[0]==='--cross',ids=extra?args.slice(2):args;
eq(dirname(resolve(out)),resolve('out/work'));
const choices=extra?adjacent:[...pairs,'statue-release-m6','statue-keep'];
assert(['live','read'].includes(op)&&ids.length&&ids.every(id=>choices.includes(id)));
eq(ids.length,new Set(ids).size);
const m=await site(dir,nights),{hz,period,pkg}=m,saved=JSON.parse(read(study)),audio=JSON.parse(read(bank));
const pins={pin:m.pin,prior:m.ledger,study:sha(read(study)),bank:sha(read(bank))};
eq([saved.pin,saved.ledger,saved.delayed,audio.game,audio.js],[m.pin,m.ledger,m.delayed,game,js]);
const file=id=>join(out,id+'.json.gz');
const plan=extra?crossing(args[1],m,saved,pins,audio):id=>{
  const t=meet(m,id),v=t.result,{seed,who,steps,caught}=v;
  eq(plain(v),saved.rows.find(r=>r.id===id));eq(digest(t.commands),v.commands);
  const {rules:r}=m.data,early=pairs.includes(id),front=v.side==='front';
  const watch=[...new Set(Object.values(audio.pcm).map(p=>p.n))];
  const frames=new Map(),at=(label,k,photo=false)=>frames.set(k,{label,k,photo});
  const first=v.actual[0],wake=first.at*hz+1;
  if(early){
    // Every rules update from waking to the last free one. Add the last
    // *body* sample before the turn. Rendering at 60 Hz is not claimed.
    for(let k=wake;k<steps;k+=period)at('rule'+k,k);
    at('due',first.due*hz+1,front);
    at('waiting',wake-1);
    at('wake',wake,front);
    at('down',wake+r.stage.wakeStep*hz,front);
    at('release',first.until*hz+1);
    at('coming',steps-2*period,front);
    at('last',steps-1,true);
  }else{
    at('wake',wake);
    const due=r.wakes[1]*hz+1;
    at('torch',due-6*period-1,true);
    at('dark',due-4*period);
    at('coming',due-2*period,true);
    at('last',due-1,true);
    at('other',due,caught===null);
    if(caught===null)at('held',steps,true);
  }
  if(caught!==null){
    const c=r.stage.catch;
    const impact=Math.ceil(hz*(c.turn/2+c.face*(who==='statue'?c.gutter:c.lunge)));
    at('catch',steps,!early);
    at('face',steps+impact,!front);
  }
  const list=[...frames.values()].sort((a,b)=>a.k-b.k);
  const query={mode:'live',tier:'quest',seed};
  return {header:{...pins,id,size,who,query,steps,trace:v.trace,commands:v.commands,watch,frames:list},t};
};

async function load(browser,p,keep){
  const {header:h,t}=p,{id,query,who,watch}=h;
  const srv=await serve(pkg.files,'/'),ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
  const z={header:h,version:browser.version(),requests:srv.requests,errors:[],failed:[],workers:[],frames:[]};
  const local=u=>u.startsWith(srv.url)?u.slice(srv.url.length):'outside';
  try{
    await ctx.route('**/*',q=>{
      const req=q.request(),why=admit(req.url(),srv.origin,'/',req.method());
      if(why){z.errors.push(why);return q.abort('blockedbyclient');}return q.continue();
    });
    await ctx.routeWebSocket('**/*',s=>{z.errors.push('socket');return s.close();});
    const page=await ctx.newPage();
    await page.addInitScript(observePage);await page.addInitScript(tap);
    page.on('worker',w=>z.workers.push(local(w.url())));
    page.on('pageerror',e=>z.errors.push(String(e)));
    page.on('console',q=>{if(q.type()==='error')z.errors.push(q.text());});
    page.on('requestfailed',q=>z.failed.push([local(q.url()),q.failure()?.errorText]));
    const script=page.waitForResponse(srv.url+entry,{timeout:120000});
    eq((await page.goto(srv.url+'?'+new URLSearchParams(query),{waitUntil:'load',timeout:120000})).status(),200);
    z.script=sha(await (await script).body());eq(z.script,js);
    await page.waitForFunction(()=>!!window.__game&&window.__sound?.facts().made,null,{timeout:120000});
    await page.evaluate(()=>window.__game.ready);
    z.info=await page.evaluate(()=>{
      const {mode,tier,seed,commit}=window.__game.info();return {mode,tier,seed,commit};
    });
    z.title=await page.evaluate(title);eq(z.title,[true,'statue',true,0]);
    await page.mouse.move(size.width/2,size.height/2);await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night()?.phase==='night'&&window.__sound.ready(),null,{timeout:30000});
    await page.evaluate('window.__wakeRow=('+sample+');void 0');
    await page.evaluate(attach,{...size,hz,commands:t.commands,watch,who});
    console.log('entered',id,query.seed,z.version);
    for(const f of h.frames){
      const a=await page.evaluate(v=>window.__court.measure(v),f);
      const q={...f,a};z.frames.push(q);
      if(f.photo){
        const png=await page.screenshot({type:'png',timeout:120000});
        eq(await page.evaluate(()=>window.__game.clock()),a.clock);
        const jpg=await sharp(png).jpeg({quality:95,chromaSubsampling:'4:4:4'}).toBuffer();
        q.png=sha(png);q.hash=sha(jpg);q.path=id+'-'+f.label+'.jpg';keep.set(join(out,q.path),jpg);
      }
      if(!f.label.startsWith('rule'))console.log(f.label,f.k,a.t,a.phase,a.view.inFrame,a.view.behind,a.view.drawn);
    }
    Object.assign(z,await page.evaluate(finish));
    console.log('finished',id,z.trace.reads,z.trace.rows.length,z.audio.starts.length,'native',
      z.facts.dropped,'drops',z.errors,'failed',z.failed);
  }finally{await ctx.close();await srv.close();}
  keep.set(file(id),gzipSync(JSON.stringify(z)));
}

async function capture(p){
  const id=p.header.id,keep=new Map();
  if(!existsSync(out))mkdirSync(out);
  assert(!existsSync(file(id)));
  const {GL_FLAGS}=await pkg.site.load('tools/lib/harness.mjs');
  const browser=await chromium.launch({headless:true,executablePath:chrome,args:[...GL_FLAGS,...flags]});
  try{await load(browser,p,keep);}finally{await browser.close();}
  const {bsize,bavail}=statfsSync('.'),need=[...keep.values()].reduce((sum,q)=>sum+q.length+4096,0);
  assert(bsize*bavail>2101248*1024+need);
  for(const key of keep.keys())assert(!existsSync(key));
  for(const [name,q] of keep)write(name,q,{flag:'wx'});
  console.log(id,'saved',keep.size,'files',need,'bytes including allowance');
}

async function inspect(p){
  const {header:h,t}=p,{id,who,steps,query}=h,v=t.result,raw=read(file(id));
  const z=JSON.parse(gunzipSync(raw)),{trace:tr,facts:f,audio:nat}=z;
  eq([z.header,z.script,z.info,z.title,z.version],[h,js,{...query,commit:game.slice(0,7)},[true,'statue',true,0],audio.version]);
  eq([z.errors,z.workers,z.failed],[[],[worker],[[missing,'net::ERR_ABORTED']]]);
  eq(z.requests.filter(q=>q.status!==200).map(q=>q.key),[missing]);
  eq(z.requests.filter(q=>q.key===entry).map(q=>q.hash),[js]);
  for(const q of z.requests){
    eq([q.method,q.rejected],['GET',null]);if(q.key!==missing)eq(q.hash,pkg.files.get(q.key).hash);
  }
  eq([tr.reads,tr.rows.length,tr.music.length],[steps,v.ticks,v.ticks]);
  for(const [i,r] of tr.rows.entries())eq(r,plain(t.trace[i]));
  eq(digest(tr.rows),v.trace);
  eq([f.context,f.steps,f.earSteps,f.on,f.made,f.missing,f.unknown],['running',v.ticks,v.ticks,true,true,[],[]]);
  assert(f.level>0);
  const caught=v.caught!==null;
  if(caught)eq([z.end.reason,z.end.caughtBy,z.end.endT],['caught',who,v.caught]);else eq(z.end,null);
  const byKey=new Map(Object.entries(audio.pcm).map(([key,b])=>[digest(b),key]));
  const native={};
  for(const q of nat.starts){
    const b=nat.buffers[q.buffer],key=byKey.get(digest(b));if(!key)continue;
    checkPCM(b);
    eq(q.state,'running');assert(!native[key],'duplicate '+key);native[key]=q;
  }
  if(extra)return checkCross(out,h,v,z,native,sha(raw),period);
  const onset=v.music/m.data.rules.dt+1,loops=layers(who),loopsInGame=loops.map(k=>k.replaceAll('.',' '));
  const spell=tr.music[onset-2];
  for(const [i,r] of tr.music.entries()){
    eq([r.n,r.ear],[i+1,i+1]);assert(r.level>0);
    eq(r.keys,r.n>=onset&&(!caught||r.n<v.ticks)?loopsInGame:[]);
  }
  const scream='creature.'+who+'.scream';
  for(const key of keys(who)){
    if(key===scream&&!caught){assert(!native[key]&&!f.played[key]);continue;}
    const q=native[key];assert(q,'not started '+key);
    const at=key===scream?v.caught:key.startsWith('sting.')?v.sting:
      key.endsWith('.wake')?v.actual[0].at:v.music;
    eq([q.step,q.rate,q.loop,f.played[key]],[at/m.data.rules.dt+1,1,loops.includes(key),1]);
    if(q.loop){
      eq(q.args[0],native[loops[0]].args[0]);
      eq(q.target[1],q.args[0]);
      eq(nat.stops.filter(x=>x.id===q.id).map(x=>x.step),caught?[v.ticks]:[]);
    }
  }
  const base=native[loops[0]];
  assert(base.target[0]>0);
  if(caught)assert(base.args[0]<native[scream].args[0]&&base.step<native[scream].step);
  const nodeDelta=caught?native[scream].args[0]-base.args[0]:null;
  const pre=z.frames.filter(q=>q.k>=v.actual[0].at*hz+1&&q.k<steps);
  const behind=pre.filter(q=>q.a.view.hi[2]<0&&q.a.view.behind===q.a.view.vertices).length;
  const inside=pre.filter(q=>q.a.view.drawn&&q.a.view.inFrame>0).length;
  eq(z.frames.length,h.frames.length);
  for(const [i,row] of z.frames.entries()){
    const {k,label,photo,a}=row;
    eq({k,label,photo},h.frames[i]);
    const rule=tr.rows[Math.floor((Math.min(k,steps)-1)/period)];
    const hit=caught&&k>=steps;
    eq([a.k,a.t,a.body,a.phase,a.audioSteps],[k,rule.t,Math.min(steps,k),hit?'caught':'night',Math.ceil(Math.min(k,steps)/period)]);
    eq(a.viewport,photo?[size.width,size.height]:[256,144]);
    eq(a.clock.steps,k);
    if(hit)eq(a.caught.who,who);else eq(a.caught,null);
    assert(a.view.vertices>0&&a.view.models>0&&a.view.camera.length===16);
    if(photo){
      eq(row.path,id+'-'+label+'.jpg');const b=read(join(out,row.path));
      eq(sha(b),row.hash);const meta=await sharp(b).metadata();
      eq([meta.format,meta.width,meta.height],['jpeg',size.width,size.height]);
    }
  }
  const last=z.frames.find(q=>q.label==='last').a;
  if(pairs.includes(id)){
    eq(last.k,steps-1);eq(pre.length,(v.caught-v.music)/m.data.rules.dt+1);
    if(v.side==='back')eq(behind,pre.length);
    else {assert(last.view.inFrame&&last.view.drawn);eq(behind,0);}
    eq(tr.music.at(-1).dropped,spell.dropped);
    const face=z.frames.find(q=>q.label==='face').a;
    assert(face.view.inFrame&&face.view.drawn);
  }
  if(v.actual[1]){
    const u=v.actual[1],second=native['creature.listener.wake'];
    eq([u.who,second.step],['listener',u.at/m.data.rules.dt+1]);
    if(caught)eq([second.step,v.anyGap],[native[scream].step,0]);
  }
  return {id,version:z.version,read:tr.reads,ticks:v.ticks,requests:z.requests.length,
    photos:z.frames.filter(q=>q.photo).length,observed:pre.length,behind,inside,
    depth:last.view.hi[2],music:v.music,caught:v.caught,gap:v.warning,anyGap:v.anyGap,
    attack:base.target[0],nodeDelta,drops:[spell.dropped,f.dropped],late:f.lateSteps,proof:sha(raw)};
}
const verified=[];
for(const id of ids){
  const p=plan(id);
  if(op==='live')await capture(p);
  const result=await inspect(p);verified.push(result);
  console.log('verified',JSON.stringify(result));
}
if(extra&&op==='read')compareCross(verified);
pkg.site.clean();
