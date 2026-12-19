// node tools/lib/inset-dip-check.mjs GAME_DIR INSET_REPORT SKIN_PREFIX FIRST SECOND DIP_PREFIX write|read OUT [regression]
// These are the EMULATED grips on the game, not a visit with the
// second model mounted. Fit the model to each recorded closed-hand
// mesh offline. By default a fault or unresolved touch fails the check.
import assert from 'node:assert/strict';
import {saved,receipt,hands,local,second} from './inset-saved.mjs';
import {heldVisit,hold} from './inset-hold.mjs';
import {labelled} from './inset-depth.mjs';
import {opposite} from './inset-envelope.mjs';
import {triangles,mm,points} from './inset-record.mjs';
import {contact} from './repair-grasp-geometry.mjs';
import {block,geometryControls} from './inset-arc.mjs';
import {reference} from './plug-check.mjs';

const eq=assert.deepEqual,args=process.argv.slice(2),[prefix,action,out,mode]=args.slice(5);
assert(args.length===8||args.length===9&&mode==='regression');local(prefix,out);
const {inputs,p,next,views}=await saved(...args.slice(0,5));
const guards=[],visits={},fit={},bad=[];
function reject(label,f){
  assert.throws(f,assert.AssertionError,label);guards.push(label);
}
function probe(a,base){
  const test=(name,changed)=>reject(a.hand+' '+name,()=>hold({...a,...changed},base,p));
  const when=(list,k,patch)=>list.map(x=>x.k!==k?x:{...x,...patch});
  const change=(name,patch,k=2901)=>test(name,{history:{...a.history,hand:when(a.history.hand,k,patch)}});
  change('button only',{held:[false,false]});
  change('wrong handle',{held:[false,true]});
  change('unearned quarter',{worked:.25});
  change('hatch movement',{travel:[.25,0]});
  change('centre missed',{grip:[.48,1.549,36.8]},2912);
  change('late release',{grab:true},2917);
  test('released and caught again',{counters:when(a.counters,2901,{takes:2,lets:1})});
  test('outside hold',{counters:when(a.counters,2901,{off:.201})});
  test('unearned motion',{counters:when(a.counters,2901,{ahead:.012})});
  const i=a.skin.rows.find(q=>q.k===2901).working;
  const shapes=a.skin.shapes.map((q,j)=>j===i?{...q,xyz:q.xyz.map((v,n)=>n===1?v+.003:v)}:q);
  test('moved glove vertex',{skin:{...a.skin,shapes}});
}
function measure(hand,solid){
  const {pairs,byMesh,gapMm,witness,nearest}=contact(hand,solid);
  eq(pairs,Object.values(byMesh).reduce((a,b)=>a+b,0));
  assert(gapMm>=0&&Number.isFinite(gapMm));
  return {pairs,byMesh,gapMm,witness,nearest};
}
function lowPath(a,base,meta,parts){
  const {skin}=a;
  const lower=parts.wood.filter(q=>q.name==='bottom board'||q.name==='pull foot');
  const boardTopMm=mm(Math.max(...lower.flatMap(q=>q.p.map(v=>v.y))));
  const byShape=new Map(),rows=[];
  for(const x of meta.progress.path){
    const r=skin.rows[x.index],id=r.working;
    eq(r.k,x.k);
    if(!byShape.has(id)){
      const hand=triangles(skin,id),ys=points(skin.shapes[id]).map(q=>q[1]);
      const measures={};
      for(const [name,solid] of Object.entries({...parts,temporary:block(r.bar,'temporary grip')}))
        measures[name]=measure(hand,solid);
      byShape.set(id,{lowMm:mm(Math.min(...ys)),highMm:mm(Math.max(...ys)),...measures});
    }
    const row={tag:x.tag,k:x.k,held:x.held,downMm:x.downMm,shape:id,...byShape.get(id)};
    rows.push(row);
    for(const name of ['wood','fixed']){
      const q=row[name];
      if(q.pairs||q.gapMm<1e-5)bad.push({hand:a.hand,k:x.k,part:name,pairs:q.pairs});
    }
  }
  const get=tag=>rows.find(q=>q.tag===tag);
  const synthetic=opposite(next,base),predicted=synthetic.predictedDown;
  const low=get('low'),back=get('rise');
  eq(low.wood,back.wood);eq(low.fixed,back.fixed);
  // May differ by a float rounding step. Compare point sets in hold()
  // and the resulting crossing pairs here, not only the lowest bound.
  eq(low.wood.byMesh,predicted.hits);eq(boardTopMm,predicted.boardTopMm);
  assert(Math.abs(low.lowMm-predicted.gloveLowMm)<.002);
  const descent=rows.filter(q=>q.k<=get('edge').k);
  const result={};
  for(const name of ['wood','fixed','pull','temporary','oldCase']){
    const first=descent.find(x=>x[name].pairs),last=rows.findLast(x=>x[name].pairs);
    const miss=descent.find(x=>x[name].gapMm>0);
    const point=x=>x?{k:x.k,downMm:x.downMm,byMesh:x[name].byMesh,gapMm:x[name].gapMm}:null;
    result[name]={first:point(first),last:point(last),firstGap:point(miss),
      hits:rows.filter(x=>x[name].pairs).length};
    console.log(a.hand,name,'first',JSON.stringify(result[name].first),'last',last?.k,'stops',
      result[name].hits,'first positive gap at',miss?.downMm);
  }
  const focus=['park','low','edge','rise','centre','let'];
  for(const x of rows.filter(t=>focus.includes(t.tag)))console.log(a.hand,x.tag,x.k,x.held,x.downMm,
    'extents',x.lowMm,x.highMm,'wood',JSON.stringify(x.wood.byMesh),'fixed',JSON.stringify(x.fixed.byMesh),
    'temporary grip gap',x.temporary.gapMm,'291 pull',x.pull.pairs);
  return {rows,boardTopMm,synthetic,summary:result,distinct:byShape.size};
}
try{
  const ref=reference(p,'arc'),{stationary,moving}=labelled(next),door=moving(0);
  const parts={wood:door.filter(q=>q.name!=='pull'),fixed:stationary,
    pull:door.filter(q=>q.name==='pull'),oldCase:next.oldCase};
  eq([parts.wood.length,parts.pull.length,parts.fixed.length,parts.oldCase.length],[104,28,348,684]);
  const controls=geometryControls();
  for(const hand of hands){
    const base=views[hand].a;
    const {a,meta}=await heldVisit(prefix+'-'+hand,base,p,ref);
    eq(meta.hand,hand);eq(meta.work.rules,220);eq(meta.progress.common,35);
    console.log('CHECKED',hand,meta.session,meta.work.rules,meta.data.rows,meta.data.distinct,
      meta.progress.vertices,'max error mm',meta.progress.largestVertexErrorMm);
    probe(a,base);
    visits[hand]=meta;fit[hand]=lowPath(a,base,meta,parts);
  }
  eq(visits.left.work,visits.right.work);
  eq(visits.left.progress.path,visits.right.progress.path);
  eq(guards.length,20);eq(new Set(guards).size,guards.length);
  const decision=bad.length?'HOLD':'sampled wood clear';
  const totals={sessions:hands.length,guards:guards.length};
  for(const [name,compute] of Object.entries({draws:m=>Object.keys(m.images).length,
    rules:m=>m.work.rules,requests:m=>m.requests,poses:m=>m.data.rows,steps:m=>m.progress.path.length-2}))
    totals[name]=Object.values(visits).reduce((s,m)=>s+compute(m),0);
  console.log('AUDIT',JSON.stringify(totals),decision,bad.length,'wood or fixed readings');
  if(mode==='regression'){
    // A reproduced refusal for the exact 291 model, never a pass.
    eq(inputs.next.source,second);eq(decision,'HOLD');
    for(const hand of hands){
      const q=fit[hand].rows.find(r=>r.k===2897);
      eq([q.held,q.downMm,q.wood.byMesh],[true,150,{'bottom board':hand==='left'?102:94,'pull foot':24}]);
    }
  }
  receipt(action,out,{inputs,controls,guards,visits,fit,totals,bad,decision},'HELD GRIPS');
  if(bad.length&&!mode)process.exitCode=1;
}finally{p.m.pkg.site.clean();}
