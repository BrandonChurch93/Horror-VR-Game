// R638. Build the same commit used for both local controller streams.
// Write a fresh proof with 134 files. Share only read-only static assets.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {compile} from './corner-build.mjs';
import {game} from './corner-id.mjs';
import {model} from './shield-build.mjs';
import {driver} from './van-xr-live.mjs';
import {receipt} from './service-build.mjs';
import {sha,hash} from './listener-walk.mjs';
import {plan} from './box-live.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
export async function stage(src,pin,dest){
  eq(pin.game,game);
  src=resolve(src);dest=resolve(dest);
  eq(fs.realpathSync(src),src);eq(fs.realpathSync(dirname(dest)),dirname(dest));
  assert(!fs.lstatSync(dest,{throwIfNoEntry:false}));
  const b=await compile(src,game),r=receipt(b);
  eq(r.summary,pin);eq(b.files.get('props/shield.glb').hash,model);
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
    // Only share the read-only static inputs on this disk. Keep the three
    // independent test props single-linked in their original checkout.
    if(!isBuild&&!['props/gauntlet.glb','props/mugs.glb','props/shield.glb'].includes(name)){
      const orig=join(src,'public',name);
      eq(fs.realpathSync(orig),orig);assert(fs.lstatSync(orig).isFile());
      eq(sha(read(orig)),h);fs.linkSync(orig,out);linked++;
    }else fs.writeFileSync(out,b.files.get(name).b,{flag:'wx',flush:true});
    eq(fs.realpathSync(out),out);eq(fs.statSync(out).size,n);eq(sha(read(out)),h);bytes+=n;
  }
  eq([generated,linked,r.rows.length,hash(r.rows)],[6,125,134,pin.manifest]);
  eq(fs.readdirSync(dir,{recursive:true}).filter(p=>fs.lstatSync(join(dir,p)).isFile()).sort(),
    r.rows.map(a=>a[0]).sort());
  const seal=join(dest,'site.json');
  fs.writeFileSync(seal,JSON.stringify(r)+'\n',{flag:'wx',flush:true});
  eq(JSON.parse(read(seal)),r);
  const p=plan('patrol',true);
  eq([p.commands,p.rows.length,p.marks,p.payload.eye,sha(p.code),sha(b.iwer),p.observeScene],
    ['0d5dbfd46dc670f73521c273049936d17b7e029aa8c59a9ee4591a5962734e0c',117,[2821],640,
     'cbffa41bbc93f5f652ada4801dfb10191dac83ccf95c0caaf18512cafe840362',driver,null]);
  eq(p.query,{mode:'live',tier:'quest',seed:1,sound:0,xrlight:'right'});
  const path=join(dest,'iwer.js');
  fs.writeFileSync(path,b.iwer,{flag:'wx',flush:true});eq(sha(read(path)),driver);
  b.site.clean();
  console.log('Cloud preparation',JSON.stringify({bytes,generated,linked,manifest:pin.manifest,seal:sha(read(seal))}));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [src,pin,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  await stage(src,JSON.parse(read(pin)),dest);
}
