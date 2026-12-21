// R516. A full recording is the default. When the two machines keep
// their lossless originals, an explicit --samples run can still check
// both complete logs, the producer's signed-off file list, every image
// readout and the actual pixels of the eleven selected views. It reports
// which files were decoded here. It is never a substitute for the full
// postcheck on each recording machine.
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {sha,hash} from './listener-walk.mjs';
import {program,readVisit,stereo,transport} from './alarm-evidence.mjs';
import {route,eye} from './alarm-route.mjs';
import {compile} from './stride-live.mjs';
import {target} from './tablet-guard-target.mjs';

const eq=assert.deepEqual;
const samples={
  hold:['before','closing','closed','alert'],
  retake:['silence-4','silence-banked','silence-10','reset-4','reset-banked','reset-off','clear']
};
// SHA-256 of the exact stdout of each full decoder run, including all
// the individual file hashes, both program hashes and the RGB manifest.
const receipts={
  hold:'39ef247e55707f4ac53f4fa67d1f717a7b4609766ee1245756cc604e0b2aa50f',
  retake:'ef8b35b78c6a7a9278535cbeab68af044fc08e9cab5bb07267136f7fe6b03690'
};

export function inventory(v,p,files){
  eq(Object.keys(files).sort(),['visit.json.gz','observations.json.gz',...p.photos.map(k=>k+'.webp')].sort());
  eq(v.shots.map(s=>s.label),p.photos);
  const images=[];
  for(const s of v.shots){
    const k=p.labels.indexOf(s.label),r=v.log[k];
    eq([s.index,s.clock,s.step,s.frames.length],[k,r.clock,p.k[k],1],s.label);
    const [f]=s.frames,dims=[r.count,r.clock,r.game.steps,r.phase,r.views,r.prompt];
    eq(f.probe,dims);eq(f.frame,dims);
    eq(f.image.webp,files[s.label+'.webp']);
    for(const n of ['raw','rgb','webp'])assert(/^[a-f0-9]{64}$/.test(f.image[n]));
    eq(f.gl.length,2);assert(f.unlike>0);
    for(const [i,g] of f.gl.entries()){
      eq([g.eye,g.x,g.y,g.width,g.height],[i?'right':'left',i*eye,0,eye,eye]);
      assert(g.lit>0&&g.lit<=1&&g.mean>0&&g.mean<=255);
    }
    assert.notEqual(f.gl[0].hash,f.gl[1].hash);
    images.push([s.label,s.step,f.image.rgb]);
  }
  return {draws:images.length,rgb:hash(images)};
}

export async function load(dir,mode,build,part=false){
  const p=route(mode),local=part?{...p,photos:samples[mode]}:p;
  const record=readVisit(dir,local),{v,files:here}=record,network=transport(v,p,build);
  let files=here,remote=null;
  if(part){
    const path=dir+'.evidence';eq(realpathSync(path),resolve(path));
    const l=lstatSync(path);assert(l.isFile()&&l.size<10000);
    const bytes=read(path);eq(sha(bytes),receipts[mode]);
    const line=String(bytes);assert(/^EVIDENCE \{[^\n]+\}\n$/.test(line));
    const report=JSON.parse(line.slice(9));
    eq(report.program,program(p));files=report.files;remote=report.eyes;
    for(const [k,h] of Object.entries(here))eq(h,files[k],k);
  }
  const all=inventory(v,p,files);
  const shots=v.shots.filter(s=>local.photos.includes(s.label));
  const decoded=await stereo({...record,v:{...v,shots}},local);
  eq(all,remote??decoded);eq(decoded.draws,local.photos.length);
  const evidence={mode,network,program:program(p),observations:files['observations.json.gz'],
    visit:files['visit.json.gz'],all,decoded,local:local.photos,receipt:part?receipts[mode]:null,
    files:hash(Object.entries(files).sort())};
  return {...record,p,evidence};
}

export async function recordings(hold,retake,part=false){
  assert(hold&&retake&&resolve(hold)!==resolve(retake));
  const build=await compile(target.game,target.tree);
  try{return [await load(hold,'hold',build,part),await load(retake,'retake',build,part)];}
  finally{build.site.clean();}
}

export function options(args){
  const part=args[0]==='--samples';
  return [part,...args.slice(part?1:0)];
}
