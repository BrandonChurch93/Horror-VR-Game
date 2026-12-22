// R574. Use the requested game's makeInput. A pointing ray and its grip
// have different origins, even when neither is moving. Running in Node
// lets us read more than one sample between two moves of the guard.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {hash} from './listener-walk.mjs';
import {original} from './carry-loss-live.mjs';
import {sourceOf} from './carry-swing-live.mjs';

const eq=assert.deepEqual,from=f=>import(pathToFileURL(resolve(f)));
const {makeInput}=await from('src/xr/input.js');
const {XR}=await from('src/xr/numbers.js');
const {engine}=await from('tools/lib/dock-throw-replay.mjs');
const {run,close}=await from('tools/lib/carry-loss-steps.mjs');
const {packet,near}=await from('tools/lib/carry-loss-input.mjs');
const git=(...a)=>execFileSync('git',a,{encoding:'utf8'}).trimEnd();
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
    const {swing,fresh,...rest}=clean(w);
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
function exercise(lab,side,fixed){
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
      r.frame(packet({side,n:70,...open}));
      const hit=r.steps.find(x=>x[0]>=step&&!x[5]);
      eq([hit[6],hit[8],r.takes.length,r.releases.length],[true,0,1,1]);
      const sounds=r.beats.flatMap(([,time,,,s])=>s.filter(e=>e.thing==='N3').map(()=>time));
      eq(sounds,[Math.ceil(hit[0]/15)/4]);
      if(want===0)close(hit.slice(7,10),[t.foot[0],0,t.foot[2]]);
      // Compare separately with and without the game's launch velocity.
      // Keep the opening edge, possession and the real world-space hand.
      const controls=hash(r.log.map(({position,air,broken,swing,copy,...p})=>p));
      const gesture=hash(r.log.map(({position,air,broken,swing,copy,throw:launch,...p})=>[p,!!launch]));
      paths.push({side,name,controls,gesture,step,launch:t.foot,from:t.from,speed:t.speed,
        first,contact:hit[0],end:hit.slice(7,10),sounds,history:r.history()});
    }catch(e){console.error('On',side,name);throw e;}finally{r.dispose();}
  }
  return paths;
}
export async function cases(rev){
  const old=XR.hands.light;
  try{
    const fixed=rev!==original;
    sourceOf(rev);eq(git('hash-object','src/xr/input.js'),git('rev-parse',rev+':src/xr/input.js'));
    eq(git('hash-object','src/xr/hands.js'),'90635f5b48ed0c1c8f7c156ec6c05ba9a49bed19');
    const hands=['left','right'],raw=hands.flatMap(side=>bench(side,fixed));
    const lab=await engine(true),paths=hands.flatMap(side=>exercise(lab,side,fixed));
    eq([raw.length,paths.length],[32,20]);
    return {rev,raw,paths};
  }finally{XR.hands.light=old;}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [rev,...rest]=process.argv.slice(2);eq(rest,[]);
  const data=await cases(rev);
  console.log(JSON.stringify(data));
  console.log('Swing controls',hash(data),data.raw.length,data.paths.length);
}
