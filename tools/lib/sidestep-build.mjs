// R683. Keep the R681 label, config and dependency graph. Substitute
// only the bytes of the Statue rig, without touching the working tree.
// 'game' and 'tree' identify the base. 'trial' and 'manifest' identify
// this experiment; its script is NOT the one in the base revision.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {candidate} from './keyway-build.mjs';
import {current,match} from './keyway-id.mjs';
import {cross} from './dusk-posture.mjs';
import {receipt} from './service-build.mjs';
import {media,byName} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const trial='4ec368e9143d46f25520e1b44536fd53146d21d246331badf90807ec2952a9f3';
export async function shoulder(root='.'){
  return rigBuild(root,cross,trial,'Shoulder');
}
// Share the compiler and the independent, file-by-file asset comparison
// with later rig-only tests. Never let a trial overwrite the installed rig.
export async function rigBuild(root,code,trial,label){
  root=resolve(root);
  const a=await candidate(root),{iwer}=a;
  const path=join(root,'src/creatures/standins.js');
  eq(sha(read(path)),'1d25e08af23a291cf9d03cad61b9633121abf3cf8b34b97ec479a15445390811');
  eq(sha(code),trial);eq(sha(iwer),match.driver);
  const {build}=await import('vite');
  let loads=0;
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'sidestep-'+label.toLowerCase(),enforce:'pre',load(id){
      if(id===path){eq(++loads,1);return code;}
    }}],
    define:{__COMMIT__:JSON.stringify(current.game.slice(0,7))},build:{write:false,copyPublicDir:false}});
  eq(loads,1);
  const files=new Map(a.files);
  for(const name of [current.asset,'index.html'])assert(files.delete(name));
  for(const f of out.output){
    const name=f.fileName,b=Buffer.from(f.type==='chunk'?f.code:f.source),type=media(name);
    assert(type&&b.length);
    if(files.has(name))assert(files.get(name).b.equals(b),name);
    files.set(name,{b,type,hash:sha(b)});
  }
  const html=files.get('index.html'),asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const entry=files.get(asset);eq(files.size,135);
  assert(entry.hash!==current.js&&asset!==current.asset);
  eq(html.b.toString(),a.files.get('index.html').b.toString().replace(current.asset,asset));
  eq(entry.b.toString().split(current.game.slice(0,7)).length,2);
  const rows=[...files].sort(byName).map(([k,f])=>[k,f.b.length,f.hash,f.type]);
  const summary={...current,trial,asset,js:entry.hash,html:html.hash,manifest:hash(rows)};
  const b={files,summary,iwer,site:{asset,clean:a.site.clean}};
  const rest=t=>receipt(t).rows.filter(([k])=>k!==t.summary.asset&&k!=='index.html');
  const fixed=rest(b);eq(fixed,rest(a));
  eq([fixed.length,hash(fixed)],[match.unchanged,match.assets]);
  for(const [k,,,type] of fixed){
    const f=files.get(k);eq([f.type,sha(f.b)],[type,a.files.get(k).hash]);
    assert(f.b.equals(a.files.get(k).b));
  }
  a.site.clean();
  console.log(label+' package',JSON.stringify(summary));
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);await shoulder();
}
