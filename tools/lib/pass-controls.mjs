// R643. Recheck the original R642 grip/footfall contrasts against the
// expanded *recorded* controller stream. Changing sample cadence cannot
// change the intent sequence. Head tests are outside this comparison.
import assert from 'node:assert/strict';
import {edge,at} from './rack-route.mjs';
import {shift} from './tree-xr-device.mjs';
import {hash,hz,nav,rules} from './listener-walk.mjs';
import {paths} from './pass-live.mjs';
const eq=assert.deepStrictEqual;
// A different Chromium revision can rotate the same raw sticks a few
// last bits differently. No allowance within an engine (rack-pair), or
// across engines for the original controller rows, player position,
// grip outcomes, torch state, hearing, clock, creature or a rule step.
export function compareBrowsers(left,right){
  const fields={},differences=[],changed=new Set();
  const rotated=/^(?:yaw|pitch|intent\.(?:[01]\.[01]|8\.(?:dir|from)\.[02]|9\.0))$/;
  function compare(a,b,path,k){
    if(Object.is(a,b))return;
    if(a!==null&&typeof a==='object'){
      assert(b!==null&&typeof b==='object');
      eq(Array.isArray(a),Array.isArray(b));eq(Object.keys(a).sort(),Object.keys(b).sort());
      for(const key of Object.keys(a))compare(a[key],b[key],path?path+'.'+key:key,k);
      return;
    }
    assert(rotated.test(path)&&Number.isFinite(a)&&Number.isFinite(b),k+' '+path);
    const delta=Math.abs(a-b),scale=Math.max(1,Math.abs(a),Math.abs(b));
    assert(delta<=2*Number.EPSILON*scale,k+' '+path+' '+delta);
    const field=fields[path]??={count:0,first:k,peak:0};
    field.count++;field.last=k;field.peak=Math.max(field.peak,delta);
    differences.push([k,path,a,b]);changed.add(k);
  }
  eq(left.length,right.length);assert(left.length>3000);
  for(const [i,tick] of left.entries()){
    eq(tick.k,i+1);compare(tick,right[i],'',i+1);
  }
  return {software:hash(left),hardware:hash(right),steps:left.length,changed:changed.size,
    count:differences.length,trace:hash(differences),fields};
}

function expand(v,through){
  return v.log.slice(3).flatMap(({controls:{n,...c}})=>Array(n).fill(c)).slice(0,through);
}
// Establish the counterfactual before comparing its outcome. A held left
// controller is 2 mm deeper for one tick only. The later backward command
// instead changes one axis for exactly six steps. Inputs end at the catch.
function isolate(a,b,mode,key,range){
  const n=Math.min(a.ticks.length,b.ticks.length);
  const A=expand(a,n),B=expand(b,n),diff=[];
  eq(A.length,n);eq(B.length,n);
  for(let j=0;j<n;j++){
    if(JSON.stringify(A[j])===JSON.stringify(B[j]))continue;
    const x=structuredClone(A[j]),y=B[j],i=key==='axes'?3:2;
    const from=x.left[key][i],to=y.left[key][i];
    x.left[key][i]=to;eq(x,y);
    if(key==='axes')eq([from,to],[0,1]);
    else{
      // court-crate.pad stores each controller origin in Float32 after
      // subtracting the grip offset. Check both absolute inputs exactly;
      // the difference of two rounded origins need not be exactly .002.
      const knock=mode.startsWith('knock');
      const z=at[1]-(knock?nav.res:0)+(knock?49:48)*rules.player.run/hz;
      const origin=mm=>Math.fround(edge.rest[2]+edge.way[2]*(mm/1000)-z-shift('left')[2]);
      eq([from,to],[origin(199),origin(201)]);
    }
    diff.push(j+1);
  }
  eq(diff,range,mode);
  const prefix=range[0]-1;
  eq(a.ticks.slice(0,prefix),b.ticks.slice(0,prefix),mode+' common prefix');
  return {diff,common:hash(a.ticks.slice(0,prefix))};
}

export function contrasts(records,side){
  const visits={},prefix=side+'-',pairs={};
  for(const [route,name] of Object.entries(paths)){
    if(route==='aisle'||route==='down')continue;
    assert(!visits[name]);
    visits[name]=records[prefix+route].v;
    eq(!!visits[name].interruption,name==='knock199back');
  }
  eq(Object.keys(visits).length,8);
  let steps=0,callbacks=0;
  for(const v of Object.values(visits)){steps+=v.ticks.length;callbacks+=v.beats.length;}
  for(const lane of ['knock','miss']){
    for(const deep of ['199','201']){
      const m=lane+deep;
      pairs[m+'-stick']=isolate(visits[m],visits[m+'back'],m,'axes',[3001,3002,3003,3004,3005,3006]);
    }
    for(const action of ['','back']){
      const m=lane+(action||'still');
      pairs[m+'-pull']=isolate(visits[lane+'199'+action],visits[lane+'201'+action],m,'pos',[lane==='knock'?2592:2591]);
    }
  }
  return {steps,callbacks,pairs};
}
