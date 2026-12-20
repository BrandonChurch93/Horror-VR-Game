// R492 / R448. Read closed stereo captures without opening another XR session.
// node tools/lib/xr-opening-read.mjs CHECKOUT PRESENT_SHOTS PREVIOUS_SHOTS [--complete]
// The empty picture precedes the figure trials. This is NOT the same-step
// removal test: keep the 800 px floor-pose study and QA 16 separate.
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {candidate,sha} from './xr-split-evidence.mjs';
import {apart,contrast,sensitivity,selfTest} from './xr-booth-meter.mjs';

const eq=assert.deepEqual,n=320;
const archive={
  hidden:'caac70fc955b14fcef92e83b1012d9115d3bef199456c13c48a0be7bc4fdb79b',
  'hidden-statue-3m':'fc0747c102b2741c4409eb22ab59fa5f3b01cb616713d1a1b4d91fe7090b99e6',
  'hidden-statue-6m':'19a95dfa5f38fba7b30aa0c032e9278527c064ee76f03fc734d91efb5c4e6174',
  'hidden-statue-3m-flashlight-off':'aa8c9e52698032af5abac9b599be207daee80665ec79a9d235321e93e57fbe23',
  'hidden-statue-6m-flashlight-off':'906e3c7b9f6ba1550621d8a9f22cd97156254817caa79e21755d36901457fd4e'
};
const keys=Object.keys(archive);
const order=['empty','nearLit','farLit','near','far'];
async function image(dir,tag) {
  const p=join(dir,'eye-'+tag+'.png');
  eq(realpathSync(p),resolve(p));const st=lstatSync(p);assert(st.isFile());
  const raw=read(p);
  eq(raw.subarray(-12).toString('hex'),'0000000049454e44ae426082','incomplete PNG');
  const s=sharp(raw,{failOn:'warning',limitInputPixels:2*n*n}),m=await s.metadata();
  eq([m.width,m.height,m.format,m.space,m.channels,m.depth],[2*n,n,'png','srgb',4,'uchar']);
  const rgba=await s.raw().toBuffer(),rgb=Buffer.alloc(6*n*n);
  for(let p=0,j=0;p<rgba.length;p+=4){
    assert(rgba[p+3]===255);rgb[j++]=rgba[p];rgb[j++]=rgba[p+1];rgb[j++]=rgba[p+2];
  }
  eq(lstatSync(p).ino,st.ino);assert(raw.equals(read(p)));
  return {tag,bytes:raw.length,file:sha(raw),decoded:sha(rgb),rgb};
}

// Count every exact difference independently from the thresholded measure.
function delta(a,b) {
  const changed=apart(a,b,n);
  return changed.map(({eye,changed},e)=>{
    const samples=[];
    let unequal=0,maximum=0;
    for (let y=0;y<n;y++) for (let x=0;x<n;x++) {
      const j=((2*y+e)*n+x)*3;
      const d=Math.max(Math.abs(a[j]-b[j]),Math.abs(a[j+1]-b[j+1]),Math.abs(a[j+2]-b[j+2]));
      if (!d) continue;
      if (++unequal<=6) samples.push([x,y,[...a.subarray(j,j+3)],[...b.subarray(j,j+3)]]);
      maximum=Math.max(maximum,d);
    }
    assert(changed<=unequal);
    return {eye,unequal,maximum,overCutoff:changed,samples};
  });
}

function measure(a,b) {
  const pixels=apart(a,b,n),grid=contrast(a,b,n),offsets=sensitivity(a,b,n,grid);
  // Independent strict test: RGB sum change >= 10 on integer samples.
  // Luma changes are a diagnostic only; a dot at the head is not a body.
  return pixels.map((r,e)=>{
    const ys=new Map(),bounds=[n,n,-1,-1];
    let count=0,S=0,T=0,bright=0,dark=0;
    for (let x=0;x<n;x++) for (let y=0;y<n;y++) {
      const j=((y*2+e)*n+x)*3;
      const R=a[j]-b[j],G=a[j+1]-b[j+1],B=a[j+2]-b[j+2];
      if (Math.abs(R+G+B)>=10) {
        count++;S+=a[j]+a[j+1]+a[j+2];T+=b[j]+b[j+1]+b[j+2];
      }
      const change=2126*R+7152*G+722*B;
      if (Math.abs(change)<=120000) continue;
      if(change>0)bright++;else dark++;
      ys.set(y,(ys.get(y)??0)+1);
      bounds[0]=Math.min(x,bounds[0]);bounds[1]=Math.min(y,bounds[1]);
      bounds[2]=Math.max(x,bounds[2]);bounds[3]=Math.max(y,bounds[3]);
    }
    eq([r.changed,r.mean,r.other],[count,count?S/count/3:null,count?T/count/3:null]);
    const {clears,...cell}=grid[e];
    const {originsClearing,...phase}=offsets[e];
    return {...r,over12:{bright,dark,rows:ys.size,bounds:ys.size?bounds:null},cell,phase};
  });
}

export function checkReport(run,summary) {
  const h=run.hide,t=h.inn;
  eq([h.code,h.name,t.room,t.torch,t.lit.includes(t.room),t.way,t.aimed,t.shell.place,t.shell.dim],
    ['H5','Spray booth','workshop',false,false,[0,-1],false,[31.3,1.62,8.9],.25]);
  const shots=run.pictures.filter(p=>keys.includes(p.tag));
  eq(shots.map(p=>p.tag),keys);
  for (let j=0;j<shots.length;j++) {
    const {file,phase,catchStep,step}=shots[j];
    eq([phase,catchStep,file],['night',null,summary.frames[order[j]].path]);
    assert(Number.isSafeInteger(step)&&step>(shots[j-1]?.step??0));
  }
  eq(t.figs.map(r=>[r.far,r.light]),[[3,true],[6,true],[3,false],[6,false]]);
  const form=r=>({n:r.changed,of:r.of,a:r.mean,b:r.other});
  // The owner saves only the *left* omitted-frame readings, not those
  // images. Compare like quantities; do not substitute an unlit empty
  // room for a lit omitted capture. There is no owner 6 m beam pair.
  const c=summary.pairs;
  eq(t.figs.slice(2).map(r=>r.fig),[form(c.near[0]),form(c.far[0])]);
  eq(t.reach,form(c.beamNear[0]));
  return {steps:shots.map(p=>p.step),noise:t.figs.map(f=>f.noise.n),
    litOwnerOnly:t.figs.slice(0,2).map(f=>f.fig),darkAgrees:true,beam3Agrees:true};
}

export async function opening(root,here,prior,complete=false) {
  const c=candidate(root);
  assert(/^out\/work\/[a-zA-Z0-9-]+$/.test(here));
  const frames={},rgb={};
  for(const [i,tag] of keys.entries()){
    const earlier=await image(prior,tag);
    eq(earlier.file,archive[tag]);
    const {rgb:b,...info}=await image(join(root,here),tag);
    const path=here+'/eye-'+tag+'.png',vsEarlier=delta(b,earlier.rgb);
    const name=order[i];rgb[name]=b;
    frames[name]={...info,path,earlier:earlier.file,vsEarlier};
  }
  eq(new Set(Object.values(frames).map(f=>f.decoded)).size,keys.length,'repeated view');
  const {empty,near,far,nearLit,farLit}=rgb;
  const pairs={near:measure(near,empty),far:measure(far,empty),
    beamNear:measure(nearLit,near),beamFar:measure(farLit,far)};
  const summary={identity:c.identity,eye:n,frames,pairs};
  if(complete) {
    const {runs:[run],pictures}=c.reports(1);
    for(const r of Object.values(frames))eq(pictures.find(p=>p.path===r.path)?.sha256,r.file);
    summary.owner=checkReport(run,summary);
  }
  return {summary,rgb};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,dir,old,op,...rest]=process.argv.slice(2);
  assert(root&&old&&[undefined,'--complete'].includes(op)&&!rest.length);
  selfTest();
  const {summary:s}=await opening(root,dir,old,op==='--complete');
  console.log(s.owner?'Checked against part 1 only':'Closed pictures only. No report read.');
  for(const [id,row] of Object.entries(s.frames)) console.log(id,row.file,row.vsEarlier.map(r=>r.unequal));
  for(const [id,row] of Object.entries(s.pairs))
    console.log(id,row.map(r=>[r.changed,r.mean,r.other,r.over12,r.cell.changed,r.phase.countRange]));
  console.log(JSON.stringify(s));
}
