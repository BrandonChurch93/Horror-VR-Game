// node tools/lib/inset-lines.mjs GAME_DIR INSET_REPORT SKIN_PREFIX FIRST SECOND write|read OUT
// R454: diagnose occlusion on two actual controller histories. Not a
// render of 291, or a pass on eyesight, optics or controller ergonomics.
import assert from 'node:assert/strict';
import {labelled,plugMap} from './inset-depth.mjs';
import {saved,hands,receipt} from './inset-saved.mjs';
const args=process.argv.slice(2),eq=assert.deepEqual;
eq(args.length,7);
const [action,out]=args.slice(5);
const {inputs,first,next,p,prev,views}=await saved(...args.slice(0,5));
try{
  const models={first:labelled(first),next:labelled(next)},results=[],guards=[];
  for(const hand of hands){
    const {a}=views[hand];
    for(const eye of [0,1]){
      const shots=prev.comparisons[hand][eye].slides;
      eq(Object.keys(shots),['take','swing','half','pull','green']);
      for(const [tag,reference] of Object.entries(shots)){
        const row=plugMap(a,tag,eye,first,models,tag==='half'||tag==='pull');
        const {game,first:old,next:later}=row.reports;
        eq([old.samples,old.caseFirst,old.handsFirst,old.bothClear,old.clear,game.clear,0],
          [reference.target,reference.caseFirst,reference.handsFirst,reference.bothClear,
           reference.alsoClearOfPlate,reference.before,reference.ties]);
        results.push({hand,eye,tag,...row});
        console.log('PLUG',hand,eye,tag,'of',game.samples,'game',game.clear,'290d',old.clear,
          '291',later.clear,'losses',old.loss.count,later.loss.count);
        if(tag==='half'&&eye===1){
          eq([row.k,row.t,row.travel],[3178,52.75,[1,0]]);
          for(const [label,v] of [['290d',old],['291',later]])
            console.log(label,hand,'cover',JSON.stringify(v.cover),'only',JSON.stringify(v.alone),
              'lost to',JSON.stringify(v.loss.alone),'extent mm',v.loss.extentMm);
        }
      }
    }
    const i=a.skin.rows.findIndex(r=>r.k===3178);assert(i>=0);
    for(const [what,corrupt] of [['wrong eye',r=>({...r,eyes:r.eyes.slice().reverse()})],
      ['unseen original',r=>({...r,old:false})],['wrong timestamp',r=>({...r,k:3179})]]){
      const rows=a.skin.rows.map((r,j)=>j===i?corrupt(r):r);
      assert.throws(()=>plugMap({...a,skin:{...a.skin,rows}},'half',1,first,models));
      guards.push(hand+' '+what);
    }
  }
  eq(results.length,20);
  for(const x of results.filter(x=>x.hand==='left')){
    const y=results.find(v=>v.hand==='right'&&v.eye===x.eye&&v.tag===x.tag);
    eq(x.positions,y.positions);eq(x.rect,y.rect);
    for(const k of ['game','first','next'])eq(x.reports[k].caseFirst,y.reports[k].caseFirst);
  }
  receipt(action,out,{inputs,results,guards},'PLUG OCCLUSION');
}finally{p.m.pkg.site.clean();}
