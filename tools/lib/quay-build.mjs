// R715. The game and tree identify the installed control. The trial hash
// pins a separate in-memory module. Only its JS bundle and HTML URL vary.
import {proposal,original} from './quay-source.mjs';
import {candidate as stock,current as installed} from './sunrise-build.mjs';
import {match} from './keyway-id.mjs';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {receipt} from './service-build.mjs';
import {media,byName} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const current={
  "game": "856034ec4579f9cd9f31c101ff161e378db49e87",
  "tree": "24dfd52160aa56c332976fd95e1fcef1d8de9978",
  "asset": "assets/index--YTT66Hq.js",
  "js": "01798b68ef147e79a2067207aaf4fb6328336d0008b367a24e21989bdbd42c93",
  "html": "4ffcb6d707f99ce8cea9412a81a63107cdabcb69c9b87f230ffd17c6d952cc75",
  "files": 135,
  "manifest": "5e9856754d5130fdc2093e223f6669c157600171c7ced139fe9e18eecec534b7",
  "trial": "59852efe49dcb186d1cce8a4ad1190197b60732b645813b332041fb9b97d1a9b"
};
export async function candidate(root='.'){
  const b=await compileTrial(root,proposal(root),'Quay');
  eq(b.summary,current);
  return b;
}
// An in-memory build is not a recording. Each recorder must pin the
// complete package, including its XR source hash, before serving it.
export async function compileTrial(root,code,label){
  const trial=sha(code);
  root=resolve(root);
  const a=await stock(root),{iwer}=a;
  const path=join(root,'src/xr/index.js');
  eq(sha(read(path)),original);
  eq(sha(iwer),match.driver);
  const {build}=await import('vite');
  let loads=0;
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    plugins:[{name:'quay-height',enforce:'pre',load(id){
      if(id===path){eq(++loads,1);return code;}
    }}],
    define:{__COMMIT__:JSON.stringify(installed.game.slice(0,7))},build:{write:false,copyPublicDir:false}});
  eq(loads,1);
  const files=new Map(a.files);
  for(const name of [installed.asset,'index.html'])assert(files.delete(name));
  for(const f of out.output){
    const name=f.fileName,b=Buffer.from(f.type==='chunk'?f.code:f.source),type=media(name);
    assert(type&&b.length);
    if(files.has(name))assert(files.get(name).b.equals(b),name);
    files.set(name,{b,type,hash:sha(b)});
  }
  const html=files.get('index.html'),asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const entry=files.get(asset);eq(files.size,135);
  assert(entry.hash!==installed.js&&asset!==installed.asset);
  eq(html.b.toString(),a.files.get('index.html').b.toString().replace(installed.asset,asset));
  eq(entry.b.toString().split(installed.game.slice(0,7)).length,2);
  const rows=[...files].sort(byName).map(([k,f])=>[k,f.b.length,f.hash,f.type]);
  const summary={...installed,trial,asset,js:entry.hash,html:html.hash,manifest:hash(rows)};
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
  eq(process.argv.slice(2),[]);await candidate();
}
