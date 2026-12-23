// R638. Check the isolated two-file build against the exact R637 patrol
// prefix. One ordinary, unmasked stereo pair, no test layers on the GPU.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {join,resolve} from 'node:path';
import fs from 'node:fs';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {game,delivery} from './corner-id.mjs';
import {driver} from './van-xr-live.mjs';
import {gl} from './xr-edge-pair.mjs';
import {plan,readVisit} from './box-live.mjs';
const eq=assert.deepStrictEqual,base='out/work',dir=join(base,'corner485-stage');
const seal='536250f57110d679f6907af0731eb618e354d36016a8f2a131b7ae9abe02aaaf';
const script='cbffa41bbc93f5f652ada4801dfb10191dac83ccf95c0caaf18512cafe840362';
const controls='0d5dbfd46dc670f73521c273049936d17b7e029aa8c59a9ee4591a5962734e0c';
function read(f){
  eq(fs.realpathSync(f),resolve(f));assert(fs.lstatSync(f).isFile());
  return fs.readFileSync(f);
}
const trial=JSON.parse(read(join(dir,'site.json'))).summary;
eq([sha(read(join(dir,'site.json'))),trial.game,trial.tree,trial.files,trial.manifest],
  [seal,game,delivery.expectedTree,134,'46305a1ff498e4e3decb76602331bee981351aa0ea7235066789d4c5677ac46e']);
function anchor(){
  const p=plan('patrol',true),full=plan('patrol');
  eq([p.commands,p.rows.length,p.marks,p.payload.eye,sha(p.code),p.observeScene],
    [controls,117,[2821],640,script,null]);
  eq(p.query,{mode:'live',tier:'quest',seed:1,sound:0,xrlight:'right'});
  eq(p.rows,full.rows.slice(0,p.rows.length));
  const pass=readVisit(join(base,'box484-patrol'),'patrol').v;
  const row=pass.log[p.rows.length-1];
  eq(p.rows,pass.log.slice(0,p.rows.length).map(l=>l.controls));
  eq([row.k,row.now.mode,row.now.t,row.now.inside,row.grip.code,row.figure.shown,row.game.phase],
    [2821,'search',47,10,'H11',true,'hidden']);
  return {p,row,words:pass.shots.find(s=>s.label==='step-2821').frames[0].words};
}
function stage(){
  const {p}=anchor();
  const bytes=read(join(dir,'site.json'));eq(sha(bytes),seal);
  const r=JSON.parse(bytes),site=join(dir,'site');
  eq([r.summary,hash(r.rows),sha(read(join(dir,'iwer.js'))),r.rows.length],
    [trial,trial.manifest,driver,trial.files]);
  eq(fs.readdirSync(site,{recursive:true}).filter(f=>fs.lstatSync(join(site,f)).isFile()).sort(),
    r.rows.map(([k])=>k).sort());
  let total=0;
  for(const [key,n,h] of r.rows){
    assert(/^[\w.-][\w./-]*$/.test(key)&&!key.includes('..'));
    const b=read(join(site,key));eq([b.length,sha(b)],[n,h],key);total+=n;
  }
  eq(total,69209214);
  assert(read('tools/cloud/corner_probe.py').toString().includes('script = "'+script+'"'));
  const file=join(base,'corner485-check.js');
  fs.writeFileSync(file,p.code,{flag:'wx',flush:true});
  eq(sha(read(file)),script);console.log('Isolated package',seal,trial.manifest,r.rows.length,total,script,controls);
}
export async function verify(){
  const {row,words,p}=anchor();
  const file=k=>read(join(base,'corner485-cloud',k));
  const receipt=file('receipt.json'),r=JSON.parse(receipt),bytes=file('h11.png'),f=r.frame;
  eq([r.ok,r.game,r.manifest,r.volume,r.file,r.receipt,r.errors,r.lost,r.losses,r.glError],
    [true,trial.game,trial.manifest,'horror-vr-h11-485','/'+trial.game+'/h11.png','/'+trial.game+'/receipt.json',[],false,0,0]);
  eq([r.name,r.renderer,r.test.name,r.test.valid,r.webgl2,r.query],[r.card,r.card,r.card,true,true,p.query]);
  assert(/NVIDIA.*T4/.test(r.name)&&r.name.includes('Vulkan')&&!/SwiftShader|softpipe|llvmpipe/i.test(r.name));
  eq(r.test.readback,sha(Buffer.from(Array.from({length:64},(_,i)=>i%8<4?[255,0,255,255]:[0,255,0,255]).flat())));
  eq([r.iwer,r.script,r.pngSha,r.commit,r.tier,r.seed,f.k,f.mode,f.at,f.phase],
    [driver,script,sha(bytes),trial.game.slice(0,7),'quest',1,2821,'search',47,'hidden']);
  eq([f.device,f.errors,f.result,f.callbacks,f.packets,f.views,f.mask,f.light],
    ['Meta Quest 3',0,'night',189,117,2,0,false]);
  eq([f.copy.code,f.copy.shown,f.copy.kind,f.drawn,f.place,f.hidden,f.pulses,f.prompt,f.words,f.figure,f.actor],
    ['N17',true,'shield','fallen',row.now.at,10,1,row.prompt,words,row.figure,row.now.actor]);
  eq([f.grip.code,f.grip.mode,f.grip.held,f.grip.d],['H11','out',false,0]);
  for(const key of ['pitch','yaw'])assert(Math.abs(f.head[key]-row.head[key])<.0001);
  const im=sharp(bytes,{failOn:'warning',limitInputPixels:1280*640}),m=await im.metadata();
  eq([m.format,m.width,m.height],['png',1280,640]);
  const rgb=await im.removeAlpha().raw().toBuffer();
  eq(sha(rgb),r.rgb);eq([gl(rgb,640,0),gl(rgb,640,1)],r.frame.gl);
  assert(f.gl.every(q=>q.lit>0&&q.lit<1));
  console.log('Hardware',sha(receipt),sha(bytes),sha(rgb),r.name,JSON.stringify(f.gl));
  return {bytes,r,rgb,receipt:sha(receipt)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='stage')stage();else{eq(op,'verify');await verify();}
}
