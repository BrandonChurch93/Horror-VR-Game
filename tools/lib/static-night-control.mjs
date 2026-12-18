// R449: isolate the worker packaging decision, with neither a game build
// nor a sound bank. The fixtures send a string, not an audio buffer.
// node tools/lib/static-night-control.mjs GAME out/work/NEW_DIR
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {build,version} from 'vite';
import {checkout,sha} from './locker-night.mjs';
import {admit,media,mounts,serve,byName} from './static-night-package.mjs';

const [game,folder,...rest]=process.argv.slice(2);
assert(!rest.length&&dirname(resolve(folder))===resolve('out/work'));
const eq=assert.deepEqual,site=checkout(game);
const {default:config}=await site.load('vite.config.js');
const {launch}=await site.load('tools/lib/harness.mjs');
eq([version,config.base,config.build.target,config.build.assetsInlineLimit],['8.4.2','./','es2022',0]);
const bank=site.read('src/audio/bank.js').toString();
assert(bank.includes("inWorker(W = globalThis.Worker)")&&bank.includes("new W(new URL('./bank-worker.js', import.meta.url), { type: 'module' })"));
const test='branch verified';
const fixture=ctor=>({
  'index.html':'<!doctype html><link rel="icon" href="data:,"><script type="module" src="./main.js"></script>',
  'main.js':`function start(W = globalThis.Worker) {
    const w = new ${ctor}(new URL('./probe.js', import.meta.url), { type: 'module' });
    w.onmessage = e => { window.answer = e.data; w.terminate(); };
    w.onerror = () => { window.answer = 'error'; w.terminate(); };
  }
  start();`,
  'probe.js':"import { reply } from './word.js';\npostMessage(reply);",
  'word.js':"export const reply = '"+test+"';"
});
eq(fixture('W')['main.js'].replace('new W(', 'new Worker('),fixture('Worker')['main.js']);
mkdirSync(folder);

async function compile(ctor){
  const root=resolve(folder,ctor),f=fixture(ctor);
  mkdirSync(root);
  for(const [key,bytes] of Object.entries(f))writeFileSync(join(root,key),bytes,{flag:'wx'});
  const result=await build({configFile:false,root,base:config.base,publicDir:false,envFile:false,
    logLevel:'error',build:{...config.build,write:false,emptyOutDir:false,copyPublicDir:false}});
  const outputs=[result].flat().flatMap(x=>x.output);
  const files=new Map(outputs.map(o=>{
    const b=Buffer.from(o.type==='asset'?o.source:o.code),type=media(o.fileName);
    assert(type);return [o.fileName,{b,type,hash:sha(b)}];
  }));
  eq([files.size,outputs.length],[3,3]);
  const worker=[...files.keys()].filter(p=>/^assets\/probe-[\w-]+\.js$/.test(p));
  eq(worker.length,1);
  const source=files.get(worker[0]).b.toString(),plain=source===f['probe.js'];
  eq(plain,ctor==='W');eq(source.includes('./word.js'),plain);
  if(!plain)assert(source.includes(test));
  assert(!files.has('assets/word.js'));
  const inventory=[...files].map(([k,r])=>[k,r.b.length,r.hash]).sort(byName);
  return {files,worker:worker[0],plain,inventory};
}

async function probe(browser,ctor){
  const {files,worker,plain,inventory}=await compile(ctor);
  const mount=mounts[1],server=await serve(files,mount);
  const ctx=await browser.newContext({serviceWorkers:'block'});
  const refused=[];
  try {
    await ctx.route('**/*',route=>{
      const q=route.request(),denied=admit(q.url(),server.origin,mount,q.method());
      if(denied){refused.push(denied);return route.abort();}
      return route.continue();
    });
    const page=await ctx.newPage();
    await page.goto(server.url,{waitUntil:'load',timeout:20000});
    await page.waitForFunction(()=>typeof window.answer==='string',null,{timeout:20000});
    const answer=await page.evaluate(()=>window.answer);
    eq(answer,plain?'error':test);eq(refused,[]);
    const requests=server.requests.map(r=>[r.key,r.status,r.type]);
    const expected=inventory.map(([k])=>[k,200,media(k)]);
    if(plain)expected.push(['assets/word.js',404,'text/plain']);
    eq([...requests].sort(byName),expected.sort(byName));
    return {ctor,worker,plain,answer,inventory,requests};
  }finally{
    try {await ctx.close();}finally{await server.close();}
  }
}

const samples=[],browser=await launch();
try {
  for(const ctor of ['W','Worker'])samples.push(await probe(browser,ctor));
}finally{await browser.close();}
site.clean();
const data=JSON.stringify({vite:version,chromium:browser.version(),base:config.base,
  settings:config.build,synthetic:true,samples},null,2)+'\n';
writeFileSync(join(folder,'record.json'),data,{flag:'wx'});
for(const r of samples)console.log(r.ctor,'verbatim:',r.plain,'reply:',r.answer,JSON.stringify(r.requests));
console.log('Control SHA-256',sha(data));
