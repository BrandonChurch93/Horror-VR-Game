// QA only. Isolated fault at 12 s, delayed wakes. The keyboard is real, the
// guard placement and clock are controlled. No simulated headset, helper line,
// forced pose, reparenting, altered materials, or changes to a repair.
// node tools/lib/repair-key-check.mjs <tag> J3|J7|J8 --root=<compiled checkout>
//   [--old] [--compare=<old tag>] [--tier=desktop|quest]
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
import {Quaternion,Vector3} from 'three';

const {positionals,values}=parseArgs({allowPositionals:true,options:{
  root:{type:'string'},tier:{type:'string',default:'desktop'},
  old:{type:'boolean',default:false},compare:{type:'string'}
}});
assert.equal(positionals.length,2);
const [tag,code]=positionals,{old,tier}=values;
for(const t of [tag,values.compare])if(t!==undefined)assert(/^[a-z0-9-]+$/i.test(t));
assert(['desktop','quest'].includes(tier));assert(['J3','J7','J8'].includes(code));
assert(old?!values.compare:!!values.compare);
const base=path.resolve(values.root??'.'),folder=t=>path.resolve('out/work/repair-key-'+t,code),out=folder(tag);
const git=(...a)=>execFileSync('git',a,{encoding:'utf8',cwd:base}).trimEnd();
const read=p=>fs.readFileSync(path.join(base,p)), json=p=>JSON.parse(read(p));
const load=p=>import(pathToFileURL(path.join(base,p)).href);
const hash=b=>createHash('sha256').update(b).digest('hex');
const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
const {framesCtx,framesOf}=await load('tools/play-lib.mjs');
const {createSim}=await load('src/sim/night.js'),{loadWorld}=await load('tools/lib/world-node.mjs');
const {RULES_DT:dt,BODY_PER_RULE:bpr}=await load('src/core/time.js');
assert.equal(base,ROOT);
const revision=git('rev-parse','HEAD'),short=git('rev-parse','--short','HEAD'),tree=git('rev-parse','HEAD^{tree}');
const script='assets/'+fs.readdirSync(path.join(base,'dist/assets')).find(f=>/^index-.*\.js$/.test(f));
const sha=hash(read('dist/'+script));
const clean=()=>{
  assert.equal(git('rev-parse','HEAD'),revision);
  assert.equal(git('status','--porcelain','--','src','config','data','index.html','public','vite.config.js'),'');
  assert.equal(hash(read('dist/'+script)),sha);
};
clean();
const rules=json('config/rules.json'),map=json('data/map.json'),job=map.jobs.find(o=>o.code===code);
const parts=json('data/rooms.json')[job.room].own_things.find(o=>o.code===code).move;
const s=job.secs,names=parts.map(x=>x.body+'@'+code),weights=parts.map(x=>x.share??1);
const f=weights[0]/(weights[0]+weights[1]),edge=f*s,N=edge/dt,M=s/dt;
assert.equal(parts.length,2);assert.equal(parts[1].axis,'z');assert.equal(parts[1].kind,'turn');
assert.equal(dt,rules.dt);assert.equal(dt,.25);assert(Number.isInteger(N)&&Number.isInteger(M));
const first=12,cfg=structuredClone(rules),stand=[map.start.x,map.start.y];
assert(Math.hypot(stand[0]-job.x,stand[1]-job.y)>rules.jobs.minWalk);
delete cfg._from;cfg.wakes=cfg.wakes.map(()=>1e6);
const jobs={count:1,first,tail:cfg.night-first-1,jitter:0};Object.assign(cfg.jobs,jobs);
const settings=[...cfg.wakes.map((v,i)=>['wakes.'+i,v]),...Object.entries(jobs).map(([k,v])=>['jobs.'+k,v])];
const sim=createSim(loadWorld(path.join(ROOT,'data'),{losTable:false,keep:200}));
let seed;
for(let i=1;i<5000&&!seed;i++){
  const n=sim.openNight(cfg,null,i,{tell:true});
  for(let k=0;k<(first+1)/dt;k++)n.tick({x:stand[0],y:stand[1]});
  if(n.jobs.length===1&&n.jobs[0].code===code)seed=i;
}
assert(seed);
const size={width:1280,height:720},trace={code,revision,tree,script,sha,old,tier,seed,size,s,edge,dt,bpr,parts,settings,
  scope:'Controlled keyboard in the compiled game; not XR or a full night.',requests:[],errors:[],rows:[],photos:{},pass:false};
const save=()=>fs.writeFileSync(path.join(out,'trace.json'),JSON.stringify(trace,null,1)+'\n');
assert(!fs.existsSync(out));fs.mkdirSync(out,{recursive:true});save();
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,'expected '+b+', observed '+a);
const clamp=x=>Math.max(0,Math.min(1,x));
const span=parts[1].to-parts[1].from;
// From the actual mesh, relative to its mount in the room, not the grip's report.
function readTransform(raw,p){
  const home=new Quaternion().fromArray(raw.home,3),here=new Quaternion().fromArray(raw.q);
  const rel=home.clone().invert().multiply(here);
  const delta=new Vector3().fromArray(raw.p).sub(new Vector3().fromArray(raw.home)).applyQuaternion(home.clone().invert());
  for(const k of ['x','y','z'])if(k!==p.axis||p.kind==='slide')near(rel[k],0);
  for(const k of ['x','y','z'])if(k!==p.axis||p.kind==='turn')near(delta[k],0);
  assert(raw.visible&&raw.children>0,raw.name+' not in the scene');
  return p.kind==='turn'?Math.atan2(rel[p.axis],rel.w)*360/Math.PI:delta[p.axis];
}
const browser=await launch(),site=await serve({dist:true});
let js;
try{
  const ctx=framesCtx({browser:{newPage:async opts=>{
    const page=await browser.newPage(opts);
    page.on('requestfailed',r=>trace.requests.push([r.url(),r.failure()?.errorText]));
    page.on('response',r=>{
      if(r.url()===site.url+script)js=r;
      if(r.status()>=400||(/^https?:/.test(r.url())&&!r.url().startsWith(site.url)))trace.requests.push([r.url(),r.status()]);
    });
    return page;
  }}});
  const {page,errors,info}=await openGame(ctx.browser,site.url,{mode:'live',tier,seed},size);
  trace.errors=errors;
  assert.equal(info.tier,tier);assert.equal(info.commit,short);
  assert(js?.ok()&&hash(await js.body())===sha);
  const G=(fn,x)=>page.evaluate(fn,x),frames=framesOf({G}),keys=page.keyboard;
  assert(await G(({settings,code})=>{
    window.__frames.inc=0;
    const g=window.__game;g.holdAt(0);
    window.__repairKeys=[];
    for(const t of ['keydown','keyup'])addEventListener(t,e=>{
      if(e.code!=='KeyE')return;
      const n=g.night(),j=n.faults.find(j=>j.code===code);
      window.__repairKeys.push({type:t,step:n.step,t:n.t,worked:j.worked,trusted:e.isTrusted,repeat:e.repeat});
    },true);
    return settings.every(([k,v])=>g.set(k,v));
  },{settings,code}));
  await keys.press('Enter');
  assert.deepEqual(await G(([x,z])=>{
    const g=window.__game;
    return [g.night().phase,g.night().seed,g.put(x,z,x,z-3)];
  },stand),['night',seed,true]);
  const to=target=>G(target=>new Promise((ok,no)=>{
    const g=window.__game,F=window.__frames;let left=80;
    g.holdAt(target);F.inc=.8;
    function tick(){
      const n=g.night();
      if(n.step===target){F.inc=0;return ok();}
      if(n.step>target||n.phase!=='night'||--left===0){F.inc=0;return no(Error('could not reach '+target+' at '+n.step));}
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }),target);
  const start=first/dt+10;
  await to(start-1);
  trace.placed=await G(c=>{
    const g=window.__game,o=g.things(),j=o.faults.find(o=>o.code===c),gs=o.grips.filter(o=>o.code===c);
    if(gs.length!==2||gs.some(h=>h.progress!==0))throw Error('not ready: '+JSON.stringify(gs));
    const [x,y,z]=gs[1].at;
    // Look just high of the second grip so that the crosshair cannot cover it.
    const at=[...j.node,x,z,y+.08];
    if(!g.put(...at))throw Error('invalid job stand');
    return {at,look:g.look(),node:j.node,names:gs.map(g=>g.body)};
  },code);
  assert.deepEqual(trace.placed.names,names);
  const sample=async i=>{
    await to(start+i);
    const row=await G(({code,names})=>{
      const g=window.__game,n=g.night(),j=n.faults.find(x=>x.code===code),c=g.clock();
      const groups=window.__frames.scenes.flatMap(s=>s.children.filter(o=>o.name==='props'));
      const meshes=names.map(name=>{
        const matches=groups.flatMap(a=>a.children.filter(o=>o.name===name));
        if(matches.length!==1)throw Error('ambiguous object '+name+': '+matches.length);
        const o=matches[0];let visible=true;
        for(let a=o;a;a=a.parent)visible&&=a.visible;
        return {name,visible,home:o.userData.home,p:o.position.toArray(),q:o.quaternion.toArray(),
          children:o.children.length,world:o.matrixWorld.toArray()};
      });
      const grips=g.things().grips.filter(h=>h.code===code);
      const canvas=document.querySelector('canvas');
      return {step:n.step,t:n.t,clock:c.steps,alpha:c.alpha,phase:n.phase,awake:n.creatures.some(o=>o.awake),
        frame:[canvas.width,canvas.height],at:[n.player.x,n.player.z],look:g.look(),prompt:g.screen().prompt,
        jobCount:n.faults.length,worked:j.worked,fixing:n.player.fixing,fixedAt:j.fixedAt,grips,meshes};
    },{code,names});
    trace.rows.push(row);
    row.real=row.meshes.map((m,j)=>readTransform(m,parts[j]));
    assert.equal(row.step,start+i);assert.equal(row.jobCount,1);assert.equal(row.phase,'night');assert(!row.awake);
    assert.deepEqual(row.look,trace.placed.look);assert.deepEqual(row.at,trace.placed.node);
    assert.deepEqual(row.grips.map(g=>g.body),names);
    if(!old)assert.equal(row.alpha,0);
    const on=i>0&&(i<=N||i>N+4);
    const work=i<=N?i*dt:i<=N+4?edge:(i-4)*dt;
    assert.equal(row.worked,work);
    if(i){assert.equal(row.clock-trace.rows[0].clock,i*bpr);assert.equal(row.t-trace.rows[0].t,i*dt);}
    // At a held step the new earned quarter has not yet played out. Completion
    // itself is a separate state. Returning buttons are out when released.
    const picture=on?work-dt:work;
    const fixed=work===s;assert.equal(row.fixedAt,fixed?row.t:-1);
    if(i>N&&i<=N+4){assert.equal(row.fixing,null);assert(row.grips[1].inTurn);}
    for(let j=0;j<2;j++){
      const p=parts[j],g=row.grips[j],back=p.back??(p.kind==='slide');
      const a=j?edge:0,b=j?s-dt:edge;
      const t0=old?g.lo*(s-dt):a,t1=old?g.hi*(s-dt):b;
      near(g.lo,j?f:0);near(g.hi,j?1:f);
      const k=fixed?(back?0:1):back&&(!on||picture>=t1)?0:clamp((picture-t0)/(t1-t0));
      near(g.progress,k);near(g.value,p.from+(p.to-p.from)*k);near(row.real[j],g.value);
    }
    return row;
  };
  const shot=async label=>{
    const r=trace.rows.at(-1);
    await frames.wait(1);
    const img=await page.screenshot({type:'png',timeout:60000});
    assert.equal(img.readUInt32BE(16),size.width);assert.equal(img.readUInt32BE(20),size.height);
    assert.equal(await G(()=>window.__game.night().step),r.step);
    fs.writeFileSync(path.join(out,label+'.png'),img,{flag:'wx'});
    trace.photos[label]={step:r.step,worked:r.worked,angles:r.real,sha:hash(img),bytes:img.length};
    console.log(code,label,'step',r.step,'work',r.worked,'drawn',r.real,'image',img.length);save();
  };
  console.log(code,short,tier,'seed',seed,'stand',trace.placed.at,'switch',edge,'of',s);
  const before=await sample(0);assert(/^E, held: /.test(before.prompt));
  await shot('start');
  await keys.down('KeyE');
  for(let i=1;i<=N;i++)await sample(i);
  await keys.up('KeyE');
  for(let i=N+1;i<=N+4;i++)await sample(i);
  await shot('idle');
  await keys.down('KeyE');
  for(let i=N+5;i<=M+4;i++){
    await sample(i);
    if(!old&&i===N+4+Math.ceil((M-N)*.5)+1)await shot('turn');
  }
  await keys.up('KeyE');
  if(!old)await shot('fixed');
  trace.keys=await G(()=>window.__repairKeys);
  assert.equal(trace.keys.length,4);
  trace.keys.forEach((k,i)=>{
    assert(k.trusted&&!k.repeat);assert.equal(k.type,i%2?'keyup':'keydown');
    assert.equal(k.worked,[0,edge,edge,s][i]);assert.equal(k.step,start+[0,N,N+4,M+4][i]);
  });
  const early=trace.rows.slice(N+1,N+5).map(r=>r.real[1]-before.real[1]);
  const prediction=(edge/(s-dt)-f)/(1-f)*span;
  assert(prediction>0);
  early.forEach(a=>near(a,old?prediction:0));
  const end=trace.rows.at(-1);
  assert.equal(end.fixedAt,trace.keys[2].t+s-edge);
  trace.result={early,oldPrediction:prediction,fixedAt:end.fixedAt,secondsEarned:end.worked,
    secondsElapsed:end.fixedAt-before.t,idleSamples:early.length,poses:trace.rows.length*2};
  if(!old){
    const control=JSON.parse(fs.readFileSync(path.join(folder(values.compare),'trace.json')));
    assert(control.pass&&control.old&&control.revision!==revision);
    for(const key of ['code','tier','seed','size','s','edge','dt','bpr','parts','settings','placed','keys'])assert.deepEqual(trace[key],control[key],key);
    const common=rows=>rows.map(({clock,alpha,grips,meshes,real,...r})=>({...r,inTurn:grips.map(g=>g.inTurn)}));
    assert.deepEqual(common(trace.rows),common(control.rows));
    assert.deepEqual(trace.rows[0].real,control.rows[0].real);assert.deepEqual(end.real,control.rows.at(-1).real);
    assert.equal(end.fixedAt,control.result.fixedAt);control.result.early.forEach(x=>near(x,prediction));
    trace.control={revision:control.revision,sha:control.sha,early:control.result.early,equalStates:trace.rows.length,
      startImageMatches:trace.photos.start.sha===control.photos.start.sha};
    console.log('same input, view, credited work, prompts, turn and end',trace.control);
  }
  assert.deepEqual(errors,[]);assert.deepEqual(trace.requests,[]);
  await page.close();clean();trace.pass=true;console.log('R405 KEY PASS',code,trace.result);
}catch(e){trace.failure=e.stack;throw e;}
finally{save();await browser.close();await site.close();}
