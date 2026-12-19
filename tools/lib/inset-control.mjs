// node tools/lib/inset-control.mjs CHECKOUT WITNESS DIR [DIR]
// Is the measuring tool itself moving the hands or changing any pixels?
// This answers on the unmodified game before a door is substituted.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {mounted} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {plan,visit} from './pa-check.mjs';
import {gloves,compareReadings,triangles} from './inset-record.mjs';
import {drawFaces,geometryControls,block,gap} from './inset-arc.mjs';

const [dir,file,...list]=process.argv.slice(2),eq=assert.deepEqual;
for(const path of [dir,file,...list])eq(dirname(resolve(path)),resolve('out/work'));
assert(list.length&&list.length<=2);
const bytes=read(file),w=JSON.parse(bytes),p=await plan(dir,mounted);
eq([w.game,w.tree],[mounted.game,mounted.tree]);
const report={baseline:sha(bytes),controls:geometryControls(),visits:{}};
const oak=drawFaces(p.wood.geometry[0].geom,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],'fixed oak');
for(const d of list){
  const side=d.split('-').at(-1);
  assert(['left','right'].includes(side)&&!report.visits[side]);
  const old=w.visits['new-'+side],a=await visit(old.dir,p,side),b=await visit(d,p,side);
  eq([a.metadata.session,a.metadata.images],[old.session,old.images]);
  compareReadings(a,b);
  const data=gloves(b.a,p),{skin,history}=b.a;
  const hits={};
  for(const [i,t] of history.hand.entries()){
    if(!['align','grip','swing1','swing2','swing3','swing4','socket','out2','out4'].includes(t.tag))continue;
    const row=skin.rows[i],work=triangles(skin,row.working);
    const leaf=gap(work,oak),plug=gap(block(row.slide,'plug'),oak);
    hits[t.tag]=[leaf.pairs,leaf.gapMm,plug.pairs,plug.gapMm];
    console.log(side,t.tag,'working v fixed oak / plug v fixed oak',hits[t.tag]);
  }
  console.log(side,'bounds mm',JSON.stringify(data.labels.park),'grip error mm',data.gripErrorMm);
  console.log(side,'verified',data.rows,'steps,',data.distinct,'distinct meshes,',b.metadata.draws,
    'unaltered frames,',b.metadata.rules,'unaltered rules; session',b.metadata.session);
  report.visits[side]={data,hits,control:old.session,session:b.metadata.session};
}
p.m.pkg.site.clean();
console.log('Instrument controls',report.controls);
console.log('GLOVE CONTROL',digest(report));
