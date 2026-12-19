// QA 8: the native buffer starts, separate from Listener events. Drive
// the pinned audio code with actual step lists, not invented "knocks".
// No offline render, no exported audio and no changes to the game.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {homedir} from 'node:os';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright-core';
import {sha,digest} from './locker-night.mjs';
import {serve,admit,media} from './static-night-package.mjs';
import {lab,name,plan,calibrate} from './noise-route.mjs';
import {paired} from './noise-hearing.mjs';
import {packed,rung} from './comfort-release.mjs';
const eq=assert.deepEqual;
// The earlier recording still uses the strict original-package reader.
// Do not accept arbitrary directories or build identifiers in the new path.
export const installed=pin=>[packed,rung].find(v=>v.game===pin.game)??null;
export const chrome=process.env.CHROME||join(homedir(),'.cache/ms-playwright/chromium-1255/chrome-linux64/chrome');
export const flags=['--hide-scrollbars','--mute-audio','--disable-background-timer-throttling',
  '--disable-renderer-backgrounding','--disable-gpu-shader-disk-cache','--disk-cache-size=1','--media-cache-size=1'];

// In Chromium. Call the real start/stop first, observe successes only.
// A voice is not a buffer: two independent sources can use the same PCM.
export function tap(){
  const native=AudioBufferSourceNode.prototype,begin=native.start,end=native.stop;
  const buffers=new Map(),sources=new Map(),starts=[],stops=[];
  const tap=window.__tap={starts,stops,step:-1,names:null,watch:null};
  const fingerprint=async b=>{
    const samples=[];
    for(let i=0;i<b.numberOfChannels;i++){
      const ch=b.getChannelData(i).slice();let peak=0;
      for(const v of ch)peak=Math.max(peak,Math.abs(v));
      const hash=await crypto.subtle.digest('SHA-256',ch);
      samples.push({peak,hash:[...new Uint8Array(hash)].map(v=>v.toString(16).padStart(2,'0')).join('')});
    }
    return {n:b.length,rate:b.sampleRate,gain:b.gain,samples};
  };
  native.start=function(...args){
    const value=begin.apply(this,args),b=this.buffer;
    if(!b)return value;
    const cue=tap.names?.get(b.cue)??null;
    if(tap.names&&!cue||tap.watch&&!tap.watch.includes(b.length))return value;
    if(!buffers.has(b))buffers.set(b,{id:buffers.size,pcm:fingerprint(b)});
    const id=starts.length;
    const row={id,buffer:buffers.get(b).id,cue,step:tap.step,args,loop:this.loop,rate:this.playbackRate.value,
      state:this.context.state,now:this.context.currentTime};
    starts.push(row);sources.set(this,id);
    this.addEventListener('ended',()=>{row.ended=this.context.currentTime;},{once:true});
    return value;
  };
  native.stop=function(...args){
    const value=end.apply(this,args);
    if(sources.has(this))stops.push({id:sources.get(this),args,step:tap.step});
    return value;
  };
  tap.result=async()=>({
    starts,stops,buffers:await Promise.all([...buffers.values()].map(q=>q.pcm))
  });
}

export function expected(f,on){
  if(!on)return {};
  if(f.code==='N8')return {'lure.N8':1,'lure.N8.start':1};
  if(f.code==='N27')return {'lure.N27.start':1};
  return {[(f.how==='throw'?'land.':'knock.')+f.code]:1};
}
export const relevant=o=>Object.fromEntries(Object.entries(o).filter(([k])=>/^(knock|land|lure)\./.test(k)));
export function mapped(sounds){
  return sounds.filter(v=>v.thing||v.what==='lure');
}
export function checkPCM(p){
  assert(p.n>0&&p.gain>0&&Number.isFinite(p.rate)&&p.samples.length>0);
  for(const ch of p.samples)assert(ch.peak>0&&Number.isFinite(ch.peak)&&/^[0-9a-f]{64}$/.test(ch.hash));
}

// Real steps for both twins on the saved patrol window. For the lures
// retain the first step after shutoff as well. The continuous-loop test
// is on the game's quarter-second clock, not on a hurried browser clock.
function feed(m,row,on){
  const {f,window}=row,r=plan(m,f),cal=calibrate(m,r);eq(cal,row.cal);
  const t=paired(m,r,cal,window,on,false),{n,b,s}=t,frames=[];
  const dt=m.data.rules.dt;
  const duration=m.data.rules.hand.lure[f.code]??0;
  const target=duration/dt;
  for(let j=0;j<=target;j++){
    if(j)t.wait(m.period);
    eq(n.t,window.time+j*dt);
    const {player,lit,effects,doors}=s.state();
    const cues=mapped(s.sounds);
    if(!j)eq(cues,on?row.route.cues:[]);
    else eq(cues,on&&j<target?row.route.cues.filter(v=>v.what==='lure'):[]);
    const spots=n.sounds.filter(q=>q.what==='lure');
    eq(spots.length,on&&j<target?1:0);
    if(spots.length)eq(spots,[row.cal.event]);
    frames.push({list:s.sounds,n:n.step,when:dt*(j+1),listener:{x:b.x,z:b.z,yaw:b.yaw},
      state:{player,lit,effects,doors,phase:'night'}});
  }
  return {id:name(f),on,frames};
}

async function browserTest({map,rules,inputs}){
  const {makeSound}=await import('/src/audio/core.js');
  const {makeBank}=await import('/src/audio/bank.js');
  const bank=makeBank(),t=window.__tap;
  t.names=new Map(bank.names.filter(n=>/^(knock|land|lure)\./.test(n)).map(n=>[bank.get(n),n]));
  const results=[];
  for(const {id,on,frames,placement=false} of inputs){
    const ctx=new OfflineAudioContext(2,1,bank.rate);
    const core=makeSound(ctx,{map,rules,bank,beds:!placement});
    // Dedicated order trials only. A single stationary ear; no environmental
    // beds or other moving voices. Observe each actual spatial calculation.
    const points=[];
    if(placement){
      const hear=core.places.hear;
      core.places.hear=function(ear,x,z,shut){
        const value=hear.call(this,ear,x,z,shut);
        points.push([t.step,x,z]);return value;
      };
    }
    const first=t.starts.length,loop=[];
    for(const frame of frames){
      t.step=frame.n;core.step(frame.list,frame);
      if(core.facts().loops.includes('lure N8'))loop.push(frame.n);
    }
    const {played,missing,dropped,unknown}=core.facts();
    results.push({id,on,first,last:t.starts.length,played,missing,dropped,unknown,loop});
    if(placement)results.at(-1).points=points;
    // Intentionally never call startRendering(). This check is of the
    // schedule, not of loudness, the mix or what comes out of a headset.
  }
  return {results,...await t.result()};
}
export async function probe(m,inputs){
  const files=new Map();
  const add=(p,b)=>files.set(p,{b,hash:sha(b),type:media(p)});
  add('index.html',Buffer.from('<!doctype html><link rel="icon" href="data:,"><title>Museum QA</title>'));
  const mods=['core','synth','bank','engine','place','numbers','wav','table',
    'cues/player','cues/rooms','cues/world','cues/music','cues/creatures'];
  if(installed(m.pin))mods.push('bank-make');
  for(const p of ['src/core/random.js',...mods.map(k=>'src/audio/'+k+'.js')])add(p,m.pkg.site.read(p));
  const server=await serve(files,'/'),errors=[];let browser;
  try{
    browser=await chromium.launch({headless:true,executablePath:chrome,args:flags});
    const page=await browser.newPage({serviceWorkers:'block'});
    await page.route('**/*',route=>{
      const r=route.request(),why=admit(r.url(),server.origin,'/',r.method());
      if(why){errors.push(why);return route.abort('blockedbyclient');}return route.continue();
    });
    page.on('pageerror',e=>errors.push(String(e)));
    await page.addInitScript(tap);
    await page.goto(server.url);
    const {map,rules}=m.data,a=await page.evaluate(browserTest,{map,rules,inputs});
    eq(errors,[]);eq(server.requests.filter(r=>r.status!==200),[]);
    eq([...new Set(server.requests.map(v=>v.key))].sort(),[...files.keys()].sort());
    return {version:browser.version(),requests:server.requests,...a};
  }finally{await browser?.close();await server.close();}
}
export async function speakers(dir,pairs){
  const bytes=readFileSync(pairs),saved=JSON.parse(bytes),m=await lab(dir,installed(saved.pin));
  eq(saved.pin,m.pin);eq(saved.rows.map(r=>r.f),m.cases);
  const inputs=saved.rows.flatMap(r=>[feed(m,r,true),feed(m,r,false)]);
  const {results,buffers,starts,stops,...meta}=await probe(m,inputs);
  eq(results.length,inputs.length);for(const b of buffers)checkPCM(b);
  const faults=[],index={},rows=[];
  for(const [j,a] of results.entries()){
    const {id,on,frames}=inputs[j],f=saved.rows[Math.floor(j/2)].f;
    eq([id,on],[a.id,a.on]);eq([a.missing,a.unknown,a.dropped],[[],[],0]);
    const played=relevant(a.played),native={},hits=starts.slice(a.first,a.last);
    for(const h of hits){
      native[h.cue]=(native[h.cue]??0)+1;
      eq([h.state,h.args[0],h.step,h.rate,h.loop],['suspended',frames[0].when,frames[0].n,1,h.cue==='lure.N8']);
      const pcm=buffers[h.buffer];if(index[h.cue])eq(index[h.cue],pcm);
      index[h.cue]=pcm;
    }
    eq(native,played);
    eq(a.loop,on&&f.code==='N8'?frames.slice(0,-1).map(z=>z.n):[]);
    const want=expected(f,on),ok=digest(played)===digest(want);
    if(!ok)faults.push({id,on,played,want});
    if(on)console.log(id,JSON.stringify(native),'loop steps',a.loop.length,ok?'OK':'FAIL');
    rows.push({id,on,first:a.first,last:a.last,steps:frames.length,frames:digest(frames),loop:a.loop,played,want,ok});
  }
  const radio=starts.filter(v=>v.cue==='lure.N8');
  eq(radio.length,1);eq(stops.length,1);eq(stops[0].id,radio[0].id);
  eq((stops[0].step-radio[0].step)*m.data.rules.dt,m.data.rules.hand.lure.N8);
  eq(rows.filter(r=>!r.on&&!r.ok),[]);
  m.pkg.site.clean();
  console.log('paired schedules',rows.length,'native maker starts',starts.length,'named buffers',Object.keys(index).length,
    'radio stopped',stops,'faults',JSON.stringify(faults));
  return {pin:m.pin,pairs:sha(bytes),...meta,index,rows,starts,stops,faults};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,pairs,file,op]=process.argv.slice(2);eq(dirname(resolve(file)),resolve('out/work'));
  assert(['run','check','strict'].includes(op));
  const result=await speakers(dir,pairs);
  if(op==='check')eq(result,JSON.parse(readFileSync(file)));
  else writeFileSync(file,JSON.stringify(result)+'\n',{flag:'wx'});
  if(op==='strict')eq(result.faults,[]);
}
