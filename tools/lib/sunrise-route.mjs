// QA 1, other side of the H22 loss. A planning pass, not human play.
// Commands are ordinary key transitions and integer mouse deltas only.
// One set per quarter second, BEFORE the first body input of that group.
// No commands are sent to the creatures, director, clock, or result.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {museum} from './shelter-route.mjs';
import {digest} from './locker-night.mjs';
import {crossing} from './first-repair-plan.mjs';
const eq=assert.deepEqual;
const sensitivity=.0022;
const pixels=a=>Math.round(-Math.atan2(Math.sin(a),Math.cos(a))/sensitivity);
const direction=(x,y)=>Math.atan2(-x,-y);
const down=k=>['keydown',k],up=k=>['keyup',k];

// A distance field on the player's 10 cm grid. Follow it one movement
// key at a time. The circle can slide along an edge; never assign a pose.
function field(g,goal){
  const N=g.parent.length,q=new Int32Array(N),d=new Int32Array(N).fill(-1);
  assert(g.parent[goal]>=0);
  d[goal]=0;q[0]=goal;
  for(let p=0,n=1;p<n;p++){
    const k=q[p];
    for(const v of g.along)if(g.parent[k+v]>=0&&d[k+v]<0){d[k+v]=d[k]+1;q[n++]=k+v;}
  }
  return d;
}
export async function setup(dir){
  const m=await museum(dir),cache=new Map();
  const {g,data:{rules:r}}=m;
  const {XR}=await m.pkg.site.load('src/xr/numbers.js');
  eq([r.night,r.jobs.mustFix,r.exit,r.player.walk,r.player.sneak,r.player.run,m.period,m.hz],
    [720,true,false,2,1,4,15,60]);
  const distance=k=>{if(!cache.has(k))cache.set(k,field(g,k));return cache.get(k);};
  return {...m,distance,XR};
}
// Same reader in Node and in the page. Use a stable representation for
// the full record, including the PRE-movement pose on each callback.
export function stamp(s,audio,events){
  const b=s.body.state,n=s.night,p=n.P,f=v=>+v.toFixed(7);
  const row={body:b.steps,t:n.t,step:n.step,clock:s.clock,
    pose:[f(b.x),f(b.z),f(b.eye),f(b.yaw),f(b.pitch),b.phase,b.pace,b.torch,b.tablet,b.cam,b.hidden],
    focus:[b.focus?.kind??null,b.focus?.o.code??null,b.prompt],
    human:[p.node,p.hidden,p.fixing,p.flash,p.tablet],jobs:n.jobs.map(j=>[j.code,j.brokeAt,j.prog,j.fixedAt]),
    actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node,c.lit??null]),events,
    cues:audio.filter(a=>!['music','heartbeat','breath','creature','fault'].includes(a.what)),
    near:audio.find(a=>a.what==='music').near};
  return row;
}

// Only the planner uses the map and current focus. The replay uses its
// frozen key schedule and doesn't even call the route planner.
export function visit(m,seed,tape,tail=null,{untilCaught=false}={}){
  const {data,period,hz,g,faces,XR,distance}=m;
  const {sim,nav,map,rules,makeBody,openSession,makeKeyboardMouse}=data;
  const body=makeBody(data),b=body.state,canvas={requestPointerLock(){},addEventListener(){}};
  const hooks={},commands=[],beats=[],marks={},doors=[],changes=[],rooms=new Set(),held=new Set();
  const finished={},traces=[],lamp=[],fixed=new Map(tape?.map(([k,events])=>[k,events]));
  const mouse=(yaw,pitch)=>['mousemove',pixels(yaw-b.yaw),pixels(pitch-b.pitch)];
  let metres=0,cap=0,stopped='',moving=0,steps=0;
  const away=(x,z)=>Math.hypot(x-b.x,z-b.z);
  const issue=events=>{
    if(!events.length)return;
    commands.push([b.steps,events]);
    for(const [type,value,y] of events){
      assert(hooks[type]?.length);
      for(const fn of hooks[type])fn(type==='mousemove'?{movementX:value,movementY:y,buttons:0}:
        {code:value,repeat:false,preventDefault(){}});
    }
  };
  assert(!('addEventListener' in globalThis)&&!('document' in globalThis));
  globalThis.document={pointerLockElement:canvas,addEventListener(){},exitPointerLock(){}};
  globalThis.addEventListener=(k,f)=>(hooks[k]??=[]).push(f);
  try{
    const source=makeKeyboardMouse(canvas,{offer:()=>-1,hide:{spots:body.hides,
      turn:()=>rules.stage.hide.turn,lightOff:()=>rules.stage.hide.lightOff,seconds:()=>rules.player.hideEnter}});
    const s=openSession({sim,nav,map,rules,body,seed,source}),n=s.night;
    s.onStep((a,e)=>{
      beats.push(stamp(s,a,e));
      if(tape){
        const c=n.C[1];eq(c.id,'lamp');
        // The post-step distances are NOT the distances at which it
        // first sensed the guard: it can already have taken a stride.
        lamp.push({t:n.t,on:n.P.flash,sees:!!c.sees,mode:c.mode,
          after:[+c.eP.toFixed(6),+c.dP.toFixed(6)],position:[c.px,c.py],
          guard:[n.P.px,n.P.py,n.P.node]});
      }
      if(tape&&fixed.has(b.steps))issue(fixed.get(b.steps));
    });
    function advance(){
      const before=b.phase,x=b.x,z=b.z,k=b.steps;
      // A recorded mouse gesture may cross many movement steps. A rule
      // boundary still belongs to onStep above, AFTER that rule sampled.
      if(k%period!==0&&fixed.has(k))issue(fixed.get(k));
      s.step();
      eq(b.steps,k+1);
      if(b.phase!==before)changes.push([k+1,b.phase,n.t,n.P.hidden]);
      if(before==='free'&&b.phase==='free'){
        const gap=away(x,z);
        assert(gap<=rules.player.run/hz+1e-8&&body.ok(b.x,b.z));
        cap=Math.max(cap,gap);metres+=gap;
        if(gap>1e-9){
          moving++;
          const cross=crossing(map,[x,z],[b.x,b.z],rules.hand.body);
          if(cross)doors.push([k+1,cross.door]);
        }
      }
      rooms.add(s.roomIds[nav.room[n.P.node]]);
      if(tape)traces.push([b.steps,b.x,b.z,b.eye,b.yaw,b.pitch,b.phase,b.torch,b.tablet,b.hidden]);
    }
    const end={};
    function stop(why){stopped=why;throw end;}
    function spend(ticks,keys=[],turn=null,taps=[]){
      assert(!tape&&Number.isInteger(ticks)&&ticks>=1&&b.steps%period===0);
      const events=[];
      for(const k of held)if(!keys.includes(k)){events.push(up(k));held.delete(k);}
      for(const k of keys)if(!held.has(k)){events.push(down(k));held.add(k);}
      if(turn&&(turn[1]||turn[2]))events.push(turn);
      for(const k of taps)events.push(down(k),up(k));
      issue(events);
      for(let i=0;i<ticks*period;i++){
        advance();
        if(s.over)throw end;
      }
    }
    const mark=key=>{assert(!Object.hasOwn(marks,key));marks[key]=b.steps/period;};
    function look(x,y,z){return mouse(direction(x-b.x,z-b.z),Math.atan2(y-b.eye,away(x,z)));}
    function go(cell,pace,slug){
      const d=distance(cell),[gx,gz]=g.centre(cell);
      const where=()=>g.cell(b.x,b.z),visits=new Map();
      for(let i=0;away(gx,gz)>.155;i++){
        const u=where();
        if(i>500||d[u]<0||(visits.get(u)??0)>=5)stop('route '+slug+' at '+u);
        visits.set(u,(visits.get(u)??0)+1);
        const opts=[direction(gx-b.x,gz-b.z),b.yaw];
        let next=u;
        for(let j=0;j<35&&d[next]>0;j++){
          next+=g.along.find(a=>d[next+a]===d[next]-1);
          if([2,5,9,14,24,34].includes(j)){
            const [x,z]=g.centre(next);opts.push(direction(x-b.x,z-b.z));
          }
        }
        for(let a=0;a<24;a++)opts.push(a*Math.PI/12);
        let best;
        for(const a of opts)for(const p of ['sneak','walk','run']){
          const v=rules.player[p];if(v>rules.player[pace])continue;
          const turn=mouse(a,-.075),yaw=b.yaw-turn[1]*sensitivity;
          const dx=-Math.sin(yaw)*v/hz,dz=-Math.cos(yaw)*v/hz;
          let x=b.x,z=b.z;
          for(let k=0;k<period;k++){
            if(body.ok(x+dx,z))x+=dx;
            if(body.ok(x,z+dz))z+=dz;
          }
          const index=g.cell(x,z),len=away(x,z);
          if(d[index]<0||len<.08)continue;
          const left=Math.hypot(gx-x,gz-z);
          const cost=(d[u]<14?left:.1*d[index])+.12*(v/4-len)
            +Math.min(.07,Math.abs(turn[1])*.00006)+(visits.get(index)??0)*.55;
          if(!best||cost<best.cost)best={turn,cost,p};
        }
        if(!best)stop('no travel '+slug);
        const keys=best.p==='run'?['ShiftLeft','KeyW']:best.p==='walk'?['KeyW']:['KeyZ','KeyW'];
        spend(1,keys,best.turn);
        if(i===10)mark('travel'+slug);
      }
    }
    function shelter(i){
      const here=g.cell(b.x,b.z);
      const options=body.hides.filter(h=>n.hideOpen[h.i]).map(h=>{
        const f=faces[h.code];
        return {h,f,score:distance(f.near.k)[here]+(f.noisy?35:0)};
      });
      const {h,f}=options.sort((a,b)=>a.score-b.score)[0];
      go(f.near.k,i===1?'run':(i===3&&tail?tail.exit:'sneak'),'hide'+i);
      spend(2,[],look(h.ex,1,h.ez));mark('offer'+i);
      if(b.focus?.kind!=='hide'||b.focus.i!==h.i)stop('no hide offer '+h.code);
      spend(1,['KeyE']);spend(8);mark('inside'+i);
      if(b.phase!=='hidden'||b.hidden!==h.i)stop('no entry '+h.code);
    }
    try{
      if(tape){
        while(!s.over)advance();
        eq(commands,untilCaught?tape.filter(([k])=>k<b.steps):tape);
      }else{
        spend(4);mark('office');spend(5,[],null,['KeyF']);
        for(let i=1;i<=rules.jobs.count;i++){
          while(n.jobs.length<i)spend(1);
          const f=n.jobs[i-1],j=map.jobs.find(j=>j.code===f.code);
          spend(5,[],null,['Tab']);mark('alert'+i);
          spend(2,[],null,['Tab']);
          if(i===3&&tail?.wait)spend(tail.wait);
          if(b.phase==='hidden'){
            spend(1,['KeyE']);spend(5);
            if(b.phase!=='free')stop('no exit before '+j.code);
          }
          go(g.cell(j.x,j.y),i===1?'run':'sneak','job'+i);
          const dark=i===3&&tail?.dark;
          spend(3,[],look(j.wx,XR.fix.jobs[j.code].height,j.wy),b.torch||dark?[]:['KeyF']);mark('focus'+i);
          if(b.focus?.kind!=='job'||b.focus.o.code!==j.code)stop('no repair offer '+j.code);
          const start=b.steps/period;
          while(f.fixedAt<0){
            spend(1,['KeyE']);
            if(f.prog===j.secs/2)mark('half'+i);
            if(b.steps/period-start>j.secs/rules.dt+2)stop('no repair '+j.code);
          }
          finished[j.code]=[start,b.steps/period];mark('fixed'+i);
          spend(2);mark('green'+i);
          spend(1,[],null,b.torch?['KeyF']:[]);shelter(i);
        }
        const length=rules.night/rules.dt;
        spend(length-14-b.steps/period);spend(7,[],null,['Tab']);mark('last');
        spend(3,[],null,['Tab']);mark('slit');spend(5);
      }
    }catch(e){if(e!==end)throw e;}
    const v=s.state();
    const summary={seed,body:b.steps,t:n.t,clock:s.clock,stopped,result:v.result,
      order:v.order,jobs:v.faults,rooms:[...rooms],metres:+metres.toFixed(5),longest:+cap.toFixed(8),
      moving,doors,changes,story:s.story.filter(x=>['fixed','break','hide','unhide','hunt','caught','wake'].includes(x.type)),
      events:digest(commands),beats:beats.length,callbacks:digest(beats),inputs:digest(s.inputs)};
    if(tape)steps=digest(traces);
    return {summary,commands,beats,marks,finished,steps,traces,lamp,final:v};
  }finally{delete globalThis.document;delete globalThis.addEventListener;}
}

// Seed 1 belongs to the parked Storage attempt and is deliberately excluded.
// Bound discovery up front. Preserve every non-win, including navigation gaps.
export function find(m,recover=false){
  const trials=[];
  // Follow-up on the sole three-repair loss: keep the same night. Only
  // change the late flashlight, speed back to cover or wait before leaving.
  const cases=recover?[0,8,16,32,48,64,96,128].flatMap(wait=>['sneak','run'].map(exit=>
    [32,{wait,exit,dark:true}])):Array.from({length:40},(_,i)=>[i+2,null]);
  for(const [seed,tail] of cases){
    const {summary,commands,marks,finished}=visit(m,seed,null,tail);
    trials.push(summary);
    console.log(seed,tail??'',summary.t,summary.jobs.map(q=>q.code+':'+q.fixedAt).join(' '),
      summary.stopped||summary.result?.reason,summary.result?.caughtBy??'-');
    if(summary.result?.win){
      const replay=visit(m,seed,commands);
      eq(replay.summary,summary);
      return {pin:m.pin,trials,cases:cases.slice(0,trials.length),seed,commands,marks,finished,steps:replay.steps};
    }
  }
  return {pin:m.pin,trials,seed:null};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [root,out,option]=process.argv.slice(2);eq(dirname(resolve(out)),resolve('out/work'));
  assert(!option||option==='--dark');
  const m=await setup(root),plan=find(m,option==='--dark');
  m.pkg.site.clean();
  writeFileSync(out,JSON.stringify(plan)+'\n',{flag:'wx'});
  console.log('Plan',digest(plan),plan.seed,plan.marks,plan?.commands?.length);
  if(!plan.seed)process.exitCode=2;
}
