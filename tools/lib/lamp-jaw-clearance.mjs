// R447 is not a pass for R475. Compare the full failing sweep and
// the standing control separately. Do not ignore sub-millimetre flags.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {inspectBuild,reaching} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {actorOf} from './creature-geometry.mjs';

const [old,next,oldLow,newLow,oldStand,newStand,...extra]=process.argv.slice(2);
assert(newStand&&!extra.length&&new Set([old,next,oldLow,newLow,oldStand,newStand]).size===6);
const eq=assert.deepEqual;
const a=inspectBuild(old),b=inspectBuild(next);
eq(a.summary.game,reaching.game);eq(b.site.git('rev-parse','HEAD^^'),a.summary.game);
eq(b.site.git('diff','--name-only','HEAD^','HEAD'),'src/creatures/standins.js');
async function jawLabel({site}){
  // Reconstruct the diagnostic's labels by object identity, not by
  // guessing which box was nearest. Pin its naming code and grid.
  eq(sha(site.read('tools/eyeclear.mjs')),'51db96e1f07fe2b4086c6b309b2af9a7d1a39895a5450e7819c1f66c1c2efd03');
  const {buildCreatures}=await site.load('src/creatures/standins.js');
  const actor=actorOf(buildCreatures,1),r=actor.r,labels=new Map();
  for(const [k,value] of Object.entries(r)){
    if(k==='root')continue;
    const list=Array.isArray(value);
    for(const [i,root] of (list?value:[value]).entries()){
      if(!root?.isObject3D)continue;
      root.traverse(m=>{
        if(!m.isMesh||labels.has(m)&&root===r.body)return;
        if(m===root||m.parent===root||!labels.has(m))labels.set(m,list?k+' '+i:k);
      });
    }
  }
  r.jaw?.traverse(m=>{if(m.isMesh)labels.set(m,'mouth');});
  const parts=actor.parts.map(p=>[p.name,labels.get(p.mesh)]);
  eq(parts.length,labels.size);eq(labels.get(r.head),'head');
  eq(labels.get(actor.piece('upper neck').mesh),'n2');
  const jaw=labels.get(actor.piece('jaw').mesh);
  assert(jaw);eq(parts.filter(v=>v[1]===jaw),[['jaw',jaw]]);
  console.log('Lamplighter mesh / label',site.git('rev-parse','--short','HEAD'),JSON.stringify(parts));
  const inside=r.maw?labels.get(actor.piece('maw').mesh):null;
  if(inside)eq(parts.filter(v=>v[1]===inside),[['maw',inside]]);
  return {jaw,inside,names:[...new Set(labels.values())].sort()};
}
const l=await jawLabel(a),r=await jawLabel(b);eq(l.jaw,'n3');
eq([l.inside,r.jaw,r.inside],[null,'mouth','maw']);
const key=v=>v.who+' '+v.part;
const bad=v=>Boolean(v.stepsNearer||v.stepsInside||v.stepsCut)||v.nearest<.05||v.deep!==null&&v.deep<.05;
function read(path,id,low){
  const buf=readFileSync(path),{rows,smaller,...grid}=JSON.parse(buf);
  eq([grid.eye,grid.far,grid.least,grid.view,grid.fine,grid.stepsASecond,grid.lastStep],
    [low?'1.2,1.62,1.7,1.95':'1.62,1.7','0.4,0.7,1.0,1.5',.05,55,2,60,84]);
  eq(rows.filter(v=>v.who==='lamp').map(v=>v.part).sort(),id.names);
  eq(rows.length,id.names.length+17);eq(new Set(rows.map(key)).size,rows.length);
  for(const v of rows){
    assert(Number.isFinite(v.nearest)&&(v.deep===null||Number.isFinite(v.deep)));
    for(const k of ['stepsNearer','stepsInside','stepsCut'])eq(typeof v[k],'string');
  }
  const jaw=rows.find(v=>key(v)==='lamp '+id.jaw),inside=rows.find(v=>key(v)==='lamp '+id.inside);
  const others=rows.filter(v=>v!==jaw&&v!==inside);
  const failures=others.filter(bad);
  eq(failures.map(key).sort(),low?['lamp body','lamp head','lamp neck']:[]);
  for(const v of failures)eq([v.at.eye,v.deepAt.eye],[1.2,1.2]);
  console.log('Grid',path,sha(buf),rows.some(bad)?'FAIL':'PASS',rows.filter(bad).map(key));
  console.log('Jaw',JSON.stringify(jaw));
  if(id.inside){
    console.log('Mouth interior',JSON.stringify(inside));
    assert(!bad(inside),'added interior must clear the near plane');
  }
  return {jaw,other:{grid,others,smaller:smaller.filter(s=>s.part!=='lamp jaw')}};
}
for(const [low,left,right] of [[true,oldLow,newLow],[false,oldStand,newStand]]){
  const was=read(left,l,low),now=read(right,r,low);
  eq(was.other,now.other,'non-mouth change in clearance grid');
  eq(bad(was.jaw),low);
  assert(!bad(now.jaw),'new jaw must clear the near plane');
  console.log(low?'Full grid still FAILS at 1.20 m':'Standing control clear',
    'unchanged non-jaw records',was.other.others.length);
}
a.site.clean();b.site.clean();
