// R619. Replay the Staff route through the body and the night, then read the
// actual instance buffers. This is a Node check, NOT a new XR recording.
// Run from the installed tree. PREFIX-old-left etc. are staff-walk visits.
// node tools/lib/staff-impact.mjs PREFIX old|new PROPS_ROOT [THREE_FILE_ROOT] [--routes|--study]
// --routes: strict historical office and dock comparisons. --study:
// report changed paths and AI decisions without certifying equality.
// --compare CONTROL_STUDY TRIAL_STUDY: distinguish a shifted impact from
// a change in the noise that the Listener heard or in the player's fate.
// Without the overlay the old intersections MUST reproduce, not silently pass.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {register} from 'node:module';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {isDeepStrictEqual as same} from 'node:util';
import * as T from 'three';

const args=process.argv.slice(2),eq=assert.deepStrictEqual;
if(args[0]==='--compare'){
  eq(args.length,3);
  function study(file){
    const lines=read(file,'utf8').split('\n');
    const get=p=>{
      const rows=lines.filter(s=>s.startsWith(p));eq(rows.length,1);
      return rows[0].slice(p.length);
    };
    const {all,chase}=JSON.parse(get('Office study only '));
    eq([all.length,chase.length],[60,5]);
    const dock=get('Dock fitted 4 ');assert(/^[0-9a-f]{64} \[/.test(dock));
    return {all,chase,dock};
  }
  const a=study(args[1]),b=study(args[2]);
  const abbreviate=events=>events.map(([step,code,x,z,...rest])=>{
    eq(rest,[]);assert(Number.isFinite(x)&&Number.isFinite(z));return [step,code];
  });
  const timing=({row,hit})=>({
    row:{...row,events:abbreviate(row.events),cues:abbreviate(row.cues)},
    hit:{...hit,path:null,events:abbreviate(hit.events),inputs:abbreviate(hit.inputs)}
  });
  const decision=q=>({...q,flight:null,events:abbreviate(q.events),impacts:abbreviate(q.impacts)});
  const count=(x,y,f)=>x.filter((q,i)=>!same(f(q),f(y[i]))).length;
  const report={
    timingMoved:count(a.all,b.all,q=>q.row.events),
    timingChanged:count(a.all,b.all,timing),
    chaseMoved:count(a.chase,b.chase,q=>q.events),
    chaseChanged:count(a.chase,b.chase,decision),
    sameDock:a.dock===b.dock,
    runs:b.chase.map(({label,release,events,heard,story,end,over},i)=>
      ({label,release,was:a.chase[i].events,events,heard,story,end,over}))
  };
  console.log('Office and dock comparison',JSON.stringify(report));
  // Never call a shifted landing a strict pass. The extra comparison
  // rejects changes outside positions and the flight/path digests.
  eq(b.all.map(timing),a.all.map(timing));
  eq(b.chase.map(decision),a.chase.map(decision));
  eq(b.dock,a.dock);
  console.log('Timing and pursuit only. Use --routes for strict acceptance.');
  process.exitCode=0;
}else{
const routes=['--routes','--study'].includes(args.at(-1))?args.pop():null;
assert([3,4].includes(args.length));
const [prefix,which,root,overlay]=args;
assert(['old','new'].includes(which)&&root);
const url=f=>pathToFileURL(resolve(f)).href;
const table={'data/props.json':join(root,'data/props.json')};
const files=['src/game/body.js','src/game/things.js','src/world/copies.js'];
if(overlay)for(const file of files)table[file]=join(overlay,file);
const redirects={};
for(const [file,other] of Object.entries(table)){
  eq(realpathSync(other),resolve(other));
  assert(resolve(other).startsWith(resolve('.')+'/'));
  redirects[url(file)]=url(other);
}
// Resolve imports from the original module URLs. Read only these three
// implementation files and the selected placement list off-tree.
register('data:text/javascript,'+encodeURIComponent(
  'const files='+JSON.stringify(redirects)+';'+
  'export async function load(u,c,next){return next(files[u]??u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
const {blank,nav,map,rules,world,sim,sha,hash,hz}=await import('./listener-walk.mjs');
// B halts at the larger radius. Only the specific C proposal may change
// that invariant. Its returning motion is checked step by step below.
const sources=files.map(f=>sha(read(table[f]??f)));
const rebound=!!overlay&&sources[0]==='ceb6232c03cda41bca2e7b86f130e3eea6e54174a9fa2be443c36ff35f6fec84';
if(rebound)eq(sources.slice(1),[
  '5d9b4cf71761de9aa9aec0a10f2c0495a47f5085e88e12ac642dc1c96e1521d8',
  '3f688fde0557bbd8d7edeb9121dc75b2bbc3e46f281367c8165c37866aa21ec6'
]);
const {surfaces}=await import('./staff-surface.mjs');
const {makeBody}=await import('../../src/game/body.js');
const {buildThings}=await import('../../src/game/things.js');
const {openSession}=await import('../../src/game/session.js');
const {loadProps}=await import('../../src/world/props.js');
const {copyAt,copyRadius}=await import('../../src/world/copies.js');
const props=JSON.parse(read(table['data/props.json'])),candidate=which==='new';
eq(typeof copyRadius,overlay?'function':'undefined');
const free=read('data/free.u8'),inputs={map,nav,rules,free,sight:world.sight};
const init=()=>{
  const body=makeBody(inputs),things=buildThings({...inputs,body});
  things.before();return {body,things};
};
const unbuilt=init();
assert(unbuilt.body.makers.every(m=>!m.wide&&!m.spread));
eq(unbuilt.things.as(9),'box');
const assetList=new Map();
const names=Object.entries(props).filter(([,p])=>p.copies);
for(const name of ['rooms/staff.glb',...names.map(([,p])=>p.file)]){
  const b=read('public/'+name);assert(b.equals(read(join(root,'public',name))));
  assetList.set(name,{b,hash:sha(b)});
}
const trace=await surfaces(assetList);
async function models(){
  // As in swing-carry: real loader and glTFs. No network, lighting or raster.
  const base='https://fixture.invalid/',todo=new Map(names.map(([,p])=>[base+p.file,p]));
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,load=proto.loadAsync;
  try{
    globalThis.fetch=async req=>{
      const p=todo.get(req.url);assert(p,req.url);todo.delete(req.url);
      const {b,hash}=assetList.get(p.file);eq([b.length,hash],[p.bytes,p.sha256]);
      return new Response(b);
    };
    globalThis.ProgressEvent??=class{constructor(type,params){Object.assign(this,params);}};
    proto.loadAsync=async()=>new T.Texture();
    const sets=await loadProps(Object.fromEntries(names),base);
    eq(todo.size,0);eq(sets.standIns,[]);return sets.copies;
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=load;}
}
const group=await models(),whole=candidate?'mugs':'shatter',broken=whole+'_broken';
const radius={};
for(const [id,record] of names){
  let r=0;
  for(const m of group.children.filter(m=>m.userData.prop===id)){
    const a=m.geometry.getAttribute('position');
    for(let i=0;i<a.count;i++)r=Math.max(r,Math.hypot(a.getX(i),a.getZ(i))+.001);
  }
  assert(r>.001);radius[id]=r;
  if(overlay)for(const p of record.place)eq(copyRadius(p.code),r);
}
if(overlay)eq(copyRadius('unused'),0);
unbuilt.things.before();
function widths({body,things}){
  const changed=[];
  for(const m of body.makers){
    const target=m.canThrow&&m.kind==='shatter'&&things.as(m.i)==='copy';
    const a=overlay&&target?radius[copyAt(m.code).kind]:0;
    const b=overlay&&target?radius[copyAt(m.code+'/broken').kind]:0;
    const r=rebound?a:Math.max(a,b);
    eq(m.wide??0,r,m.code);
    eq(m.spread??0,rebound?b:0,m.code+' debris');
    if(r)changed.push(rebound?[m.code,r,b]:[m.code,r]);
  }
  eq(changed.map(a=>a[0]),overlay?['N3','N10','N21','N26','N31']:[]);
  return changed;
}
const fit=widths(unbuilt);
eq(copyAt('N10').kind,whole);
console.log('Impact inputs',which,JSON.stringify({sources,
  placements:sha(read(table['data/props.json'])),fit,whole:radius[whole],broken:radius[broken]}));
function instance(code){
  const {kind,at,turn,shown}=copyAt(code),index=props[kind].place.findIndex(p=>p.code===code);
  const mesh=group.children.find(m=>m.userData.prop===kind),M=new T.Matrix4();
  assert(index>=0&&index<mesh.count);mesh.getMatrixAt(index,M);
  return {kind,at,turn,shown,index,matrix:M.toArray(),visible:mesh.visible,count:mesh.count};
}
function near(a,b,eps=1e-8){
  eq(a.length,b.length);assert(Math.hypot(...a.map((q,i)=>q-b[i]))<eps,JSON.stringify({a,b}));
}
function checkReturn(path,first,m){
  // Derive the travel line from the recorded launch. Only horizontal
  // motion is affected; the existing check still matches every height.
  const air=path.filter(r=>r.air);
  const points=air.map(({pad:{visual:{whole:{at:[x,,z]}}}})=>[x,z]);
  const i=air.findIndex(f=>f.step===first);assert(i>=2);
  const delta=j=>points[j].map((x,d)=>x-points[j-1][d]);
  const [dx,dz]=delta(1),speed=Math.hypot(dx,dz);assert(speed>0);
  const progress=j=>{
    const [x,z]=delta(j);
    assert(Math.abs(x*dz-z*dx)/speed<1e-10,'off launch line');
    return (x*dx+z*dz)/speed;
  };
  for(let j=2;j<i;j++)assert(Math.abs(progress(j)-speed)<1e-10);
  const stop=progress(i);assert(stop>=0&&stop<speed);
  const distances=[];
  let halted=false;
  for(let j=i+1;j<points.length;j++){
    const travel=-progress(j);
    assert(travel>=-1e-10&&travel<=speed*.3+1e-10,'skipped or reversed return step');
    if(halted)assert(Math.abs(travel)<1e-10,'moved after rebound');
    if(travel>1e-10)distances.push(travel);
    if(travel<speed*.3-1e-10)halted=true;
  }
  const retreat=distances.reduce((s,d)=>s+d,0);
  assert(halted&&retreat>0&&retreat<=m.spread+1e-10);
  near(points.at(-1),[m.x,m.z],1e-10);
  return {contact:first,final:first+distances.length,mm:retreat*1000,
    stepMM:distances.map(d=>d*1000),contactPosition:points[i]};
}
function run(hand){
  const bytes=read(prefix+'-'+which+'-'+hand+'/visit.json.gz');
  const v=JSON.parse(gunzipSync(bytes,{maxOutputLength:32e6})),rows=v.visits[0].log;
  eq([hz,v.config.seed,v.config.hand,v.config.rows.length,rows.length,v.ticks.length],[60,425,hand,124,124,81]);
  eq([v.errors,v.blocked,v.failed,v.stop],[[],[],[],null]);
  const {body,things}=init(),b=body.state,m=body.makers[9],rad=Math.PI/180;
  eq(widths({body,things}),fit);eq([m.code,m.tall,things.as(9)],['N10',.3,'copy']);
  let intent,first=null;const path=[],events=[],ticks=[];
  const s=openSession({sim,nav,map,rules,body,seed:v.config.seed,source:{read:()=>intent}});
  s.onStep((sounds,changes)=>{
    const step=b.steps+1,t=s.night.t;
    ticks.push(structuredClone({step,t,sounds,changes}));
    for(const object of sounds.filter(q=>q.thing||q.what==='lure'))
      events.push(structuredClone({step,t,object,rule:changes.find(q=>q.type==='thrown'),
        loud:s.night.sounds.find(q=>q.what==='thrown')}));
  });
  // The recording samples each stick command at its end. Reuse hand and
  // beam samples within the command. No pickup, collision, event or body
  // position is forced; the exact launch, every height and endpoint are checked.
  for(const [i,cmd] of v.config.rows.entries()){
    const f=rows[i],{step,label,n,axes,pace}=cmd;
    eq([b.steps+n,step,label],[step,f.step,f.label]);
    const len=Math.hypot(...axes)||1,move=[axes[0]/len,-axes[1]/len];
    const yaw=(f.yaw*rad-b.yaw)/n;
    for(let k=0;k<n;k++){
      intent={...blank,move,pace,turn:[yaw,f.pitch*rad-b.pitch],flashlight:f.torch,
        hand:f.hand,held:f.held,beam:f.beam,grab:f.grab,want:f.want,throw:f.thrown??false};
      s.step();
      assert(!s.over);eq(b.holding,b.steps>=1008&&b.steps<1128?9:-1);
      eq(m.broken,b.steps>=1166);
    }
    eq([b.steps,b.pace,b.holding,m.air,s.night.t],[step,pace,f.holding,f.air,f.t]);
    near([b.x,b.z,b.yaw,b.pitch],[f.x,f.z,f.yaw*rad,f.pitch*rad]);
    things.show(s,s.night.t,0,[],step/hz);
    eq(things.drawn(9),f.drawn);
    if(step<1128)continue;
    const actual=[m.x,m.y,m.z];eq(m.y,f.point[1]);
    const visual={whole:instance('N10'),broken:instance('N10/broken')};
    eq([visual.whole.shown,visual.broken.shown],[m.air,!m.air]);
    const obj=m.air?'whole':'broken',draw=visual[obj],recorded=f.pad.visual[obj];
    near(draw.at,actual);near(draw.matrix.slice(12,15),actual,.000005);
    eq(draw.turn,recorded.turn);
    if(Math.hypot(m.x-f.point[0],m.z-f.point[2])>1e-10)first??=step;
    if(!first||!overlay){near(actual,f.point,1e-10);eq(draw.matrix,recorded.matrix);}
    path.push({step,label,air:m.air,pad:{visual}});
  }
  eq([b.steps,ticks.length,events.length,path.length],[1201,81,1,40]);
  const throws=s.inputs.flatMap(h=>h.throws??[]);eq(throws,[{i:9,x:m.x,y:m.z}]);
  const round=x=>+x.toFixed(2),expected=structuredClone(v.events);
  const {object,rule,loud}=expected[0];eq(loud.node,1332);
  object.x=rule.x=round(m.x);object.z=rule.y=round(m.z);
  const originalNode=loud.node;
  const {node}=events[0].loud;
  eq(node,originalNode,'The distraction must attract the same investigation target');
  // Only the two pairs of coordinates above may move: no tolerance for a
  // change of nav cell, range, timing, shatter, or number of reports.
  eq(events,expected);
  for(const [i,q] of ticks.entries()){
    const {step,t,changes,sounds}=v.ticks[i];
    eq(q,{step,t,changes:step===1171?[rule]:changes,
      sounds:step===1171?sounds.map(o=>o.what==='landed'?object:o):sounds});
  }
  const result=trace(path);
  if(!overlay){eq(first,null);eq(events,v.events);eq(result.first.step,1146);eq(result.steps.length,20);}
  else {
    assert(first>1128&&first<1147);
    const stopped=path.filter(r=>r.air&&r.step>=first);
    eq(stopped.length,1166-first);
    if(rebound){
      const measured=checkReturn(path,first,m);
      console.log('Rebound result',JSON.stringify({which,hand,...measured}));
    }else for(const r of stopped){
      const [x,,z]=r.pad.visual.whole.at;
      near([x,z],[m.x,m.z],1e-10);
    }
  }
  const backMM=Math.hypot(m.x-rows.at(-1).point[0],m.z-rows.at(-1).point[2])*1000;
  console.log('Impact result',JSON.stringify({hand,which,visit:sha(bytes),firstChange:first,backMM,end:[m.x,m.z],
    originalNode,nodeChanged:originalNode!==node,event:events[0],path:hash(path),...result}));
  eq(result.clear,!!overlay);
  return {path:hash(path),event:events[0],first};
}
const result=['left','right'].map(run);
eq(result[0].event,result[1].event);eq(result[0].first,result[1].first);
console.log('Staff impact',which,overlay?'candidate clearance':'control overlap reproduced',hash(result));
if(routes){
  // Do not run a rules-only body with widths that default to zero.
  // Fit both test rooms from the very same live copies used for N10.
  const {createSim}=await import('../../src/sim/night.js');
  let fitted=0;
  const fittedApi={createSim,makeBody:args=>{
    const body=makeBody(args),things=buildThings({...args,body});
    things.before();eq(widths({body,things}),fit);eq(things.as(30),'copy');
    eq(copyAt('N31').kind,'mugs');fitted++;return body;
  }};
  if(routes==='--routes'){
    const {checkDistraction}=await import('./locker-distraction.mjs');
    const office=checkDistraction('--corrected',fittedApi);
    eq([fitted,office.rows.length],[65,5]);
    console.log('Office fitted',fitted,office.digest);
  }else{
    // Only expose the older fixture's raw readers. Do not replace any
    // assertions in checkDistraction or touch its recorded source file.
    const test='tools/lib/locker-distraction.mjs';
    eq(sha(read(test)),'5598f8ac1f70085f6565d7c99a510f8a1fe2883b5be090f4d0d1bf120e7b5d0f');
    register('data:text/javascript,'+encodeURIComponent(
      'export async function load(u,c,next){const q=await next(u,c);if(u!=='
      +JSON.stringify(url(test))+' )return q;return {...q,source:Buffer.from(q.source).toString()+"\\nexport {quiet,visit,swing};\\n"}}'));
    const {quiet,visit,swing}=await import('./locker-distraction.mjs');
    const {loadWorld}=await import('./world-node.mjs');
    const local=loadWorld('data',{losTable:false,keep:1500});
    const a={...inputs,nav:local.nav,sight:local.sight,sim:createSim(local)};
    const all=[];
    for(const [mode,leave] of [['outside',null],['early',394],['middle',422],['late',482],['stay',0],['carry',422]]){
      all.push(quiet(fittedApi,a,mode,leave,mode!=='carry'));
    }
    for(const target of [345,346,359,360,361,362,374,375,376,377,398,404,405,406,419,420,421,422]){
      const dir=[-.25,1,0],arc=target===398?{dir,speed:rules.hand.throw}:swing(dir,rules,target);
      for(const [mode,leave] of [['outside',null],['quick',362],['stay',0]]){
        const q=quiet(fittedApi,a,mode,leave,arc);eq(q.row.broken,[target]);all.push(q);
      }
    }
    const chase=[visit(fittedApi,a,'carry',0)];
    for(const [label,dir] of [['near',[-.25,1,0]],['across',[.8,1,0]]])
      for(const n of [282,283])chase.push(visit(fittedApi,a,label,n,dir));
    eq([fitted,all.length,chase.length],[65,60,5]);
    console.log('Office study only',JSON.stringify({all,chase}));
  }
  // The original dock reader expects the true controller path to follow
  // the open-space arc right to the floor, including two vertical drops.
  const {play}=await import('./dock-throw-replay.mjs');
  const api=Object.assign({},...await Promise.all(['world/copies','game/things','xr/fix','xr/way','xr/hide','xr/hands']
    .map(name=>import('../../src/'+name+'.js'))));
  const raw=api.buildThings;
  let checked=0;
  api.buildThings=opts=>{
    const things=raw(opts);
    things.before();eq(widths({body:opts.body,things}),fit);
    eq(things.as(2),'copy');eq(copyAt('N3').kind,'shatter');checked++;
    return things;
  };
  const tape=JSON.parse(read('tools/lib/dock-throw-inputs.json'));
  const dock=['swing','hold','drop','late'].map(k=>play(tape,k,api,{group}));
  eq(checked,4);eq(dock[2].flight,dock[3].flight);
  for(const q of dock)near(q.anchor,dock[1].anchor,.000002);
  console.log('Dock fitted',checked,hash(dock),JSON.stringify(dock.map(r=>r.summary)));
}
}
