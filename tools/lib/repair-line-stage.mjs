// R639. Stage one copy of the installed game and the two differing
// application files for the proposed change. The server allowlists
// each revision separately. Reuse the exact moving-eye replay programs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compile,compare,stock} from './repair-line-build.mjs';
import {game} from './repair-line-id.mjs';
import {init,plan} from './repair-line-route.mjs';
import {driver} from './van-xr-live.mjs';
import {receipt} from './service-build.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
export const routes=['left','right','key','release','full'];
export async function tests(){
  const cases={};
  for(const mode of routes){
    const {query,eye,commands,code,prepare}=plan(mode);
    eq([query.tier,query.mode,query.sound],['quest','live',0]);
    let hand=null;
    if(prepare){
      // Encode the same XR test hand setup, click and entry wait. The
      // page exercises the actual controller and hand-grip code.
      const order=[];
      await prepare({
        evaluate(fn,args){order.push('hand');hand={fn:String(fn),args};},
        click(selector){order.push(selector);},
        waitForFunction(fn){order.push('enter');assert(String(fn).includes('state().presenting'));}
      });
      eq(order,['hand','#enter-vr','enter']);assert(hand.fn.includes('window.__fx'));
    }
    cases[mode]={query,eye,commands,code,program:sha(code),hand};
  }
  return {init,driver,cases};
}
export async function stage(base,trial,dest){
  const a=await compile(base,stock.game),b=await compile(trial,game);
  const matches=compare(a,b);
  eq(a.summary,JSON.parse(read(base+'.package')));eq(b.summary,JSON.parse(read(trial+'.package')));
  const pack={base:receipt(a),trial:receipt(b)};
  for(const r of Object.values(pack))eq(hash(r.rows),r.summary.manifest);
  dest=resolve(dest);eq(fs.realpathSync(dirname(dest)),dirname(dest));
  fs.mkdirSync(dest);const files=join(dest,'site');fs.mkdirSync(files);
  let count=0,size=0;
  function save(path,data,link){
    const out=join(dest,path);
    assert(!path.includes('..')&&/^[\w./-]+$/.test(path));
    fs.mkdirSync(dirname(out),{recursive:true});eq(fs.realpathSync(dirname(out)),dirname(out));
    if(link){
      eq(fs.realpathSync(link),resolve(link));assert(read(link).equals(data));fs.linkSync(link,out);
    }else fs.writeFileSync(out,data,{flag:'wx',flush:true});
    eq(fs.realpathSync(out),out);assert(read(out).equals(data));
    size+=data.length;count++;
  }
  for(const [key,f] of a.files){
    const fixed=key!=='index.html'&&!key.startsWith('assets/')&&!/^props\/(shield|mugs|gauntlet)\.glb$/.test(key);
    save('site/'+key,f.b,fixed?join(base,'public',key):null);
  }
  for(const key of [b.summary.asset,'index.html'])save('site/trial/'+key,b.files.get(key).b);
  eq(count,136);
  const write=(key,x)=>{const bytes=Buffer.from(JSON.stringify(x)+'\n');save(key,bytes);return sha(bytes);};
  const seal=write('site.json',pack),t=await tests(),program=write('tests.json',t);
  save('iwer.js',a.iwer);eq(sha(a.iwer),driver);
  a.site.clean();b.site.clean();
  console.log('Staged',matches,count,size);
  console.log('Stage seals',seal,program);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [base,trial,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await stage(base,trial,dest);
}
