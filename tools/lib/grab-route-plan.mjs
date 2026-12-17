// R431. Plan a repeatable keyboard route with this unmodified game's own physics.
// The browser gets mouse pixels, buttons and key events, never this Node source.
// No position setters, item writes, bot, time skip, modified wakes or forced outcomes.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
export async function routePlan(base,move=true,entry=null){
  const file=x=>resolve(base,x),mod=x=>import(pathToFileURL(file(x)).href);
  const json=x=>JSON.parse(read(file(x)));
  const {BODY_DT:dt}=await mod('src/core/time.js');
  const {loadWorld}=await mod('tools/lib/world-node.mjs');
  const {makeBody}=await mod('src/game/body.js');
  const {blankIntent}=await mod('src/game/input.js');
  const {openSession}=await mod('src/game/session.js');
  const {createSim}=await mod('src/sim/night.js');
  const rules=json('config/rules.json'),map=json('data/map.json');
  const def=read(file('src/game/input.js'),'utf8').match(/function makeKeyboardMouse\(canvas, \{ look = ([.\d]+)/);
  assert(def);
  const sens=Number(def[1])*rules.stage.settings.mouse.first;
  const world=loadWorld(file('data'),{losTable:false,keep:1500}),{nav,sight}=world;
  const body=makeBody({nav,sight,map,rules,free:new Uint8Array(read(file('data/free.u8')))});
  const seed=1,s=body.state,commands=[],pos=()=>[s.x,s.z],landings=[],ticks=[];
  let intent;
  const session=openSession({sim:createSim(world),nav,map,rules,body,seed,source:{read:()=>intent}});
  session.onStep(sounds=>{
    landings.push(...sounds.filter(a=>a.what==='landed').map(a=>a.thing));
    ticks.push([s.steps,s.x,s.z,s.yaw,s.pitch,s.holding]);
  });
  const maker=code=>body.makers.find(m=>m.code===code);
  const b=maker('N3'),t=maker('N7'),step=rules.player.run*dt;
  const at=m=>[m.x,m.z],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const aim=([x,z],[cx,cz])=>Math.atan2(x-cx,z-cz);
  const wrap=v=>Math.atan2(Math.sin(v),Math.cos(v)),pixels=v=>-Math.round(v/sens);
  const room=p=>map.rooms.filter(r=>r.rects.some(([x,y,w,h])=>p[0]>=x&&p[0]<w&&p[1]>=y&&p[1]<h)).map(r=>r.id);
  const visited=new Set(),footprints=createHash('sha256');
  let metres=0;
  assert.deepEqual(pos(),[map.start.x,map.start.y]);assert.equal(s.steps,0);assert.equal(s.holding,-1);
  function run(label,n,{dx=0,dy=0,keys=[],click=false}={}){
    assert(n>0&&[n,dx,dy].every(Number.isSafeInteger));
    const start=pos(),from=s.steps;
    assert(keys.every(k=>['ShiftLeft','KeyW','KeyA'].includes(k)));
    for(let i=0;i<n;i++){
      const p=pos();
      intent=blankIntent();
      intent.move=[keys.includes('KeyA')?-1:0,keys.includes('KeyW')?1:0];
      intent.pace=keys.includes('ShiftLeft')?'run':'walk';intent.keep=true;
      if(i===0){
        intent.turn=[-sens*dx,-sens*dy];
        if(click)intent[s.holding<0?'grab':'throw']=true;
      }
      session.step();assert(!session.over);assert.equal(s.steps,from+i+1);
      const d=dist(p,pos());
      assert(d<=step+1e-9&&body.ok(...pos()));metres+=d;
      if(keys.length)assert(Math.abs(d-step)<1e-8,label+' blocked at '+pos()+' after '+i+' running steps from '+start);
      for(const name of room(pos()))visited.add(name);
      footprints.update(JSON.stringify([s.steps,...pos(),s.yaw,s.pitch,s.holding])+'\n');
    }
    const held=body.makers[s.holding]?.code??null;
    commands.push({label,n,dx,dy,keys,click,end:{step:s.steps,at:pos(),yaw:s.yaw,pitch:s.pitch,
      pace:s.pace,held,prompt:s.prompt,items:[b,t].map(m=>({code:m.code,at:at(m),broken:m.broken}))}});
  }
  const look=(yaw,pitch=0)=>({dx:pixels(wrap(yaw-s.yaw)),dy:pixels(pitch-s.pitch)});
  const forward=['ShiftLeft','KeyW'],left=['ShiftLeft','KeyA'];
  function go(label,to){
    const n=Math.round(dist(pos(),to)/step);
    run(label,n,{...look(aim(pos(),to)),keys:forward});
    assert(dist(pos(),to)<step,label+' missed '+to+' at '+pos());
  }
  function face(label,m){
    run(label,1,look(aim(pos(),at(m)),Math.atan2(.2-s.eye,dist(pos(),at(m)))));
    assert.equal(s.prompt,'Click: pick up '+m.takes+' ('+m.name+')');
  }
  run('office',1);
  go('lobby',[27.75,37.5]);go('settee',[27.75,31.35]);go('arch',[29.98,29.05]);
  go('hall',[34.04,24.3]);go('dais',[34.04,18.20]);go('north',[30,14.65]);
  go('corridor',[30,11.65]);go('east',[36,11.65]);go('workshop',[36,8.45]);
  if(entry){
    // Split the last approach to the tins on the first step inside reach.
    // No puts, cuts or adjustments to object positions or the game's clock.
    assert(['short','edge'].includes(entry));
    const to=[37.85,8.18],change=look(aim(pos(),to),Math.atan2(.15-s.eye,t.take));
    const yaw=s.yaw-change.dx*sens;
    const distance=n=>dist(at(t),[s.x-n*step*Math.sin(yaw),s.z-n*step*Math.cos(yaw)]);
    const cross=Array.from({length:Math.round(dist(pos(),to)/step)},(_,i)=>i+1).find(n=>distance(n)<=t.take);
    assert(cross>2);
    run('outside',cross-2,{...change,keys:forward});
    assert(dist(pos(),at(t))>t.take&&!s.prompt&&s.holding===-1);
    run('nearby',1,{keys:forward,click:entry==='short'});
    assert(dist(pos(),at(t))>t.take&&!s.prompt&&s.holding===-1);
    run('enter',1,{keys:forward,click:entry==='edge'});
    assert(dist(pos(),at(t))<=t.take&&!t.broken);
    if(entry==='short')assert.equal(s.holding,-1);
    const unoffered=s.holding===t.i;
    assert(s.holding===-1||unoffered);
    if(!unoffered)assert.equal(s.prompt,'Click: pick up '+t.takes+' ('+t.name+')');
    run('check',1,{click:entry==='short'});
    if(entry==='short')assert.equal(s.holding,t.i);
    const result=s.holding;
    run('settled',30);assert.equal(s.holding,result);
    assert.deepEqual(landings,[]);assert(s.steps*dt<Math.min(...rules.wakes));
    assert.deepEqual([...visited],['office','lobby','hall','corridor','workshop']);
    return {entry,seed,sens,dt,metres,steps:s.steps,rooms:[...visited],cross,unoffered,
      plannedFeetHash:footprints.digest('hex'),commands,ticks};
  }
  go('stack',[37.85,8.18]);
  face('find-tins',t);run('take-tins',1,{click:true});assert.equal(s.holding,t.i);
  go('return',[36,8.5]);go('hallway',[36,11.65]);go('west',[6,11.65]);
  go('dock',[6,7.72]);go('pallets',[10.02,7.72]);go('bench',[10.04,8.29]);
  assert.equal(s.holding,t.i);assert(!b.broken);
  run('aim',1,look(-Math.PI/2,-.9));run('throw',1,{click:true});assert.equal(s.holding,-1);assert(t.y>0);
  run('land',45);assert(!b.broken&&!t.broken);assert.equal(t.y,0);assert.deepEqual(landings,['N7']);
  const bottles=at(b),tins=at(t),separation=dist(tins,bottles);
  assert(separation>.1&&separation<.5,'unexpected landing '+tins);
  // Find a reachable point just on the bottle side of the bisector. Aim at the
  // bottle. One normal running step to the left crosses the line. Both objects
  // stay in reach. Only the resulting integer pixels and keys enter the replay.
  const u=tins.map((v,i)=>(v-bottles[i])/separation),mid=tins.map((v,i)=>(v+bottles[i])/2);
  const target=mid.map((v,i)=>v-1.1*[-u[1],u[0]][i]-u[i]*step/2);
  let best;
  for(let n=4;n<=20;n++)for(let dx=-Math.floor(Math.PI/sens);dx<=Math.floor(Math.PI/sens);dx++){
    const a=s.yaw-dx*sens;
    const p=[s.x-n*step*Math.sin(a),s.z-n*step*Math.cos(a)];
    const cost=dist(p,target);
    if(cost>.18||(best&&cost>=best.cost))continue;
    const yaw=a-pixels(wrap(aim(p,bottles)-a))*sens;
    const q=[p[0]-step*Math.cos(yaw),p[1]+step*Math.sin(yaw)];
    if(dist(p,tins)-dist(p,bottles)<.002||dist(q,bottles)-dist(q,tins)<.002)continue;
    if(![p,q].every(v=>body.ok(...v)&&dist(v,tins)<t.take&&dist(v,bottles)<b.take))continue;
    if(body.walkable(...pos(),...p))best={n,dx,cost};
  }
  assert(best,'no such approach on this build');
  run('approach',best.n,{dx:best.dx,dy:pixels(-s.pitch),keys:forward});
  face('offer',b);assert(!t.broken&&!b.broken);
  run('result',1,{click:true,keys:move?left:[]});
  const result=body.makers[s.holding]?.code??null;
  run('settled',30);assert.equal(body.makers[s.holding]?.code??null,result);
  assert(!b.broken&&!t.broken);assert.equal(s.steps*dt<Math.min(...rules.wakes),true);
  assert.deepEqual([...visited],['office','lobby','hall','corridor','workshop','dock']);
  if(!move)assert.equal(result,'N3');
  return {seed,sens,dt,move,metres,steps:s.steps,seconds:s.steps*dt,rooms:[...visited],bottles,tins,
    separation,plannedFeetHash:footprints.digest('hex'),offered:b.code,result,commands,ticks};
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const base=process.argv[2];assert(base);
  const entries=process.argv[3]==='--entry';
  for(const move of [false,true]){
    const {commands,ticks,...result}=await routePlan(base,move,entries?(move?'edge':'short'):null);
    console.log('Node plan only',JSON.stringify(result),'rules samples',ticks.length);
    for(const c of commands)if(move)console.log(c.label,c.n,c.dx,c.dy,c.end.step,c.end.at.map(v=>v.toFixed(5)),c.end.held,c.end.prompt);
  }
}

// Run the planned inputs on a fresh page from grab-desktop-check, not the pose
// fixture. The only timing aid here is the existing test clock. Every game step
// must be taken, even when there's only one drawing per stretch of the walk.
export async function runThrough({base,page,G,size,row,save,click,snap,move,entry,seed,dt}){
  const plan=await routePlan(base,move,entry);
  assert.equal(plan.seed,seed);assert.equal(plan.dt,dt);
  row.plan=plan;row.stand=plan.commands.find(c=>c.label===(entry?'nearby':'offer')).end.at;
  assert(row.mouse.locked&&!row.mouse.free);
  const start=await G(()=>{
    const g=window.__game,t=window.__pick;
    t.ticks=[];t.mouse=[];
    g.onSounds((_,__,session)=>{
      const s=session.body.state;
      t.ticks.push([s.steps,s.x,s.z,s.yaw,s.pitch,s.holding]);
    });
    addEventListener('mousemove',e=>t.mouse.push([g.clock().steps,e.movementX,e.movementY,e.isTrusted]),true);
    g.holdAt();return g.clock().steps;
  });
  const close=(a,b)=>assert(Math.abs(a-b)<1e-7,'observed '+a+' expected '+b);
  const compare=(a,b)=>{assert.equal(a.length,b.length);a.forEach((v,i)=>close(v,b[i]));};
  const advance=n=>G(([n,dt])=>new Promise((ok,no)=>{
    const g=window.__game,f=window.__frames;
    function feed(remaining){
      const {steps,alpha}=g.clock(),k=Math.min(remaining,58);
      f.inc=(k+.25-alpha)*dt;
      requestAnimationFrame(()=>{
        f.inc=0;
        if(g.clock().steps!==steps+k)return no(new Error('incorrect clock at '+steps+', wanted '+k+' got '+(g.clock().steps-steps)));
        if(remaining>k)feed(remaining-k);else ok(g.clock().steps);
      });
    }
    feed(n);
  }),[n,dt]);
  let x=size.width/2,y=size.height/2,at=start;
  const wantEvents=[],wantMouse=[];
  const shots=new Set(entry?['outside','nearby','enter','check']:['office','hall','find-tins','take-tins','west','bench','land','offer','result']);
  for(const {label,n,dx,dy,keys,click:press,end} of plan.commands){
    if(dx||dy){
      wantMouse.push([at,dx||0,dy||0,true]);x+=dx;y+=dy;await page.mouse.move(x,y);
    }
    for(const k of keys){await page.keyboard.down(k);wantEvents.push(['keydown',k,at]);}
    if(press){await click();wantEvents.push(['mousedown',0,at],['mouseup',0,at]);}
    at=await advance(n);assert.equal(at-start,end.step);
    for(const k of keys.slice().reverse()){await page.keyboard.up(k);wantEvents.push(['keyup',k,at]);}
    const a=await snap(label,shots.has(label));
    console.log(label,a.body,a.at,a.holding,a.dom||'-');
    assert.equal(a.body,end.step);assert.equal(a.clock.steps,at);
    assert.equal(a.pace,end.pace);compare(a.at,end.at);compare([a.look.yaw,a.look.pitch],[end.yaw,end.pitch]);
    assert.equal(a.holding,end.held);
    for(const item of end.items){
      const m=a.obj.find(o=>o.code===item.code);assert(m);compare([m.x,m.z],item.at);assert.equal(m.broken,item.broken);
    }
    if(['offer','result','settled','find-tins','take-tins'].includes(label))assert.equal(a.dom,end.prompt);
    if(entry)assert.equal(a.prompt,end.prompt);
  }
  const actual=await G(()=>{
    const {events,sounds,ticks,mouse}=window.__pick;
    return {events,sounds,ticks,motion:mouse,mouseAtEnd:window.__game.mouse()};
  });
  Object.assign(row,actual);save();
  assert(row.mouseAtEnd.locked);
  assert.equal(row.ticks.length,plan.ticks.length);row.ticks.forEach((a,i)=>compare(a,plan.ticks[i]));
  assert.deepEqual(row.motion.filter(a=>a[1]||a[2]),wantMouse);
  assert(row.events.every(e=>e.trusted&&!e.repeat));
  assert.deepEqual(row.events.filter(e=>e.key!=='Enter').map(e=>[e.type,e.key,e.step]),wantEvents);
  assert.deepEqual(row.events.filter(e=>e.key==='Enter').map(e=>e.type),['keydown','keyup']);
  if(entry){
    const [out,near,inside,check,settled]=row.snapshots.slice(-5);
    assert.deepEqual([out,near,inside,check,settled].map(s=>s.stage),['outside','nearby','enter','check','settled']);
    const tin=near.obj.find(o=>o.code==='N7');
    const d=s=>Math.hypot(s.at[0]-tin.x,s.at[1]-tin.z);
    const distances=[out,near,inside].map(d);
    assert(d(out)>d(near)&&d(near)>tin.take&&d(inside)<=tin.take);
    for(const a of [out,near]){assert.equal(a.prompt,'');assert.equal(a.holding,null);}
    for(const a of [near,inside,check])assert.deepEqual(a.look,out.look);
    assert.equal(inside.body,near.body+1);assert.equal(check.body,inside.body+1);
    assert.equal(settled.body,check.body+30);assert.equal(settled.holding,check.holding);
    const pressAt=entry==='edge'?[near]:[out,inside];
    const buttons=row.events.filter(e=>e.type.startsWith('mouse'));
    assert.deepEqual(buttons.map(e=>[e.type,e.canvas,e.step,e.prompt]),pressAt.flatMap(a=>
      ['mousedown','mouseup'].map(type=>[type,true,a.clock.steps,a.prompt])));
    if(entry==='short'){assert.equal(inside.holding,null);assert.equal(check.holding,'N7');assert(inside.visible);}
    else assert.equal(inside.holding,check.holding);
    assert(inside.visible&&check.visible);
    assert.deepEqual(row.sounds.filter(o=>o.what==='knocked'||o.what==='landed'),[]);
    assert.deepEqual(row.errors,[]);assert.deepEqual(row.bad,[]);assert(row.files>0);
    row.result={entry,distances,take:tin.take,unoffered:inside.holding!==null,held:check.holding,substitution:false};
    assert.equal(row.result.unoffered,plan.unoffered);
    row.complete=true;save();
    console.log('Workshop approach',row.ticks.length,'matched clock readings',JSON.stringify(row.result));return;
  }
  const offer=row.snapshots.at(-3),result=row.snapshots.at(-2),settled=row.snapshots.at(-1);
  assert.equal(offer.stage,'offer');assert.equal(result.stage,'result');assert.equal(settled.stage,'settled');
  assert.equal(offer.holding,null);assert.equal(result.body,offer.body+1);assert.equal(settled.body,result.body+30);
  assert.equal(result.holding,settled.holding);assert.deepEqual(settled.at,result.at);
  assert.deepEqual(offer.look,result.look);
  const buttons=row.events.filter(e=>e.type.startsWith('mouse'));assert.equal(buttons.length,6);
  assert(buttons.every(e=>e.canvas));
  for(const e of buttons.slice(-2)){assert.equal(e.prompt,offer.dom);assert.equal(e.step,offer.clock.steps);}
  assert.deepEqual(row.sounds.filter(s=>s.what==='landed').map(s=>s.thing),['N7']);
  assert.deepEqual(row.sounds.filter(s=>s.what==='knocked'&&['N3','N7'].includes(s.thing)),[]);
  assert.deepEqual(row.errors,[]);assert.deepEqual(row.bad,[]);assert(row.files>0);
  row.result={announced:plan.offered,held:result.holding,substitution:plan.offered!==result.holding,
    distance:Math.hypot(...result.at.map((v,i)=>v-offer.at[i])),broken:result.obj.filter(m=>m.broken).map(m=>m.code)};
  row.complete=true;save();
  console.log('Continuous route',plan.metres,'m',row.ticks.length,'matched clock readings',JSON.stringify(row.result));
}
