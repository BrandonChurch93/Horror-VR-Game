// Repeatable, local R454 evaluation of a proposed inset. This is never
// evidence that the game itself imports the proposal or that a real
// headset, wrist or controller clears the door.
// Arguments: CHECKOUT WALL_REPORT SOURCE SOURCE_SHA write|read|sample
//            OUT FRAME_PREFIX SKIN_PREFIX [WALL_COST_PREFIX COST_PREFIX]
// Prefixes end before "-right", "-quest.gz" etc. Sample accepts a
// partial set of views; a written report always needs the complete set.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,existsSync,statfsSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {mounted} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {plan,visit} from './pa-check.mjs';
import {verifyWood} from './pa-wood.mjs';
import {rebuild,verifyOverlay} from './inset-room.mjs';
import {gloves,compareReadings,close} from './inset-record.mjs';
import {assess} from './inset-clearance.mjs';
import {compareEyes} from './inset-sight.mjs';
import {clearanceNotes,woodScreen} from './inset-envelope.mjs';

const [dir,base,source,pin,action,out,prefix,skinBase,wallCosts,proposalCosts,...extras]=process.argv.slice(2);
const eq=assert.deepEqual,survey=action==='sample',home=resolve('out/work');
assert(!extras.length&&['read','write','sample'].includes(action));
assert(survey||(wallCosts&&proposalCosts));
for(const f of [dir,base,source,out,prefix,skinBase,...(survey?[]:[wallCosts,proposalCosts])]){
  eq(dirname(resolve(f)),home);
}
const bytes=read(base),wall=JSON.parse(bytes),p=await plan(dir,mounted);
eq([wall.game,wall.tree,wall.totals.sessions],[mounted.game,mounted.tree,9]);
const t=await rebuild(p,source,pin),guards=[],visits={},sleeves={},overlay={},comparisons={},costs={};
const report={game:mounted.game,tree:mounted.tree,baseline:sha(bytes),model:t.summary,
  route:p.row.stats.commands,visits,sleeves,overlay,comparisons,costs,guards};
const reject=(label,fn)=>{
  assert.throws(fn,undefined,label);guards.push(label);
};
const control={},flat=['quest','desktop','wide'],keys=[...flat,'left','right'];
const positions=v=>({models:v.models,shapes:v.shapes,rows:v.rows.map(({old,...r})=>r)});
let ruleLog=null;
for(const key of keys){
  const at=prefix+'-'+key,isFlat=flat.includes(key),wide=key==='wide',view=wide?'quest':key;
  if(survey&&!existsSync(join(at,'session.json.gz')))continue;
  const m=wall.visits['new-'+key];eq(dirname(resolve(m.dir)),home);
  const old=await visit(m.dir,p,view,wide),test=await visit(at,p,view,wide,t.wood);
  eq(old.metadata,m);
  eq([m.seat.noLeaf,m.seat.support,m.backing.samples],[45,'sculpture_wall',45]);
  eq([test.metadata.backing,test.a.history.wall],[m.backing,old.a.history.wall]);
  eq(test.a.requests.map(q=>q.key).sort(),old.a.requests.map(q=>q.key).sort());
  eq([test.a.card,test.a.version],[wall.card,wall.version]);
  compareReadings(old,test,{trial:true});
  overlay[key]=verifyOverlay(test.a,t);
  const b=test.a,h=b.hatch,expected=old.a.frames;
  for(const [i,f] of b.frames.entries()){
    const u=expected[i];
    eq(f.state.programs,u.state.programs,key+' shader count changed');
    eq(f.eyes,u.eyes,key+' eye timestamp');
    assert(f.state.calls<=u.state.calls+(isFlat?2:3),key+' extra draws at '+f.tag);
  }
  if(isFlat){
    ruleLog??=b.history.steps;eq(b.history.steps,ruleLog);
    eq(b.skin,undefined);
  }else{
    const hand=await visit(skinBase+'-'+key,p,view);
    compareReadings(old,hand);
    const unchanged=gloves(hand.a,p),candidate=gloves(b,p,{trial:true});
    const before=digest(positions(hand.a.skin)),after=digest(positions(b.skin));
    eq(before,after,'controller or posed glove changed');
    eq(candidate.eyes,unchanged.eyes);eq(candidate.labels,unchanged.labels);
    sleeves[key]={baseline:hand.metadata.session,unchanged:unchanged.mesh,trial:candidate.mesh,
      same:after,rows:candidate.rows,shapes:candidate.distinct};
    control[key]=hand;
    reject(key+' old door drawn',()=>gloves({...b,skin:hand.a.skin},p,{trial:true}));
    const r=b.skin.rows[0];
    reject(key+' shifted grip',()=>gloves({...b,skin:{...b.skin,rows:[{...r,working:r.light},...b.skin.rows.slice(1)]}},p,{trial:true}));
  }
  control[key]??=old;
  // A test must reject tampering without corrupting the stored session.
  // Inject a changed guard, missing vertex, shader-side substitution,
  // invalid transform and a view with the moving leaf never submitted.
  const first=b.frames[0],v=h.views[0];
  const check=z=>verifyOverlay({...b,hatch:{...h,views:[z,...h.views.slice(1)]}},t);
  reject(key+' missing draw',()=>check({...v,draws:0}));
  reject(key+' wrong angle',()=>check({...v,deg:v.deg+1}));
  reject(key+' shifted hinge',()=>{
    const m=[...v.world];m[12]+=.001;check({...v,world:m});
  });
  reject(key+' wrong side',()=>{
    const [mesh,...tail]=h.actual;
    verifyOverlay({...b,hatch:{...h,actual:[{...mesh,side:2},...tail]}},t);
  });
  reject(key+' different oak',()=>verifyWood({...b,history:{...b.history,geometry:[]}},t.wood));
  reject(key+' shifted guard',()=>{
    const s=first.state,pose=[...s.pose];pose[0]+=.01;
    const frames=[{...first,state:{...s,pose}},...b.frames.slice(1)];
    compareReadings(old,{a:{...b,frames}},{trial:true});
  });
  visits['old-'+key]=old.metadata;visits['new-'+key]=test.metadata;
  comparisons[key]=compareEyes(key,old,test,t);
  console.log('CHECKED',key,test.metadata.session,JSON.stringify(overlay[key]),JSON.stringify(sleeves[key]??{}));
}

if(!survey){
  for(const tier of ['quest','desktop']){
    const a=wallCosts+'-'+tier+'.gz',b=proposalCosts+'-'+tier+'.gz';
    const stdout=execFileSync(process.execPath,['tools/lib/pa-cost.mjs','compare',a,b,'--hatch'],{encoding:'utf8'});
    assert(stdout.includes('HATCH PROBE PASS '+tier+' '));
    const data=read(b),r=JSON.parse(gunzipSync(data,{maxOutputLength:12e6}));
    eq([r.tier,r.card,r.version],[tier,wall.card,wall.version]);
    eq([r.hatch.source,r.hatch.library,digest(r.hatch.actual)],[pin,t.summary.library,t.summary.geometry]);
    const stats=r.groups.map(g=>{
      for(const [i,row] of g.rows.entries()){
        const j=row.twice*16/180;assert(Number.isInteger(j));close(g.poses[i].world,t.matrices[j],1e-7);
      }
      return {shown:g.bodies.filter(x=>x.shown).length,programs:g.programs.length,keys:digest(g.programs),
        rows:g.rows.length,maximum:Math.max(...g.rows.map(x=>x.frameCalls)),table:g.rows};
    });
    costs[tier]={control:sha(read(a)),test:sha(data),stats};
    console.log(stdout.trimEnd().split('\n').slice(-3).join('\n'));
  }
  report.clearance=assess(p,t,control);
  report.corners=Object.fromEntries(['left','right'].map(k=>
    [k,clearanceNotes(t,control[k].a,report.clearance.hands[k])]));
  report.woodScreen=woodScreen(report.clearance,report.corners);
  console.log('WOOD ONLY',JSON.stringify(report.woodScreen));
}
p.m.pkg.site.clean();
const all=Object.values(visits),sum=f=>all.reduce((n,m)=>n+f(m),0);
const views=Object.values(comparisons).flat();
assert(views.length);
report.totals={sessions:all.length,pictures:views.length,draws:sum(m=>m.draws),viewports:sum(m=>m.draws*(m.hand?2:1)),
  rules:sum(m=>m.rules),requests:sum(m=>m.requests),guards:guards.length,problems:views.flatMap(m=>m.problems)};
if(!survey){
  eq([all.length,views.length,guards.length],[10,7,34]);
  eq(Object.keys(sleeves),['left','right']);
}
const saved=Buffer.from(JSON.stringify(report,null,2)+'\n');
console.log('All visits',JSON.stringify(report.totals));
if(action==='write'){
  const f=statfsSync('.');
  assert(f.bavail*f.bsize>2101248*1024+saved.length+65536);
  write(out,saved,{flag:'wx'});
}
if(!survey)assert(read(out).equals(saved));
console.log(survey?'PARTIAL INSPECTION':'Reproduced observations, not a release',sha(saved));
