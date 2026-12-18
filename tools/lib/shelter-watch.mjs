// node tools/lib/shelter-watch.mjs CHECKOUT RISK.json out/work/NEW_DIR plan|live|read [--edge]
// QA 6: test the shortest discovery-to-catch interval in the paired
// rules runs, on screen. Both guards turn to look out after getting in.
// No placement, changed seed, edited creature, forced catch or rules skip.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {observePage,title} from './statue-light-frame.mjs';
import {serve,admit,entry} from './static-night-package.mjs';
import {js,sha,digest,atBody} from './locker-night.mjs';
import {museum,size} from './shelter-route.mjs';
import {approach} from './shelter-walk.mjs';

const [dir,risk,out,op,...extra]=process.argv.slice(2),eq=assert.deepEqual;
const edge=extra[0]==='--edge';
assert(extra.length===+edge&&['plan','live','read'].includes(op)&&dirname(resolve(out))===resolve('out/work'));
const m=await museum(dir),{pkg,data,hz}=m,bytes=read(risk),batch=JSON.parse(bytes);
eq(batch.pin,m.pin);
const caught=batch.rows.filter(r=>r.up.reason==='caught');
const gap=r=>r.up.until-r.up.discovery.t;
const test=caught.sort((a,b)=>gap(a)-gap(b))[0],{seed,code,at,up}=test;
const found=up.discovery.t,hit=up.until,dt=data.rules.dt;
eq([seed,code,at,found,hit,hz,dt],[2,'H4',17,50.25,51.25,60,.25]);
assert(caught.length===7&&gap(caught[1])>gap(test));
const query={mode:'live',seed,tier:'quest',sound:0};
const tick=t=>atBody(t/dt+1);
const last=tick(hit)+hz/2;
const shots={shelter:tick(at+1.5),before:tick(found-dt),seen:tick(found),first:tick(found+dt),
  half:tick(hit-2*dt),closing:tick(hit-dt),final:tick(hit)-1,outcome:last};
const plain=x=>JSON.parse(JSON.stringify(x));
// The same read-only sampler is used in the compiled page. Fix precision
// solely for the floating point differences between the two JS engines.
function feet(b){
  return [b.steps,b.x,b.z,b.eye,b.yaw,b.pitch,b.phase,b.hidden,b.torch,b.tablet]
    .map(x=>typeof x==='number'?+x.toFixed(8):x);
}
function beat(s,e){
  const {t,P,C}=s.night;
  return [t,P.hidden,P.flash,P.tablet,C.map(c=>[c.id,c.awake,c.mode,c.node,
    +c.px.toFixed(7),+c.py.toFixed(7),+c.dP.toFixed(7),+c.eP.toFixed(7),c.knowsHide]),e];
}
// A rule reads the body immediately BEFORE that step's command. Release
// on the final input before discovery, or on the very next body step.
const cut=lose=>edge?tick(found)-Number(!lose):(lose?last+1:0);
function play(lose){
  const {w,h}=approach(m,seed,code),{b,n,s,commands,step}=w;
  step({use:true});while(b.phase!=='hidden'){assert(b.steps<tick(at));step();}
  eq([b.steps,n.t,digest(commands),w.stats().path],[tick(at),at,test.commands,test.trace]);
  const angle=Math.atan2(h.x-h.lx,h.z-h.lz)-b.yaw;
  const turn=[Math.atan2(Math.sin(angle),Math.cos(angle))/hz,-b.pitch/hz];
  const start=b.steps;
  while(!s.over&&b.steps<last){
    step({turn:b.steps<start+hz?turn:[0,0],screen:b.steps+1<cut(lose)});
    eq([b.phase,b.hidden,n.P.hidden,b.x,b.z,b.torch],['hidden',h.i,h.i,h.x,h.z,false]);
  }
  eq([s.over,b.steps,s.story.filter(e=>e.type==='found')],[lose,lose?tick(hit):last,lose?up.found:[]]);
  if(lose)eq([n.result.caughtBy,n.result.catchWhile,n.t],['lamp','hidden',hit]);
  // Independently read the commands into a new session, rather than
  // trusting the motion predicted for the screenshots.
  let i=0;const path=[],beats=[];
  const body=data.makeBody(data),t=data.openSession({...data,seed,body,source:{read(b){
    path.push(feet(b));return commands[i++];
  }}});
  t.onStep((sounds,events)=>beats.push(beat(t,events)));
  for(let k=0;k<commands.length;k++)t.step();
  eq([i,t.story,t.inputs,t.over],[b.steps,s.story,s.inputs,s.over]);
  const before=beats.find(r=>r[0]===found-dt)[4][1];
  eq([before[2],before[3],before[7]],[up.discovery.mode,up.discovery.node,+up.discovery.metres.toFixed(7)]);
  const selected=Object.entries(shots).map(([name,k])=>[name,k,beats[Math.floor((Math.min(k,b.steps)-1)/m.period)]]);
  return {id:edge?(lose?'late':'early'):(lose?'up':'down'),lose,path,beats,commands,selected,inputs:digest(s.inputs)};
}
const a=play(false),b=play(true),different=[];
for(const [i,cmd] of b.commands.entries()){
  const other=a.commands[i];
  eq(cmd.tablet,i>=tick(at)&&i+1<cut(true));
  eq(other.tablet,i>=tick(at)&&i+1<cut(false));
  eq({...cmd,tablet:other.tablet},other);
  if(cmd.tablet!==other.tablet)different.push(i+1);
}
if(edge)eq(different,[tick(found)-1]);
else eq(different.length,tick(hit)-tick(at));
for(const [i,[t,index,torch,tablet,actors,events]] of b.beats.entries()){
  if(t>=found)break;
  eq(a.beats[i],[t,index,torch,edge&&tablet,actors,events]);
}
const header={pin:m.pin,risk:sha(bytes),query,shots,seed,code,at,found,hit,hz,dt,size,edge,
  commands:[a,b].map(p=>digest(p.commands)),inputs:[a.inputs,b.inputs],difference:[different[0],different.at(-1),different.length]};
console.log(code,seed,at,found,hit,'steps',a.path.length,b.path.length,'callbacks',a.beats.length,b.beats.length);

// The renderer receives elapsed display times. Between observations feed
// no more than 58 body steps to a draw (the loop caps at 60). The rules
// see all steps. No mutation of the guard, viewpoint or night state.
function drive({hz,commands,width,height}){
  const d=window.__court,g=window.__game,r=d.renderers[0],check=(x,why)=>{if(!x)throw Error(why);};
  const trace=d.trace={path:[],beats:[],phases:[]};
  check(g.screen().phase==='night'&&g.speed()===1&&!g.clock().steps,'not a fresh night');
  g.onScreen(phase=>trace.phases.push([phase,trace.path.length]));
  g.onSounds((sounds,events,s)=>{
    check(!d.session||d.session===s,'changed session');
    d.session=s;trace.beats.push(window.__beat(s,events));
  });
  check(g.source({words:'keys',read(b,s){
    const i=b.steps;
    check(i===trace.path.length&&s===d.session&&commands[i],'missing body input '+i);
    trace.path.push(window.__feet(b));return commands[i];
  }}),'source');
  const to=k=>{
    const ms=1000+(k+.5)*1000/hz;
    check(ms>d.now,'backwards clock');d.loops[0](d.now=ms);
    const clock=g.clock();
    check(clock.steps===k&&Math.abs(clock.alpha-.5)<1e-8,'step or fraction');
    check(trace.path.length===Math.min(k,commands.length),'steps missing');
  };
  const advance=k=>{
    while(k-g.clock().steps>58)to(g.clock().steps+58);
    to(k);
  };
  d.stopAt=k=>{
    // The game does not show intermediate draws to a person. Keep
    // photographed frames at the native test size, including overlays.
    if(k-g.clock().steps>120){
      g.setFormat({width:width/2,height:height/2});advance(k-30);
      g.setFormat({width,height});
    }
    advance(k);
    const {phase,t,player,result,caught,creatures,step,brain}=g.night();
    const {prompt,said,black,hidden}=g.screen();
    check(!r.xr.isPresenting&&!r.getContext().isContextLost(),'not flat or lost');
    const cams=[...d.scenes].flatMap(s=>s.children.filter(c=>c.isCamera&&c.children.some(v=>v.name==='tablet')));
    check(cams.length===1,'main view');
    // __game exposes the night, not the internal rig. Read the live
    // drawing, using the two spheres on this particular pinned stand-in.
    const camera=cams[0],group=d.scene.getObjectByName('night creatures');
    const lamp=group.getObjectByName('lamp'),spheres=[];
    check(lamp&&lamp.parent===group,'missing lamp');
    lamp.traverse(o=>{if(o.isMesh&&o.geometry.type==='SphereGeometry')spheres.push(o);});
    const head=spheres.find(o=>o.material.isMeshStandardMaterial);
    const bulb=spheres.find(o=>o.material.isMeshBasicMaterial);
    check(spheres.length===2&&head&&bulb&&head.parent===bulb.parent.parent.parent,'unexpected lamp parts');
    check(bulb.parent.children.some(o=>o.isSpotLight&&o.position.equals(bulb.position)),'bulb and lamp disagree');
    // A projected centre alone is not proof the part is visible. A wall,
    // the slit mask or the tablet could still be in the way.
    const screen=o=>{
      const w=lamp.position.clone().setFromMatrixPosition(o.matrixWorld);
      const pos=w.clone().applyMatrix4(camera.matrixWorldInverse),ndc=w.clone().project(camera);
      return {world:w.toArray(),depth:-pos.z,x:(ndc.x+1)*width/2,y:(1-ndc.y)*height/2,
        inFrame:pos.z<0&&Math.max(...ndc.toArray().map(Math.abs))<=1};
    };
    const points=lamp.visible?{head:screen(head),bulb:screen(bulb)}:null;
    if(phase==='night'){
      const c=d.session.creature(1,g.clock().alpha);
      check(Math.hypot(c.x-lamp.position.x,c.z-lamp.position.z)<1e-7,'rules and drawing diverged');
    }
    return {phase,t,player,result,caught,step,brain:!!brain,clock:g.clock(),speed:g.speed(),
      action:d.session.night.result.catchWhile??null,creature:creatures[1],body:trace.path.length,
      view:[innerWidth,innerHeight,r.domElement.width,r.domElement.height],
      overlay:{prompt,said,black,hidden},camera:camera.matrixWorld.toArray(),lamp:lamp.position.toArray(),points};
  };
}
async function capture(browser,p){
  const srv=await serve(pkg.files,'/'),ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
  const errors=[],frames=[],record={...header,version:browser.version(),id:p.id,errors,frames,requests:srv.requests};
  try{
    await ctx.route('**/*',route=>{
      const q=route.request(),why=admit(q.url(),srv.origin,'/',q.method());
      if(why){errors.push(why);return route.abort('blockedbyclient');}
      return route.continue();
    });
    await ctx.routeWebSocket('**/*',s=>{errors.push('socket');return s.close();});
    const page=await ctx.newPage();await page.addInitScript(observePage);
    page.on('pageerror',e=>errors.push(String(e)));
    page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
    page.on('requestfailed',q=>errors.push(q.failure()?.errorText));
    const script=page.waitForResponse(srv.url+entry,{timeout:120000});
    eq((await page.goto(srv.url+'?'+new URLSearchParams(query),{waitUntil:'load',timeout:120000})).status(),200);
    record.script=sha(await (await script).body());eq(record.script,js);
    await page.waitForFunction(()=>!!window.__game,null,{timeout:120000});
    await page.evaluate(()=>window.__game.ready);
    record.info=await page.evaluate(()=>{
      const {mode,tier,seed,commit}=window.__game.info();return {mode,tier,seed,commit};
    });
    record.title=await page.evaluate(title);
    eq(record.title,[true,'statue',true,0]);await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    await page.evaluate('window.__feet=('+feet+');window.__beat=('+beat+');void 0');
    await page.evaluate(drive,{hz,commands:p.commands,...size});
    console.log(p.id,'start',record.info);
    for(const [name,k] of p.selected){
      const state=await page.evaluate(k=>window.__court.stopAt(k),k);
      const png=await page.screenshot({type:'png',timeout:120000});
      eq(await page.evaluate(()=>window.__game.clock()),state.clock);
      const path=p.id+'-'+name+'.jpg';
      const jpg=await sharp(png).jpeg({quality:95,chromaSubsampling:'4:4:4'}).toBuffer();
      write(join(out,path),jpg,{flag:'wx'});
      frames.push({name,k,state,path,jpg:sha(jpg),png:sha(png)});
      console.log(p.id,name,state.phase,k,state.t,state.creature.mode,state.player.hidden,state.player.tablet,jpg.length);
    }
    record.trace=await page.evaluate(()=>window.__court.trace);
  }finally{
    await ctx.close();await srv.close();
    write(join(out,p.id+'.json.gz'),gzipSync(JSON.stringify(record)),{flag:'wx'});
  }
}
async function check(p){
  const file=read(join(out,p.id+'.json.gz')),r=JSON.parse(gunzipSync(file));
  for(const [k,v] of Object.entries(header))eq(r[k],v);
  eq([r.script,r.id,r.errors,r.info,r.title],[js,p.id,[],{mode:'live',tier:'quest',seed,commit:m.pin.game.slice(0,7)},[true,'statue',true,0]]);
  eq(r.requests.filter(q=>q.key===entry).map(q=>q.hash),[js]);
  for(const q of r.requests)eq([q.status,q.rejected,q.method,q.hash],[200,null,'GET',pkg.files.get(q.key).hash]);
  eq([r.trace.path.length,r.trace.beats.length],[p.path.length,p.beats.length]);
  for(const [i,f] of r.trace.path.entries())eq(f,plain(p.path[i]),p.id+' foot '+i);
  for(const [i,v] of r.trace.beats.entries())eq(v,plain(p.beats[i]),p.id+' rule '+i);
  // onScreen also reports the current phase at registration.
  eq(r.trace.phases,p.lose?[['night',0],['caught',tick(hit)]]:[['night',0]]);
  eq(r.frames.length,p.selected.length);
  for(const [i,[name,k,row]] of p.selected.entries()){
    const f=r.frames[i],s=f.state,lost=p.lose&&k===last;
    eq([f.name,f.k,f.path,s.phase,s.t,s.player.hidden,s.player.tablet,s.player.flashlight,s.player.room],
      [name,k,p.id+'-'+name+'.jpg',lost?'caught':'night',row[0],code,row[3],false,'storage']);
    eq([s.brain,s.speed,s.body,s.step,s.clock.steps,s.view],[false,1,Math.min(p.path.length,k),row[0]/dt+Number(!lost),k,[640,360,640,360]]);
    eq([s.creature.id,s.creature.mode,s.creature.far],['lamp',row[4][1][2],+row[4][1][6].toFixed(2)]);
    if(lost)eq([s.result.caughtBy,s.result.reason,s.caught.who,s.action],['lamp','caught','lamp','hidden']);
    else eq([s.result,s.overlay.prompt],[null,p.commands[k-1].tablet?'':'E: get out']);
    if(k>=shots.before){
      for(const pt of [s.points.head,s.points.bulb]){
        assert([pt.x,pt.y,pt.depth,...pt.world].every(Number.isFinite));
        if(pt.inFrame)assert(pt.depth>0&&pt.x>=0&&pt.x<=size.width&&pt.y>=0&&pt.y<=size.height);
      }
      console.log(p.id,name,'head / bulb',...Object.values(s.points).map(v=>[Math.round(v.x),Math.round(v.y),v.inFrame]));
    }
    const buf=read(join(out,f.path));eq(sha(buf),f.jpg);
    const meta=await sharp(buf).metadata();eq([meta.format,meta.width,meta.height],['jpeg',640,360]);
  }
  console.log(p.id,'record',sha(file),r.requests.length,'requests',r.trace.phases);
  return r;
}
if(op==='plan')console.log(a.selected.map(([name,k,row])=>[name,k,row[0],row[4][1]]));
if(op==='live'){
  mkdirSync(out);
  const {launch}=await pkg.site.load('tools/lib/harness.mjs'),browser=await launch();
  try{for(const p of [a,b])await capture(browser,p);}finally{await browser.close();}
}
if(op!=='plan'){
  const down=await check(a),raised=await check(b);eq(down.version,raised.version);
  for(let i=0;i<down.frames.length-1;i++){
    const x=down.frames[i],y=raised.frames[i];
    eq(x.state.camera,y.state.camera);
    if(!edge)assert(x.png!==y.png);
    else if(x.k<=shots.before)eq(x.png,y.png);
    if(x.k<=shots.before)eq(x.state.lamp,y.state.lamp);
  }
  if(edge){
    const diff=raised.trace.path.flatMap((f,i)=>f[9]!==down.trace.path[i][9]?[f[0]]:[]);
    // feet() observes state just before a read, with the preceding step number.
    eq(diff,different);
    eq(raised.trace.beats.flatMap((v,i)=>v[3]!==down.trace.beats[i][3]?[v[0]]:[]),[found]);
    assert(down.frames.at(-2).png!==raised.frames.at(-2).png);
  }
  console.log('Matched display test',digest(header));
}
pkg.site.clean();
