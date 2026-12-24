// R672. Exercise the *actual* two closed-over functions in isolation.
// Verify the file first. No exports, world edits or movement hooks in-game.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {compileFunction} from 'node:vm';
import {changed,delivery} from './chiller-id.mjs';
import {crossing,sense} from './chiller-sight.mjs';
import {world,sim,nav,rules,map,sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const [root='.',...extra]=process.argv.slice(2);eq(extra,[]);
const source=readFileSync(resolve(root,delivery.paths[0]),'utf8');eq(sha(source),changed);
const begin=source.indexOf('    function lampLine('),end=source.indexOf('    function lampStep(');
assert(begin>0&&end>begin);
const functions=compileFunction(source.slice(begin,end)+'\nreturn [lampLine,lampSenses];',
  ['sight','NXf','RES','P','cfg','los','ROOM','roomLitEff']);
const guard={own:true},state={lit:false};
const [line,sees]=functions(world.sight,nav.NX,nav.res,guard,rules,sim.los,world.ROOM,()=>state.lit);
const findings=[],rays=[];
function check(id,a,b,open){
  for(const [u,v] of [[a,b],[b,a]]){
    const q=crossing(u,v),got=line(...u,...v);
    eq(got,!q.solid,id+': '+JSON.stringify([u,v,q]));
    if(open!==undefined)eq(got,open,id);
    rays.push([u,v,got]);
  }
  return crossing(a,b);
}
// At fixed historical positions a counterfactual *decision* is valid.
// A subsequent trajectory is not. Play those separately from the title.
const originals=[
  ['first beam',4102,5923,[49.77151142822682,21.329765951672318],[51.46666631685332,29.5333320674823],8.712072248283915,true],
  ['open lane',760,460,[48.99541374024942,4.518654554531868],[59.03333333333338,2.6000000000001715],10.792600002288646,true],
  ['turn after wait',683,868,[56.70601987046873,4.045602171490328],[59.05015504246506,4.930915580804009],3.262155466215849,false],
  ['turn at speed',775,1358,[56.70459989946223,4.050000190734863],[56.251378741117136,7.224143135266976],3.8287432637984313,false]
];
for(const [id,i,j,a,b,path,open] of originals){
  const q=check(id,a,b,open),at=i=>[world.X[i],world.Y[i]];
  const graph=crossing(at(i),at(j));
  eq(sim.los(i,j),!open);eq(sim.los(i,j),!graph.hits);
  const hunter={node:i,px:a[0],py:a[1],dP:path,eP:Math.hypot(b[0]-a[0],b[1]-a[1])};
  const reasons=[];
  for(const flash of [false,true])for(const tablet of [false,true])for(const lit of [false,true]){
    Object.assign(guard,{node:j,px:b[0],py:b[1],flash,tablet});state.lit=lit;
    for(const own of [true,false]){
      guard.own=own;
      const expected=sense({flash,tablet,range:hunter.eP,path,hidden:-1,litRoom:lit&&world.ROOM[i]===world.ROOM[j]},own?open:!open);
      eq(sees(hunter),!!expected.length,id);reasons.push(expected);
      if(!open&&own)eq(expected,flash?['glow']:[]);
    }
  }
  findings.push({id,q,graph,controls:reasons.length,hash:hash(reasons)});
}
eq(findings.slice(-2).map(x=>[x.q.chiller,x.graph.chiller]),[[.455416,.006411],[1.59933,0]]);
const f=map.furn.find(x=>x.id==='chiller');
eq([f.x0,f.x1,f.y0,f.y1,nav.res],[56.4,58.6,4.6,6.8,.1]);
let thin=0;
for(const sx of [-1,1])for(const sy of [-1,1]){
  const x=sx===1?f.x0:f.x1,y=sy===1?f.y0:f.y1;
  for(const d of [-.05,-.0005,0,.0005,.01,.2]){
    const q=check('corner',[x-sx*.31,y+sy*(.31+d)],[x+sx*.31,y+sy*(-.31+d)],d<=0);
    eq(q.solid,q.chiller);
    if(q.chiller&&!q.hits)thin++;
  }
}
assert(thin>=4);
for(const z of [4.5,5.5,6.9])check('east-west',[55.9,z],[59.1,z],z!==5.5);
for(const x of [56.3,57.5,58.7])check('north-south',[x,4.1],[x,7.1],x!==57.5);
check('same point',[59,4],[59,4],true);
check('boundary at start',[58.6,5.3],[59.1,5.3],true);
check('boundary at end',[56.1,5.3],[56.4,5.3],true);
const fixed=rays.length;
let seed=12;
const unit=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const point=()=>[.1+unit()*(nav.NX-2)*nav.res,.1+unit()*(nav.NY-2)*nav.res];
for(let i=0;i<2048;i++){
  const a=point(),b=point();
  if(i%8===0)b[0]=a[0];
  if(i%8===1)b[1]=a[1];
  check('museum '+i,a,b);
}
console.log('Fixed decisions',JSON.stringify(findings));
console.log('Checked rays',fixed,'fixed',rays.length-fixed,'seeded',thin,'thin misses by sampling',hash(rays));
