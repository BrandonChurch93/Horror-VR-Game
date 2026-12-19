// QA 8. Play individual pairs through the compiled page and its real audio
// hook. Keep the full callback trace and native buffer hashes separately.
// node tools/lib/noise-live.mjs GAME PAIRS AUDIO out/work/DIR live|read N27-lure-on ...
import assert from 'node:assert/strict';
import {existsSync,mkdirSync,readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {chromium} from 'playwright-core';
import sharp from 'sharp';
import {observePage,title} from './statue-light-frame.mjs';
import {serve,admit,entry as firstEntry,worker as firstWorker,missing} from './static-night-package.mjs';
import {bundled} from './packed-bank-observe.mjs';
import {js as firstScript,sha,digest} from './locker-night.mjs';
import {lab,name,plan,sample,calibrate,close,player} from './noise-route.mjs';
import {paired} from './noise-hearing.mjs';
import {tap,checkPCM,chrome,flags,relevant,installed} from './noise-speakers.mjs';
import {attach,collect} from './noise-page.mjs';

const eq=assert.deepEqual,plain=x=>JSON.parse(JSON.stringify(x)),wrap=v=>Math.atan2(Math.sin(v),Math.cos(v));
const [dir,pairs,audio,out,op,...names]=process.argv.slice(2);
eq(dirname(resolve(out)),resolve('out/work'));assert(['live','read'].includes(op));
const source=JSON.parse(read(pairs)),speakers=JSON.parse(read(audio)),release=installed(source.pin);
const m=await lab(dir,release),{hz,period,pkg}=m;
const entry=release?.asset??firstEntry,js=release?.js??firstScript,worker=release?bundled:firstWorker;
const pins={pin:m.pin,pairs:sha(read(pairs)),audio:sha(read(audio))};
eq([m.pin,m.pin,pins.pairs],[source.pin,speakers.pin,speakers.pairs]);eq(source.rows.map(x=>x.f),m.cases);
const size={width:1280,height:720}, watch=[...new Set(Object.values(speakers.index).map(p=>p.n))];
const work=new Map();
for(const row of source.rows){
  if(!['N8-lure','N27-lure','N10-throw','N7-throw','N18-knock','N31-knock'].includes(name(row.f)))continue;
  for(const on of [true,false])work.set(name(row.f)+(on?'-on':'-off'),{row,on});
  if(release&&name(row.f)==='N27-lure')work.set('N27-repeat',{row,on:true});
}
assert(names.length&&names.every(v=>work.has(v))&&new Set(names).size===names.length);

// Reach the ticket desk *before* the Listener wakes. Use actual E presses
// at the desk, including the two neighbouring ticks at the end of rest.
// No change of seed within a visit, game clock, cooldown, or input state.
function repeated(id,row){
  const {f,cal}=row,a=plan(m,f),query={mode:'live',tier:'quest',seed:2};
  eq(calibrate(m,a),cal);
  const t=player(m,f,query.seed,true),{dt,hand}=m.data.rules;
  assert(t.c.wakeAt>cal.time+hand.lure.N27+hand.lureRest);
  t.reach(a);
  const base=t.b.steps,hit=base+period,rest=(hand.lure.N27+hand.lureRest)/dt;
  const arrive=hit+rest*period;
  assert(Number.isInteger(rest)&&rest>2);
  for(let n=0;n<=rest;n++){
    const use=n===0||n>=rest-1,accepted=n===0||n===rest;
    for(const cmd of use?a.action:a.control)t.step(cmd);
    eq(t.n.sounds.filter(e=>e.what==='lure'),accepted?[cal.event]:[]);
    eq(t.c.awake,false);
  }
  eq(t.commands.length,arrive);
  const frames=[];
  const at=(label,k,next=null,picture=false)=>frames.push({label,k,next,picture});
  at('keys',base-period,'keys');
  at('ready',base,'down',true);at('pressed',base+1,'up');
  at('first',hit);
  at('early',arrive-period*2,'down');at('earlyDown',arrive-period*2+1,'up');
  at('refused',arrive-period,'down');at('againDown',arrive-period+1,'up');
  at('again',arrive,null,true);
  const header={id,...pins,query,size,frames,watch,base,hit,arrive,index:f.i,
    commands:digest(t.commands),trace:digest(t.trace)};
  return {id,t,on:true,row,header,frames,a};
}
function route(id){
  if(id==='N27-repeat')return repeated(id,work.get(id).row);
  const {row,on}=work.get(id),{f,window:w,cal}=row,a=plan(m,f);
  const toss=f.how==='throw',knock=f.how==='knock',radio=f.code==='N8';
  eq(calibrate(m,a),cal);
  const predict=()=>paired(m,a,cal,w,true,false);
  const t=paired(m,a,cal,w,on,true),base=t.act.start,hit=t.b.steps;
  eq([base,hit],[row.route.before,w.time*hz+1]);
  const wait=(row.end-w.time)*hz,arrive=hit+wait;
  // One deliberate turn to look back up the lane. The very same turn
  // on the quiet route; it does not follow the actor or retarget a step.
  const probe=predict(),aimAt=wait-2*period;
  probe.wait(aimAt);
  const [x,z]=probe.n.posOf(probe.c),dx=t.b.x-x,dz=t.b.z-z;
  const yaw=Math.atan2(dx,dz),pitch=Math.atan2(.53-t.b.eye,Math.hypot(dx,dz));
  const turn=[wrap(yaw-t.b.yaw)/period,(pitch-t.b.pitch)/period];
  const after=radio?m.data.rules.hand.lure[f.code]*hz:wait;
  const rest=a.action.at(-1);eq([rest.turn,rest.move],[[0,0],[0,0]]);
  for(let k=1;k<=after;k++){
    t.step(k<=period?{...rest,turn}:rest);
    if(k===wait){
      const end=on?row.active:row.control;
      eq([t.b.steps,t.trace.length],[end.commands,end.callbacks]);
      eq(t.s.over,on&&row.caught);
      eq(t.c.mode,on?row.mode:'patrol');
    }
  }
  const frames=[];
  // Snapshots before each input; the request takes effect on the next
  // body step. The press and release of E are separated by one such step.
  const at=(label,k,next=null,picture=on)=>frames.push({label,k,next,picture});
  if(!knock)at('keys',base-period,'keys',false);
  at('ready',base,knock?null:toss?'click':on?'down':null);
  if(toss){
    at('taken',base+period,'route');
    at('turned',base+3*period,'keys',false);
    at('held',base+a.marks.held,on?'click':null);
    at('first',base+a.marks.release);
    at('flight',base+a.marks.release+8);
    at('floor',base+a.marks.floor);
  }else if(!knock)at('pressed',base+1,on?'up':null,false);
  else at('crossed',base+a.marks.cross,null,false);
  at('sound',hit,'route');
  at('turn',hit+period,null,false);
  at('incoming',arrive-2*period,null,true);
  at('near',arrive-period,null,on||!!release&&f.how==='lure');
  at('answer',arrive,null,true);
  if(radio){at('last',hit+after-period,null,false);at('over',hit+after,null,false);}
  assert(frames.every((v,i)=>!i||v.k>frames[i-1].k));
  eq(frames.at(-1).k,t.commands.length);
  const query={mode:'live',tier:'quest',seed:w.seed};
  const header={id,...pins,query,size,frames,watch,base,hit,arrive,aimAt,turn,
    index:f.i,commands:digest(t.commands),trace:digest(t.trace)};
  return {id,t,on,row,header,frames,a};
}

const file=id=>join(out,id+'.json.gz');
const space=()=>{const {bsize,bavail}=statfsSync('.');return bsize*bavail;};
const records=new Map();
async function visit(browser,p){
  const {id,header,t,frames}=p,{query,index}=header;
  const srv=await serve(pkg.files,'/'),ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
  const r={header,version:browser.version(),requests:srv.requests,errors:[],workers:[],failed:[],frames:[]};
  const relative=u=>u.startsWith(srv.url)?u.slice(srv.url.length):'outside';
  try{
    await ctx.route('**/*',q=>{
      const req=q.request(),why=admit(req.url(),srv.origin,'/',req.method());
      if(why){r.errors.push(why);return q.abort('blockedbyclient');}return q.continue();
    });
    await ctx.routeWebSocket('**/*',s=>{r.errors.push('socket');return s.close();});
    const page=await ctx.newPage();await page.addInitScript(observePage);await page.addInitScript(tap);
    page.on('worker',w=>r.workers.push(relative(w.url())));
    page.on('pageerror',e=>r.errors.push(String(e)));
    page.on('console',q=>{if(q.type()==='error')r.errors.push(q.text());});
    page.on('requestfailed',q=>r.failed.push([relative(q.url()),q.failure()?.errorText]));
    const script=page.waitForResponse(srv.url+entry,{timeout:120000});
    eq((await page.goto(srv.url+'?'+new URLSearchParams(query),{waitUntil:'load',timeout:120000})).status(),200);
    r.script=sha(await (await script).body());eq(r.script,js);
    await page.waitForFunction(()=>!!window.__game&&window.__sound?.facts().made,null,{timeout:120000});
    await page.evaluate(()=>window.__game.ready);
    r.info=await page.evaluate(()=>{
      const {mode,tier,seed,commit}=window.__game.info();return {mode,tier,seed,commit};
    });
    r.title=await page.evaluate(title);eq(r.title,[true,'statue',true,0]);
    await page.mouse.move(size.width/2,size.height/2);
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night()?.phase==='night'&&window.__sound.ready(),null,{timeout:30000});
    await page.evaluate('window.__reading=('+sample+');void 0');
    await page.evaluate(attach,{...size,index,commands:t.commands,watch,hz});
    console.log('walk',id,'seed',query.seed,'base',header.base,'hit',header.hit);
    for(const {label,k,next,picture} of frames){
      // In a long wait, sending a dozen seconds in one browser task can
      // fill the real-time voice pool even in the no-press control. Keep
      // stopAt's drawing sizes, frame times and step batches. Give the
      // audio clock at least as much time as those simulated steps take.
      if(release&&(label==='last'||label==='early')){
        r.wait=await page.evaluate(async ({k,hz,size})=>{
          const g=window.__game,d=window.__court,first=g.clock().steps;
          const end=k-30,at=performance.now();
          if(k-first<=120)throw Error('not a long wait');
          g.setFormat({width:256,height:144});
          let prev=first;
          while(prev<end){
            const goal=Math.min(end,prev+58);
            const until=performance.now()+1000*(goal-prev)/hz;
            const ms=1000+(goal+.5)*1000/hz;
            if(ms<=d.now)throw Error('wait out of sequence');
            d.loops[0](d.now=ms);
            if(g.clock().steps!==goal)throw Error('missed step during wait');
            while(performance.now()<until)
              await new Promise(done=>setTimeout(done,Math.ceil(until-performance.now())));
            prev=goal;
          }
          g.setFormat(size);
          return {first,end,ms:performance.now()-at};
        },{k,hz,size});
        assert(r.wait.ms>=(r.wait.end-r.wait.first)*1000/hz);
        console.log('Paced wait',id,r.wait);
      }
      const state=await page.evaluate(k=>window.__court.stopAt(k),k);
      const f={label,state};r.frames.push(f);
      if(picture){
        const png=await page.screenshot({type:'png',timeout:120000});
        eq(await page.evaluate(()=>window.__game.clock()),state.clock);
        const bytes=await sharp(png).jpeg({quality:95,chromaSubsampling:'4:4:4'}).toBuffer();
        f.hash=sha(bytes);f.png=sha(png);f.path=id+'-'+label+'.jpg';records.set(join(out,f.path),bytes);
      }
      console.log(id,label,k,state.t,state.mode,state.item.drawn,JSON.stringify(state.audio.played),state.prompt||'-');
      if(next==='route'||next==='keys'){
        await page.evaluate(v=>window.__court.source(v),next);
        if(next==='keys'&&p.row.f.how==='throw')await page.waitForFunction(()=>{
          const m=window.__game.mouse();return m.locked||m.free;
        });
      }
      if(next==='click'){await page.mouse.down();await page.mouse.up();}
      if(next==='down')await page.keyboard.down('e');
      if(next==='up')await page.keyboard.up('e');
    }
    Object.assign(r,await page.evaluate(collect));
    console.log('finished',id,'requests',r.requests.length,'audio',r.facts.steps,'dropped',r.facts.dropped,
      'errors',r.errors,'missing',r.failed);
  }finally{await ctx.close();await srv.close();}
  records.set(file(id),gzipSync(JSON.stringify(r)));
}
async function photograph(p){
  if(!existsSync(out))mkdirSync(out);
  assert(!existsSync(file(p.id)));
  const {GL_FLAGS}=await pkg.site.load('tools/lib/harness.mjs');
  const browser=await chromium.launch({headless:true,executablePath:chrome,args:[...GL_FLAGS,...flags]});
  try{await visit(browser,p);}finally{await browser.close();}
  const need=[...records.values()].reduce((n,b)=>n+b.length+4096,0);
  assert(space()>2101248*1024+need);for(const path of records.keys())assert(!existsSync(path));
  for(const [path,b] of records)write(path,b,{flag:'wx'});
  console.log('saved',p.id,records.size,'files',need,'bytes including allowance');records.clear();
}

// Raw floating coordinates and angles are compared before rounding to a
// displayed pixel. Everything else including sounds and modes is exact.
function sameRule(actual,expected){
  const q=[...actual];let count=0;
  for(const j of [2,3,4,5,8,9,10])if(q[j]!==expected[j]){
    close(q[j],expected[j]);q[j]=expected[j];count++;
  }
  eq(q,expected);return count;
}
async function verifyRepeated(p,z,raw){
  const {header:h,row,frames,id}=p,{trace:tr,native:nat,facts}=z;
  const key='lure.N27.start',k=key=>Math.ceil(key/period);
  const target=digest(speakers.index[key]);
  const per=speakers.rows.find(x=>x.on&&x.id==='N27-lure').played[key];
  assert([1,2].includes(per));
  eq(tr.screens,['night']);
  eq(tr.changes,[[0,'route',-1],[h.base-period,'keys',-1]]);
  eq(tr.inputs,Array.from({length:h.base-period},(_,i)=>i));
  const downs=[h.base,h.arrive-2*period,h.arrive-period];
  eq(tr.events.map(v=>v.slice(0,4)),downs.flatMap(i=>[['keydown','KeyE',true,i],['keyup','KeyE',true,i+1]]));
  const steps=[h.hit,h.arrive].map(k);
  eq(tr.signal,steps.map(i=>({t:(i-1)*m.data.rules.dt,events:[row.cal.event]})));
  eq(tr.pulses.filter(v=>v.cues.length).map(v=>[v.k,v.cues]),steps.map(i=>[i,row.route.cues]));
  const matched=nat.starts.filter(v=>digest(nat.buffers[v.buffer])===target);
  eq(matched.map(v=>v.step),steps.flatMap(i=>Array(per).fill(i)));
  eq(new Set(matched.map(v=>v.id)).size,2*per);
  for(const v of matched){
    checkPCM(nat.buffers[v.buffer]);eq([v.loop,v.rate,v.state],[false,1,'running']);
  }
  eq(relevant(facts.played),{[key]:per*2});
  eq([facts.on,facts.made,facts.context,facts.missing,facts.unknown,facts.steps,facts.earSteps],
    [true,true,'running',[],[],tr.rules.length,tr.rules.length]);
  eq(z.frames.length,frames.length);
  const readAt=l=>z.frames.find(f=>f.label===l).state;
  for(const [i,stamp] of frames.entries()){
    const f=z.frames[i],s=f.state;
    eq([f.label,s.k,s.clock.steps,s.phase,s.item.code,s.torch,s.brain,s.audio.steps],
      [stamp.label,stamp.k,stamp.k,'night','N27',true,false,k(stamp.k)]);
    eq(s.t,tr.rules[k(stamp.k)-1][1]);
    eq(s.audio.played,s.k<h.hit?{}:{[key]:per*(s.k===h.arrive?2:1)});
    if(downs.includes(s.k)){eq(s.prompt,row.cal.offer);eq(s.print.length,1);}
    if(stamp.picture){
      eq(f.path,id+'-'+stamp.label+'.jpg');
      const bytes=read(join(out,f.path));eq(sha(bytes),f.hash);
      const info=await sharp(bytes).metadata();eq([info.width,info.height,info.format],[1280,720,'jpeg']);
    }else assert(!f.path);
  }
  const results=['first','refused','again'].map(l=>[readAt(l).t,readAt(l).audio.played[key]]);
  eq(results.map(a=>a[0]),[row.cal.time,row.cal.time+m.data.rules.hand.lureRest,
    row.cal.time+m.data.rules.hand.lureRest+m.data.rules.hand.lure.N27]);
  eq(readAt('first').audio.dropped,readAt('ready').audio.dropped);
  eq(readAt('again').audio.dropped,readAt('early').audio.dropped);
  console.log('verified',id,'callbacks',tr.rules.length,'press results',JSON.stringify(results),
    'signals',tr.signal.length,'voice IDs',matched.map(v=>v.id),'prior and total drops',
    [readAt('ready').audio.dropped,facts.dropped],'receipt',sha(raw));
}
async function verify(p){
  const {header,id,t,on,row,frames,a}=p,{f}=row,raw=read(file(id)),z=JSON.parse(gunzipSync(raw));
  const {trace:tr,native:nat,facts}=z,tx=f.how==='throw',use=f.how==='lure';
  eq(z.header,plain(header));eq(z.title,[true,'statue',true,0]);eq(z.script,js);
  eq(z.info,{...header.query,commit:m.pin.game.slice(0,7)});eq(z.errors,[]);
  eq(z.workers,[worker]);eq(z.failed,release?[]:[[missing,'net::ERR_ABORTED']]);
  eq(z.requests.filter(q=>q.status!==200).map(q=>q.key),release?[]:[missing]);
  if(release)eq(z.requests.filter(q=>q.key===worker).map(q=>q.hash),[pkg.files.get(worker).hash]);
  eq(z.requests.filter(q=>q.key===entry).map(q=>q.hash),[js]);
  for(const q of z.requests){
    eq([q.method,q.rejected],['GET',null]);
    if(release||q.key!==missing)eq(q.hash,pkg.files.get(q.key).hash);
  }
  eq(tr.rules.length,t.trace.length);let floats=0;
  for(const [i,rule] of tr.rules.entries())floats+=sameRule(rule,plain(t.trace[i]));
  if(id==='N27-repeat')return verifyRepeated(p,z,raw);
  const expected=speakers.rows.find(x=>x.on===on&&x.id===name(f));
  // The rushed walk and real-time Web Audio clock are not in lockstep.
  // Retain prior voice-cap drops. Require no new drops on the trigger or
  // through the paired response; also check each actual buffer below.
  const before=z.frames.find(v=>v.label==='ready').state.audio;
  assert(Number.isInteger(before.dropped)&&before.dropped>=0);
  for(const q of z.frames.filter(q=>q.state.k>=header.base&&q.state.k<=header.arrive)){
    eq(q.state.audio.dropped,before.dropped,'new voice drop at '+q.label);
  }
  eq([facts.on,facts.made,facts.context,facts.dropped-before.dropped,facts.missing,facts.unknown,facts.steps,facts.earSteps],
    [true,true,'running',0,[],[],tr.rules.length,tr.rules.length]);
  eq(relevant(facts.played),expected.played);assert(facts.level>0);
  const wanted=new Map(Object.entries(speakers.index).map(([key,b])=>[digest(b),key]));
  const native={};
  const matched=[];
  for(const item of nat.starts){
    const b=nat.buffers[item.buffer],key=wanted.get(digest(b));
    if(!key)continue;checkPCM(b);
    eq([item.state,item.rate,item.loop,item.step],['running',1,key==='lure.N8',Math.ceil(header.hit/period)]);
    matched.push({...item,key});native[key]=(native[key]??0)+1;
  }
  eq(native,expected.played);
  eq(tr.signal.length,on?(m.data.rules.hand.lure[f.code]??m.data.rules.dt)/m.data.rules.dt:0);
  for(const [i,v] of tr.signal.entries())eq(v,{t:row.window.time+i*m.data.rules.dt,events:[row.cal.event]});
  eq(tr.pulses.filter(v=>v.on).map(q=>q.k),expected.loop);
  if(on&&f.code==='N8'){
    const loop=matched.find(v=>v.loop);
    eq(nat.stops.filter(q=>q.id===loop.id).map(q=>q.step),
      [loop.step+m.data.rules.hand.lure.N8/m.data.rules.dt]);
  }
  if(on&&f.code==='N27'){
    const [b,c]=matched;
    if(c){assert(b.id!==c.id);eq([b.buffer,b.args],[c.buffer,c.args]);}
  }
  const activity=[],changes=[[0,'route',-1]],keys=[];
  let play=true,k0=0;
  eq(z.frames.length,frames.length);
  for(const [i,{label,k,next,picture}] of frames.entries()){
    const frame=z.frames[i],s=frame.state,u=tr.rules[Math.floor((k-1)/period)];
    eq([frame.label,s.k,s.clock.steps,s.t,s.audio.steps,s.brain,s.torch,s.item.code,s.viewport],
       [label,k,k,u[1],Math.ceil(k/period),false,true,f.code,[size.width,size.height,size.width,size.height]]);
    eq([s.mode,s.goal,s.by,s.heardAt],[u[17],u[18],u[20],u[19]]);
    eq(s.phase,label==='answer'&&t.s.over?'caught':'night');
    if(picture){
      eq(frame.path,id+'-'+label+'.jpg');
      const b=read(join(out,frame.path));eq(sha(b),frame.hash);
      const meta=await sharp(b).metadata();eq([meta.width,meta.height,meta.format],[size.width,size.height,'jpeg']);
    }else assert(!frame.path);
    if(play)for(let j=k0;j<k;j++)activity.push(j);k0=k;
    if(next==='keys'||next==='route'){play=next==='route';changes.push([k,next,-1]);}
    if(next==='click')for(const e of ['mousedown','mouseup'])keys.push([e,0,true,k,s.offer]);
    if(next==='down'||next==='up')keys.push(['key'+next,'KeyE',true,k,s.offer]);
    if(label==='ready'&&(tx||use)){
      eq(s.prompt,row.cal.offer);assert(s.print.length===1);
      if(tx)eq(s.offer,f.i);
    }
    if(tx&&['held','first','flight','floor'].includes(label)){
      const holding=label==='held'||!on,inAir=on&&['first','flight'].includes(label);
      const point=holding?t.act.record.held:label==='first'?t.act.arc[0]:label==='flight'?t.act.arc[8]:t.act.record.floor;
      eq([!!s.hand,s.pose[3],s.pose[4],s.pose[5],s.pose[6]],
        [holding,inAir,!holding&&!inAir&&f.kind==='shatter',true,holding?f.i:-1]);
      for(let j=0;j<3;j++)close(s.pose[j],point[j]);
      if(holding){close(s.hand.at[0],s.pose[0]);close(s.hand.at[2],s.pose[2]);}
    }
  }
  eq(tr.inputs,activity);eq(tr.changes,changes);eq(tr.events.map(v=>v.slice(0,5)),keys);
  eq(tr.screens,t.s.over?['night','caught']:['night']);
  if(t.s.over)eq([z.end.caughtBy,z.end.endT],['listener',row.end]);
  const response=z.frames.find(q=>q.label==='answer').state;
  console.log('verified',id,'callbacks',tr.rules.length,'last digits',floats,'native',native,
    'voice IDs and start times',matched.map(q=>[q.id,q.args[0]]),'late steps',facts.lateSteps,
    'drops before and total',[before.dropped,facts.dropped],
    'answer',response.phase,response.mode,'scheduled as specified',expected.ok,'receipt',sha(raw));
}
for(const id of names){const p=route(id);if(op==='live')await photograph(p);await verify(p);}
pkg.site.clean();
