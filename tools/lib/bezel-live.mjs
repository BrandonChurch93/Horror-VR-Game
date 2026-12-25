// R698. The previous two input streams are immutable. Observe five
// additional packet boundaries in hiding. All overrides are confined
// to stopped diagnostic draws AFTER capturing the untouched eye pair.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {order,panel,sealed,schedule as prior} from './valance-live.mjs';
import {hash,sha} from './listener-walk.mjs';
export {order,panel,sealed};
export const lift=[33000,33001,33021,33041,panel,33061,33081];
const eq=assert.deepStrictEqual;
export function schedule(mode){
  const p=prior(mode,'after');
  eq(hash([...p.rows,...p.extra]),sealed[mode]);eq(p.commands,sealed[mode]);
  if(mode==='run')return p;
  eq(mode,'sneak');
  eq(p.program,'1e634461ea9746fdf2f38405cadd3dd33c268659c983a00bdc7043e4af6bea50');
  const moving=p.marks.slice(0,-p.ages.length);
  const taps=[...new Set([...moving,...lift])].sort((x,y)=>x-y);
  eq(taps.length,moving.length+5);
  const ids=steps=>{
    const at=p.timeline.filter(o=>steps.includes(o.k));
    eq(at.map(o=>o.k),steps);
    return JSON.stringify(at.map(o=>o.i));
  };
  let code=p.code;
  function once(a,b){eq(code.split(a).length,2,a);code=code.replace(a,()=>b);}
  once('const liveAt=new Set('+ids(moving)+');','const liveAt=new Set('+ids(taps)+');');
  once('"marks":'+JSON.stringify(moving),'"marks":'+JSON.stringify(taps));
  once("list.push('again');",`
      if(r.phase==='night'&&${JSON.stringify(lift)}.includes(step)){
        const m=find('way edge inside');
        check(m.visible&&m.isMesh&&m.renderOrder===998&&r.inner&&r.edge?.mode==='out'&&
          r.edge.code==='H19'&&r.hide.i===18,'missing exit grip '+step);
        s.depth={test:m.material.depthTest,write:m.material.depthWrite,
          func:m.material.depthFunc,front:tablet.children[0].material.depthFunc,
          shown:tablet.visible,hand:r.hand,world:m.matrixWorld.toArray()};
        if(!list.includes('noInner'))list.push('noInner');
        if(draw.drawn&&!list.includes('noTablet'))list.push('noTablet');
        if(draw.drawn)list.push('noBoth','oldDry');
        list.push('oldGrip');
      }
      list.push('again');`);
  // The tablet's own AlwaysDepth function is equivalent to the old
  // test-off grip because the grip never writes to the depth buffer.
  // A held replay still calls frame(), so changing depthTest directly
  // would immediately be overwritten by the real game.
  once('counter.begin(false);',`
          if(mode==='oldGrip'||mode==='oldDry'||mode==='noBoth'){
            const m=find('way edge inside'),mat=m.material,keep=mat.depthFunc;
            if(mode==='noBoth')mask(m,undo);
            else {
              check(!mat.depthWrite&&keep!==s.depth.front,'bad depth control');
              undo.push(()=>{mat.depthFunc=keep;});
              mat.depthFunc=s.depth.front;
            }
            if(mode!=='oldGrip')mask(tablet,undo);
          }
          counter.begin(false);`);
  new Function('return '+code);
  return {...p,marks:[...taps,...p.marks.slice(moving.length)],code,program:sha(code),bezel:lift};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const mode of order){
    const p=schedule(mode);
    console.log(mode,p.rows.length+p.ages.length,p.commands,p.program,p.marks.length,p.bezel??[]);
  }
}
