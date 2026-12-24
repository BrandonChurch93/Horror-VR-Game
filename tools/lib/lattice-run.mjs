// R669. One package, unchanged from the accepted shrine-grip build.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity,programs as prior} from './jamb-run.mjs';
import {openPackage} from './shroud-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,plans,schedule,tests} from './lattice-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='03d8da8557a4d0defc86933a8507295413a5dbb16588a54a780b90967deff30a';
export async function cloud(w,measure){
  const dir=x=>join(w,'lattice516-'+x),raw=read(join(dir('stage'),'tests.json'));
  eq(sha(raw),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'lattice516');
  eq(Object.keys(out.visits),order);
  const {packets,shots,logs,drift}=out.totals,all=Object.values(JSON.parse(raw).cases);
  eq([logs,packets,shots,drift],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0),0]);
  const {pairs}=await import('./lattice-check.mjs');
  out.pairs=pairs(out.visits);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'jamb515-stage'),dest=join(w,'lattice516-stage'),soft=join(w,'lattice516-control');
  const expected=identity(w),build=x=>openPackage(x,expected);
  eq(sha(read(join(prev,'tests.json'))),prior);
  eq(sha(read(join(w,'jamb515-cloud','receipt.json'))),'4b7e20867f04b1d998b2dc92643a7cd061536da1d05e05243c69f7ddfdef1bd5');
  const test=plans();
  eq(sha(JSON.stringify(test)+'\n'),programs);
  const tablet=join(w,'lattice516-tablet');
  if(op==='software')await compare(prev,soft,tests,build,schedule);
  else if(op==='wait'){
    // Reuse the two complete controls. An initial catch gap exceeded
    // one packet. On the delayed control a feed refresh fell inside a
    // subtraction. The new marks change no controls and no time steps.
    eq(sha(read(join(soft,'dark-visit.json.gz'))),'4445bcd96fb531ff16d9eb32ddd0bf1dc095f75ba56388f0b33899243e0171fa');
    eq(sha(read(join(tablet,'read-visit.json.gz'))),'cde0a880211189fa8a40894b531495870ea5c23cb39395f9716031282e46401b');
    const late=join(w,'lattice516-late');
    await compare(prev,late,tests.slice(2),build,schedule);
    for(const src of [tablet,late])for(const key of fs.readdirSync(src)){
      assert(/^(read|wait)-(visit\.json\.gz|\d+\.png)$/.test(key));
      fs.linkSync(join(src,key),join(soft,key));
    }
  }
  else if(op==='stage'){
    await stage(prev,dest,prev,build,null,()=>test);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(build(dest).summary,expected);
    eq(JSON.parse(read(join(dest,'site.json'))),{game:JSON.parse(read(join(prev,'site.json'))).game});
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./lattice-check.mjs');
    await software([[soft,expected]],tests,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats,pairs,totals}=await cloud(w);
    console.log('Lattice readings',receipt,hash(stats),JSON.stringify({totals,pairs}));
  }
}
