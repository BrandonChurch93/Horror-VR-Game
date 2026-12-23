// R642. Use the two engines' raw inputs, not cross-renderer RGB. Replay
// the other nine pair comparisons against their own baselines. Check actual
// vertex envelopes and the Listener's geometry at every saved close-pass step.
// node tools/lib/rack-proof.mjs out/work
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {game,delivery} from './rack-id.mjs';
import {stock} from './rack-build.mjs';
import {routes as main,edge,at} from './rack-route.mjs';
import {shift} from './tree-xr-device.mjs';
import {schedule,routes} from './rack-stage.mjs';
import {readVR,checkTicks} from './rack-live.mjs';
import {geometry,sweep} from './rack-sweep.mjs';
import {checkOne} from './rack-pair.mjs';
import {sha,hash,hz,per,nav,rules} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const [w,...more]=process.argv.slice(2);eq(more,[]);
const one=(file,name)=>{
  const rows=read(join(w,'checks489-'+file+'.out'),'utf8').split('\n').filter(x=>x.startsWith(name+' '));
  eq(rows.length,1,name);return JSON.parse(rows[0].slice(name.length+1));
};
// A different Chromium revision can rotate the same raw sticks a few
// last bits differently. No allowance within an engine (rack-pair), or
// across engines for the original controller rows, player position,
// grip outcomes, torch state, hearing, clock, creature or a rule step.
function compareBrowsers(left,right){
  const fields={},differences=[],changed=new Set();
  const rotated=/^(?:yaw|pitch|intent\.(?:[01]\.[01]|8\.(?:dir|from)\.[02]|9\.0))$/;
  function compare(a,b,path,k){
    if(Object.is(a,b))return;
    if(a!==null&&typeof a==='object'){
      assert(b!==null&&typeof b==='object');
      eq(Array.isArray(a),Array.isArray(b));eq(Object.keys(a),Object.keys(b));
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
  eq([left.length,right.length],[3016,3016]);
  for(const [i,tick] of left.entries()){
    eq(tick.k,i+1);compare(tick,right[i],'',i+1);
  }
  return {software:hash(left),hardware:hash(right),steps:left.length,changed:changed.size,
    count:differences.length,trace:hash(differences),fields};
}

function inspect(v){
  const rows=v.log.filter(q=>q.k>=2970&&q.k<=3090);
  eq(rows.length,121);
  const poses=[],hits=[],bands=[];let low=null;
  // Keep a head-height test independent of the foot-to-eye line. Even
  // triangles with no XZ area enter the upper bound via their vertices.
  // The signed height gap is not a ray, a near-plane or a visibility test.
  const draws=[],levels=[];let headGap=null;
  for(const [i,q] of rows.entries()){
    const {figure:f,at:[x,z],eye,phase}=q.now;
    eq(q.k,2970+i);assert(f.visible&&Array.isArray(f.cross)&&f.box);
    assert(f.root.length===16&&f.root.every(Number.isFinite));
    const top=f.box[1][1],y=q.head.y,gap=y-top;
    assert(Number.isFinite(gap));levels.push([q.k,y,top]);
    if(!headGap||gap<headGap.gap)headGap={k:q.k,y,top,gap};
    if(!q.draws.omit){
      assert(q.draws.canvas>0&&!q.draws.error&&!q.draws.skipped);
      const s=v.shots.find(s=>s.step===q.k);
      eq([s.index,s.frames[0].head],[q.i,q.head]);draws.push(q.k);
    }
    const d=Math.hypot(f.root[12]-x,f.root[14]-z);
    if(!low||d<low.d)low={k:q.k,d,world:[f.root[12],f.root[14]],guard:[x,z],phase};
    poses.push([q.k,d,f.cross]);
    if(!f.cross.length)continue;
    const heights=f.cross.map(t=>t[2]);
    assert(heights.every(y=>Number.isFinite(y)&&y>=0&&y<=eye));
    hits.push([q.k,heights.length,Math.min(...heights),Math.max(...heights),!q.draws.omit]);
    if(!bands.length||bands.at(-1)[1]!==q.k-1)bands.push([q.k,q.k]);else bands.at(-1)[1]=q.k;
  }
  return {sampled:poses.length,first:rows[0].k,last:rows.at(-1).k,low,
    draws,headGap,levelSeal:hash(levels),
    crosses:hits.length,bands,peak:hits.length?Math.max(...hits.map(x=>x[3])):null,
    shown:hits.filter(a=>a.at(-1)),seal:hash(poses)};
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
const cloud=join(w,'rack489-cloud'),pin=JSON.parse(read(join(w,'trial489.package')));
eq([pin.game,pin.tree,per,hz],[game,delivery.expectedTree,15,60]);
const receipt=read(join(cloud,'receipt.json')),stats=one('gpuVerify','Verified hardware');
eq(stats.receipt,sha(receipt));eq(stats.labels.length,21);
const {table,seal}=await geometry(join(w,'trial489'));
eq(seal,'ea53cd178fa3b006bc65e25ab3cf606a9473f1df9bae216fff3846a1ee395556');
const proof={game,room:seal,stats,measured:{},sweeps:{},crossing:{},contrasts:{},inspection:{},engines:null};
const pairs={},visits={},catchId='knock199back';
let full=0;
for(const mode of routes.slice(1)){
  const pair=pairs[mode]=one('gpuVerify','Matched '+mode),p=schedule(mode);
  const results=[];
  for(const side of ['base','trial']){
    const b=read(join(cloud,side+'-'+mode,'visit.json.gz'));eq(sha(b),pair[side]);
    const v=JSON.parse(gunzipSync(b));eq(v.summary,side==='trial'?pin:stock);
    eq(checkTicks(v,p),pair.body);eq(hash(v.beats),pair.events);
    eq(v.commands,pair.controls);eq(p.expanded,pair.expanded);
    eq([p.marks.length,v.log.length],[pair.same.length+pair.changed.length,pair.packets]);
    if(mode==='knock199'||mode==='knock201')results.push(inspect(v));
    if(side==='base')continue;
    visits[mode]=v;
    const g=sweep(table,v,p);
    assert(g.results.every(r=>r.body>0&&Object.values(r.distances).every(d=>d>0)),mode+' no bound');
    const lane=p.hit?'knock':'miss';
    if(!proof.sweeps[lane])proof.sweeps[lane]=g;else eq(g,proof.sweeps[lane],mode+' same approach');
    proof.measured[mode]=[pair.observed,pair.callbacks,pair.heard.last,!!v.interruption,
      pair.heard.nearest??null,pair.changed.length,pair.same.length];
    if(main.includes(mode)){
      full+=v.ticks.length;eq(pair.heard.last,p.caught?50.25:69.5);
      eq(pair.route.marks.at(-1).at(-1),+p.enter);
      eq(!!v.interruption,mode===catchId);
    }
  }
  if(results.length){eq(results[0],results[1]);proof.crossing[mode]=results[1];}
}
eq(hash(pairs),stats.pairs);
eq(Object.keys(visits).length,10);proof.fullStepsPerVersion=full;
for(const lane of ['knock','miss']){
  for(const deep of ['199','201']){
    const m=lane+deep;
    proof.contrasts[m+'-stick']=isolate(visits[m],visits[m+'back'],m,'axes',[3001,3002,3003,3004,3005,3006]);
  }
  for(const action of ['','back']){
    const m=lane+(action||'still');
    proof.contrasts[m+'-pull']=isolate(visits[lane+'199'+action],visits[lane+'201'+action],m,'pos',[lane==='knock'?2592:2591]);
  }
  const key=lane==='knock'?'floor':'upright',v=visits[key],ref=visits[lane+'199'];
  eq(v.ticks.slice(0,2490),ref.ticks.slice(0,2490));
  eq(expand(v,2490),expand(ref,2490));
  const pictures=v.shots.slice(1).map(q=>q.frames[0].eyes);
  assert(pictures[0].every((d,i)=>d!==pictures[1][i]));
  proof.inspection[key]={prefix:hash(v.ticks.slice(0,2490)),eyes:pictures};
}
const software=readVR(join(w,'rack489-trial-'+catchId),catchId,pin);
const u=software.v,v=visits[catchId];
assert(u.card.includes('SwiftShader')&&v.card.includes('T4'));
eq(one('softwareCompare','Software evidence'),checkOne(u,software.p));
eq([u.commands,u.log.map(r=>r.controls),u.beats],[v.commands,v.log.map(r=>r.controls),v.beats]);
proof.engines=compareBrowsers(u.ticks,v.ticks);
console.log('Rack',JSON.stringify(proof));
console.log('Rack PASS',hash(proof));
