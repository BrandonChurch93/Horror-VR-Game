// R635. One private stereo checkpoint, not a deployment or a film.
// node tools/lib/tent-lower-cloud.mjs stage ROOT
// node tools/lib/tent-lower-cloud.mjs verify
// Nothing is copied from a dev server or an untracked public directory.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {model} from './gauntlet-build.mjs';
import {compile} from './tent-lower-build.mjs';
import {trial} from './tent-lower-pair.mjs';
import {inputs} from './tent-eyes.mjs';
import {program} from './tent-sight.mjs';
import {plan as thrown} from './gauntlet-lure.mjs';
import {gl} from './xr-edge-pair.mjs';
import {driver} from './van-xr-live.mjs';
import sharp from 'sharp';
import {receipt} from './service-build.mjs';
import {sha} from './listener-walk.mjs';
const output='out/work/tent482-stage',result='out/work/tent482-cloud';
const commands='f79ec8ecb4f29ee10f2e0393eebe92bf9f3a7525c281b813d3d3f344d95af707';
const script='0d2dd235e19914383e9c2fae7028e760294f1981056fdee21ae324300d2658a7';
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
  eq([bytes,generated,linked],[69004604,6,125]);
  eq(fs.readdirSync(dir,{recursive:true}).filter(p=>fs.lstatSync(join(dir,p)).isFile()).sort(),
    r.rows.map(a=>a[0]).sort());
  const seal=join(dest,'site.json');
  fs.writeFileSync(seal,JSON.stringify(r)+'\n',{flag:'wx',flush:true});
  eq(JSON.parse(read(seal)),r);eq(sha(read(seal)),'7fa4deb564265b1aadad7171be184577351ba2a1db6e176833284ae1eb1c0b30');
  // Keep the entire controller sequence, but retain one in-cover photograph.
  // The XR driver and observer never enter the served directory.
  const a=inputs('lean'),p=program('lean',thrown('reach'),a.rows,[40201,43186]);
  eq([p.commands,p.rows.length,p.study,p.payload.eye,sha(p.code),sha(b.iwer)],
    [commands,1377,[],640,script,driver]);
  eq(p.query,{mode:'live',tier:'quest',seed:32,sound:0,xrlight:'right'});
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
  const report=file('receipt.json'),r=JSON.parse(report),bytes=file('tent.png');
  eq([r.ok,r.game,r.manifest,r.volume,r.file,r.receipt,r.errors,r.lost,r.losses,r.glError],
    [true,trial.game,trial.manifest,'horror-vr-h12-482','/'+trial.game+'/tent.png','/'+trial.game+'/receipt.json',[],false,0,0]);
  eq([r.name,r.card,r.test.name,r.test.valid],[r.card,r.card,r.card,true]);
  assert(/NVIDIA.*T4/.test(r.name)&&r.name.includes('Vulkan')&&!/SwiftShader|softpipe|llvmpipe/i.test(r.name));
  eq(r.test.readback,sha(Buffer.from(Array.from({length:64},(_,i)=>i%8<4?[255,0,255,255]:[0,255,0,255]).flat())));
  eq([r.iwer,r.script,r.pngSha,r.commit,r.tier,r.seed,r.frame.k,r.frame.mode,r.frame.at,r.frame.phase],
    [driver,script,sha(bytes),trial.game.slice(0,7),'quest',32,40201,'search',670,'hidden']);
  eq([r.frame.views,r.frame.cover,r.frame.under,r.frame.soft,r.frame.light,r.frame.words,r.frame.mask],
    [2,'H12',.30,.025,false,['Left grip on the edge, drawn aside: get out'],0]);
  eq([r.frame.device,r.frame.errors,r.frame.result,r.frame.win,r.frame.night,r.frame.callbacks,r.frame.packets],
    ['Meta Quest 3',0,'dawn',true,719.75,2880,1387]);
  eq([Math.round(r.frame.head.pitch),Math.round(r.frame.head.yaw)],[-22,48]);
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
