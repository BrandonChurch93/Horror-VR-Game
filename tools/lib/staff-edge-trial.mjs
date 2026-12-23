// R621, VR builder 522. A disposable in-memory build from the builder's
// two proposed lines. No worktree changes. Never serve the trial outside
// the isolated recorder; its commit string still names the control.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {media,byName} from './static-night-package.mjs';
import {build,game} from './trolley-right-live.mjs';
import {compare} from './service-build.mjs';
import {visit} from './staff-edge-live.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,path=resolve('src/xr/numbers.js');
export const old='2f61f4ca8ea4daf917a7d797c8360dedda80355761ddbe0b5914b237ff0d4671';
export const next='aed5d399e514080f383d62f8fa14659f434d9e5898a392d07a88c18455313483';
export function proposal(){
  const before=read(path,'utf8'),rows=before.split('\n');
  eq(sha(before),old);
  rows[452]=rows[452].replace('clear: { H11: 0.06 }','clear: { H11: 0.06, H6: 0.18 }');
  rows.splice(458,0,"                       // (R621) H6, the Staff locker, 0.18: at 0 the board lay across the bar of the edge pushed open (the picture of step 3,736, both eyes); 0.16 is the least that clears it through the whole push (WORKED OUT), 0.18 leaves about 20 mm. Not seen in a headset");
  const result=rows.join('\n');eq(sha(result),next);
  return result;
}
export async function candidate(base){
  const test=proposal(),{build:vite}=await import('vite');
  base.site.clean();
  let seen=0;
  const change={name:'isolated-h6-only',enforce:'pre',transform(code,id){
    if(id!==path)return;
    eq(sha(code),old);eq(++seen,1);return {code:test,map:null};
  }};
  const out=await vite({root:process.cwd(),configFile:resolve('vite.config.js'),logLevel:'warn',
    plugins:[change],define:{__COMMIT__:JSON.stringify(game.slice(0,7))},build:{write:false,copyPublicDir:false}});
  eq(seen,1);
  const files=new Map([...base.files].filter(([name])=>!name.startsWith('assets/')&&name!=='index.html'));
  for(const f of out.output){
    const b=Buffer.from(f.type==='chunk'?f.code:f.source),name=f.fileName;
    assert(!files.has(name)&&media(name));
    files.set(name,{type:media(name),b,hash:sha(b)});
  }
  const html=files.get('index.html'),asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const entry=files.get(asset),js=entry.b.toString(),stock=base.files.get(base.site.asset).b.toString();
  eq(files.size,base.files.size);
  // The emitted game must differ in one property, not just in file names.
  const key='clear:{H11:.06,H6:.18}';
  eq(js.split(key).length,2);assert(js.replace(key,'clear:{H11:.06}')===stock,'unrelated JS change');
  const manifest=hash([...files].sort(byName).map(([k,f])=>[k,f.b.length,f.hash,f.type]));
  const summary={...base.summary,asset,js:entry.hash,html:html.hash,manifest,trial:{path:'src/xr/numbers.js',old,next}};
  const b={summary,files,iwer:base.iwer,site:{asset,clean:()=>{base.site.clean();eq(sha(read(path)),old);}}};
  console.log('Local proposal only',JSON.stringify(summary),'unchanged resources',compare(base,b));
  b.site.clean();return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='pin'){eq(dir,undefined);console.log('VR 522',sha(proposal()));}
  else{
    const base=await build(),b=await candidate(base);
    if(op!=='compile')await visit(op,dir,b);else eq(dir,undefined);
    b.site.clean();
  }
  process.exit(0);
}
