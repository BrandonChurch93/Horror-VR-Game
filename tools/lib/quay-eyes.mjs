// R715: feedback from the two submitted eye buffers at each selected
// step. An entry cut is distinct from the end of the catch. Re-use
// the R714 test without weakening its original assertions.
// node tools/lib/quay-eyes.mjs [out/work/QUAY]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,rules,map} from './listener-walk.mjs';
import {dock,sample,measure as baseline} from './amber-eyes.mjs';
import {order} from './amber-route.mjs';
import {schedule,ages} from './amber-live.mjs';
import {pair} from './quay-run.mjs';
import {vanGap} from './quay-source.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const oldEyes='85913d33808e477e361c24792c5738e9f07777099c7f708dae05a188250953a4';
const van=map.furn.find(o=>o.id==='van'),step=3466;
const compact=q=>({
  height:q.head[1],cut:q.entry.cut,veil:q.veil,black:q.black,head:q.catchHead,bulb:q.bulb,
  eyes:q.eyes.map(e=>({mean:e.mean,body:e.bodyStrong,projection:e.projected,
    head:e.head,bulb:e.bulb.strong,ray:e.centre?.inFrame?(e.centre.name??'clear'):'outside'})),
});
export async function measure(data,verbose=false){
  return inspect(data,verbose,null);
}
export async function inspect({before,after},verbose,shape){
  const base=await baseline(before);
  eq(hash(base),oldEyes);
  const {faces,file,digest,groups}=await dock(),rows=[],focus=[];
  eq([file,digest,groups],[base.file,base.digest,base.groups]);
  const unchanged={dark:0,light:0},gaps=[];
  for(const m of order){
    const p=schedule(m),{v,observations}=after.result[m];
    eq(v.requests.filter(r=>r.key===file).map(r=>r.hash),[digest]);
    for(const o of observations){
      const q=sample(p,o,faces),a=base.rows[rows.length];
      rows.push(q);eq([q.mode,q.k,q.age],[a.mode,a.k,a.age]);
      if(m==='dark'||q.k<step){
        eq(q,a);unchanged[m]++;
        if(m==='dark'||q.k!==step-1)continue;
      }
      const {k,age}=q;
      for(const eye of o.s.draw.eyes){
        const [x,y,z]=eye.view.slice(12,15),gap=vanGap(van,x,z);
        assert(gap>XR.dark.wallFrom&&y>XR.dark.wallFrom);
        gaps.push(gap);
      }
      eq([q.head[1],q.body,q.phase,q.entry.hiding,q.entry.eye,q.entry.lift,q.entry.dark,q.entry.cut],
        [rules.hand.crouch,k===step?'entering':'free',k===step?'caught':'night',false,null,0,0,0]);
      eq([q.head[0],q.head[2],q.t,q.black,q.veil,q.active],
        [a.head[0],a.head[2],a.t,a.black,Number(a.black),a.active]);
      eq(q.black,age===ages.at(-1));
      for(const e of q.eyes){
        if(q.black)eq([e.mean,e.body,e.bulb.changed],[0,0,0]);
        else assert(e.mean>0);
      }
      if(k===step&&!q.black&&shape)shape(q,a);
      else if(k===step&&!q.black){
        eq(q.eyes.map(e=>e.projected),a.eyes.map(e=>e.projected));
        for(const name of ['feet','catchHead','bulb']){
          const d=q[name].map((x,i)=>round(x-a[name][i]));
          eq(d,[0,round(rules.hand.crouch-map.hides[1].eye),0]);
        }
      }
      const row={age:k-step+age,before:compact(a),after:compact(q)};
      if(verbose)console.log('Pair',JSON.stringify(row));
      focus.push(row);
    }
  }
  eq(focus.map(x=>x.age),[-1,0,...ages]);
  eq([rows.length,unchanged],[50,{dark:25,light:16}]);
  const summary={unchanged,stock:oldEyes,minimumHorizontalGap:round(Math.min(...gaps)),
    before:focus.filter(o=>o.age>=0&&!o.before.black&&o.before.bulb[1]<0).map(x=>x.age),
    after:focus.filter(o=>o.age>=0&&!o.after.black&&o.after.bulb[1]<0).map(x=>x.age)};
  return {store:after.store,digest,summary,focus,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const r=await measure(await pair(process.argv[2]),true);
  console.log('Measured Quay',hash(r),JSON.stringify(r.summary));
}
