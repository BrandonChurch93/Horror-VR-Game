// QA 21, secondary finding during QA 17. This checks the accepted LOCAL
// distribution, not a live host. No game, seed, cue rendering or playback
// in the separate browser probe. Do not pass an HTTP 200 as a module test.
// node tools/lib/locker-assets.mjs GAME [--build|--probe] [--report NEW_FILE] [--strict]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve,posix} from 'node:path';
import {pathToFileURL} from 'node:url';
import {checkout,game,sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual;

export function inventory(site) {
  const pub=site.git('ls-tree','-r','--name-only','HEAD','public').split('\n').map(p=>p.slice(7));
  const built=fs.readdirSync(join(site.root,'dist/assets')).map(f=>'assets/'+f);
  const allowed=new Set(['',...built,...pub]);
  const [worker,...extra]=built.filter(f=>/^assets\/bank-worker-[-\w]+\.js$/.test(f));
  assert(worker&&!extra.length);
  const source=site.read('dist/'+worker), file=sha(source);
  eq(file,'7b8840d67d0a49ff2165dd13fa625ccfb79bf6734639e018312c637ca6200353');
  assert(source.equals(site.read('src/audio/bank-worker.js')));
  assert(site.read('dist/'+site.asset).includes(posix.basename(worker)));
  const imports=[...source.toString().matchAll(/^import .+? from ['"]([^'"]+)['"];/gm)].map(m=>m[1]);
  eq(imports,['./bank.js']);
  const dependency=posix.join(posix.dirname(worker),imports[0]);
  const present=allowed.has(dependency);
  eq(present,fs.existsSync(join(site.root,'dist',dependency)));
  eq(sha(site.read('src/audio/bank.js')),'6c9e5f65c15f5528d0f321c81461d1189e1492851d9500f8af294b0b26db1862');
  return {allowed,worker,file,dependency,present};
}

export function requests(files,assets) {
  const {allowed,worker,file,dependency,present}=assets;
  // Keep the missing import outside the allowlist. Report it even when
  // the page saw no console errors and no non-2xx responses.
  const missing=files.filter(f=>!allowed.has(f));
  eq(missing,present?[]:[dependency],'unresolved local assets');
  eq(files.filter(f=>[worker,dependency].includes(f)),[worker,dependency]);
  const manifest=digest([...files].sort());
  eq(manifest,'31e5a60c3a046ec267b3c72176650022d1a3a76fcd3c8935b0c420f4c1601997','local request multiset');
  return {manifest,worker,file,dependency,missing,packaged:missing.length===0};
}

// Exercise the real source's control flow, NOT its audio output. Give
// inWorker a counting receiver instead of a synthesizer. No Web Audio and
// no sample generation; the actual browser error is tested separately.
export async function dispatch(site) {
  const {makeBank}=await site.load('src/audio/bank.js');
  const rows=[];
  for(const kind of ['done','error','no worker']) {
    let starts=0,ended=0,fallbacks=0;
    class Signal {
      constructor(url,options) {
        eq(url.href,pathToFileURL(join(site.root,'src/audio/bank-worker.js')).href);
        eq(options,{type:'module'});
        starts++;
      }
      postMessage() {
        if(kind==='done')this.onmessage({data:{done:true}});
        else this.onerror();
        this.onerror(); // a second notification cannot request work twice
      }
      terminate(){ended++;}
    }
    const bank=makeBank();
    const count={all(){fallbacks++;return 'fallback';}};
    const result=await bank.inWorker.call(count,kind==='no worker'?null:Signal);
    const active=Number(kind!=='no worker');
    eq([starts,ended,fallbacks,result,bank.count()],
      [active,active,Number(kind!=='done'),kind==='done'?undefined:'fallback',0]);
    rows.push({kind,starts,ended,fallbacks});
  }
  return rows;
}

// Repeat the production compilation without touching dist. In this build
// the public tree is separate and simply copied. Check both sets of names.
async function rebuild(site,{worker,dependency,file}) {
  const cwd=process.cwd();
  try {
    const {build,version}=await import('vite');
    process.chdir(site.root); // vite.config.js reads the local short commit
    const result=await build({logLevel:'error',build:{write:false,copyPublicDir:false,emptyOutDir:false}});
    const files=(Array.isArray(result)?result:[result]).flatMap(r=>r.output).map(o=>{
      const bytes=Buffer.from(o.type==='asset'?o.source:o.code);
      return {name:o.fileName,bytes:bytes.length,sha:sha(bytes)};
    }).sort((a,b)=>a.name.localeCompare(b.name));
    eq(files.find(f=>f.name===worker)?.sha,file);
    eq(files.find(f=>f.name===site.asset)?.sha,sha(site.read('dist/'+site.asset)));
    const publicMatch=site.git('ls-tree','-r','--name-only','HEAD','--','public/'+dependency);
    const builtMatch=files.some(f=>f.name===dependency);
    for(const f of files)eq(sha(site.read('dist/'+f.name)),f.sha,f.name);
    return {version,files,publicMatch:!!publicMatch,builtMatch,dispatch:await dispatch(site)};
  } finally {process.chdir(cwd);}
}

// Load the two actual URLs on a fresh, empty page. A separate, local
// module worker returns a known value to rule out workers being disabled.
async function probe(site,{worker,dependency,file}) {
  const {ROOT,serve,launch}=await site.load('tools/lib/harness.mjs');
  eq(ROOT,site.root);
  const server=await serve({dist:true});
  let browser;
  try {
    const {url}=server;
    eq(new URL(url).hostname,'127.0.0.1');
    const paths=[worker,dependency],blocked=[],seen=[],responses=[];
    browser=await launch();
    const page=await browser.newPage({serviceWorkers:'block'});
    await page.context().route('**/*',route=>{
      const r=route.request(),href=r.url();
      if(href===url&&r.method()==='GET')
        return route.fulfill({contentType:'text/html',body:'<!doctype html><link rel="icon" href="data:,"><title>Module check</title>'});
      const path=paths.find(f=>href===url+f);
      if(path&&r.method()==='GET'){
        seen.push({path,accept:r.headers().accept??'*/*'});
        return route.continue();
      }
      blocked.push(href);
      return route.abort();
    });
    page.context().on('response',r=>{
      const path=paths.find(f=>r.url()===url+f);
      if(path)responses.push({path,status:r.status(),mime:r.headers()['content-type']});
    });
    await page.goto(url);
    const signals=await page.evaluate(async path=>{
      async function run(p) {
        return new Promise(resolve=>{
          const w=new Worker(p,{type:'module'});
          const stop=signal=>{clearTimeout(timer);w.terminate();resolve(signal);};
          const timer=setTimeout(()=>stop('timeout'),10000);
          w.addEventListener('error',e=>{e.preventDefault();stop('error');});
          w.addEventListener('message',e=>stop(e.data));
        });
      }
      const blob=URL.createObjectURL(new Blob(["postMessage('module ready')"],{type:'text/javascript'}));
      try {return {control:await run(blob),bank:await run(path)};}
      finally {URL.revokeObjectURL(blob);}
    },worker);
    eq(blocked,[]);
    eq(seen.map(q=>q.path),paths);
    eq(signals.control,'module ready');
    // Read the response bodies from the same preview using the browser's
    // Accept headers. No HTML fallback is mocked, and there is no redirect.
    const fetched=[];
    for(const {path,accept} of seen){
      const r=await fetch(url+path,{headers:{accept},redirect:'error'});
      const body=Buffer.from(await r.arrayBuffer());
      fetched.push({path,status:r.status,mime:r.headers.get('content-type'),bytes:body.length,
        hash:sha(body),sameAsIndex:body.equals(site.read('dist/index.html'))});
    }
    eq(fetched[0].hash,file);
    eq(fetched[0].status,200);
    assert(/javascript/i.test(fetched[0].mime));
    for(const r of responses) {
      const actual=fetched.find(f=>f.path===r.path);
      eq([r.status,r.mime],[actual.status,actual.mime]);
    }
    const moduleOK=fetched[1].status===200&&/javascript/i.test(fetched[1].mime)&&!fetched[1].sameAsIndex;
    if(!moduleOK)eq(signals.bank,'error');
    return {version:browser.version(),signals,seen,responses,fetched,moduleOK};
  } finally {
    await browser?.close();
    await server.close();
  }
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url) {
  const [dir,...args]=process.argv.slice(2);
  const live=args[0]==='--probe'&&args.shift(),compile=args[0]==='--build'&&args.shift();
  const strict=args.at(-1)==='--strict'&&args.pop();
  assert(!live||!compile,'compile and probe separately');
  assert(dir&&(!args.length||args.length===2&&args[0]==='--report'&&args[1]));
  const site=checkout(dir),assets=inventory(site);
  const {allowed,...summary}=assets;
  const compiled=compile?await rebuild(site,assets):null;
  if(compiled)eq(compiled.publicMatch||compiled.builtMatch,assets.present);
  const browser=live?await probe(site,assets):null;
  site.clean();
  const ok=assets.present&&(!browser||browser.moduleOK);
  const report=JSON.stringify({game,...summary,compiled,browser,ok},null,2)+'\n';
  if(args.length)fs.writeFileSync(args[1],report,{flag:'wx'});
  console.log(report.trimEnd());
  console.log('Module report SHA-256',sha(report));
  if(!ok){
    console.log('FAIL: unserved JS dependency of the compiled sound worker:',assets.dependency);
    if(strict)process.exitCode=2;
  }
}
