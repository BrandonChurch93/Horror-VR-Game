// Read-only QA. The optional comfort ring during stick motion, not the
// wall fade, hiding shell or cut. See FLOWS.md, lead 922.
// node tools/lib/xr-edge-read.mjs --self-test | --field
// node tools/lib/xr-edge-read.mjs <tested checkout> <eye folder> <part1.json | --frames-only>
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync as read } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { XR } from '../../src/xr/numbers.js';
import { classify, field, profile } from './xr-edge-field.mjs';

const sha = b => createHash('sha256').update(b).digest('hex');
const text = path => read(path,'utf8');
const [root,dir,report] = process.argv.slice(2);
const device = 'node_modules/iwer/lib/device/XRDeviceBase.js';
const manager = 'node_modules/three/src/renderers/webxr/WebXRManager.js';
const files = [device,manager,'node_modules/iwer/build/iwer.min.js','tools/xrtest.mjs',
  'src/xr/index.js','src/xr/numbers.js','src/xr/input.js','src/xr/veil.js','src/xr/body.js',
  'src/xr/tune.js','src/creatures/standins.js','src/core/time.js','data/map.json','config/rules.json',
  'data/nav.json','data/free.u8','data/sight.u8'];
export function optics() {
  // No unstated generalisation to asymmetric headset lenses. This emulator,
  // this Three version, no override of device spacing or angular extent.
  const ver = pkg => JSON.parse(read('node_modules/'+pkg+'/package.json')).version;
  assert.deepEqual([ver('iwer'),ver('three')],['2.9.2','0.187.0']);
  const defaults=text(device).split('const DEFAULTS = {')[1].split('};')[0];
  const ipd=Number(defaults.match(/\bipd:\s*([0-9.]+),/)[1]);
  assert(ipd>0 && defaults.includes('fovy: Math.PI / 2,'));
  assert.match(text('tools/xrtest.mjs'),/new IWER\.XRDevice\(IWER.metaQuest3, \{ stereoEnabled: true \}\)/);
  assert.doesNotMatch(text('tools/xrtest.mjs'),/\.(ipd|fovy)\s*=[^=]/);
  assert.match(text(manager),/if \( i === 0 \) \{\s*cameraXR\.matrix\.copy\( camera\.matrix \)/);
  assert(text(manager).includes('updateUserCamera( camera, cameraXR, parent );'));
  const index=text('src/xr/index.js');
  assert(index.includes('const veil = makeVeil(camera);'));
  assert(index.includes("moving: wish.pace !== 'still' || wish.turn !== 0"));
  const speed=text('src/xr/tune.js').split('const OWN = {')[1].split('};')[0];
  assert(speed.split('smooth: {')[1].includes('step: '+XR.settings.smooth.step+','));
  return { ipd, eyes:[-ipd/2,ipd/2], tan:Math.tan(Math.PI/4) };
}
function median(a) {
  assert(a.length);
  const sorted=a.slice().sort((a,b)=>a-b);
  return (sorted[Math.floor((a.length-1)/2)]+sorted[Math.floor(a.length/2)])/2;
}
const round=x=>+x.toFixed(5);
export function measure(data,n,centers,radius) {
  assert(n>=16 && n%2===0 && data.length===n*n*6);
  return [0,1].map(eye=>{
    let black=0,row=null,white=0,innerBlack=0;
    const mid=[],outside=centers.map(()=>0);
    for(let y=0;y<n;y++){
      let left=n,right=-1;
      for(let x=0;x<n;x++){
        const i=3*(n*(2*y+eye)+x);
        const zero=(data[i]|data[i+1]|data[i+2])===0;
        if(zero){
          black++;
          if(Math.hypot(x+0.5-centers[0][eye],y+0.5-n/2)<radius/2) innerBlack++;
          continue;
        }
        left=Math.min(left,x); right=x; white++;
        for(const [k,center] of centers.entries()){
          // One full pixel of slack at the polygon boundary.
          if(Math.hypot(x+0.5-center[eye],y+0.5-n/2)>radius+1) outside[k]++;
        }
      }
      if(y===n/2) row=[left,right];
      // Each column is one pixel wide. Endpoints are pixel indices; the
      // midpoint is in edge coordinates, i.e. the whole eye spans [0,n].
      if(Math.abs(y+0.5-n/2)<=n/8 && right>=left) mid.push((left+right+1)/2);
    }
    assert.equal(black+white,n*n);
    assert(mid.length && row[1]>=row[0],'Cannot locate an aperture in an empty centre');
    return {black, nonblack:white, centreRow:row, rows:mid.length, median:median(mid),
      low:Math.min(...mid),high:Math.max(...mid),outside,innerBlack};
  });
}

function controls() {
  const n=64, buf=Buffer.alloc(n*n*6), centers=[[32,26],[32,32],[35,29]];
  for (const eye of [0,1]) for(let y=0;y<n;y++) for(let x=0;x<n;x++){
    if(Math.hypot(x+0.5-centers[0][eye],y+0.5-32)<20) buf[3*(n*(2*y+eye)+x)+2*eye]=1;
  }
  const r=measure(buf,n,centers,20);
  assert.deepEqual(r.map(t=>t.median),centers[0]);
  assert.deepEqual(r.map(t=>t.centreRow),[[12,51],[6,45]]);
  assert(r[1].outside[1]>0 && r[0].outside[1]===0 && r.every(t=>!t.outside[0]&&t.outside[2]>0));
  assert.throws(()=>measure(buf.subarray(1),n,centers,20));
  assert.throws(()=>measure(Buffer.alloc(buf.length),n,centers,20));
  const reversed=measure(buf,n,[centers[0].slice().reverse()],20);
  assert(reversed.every(t=>t.outside[0]>0));
  const ring={clearInside:0.5,blackFrom:0.7,blackUntil:3};
  const test=(b,v=1)=>classify(b,0,ring,v);
  assert.equal(test([-0.2,-0.2,0.2,0.2]),'clear');
  assert.equal(test([-0.85,-0.1,-0.71,0.2]),'opaque');
  assert.equal(test([0.71,-0.1,0.9,0.1],0),'clear');
  assert.equal(test([0.71,-0.1,0.9,0.1],0.99),'undetermined');
  assert.equal(test([-0.91,-0.92,0.91,0.92]),'undetermined'); // corners alone would lie
  assert.equal(test([0.8,0.1,1,0.2]),'clipped');
  console.log('Independent red/blue eyes, one-step channels, swapped and blank controls, width, bounds and partial opacity checked.');
}

async function inspect() {
  assert(root && dir && report,'Expected <game checkout> <eye folder> <report | --frames-only>');
  const { ipd,eyes,tan }=optics();
  const hashes=files.map(f=>{
    const h=sha(read(f)); assert.equal(h,sha(read(resolve(root,f))),f); return h;
  });
  const info={inputs:sha(hashes.join(' ')),ipd,images:{}}, run=report==='--frames-only'?null:JSON.parse(read(report));
  if(run){
    assert.deepEqual([run.part.part,run.part.of],[1,3]);
    assert.equal(run.emulator,'iwer 2.9.2, Meta Quest 3');
    assert.equal(run.three,'187');
    const results=run.checks.filter(s=>/^the (size of a snap step|speed of the smooth turn|darkened edge is)/.test(s.check));
    assert.equal(results.length,3);
    if(results.every(r=>r.pass)){
      assert(Math.abs(run.comfort.snap-XR.turn.snap-XR.settings.snap.step)<0.1);
      assert(Math.abs(run.comfort.smooth-XR.turn.smooth-XR.settings.smooth.step)<0.1);
      assert.equal(run.comfort.edge,1);
    }
    info.report={sha:sha(read(report)),verdict:run.verdict,rows:results.map(r=>[r.check,r.pass]),comfort:run.comfort};
  }
  let size,data;
  for(const tag of ['snap-row','edge-on','comfort-rows']){
    const file=resolve(dir,'eye-'+tag+'.png'), png=read(file), im=sharp(png);
    const {format,width,height}=await im.metadata();
    size??=height; assert.deepEqual([format,width,height],['png',2*size,size]);
    const rgb=await im.removeAlpha().raw().toBuffer();
    assert.equal(rgb.length,6*size*size);
    const meta=info.images[tag]={png:sha(png),rgb:sha(rgb)};
    if(run){
      const hits=run.pictures.filter(p=>p.tag===tag); assert.equal(hits.length,1);
      const p=hits[0]; assert.equal(file,resolve(root,p.file));
      assert.deepEqual([p.phase,run.window.width,run.window.height],['night',width,height]);
      assert(Number.isInteger(p.step) && p.step>=0); meta.step=p.step;
    }
    if(tag==='edge-on') data=rgb;
  }
  if(run) assert(info.images['snap-row'].step<info.images['edge-on'].step &&
    info.images['edge-on'].step<info.images['comfort-rows'].step);
  const previous=XR.edge.on;
  let ring;
  try { XR.edge.on=true; ring=profile(tan); } finally { XR.edge.on=previous; }
  const projected=anchor=>eyes.map(e=>size/2*(1+(anchor-e)/(ring.z*tan)));
  const centers=[projected(eyes[0]),[size/2,size/2],projected(0),projected(eyes[1])];
  const radius=ring.blackFrom*size/2;
  const rows=measure(data,size,centers,radius);
  const models=centers.map((c,k)=>({
    origin:['left camera','each eye','head middle','right camera'][k],
    centers:c.map(round), outside:rows.map(r=>r.outside[k]), errors:c.map((x,i)=>round(rows[i].median-x))
  }));
  console.log(JSON.stringify({...info,size,radius:round(radius),rows,models,
    limit:'Nonblack extents, not visibility or depth. An already black scene also counts black.'},null,2));
}

if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  if(root==='--self-test') controls();
  else if(root==='--field'){
    const {eyes,tan}=optics();
    console.log(JSON.stringify(field(eyes,tan),null,2));
  }else await inspect();
}
