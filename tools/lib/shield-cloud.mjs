// R636. One private stereo checkpoint, not a deployment or a film.
// node tools/lib/shield-cloud.mjs stage ROOT
// node tools/lib/shield-cloud.mjs verify
// Nothing is copied from a dev server or an untracked public directory.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

import {compile,model,trial} from './shield-build.mjs';
import {plan} from './shield-live.mjs';
import {gl} from './xr-edge-pair.mjs';
import {driver} from './van-xr-live.mjs';
import sharp from 'sharp';
import {receipt} from './service-build.mjs';
import {sha} from './listener-walk.mjs';
const output='out/work/shield483-stage',result='out/work/shield483-cloud';
const commands='0cbb53431baef054298eab1e37c4a32e0cfc1270ebf02d0c0f7109082ee4a76a';
const script='e831adf93af54592f362eb8488ca36651eb660bceab13927340dd5193af5e11c';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
export async function stage(src,dest){
  src=resolve(src);dest=resolve(dest);
  eq(fs.realpathSync(src),src);eq(fs.realpathSync(dirname(dest)),dirname(dest));
  assert(!fs.lstatSync(dest,{throwIfNoEntry:false}));
  const b=await compile(src,trial.game),r=receipt(b);
  eq(r.summary,trial);eq(b.files.get('props/shield.glb').hash,model);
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
  eq([bytes,generated,linked],[69207818,6,125]);
  eq(fs.readdirSync(dir,{recursive:true}).filter(p=>fs.lstatSync(join(dir,p)).isFile()).sort(),
    r.rows.map(a=>a[0]).sort());
  const seal=join(dest,'site.json');
  fs.writeFileSync(seal,JSON.stringify(r)+'\n',{flag:'wx',flush:true});
  eq(JSON.parse(read(seal)),r);eq(sha(read(seal)),'5e3bb53cec52abc21ed8d86db227f99f142df79a78dfecb5205589a261316bcf');
  // Through the first lit stop from the office, retaining only the paired view.
  const p=plan('knock',{single:'front'});
  eq([p.commands,p.rows.length,p.marks,p.payload.eye,sha(p.code),sha(b.iwer)],
    [commands,45,[1313],640,script,driver]);
  eq(p.query,{mode:'live',tier:'quest',seed:1,sound:0,xrlight:'right'});
  for(const [name,data] of [['iwer.js',b.iwer],['check.js',p.code]]){
    const path=join(dest,name);fs.writeFileSync(path,data,{flag:'wx',flush:true});
    eq(sha(read(path)),sha(data));console.log('Harness',name,sha(data));
  }
  b.site.clean();
  console.log('Staged',r.summary.manifest,r.rows.length,bytes,generated,linked,sha(read(seal)));
}
export async function verify(){
  const file=n=>{
    const f=join(result,n);eq(fs.realpathSync(f),resolve(f));assert(fs.lstatSync(f).isFile());return read(f);
  };
  const report=file('receipt.json'),r=JSON.parse(report),bytes=file('shield.png');
  eq([r.ok,r.game,r.manifest,r.volume,r.file,r.receipt,r.errors,r.lost,r.losses,r.glError],
    [true,trial.game,trial.manifest,'horror-vr-n17-483','/'+trial.game+'/shield.png','/'+trial.game+'/receipt.json',[],false,0,0]);
  eq([r.name,r.card,r.test.name,r.test.valid],[r.card,r.card,r.card,true]);
  assert(/NVIDIA.*T4/.test(r.name)&&r.name.includes('Vulkan')&&!/SwiftShader|softpipe|llvmpipe/i.test(r.name));
  eq(r.test.readback,sha(Buffer.from(Array.from({length:64},(_,i)=>i%8<4?[255,0,255,255]:[0,255,0,255]).flat())));
  eq([r.iwer,r.script,r.pngSha,r.commit,r.tier,r.seed,r.frame.k,r.frame.mode,r.frame.at,r.frame.phase],
    [driver,script,sha(bytes),trial.game.slice(0,7),'quest',1,1313,'dormant',21.75,'free']);
  const f=r.frame;
  eq([f.views,f.copy.code,f.copy.at,f.copy.shown,f.copy.kind,f.drawn,f.light,f.words,f.mask],
    [2,'N17',[6.7,0,14.1],true,'shield','standing',true,[],0]);
  eq([f.device,f.errors,f.result,f.callbacks,f.packets],['Meta Quest 3',0,'night',88,45]);
  eq([Math.round(f.head.pitch),Math.abs(Math.round(f.head.yaw))],[-27,0]);
  assert(Math.hypot(f.place[0]-6.7,f.place[1]-15.9)<.00001);
  const im=sharp(bytes,{failOn:'warning',limitInputPixels:1280*640}),m=await im.metadata();
  eq([m.format,m.width,m.height],['png',1280,640]);const rgb=await im.removeAlpha().raw().toBuffer();
  eq(sha(rgb),r.rgb);eq([gl(rgb,640,0),gl(rgb,640,1)],r.frame.gl);
  assert(r.frame.gl.every(q=>q.lit>0&&q.lit<1));
  console.log('Cloud stereo',sha(report),sha(bytes),sha(rgb),r.name,JSON.stringify(r.frame.gl));
  return {bytes,r,rgb,receipt:sha(report)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,src,...other]=process.argv.slice(2);eq(other,[]);
  if(op==='stage'){assert(src);await stage(src,output);}
  else {eq([op,src],['verify',undefined]);await verify();}
}
