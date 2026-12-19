// R456. Real clicks on the same compiled page as play, with Web Audio
// enabled. The routes are game inputs, never warps or a pasted pose.
import assert from 'node:assert/strict';
import {existsSync,mkdirSync,readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {chromium} from 'playwright-core';
import sharp from 'sharp';
import {Vector3,Matrix4} from 'three';
import {observePage,title} from './statue-light-frame.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,digest} from './locker-night.mjs';
import {plan,sample,player,close} from './noise-route.mjs';
import {tap,checkPCM,chrome,flags,relevant} from './noise-speakers.mjs';
import {attach,collect} from './noise-page.mjs';
import {releaseLab} from './throw-contact.mjs';
import {pins,packed} from './comfort-release.mjs';
import {bundled} from './packed-bank-observe.mjs';
import {distance,wrap,near} from './xr-shelter-stick.mjs';
import {arc} from './throw-line.mjs';
import {playTo} from './throw-release-walk.mjs';
import {predict} from './throw-release-loss.mjs';

const eq=assert.deepEqual,plain=x=>JSON.parse(JSON.stringify(x));
const [dir,data,audio,out,op,...names]=process.argv.slice(2);
eq(dirname(resolve(out)),resolve('out/work'));
assert(['live','read','plan'].includes(op)&&names.length&&new Set(names).size===names.length);
const lab=await releaseLab(dir),{m}=lab,{hz,period,pkg}=m,revision=pins(lab.identity.game);
assert(!revision.solid);
const report=JSON.parse(read(data));eq(report.identity,lab.identity);
eq(report.stats.original,revision===packed);
eq(sha(read(audio)),'2969ff3162914f160c5279be05cca9b42300727d6c7bc26dbeedaa38b9fe994a');
const speakers=JSON.parse(read(audio));
const size={width:1280,height:720},watch=[...new Set(Object.values(speakers.index).map(p=>p.n))];
const height=room=>room==='lobby'?-1.13:-.4;

// Zero-based row 915 in the wide run. Walk it for real, from the desk.
// Both camera takes include the old and the new landing times, even if
// the rules refuse one of them. Do not synthesize an audio cue.
function edge(id){
  const on=id.endsWith('-on'),seed=1;
  const ref={name:'by a wall',code:'N31',from:[22.75,39.550000000000004],to:[20.628679656440358,41.67132034355965]};
  const {snap,marks,t,f,points,row,sounds}=playTo(lab,ref,on,seed);
  const {start,aim,held,release,landing,hit,end}=marks;
  const frames=[],at=(label,k,next=null,picture=on)=>frames.push({label,k,next,picture});
  const [before,after]=[snap.original,snap.kept].map(o=>held+predict(o,snap.pose[2],snap.pose[3]).path.length);
  eq(landing,revision===packed?before:after);
  eq(sounds,on&&revision===packed);
  assert(snap.kept[2]>m.data.nav.NY*m.data.nav.res);
  at('keys',start-period,'keys',false);at('ready',start,'click');
  at('taken',start+period,'route',false);at('aim',aim,'keys',false);
  at('held',held,on?'click':null);at('first',release,'route',true);
  at('third',release+2);at('flight',release+8);
  at('low',release+27);at('early',after);at('late',before);
  at('settled',end,null,false);
  assert(frames.every((v,j)=>!j||v.k>frames[j-1].k));eq(t.commands.length,end);
  const query={mode:'live',tier:'quest',seed};
  const header={id,revision,receipt:sha(read(data)),audio:sha(read(audio)),query,size,frames,watch,
    base:start,held,release,landing,hit,end,index:f.i,commands:snap.commands,trace:snap.trace,
    body:snap.thrown,rule:snap.heard,sounds};
  console.log('Planned',id,'release',release,'floor',landing,'callback',hit,'end',end,'cue',sounds);
  return {id,header,t,points,frames,row,f,on,sounds};
}

function route(id){
  if(/^N31edge-(on|off)$/.test(id))return edge(id);
  assert(/^(N10|N29|N31)-(on|off)$/.test(id));
  const [code,arm]=id.split('-'),on=arm==='on',staff=code==='N10';
  const row=report.rows.find(r=>r.id===code+'-mouse-'+(code==='N29'?'wall':'open'));
  const {f}=lab.routes.get(code),a=plan(m,f),{pose,from,velocity}=row.w;
  const seed=staff?3:code==='N31'?19:425,t=player(m,f,seed,true);
  const path=arc(m,from,velocity);
  eq([path.count,path.stop],[row.air,row.stop]);
  t.reach(a);
  // The original Staff room witness in lead 935 releases at step 2192.
  // Preserve this step and seed in both builds. The Lobby turn ends on
  // the wall aim pinned before any collision work, never a safer heading.
  const start=staff?2192-a.marks.release:t.b.steps;
  assert(start>=t.b.steps);t.wait(start-t.b.steps);
  eq([t.b.offer,t.body.takeable(),t.b.holding],[f.i,f.i,-1]);
  const held=start+a.marks.held,release=held+1,landing=release+path.count-1;
  const hit=Math.ceil(landing/period)*period+1;
  const end=release+period*4;
  const turn=[wrap(pose.yaw-a.p.yaw)/(period*2),(pose.pitch-a.p.pitch)/(period*2)];
  const rest=a.action.at(-1),points={};
  eq([rest.move,rest.turn],[[0,0],[0,0]]);
  for(let k=start+1;k<=end;k++){
    const j=k-start;
    let input=(on?a.action:a.control)[j-1]??rest;
    if(j>period&&j<=3*period)input={...input,turn};
    // Look down only after we have recorded the first nine samples
    // with the release camera locked. Follow the same path on the hold.
    if(k>=release+9&&k<release+27)input={...rest,turn:[0,(height(f.room)-pose.pitch)/18]};
    t.step(input);
    const {b,o}=t;
    if(k===release){
      near(wrap(b.yaw-pose.yaw),0);near(b.pitch,pose.pitch);
      near(b.x,pose.x);near(b.z,pose.z);near(b.eye,pose.eye);
    }
    const heldNow=k<release||!on;
    const target=heldNow?row.w.held:path.samples[Math.min(k-release,path.count-1)];
    const pos=[o.x,o.y,o.z];
    if(k>=held)near(distance(pos,target),0);
    eq([b.holding,o.air,o.broken,o.moved],[heldNow?f.i:-1,!heldNow&&k<landing,
      !heldNow&&k>=landing&&row.breaks,true]);
    points[k]=[...pos,o.air,o.broken,o.moved,b.holding];
  }
  eq(t.events,on?[{t:(hit-1)/hz,cue:row.event.object}]:[]);
  const frames=[],at=(label,k,next=null,picture=on)=>frames.push({label,k,next,picture});
  at('keys',start-period,'keys',false);at('ready',start,'click');
  at('taken',start+period,'route',false);at('aim',start+3*period,'keys',false);
  at('held',held,on?'click':null);at('first',release,'route',true);
  at('third',release+2);at('flight',release+8);
  if(code==='N31'){
    at('approach',release+22);at('contact',release+23);at('past',release+24);
  }
  at('low',release+27,null,false);at('step29',release+28);at('step32',release+31);
  at('settled',end,null,false);
  assert(frames.every((v,j)=>!j||v.k>frames[j-1].k));eq(t.commands.length,end);
  const query={mode:'live',tier:'quest',seed};
  const header={id,revision,receipt:sha(read(data)),audio:sha(read(audio)),query,size,frames,watch,
    base:start,held,release,landing,hit,end,index:f.i,commands:digest(t.commands),trace:digest(t.trace)};
  console.log('Planned',id,'pickup',start+1,'release',release,'floor',landing,'cue step',hit,'end',end);
  return {id,header,t,points,frames,row,f,on};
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
    const script=page.waitForResponse(srv.url+revision.asset,{timeout:120000});
    eq((await page.goto(srv.url+'?'+new URLSearchParams(query),{waitUntil:'load',timeout:120000})).status(),200);
    r.script=sha(await (await script).body());eq(r.script,revision.js);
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
        if(next==='keys')await page.waitForFunction(()=>{
          const m=window.__game.mouse();return m.locked||m.free;
        });
      }
      if(next==='click'){await page.mouse.down();await page.mouse.up();}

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
function imagePoint(s,h){
  const cam=new Matrix4().fromArray(s.camera).invert(),p=new Matrix4().fromArray(s.projection);
  const v=new Vector3(s.pose[0],s.pose[1]+h/2,s.pose[2]).applyMatrix4(cam);
  assert(v.z<0);v.applyMatrix4(p);
  return [(v.x+1)*size.width/2,(1-v.y)*size.height/2];
}

async function verify(p){
  const {header,id,t,frames,f,on,row,points,sounds=on}=p,raw=read(file(id)),z=JSON.parse(gunzipSync(raw));
  const {trace:tr,native:nat,facts}=z;
  eq(z.header,plain(header));eq(z.title,[true,'statue',true,0]);eq(z.script,revision.js);
  eq(z.info,{...header.query,commit:revision.game.slice(0,7)});eq(z.errors,[]);
  eq(z.workers,[bundled]);eq(z.failed,[]);
  for(const asset of [revision.asset,bundled])eq(z.requests.filter(q=>q.key===asset).map(q=>q.hash),[pkg.files.get(asset).hash]);
  for(const q of z.requests){
    eq([q.method,q.rejected,q.status],['GET',null,200]);eq(q.hash,pkg.files.get(q.key).hash);
  }
  eq(tr.rules.length,t.trace.length);let floats=0;
  for(const [i,rule] of tr.rules.entries())floats+=sameRule(rule,plain(t.trace[i]));
  const before=z.frames.find(v=>v.label==='ready').state.audio;
  assert(Number.isInteger(before.dropped)&&before.dropped>=0);
  eq([facts.on,facts.made,facts.context,facts.dropped-before.dropped,facts.missing,facts.unknown,facts.steps,facts.earSteps],
     [true,true,'running',0,[],[],tr.rules.length,tr.rules.length]);
  const cue='land.'+f.code;
  eq(relevant(facts.played),sounds?{[cue]:1}:{});assert(facts.level>0);
  const wanted=new Map(Object.entries(speakers.index).map(([key,b])=>[digest(b),key]));
  const matched=[];
  for(const item of nat.starts){
    const b=nat.buffers[item.buffer],key=wanted.get(digest(b));
    if(!key)continue;checkPCM(b);
    eq([item.state,item.rate,item.loop,item.step],['running',1,false,Math.ceil(header.hit/period)]);
    matched.push(key);
  }
  eq(matched,sounds?[cue]:[]);
  eq(tr.signal,sounds?[{t:(header.hit-1)/hz,events:[row.event.loud]}]:[]);
  const activity=[],changes=[[0,'route',-1]],keys=[];
  let play=true,k0=0;
  eq(z.frames.length,frames.length);
  for(const [i,{label,k,next,picture}] of frames.entries()){
    const frame=z.frames[i],s=frame.state,u=tr.rules[Math.floor((k-1)/period)];
    eq([frame.label,s.k,s.clock.steps,s.t,s.audio.steps,s.brain,s.torch,s.item.code,s.viewport],
       [label,k,k,u[1],Math.ceil(k/period),false,true,f.code,[size.width,size.height,size.width,size.height]]);
    eq([s.mode,s.goal,s.by,s.heardAt,s.phase],[u[17],u[18],u[20],u[19],'night']);
    if(k>=header.base)eq(s.audio.dropped,before.dropped);
    if(picture){
      eq(frame.path,id+'-'+label+'.jpg');
      const b=read(join(out,frame.path));eq(sha(b),frame.hash);
      const meta=await sharp(b).metadata();eq([meta.width,meta.height,meta.format],[size.width,size.height,'jpeg']);
    }else assert(!frame.path);
    if(play)for(let j=k0;j<k;j++)activity.push(j);k0=k;
    if(next==='keys'||next==='route'){play=next==='route';changes.push([k,next,-1]);}
    if(next==='click')for(const e of ['mousedown','mouseup'])keys.push([e,0,true,k,s.offer]);
    if(label==='ready'){eq(s.offer,f.i);assert(s.prompt.includes(f.takes)&&s.print.length===1);}
    if(points[k]){
      near(distance(s.pose.slice(0,3),points[k].slice(0,3)),0);eq(s.pose.slice(3),points[k].slice(3));
      eq(!!s.hand,k<header.release||!on);
      if(s.hand){near(s.hand.at[0],s.pose[0]);near(s.hand.at[2],s.pose[2]);}
    }
  }
  eq(tr.inputs,activity);eq(tr.changes,changes);eq(tr.events.map(v=>v.slice(0,5)),keys);
  eq(tr.screens,['night']);eq(z.end,null);
  const get=x=>z.frames.find(q=>q.label===x).state,b=get('held'),a=get('first');
  for(const q of ['first','third','flight']){
    const s=get(q);eq([s.camera,s.projection,s.face],[b.camera,b.projection,b.face]);
  }
  const h=lab.routes.get(f.code).item.height,origin=imagePoint(b,h),first=imagePoint(a,h);
  const shift=distance(origin,first);
  if(!on)eq(shift,0);
  const fact={id,callbacks:tr.rules.length,floats,priorDrops:before.dropped,starts:matched,requests:z.requests.length,
     release:a.k,origin,first,shift,landing:header.landing,cue:sounds?header.hit:null,hash:sha(raw)};
  console.log('Browser release',JSON.stringify(fact));
  return fact;
}
try{
  const summary=[];
  for(const id of names){
    const p=route(id);
    if(op==='plan')continue;
    if(op==='live')await photograph(p);
    summary.push(await verify(p));
  }
  if(op!=='plan')console.log('Browser receipts SHA-256',digest(summary));
}finally{await lab.close();}
