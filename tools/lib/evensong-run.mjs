// R781. Go from a fresh VR title to a fresh second night. Observe the
// played controller tape, not a checkpoint or an edited enemy path.
// node tools/lib/evensong-run.mjs left across firm
// node tools/lib/evensong-run.mjs right search
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {lab,play} from './matins-room.mjs';
import {flight} from './clink-flight.mjs';
import {record,first,H,door,dawn,seed,duration,routes} from './evensong-input.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,rd=v=>+v.toFixed(6),pair=(x,z)=>[rd(x),rd(z)];
const near=(a,b,epsilon=1e-6)=>assert(Math.abs(a-b)<epsilon,a+' vs '+b);
const dist=([x,z],[u,v])=>Math.hypot(x-u,z-v);
const fixed=[[8040,'fixed','J3'],[21015,'fixed','J6'],[35025,'fixed','J11']];
const through=map.doors.find(o=>o.code==='D21');
const doorAge=rules.stage.dawn.doors*hz;
eq([doorAge,XR.stick.dead,rules.listener.touch,rules.listener.memory,per],[210,.15,.8,2.5,15]);
const ends={search:42871,quiet:42871,patrol:43171,west:42976,late:43066,early:42961,
  stay:dawn,short:dawn,open:dawn,across:43141,edge:43126,soft:dawn,firm:dawn,
  earlyLine:43141,middle:43141,break:dawn,before:43141,onBeat:43141,after:dawn,last:dawn};
const survivors=new Set(['stay','short','open','soft','firm','after']);

function verdict(p,r){
  const {key,hand,marks:m}=p,q=r.report,win=r.finish==='dawn',t=(r.stop-1)/hz;
  const clock=win?'6:00 AM':clockText(t,rules.night);
  const words=win?'Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.':
    'Night 1: The Listener caught you at '+clock+', with 3 of 3 faults fixed.';
  eq([q.night,q.seed,q.jobs,q.jobsFixed,q.endT,q.win,q.clock,q.line],[1,seed,['J3','J6','J11'],3,t,win,clock,words]);
  eq([r.hand,r.finish,q.reason,q.caughtBy],[hand,win?'dawn':'caught',r.finish,win?null:'listener']);
  if(Object.hasOwn(ends,key))eq(r.stop,ends[key],key);
  // A catch on the last rule and a win end at the same body index.
  eq(win,survivors.has(key),key);
  eq(r.events.filter(e=>e[1]==='fixed'),fixed);
  eq(r.events.filter(e=>e[1]==='thrown'&&e[0]>=m.offer).map(e=>e[0]),[41865]);
  eq(r.calls.slice(6),[[m.pull,'H22','in'],...(m.out?[[m.push,'H22','out']]:[])]);
  eq(r.events.filter(e=>e[0]>=first&&e[1]==='unhide').map(e=>e[0]),m.free?[m.free-1]:[]);
  eq(r.events.filter(e=>e[1]==='caught'),win?[]:[[r.stop-1,'caught','listener']]);
  eq(r.verdict.slice(-2),(win?[390,450]:[180,240]).map(k=>[k,words]));
  eq([r.ages.length,r.pages.length],[win?0:180,0]);
  if(win){
    eq(r.stop,dawn);eq(r.verdict[0],[74,'6 AM. The chain drops from the front doors.']);
    eq(r.doors.slice(0,doorAge+1).map(d=>d[0]),Array.from({length:doorAge+1},(_,i)=>i));
    eq([r.doors[0][1],r.doors[doorAge][1]],[0,1]);
  }else{
    eq(r.doors,[]);
    for(const [i,[age,dark]] of r.ages.entries()){
      eq(age,i);if(i>=85)eq(dark,1);
      if(i>18&&i<85)eq(dark,0);
    }
  }
  eq(r.next,'a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8');
}

// A rule step consumes the *previous* body position. The moving rig
// interpolates at body rate. Keep all three separations: the two rule
// distances, and the start of the displayed catch. None substitutes for
// another; distance between roots is not distance to a claw or an eye.
function contact(game,rig,prior,k,dark){
  const s=game.session,n=s.night,c=n.C[2],b=game.body.state;
  const a=game.caught(),drawn=s.creature(2,1),root=rig.root.position;
  const sim=[c.px,c.py],player=[n.P.px,n.P.py],from=[drawn.x,drawn.z],now=[b.x,b.z];
  const age=n.t-c.heardAt,range=dist(from,now),shown=[root.x,root.z];
  eq([k%per,n.t,n.P.hidden,b.phase,n.result.caughtBy,a.who,a.since,a.black],
     [1,(k-1)/hz,-1,'free','listener','listener',0,false]);
  near(dist(prior,player),0);
  near(dist(sim,player),c.eP);
  assert(['hunt','search','goto','chase','open'].includes(c.mode));
  assert(age>=0&&age<=rules.listener.memory&&c.eP<=rules.listener.touch&&c.dP<=rules.listener.touch+1.2);
  eq(a.from,from.map(x=>+x.toFixed(2)));eq(a.far,+range.toFixed(2));
  return {rule:k-1,mode:c.mode,heardSecondsAgo:age,ruleGuard:player.map(rd),ruleActor:sim.map(rd),
    straight:rd(c.eP),path:rd(c.dP),body:k,guard:now.map(rd),from:from.map(rd),lunge:rd(range),
    rig:shown.map(rd),rigRange:rd(dist(now,shown)),fade:rd(dark)};
}
export async function replay(pool,hand,key,see=()=>{}){
  assert(Object.hasOwn(routes,key));
  const p=record(hand,key),m=p.marks,a=flight(p),asked=p.request;
  const view=[],press=[],moves=[],samples=[],modes=[];
  let raw,prior,hit=null,travel=0,cross=null,arrival=null,firstTilt=null,firstClear=null;
  const r=await play(pool,p,ctx=>{
    const {k,elapsed,phase,state:s,game,rig,row}=ctx;
    a.watch(ctx);
    if(k<first)return;
    if(!elapsed){
      eq(k,first+view.length);
      const b=game.body.state,w=s.way.cur,c=game.session.night.C[2],root=rig.root.position;
      const now=[b.x,b.z],wait=!m.out||k<m.out,free=m.free!==null&&k>=m.free;
      const step=free&&k>m.free&&k<=m.arrive;
      const pulses=m.out&&k>=m.push?8:7;
      const pace=k<=m.free+asked.lead-(asked.advance??0)?'sneak':asked.pace;
      eq([row.head,s.way.pulses,b.phase,b.pace,b.torch,b.tablet],
         [p.baseEye,pulses,wait?'hidden':free?'free':'exiting',step?pace:'still',false,false]);
      if(wait)eq(now,[H.x,H.y]);
      if(!wait&&!free){
        near(b.x,H.ex);
        near(b.z,H.y+(H.ey-H.y)*(1+k-m.out)/duration);
      }
      if(m.close&&[m.close,m.push-1,m.push,m.push+2].includes(k)){
        const grip=asked.grip!=='open',fired=!!m.out&&k>=m.push;
        eq([w.code,w.mode,w.held,w.spent],['H22','out',grip,fired]);
        const mm=rd(w.d*1000);
        near(mm,!grip||k===m.close?0:fired?150:149,.001);
        press.push([k,grip,fired,mm,pulses]);
      }
      if(k===m.free)eq(now,[H.ex,H.ey]);
      if(free&&phase==='night'&&s.veil.dark===0)firstClear??=k;
      if(step){
        const delta=dist(now,prior);
        near(delta,rules.player[pace]/hz);
        travel+=delta;
        if(!firstTilt)firstTilt={sent:row.left.axes.slice(2).map(rd),
          intent:s.intent.move.map(rd),stride:pair(b.x-prior[0],b.z-prior[1])};
        if(!cross&&b.x>=through.x){
          const z=prior[1]+(b.z-prior[1])*(through.x-prior[0])/(b.x-prior[0]);
          assert(Math.abs(z-through.y)<through.w/2);cross=[k,rd(z)];
        }
        if(k===m.arrive){assert(dist(now,door)<.05);arrival=[k,...now.map(rd)];}
        moves.push([k,...now,b.pace]);
      }
      if(k===first||c.mode!==modes.at(-1)?.[1])modes.push([k,c.mode]);
      if(phase==='caught')hit=contact(game,rig,prior,k,s.veil.dark);
      const frame=[k,...now.map(rd),b.phase,b.pace,rd(s.veil.dark),rd(root.x),rd(root.z),c.mode];
      if([first,m.out,m.free,m.free+1,m.arrive,firstClear].includes(k)||phase!=='night')samples.push(frame);
      view.push(frame);prior=now;
    }
    see(ctx);
  },v=>{raw=v;});
  const air=a.finish();
  eq([air.door.clear,air.release,air.floor[0]],[true,41805,41860]);
  eq([hash(raw.steps),hash(raw.beats),view.length,!!hit],[r.body,r.rules,r.stop-first+1,r.finish==='caught']);
  eq(press.length,m.close?4:0);
  verdict(p,r);
  const prefix=hash([raw.steps.slice(0,first),raw.beats.filter(x=>x[0]<first)]);
  return {key,hand,asked,prefix,prefixPad:p.prefixToHide,commands:p.commands,pad:r.pad,frames:r.frames,
    press,exit:m.out,free:m.free,firstClear,firstTilt,strides:moves.length,metres:rd(travel),cross,arrival,
    path:hash(moves),framesHash:hash(view),samples,modes,hit,stop:r.stop,finish:r.finish,report:r.report.line,
    events:r.events.filter(e=>e[0]>=first),air:hash(air),body:r.body,rules:r.rules,replay:hash(r),next:r.next};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...keys]=process.argv.slice(2);assert(keys.length&&keys.length<=4);
  const pool=await lab();
  for(const key of keys)console.log('Verified',JSON.stringify(await replay(pool,hand,key)));
}
