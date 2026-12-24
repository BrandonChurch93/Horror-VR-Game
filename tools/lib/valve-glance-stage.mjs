// R645. Rebuild the unmodified installation in memory, validate every
// served byte, and pin the identical copy of that installation for T4.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {game} from './topple-id.mjs';
import {compile} from './topple-build.mjs';
import {receipt} from './service-build.mjs';
import {init,plans,schedule,driver} from './valve-glance-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {hash,sha} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {gzipSync} from 'node:zlib';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
export const manifest='81730239e43f58dcb8c8e73d3d8b999eaf743883b6986a7cea4f3284f3f9f83c';
function fresh(dest){
  dest=resolve(dest);eq(fs.realpathSync(dirname(dest)),resolve('out/work'));fs.mkdirSync(dest);
  return dest;
}
export async function current(root){
  const b=await compile(root,game);
  eq(b.summary,JSON.parse(read(root+'.package')));
  eq([b.summary.game,b.summary.files,b.summary.manifest,sha(b.iwer),hash(receipt(b).rows)],
    [game,135,manifest,driver,manifest]);
  return b;
}
export async function stage(root,dest,prior,build=current,control=null,programs=plans){
  const b=await build(root),site=receipt(b);
  eq(hash(site.rows),site.summary.manifest);
  dest=fresh(dest);
  const put=(name,buf,path)=>{
    const p=join(dest,name);fs.mkdirSync(dirname(p),{recursive:true});
    eq(fs.realpathSync(dirname(p)),dirname(p));assert(!fs.existsSync(p));
    if(path&&fs.existsSync(path)&&read(path).equals(buf)){
      eq(fs.realpathSync(path),resolve(path));fs.linkSync(path,p);
    }else{space(buf.length);fs.writeFileSync(p,buf,{flag:'wx'});}
    eq(fs.realpathSync(p),p);assert(read(p).equals(buf));
    return sha(buf);
  };
  for(const [k,f] of b.files){
    assert(!k.includes('..')&&/^[\w./-]+$/.test(k)&&!k.startsWith('/'));
    const prefix=k===site.summary.asset||k==='index.html'?'site/trial/':'site/';
    put('site/'+k,f.b,prior&&join(prior,prefix+k));
  }
  put('iwer.js',b.iwer,prior&&join(prior,'iwer.js'));
  const write=(k,v)=>put(k,Buffer.from(JSON.stringify(v)+'\n'),k==='tests.json'&&prior&&join(prior,k));
  const doc={game:site};
  if(control){
    // R648: two different index pages and entry chunks, one byte-identical
    // set of static files. Serve the two installations on separate visits.
    const prev=JSON.parse(read(join(prior,'site.json'))).game;
    eq(prev.summary,control);eq(hash(prev.rows),control.manifest);
    assert.notEqual(control.game,site.summary.game);
    const stable=s=>s.rows.filter(([k])=>k!=='index.html'&&k!==s.summary.asset);
    eq(stable(prev).length,133);eq(stable(prev),stable(site));
    for(const name of ['index.html',control.asset]){
      const f=join(prior,'site',name),row=prev.rows.find(([k])=>k===name);
      eq(put('site/old/'+name,read(f),f),row[2]);eq(read(f).length,row[1]);
    }
    doc.old=prev;
  }
  const a=write('site.json',doc),p=programs(!!control),c=write('tests.json',p);
  b.site.clean();
  console.log('Staged',site.summary.game,site.summary.manifest,Object.keys(p.cases).length,'visits');
  console.log('Stage seals',a,c);
}

// Match the software browser's controller readings, listener and valve
// progress against a rules replay before any managed submission. Not a
// substitute for the T4 readback. Only the moving views are saved here.
export async function compare(root,dest,args,build=current,plan=schedule,archive=null){
  const slot=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid (\d+); \d+xrGlance/.exec(slot)?.[1];assert(pid);process.kill(+pid,0);
  const b=await build(root),{files,site,iwer,summary}=b;dest=fresh(dest);
  const srv=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    for(const item of args){
      const [mode,...at]=item.split(':'),p=plan(mode,at.length?{marks:at.map(Number)}:{});
      const {eye,code,query,commands,program}=p;
      const failed=[],blocked=[],scripts=[];srv.requests.length=0;
      const ctx={newPage:async opts=>{
        const page=await browser.newPage({...opts,serviceWorkers:'block'});
        page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
        page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
        page.on('console',m=>{if(m.text().startsWith('Van XR')&&!m.text().startsWith('Van XR packet'))console.log(m.text());});
        page.on('pageerror',e=>console.error(String(e)));
        await page.addInitScript({content:iwer.toString()+'\n'+init});
        await page.route('**/*',r=>{
          const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
          if(!why)return r.continue();
          blocked.push([q.url(),why]);return r.abort();
        });
        await page.routeWebSocket('**/*',s=>{blocked.push('socket');return s.close();});
        return page;
      }};
      const {page,info,errors}=await openGame(ctx,srv.url,query,{width:2*eye,height:eye});
      eq([info.commit,info.seed,scripts.length],[summary.game.slice(0,7),p.watchRail?query.seed:666,1]);
      const script=sha(await scripts[0].body());eq(script,summary.js);
      const fault=new Promise((_,reject)=>{
        page.once('pageerror',reject);page.once('crash',()=>reject(Error('XR page crashed')));
      });
      console.log('Software',mode,info.gl.card,summary.manifest,program);
      const v=await Promise.race([page.evaluate(code),fault]);
      await page.close();
      console.log('Stop',v.stop,'phase',v.final.phase,'packets',v.log.length,'last',v.log.at(-1)?.game.steps);
      eq(v.stop,null);eq(v.shots.map(s=>s.step),p.marks);
      const rec={summary,script,version:browser.version(),card:info.gl.card,iwer:driver,query,eye,mode,commands,
        program,errors,failed,blocked,requests:[...srv.requests],...v};
      console.log('Network',network(rec,b));
      // A full-resolution software control needs all difference layers.
      // The archive must authenticate them before discarding their URLs.
      if(archive){await archive(rec,dest);continue;}
      const save=(key,buf)=>{space(buf.length);fs.writeFileSync(join(dest,mode+'-'+key),buf,{flag:'wx'});};
      for(const s of v.shots){
        const q=v.log[s.index];
        console.log('Eyes',s.step,q.message,q.tell?.set,q.grasp?.held,s.draw.drawn,s.draw.prompt,s.frames.map(f=>f.copy??'-').join(' '));
        for(const f of s.frames){
          if(f.url){
            const bytes=Buffer.from(f.url.split(',')[1],'base64');f.png=sha(bytes);
            if(f.mode==='live')save((s.step+(s.age??0))+'.png',bytes);
          }
          delete f.url;
        }
      }
      const zip=gzipSync(JSON.stringify(rec)+'\n');save('visit.json.gz',zip);
      console.log('Recorded',sha(zip),v.cameras.length,'feeds',v.beats.length,'rules');
    }
  }finally{await browser?.close();await srv.close();site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,dest,...args]=process.argv.slice(2);
  if(op==='stage')await stage(root,dest,...args);
  else{eq(op,'compare');await compare(root,dest,args);}
}
