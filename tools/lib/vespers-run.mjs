// R782. Play each whole night twice. The control must match R781 including
// the unused suffix of the pads. The observer never writes into the game.
// node tools/lib/vespers-run.mjs left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,rules,hz,per,map} from './listener-walk.mjs';
import {lab,play} from './matins-room.mjs';
import {flight} from './clink-flight.mjs';
import {replay} from './evensong-run.mjs';
import {compare,pair} from './evensong-pair.mjs';
import {first,H,door,dawn} from './evensong-input.mjs';
import {turnTape,axis,degrees,begin} from './vespers-input.mjs';

const eq=assert.deepStrictEqual,rd=x=>+x.toFixed(6),mm=x=>+(x*1000).toFixed(4);
const delta=([x,z],[u,v])=>Math.hypot(x-u,z-v);
const close=(x,y,tol=1e-6)=>assert(Math.abs(x-y)<tol,x+' vs '+y);
const angle=(a,b)=>close(Math.sin((a-b)*Math.PI/360),0);
const D=map.doors.find(o=>o.code==='D21'),L=rules.listener;
eq([D.x,D.y,hz,per,L.touch,L.memory],[26,37.5,60,15,.8,2.5]);
const known={
  left:'704a09ddc3cfe6e1935fefd81766203bc684dbc449bc6a3c2b946a286877435e',
  right:'764b6383d5209e771761a52e4c2304fbc3352bba3ad77dcf4bae2997f6201b86'
};

// Read every step out of cover. A rule at t consumes the guard on the
// PREVIOUS step. Its two distances are not the interpolated rig range.
function observe(p,turned,see){
  const {marks:m,key,hand}=p,press=[],walk=[],ticks=[],poses=[],modes=[],events=[];
  const stepClick=key==='onBeat'?43080:43081;
  let prior,total=0,cross,clear,report,range;
  function watch(ctx){
    const {k,elapsed,phase,game,rig,state:s,row}=ctx;
    if(k<first)return;
    if(!elapsed){
      const b=game.body.state,n=game.session.night,c=n.C[2],at=[b.x,b.z];
      eq([row.head,b.torch,b.tablet],[p.baseEye,false,false]);
      if(modes.at(-1)?.[1]!==c.mode)modes.push([k,c.mode]);
      if(k%per===1){
        eq(n.t,(k-1)/hz);
        for(const e of n.told)if(e.type!=='aware')events.push([k-1,e.type,e.job??e.hide??e.who??null]);
      }
      if([m.close,m.push-1,m.push,m.push+2].includes(k)){
        const w=s.way.cur;
        eq([w.code,w.mode],['H22','out']);
        press.push([k,w.held,w.spent,rd(w.d*1000),s.way.pulses]);
      }
      if(k>=m.free){
        eq([k,b.phase,b.hidden,s.way.pulses],[m.free+walk.length,'free',-1,8]);
        if(phase==='night'&&!s.veil.dark)clear??=k;
        const yaw=turned?degrees(k):0,turn=turned?axis(k):0;
        eq([row.right.axes[2],row.left.buttons[3]],[turn,+(k===stepClick)]);
        angle(s.game.yaw,yaw);close(b.pitch,-.18);
        close(s.intent.turn[0],(yaw-(turned?degrees(k-1):0))*Math.PI/180);
        close(s.intent.turn[1],0);
        // The end screen has its own door viewpoint. Don't count it
        // as the final view from the player's moving head.
        if(phase!=='dawn'){
          const shown=turned?degrees(k-1):0;
          angle(s.rig.yaw,shown);angle(s.head.yaw,shown);
          poses.push([k,rd(yaw),rd(shown),rd(s.head.pitch)]);
        }
        if(!prior)eq(at,[H.ex,H.ey]);
        else{
          const pace=k<stepClick?'sneak':'run',d=delta(at,prior);
          eq(b.pace,pace);close(d,rules.player[pace]/hz);
          assert(at[0]>prior[0]);
          total+=d;
          if(prior[0]<D.x&&at[0]>=D.x){
            assert(!cross);
            const z=prior[1]+(at[1]-prior[1])*(D.x-prior[0])/(at[0]-prior[0]);
            assert(Math.abs(z-D.y)<D.w/2);
            cross=[k,rd(z)];
          }
          if(k%per===1){
            const guard=[n.P.px,n.P.py],actor=[c.px,c.py],foot=n.sounds.filter(e=>e.self);
            close(delta(guard,prior),0);close(delta(guard,actor),c.eP);
            // humanStep subtracts a full rule interval. A finished
            // hide timer may be negative: only positive time is active.
            eq([n.P.hidden,n.P.entering>0,n.P.exiting>0,c.dP>=c.eP],
               [-1,false,false,true],'free at rule '+(k-1));
            const ran=k-1>=stepClick,heard=n.t===c.heardAt;
            eq(foot.map(e=>[e.what,e.r,e.loud,e.byPlayer]),[[ran?'run':'sneak',ran?L.hearRun:L.hearSneak,ran,true]]);
            const touch=c.mode==='hunt'&&n.t-c.heardAt<=L.memory&&c.eP<=L.touch&&c.dP<=L.touch+1.2;
            eq([heard,c.mode,touch],[ran,ran?'hunt':'search',phase==='caught']);
            ticks.push({rule:k-1,foot:foot[0].what,heard,mode:c.mode,heardAt:c.heardAt,
              node:c.node,target:c.last,actor:actor.map(rd),guard:guard.map(rd),direct:rd(c.eP),path:rd(c.dP),touch});
          }
        }
        walk.push([k,...at,b.pace]);prior=at;
        if(phase!=='night'){
          report=structuredClone(game.nights[0]);
          const v=rig.root.position;
          range=rd(delta(at,[v.x,v.z]));
        }
      }
    }
    see(ctx,turned,key);
  }
  function finish(){
    assert(report&&cross&&ticks.length&&walk.length);
    return {walk,ticks,events,report,hand,key,press,modes,cross,range,clear,
      poses:hash(poses),path:hash(walk.slice(1)),metres:rd(total),strides:walk.length-1,
      last:prior.map(rd),short:rd(delta(door,prior))};
  }
  return {watch,finish};
}

function difference(a,b){
  for(const prop of ['hand','key','press','events','clear','modes','report','metres','strides'])eq(b[prop],a[prop],prop);
  eq(b.cross[0],a.cross[0]);eq(a.ticks.length,b.ticks.length);
  const error=[],tickDelta=[];
  for(const [i,[k,x,z,pace]] of a.walk.entries()){
    const [j,u,v,rate]=b.walk[i];
    eq([k,pace],[j,rate]);
    const d=Math.hypot(u-x,v-z);
    if(k<begin)eq(d,0);
    error.push([k,d]);
  }
  for(const [i,t] of b.ticks.entries()){
    const old=a.ticks[i];
    for(const prop of ['rule','foot','heard','mode','heardAt','touch'])eq(t[prop],old[prop],prop+' '+t.rule);
    tickDelta.push([t.rule,mm(delta(t.actor,old.actor)),mm(t.direct-old.direct),mm(t.path-old.path)]);
  }
  const [k,peak]=error.reduce((m,p)=>p[1]>m[1]?p:m);
  assert(peak>0&&peak<.01);
  return {maxAt:k,peakMM:mm(peak),endMM:mm(error.at(-1)[1]),errors:hash(error),tickDelta};
}

export async function against(pool,hand,key,see=()=>{}){
  const p=turnTape(hand,key),plain=observe(p,false,see),turn=observe(p,true,see),air=flight(p);
  const old=await replay(pool,hand,key,plain.watch),a=plain.finish();
  for(const prop of ['path','clear','metres','strides','press','events','cross','modes'])
    eq(a[prop],prop==='clear'?old.firstClear:old[prop],prop);
  eq([old.commands,old.report],[p.straight,a.report.line]);
  console.log('Control',hand,key,hash(old),a.cross,rd(a.range));
  let raw;
  const r=await play(pool,p,ctx=>{air.watch(ctx);turn.watch(ctx);},v=>{raw=v;});
  const b=turn.finish(),diff=difference(a,b);
  const prefix=hash([raw.steps.slice(0,first),raw.beats.filter(x=>x[0]<first)]);
  eq([r.stop,r.finish,r.frames,r.next,prefix,hash(air.finish()),r.report],
     [old.stop,old.finish,old.frames,old.next,old.prefix,old.air,a.report]);
  eq([r.body,r.rules],[hash(raw.steps),hash(raw.beats)]);
  eq(r.events.filter(e=>e[0]>=first),old.events);
  eq(r.events.filter(e=>e[1]==='fixed'),[[8040,'fixed','J3'],[21015,'fixed','J6'],[35025,'fixed','J11']]);
  eq(r.verdict.slice(-2),(r.finish==='dawn'?[390,450]:[180,240]).map(t=>[t,old.report]));
  if(r.finish==='caught'){
    eq([r.doors,r.ages.length,b.ticks.at(-1).touch,a.range],[[],180,true,old.hit.rigRange]);
    for(const [i,[age,dark]] of r.ages.entries())eq([age,dark],[i,+(i>=85)]);
  }else{
    eq([r.stop,r.verdict[0],r.ages,r.doors[0][1],r.doors[210][1]],
       [dawn,[74,'6 AM. The chain drops from the front doors.'],[],0,1]);
  }
  const compact=({walk,...o})=>o;
  const result={key,control:hash(old),original:compact(a),turn:compact(b),diff,
    commands:p.commands,pad:r.pad,air:old.air,prefix,body:r.body,rules:r.rules,frames:r.frames,
    stop:r.stop,finish:r.finish,replay:hash(r),events:hash(r.events),next:r.next};
  console.log('Path',hand,key,JSON.stringify([diff,b.cross,b.last,b.short,b.ticks.at(-1),b.range]));
  return {old,result};
}

export async function nights(hand,see){
  const pool=await lab(),runs=[],controls=[];
  for(const key of pair){
    const {old,result}=await against(pool,hand,key,see);
    controls.push(old);runs.push(result);
  }
  const straight=compare(controls);
  eq(hash(controls),known[hand]);
  const heard=runs.map(r=>r.turn.ticks.find(t=>t.heard).rule);
  eq(heard,[43080,43095]);eq(runs.map(r=>r.turn.cross[0]),[43132,43132]);
  eq(runs.map(r=>r.turn.metres),[5.6,8.55]);eq(runs[0].next,runs[1].next);
  const proof={hand,runs,straight,control:hash(controls),heard};
  console.log('Matched',hand,hash(proof));
  return proof;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...extra]=process.argv.slice(2);
  assert(Object.hasOwn(known,hand));eq(extra,[]);
  const proof=await nights(hand);
  console.log('Verified',JSON.stringify(proof));
}
