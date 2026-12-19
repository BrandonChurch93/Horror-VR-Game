// QA 21 / R449. Isolate the actual bank and worker, not a full game build.
// Use only the injected Worker seam. No source transformation of a game file,
// sound playback, stored PCM or HTTP listener outside the local machine.
// node tools/lib/static-bank.mjs GAME NEW_RECORD
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {build,version} from 'vite';
import {game,sha,digest} from './locker-night.mjs';
import {inspect,media,admit,serve,byName,worker,missing,mounts} from './static-night-package.mjs';
import {validateBank} from './static-bank-read.mjs';

const eq=assert.deepEqual,[dir,output,...other]=process.argv.slice(2);
assert(!other.length&&dirname(resolve(output))===resolve('out/work'));
const {site,files:original,summary}=inspect(dir);
const {default:config}=await site.load('vite.config.js');
const {launch}=await site.load('tools/lib/harness.mjs');
const {makeBank}=await site.load('src/audio/bank.js'),{N}=await site.load('src/audio/numbers.js');
eq([version,config.base,config.build.target,config.build.assetsInlineLimit],['8.4.2','./','es2022',0]);
assert(site.read('src/audio/bank.js').toString().includes("new W(new URL('./bank-worker.js', import.meta.url), { type: 'module' })"));
assert(original.get(worker).b.equals(site.read('src/audio/bank-worker.js'))&&!original.has(missing));

// One extra, virtual test entry. Vite resolves the worker graph from the
// accepted tree itself. Keeping the real bank unchanged tests inWorker(W)
// with the ordinary URL, an injected bundled instance and failure controls.
const entry=join(site.root,'qa21-test.js');
const moduleText=[
  "import {makeBank} from './src/audio/bank.js';",
  "window.trial={makeBank,packaged:()=>new Worker(new URL('./src/audio/bank-worker.js',import.meta.url),{type:'module'})};"
].join('\n');
const result=await build({
  configFile:false,base:config.base,root:site.root,publicDir:false,envFile:false,logLevel:'error',
  plugins:[{name:'isolated-bank-entry',enforce:'pre',
    resolveId(id){if(id===entry)return id;},load(id){if(id===entry)return moduleText;}}],
  build:{...config.build,write:false,emptyOutDir:false,copyPublicDir:false,
    rolldownOptions:{input:entry}}
});
const files=new Map(),emitted=[result].flat().flatMap(r=>r.output);
const entries=emitted.filter(o=>o.isEntry);
eq(entries.length,1);
function add(name,b){
  const type=media(name);
  assert(type&&!files.has(name)&&!name.includes('..')&&!name.startsWith('/'));
  files.set(name,{b,type,hash:sha(b)});
}
for(const o of emitted)add(o.fileName,Buffer.from(o.type==='asset'?o.source:o.code));
add('index.html',Buffer.from('<!doctype html><link rel="icon" href="data:,"><script type="module" src="./'+entries[0].fileName+'"></script>'));
const inventory=[...files].map(([k,r])=>[k,r.b.length,r.hash]).sort(byName);
const raw=inventory.filter(([,n,h])=>h===original.get(worker).hash);
eq(raw.length,1);
assert(!files.has(missing));
const paths=inventory.filter(([k])=>/^assets\/bank-worker-[\w-]+\.js$/.test(k));
eq(paths.length,2);
const built=paths.find(a=>a[0]!==raw[0][0])[0];
console.log('Fixture only:',inventory.map(([name,len])=>[name,len]));
const evidence={kind:'isolated-bank',game,manifest:summary.manifest,version,base:config.base,
  entry:entries[0].fileName,unbundled:raw[0][0],bundled:built,fixture:digest(moduleText),inventory,
  seed:N.seed,names:makeBank().names,visits:[]};

// This function runs on an otherwise empty page. Fingerprint actual payloads
// *before* any get() could make a missing cue. Recheck through the public
// getter and ensure nothing else was created by inspecting the results.
async function exercise({mode,seed}){
  const b=window.trial.makeBank(seed),rows=[],puts=[],received=new Map();
  const events={calls:0,starts:[],errors:0,replies:[],terminations:0,all:0,finished:0,late:0};
  const all=b.all,put=b.put;
  b.all=function(...args){events.all++;return all.apply(this,args);};
  b.put=function(name,cue){
    if(received.has(name)||!cue)throw Error('duplicate or missing cue');
    puts.push(name);received.set(name,cue);return put.call(this,name,cue);
  };
  function Witness(url,options){
    events.calls++;
    if(options.type!=='module')throw Error('worker type');
    if(mode==='throws')throw Error('simulated construction failure');
    const w=mode==='raw'?new Worker(url,options):window.trial.packaged();
    w.addEventListener('message',e=>{
      if(events.finished)events.late++;
      events.replies.push(e.data.done===true?'#done':e.data.name);
    });
    w.addEventListener('error',()=>events.errors++);
    const start=w.postMessage.bind(w),end=w.terminate.bind(w);
    w.postMessage=o=>{events.starts.push(o);return start(o);};
    w.terminate=()=>{events.terminations++;return end();};
    return w;
  }
  await Promise.race([b.inWorker(mode==='absent'?null:Witness).then(()=>events.finished++),
    new Promise((_,fail)=>setTimeout(()=>fail(Error('bank did not finish')),60000))]);
  const ready=b.count();
  if(ready!==b.names.length)throw Error('bank incomplete at resolution');
  const hex=a=>Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,'0')).join('');
  for(const name of b.names){
    const cue=b.get(name);
    if(mode==='bundled'&&received.get(name)!==cue)throw Error('not the worker object');
    const channels=[];
    for(const a of cue.ch){
      if(!(a instanceof Float32Array)||!a.length||!a.every(Number.isFinite))throw Error('invalid channel');
      channels.push([a.length,hex(await crypto.subtle.digest('SHA-256',a))]);
    }
    rows.push([name,cue.loop,cue.gain,cue.seconds,channels]);
  }
  return {rate:b.rate,ready,after:b.count(),events,puts,rows};
}

const browser=await launch();
try{
  evidence.chromium=browser.version();
  for(const [mount,mode] of [[mounts[0],'bundled'],[mounts[1],'bundled'],[mounts[1],'raw'],
      [mounts[1],'absent'],[mounts[1],'throws']]){
    const server=await serve(files,mount);
    const ctx=await browser.newContext({serviceWorkers:'block'}),blocked=[],errors=[],consoleErrors=[];
    try{
      await ctx.route('**/*',route=>{
        const r=route.request(),why=admit(r.url(),server.origin,mount,r.method());
        if(why){blocked.push(why);return route.abort();}
        return route.continue();
      });
      await ctx.routeWebSocket('**/*',async socket=>{blocked.push('socket');await socket.close();});
      const page=await ctx.newPage();
      page.on('pageerror',e=>errors.push(e.message.slice(0,120)));
      page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text().slice(0,120));});
      const res=await page.goto(server.url,{waitUntil:'load',timeout:30000});
      eq(res.status(),200);
      await page.waitForFunction(()=>typeof window.trial?.makeBank==='function',null,{timeout:10000});
      const record=await page.evaluate(exercise,{mode,seed:N.seed});
      const requests=server.requests.map(r=>[r.key,r.status,r.type,r.n,r.hash,r.dest]);
      evidence.visits.push({mode,mount,blocked,errors,consoleErrors,requests,...record});
      console.log(mount,mode,'ready',record.ready,'replies',record.events.replies.length,
        'fallback',record.events.all,'worker errors',record.events.errors,'requests',requests.map(t=>t[1]));
    }finally{
      try{await ctx.close();}finally{await server.close();}
    }
  }
}finally{await browser.close();site.clean();}
const bytes=Buffer.from(JSON.stringify(evidence));
writeFileSync(output,bytes,{flag:'wx'});
console.log('Bank controls SHA-256',sha(bytes));
console.log(validateBank(evidence));
