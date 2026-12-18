// Lead QA R442. Would centring the unchanged aperture in each eye be
// sufficient? This is a bound on the rendered signal, not a new renderer.
// node tools/lib/xr-edge-footprint.mjs [--require-signal] <aligned study> [<second size>]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {XR} from '../../src/xr/numbers.js';
import {measure,optics} from './xr-edge-read.mjs';
import {profile} from './xr-edge-field.mjs';
import {readPair,sha} from './xr-edge-pair.mjs';
import {compareFigure} from './figure-contrast.mjs';

const digits=x=>+x.toFixed(5);
const {eyes,tan}=optics();
const active=XR.edge.on;
let ring;
try{XR.edge.on=true;ring=profile(tan);}finally{XR.edge.on=active;}
assert.equal(active,false);

function locate(shown,without,e,n,cx){
  let total=0,inner=0,outer=0,solid=0,interior=0,touch=0;
  let nearest=Infinity,farthest=0;
  const {clearInside,blackFrom,blackUntil}=ring;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const j=3*(2*n*y+e*n+x);
    if(shown[j]===without[j]&&shown[j+1]===without[j+1]&&shown[j+2]===without[j+2])continue;
    const r=Math.hypot(x+.5-cx,y+.5-n/2);
    nearest=Math.min(nearest,r);
    farthest=Math.max(farthest,r);
    if(x===0||x===n-1||y===0||y===n-1)touch++;
    const opaque=r>blackFrom*n/2 && r<blackUntil*n/2;
    if(opaque)solid++;
    // The whole square, not just its centre, lies outside the soft edge
    // if its radius exceeds the outer bound by half a pixel diagonal.
    if(r-Math.SQRT1_2>blackFrom*n/2 && r+Math.SQRT1_2<blackUntil*n/2)interior++;
    if(r<clearInside*n/2)inner++;
    if(r>=blackUntil*n/2)outer++;
    total++;
  }
  return {cx:digits(cx),total,solid,interior,inner,outer,touch,
    nearest:total?digits(nearest):null,farthest:total?digits(farthest):null,
    clearance:total?digits(nearest-blackFrom*n/2):null,
    entirelyInsideOpaqueBand:total>0 && interior===total};
}

// Apply the existing figure comparison to one eye at a time. It normally
// expects shown / empty / empty-again. Here the exact repeat is of shown,
// so compare in reverse, then reverse the sign count (never the threshold).
function contrast([body,empty,restored],n,e){
  const one=b=>{
    const stride=3*n,out=Buffer.alloc(n*stride);
    assert.equal(b.length,2*out.length);
    for(let y=0;y<n;y++){
      const start=(2*y+e)*stride;
      b.copy(out,y*stride,start,start+stride);
    }
    return out;
  };
  const c=compareFigure({width:n,height:n,channels:3,
    shown:one(empty),empty:one(body),repeat:one(restored)});
  assert(c.repeatChecked && !c.invalidCount && c.grid.every(g=>g.dust===0));
  return {squares:c.original.squares,darker:c.original.squares-c.original.darker,
    meanDifference:c.original.by,original:c.original.contrast,
    atOtherOrigins:c.contrastCount-Number(c.original.contrast),range:c.squareRange,means:c.meanRange};
}

async function inspect(dir){
  const bytes=readFileSync(join(dir,'study.json')),study=JSON.parse(bytes);
  const n=study.eyePixels;
  assert.equal(study.title,'aligned');
  const centers=[eyes.map(r=>n/2*(1+(eyes[0]-r)/(ring.z*tan))),[n/2,n/2]];
  const radius=ring.blackFrom*n/2,rows=[],facing=[];
  const result=await readPair(dir,(row,[off,on])=>{
    if(!row.yaw){
      // readPair has already required equality in all three captures.
      facing.push({actor:row.actor,eyes:[0,1].map(e=>contrast(off,n,e))});
      return;
    }
    const image=measure(on[0],n,centers,radius);
    const samples=row.eyes.map((eye,e)=>{
      const [current,centered]=centers.map(c=>locate(off[0],off[1],e,n,c[e]));
      assert.equal(eye.changedOff,current.total);assert.equal(eye.changedOff,centered.total);
      assert.equal(current.touch,centered.touch);
      assert.equal(image[e].outside[0],0,'Optical model did not enclose every nonblack sample');
      const control=contrast(off,n,e),border=contrast(on,n,e);
      if(!eye.changedOn)assert.deepEqual(border.range,[0,0]);
      return {eye:eye.eye,aperture:image[e],off:eye.changedOff,on:eye.changedOn,black:eye.blackened,
        observed:eye.result,current,centered,control,border};
    });
    rows.push({actor:row.actor,steps:row.steps,samples});
  });
  // The comparison of resolutions must be the same experiment, including
  // light, state, omissions, part counts and held steps. Do not compare
  // individual pixel locations across unequal grids.
  const state=study.visits.map(v=>({edge:v.edge,titleSteps:v.titleSteps,
    cases:v.cases.map(({state,parts,frames})=>({state,parts,shots:frames.map(f=>[f.step,f.masked])}))}));
  for(const v of study.visits)for(const [i,c] of v.cases.entries()){
    const fingerprint=[+v.edge,c.state.figure.name,i%2].join('-')+'.json';
    assert.deepEqual(c,JSON.parse(readFileSync(join(dir,fingerprint))));
    assert(c.frames.every((f,j)=>Number.isInteger(f.picture)&&f.picture>0&&(!j||f.picture>c.frames[j-1].picture)));
  }
  assert.equal(rows.length,3);
  assert.deepEqual(facing.map(c=>c.actor),rows.map(c=>c.actor));
  return {sha:sha(bytes),rev:result.rev,eyePixels:n,state,opaqueFrom:digits(radius),facing,rows};
}

// A necessary condition, not an assertion that a player sees a creature.
// One eye going blank fails. No reference figure is a bad comparison, not
// evidence for or against the option. Same JSON in both modes.
function lostEyes(studies){
  const lost=[];
  for(const {eyePixels,rows} of studies)for(const {actor,samples} of rows){
    assert.deepEqual(samples.map(s=>s.eye),['left','right']);
    for(const {eye,off,on} of samples){
      assert(Number.isSafeInteger(off)&&off>0,'No reference figure for '+actor+' '+eye);
      assert(Number.isSafeInteger(on)&&on>=0);
      if(!on)lost.push({eyePixels,actor,eye});
    }
  }
  return lost;
}

function control(){
  const demo=(off,on)=>[{eyePixels:80,rows:[{actor:'control',samples:[
    {eye:'left',off:3,on:2},{eye:'right',off,on}]}]}];
  assert.deepEqual(lostEyes(demo(5,1)),[]);
  assert.deepEqual(lostEyes(demo(5,0)),[{eyePixels:80,actor:'control',eye:'right'}]);
  assert.throws(()=>lostEyes(demo(0,0)),/No reference figure/);
  const n=80,b=Buffer.alloc(6*n*n,11),p=Buffer.from(b),cx=n/2,cy=n/2;
  assert(!locate(b,p,0,n,cx).entirelyInsideOpaqueBand);
  p[3*(2*n*cy+n-1)]--;
  const outer=locate(p,b,0,n,cx);
  assert.equal(outer.total,1);assert.equal(outer.touch,1);assert(outer.entirelyInsideOpaqueBand);
  assert.equal(locate(p,b,1,n,cx).total,0);
  const edge=locate(p,b,0,n,n-.5-ring.blackFrom*cx-.05);
  assert.equal(edge.solid,1);assert.equal(edge.interior,0);assert(!edge.entirelyInsideOpaqueBand);
  p[3*(2*n*cy+cx)+2]++;
  const mixed=locate(p,b,0,n,cx);
  assert.equal(mixed.total,2);assert.equal(mixed.inner,1);assert(!mixed.entirelyInsideOpaqueBand);
  // Different signs and levels in the two eyes; exactly twelve is excluded.
  const grey=Buffer.alloc(b.length,50),pos=Buffer.from(grey);
  for(let y=0;y<16;y++){
    const first=6*n*y;
    pos.fill(34,first,first+36);
    pos.fill(62,first+36,first+48);
    pos.fill(70,first+3*n,first+3*n+24);
  }
  const pair=[pos,grey,pos],l=contrast(pair,n,0),r=contrast(pair,n,1);
  assert.deepEqual([l.squares,l.darker,l.meanDifference,l.original],[12,12,16,true]);
  assert.deepEqual([r.squares,r.darker,r.meanDifference,r.original],[8,0,20,false]);
  assert.throws(()=>contrast([pos,grey,grey],n,0));
  console.log('Missing signal, one channel, edge of frame, other eye, subpixel clearance, partial loss, sign, repeat and grid thresholds checked.');
}

const strict=process.argv[2]==='--require-signal';
const dirs=process.argv.slice(strict?3:2);
if(dirs[0]==='--self-test')control();
else{
  assert(dirs.length===1||dirs.length===2);
  const studies=[];
  for(const dir of dirs)studies.push(await inspect(dir));
  if(studies.length>1){
    assert.notEqual(studies[0].eyePixels,studies[1].eyePixels);
    assert.deepEqual(studies[0].state,studies[1].state);
  }
  console.log(JSON.stringify({stateDigest:sha(JSON.stringify(studies[0].state)),
    studies:studies.map(({state,...measured})=>measured),
    limit:'Observed: geometry removed with lights retained. Grids test contrast, not recognition. Centred: geometric bound only, no new drawing or comfort claim.'},null,2));
  if(strict&&lostEyes(studies).length)process.exitCode=2;
}
