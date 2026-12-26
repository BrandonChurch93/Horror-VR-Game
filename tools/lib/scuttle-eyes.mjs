// R744. Repeat the two 640-square depth tests at each of the 85
// pre-black simulation steps, starting at contact. No colour or fog.
// node tools/lib/scuttle-eyes.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz} from './listener-walk.mjs';
import {check} from './scuttle-check.mjs';
import {parts,front,round} from './scuttle-scene.mjs';
const eq=assert.deepStrictEqual;
export const resolution=640;
export const motionSeal='44c2a8d8ef89e54dafce5c349110e5ab5d9e3e1d83448a2e1ba2cdc8ba0e319c';
export const eyeSeal='eefb829c3c0df1649239ae60d3f891c3ea52928c74d16dac8bd004c2a4c6b406';
const lenses='a2da655b5f3ce76027089c332d064d6cce94e86b35b320f263547fc8f2904aef';
const phases=['stock','trial'];
const counts=['through','head','jaw','ear0','ear1','front0','front1'];
function value(o,key){
  return key==='through'?o.through:o.count[key]??0;
}
function pair(eyes,key){return eyes.map(e=>value(e,key));}
function minima(rows,version){
  const a=rows.filter(q=>q.fade===0);eq([a.length,a[0].t,a.at(-1).t],[68,17,84]);
  return Object.fromEntries(counts.map(k=>[k,[0,1].map(i=>{
    const n=a.map(q=>value(q[version][i],k)),v=Math.min(...n);
    return [v,a[n.indexOf(v)].t,n.filter(x=>x===0).length];
  })]));
}
function first(rows,version){
  return Object.fromEntries(counts.map(k=>[k,[0,1].map(i=>
    rows.find(q=>value(q[version][i],k))?.t??null)]));
}
function geometry(r){
  eq([r.n,r.total,r.gap,r.lenses],[8,681,.0005,lenses]);
  eq(r.hits,{});eq(Object.keys(r.clashes),['body/head']);
  eq(r.clashes['body/head'].count,674);
  for(const k of ['left','right','centre'])assert(r.mins[k][0]>.25);
  assert(r.mins.axis[0]>.04&&r.mins.floor[0]>0&&r.mins.plaster[0]>0);
  const full=r.cross['whole head'];
  eq([full.first,full.last,full.count],[15.375,20.5,42]);
  eq([r.base['torch/left'].first,r.base['hand: left/right'].first,r.base['hand: right/left'].first],[1,1,1]);
  eq(hash(r),motionSeal);
}
// The optional shorter run regenerates selected eye rows for the
// contacts. Neither mode interpolates a picture or reuses the other eye.
export async function stereo(emit=()=>{},select=null,observe=()=>{}){
  const rows=[];
  const motion=await check(8,sample=>{
    observe(sample);
    const {ctx,q,alt,readEye,row}=sample;
    const {t,fade}=row;
    if(t<0||(select&&!select.has(t)))return;
    // Body time freezes at contact. Only the catch advances.
    eq([ctx.k,ctx.age,ctx.state.catch.steps],[16066,t,t]);
    eq(fade,round(Math.max(0,(17-t)/18)));eq(hz,60);
    eq([q.pane,q.grip,alt.pane,alt.grip],[null,[],null,[]]);
    eq(q.lenses,alt.lenses);eq(row.view,hash(q.lenses));
    const result={...row,k:ctx.k};
    for(const [j,frame] of [q,alt].entries()){
      const tag=phases[j];
      const data=frame.lenses.map((_,i)=>readEye(frame,i,resolution));
      const eyes=data.map(e=>e.out);eq(eyes.length,2);
      result[tag]=eyes;
      for(const e of eyes){
        eq(e.through,parts.reduce((s,k)=>s+value(e,k),0));
        eq(Object.values(e.count).reduce((s,k)=>s+k,0),resolution**2);
        if(t>=17&&j)assert(e.through&&e.projected);
      }
      emit(tag,row,data);
    }
    rows.push(result);
  });
  geometry(motion);
  if(select){eq(rows.map(r=>r.t),[...select]);return {motion,rows};}
  eq(rows.map(q=>q.t),Array.from({length:85},(_,k)=>k));
  eq(rows[17].stock.map(e=>e.overHead),[{corridor_metal:52366},{corridor_metal:52468}]);
  eq(pair(rows[17].stock,'jaw'),[1025,1021]);eq(pair(rows[17].stock,'head'),[0,0]);
  eq(pair(rows[19].stock,'head'),[52912,52946]);
  assert(rows[17].z[0]>front&&rows[22].z[0]<front);
  let rays=0,metal=0;
  for(const q of rows){
    for(const tag of phases)for(const e of q[tag])rays+=e.rays.length;
    for(const e of q.trial)metal+=e.overHead.corridor_metal??0;
  }
  const summary={poses:motionSeal,frames:rows.length,eyes:4*rows.length,lenses,rays,
    metal,first:phases.map(k=>first(rows,k)),min:phases.map(k=>minima(rows,k)),rows:hash(rows)};
  eq(summary.first[0].head,[18,18]);eq(summary.first[1].head,[14,14]);
  eq([metal,summary.eyes,rays],[0,340,1734]);
  for(const k of ['head','jaw','ear0','ear1']){
    assert(summary.min[1][k].every(([n,,missing])=>n>0&&missing===0));
  }
  eq(pair(rows[17].trial,'head'),[21080,20335]);
  eq(pair(rows[84].stock,'through'),[330522,334979]);
  eq(pair(rows[84].trial,'through'),[118302,118185]);
  eq(hash(summary),eyeSeal);
  return {motion,rows,summary};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {rows,summary}=await stereo();
  for(const r of rows.filter(q=>q.t>=13&&q.t<=24||[30,42,60,84].includes(q.t))){
    console.log('Step',r.t,r.fade,...phases.map(k=>JSON.stringify(counts.map(c=>pair(r[k],c)))));
  }
  console.log('Both',hash(summary),JSON.stringify(summary));
}
