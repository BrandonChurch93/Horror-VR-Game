// R416. Test one already-built game at a time. Serve only its compiled bundle
// and its own public tree, including when the latter wasn't copied into dist.
// No game or renderer changes, no swapping files during a run.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import path from 'node:path';

export const hash=b=>createHash('sha256').update(b).digest('hex');
export async function fixture(where,tag,kind){
  assert(where && /^[a-zA-Z0-9-]+$/.test(tag??''));
  assert(['walk','jobs','hide','xr'].includes(kind));
  const root=path.resolve(where),dest=path.resolve('out/work/tablet-warning-'+tag);
  const file=f=>path.join(root,f),read=f=>fs.readFileSync(file(f)),json=f=>JSON.parse(read(f));
  const load=f=>import(pathToFileURL(file(f)).href);
  const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8'}).trim();
  const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
  assert.equal(ROOT,root);
  const tree=git('rev-parse','HEAD^{tree}'),rev=git('rev-parse','HEAD');
  const script=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)?.[1];
  assert(script);
  const bundle=hash(read('dist/'+script)),allowed=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n').map(s=>s.slice(7)));
  const report={rev,tree,script,bundle,kind,seed:1,network:[],payload:{},errors:[],complete:false};
  const save=()=>fs.writeFileSync(path.join(dest,'report.json'),JSON.stringify(report)+'\n');
  function clean(){
    assert.equal(git('rev-parse','HEAD'),rev);
    assert.equal(git('status','--porcelain','--','src','data','public','config','tools','index.html','vite.config.js','package.json','package-lock.json'),'');
    assert.equal(hash(read('dist/'+script)),bundle);
    for(const [key,digest] of Object.entries(report.payload))assert.equal(hash(read('public/'+key)),digest);
  }
  clean();fs.mkdirSync(dest);save();
  const site=await serve({dist:true});
  let session,browser,response;
  async function open(params,viewport,wrap=x=>x){
    assert(!browser);browser=await launch();
    const context=wrap({browser:{newPage:async opts=>{
      const p=await browser.newPage(opts);
      p.on('response',r=>{
        if(r.url()===site.url+script)response=r;
        if(r.status()>=400)report.network.push([r.url(),r.status()]);
      });
      p.on('requestfailed',r=>report.network.push([r.url(),r.failure()?.errorText]));
      await p.route('**/*',route=>{
        const req=route.request(),u=new URL(req.url()),key=decodeURIComponent(u.pathname).slice(1);
        if(req.method()!=='GET'||u.origin!==new URL(site.url).origin)return route.abort();
        if(!key||key.startsWith('assets/'))return route.continue();
        if(!allowed.has(key)||!fs.realpathSync(file('public/'+key)).startsWith(file('public')+path.sep))return route.abort();
        report.payload[key]??=hash(read('public/'+key));
        return route.fulfill({path:file('public/'+key)});
      });
      return p;
    }}});
    session=await openGame(context.browser,site.url,{mode:'live',seed:report.seed,...params},viewport);
    const {info,errors}=session;
    report.errors=errors;
    assert(response?.ok()&&hash(await response.body())===bundle,'unexpected entry point');
    assert.equal(info.commit,git('rev-parse','--short','HEAD')); assert.equal(info.tier,params.tier);
    assert(Object.keys(report.payload).length>0);
    console.log(kind,info.commit,params.tier,bundle);
    return session.page;
  }
  function photo(id,png,width,height){
    assert(/^[a-z0-9-]+$/.test(id));
    assert.deepEqual([png.toString('hex',0,8),png.readUInt32BE(16),png.readUInt32BE(20)],['89504e470d0a1a0a',width,height]);
    const name=id+'.png';
    fs.writeFileSync(path.join(dest,name),png,{flag:'wx'});
    return {name,digest:hash(png),width,height};
  }
  async function close(ok){
    try{
      await session?.page.close();clean();
      assert.deepEqual(report.network,[]);assert.deepEqual(report.errors,[]);
      report.complete=ok;
    }finally{
      save();await browser?.close();await site.close();
    }
  }
  return {open,report,load,read,json,photo,save,close};
}
