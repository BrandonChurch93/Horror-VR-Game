// R643. Stage one copy of the installed game and the two differing
// application files for the proposed change. The server allowlists
// each revision separately. Reuse the exact moving-eye replay programs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compile,compare,stock} from './pass-build.mjs';
import {game} from './pass-id.mjs';
import {schedule,routes,observeScene} from './pass-live.mjs';
export {schedule,routes};
import {driver} from './van-xr-live.mjs';
import {receipt} from './service-build.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
export const init=';{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}';
// Retain both exposures of every measured pair on the Volume. Return
// the normal and masked views at the closest approaches, plus the grip,
// different onset of the search, views of the lunge and a hiding control.
export function returned(side,mode,k,index=0){
  if(mode==='probe')return true;
  if(mode==='aisle')return [2775,3000,3061,3375].includes(k);
  if(mode==='down')return [3061,3375].includes(k);
  if(mode==='level')return [3061].includes(k);
  if(mode==='hide')return side==='trial'&&[2671,3061].includes(k);
  if(mode==='back')return side==='trial'&&[3015,3016,3028,3052].includes(k);
  return false;
}
export function tests(){
  const cases={};
  for(const mode of routes){
    const {query,payload:{eye},commands,code,marks,rows,timeline,last,caught,inspect}=schedule(mode);
    eq([query.tier,query.mode,query.sound,query.seed,eye],['quest','live',0,27,640]);
    const sides=mode==='probe'?['trial']:['base','trial'];
    cases[mode]={query,eye,commands,code,program:sha(code),marks,inspect,packets:rows.length,last,caught,end:timeline.at(-1).k,
      take:Object.fromEntries(sides.map(side=>[side,marks.filter(k=>returned(side,mode,k))]))};
  }
  return {init,driver,observeScene,cases};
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
  // Reuse only byte-identical inputs from the sealed, closed R642 stage
  // if present. No link to the live game or to either new JS entry.
  const prior=resolve(dirname(dest),'rack489-stage');
  function stable(q,b){
    const ref=join(prior,q);
    if(!fs.existsSync(ref))return null;
    eq(fs.realpathSync(ref),ref);
    return read(ref).equals(b)?ref:null;
  }
  for(const [key,f] of a.files){
    const fixed=key!=='index.html'&&!key.startsWith('assets/')&&!/^props\/(shield|mugs|gauntlet|rack)\.glb$/.test(key);
    const common=[a.summary.asset,'index.html','props/rack.glb'].includes(key)?'site/trial/'+key:'site/'+key;
    save('site/'+key,f.b,fixed?join(base,'public',key):stable(common,f.b));
  }
  for(const key of [b.summary.asset,'index.html'])save('site/trial/'+key,b.files.get(key).b);
  eq(count,137);
  const write=(key,x)=>{const bytes=Buffer.from(JSON.stringify(x)+'\n');save(key,bytes);return sha(bytes);};
  const seal=write('site.json',pack),t=await tests(),program=write('tests.json',t);
  save('iwer.js',a.iwer,stable('iwer.js',a.iwer));eq(sha(a.iwer),driver);
  a.site.clean();b.site.clean();
  console.log('Staged',matches,count,size);
  console.log('Stage seals',seal,program);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [base,trial,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await stage(base,trial,dest);
}
