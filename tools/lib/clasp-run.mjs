// R722. Three fresh visits to the installed game from its real title.
// The RGB dictionary only removes duplicates AFTER a fresh render.
// AMBER=out/work/amber561 node tools/lib/clasp-run.mjs run|read out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import sharp from 'sharp';
import {order,schedule,plans} from './clasp-live.mjs';
import {candidate,current} from './sunrise-build.mjs';
import {reference} from './quay-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/clasp569';
const xz=(args,input)=>execFileSync('xz',args,{input,maxBuffer:240*1024**2});
const metadata={file:'room.json.xz',pack:b=>xz(['-c','-4','-T1','--lzma2=dict=32MiB'],b),
  unpack:b=>xz(['-dc'],b)};
export async function open(dir=folder,ref=null){
  const {dictionary}=ref??await reference();
  const a=await restoreBatch(dir,{order,current,schedule,dictionary,metadata});
  eq(Object.keys(a.result),order);
  for(const mode of order)for(const {b,r} of a.result[mode].observations){
    if(r.night===1&&(r.phase==='night'||(r.phase==='caught'&&!r.caught.black))){
      assert(b.live.equals(b.held)&&b.live.equals(b.again),mode+' stopped draw drift');
    }else eq(Object.keys(b),['live']);
  }
  return a;
}
export async function capture(dir=folder){
  const visits=[],tapes=plans();
  eq(hash(tapes),'01ba586580915985b469db0718650a26037149481f52fe489f00e66ccbbb4148');
  await compare(process.cwd(),dir,order,candidate,schedule,async v=>{
    const p=tapes.cases[v.mode];
    eq([v.summary,v.commands,v.program,v.log.length,v.shots.map(s=>s.step)],
      [current,p.commands,p.program,p.packets,p.marks]);
    assert(v.card.includes('SwiftShader'));
    visits.push(v);
  });
  eq(visits.map(v=>v.mode),order);
  const ref=await reference();
  await save(dir,visits,ref.dictionary,metadata);
  const sets=await open(dir,ref);
  for(const v of visits)eq(hash(sets.result[v.mode].v),hash(v));
  return sets;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir=folder,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['run','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const {store}=op==='run'?await capture(dir):await open(dir);
  console.log('Clasp',hash(store),JSON.stringify(store));
}
