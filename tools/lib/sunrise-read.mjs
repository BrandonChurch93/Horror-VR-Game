// Read, never resume, one uninterrupted session. The compiled page keeps
// its own clock. A hold changes wall time, not the number of game updates.
// node tools/lib/sunrise-read.mjs GAME BASELINE PLAN RECORD_DIR REPORT [--verify]
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,js,sha,digest,size,atBody} from './locker-night.mjs';
import {inventory,requests} from './locker-assets.mjs';
import {setup,visit} from './sunrise-route.mjs';
import {plans,winning} from './sunrise-light.mjs';
const eq=assert.deepEqual,plain=x=>JSON.parse(JSON.stringify(x));
const message='6 AM. The chain drops from the front doors.';
const line='Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.';
const view=[size.width,size.height,size.width,size.height];
const finite=x=>Number.isSafeInteger(x)&&x>=0;
const close=(a,b,eps=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<eps,a+' vs '+b);
const checkpoints=['office','alert1','traveljob1','half1','green1','inside1','alert2',
  'half2','green2','inside2','alert3','focus3','half3','green3','offer3','inside3','last','slit'];

// Independent of the marker and of three.js. First assemble the nine
// links and padlock in local space, then pitch them about the door rail.
// The empty marker alone is not evidence that these ten pieces moved.
function hang(map,stage,age){
  const d=stage.dawn.doors*60;
  const drop=Math.max(0,Math.min(1,(age-.3*d)/(.4*d))),e=drop**2;
  const lobby=map.rooms.find(r=>r.id==='lobby').rects.reduce((a,b)=>a[3]>b[3]?a:b);
  const x=(lobby[0]+lobby[2])/2,y=1.15-1.1*e,z=lobby[3]-map.wall-.06,rx=e*1.3;
  const u=Math.cos(rx),v=Math.sin(rx),m=[];
  for(let i=0;i<10;i++){
    const lock=i===9,angle=lock?0:(i%2)*.6,c=Math.cos(angle),s=Math.sin(angle);
    const h=lock?.2:.07,w=lock?.09:.07;
    const dx=lock?0:(i-4)*.17,dy=lock?-.3:-.18*Math.sin(i*Math.PI/8);
    m.push(.16*c,.16*s*u,.16*s*v,0, -h*s,h*c*u,h*c*v,0, 0,-w*v,w*u,0, x+dx,y+dy*u,z+dy*v,1);
  }
  return {at:[x,y,z],rx,group:true,visible:true,count:337,m:m.map(Math.fround)};
}
function checkChain(q,model){
  eq([q.group,q.visible,q.count,q.at.length,q.m.length],[true,true,337,3,160]);
  close(q.rx,model.rx);
  model.at.forEach((v,k)=>close(q.at[k],v));
  model.m.forEach((v,k)=>close(q.m[k],v,1e-6));
}
function words(dom,text){
  eq([dom?.text,dom?.visible,dom?.inside],[text,true,true],text);
  const [x,y,w,h]=dom.rect;
  assert(w>0&&h>0&&x>=0&&y>=0&&x+w<=size.width&&y+h<=size.height,text);
}
function inputs(keys,p){
  const enter=(type,phase,locked)=>({cmd:[type,'Enter'],body:null,phase,repeat:false,trusted:true,locked});
  const expected=[enter('keydown','title',false),enter('keyup','night',true)];
  const held=new Set();
  for(const [body,group] of p.commands)for(const cmd of group){
    const [type,k,y]=cmd;
    assert(Number.isInteger(body)&&body>=0&&body%15===0);
    if(type==='mousemove')assert(Number.isInteger(k)&&Number.isInteger(y));
    else{
      assert(['KeyZ','KeyE','KeyW','Tab','KeyF','ShiftLeft'].includes(k));
      if(type==='keyup')assert(held.delete(k));
      else{eq(type,'keydown');assert(!held.has(k));held.add(k);}
    }
    expected.push({cmd,body,phase:'night',repeat:false,trusted:false,locked:true});
  }
  eq(held.size,0);eq(keys,expected);
  return {enter:2,scripted:keys.length-2,groups:p.commands.length,
    mouse:keys.filter(k=>k.cmd[0]==='mousemove').length};
}
function timing(r,ctx){
  const {p,win,rep,clockText,rules}=ctx;
  const [title,start,dawn,back]=r.phases;
  eq(r.phases.map(s=>s.phase),['title','night','dawn','title']);
  const before=win.body-1,closing=(rules.stage.dawn.doors+rules.stage.dawn.words)*60;
  eq([start.run,dawn.run,back.run],[r.base,r.base+before,r.base+before+closing]);
  for(const [i,s] of r.phases.entries()){
    assert(finite(s.ms)&&finite(s.pictures)&&finite(s.run));
    if(i)assert(s.ms>r.phases[i-1].ms&&s.pictures>=r.phases[i-1].pictures);
  }
  assert(title.ms<=r.samples[0].ts&&r.samples[0].ts<=start.ms);
  eq([rules.exit,rules.jobs.mustFix,rules.dt,rules.night],[false,true,.25,720]);
  eq([r.inputs,r.callbacks,r.beats.length],[rep.inputs,win.callbacks,rules.night/rules.dt]);
  const events=[],cues=[],late=[],times=[],work=win.jobs.map(()=>[]),hidden=new Map();
  let prev=start,tablet=0;
  for(const [i,b] of r.beats.entries()){
    const x=b.actual,t=i*rules.dt,last=i===win.beats-1;
    eq([b.run,b.seed,b.speed,b.brain,b.locked,x.body,x.t,x.step,x.clock],
      [r.base+15*i,p.seed,1,false,true,i*15,t,last?i:i+1,clockText(last?rules.night:t,rules.night)],'tick clock '+i);
    eq(x,rep.beats[i],'input, pose, jobs, creatures, sounds '+i);
    assert(finite(b.ms)&&finite(b.pictures)&&b.ms>=prev.ms&&b.ms<=dawn.ms&&b.pictures>=prev.pictures);
    const minute=last?360:Math.floor(i/8);
    const ideal=(Math.floor(minute/60)||12)+':'+String(minute%60).padStart(2,'0')+' AM';
    if(x.clock!==ideal){
      // R450: separate a one-tick clock label error from lost steps,
      // extra time to move, and the explicit 6 AM terminal readout.
      assert(i&&i%8===0&&!last);
      eq([prev.actual.clock,r.beats[i+1].actual.clock],[x.clock,ideal]);
      late.push([t,ideal,x.clock,x.human[4]]);
    }
    if(x.human[4])tablet++;
    if(x.human[1]>=0)hidden.set(x.human[1],1+(hidden.get(x.human[1])??0));
    for(const [k,j] of x.jobs.entries()){
      const [code,broke,prog,fixed]=j,job=win.jobs[k],earlier=prev.actual?.jobs[k]?.[2]??0;
      eq([code,broke,fixed],[job.code,job.brokeAt,job.fixedAt<=t?job.fixedAt:-1]);
      if(prog!==earlier){
        eq(prog-earlier,rules.dt);eq(x.pose[5],'free');
        work[k].push([t,x.pose[0],x.pose[1],x.pose[7]]);
      }
    }
    for(const e of x.events)events.push({t,...e});
    for(const q of x.cues)if(['hour','doors unchain','dawn','scream','catch hit','fault starts','fault fixed'].includes(q.what))cues.push([t,q]);
    prev=b;
  }
  eq([prev.run,prev.pictures],[dawn.run,dawn.pictures]);
  eq(late.length,138);
  eq(digest(r.beats.map(b=>b.actual)),win.callbacks);
  eq(events.filter(e=>['fixed','break','hide','unhide','hunt','caught','wake'].includes(e.type)),win.story);
  eq(cues.filter(([,v])=>!v.what.startsWith('fault ')),[...[1,2,3,4,5].map(hour=>[hour*120,{what:'hour',hour}]),
    [719.75,{what:'dawn',chain:true}]]);
  eq(cues.filter(([,v])=>v.what.startsWith('fault ')).map(([t,q])=>[t,q.what,q.job]),
    win.jobs.flatMap(j=>[[j.brokeAt,'fault starts',j.code],[j.fixedAt,'fault fixed',j.code]]));
  for(const [i,job] of win.jobs.entries()){
    const rows=work[i],last=rows.at(-1);
    eq(rows.map(row=>row[0]),Array.from({length:job.secs/rules.dt},(_,k)=>job.fixedAt-job.secs+(k+1)*rules.dt));
    for(const row of rows)eq(row.slice(1),last.slice(1));
    eq(last[3],i!==2);
    const [press,release]=p.finished[job.code].map(n=>n*15);
    for(const [body,type] of [[press,'keydown'],[release,'keyup']])
      eq(r.keys.filter(k=>k.body===body&&k.cmd[0]===type&&k.cmd[1]==='KeyE').length,1);
    times.push({code:job.code,room:job.room,alert:job.brokeAt,press:press/60,
      increments:rows.length,first:rows[0][0],fixed:last[0],release:release/60,torch:last[3],stand:last.slice(1,3)});
  }
  eq([...hidden.keys()],[6,22,11]);
  const entry=[];
  for(const [i,expected] of ['H7','H23','H12'].entries()){
    const ts=p.marks['offer'+(i+1)],before=r.beats[ts].actual;
    const inAt=events.find(v=>v.type==='hide'&&v.hide===expected);
    const gone=events.find(v=>v.type==='unhide'&&v.t>inAt.t);
    eq(before.focus.slice(0,2),['hide',expected]);
    eq(before.pose[5],'free');
    eq(before.human.slice(3),[false,false]);
    for(const [n,type] of [[ts,'keydown'],[ts+1,'keyup']]){
      eq(r.keys.filter(k=>k.body===n*15&&k.cmd[0]===type&&k.cmd[1]==='KeyE').length,1);
    }
    eq(r.beats[inAt.t/rules.dt].actual.human[1],Number(expected.slice(1))-1);
    entry.push({spot:expected,offer:before.focus[2],press:before.t,hidden:inAt.t,
      forced:inAt.forced,exited:gone?.t??null});
  }
  return {callbacks:r.beats.length,body:before+1,closing,gameSeconds:rules.night,terminal:prev.actual.t,
    nightMs:dawn.ms-start.ms,toTitleMs:back.ms-start.ms,draws:dawn.pictures-start.pictures,
    repairs:times,entry,hides:[...hidden].map(([k,n])=>['H'+(k+1),n]),tablet,late:late.length,
    lateWithTablet:late.filter(a=>a[3]),cues:cues.map(([t,c])=>[t,c.what,c.job??c.hour??c.chain])};
}
function photographs(r,ctx){
  const {map,rules,rep,p,win}=ctx,still=hang(map,rules.stage,0);
  const rows=checkpoints.map(name=>({name,rule:p.marks[name]}));eq(r.rows,rows);
  const names=['title',...checkpoints,'doors','words','down','back'];eq(r.samples.map(s=>s.name),names);
  eq(Object.keys(r.shots),names);
  for(const [i,s] of r.samples.entries()){
    const q=r.shots[s.name],nx=r.samples[i+1];
    eq([q.before,q.from,q.labels[0],q.dark[0],q.height[0]],[s.page,s.phase,s.closing,s.black,s.chain.at[1]]);
    assert(s.page.steps<=q.after.steps&&s.page.pictures<=q.after.pictures);
    if(nx)assert(s.ts<=nx.ts&&q.after.steps<=nx.page.steps&&q.after.pictures<=nx.page.pictures);
    if(q.from!=='dawn'){
      eq([q.to,q.labels,q.dark,q.height],[s.phase,['',''],[0,0],[1.15,1.15]]);
    }else{
      assert(q.to==='dawn'||q.to==='title');
      const age=q.to==='title'?0:q.after.steps-r.phases[2].run-1;
      const when=age+q.after.alpha;
      eq(q.labels[1],when>rules.stage.dawn.doors*60*.35?message:'');
      close(q.dark[1],Math.min(1,Math.max(0,(when/60-rules.stage.dawn.doors)/.6))*.85);
      close(q.height[1],hang(map,rules.stage,age).at[1]);
    }
  }
  const [a]=r.samples,tablets=[];
  eq([a.phase,a.title,a.night,a.last,a.history,a.starts,a.speed,a.viewport],
    ['title',true,0,'',[],{click:true,key:true},1,view]);checkChain(a.chain,still);
  for(const [i,{name,rule}] of rows.entries()){
    const q=r.samples[i+1],b=r.beats[rule-1],k=atBody(rule),shot=r.shots[name];
    eq([q.phase,q.night,q.seed,q.brain,q.speed,q.mouse.locked,q.page.steps,q.page.alpha,q.step,q.t,q.clock],
      ['night',1,p.seed,false,1,true,r.base+k,0,rule,b.actual.t,b.actual.clock],name+' clock');
    eq([q.title,q.last,q.history,q.result,q.order,q.black,q.closing,q.viewport],
      [false,'',[],null,win.order,0,'',view],name+' screen');
    assert(q.ts>=b.ms&&q.ts<=r.phases[2].ms&&q.ts>r.samples[i].ts);
    eq(q.pose,rep.traces[k-1],name+' held pose');
    eq([shot.before,shot.after.steps,shot.from,shot.to],[q.page,q.page.steps,'night','night']);
    checkChain(q.chain,still);
    eq(q.faults,b.actual.jobs.map(([code,brokeAt,worked,fixedAt],j)=>({...win.jobs[j],code,brokeAt,worked,fixedAt})),name+' faults');
    eq([q.player.x,q.player.z],q.pose.slice(1,3).map(v=>+v.toFixed(3)));
    eq([q.player.flashlight,q.player.tablet],[b.actual.human[3],b.actual.human[4]]);
    if(q.prompt)words(q.dom,q.prompt);
    if(name.startsWith('inside')||name==='slit'){
      eq([q.pose[6],q.player.hidden,q.mask,q.prompt],['hidden',
        ({inside1:'H7',inside2:'H23',inside3:'H12',slit:'H12'})[name],1,'E: get out']);
    }
    if(name.startsWith('half')){
      const j=win.jobs[Number(name.at(-1))-1];
      eq([q.player.room,q.player.fixing,q.faults.at(-1).worked,q.faults.at(-1).fixedAt],
        [j.room,j.code,j.secs/2,-1]);
      const job=map.jobs.find(a=>a.code===j.code);
      eq(q.prompt,'Keep E held, stand still, look anywhere: '+job.fix+' ('+(j.secs/2).toFixed(1)+' s)');
    }
    if(name.startsWith('green'))eq(q.faults.at(-1),win.jobs[Number(name.at(-1))-1]);
    if(name.startsWith('alert')||name==='last'){
      const open=q.faults.filter(j=>j.fixedAt<0);
      eq(open.length,name==='last'?0:1);
      const job=open[0],what=job&&map.jobs.find(j=>j.code===job.code).what;
      const place=job?' ('+map.rooms.find(m=>m.id===job.room).name+')':'';
      const short={J1:'Breaker',J12:'Tap',J6:'Motion sensor'};
      const detail=job?short[job.code]+place:null;
      const sheet=job?'Broken: '+what+place:'Nothing broken right now.';
      const lines=[q.clock+'    Camera 1 of 9: Lobby',job?'Broken: '+detail:sheet];
      eq(q.tablet,true);
      eq(q.words,{clock:q.clock,camera:1,cameras:9,name:'Lobby',sheet,lines,noPicture:null,
        jobs:job?[{code:job.code,words:detail,row:2}]:[]});
      tablets.push([name,q.clock,q.words.sheet]);
    }else eq([q.tablet,q.words],[false,null]);
  }
  return tablets;
}
// Two moments worth finding again in a future take. These are times on
// the rules clock, not positions of the rendered creature or audio peaks.
// In cover, humanStep uses the approach node while the camera is inside.
function routeMoments(r,nav){
  const ticks=r.beats.map(b=>b.actual);
  const bump=ticks.filter(t=>t.events.some(e=>e.type==='bump'));
  eq(bump.length,1);
  const [b]=bump;
  eq([b.t,b.pose[5],b.pose[6],b.events],[36.75,'free','run',[
    {type:'bump',what:'N22'},{type:'hunt',who:'listener'}]]);
  const hit=b.cues.find(q=>q.what==='knocked');
  eq([hit.thing,hit.kind,hit.name],['N22','shatter','Amphora on a stand']);
  assert(b.cues.some(q=>q.what==='hunt starts'&&q.who==='listener'));
  const covers=[];
  for(const code of ['H7','H23','H12']){
    const i=nav.hides.findIndex(h=>h.code===code);
    assert(i>=0);
    const h=nav.hides[i],at=h.node;
    const inside=ticks.filter(t=>t.human[1]===i&&t.pose[5]==='hidden'&&t.pose[10]===i);
    assert(inside.length);
    for(const t of inside){
      eq(t.human[0],at);
      close(t.pose[0],h.x,1e-5);close(t.pose[1],h.y,1e-5);
    }
    const nearest=inside.flatMap(t=>t.near.map(q=>{
      const [who,awake,mode,node]=t.actors.find(c=>c[0]===q.who);
      assert(awake&&q.far>=0&&q.far<=q.within);
      return {t:t.t,clock:t.clock,who,mode,node,reported:q.far,range:q.within};
    })).sort((a,b)=>a.reported-b.reported||a.t-b.t);
    covers.push({code,at,guard:inside[0].pose.slice(0,2),
      node:[nav.x[at],nav.y[at]].map(a=>+a.toFixed(4)),nearest:nearest[0]??null});
  }
  const stall=covers[1],pass=ticks[390.75/.25];
  eq([pass.clock,pass.pose[5],pass.human.slice(0,2)],['3:15 AM','hidden',[stall.at,22]]);
  eq(pass.actors[0],['statue',true,'patrol',stall.at,false]);
  eq(pass.near.find(n=>n.who==='statue')?.far,.01);
  eq([stall.guard,stall.node],[[36.5,39.1],[36.75,37.55]]);
  return {amphora:{t:b.t,clock:b.clock,thing:hit.thing,hunt:'listener'},covers,
    patrol:{t:pass.t,clock:pass.clock,who:'statue',node:stall.at,reported:.01}};
}
function ending(r,ctx){
  const {rep,win,map,rules,p}=ctx,[,,dawn,back]=r.phases;
  const history=[{night:1,seed:p.seed,win:true,reason:'dawn',caughtBy:null,endT:win.t,
    clock:win.clock,jobs:win.result.jobs,jobsFixed:3,order:win.order,shut:rep.final.hides.shut,line}];
  const interval=rules.stage.dawn.doors*60,snapshots=[];
  let prev=dawn,spoken=0,lastHeight=1.15,dim=0;
  for(const [i,f] of r.end.entries()){
    const title=i===r.end.length-1,age=f.run-dawn.run-1;
    assert(f.ms>=prev.ms&&f.run>=prev.run&&f.pictures>=prev.pictures&&f.pictures<=prev.pictures+1);
    eq([f.phase,f.t,f.step,f.title,f.mask,f.clock],[title?'title':'dawn',win.t,win.beats-1,title,0,'6:00 AM']);
    // game.frame() explicitly re-hangs the links in the title scene,
    // after the winning shot has gone dark. Do not confuse this reset
    // with the end of the fall, or a re-locked loss at dawn.
    checkChain(f.chain,hang(map,rules.stage,title?0:age));
    if(!title)assert(f.chain.at[1]<=lastHeight);
    lastHeight=f.chain.at[1];
    if(title){
      assert(f.run>=back.run);
      eq([f.closing,f.words,f.last,f.black],[false,'',line,0]);words(f.dom,line);
    }else{
      assert(age>=0&&f.run<=back.run);
      if(age>interval*.35)assert(f.closing);
      if(age+1<=interval*.35)assert(!f.closing);
      eq(f.words,f.closing?message:'');
      if(f.closing){spoken++;words(f.dom,message);}
      else eq(spoken,0);
      if(age+1<=interval)eq(f.black,0);
      if(age>=interval+36)eq(f.black,.85);
      assert(f.black>=dim&&f.black<=.85);dim=f.black;
    }
    snapshots.push({age,phase:f.phase,rail:+f.chain.at[1].toFixed(6),
      lock:+f.chain.m[157].toFixed(6),angle:+f.chain.rx.toFixed(6),text:f.closing,black:f.black});
    prev=f;
  }
  assert(spoken>0&&dim===.85&&snapshots.length>=4);
  assert(snapshots.some(v=>v.phase==='dawn'&&v.rail===1.15));
  assert(snapshots.some(v=>v.phase==='dawn'&&v.rail>0.05&&v.rail<1.15));
  assert(snapshots.some(v=>v.phase==='dawn'&&v.rail===.05));
  const tail=r.samples.slice(-4);
  for(const q of tail){
    eq([q.night,q.seed,q.speed,q.brain,q.clock,q.t,q.step,q.history,q.result,q.faults,q.viewport],
      [1,32,1,false,'6:00 AM',win.t,win.beats-1,history,win.result,win.jobs,view],q.name+' result');
    eq(q.phase,q.page.steps>back.run?'title':'dawn');
    checkChain(q.chain,hang(map,rules.stage,q.phase==='title'?0:q.page.steps-dawn.run-1));
    eq([q.mask,q.prompt,q.tablet,q.words],[0,'',false,null]);
  }
  const last=tail.at(-1);
  eq([tail[0].phase,last.phase,last.last,last.title,last.starts,last.black,last.closing],
    ['dawn','title',line,true,{key:true,click:true},0,'']);
  words(last.dom,line);
  return {snapshots,spoken,checkedValues:snapshots.length*160,report:line,starts:last.starts};
}
function verify(r,ctx){
  const {p,site,assets,map}=ctx;
  eq([r.complete,r.problem,r.errors,r.bad,r.loss,r.release],[true,undefined,[],[],0,null]);
  eq([r.pin,r.plan,r.served,r.asset,r.query,r.info,r.size,r.sent],[p.pin,winning,js,site.asset,
    {mode:'live',tier:'desktop',seed:32},{mode:'live',tier:'desktop',seed:32,commit:game.slice(0,7)},size,p.commands.length]);
  for(const room of map.rooms)assert(r.requests.includes('rooms/'+room.id+'.glb'));
  const distribution=requests(r.requests,assets);
  return {distribution,events:inputs(r.keys,p),night:timing(r,ctx),tablet:photographs(r,ctx),ending:ending(r,ctx)};
}
function controls(r,c){
  const tests={
    speed:t=>t.beats[5].speed=2,bot:t=>t.beats[7].brain=true,missing:t=>t.beats.pop(),
    position:t=>t.beats[90].actual.pose[0]++,step:t=>t.beats.at(-1).actual.step++,
    short:t=>t.phases[2].run--,key:t=>t.keys.pop(),extra:t=>t.keys.push(t.keys[5]),
    trust:t=>t.keys[8].trusted=true,unlock:t=>t.beats[18].locked=false,clock:t=>t.beats.at(-1).actual.clock='5:59 AM',
    rawInput:t=>t.inputs='changed',
    repair:t=>t.beats[1400].actual.jobs[1][2]=0,torch:t=>t.beats[2279].actual.human[3]=true,
    lamp:t=>t.beats[2284].actual.actors[1][2]='chase',program:t=>t.served='different',
    route:t=>t.samples[3].pose[1]++,tablet:t=>t.samples.find(v=>v.name==='last').words.sheet='broken',
    seated:t=>t.end[0].chain.m[13]-=.1,lock:t=>t.end.at(-2).chain.m[157]+=.1,
    markerOnly:t=>t.end.at(-2).chain.m=t.end[0].chain.m,turn:t=>t.end.at(-2).chain.rx=0,
    invisible:t=>t.end.at(-2).chain.visible=false,missingEnd:t=>t.end.pop(),
    prompt:t=>t.end.find(f=>f.closing).dom.visible=false,words:t=>t.end.find(f=>f.closing).words='6 AM.',
    reset:t=>t.end.at(-1).chain=t.end.at(-2).chain,shutter:t=>t.shots.doors.before.steps++,
    next:t=>t.shots.last.after.steps++,missingLine:t=>t.samples.find(q=>q.name==='alert3').words.lines.pop(),
    last:t=>t.samples.at(-1).last='',replay:t=>t.samples.at(-1).starts.key=false,
    win:t=>t.samples.at(-1).result.win=false,history:t=>t.samples.at(-1).history[0].jobsFixed=2,
    error:t=>t.errors.push('failed'),missingWorker:t=>t.requests=t.requests.filter(k=>!k.endsWith('bank.js'))
  };
  for(const [name,change] of Object.entries(tests)){
    const copy=structuredClone(r);change(copy);
    assert.throws(()=>verify(copy,c),assert.AssertionError,'not rejected: '+name);
  }
  return Object.keys(tests);
}
// Do not round away a discrepancy between the two JavaScript engines.
// Collect angles solely from the input tape and the pinned Node model.
// An empty page computes native trig; it gets no samples or expected values.
// Only this synchronous, isolated offline replay uses the lookup tables.
async function arithmetic(m,p,win,version){
  const raw=new Map(),key=(a,b)=>[a,b,Math.sign(1/a),Math.sign(1/b)].join();
  const native={atan2:Math.atan2,sin:Math.sin,cos:Math.cos};
  function replay(fns){
    try{
      Object.assign(Math,fns);
      return visit(m,p.seed,p.commands);
    }finally{Object.assign(Math,native);}
  }
  const node=replay({atan2(a,b){raw.set(key(a,b),[a,b]);return native.atan2(a,b);}});
  eq(node.summary,win);eq(node.steps,p.steps);
  const {launch}=await m.pkg.site.load('tools/lib/harness.mjs'),browser=await launch();
  try{
    eq(browser.version(),version);
    const page=await browser.newPage();
    eq(page.url(),'about:blank');
    const angles=await page.evaluate(v=>v.map(([a,b])=>Math.atan2(a,b)),[...raw.values()]);
    const table=new Map([...raw.keys()].map((k,i)=>[k,angles[i]]));
    const atan2=(a,b)=>{const v=table.get(key(a,b));assert(Number.isFinite(v));return v;};
    const mid=replay({atan2}),headings=[...new Set(mid.traces.map(t=>t[4]))];
    const pairs=await page.evaluate(v=>v.map(a=>[Math.sin(a),Math.cos(a)]),headings);
    const bank=new Map(headings.map((x,i)=>[x,pairs[i]]));
    const values=replay({atan2,sin:x=>bank.get(x)?.[0]??native.sin(x),cos:x=>bank.get(x)?.[1]??native.cos(x)});
    eq({...values.summary,inputs:win.inputs},win);
    eq(values.beats,node.beats);eq(values.final,node.final);
    let changed=0,max=0;
    for(const [i,t] of values.traces.entries()){
      const w=node.traces[i];assert(bank.has(t[4]));
      if(t.some((x,j)=>x!==w[j]))changed++;
      for(const [j,x] of t.entries()){
        if(j>=1&&j<=5)max=Math.max(max,Math.abs(x-w[j]));
        else eq(x,w[j]);
      }
    }
    assert(max<1e-10);
    const diff=pairs.filter(([s,c],i)=>s!==native.sin(headings[i])||c!==native.cos(headings[i])).length;
    const report={node:process.version,browser:version,atan2:angles.length,
      differentAtan2:[...raw.values()].filter(([a,b],i)=>native.atan2(a,b)!==angles[i]).length,
      headings:headings.length,differentPairs:diff,changed,max,firstYaw:[node.traces[0][4],values.traces[0][4]],
      nodeInputs:win.inputs,browserInputs:values.summary.inputs,atan2Only:mid.summary.inputs,
      nodePath:p.steps,browserPath:values.steps,table:digest([[...raw.values()],angles,headings,pairs])};
    console.log('Independent arithmetic check',report);
    return {values,report};
  }finally{await browser.close();}
}
export async function audit(dir,a,b,folder,test=false){
  const files=plans(a,b),{p,win}=files;
  const bytes=readFileSync(join(folder,'record.json.gz')),r=JSON.parse(gunzipSync(bytes));
  assert(r.complete,'incomplete: do not turn a partial record into a pass');
  const m=await setup(dir),{site}=m.pkg,{map,rules}=m.data;
  eq(m.pin,p.pin);
  const {values:rep,report:engines}=await arithmetic(m,p,win,r.version);
  eq(rep.summary.inputs,r.inputs);
  const {clockText}=await site.load('src/game/session.js');
  const context={...files,site,assets:inventory(site),map,rules,clockText,
    rep:{beats:plain(rep.beats),traces:plain(rep.traces),final:rep.final,inputs:rep.summary.inputs}};
  const summary=verify(r,context),shots={},moments=routeMoments(r,m.data.nav);
  eq(readdirSync(folder).sort(),['record.json.gz',...Object.keys(r.shots).map(id=>id+'.jpg')].sort());
  for(const [name,shot] of Object.entries(r.shots)){
    const data=readFileSync(join(folder,name+'.jpg')),meta=await sharp(data).metadata();
    eq([sha(data),data.length,meta.format,meta.width,meta.height],[shot.sha,shot.bytes,'jpeg',size.width,size.height],name);
    shots[name]=shot.sha;
  }
  const rejected=test?controls(r,context):[];
  site.clean();
  return {record:r,report:{game,seed:p.seed,version:r.version,sha:sha(bytes),callbacks:r.callbacks,inputs:r.inputs,
    trajectory:p.steps,engines,rooms:win.rooms,metres:win.metres,doors:win.doors,story:win.story,moments,...summary,shots,rejected}};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,a,b,folder,out,option,...more]=process.argv.slice(2);
  assert(out&&!more.length&&(!option||option==='--verify')&&dirname(resolve(out))===resolve('out/work'));
  const {report}=await audit(dir,a,b,folder,true);
  const data=JSON.stringify(report)+'\n';
  if(!option)writeFileSync(out,data,{flag:'wx'});
  assert(readFileSync(out,'utf8')===data,'browser audit changed');
  console.log(report.events,report.night,report.tablet,report.ending,report.distribution);
  console.log('Verified',Object.keys(report.shots).length,'photos;',report.rejected.length,'corruptions rejected;',digest(report));
}
