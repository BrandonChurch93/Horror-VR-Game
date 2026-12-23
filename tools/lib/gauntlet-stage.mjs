// R630. Staging is private to the single-frame test, never a deployment.
// Nothing is copied from a dev server or an untracked public directory.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compile,model} from './gauntlet-build.mjs';
import {receipt} from './service-build.mjs';
import {sha} from './listener-walk.mjs';
export const trial={"game":"0fe7027ddb402b59319026cbae620dfb37071670","tree":"971b0986904cd1b6d5fbed6a83d98ce07eac9cfa","asset":"assets/index-DMUqelli.js","js":"a588c6245421cd8fbfda411efcffc1757b5c338d5d392e1838afdfc409203d82","html":"34fafe51ca9bfab00f9cfc40419aacb3c5df282209913be92e0ac823a6172089","files":133,"manifest":"135db8ab3ed7c05e6953733c73dde417098fecb91f81295b285ec75fa9768fe2"};
const eq=assert.deepStrictEqual,read=fs.readFileSync;
export async function stage(src,dest){
  src=resolve(src);dest=resolve(dest);
  eq(fs.realpathSync(src),src);eq(fs.realpathSync(dirname(dest)),dirname(dest));
  assert(!fs.lstatSync(dest,{throwIfNoEntry:false}));
  const b=await compile(src,trial.game),r=receipt(b);
  eq(r.summary,trial);eq(b.files.get('props/gauntlet.glb').hash,model);
  const dir=join(dest,'site');
  fs.mkdirSync(dest);fs.mkdirSync(dir);
  let bytes=0,linked=0,generated=0;
  for(const [name,n,h] of r.rows){
    assert(!name.startsWith('/')&&!name.includes('..')&&/^[a-zA-Z0-9_./-]+$/.test(name),name);
    const out=join(dir,name);
    fs.mkdirSync(dirname(out),{recursive:true});
    eq(fs.realpathSync(dirname(out)),dirname(out));
    const isBuild=name.startsWith('assets/')||name==='index.html';
    if(isBuild)generated++;
    // Only share the read-only static inputs on this disk. Keep the two
    // independent test props single-linked in their original checkout.
    if(!isBuild&&!['props/gauntlet.glb','props/mugs.glb'].includes(name)){
      const orig=join(src,'public',name);
      eq(fs.realpathSync(orig),orig);assert(fs.lstatSync(orig).isFile());
      eq(sha(read(orig)),h);fs.linkSync(orig,out);linked++;
    }else fs.writeFileSync(out,b.files.get(name).b,{flag:'wx',flush:true});
    eq(fs.realpathSync(out),out);eq(fs.statSync(out).size,n);eq(sha(read(out)),h);bytes+=n;
  }
  eq([bytes,generated,linked],[69004405,6,125]);
  eq(fs.readdirSync(dir,{recursive:true}).filter(p=>fs.lstatSync(join(dir,p)).isFile()).sort(),
    r.rows.map(a=>a[0]).sort());
  const seal=join(dest,'site.json');
  fs.writeFileSync(seal,JSON.stringify(r)+'\n',{flag:'wx',flush:true});
  eq(JSON.parse(read(seal)),r);b.site.clean();
  console.log('Staged',r.summary.manifest,r.rows.length,bytes,generated,linked,sha(read(seal)));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [src,...other]=process.argv.slice(2);eq(other,[]);assert(src);
  await stage(src,'out/work/armour480');
}
