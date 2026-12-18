// QA 4. Independently identify the warning layers, sting, wake and scream
// by their channel bytes in this version of Chromium. No sound routing,
// audio context, recording, export or external service on this page.
// node tools/lib/wake-bank.mjs GAME --write|--verify FILE
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright-core';
import {checkout,game,js,sha,digest} from './locker-night.mjs';
import {serve,admit,media} from './static-night-package.mjs';
import {flags,chrome,checkPCM} from './noise-speakers.mjs';

const eq=assert.deepEqual;
export const layers=who=>[0,1,2].map(i=>'music.'+who+'.'+i);
export const keys=who=>[...layers(who),'sting.'+who,'creature.'+who+'.wake','creature.'+who+'.scream'];

async function identify(names){
  const {makeBank}=await import('/src/audio/bank.js');
  const bank=makeBank(),index={};
  for(const name of names){
    const b=bank.get(name),samples=[];
    for(const ch of b.ch){
      const hash=await crypto.subtle.digest('SHA-256',ch);
      let peak=0;for(const v of ch)peak=Math.max(peak,Math.abs(v));
      samples.push({peak,hash:[...new Uint8Array(hash)].map(v=>v.toString(16).padStart(2,'0')).join('')});
    }
    index[name]={n:b.ch[0].length,rate:bank.rate,gain:b.gain,samples};
  }
  return index;
}

async function index(dir){
  const site=checkout(dir),files=new Map(),errors=[];
  const add=(name,b)=>files.set(name,{b,hash:sha(b),type:media(name)});
  add('index.html',Buffer.from('<!doctype html><link rel="icon" href="data:,"><title>Night sounds</title>'));
  const parts=['bank','synth','numbers','wav','cues/player','cues/rooms','cues/world','cues/music','cues/creatures'];
  for(const name of ['src/core/random.js',...parts.map(v=>'src/audio/'+v+'.js')])add(name,site.read(name));
  const srv=await serve(files,'/');let browser;
  try{
    browser=await chromium.launch({headless:true,executablePath:chrome,args:flags});
    const page=await browser.newPage({serviceWorkers:'block'});
    await page.route('**/*',route=>{
      const r=route.request(),why=admit(r.url(),srv.origin,'/',r.method());
      if(why){errors.push(why);return route.abort('blockedbyclient');}return route.continue();
    });
    page.on('pageerror',e=>errors.push(String(e)));
    await page.goto(srv.url);
    const cast=JSON.parse(site.read('data/map.json')).creatures.map(c=>c.id);
    const cues=cast.flatMap(keys),pcm=await page.evaluate(identify,cues);
    eq(errors,[]);eq(Object.keys(pcm),cues);
    eq(srv.requests.map(q=>q.key).sort(),[...files.keys()].sort());
    for(const q of srv.requests)eq([q.status,q.method,q.hash],[200,'GET',files.get(q.key).hash]);
    for(const p of Object.values(pcm))checkPCM(p);
    eq(new Set(Object.values(pcm).map(p=>digest(p.samples))).size,cues.length);
    site.clean();
    return {game,js,version:browser.version(),files:Object.fromEntries([...files].map(([k,v])=>[k,v.hash])),pcm};
  }finally{await browser?.close();await srv.close();}
}
if(import.meta.url===pathToFileURL(resolve(process.argv[1]??'.')).href){
  const [dir,op,path]=process.argv.slice(2);
  assert(['--write','--verify'].includes(op));eq(dirname(resolve(path)),resolve('out/work'));
  const data=await index(dir),b=Buffer.from(JSON.stringify(data)+'\n');
  if(op==='--write')write(path,b,{flag:'wx'});
  assert(read(path).equals(b));
  console.log(data.version,Object.keys(data.files).length,'inputs',Object.keys(data.pcm).length,'different cues',sha(b));
}
