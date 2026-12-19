// Supplemental R454 cost test. It is deliberately NOT a hardware timing,
// the warmed 60-frame test or an open-door trial. Keep the same static
// builds as the PA walk. Run one tier/build per process; compare offline.
// node tools/lib/pa-cost.mjs draw quest|desktop DIR LOG
// node tools/lib/pa-cost.mjs compare OLD_LOG NEW_LOG
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {gunzipSync,gzipSync} from 'node:zlib';
import {launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {inspectBuild,relayed,signalled,swung,mounted} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {attachHatch,hatchCode} from './inset-page.mjs';
const [mode,a,b,c,...more]=process.argv.slice(2),eq=assert.deepEqual;
const trial=mode==='draw'?more[0]==='--hatch':c==='--hatch';
const script=trial&&mode==='draw'?await hatchCode(...more.slice(1)):null;
eq(more.length,script?3:0);
assert(['draw','compare'].includes(mode));
const turns=[0,45,90,135,180]; // twice degrees
for(const p of mode==='draw'?[b,c]:[a,b])eq(dirname(resolve(p)),resolve('out/work'));
const limit=195;
const ignored=['clang','clatter','shatter','shatter_broken','leaf','bust_broken','torch'];
const names=[
  'beacon_dome@J5','bell@N27','breaker_lever@J1','cart_fallen@N12','case_door@J7','case_key@J7',
  'chairs_fallen@N13','crate_listener_shut@crate_listener','fire_reset@J10','fire_silence@J10',
  'hoist_button@J5','radio@N8','recorder_lamp@J11','recorder_restart@J11','reset_key_1@J6',
  'reset_key_5@J6','reset_key_9@J6','reset_key_enter@J6','tap_handle@J12','window_latch@J8',
  'window_leaf@J8','phone_handset@J2','climate_reset@J3','climate_dial@J3','valve_wheel@J4',
];
// Require the 24 in the earlier test AND the wheel. Missing, substituted
// and newly added parts must be accounted for, not silently filtered.
function setup(config,items,show,tier){
  const all=Object.entries(items).flatMap(([id,o])=>o.night?o.place.map(p=>id+'@'+p.code):[]);
  eq(all.length,79);
  eq(all.filter(n=>!ignored.includes(n.split('@')[0])).sort(),[...names].sort());
  eq(new Set(names).size,25);
  assert(!all.some(n=>n.endsWith('@J9')));
  const pts=config.points.filter(p=>['court-arch','court-west','court-se','court-nw'].includes(p.id));
  eq(pts.length,4);
  const points=pts.map(({id,eye,aim})=>{
    const [x,y,z]=aim.map((v,j)=>v-eye[j]);
    return {id,pos:eye,yaw:Math.atan2(-x,-z),pitch:Math.atan2(y,Math.hypot(x,z))};
  });
  // Same position and angles as the J9 route, rather than a view looking
  // east from a west wall. It is NOT a fired repair or a moving door.
  points.push({id:'J9',pos:[.95,1.62,36.85],yaw:1.63321513679,pitch:-.08710860577});
  const eyes=show.tiers[tier].budget?.eyes??1;
  eq(eyes,tier==='quest'?2:1);
  return {names,eyes,points,fov:config.fov,config:digest(config),props:digest(items)};
}
function checkCost(tier,row,eyes){
  for(const [n,v] of Object.entries(row))if(n!=='id'&&n!=='loose'&&n!=='programs')assert(Number.isSafeInteger(v)&&v>=0,n);
  for(const [total,shadow,both] of [['calls','shadowCalls','frameCalls'],['triangles','shadowTriangles','frameTriangles']]){
    assert(row[total]>0&&row[total]>=row[shadow]);
    eq(row[both],row[shadow]+eyes*(row[total]-row[shadow]));
  }
  assert(row.programs>0);
  if(tier==='quest')assert(row.frameCalls<limit,'STOP: '+row.frameCalls+' at '+row.id);
}
function checkReport(d){
  const {tier,cfg,groups}=d;
  assert(['quest','desktop'].includes(tier));eq(d.errors,[]);
  eq(d.stage,[true,tier,d.game.slice(0,7),'probe']);
  eq(d.query,{mode:'probe',tier,warm:'0',frames:'2'});
  eq(d.cfg.names,names);eq(groups.length,2);
  eq([d.width,d.height],[320,180]);assert(d.requests>0&&d.card&&d.version);
  if(tier==='quest')assert(d.probeCalls>0&&d.probeCalls<limit);
  for(const [i,g] of groups.entries()){
    eq(g.loose,!!i);eq(g.bodies.map(b=>b.name),names);
    if(g.loose)assert(g.bodies.every(t=>t.shown&&t.night&&t.held));
    eq(g.rows.map(r=>r.id),cfg.points.flatMap(p=>d.hatch?turns.map(()=>p.id):[p.id]));
    if(d.hatch){
      eq(d.game,mounted.game);
      eq(g.rows.map(t=>t.twice),cfg.points.flatMap(()=>turns));
      eq(g.poses.length,g.rows.length);
      for(const [j,t] of g.poses.entries()){
        const row=g.rows[j];
        eq([t.deg*2,t.old,t.seen],[row.twice,null,true]);
        assert(t.world.every(Number.isFinite));
        if(row.id==='J9')assert(row.painted>0,'leaf invisible at J9');
      }
    }
    assert(g.programs.length&&g.programs.every(p=>typeof p[1]==='string'&&p[1].length));
    eq(g.programs.length,g.rows.at(-1).programs);
    for(const r of g.rows)checkCost(tier,r,cfg.eyes);
  }
}
function logBudget(d){
  for(const g of d.groups){
    const label=d.tier+' '+(g.loose?'25':'plain');
    console.log('KEYS',label,g.programs.length,digest(g.programs),'shown',g.bodies.filter(t=>t.shown).length);
    for(const r of g.rows)console.log(label,r.id,r.twice===undefined?'':r.twice/2,'flat calls',r.calls,'shadow',r.shadowCalls,
      'frame calls',r.frameCalls,'frame triangles',r.frameTriangles,'keys',r.programs);
  }
}
if(mode==='draw'){
  const tier=a;assert(['quest','desktop'].includes(tier));
  const {site,files,summary}=inspectBuild(b),{game}=summary;
  const release=[relayed,signalled,swung,mounted].find(o=>o.game===game);assert(release);
  const json=p=>JSON.parse(site.read(p));
  const cfg=setup(json('config/measure.json'),json('data/props.json'),json('config/showcase.json'),tier);
  const query={mode:'probe',tier,warm:'0',frames:'2'},width=320,height=180;
  const browser=await launch(),srv=await serve(files,'/'),errors=[],groups=[];
  const d={tier,game,cfg,query,width,height,version:browser.version(),errors,groups};
  try{
    const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,serviceWorkers:'block'});
    await ctx.route('**/*',route=>{
      const r=route.request(),denied=admit(r.url(),srv.origin,'/',r.method());
      if(!denied)return route.continue();errors.push(denied);return route.abort();
    });
    await ctx.routeWebSocket('**/*',s=>{errors.push('socket');return s.close();});
    const p=await ctx.newPage();
    p.on('pageerror',e=>errors.push(String(e)));
    p.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
    p.on('requestfailed',r=>errors.push([r.url(),r.failure()?.errorText]));
    await p.addInitScript(()=>{
      const t=window.__THREE_DEVTOOLS__=new EventTarget();
      const d=window.__cost={renderers:[],scenes:[]};
      t.addEventListener('observe',({detail:v})=>{
        if(v.isWebGLRenderer)d.renderers.push(v);
        if(v.isScene)d.scenes.push(v);
      });
    });
    const response=p.waitForResponse(srv.url+release.asset,{timeout:90000});
    eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{timeout:90000})).status(),200);
    eq(sha(await(await response).body()),release.js);
    await p.waitForFunction(()=>window.__play?.probe?.()?.done,null,{timeout:120000});
    const first=await p.evaluate(()=>{
      const s=window.__game.info(),q=window.__play.probe();
      if(window.__cost.renderers.length!==1)throw Error('Expected one renderer');
      return {stage:[q.done,s.tier,s.commit,s.mode],card:s.gl.card,probeCalls:q.budget?.calls??null,size:q.drew};
    });
    Object.assign(d,first);
    console.log('PROBE',game,d.stage,d.size,d.probeCalls);
    if(tier==='quest')assert(d.probeCalls>0&&d.probeCalls<limit,'STOP: '+d.probeCalls);
    if(trial){
      eq(release,mounted);
      await attachHatch(p,script,true);
      d.hatch=await p.evaluate(()=>{
        const {source,library,actual}=window.__inset.trial;return {source,library,actual};
      });
    }
    for(const loose of [false,true]){
      const bodies=await p.evaluate(({loose,names})=>{
        const props=window.__play.props;
        if(loose){
          const results=props.say(names.map(n=>n+'=1').join(','),true);
          if(!results.every(t=>t[2]))throw Error('Missing body');
        }
        const list=props.list();
        return names.map(name=>{
          const t=list.find(v=>v.name===name);
          const obj=window.__cost.scenes.map(s=>s.getObjectByName(name)).find(v=>v);
          if(!t||!obj)throw Error('Missing '+name);
          return {...t,held:!!obj.userData.held};
        });
      },{loose,names});
      const rows=[],poses=[];
      for(const pt of cfg.points)for(const twice of trial?turns:[null]){
        const before=trial?await p.evaluate(a=>{
          const h=window.__inset;h.angle=a/2;return h.draws;
        },twice):null;
        const row=await p.evaluate(({pt,loose,eyes,fov})=>{
          const {id,...pose}=pt;
          const v={...pose,fov,t:0,torch:{on:true,pitch:0,yaw:0}};
          const r=window.__play.probeDraw(v,0);
          const gl=window.__cost.renderers[0].getContext();
          if(gl.isContextLost()||gl.getError())throw Error('Graphics error');
          return {id,loose,...r,frameCalls:r.shadowCalls+eyes*(r.calls-r.shadowCalls),
            frameTriangles:r.shadowTriangles+eyes*(r.triangles-r.shadowTriangles),
            programs:window.__cost.renderers[0].info.programs.length};
        },{pt,loose,eyes:cfg.eyes,fov:cfg.fov});
        if(trial){
          const pose=await p.evaluate(id=>window.__inset.sample(id),pt.id);
          row.twice=twice;row.painted=pose.draws-before;poses.push(pose);
        }
        console.log('SAMPLE',loose,pt.id,twice===null?'':twice/2,row.calls,row.shadowCalls,row.frameCalls,row.frameTriangles,row.programs);
        checkCost(tier,row,cfg.eyes);rows.push(row);
      }
      // Keep duplicates and depth programs. Browser object IDs may differ,
      // so compare the sorted list of complete name and cacheKey pairs.
      const programs=await p.evaluate(()=>window.__cost.renderers[0].info.programs.map(x=>[x.name,x.cacheKey]));
      programs.sort((a,b)=>{const l=JSON.stringify(a),r=JSON.stringify(b);return l===r?0:l<r?-1:1;});
      groups.push({loose,bodies,rows,programs,...(trial?{poses}:{})});
    }
    await ctx.close();
  }finally{await browser.close();await srv.close();}
  d.requests=srv.requests.length;
  for(const r of srv.requests)eq([r.status,r.method,r.hash],[200,'GET',files.get(r.key).hash]);
  site.clean();checkReport(d);logBudget(d);
  const bytes=gzipSync(JSON.stringify(d)+'\n',{level:9}),free=statfsSync('.');
  assert(free.bavail*free.bsize>2101248*1024+bytes.length+65536);
  write(c,bytes,{flag:'wx'});console.log('INVENTORY',c,sha(bytes),bytes.length);
}else{
  assert(!c||trial);
  let pair;
  const reports=[a,b].map((f,i)=>{
    const bytes=read(f),d=JSON.parse(gunzipSync(bytes,{maxOutputLength:12e6}));
    pair??=trial?[mounted,mounted]:d.game===swung.game?[swung,mounted]:[relayed,signalled];
    eq(!!d.hatch,trial&&i===1);
    eq(d.game,pair[i].game);checkReport(d);logBudget(d);
    console.log('INVENTORY',f,sha(bytes),bytes.length);
    const {game,stage,...rest}=d;
    return rest;
  });
  const [x,y]=reports;
  for(const [i,g] of x.groups.entries()){
    const n=y.groups[i],label=x.tier+' '+(i?'25':'plain');
    eq(n.bodies,g.bodies);eq(n.programs,g.programs,label+' different program keys');
    if(!trial&&pair[1]===mounted)eq(n.rows,g.rows,label+' changed draw accounting');
    eq(n.rows.length,g.rows.length*(trial?turns.length:1));
    for(const [j,t] of n.rows.entries()){
      const u=g.rows[trial?Math.floor(j/turns.length):j];
      if(trial){
        eq([t.id,t.programs],[u.id,u.programs]);
        assert(t.shadowCalls>=u.shadowCalls&&t.shadowCalls<=u.shadowCalls+1);
        eq(t.calls-t.shadowCalls,u.calls-u.shadowCalls+t.painted);
        assert(t.frameCalls<=u.frameCalls+2*y.cfg.eyes+1);
        continue;
      }
      eq([t.id,t.calls,t.shadowCalls,t.programs],[u.id,u.calls,u.shadowCalls,u.programs]);
      assert(t.frameTriangles<=u.frameTriangles,label+' increased triangles');
    }
    console.log('MATCHED',label,'keys',g.programs.length,'added 0 missing 0',
      'peak frame calls',Math.max(...n.rows.map(r=>r.frameCalls)));
  }
  const strip=({groups,hatch,...rest})=>rest;
  eq(strip(x),strip(y));
  console.log(trial?'HATCH PROBE PASS':'PA COST PASS',x.tier,digest(reports));
}
