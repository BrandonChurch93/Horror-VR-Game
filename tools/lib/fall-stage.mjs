// R641. Stage one copy of the installed game and the two differing
// application files for the proposed change. The server allowlists
// each revision separately. Reuse the exact moving-eye replay programs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compile,compare,stock} from './fall-build.mjs';
import {game} from './fall-id.mjs';
import {plan,anchor} from './fall-live.mjs';
import {driver} from './van-xr-live.mjs';
import {receipt} from './service-build.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
export const routes=['probe','knock','miss'];
export const init=';{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}';
export function schedule(mode){
  assert(routes.includes(mode));const probe=mode==='probe';
  return plan(probe?'knock':mode,{only:probe?2477:null,perStep:true});
}
// Keep every full eye pair on the Volume. Return matched moving
// views, endpoints, a chase sequence and a smaller set of still controls.
export function returned(side,mode,k){
  if(mode==='probe')return true;
  if(mode==='miss')return [2461,2477,2497,2805].includes(k);
  return (k>=2460&&k<=2497)||[2554,2585,2805].includes(k)||side==='trial'&&
    [1313,2395,2458,2504,2584,2790,2865,2910].includes(k);
}
export function tests(){
  const cases={};
  for(const mode of routes){
    const {query,payload:{eye},commands,code,marks,rows,timeline}=schedule(mode);
    eq([query.tier,query.mode,query.sound,query.seed,eye],['quest','live',0,1,640]);
    const sides=mode==='probe'?['trial']:['base','trial'];
    cases[mode]={query,eye,commands,code,program:sha(code),marks,packets:rows.length,last:timeline.at(-1).k,
      take:Object.fromEntries(sides.map(side=>[side,marks.filter(k=>returned(side,mode,k))]))};
  }
  return {init,driver,cases};
}
export async function stage(base,trial,dest){
  for(const m of routes.slice(1))anchor(m,schedule(m));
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
