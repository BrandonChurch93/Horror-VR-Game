// R593 · Separate from the WebXR placement tests. Use the normal starting
// point, map, controller reader, hand actions, body and night. No renderer.
// Run FROM the game checkout: node PATH/cover-walk.mjs REV TREE [FOLDER]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,mkdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import {createServer} from 'vite';
import {survey} from './patrol-map.mjs';
import {world} from './tablet-watch-plan.mjs';
import {start,approach,near,wrap} from './xr-shelter-stick.mjs';
import {gesture} from './xr-shelter-trials.mjs';
import {plan} from './cover-plan.mjs';
import {candidate} from './sentry-exit-live.mjs';
import {space} from './van-xr-live.mjs';
import {sha,hash} from './listener-walk.mjs';
import {scope} from './cover-live.mjs';
const eq=assert.deepEqual,deg=x=>x*180/Math.PI;
const [game,tree,folder,...rest]=process.argv.slice(2);eq(rest,[]);
const p=await plan();eq(hash(p),scope);
const {summary,site:build,files}=await candidate({game,tree});
const t=p.times;
console.log('Pinned package '+JSON.stringify(summary));
// Use the same transition as the game, not the previous shelter script's
// early turn. Pin the entire source before loading its pure frame block.
const text=read('src/xr/index.js','utf8');
eq(sha(text),'07b85b353a74af25dc7c8d442f6753dd95830cb26cda54f4d25599777a902acb');
const a='      const hiding = ph === ',b='      const r = body.rig(clock.alpha);';
eq([text.split(a).length,text.split(b).length],[2,2]);
const block=text.slice(text.indexOf(a),text.indexOf(b));
assert(block.endsWith("      hidWas = spot ? gb.state.phase : 'free';\n"));
const transition=new Function('XR','gb','body','hide','live',
  '"use strict";let hidWas="free",liftWas=0,seatWas=0,cut=1;const cutNow=()=>{cut=1};'+
  'return function picture(dt){const ph="night";\n'+block+'\nreturn {cut,lifted,sat};}');
const server=await createServer({root:process.cwd(),configFile:false,appType:'custom',publicDir:false,
  server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true}});
async function routes(){
  const load=f=>server.ssrLoadModule('/'+f);
  const site={root:process.cwd(),load,read:f=>f.startsWith('dist/')?files.get(f.slice(5)).b:read(f)};
  const data=await world(site),g=survey(site,data);
  const names=['numbers','way','hands','input','body','fix','hide'];
  const [{XR},{makeWay},{makeHands},{makeInput,makeSource},{makeBody:makeRig},{makeFix},{makeHide}]=
    await Promise.all(names.map(f=>load('src/xr/'+f+'.js')));
  const words=await load('src/game/input.js');
  eq([XR.way.on,XR.turn.mode,XR.turn.smooth,XR.hide.turn,data.rules.stage.hide.turn],[true,'smooth',p.speed,true,true]);
  const api={XR,makeWay,makeHands,makeInput,makeSource,makeRig,makeFix,makeHide,words};
  const faces=Object.fromEntries(data.map.hides.map(h=>[h.code,{room:h.room}]));
  function route(from,to){
    eq(from,g.start);const path=[];
    for(let k=to;k!==from;k=g.parent[k]){
      assert(g.parent[k]>=0&&path.length<g.parent.length);
      path.push(k);
    }
    path.push(from);path.reverse();
    return path.filter((k,i)=>i>0&&(i===path.length-1||k-path[i-1]!==path[i+1]-k));
  }
  const m={g,data,route,faces,hz:t.hz,period:t.period,entry:t.in,exit:t.out};
  const lab={api,m,flat:{nights:p.nights}};
  let frame;
  lab.cover=(body,rig,shell)=>{
    const turns=[],records=[];
    const sample=transition(XR,body,{state:rig.state,face:look=>{
      turns.push({step:body.state.steps,from:rig.state.look,to:look,phase:body.state.phase});
      rig.face(look);
    }},shell,data.rules);
    frame={turns,records};
    return dt=>{
      const {hx,hz}=rig.state;
      const f=sample(dt);
      near(rig.state.hx,hx);near(rig.state.hz,hz);
      records.push({step:body.state.steps,phase:body.state.phase,look:rig.state.look,...f});
    };
  };
  const results=[];
  // A full step of loss or one missing tracking frame between body reads.
  // Reach before squeezing, including for those spots that need no travel.
  function lose(d,mode,between){
    const edge=d.way.edgeOf(d.h,mode),n=d.pulses.length,u=d.uses.length;
    const {rest,way,need}=edge,phase=d.b.phase;
    const at=k=>rest.map((x,i)=>x+k*(way?.[i]??0));
    const pad=(label,count,k,grab=true,noGrip=false)=>d.frame(mode+'-'+label,count,{at:at(k),grab,noGrip});
    pad('reach',1,0,false);
    if(need){
      const take=pad('take',1,0),half=pad('half',1,need/2);
      assert(take.held&&half.held);near(half.d,need/2);
    }
    const lost=pad('gap',between?0:1,need/2,true,true);
    const returned=pad('back',1,need+.002),held=pad('closed',2,need+.002);
    const cancel=pad('cancel',t.period*2,0,false);
    eq([returned.held,held.held,cancel.held,d.uses.length,d.pulses.length,d.b.phase],
      [false,false,false,u,n,phase],d.h.code+' '+mode+' unintended action');
    near(cancel.d,0);
    return {between,step:lost.step,resumed:returned.step,mode,need,n};
  }
  function finish(d,r,action,auto,axis){
    const entering=action.mode==='in',dest=entering?'hidden':'free',phase=entering?'entering':'exiting';
    const start=action.request+t.period-(action.request-1)%t.period,finish=start+(entering?t.in:t.out);
    const prior=d.r.look,angle=prior-axis*p.speed*Math.PI/180*t.period/t.hz;
    const step=(name,target,opts={})=>{
      if(target>d.b.steps)d.frame(name,target-d.b.steps,opts);
      eq(d.b.steps,target);
      return frame.records.at(-1);
    };
    // 'gesture' also sends three held samples and a release. Acceptance
    // may have happened in one of those samples, never before the request.
    if(start>d.b.steps)step('accepted',start);
    eq([d.phases.at(-1).step,d.b.phase,frame.records.at(-1).cut],[start,phase,1]);
    near(wrap(d.r.look-prior),0);
    const steer=step('steer',d.b.steps+t.period,{turn:axis});
    near(wrap(steer.look-angle),0);
    const last=step('last',finish-1);
    eq([last.phase,last.cut],[phase,1]);near(wrap(last.look-angle),0);
    const arrived=step('arrive',finish);
    const look=auto&&entering?d.shell.lookOut(d.h):angle;
    eq([arrived.phase,d.phases.at(-1).step,d.p.hidden],[dest,finish,entering?d.h.i:-1]);
    near(wrap(arrived.look-look),0);
    const at=step('next',finish+1);assert(!d.b.torch);
    let clear=at;
    while(clear.cut>1e-8&&d.b.steps<finish+p.fade+1)clear=step('fade',d.b.steps+1);
    near(clear.cut,0);near(wrap(clear.look-look),0);
    eq([d.b.phase,d.shell.state.on,d.b.hidden,d.b.torch],[dest,entering,entering?d.h.i:-1,false]);
    if(entering){
      near(d.r.eye,d.h.eye);assert(d.b.prompt.includes('get out'));
      if(auto)near(wrap(look-r.out*Math.PI/180),0);
    }
    near(d.b.x,entering?d.h.x:d.h.ex);near(d.b.z,entering?d.h.z:d.h.ez);
    return {request:action.request,start,finish,clear:clear.step,prior:deg(prior),axis,steered:deg(steer.look),after:deg(clear.look)};
  }
  for(const r of p.rows){
    const {code,hand,seed,open}=r;
    for(const variant of open?['normal','gap','between']:['denied']){
      const auto=variant!=='between',interrupt=variant==='gap'||variant==='between';
      const axis=interrupt?(hand==='left'?1:-1)*(auto?1:-1):0;
      XR.hide.turn=auto;
      try{
        const d=start(lab,seed,code,hand),offer=approach(d);
        eq([d.open,d.absent],[open,r.absent]);
        const reach=[offer.x,offer.z],loss=[],row={code,hand,seed,open,variant,reach,auto,loss};
        if(interrupt)loss.push(lose(d,'in',!auto));
        const first=gesture(d,'in',!interrupt);
        if(open){
          row.entry=finish(d,r,first,auto,axis);
          if(interrupt)loss.push(lose(d,'out',!auto));
          row.exit=finish(d,r,gesture(d,'out',!interrupt),false,0);
          eq(frame.turns.map(v=>[v.step,v.phase]),auto?[[row.entry.finish,'hidden']]:[]);
          eq(d.uses.length,2);eq(d.pulses.length,2);
        }else{
          d.frame('denied',t.period*2);
          eq([d.p.hidden,d.b.phase,d.shell.state.on,d.phases,frame.turns],[-1,'free',false,[],[]]);
          assert(d.b.prompt.includes(d.h.shut)&&d.b.said.includes(d.h.shut));
          row.refusal=d.b.said;
        }
        const stats=d.stats();
        eq([stats.starts,stats.rooms.at(-1),stats.notes.length],[1,faces[code].room,open?2:0]);
        assert(stats.run>0&&stats.gap<1e-8&&stats.checks>0&&stats.seconds<t.wake&&!d.n.C.some(c=>c.awake)&&!d.n.jobs.length);
        results.push({...row,stats,frames:hash(frame.records),turns:frame.turns});
      }catch(e){console.error('Route stopped',hand,code,variant);throw e;}
    }
  }
  const count=k=>results.filter(r=>r.variant===k).length;
  eq(['normal','gap','between','denied'].map(count),[46,46,46,30]);
  const total=k=>results.reduce((s,r)=>s+r.stats[k],0);
  return {scope,summary,block:sha(block),routes:results.length,pairs:count('normal')*3,refused:count('denied'),
    interruptions:results.flatMap(r=>r.loss).length,steps:total('steps'),running:total('run'),
    floorChecks:total('checks'),last:Math.max(...results.map(r=>r.stats.seconds)),
    fade:[...new Set(results.filter(r=>r.open).map(r=>r.entry.clear-r.entry.finish))].sort(),
    digest:hash(results),results};
}
try{
  const report=await routes();build.clean();
  const {results,...brief}=report;
  console.log('Stick routes '+JSON.stringify(brief));
  if(folder){
    const b=gzipSync(Buffer.from(JSON.stringify(report)+'\n'),{level:9});
    space(b.length);mkdirSync(resolve(folder));writeFileSync(join(folder,'routes.json.gz'),b,{flag:'wx'});
    console.log('Saved routes '+sha(b));
  }
}finally{await server.close();}
