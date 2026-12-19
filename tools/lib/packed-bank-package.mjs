// R449. Audit the two named production directories, not a Vite server.
// node tools/lib/packed-bank-package.mjs BEFORE AFTER NEW_REPORT
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,digest} from './locker-night.mjs';
import {dispatch} from './locker-assets.mjs';
import {inspectBuild,measured,packed} from './comfort-release.mjs';
import {resources,checkLinks,mounts,serve,worker,missing,byName} from './static-night-package.mjs';
import {bundled} from './packed-bank-observe.mjs';

const eq=assert.deepEqual;
export function graph(p,revision){
  const {site,summary,files,list}=p,old=revision===measured;
  assert(old||revision===packed);
  eq([summary.game,summary.tree,site.asset,summary.manifest,list.length],
    [revision.game,revision.tree,revision.asset,revision.manifest,revision.files]);
  const refs=[],pub=new Map(site.git('ls-tree','-rz','HEAD','public').split('\0').filter(Boolean).map(s=>{
    const [info,f]=s.split('\t');assert(info.startsWith('100644 blob ')&&f.startsWith('public/'));
    return [f.slice(7),info.slice(12)];
  }));
  const tracked=[];
  for(const [k,n,h,type] of list){
    const {b}=files.get(k);eq([b.length,sha(b),files.get(k).type],[n,h,type]);
    if(pub.has(k)){
      eq(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),pub.get(k),k);
      tracked.push([k,n,h]);
    }
    refs.push(...resources(k,b));
  }
  const publicBytes=tracked.reduce((sum,t)=>sum+t[1],0);
  eq([pub.size,tracked.length,publicBytes,digest(tracked.toSorted(byName))],
    [124,124,65466743,'aff506639e9458f6b3402316fce4491e2cf2f582d8722924956d0735e1bf9833']);
  const {edges,faults}=checkLinks(refs,files);
  const module=old?worker:bundled,asset=files.get(module);
  eq(list.filter(([k])=>k.endsWith('.js')).map(t=>t[0]),[module,site.asset]);
  eq([asset.type,asset.b.length,asset.hash],['text/javascript',...(old?
    [632,'7b8840d67d0a49ff2165dd13fa625ccfb79bf6734639e018312c637ca6200353']:
    [43620,'3fdd500f631b5b37a67c8bcfa364cf563a5f2915033a0d8e2c7a2fb56d346c9a'])]);
  assert(!files.has(missing));
  const bad=[{from:worker,kind:'module',spec:'./bank.js',path:missing,problem:'missing'}];
  eq(faults,old?bad:[]);
  eq(edges.filter(e=>e.from===module),faults);
  eq(edges.filter(e=>e.path===module).map(e=>[e.from,e.kind,e.problem]),[[site.asset,'URL',null]]);
  eq(edges.filter(e=>e.path===site.asset).map(e=>[e.from,e.kind,e.problem]),[['index.html','HTML',null]]);
  eq(edges.length,old?6:5);
  const total=list.reduce((sum,t)=>sum+t[1],0);
  return {...summary,publicBytes,publicCount:pub.size,total,module,edges,faults};
}

async function bodies(p,mount){
  const {files,site,list}=p;
  const host=await serve(files,mount);
  try{
    const rows=[];
    for(const [k,n,h,type] of list){
      const r=await fetch(host.url+k,{redirect:'error'});
      eq([r.status,r.headers.get('content-type'),+r.headers.get('content-length'),r.headers.get('x-content-type-options')],
        [200,type,n,'nosniff'],k);
      const b=Buffer.from(await r.arrayBuffer());
      assert(files.get(k).b.equals(b),k);eq(sha(b),h);
      rows.push([k,b.length,sha(b),type]);
    }
    const home=await fetch(host.url,{redirect:'error'});
    eq([home.status,home.headers.get('content-type'),sha(Buffer.from(await home.arrayBuffer()))],
      [200,'text/html',files.get('index.html').hash]);
    const controls=[missing,'data/dist.u16','tex/grime/grime_2k.jpg'].map(k=>mount+k);
    if(mount!=='/')controls.push('/'+site.asset);
    for(const key of controls){
      const r=await fetch(host.origin+key,{redirect:'error'});
      eq([r.status,r.headers.get('content-type'),(await r.arrayBuffer()).byteLength],[404,'text/plain',0]);
    }
    eq(host.requests.length,list.length+1+controls.length);
    eq(digest(rows),p.summary.manifest);
    return {mount,verified:rows.length,manifest:digest(rows),directory:true,notFound:controls};
  }finally{await host.close();}
}

// Exercise the actual public constructor seam, including events raised twice.
// No generation, network, AudioContext or replacement of a stored sample.
async function injected(p){
  const {makeBank}=await p.site.load('src/audio/bank.js');
  const {N}=await p.site.load('src/audio/numbers.js');
  const rows=await dispatch(p.site);
  for(const kind of ['throws','double','partial']){
    const bank=makeBank(N.seed+1),name=bank.names.at(-1),cue={tag:'sentinel'};
    let calls=0,posts=0,ends=0,fallbacks=0,completions=0;
    class TestWorker{
      constructor(url,opts){
        calls++;
        // Record these before asserting outside the constructor: a thrown
        // assertion here would be caught as a worker refusal by the game.
        observed.push([url.href,opts.type]);
        if(kind==='throws')throw Error('deliberate');
      }
      postMessage(data){
        posts++;eq(data,{seed:N.seed+1});
        if(kind==='partial')this.onmessage({data:{name,cue}});
        else this.onmessage({data:{done:true}});
        this.onerror();this.onerror();this.onmessage({data:{done:true}});
      }
      terminate(){ends++;}
    }
    const observed=[];
    bank.all=async()=>{fallbacks++;};
    await bank.inWorker(TestWorker).then(()=>completions++);
    const created=Number(kind!=='throws'),partial=kind==='partial';
    eq(observed,[[pathToFileURL(p.site.root+'/src/audio/bank-worker.js').href,'module']]);
    eq([calls,posts,ends,fallbacks,completions,bank.count()],
      [1,created,created,Number(kind!=='double'),1,Number(partial)]);
    if(partial)assert.equal(bank.get(name),cue);
    rows.push({kind,calls,posts,ends,fallbacks,completions});
  }
  return rows;
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [before,after,dest,...extra]=process.argv.slice(2);assert(dest&&!extra.length);
  const a=inspectBuild(before),b=inspectBuild(after),rows=[];
  const old=graph(a,measured),current=graph(b,packed);
  const shared=a.list.filter(([key])=>!['index.html',measured.asset,worker].includes(key));
  eq(shared,b.list.filter(([key])=>!['index.html',packed.asset,bundled].includes(key)));
  eq(shared.length,127);
  for(const [p,summary] of [[a,old],[b,current]]){
    const checks=[];
    for(const mount of mounts)checks.push(await bodies(p,mount));
    const seam=await injected(p);
    p.site.clean();
    rows.push({summary,checks,seam});
    console.log(summary.game,summary.total,'bytes;',summary.faults.length,'missing;',
      checks.map(c=>c.verified),'files and directory index;',seam.length,'injection checks');
  }
  eq(rows[0].seam,rows[1].seam);
  const data=Buffer.from(JSON.stringify({shared:shared.length,rows})+'\n');
  writeFileSync(dest,data,{flag:'wx'});
  console.log('Strict HTTP package comparison',sha(data));
}
