// R575: keep the R574 velocity checks. Exercise buffered openings,
// provisional pickup, invalid intents and a disconnected stick separately.
// "refused" and "exercise" use actual controllers. Only the defensive
// "malformed" unit suite deliberately injects carry into body.step.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,rules,hz} from './listener-walk.mjs';
import {control,revision} from './carry-shared-live.mjs';

const eq=assert.deepEqual,from=f=>import(pathToFileURL(resolve(f)));
const {makeInput}=await from('src/xr/input.js');
const {XR}=await from('src/xr/numbers.js');
const {engine}=await from('tools/lib/dock-throw-replay.mjs');
const {run,close,predict,gap}=await from('tools/lib/carry-loss-steps.mjs');
const {packet,near,prefix}=await from('tools/lib/carry-loss-input.mjs');
const opp=side=>side==='left'?'right':'left';
const clean=o=>JSON.parse(JSON.stringify(o));
const almost=(x,y,tol=1e-8)=>assert(Number.isFinite(x)&&Math.abs(x-y)<tol,[x,y].join(' vs '));
const xyz=(x,y,z)=>({transform:{position:{x,y,z},orientation:{x:0,y:0,z:0,w:1}}});
function source(side){
  XR.hands.light=opp(side);
  const input=makeInput(),log=[];
  const device=(handedness,at,pressed,rayOnly)=>{
    const d={handedness,targetRaySpace:xyz(at,1,-.35),
      gamepad:{axes:[0,0,0,0],buttons:[0,+pressed,0,0,0,0].map(value=>({value,pressed:!!value}))}};
    if(!rayOnly)d.gripSpace=xyz(at+.05,1,-.35);
    return d;
  };
  function frame({x=0,closed=true,dt=.02,lost=false,rayOnly=false,other=false}={}){
    const a=device(side,x,closed,rayOnly),b=device(opp(side),-.2,false,false);
    const getPose=p=>(lost&&p===a.gripSpace)||(other&&p===b.gripSpace)?null:p;
    const w=input.read({inputSources:[a,b]},{getPose},{},dt);
    eq([w.hands.left.gripLost,w.hands.right.gripLost,w.grab],[lost,other,closed]);
    eq(w.hands.left.grip,[x+(rayOnly||lost?0:.05),1,-.35]);
    const {swing,fresh,kept,...rest}=clean(w);
    eq(kept??null,null);
    const {swing:release,...buttons}=fresh;
    log.push({swing,release,unchanged:hash([rest,buttons])});
    return log.at(-1);
  }
  return {frame,input,log};
}

function bench(side,fixed){
  const cases=[];
  function check(name,events,want,pending=want){
    const s=source(side);
    s.frame({closed:false,rayOnly:!!events[0].rayOnly,dt:0});
    s.frame({dt:.2,rayOnly:!!events[0].rayOnly});
    let edge;
    for(const event of events){
      if(event.away){s.input.away();continue;}
      edge=s.frame(event);
    }
    almost(edge.swing.v[0],want);
    eq(edge.swing.v.slice(1),[0,0]);
    almost(edge.swing.speed,Math.abs(want));
    if(pending===null)eq(edge.release,null);
    else{
      almost(edge.release.v[0],pending);eq(edge.release.v.slice(1),[0,0]);
      if(fixed&&name==='missing at open')eq([edge.release.far,edge.release.over],[0,0]);
    }
    cases.push({name,side,unchanged:hash(s.log.map(t=>t.unchanged)),trail:hash(s.log),vx:edge.swing.v[0],atOpen:edge.release?.v[0]??null});
  }
  const open={closed:false},gone={lost:true},move={x:.04},both={...move,...open};
  check('ordinary drop',[open],0);
  check('real throw',[both],2);
  check('missing at open',[{...gone,...open}],fixed?0:-2.5);
  check('missing while moving',[{...gone,...both}],fixed?0:-.5);
  check('continued pointing',[gone,{...gone,x:.13,...open}],fixed?0:2);
  check('grip returns moved',[gone,both],fixed?0:1);
  check('first measured swing',[gone,move,{x:.08,...open}],fixed?2:4/3);
  check('ray-only device',[{rayOnly:true,...both}],2);
  check('other grip lost',[{other:true,...both}],2);
  check('buffered opening',[both,{...gone,...open}],fixed?0:-1.25,2);
  check('zero elapsed loss',[{...gone,dt:0},both],fixed?0:4.5);
  check('zero time reacquisition',[gone,{...both,dt:0}],fixed?0:2);
  check('late reading',[{...both,dt:XR.swing.late+.001}],0);
  check('last on-time reading',[{...both,dt:XR.swing.late}],.4);
  check('menu',[move,{away:true},{x:.21,...open}],0);
  check('held while absent',[gone],fixed?0:-2.5,null);
  return cases;
}

// Full runs through the real grip/release mechanism, including an
// opening captured before a gap but delivered to the body afterwards.
function exercise(lab,side,shared){
  const fixed=true;
  const paths=[];
  const a=near.slice(),b=[a[0]+.04,a[1],a[2]],c=[a[0]+.08,a[1],a[2]];
  const loss={loss:'grip'},open={closed:false};
  for(const [name,events,want] of [
    ['gap on release',[{...loss,...open}],fixed?0:null],
    ['gap before release',[loss,{pos:b,...open}],fixed?0:1.2],
    ['swing after return',[loss,{pos:b},{pos:c,...open}],fixed?2.4:1.6],
    ['opening before gap',[{pos:b,n:0,...open},{...loss,...open}],0],
    ['stored swing',[{pos:b},{pos:c,n:0,...open},{...loss,...open}],4.8],
    ['loss between updates',[{...loss,n:0},{pos:b,...open}],fixed?0:null],
    ['hold, regain, wait, throw',[loss,{pos:b,n:12},{pos:c,...open}],2.4],
    ['throw with other grip lost',[{pos:b,...open,other:true}],2.4],
    ['late still drop',[{pos:b,n:7,...open}],0],
    ['no pose until return',[{loss:'both',...open},{pos:b,...open}],0],
  ]){
    const r=run(lab,side);
    try{
      r.begin();const wait=r.frame(packet({side,n:12}));
      eq([wait.holding,wait.swing,wait.actualLeft,wait.buzz],[2,0,side==='left',2]);
      for(const {other,...event} of events){
        const f=packet({side,...event});if(other)f.loss={kind:'grip',side:opp(side)};
        r.frame(f);
      }
      eq([r.takes,r.releases.length],[[1071],1]);
      const [step,t,first]=r.releases[0];
      eq([step,t.thing,step===r.steps.length||name==='late still drop'],
        [1092+(['gap before release','stored swing','no pose until return'].includes(name)?2:
              name==='swing after return'?3:name==='hold, regain, wait, throw'?14:1),2,true]);
      if(want===null)assert(t.speed>0);
      else almost(t.speed,want,2e-6);
      if(want===0)eq(t.dir,[0,-1,0]);
      // The headset rig is turned -90 degrees here. The source passes
      // the velocity, not a unit vector, to the body's throw routine.
      if(want>0)close(t.dir,[0,0,want]);
      const kept=shared&&['gap on release','opening before gap','stored swing'].includes(name);
      const launch=t.foot??t.carry;
      const last=r.log.findLast(q=>q.grip&&!q.gripLost);
      const opened=r.log.at(-1);
      eq([!!t.foot,!!t.carry],[!kept,kept]);
      close(launch,predict(opened.rig,kept?last.grip:opened.grip,opened.height));
      close(first,[launch[0],launch[1]-rules.hand.gravity/(hz*hz),launch[2]+t.speed/hz]);
      r.frame(packet({side,n:70,...open}));
      const hit=r.steps.find(x=>x[0]>=step&&!x[5]);
      eq([hit[6],hit[8],r.takes.length,r.releases.length],[true,0,1,1]);
      const sounds=r.beats.flatMap(([,time,,,s])=>s.filter(e=>e.thing==='N3').map(()=>time));
      eq(sounds,[Math.ceil(hit[0]/15)/4]);
      if(want===0)close(hit.slice(7,10),[launch[0],0,launch[2]]);
      const readings=hash(r.log.map(({position,air,broken,drawn,copy,held,foot,top,kept,...rest})=>rest));
      paths.push({side,name,readings,step,launch,from:t.from,speed:t.speed,
        first,contact:hit[0],end:hit.slice(7,10),sounds,history:r.history()});
    }catch(e){console.error('On',side,name);throw e;}finally{r.dispose();}
  }
  return paths;
}
// Walk to the limit of reach with an open grip. Squeeze exactly on
// the step on which the feet will leave it. A provisional "want" may
// appear, but the game does not grant the pickup or invent a later one.
function refused(lab,side){
  const intents=[],wishes=[];
  const api={...lab.api,makeHands(args){
    const h=lab.api.makeHands(args),b=args.game.body,step=b.step;
    b.step=function(i,...args){
      intents.push([b.state.steps,i.want??null,i.grab,i.carry??null]);return step.call(this,i,...args);
    };
    return {...h,frame(wish,...args){
      wishes.push(structuredClone(wish.kept??null));return h.frame(wish,...args);
    }};
  }};
  const r=run({...lab,api},side);
  try{
    const start=prefix(side).slice(0,-1);
    for(const q of start)r.frame(q);
    eq([r.log.at(-1).offered,r.log.at(-1).step],[true,1070]);
    function frame(n,walk,closed,loss=false){
      const q=structuredClone(start.at(-1));q.n=n;q.left.axes[3]=walk;
      q[side].pos=[0,1,-1.24];q[side].buttons[1]=+closed;
      if(loss)q.loss={side,kind:'both'};
      return r.frame(q);
    }
    const edge=frame(18,1,false),out=frame(1,1,true);
    eq([edge.offered,out.offered,out.holding,r.takes],[true,false,-1,[]]);
    eq(intents.at(-1),[edge.step,2,true,null]);
    const failed=wishes.at(-1);
    const off=frame(2,0,true,true),back=frame(19,-1,true),wait=frame(1,0,true);
    eq([wishes.at(-3),off.shown,off.held,r.takes],[null,false,null,[]]);
    assert(!intents.some(t=>t[3]));eq(r.releases,[]);
    return {side,at:edge.step,asked:intents.filter(t=>t[2]).length,
      seed:failed?.thing??null,off:off.holding,back:back.holding,wait:wait.holding,
      path:hash([r.steps,r.log,r.beats,intents])};
  }finally{r.dispose();}
}

// Malformed messages are compared with no message at all, on a
// fresh run every time. Always use the real body and actual possession.
function malformed(lab,shared){
  const correct={thing:2,steps:1092,foot:[10.31,.5,8.28]};
  const shot=(payload,mode)=>{
    let passed=0;
    const api={...lab.api,makeHands(args){
      const b=args.game.body,step=b.step;
      b.step=function(i,...args){
        if(b.state.steps===1092){
          passed++;assert(!i.carry);eq(b.state.holding,2);
          if(mode==='no anchor')i={...i,hand:null,held:null};
          if(mode==='refused anchor')i={...i,held:[99,99,99]};
          if(payload!==undefined)i={...i,carry:payload};
        }
        return step.call(this,i,...args);
      };
      return lab.api.makeHands(args);
    }};
    const r=run({...lab,api});
    try{
      r.begin();r.frame(packet({n:12}));const q=r.frame(packet({}));
      const next=r.frame(packet({}));eq(passed,1);
      return {m:q.position,h:q.hand,k:q.held,following:next.position,taken:r.takes,
        controls:hash(r.steps.map(a=>[...a.slice(0,7),...a.slice(10)]))};
    }finally{r.dispose();}
  };
  for(const name of ['normal','refused anchor'])eq(shot(correct,name),shot(undefined,name));
  const mode='no anchor',plain=shot(undefined,mode);
  const bad=[null,17,false,'x',{},[],{get thing(){throw Error('unavailable');}},
    ...[1,-1,2.5,'2',undefined].map(thing=>({...correct,thing})),
    ...[1091,1093,NaN,'1092',undefined].map(steps=>({...correct,steps})),
    ...[null,undefined,{},[1,2],[1,2,3,4],[1,,3],[1,'2',3],[1,Infinity,3],[NaN,2,3],
      new Float32Array(correct.foot)].map(foot=>({...correct,foot}))];
  for(const x of bad)eq(shot(x,mode),plain);
  const valid=shot(correct,mode),floor=shot({...correct,foot:[10.31,-1,8.28]},mode);
  const omit=({m,...rest})=>rest;
  eq(omit(valid),omit(plain));eq(omit(floor),omit(plain));
  if(shared){
    eq(valid.m,correct.foot);eq(floor.m,[10.31,0,8.28]);assert(gap(valid.m,plain.m)>.1);
  }else{eq(valid,plain);eq(floor,plain);}
  return {rejected:bad.length,normal:2,raw:hash(plain),valid:valid.m,floor:floor.m,following:valid.following};
}

export async function edges(rev){
  revision(rev);
  const previous=XR.hands.light,shared=rev!==control,sides=['left','right'];
  try{
    const raw=sides.flatMap(s=>bench(s,true)),lab=await engine(true);
    const paths=sides.flatMap(s=>exercise(lab,s,shared));
    const denied=sides.map(s=>refused(lab,s));
    eq(denied.map(q=>q.seed),shared?[2,2]:[null,null]);
    const invalid=malformed(lab,shared);
    return {rev,raw,paths,denied,invalid};
  }finally{XR.hands.light=previous;}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [rev,...rest]=process.argv.slice(2);eq(rest,[]);
  const data=await edges(rev);
  console.log(JSON.stringify(data));
  console.log('Shared edges',hash(data),data.raw.length,data.paths.length,data.denied.length,data.invalid.rejected);
}
