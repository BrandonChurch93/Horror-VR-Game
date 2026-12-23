// R639: offline verification of the managed batch. The NVIDIA and software
// browsers need not choose the same fonts or return the same RGB values.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,realpathSync,statSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {driver} from './van-xr-live.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sha,hash} from './listener-walk.mjs';
import {game,delivery} from './repair-line-id.mjs';
import {stock} from './repair-line-build.mjs';
import {read,check} from './repair-line-live.mjs';
import {plan} from './repair-line-route.mjs';
import {routes,tests} from './repair-line-stage.mjs';
const eq=assert.deepStrictEqual;
function file(root,name){
  assert(/^[\w./-]+$/.test(name)&&!name.includes('..')&&!name.startsWith('/'));
  const p=join(root,name);eq(resolve(p),realpathSync(p));assert(statSync(p).isFile());
  return readFileSync(p);
}
function list(root){
  return readdirSync(root,{recursive:true}).filter(k=>statSync(join(root,k)).isFile()).sort();
}
export async function verify(stage,folder){
  const seal=file(stage,'site.json'),pkg=JSON.parse(seal);
  const script=file(stage,'tests.json'),rows=new Map(),names=new Set();
  eq(sha(file(stage,'iwer.js')),driver);
  eq(sha(script),sha(JSON.stringify(await tests())+'\n'));
  eq(pkg.base.summary,stock);
  eq([pkg.trial.summary.game,pkg.trial.summary.tree],[game,delivery.expectedTree]);
  for(const [side,q] of Object.entries(pkg)){
    eq([q.rows.length,hash(q.rows)],[134,q.summary.manifest]);
    const catalog=new Map();
    for(const [key,n,h] of q.rows){
      const path=(side==='trial'&&[q.summary.asset,'index.html'].includes(key)?'trial/':'')+key;
      const b=file(join(stage,'site'),path);eq([b.length,sha(b)],[n,h],path);
      names.add(path);catalog.set(key,h);
    }
    eq([catalog.size,catalog.get(q.summary.asset),catalog.get('index.html')],[134,q.summary.js,q.summary.html]);
    rows.set(side,catalog);
  }
  eq(names.size,136);eq(list(join(stage,'site')),[...names].sort());
  const raw=file(folder,'receipt.json'),r=JSON.parse(raw),t=r.test;
  console.log('Receipt',sha(raw),r.host,t?.name,r.active,r.error);
  eq([r.game,r.stage,r.programs,r.volume,r.receipt,r.errors,r.active,r.ok],
    [game,sha(seal),sha(script),'horror-vr-line-486','/'+game+'/receipt.json',[],null,true]);
  assert(/T4/.test(r.host)&&/NVIDIA.*T4/.test(t.name)&&t.name.includes('Vulkan'));
  assert(!/SwiftShader|softpipe|llvmpipe/i.test(t.name));
  const bytes=Buffer.from(Array.from({length:64},(_,i)=>i%8<4?[255,0,255,255]:[0,255,0,255]).flat());
  eq([t.valid,t.errors,t.readback],[true,[],sha(bytes)]);
  const expected=routes.flatMap(k=>['base-'+k,'trial-'+k]);
  eq(r.passes.map(p=>p.label),expected);
  eq(list(folder),['receipt.json',...Object.keys(r.entries)].sort());
  const kept=new Set();
  for(const [name,value] of Object.entries(r.entries)){
    const b=file(folder,name);eq([b.length,sha(b)],value,name);
  }
  for(const row of r.passes){
    const [side,mode]=row.label.split('-'),p=plan(mode),dir=join(folder,row.label);
    const {v,frame,visit}=read(dir),summary=pkg[side].summary;
    eq(v.summary,summary);check(v,p);
    const files=rows.get(side);
    assert(v.assets.every(k=>files.has(k)));
    for(const name of ['index.html',summary.asset])eq(v.assets.filter(s=>s===name).length,1);
    eq([v.card,v.version,row.gl],[t.name,r.browser,{renderer:t.name,err:0,lost:false,losses:0}]);
    eq(row.load,{name:t.name,card:t.name,commit:summary.game.slice(0,7),tier:'quest',seed:p.query.seed,
      lost:false,losses:0,glError:0,webgl2:true});
    eq([v.log.length,v.cams.length,v.shots.length],[row.packets,row.feeds,row.shots]);
    eq(row.shots,p.eye===640?156:mode==='key'?98:27);
    const key=v.shots.filter(s=>p.eye===640?s.step===22567:mode==='key'?s.step===7204:s.label==='inspect');
    eq(key.length,1);const s=key[0],f=s.frames[0];
    eq([row.step,row.rgb,f.draw.drawn,f.draw.on],[s.step,f.rgb,true,mode!=='key']);
    assert(row.span[1]-row.span[0]>30&&row.seconds>0);
    kept.add(row.label+'/visit.json.gz');
    for(const shot of v.shots){
      const a=shot.frames[0];
      if(a.draw.ink)kept.add(row.label+'/'+a.draw.ink+'.png');
      if(!a.image)continue;
      eq(a.image.file,'step-'+shot.step+'.webp');kept.add(row.label+'/'+a.image.file);
      const im=sharp(frame(shot),{limitInputPixels:p.eye*p.eye*2,failOn:'warning'});
      const {data,info}=await im.removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels,sha(data)],[p.eye*2,p.eye,3,a.rgb]);
      eq([gl(data,p.eye,0),gl(data,p.eye,1)],a.gl);
    }
    assert(f.image);
    console.log(row.label,visit,v.log.length,v.shots.length,v.cams.length,row.step,row.rgb);
  }
  eq([...kept].sort(),Object.keys(r.entries).sort());
  return {receipt:sha(raw),total:kept.size,card:t.name,labels:expected};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [stage,folder,...extra]=process.argv.slice(2);eq(extra,[]);
  console.log('Verified hardware',JSON.stringify(await verify(stage,folder)));
}
