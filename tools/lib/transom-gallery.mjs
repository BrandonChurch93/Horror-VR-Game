// R695. Leave H6 via the measured hand push. Cross D4, D12 and D17
// under stick power. A replay may end anywhere, including at the latch.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {first,motion} from './wrist-route.mjs';
import {append} from './crossing-route.mjs';
import {close,point,site} from './crossing-play.mjs';
import {staff,paintings,homeward,unlatched} from './trolley-pass-play.mjs';
import {mount} from './tree-xr-armour.mjs';
import {door} from './bolt-route.mjs';
import {job} from './wick-exit.mjs';
import {locker,out} from './transom-route.mjs';
const eq=assert.deepStrictEqual;
const passage=['D4','D12','D17'].map(code=>map.doors.find(d=>d.code===code));
const [staffDoor,hallDoor,arch]=passage;
const line=[
  [1,7.1,'pastTableEast'],[0,staffDoor.x,'byStaffDoor'],[1,11.4,'acrossStaffDoor'],
  [0,hallDoor.x,'atAntiquities'],[1,18,'pastAntiquitiesDoor'],[0,49.4,'westOfHead'],
  [1,23.6,'roundHead'],[0,arch.x,'backOnAisle'],[1,30.85,'pastArch'],
  [0,job.x,'eastOfScreen'],[1,job.y,'byWindow']
];
export const speeds=['run','walk','sneak'];
export function trip(pace){
  const p=locker('wait'),{send,finish,now}=append(p);
  eq([p.last,now(),p.mode,door.code,job.code,job.room,hz,per],[out,out,'wait','H6','J8','paintings',60,15]);
  assert(speeds.includes(pace));
  const pos=[door.ex,door.ey],legs=[];
  let click=pace==='run';
  function move(i,goal,label,speed){
    const delta=goal-pos[i],stride=rules.player[speed]/hz,n=Math.round(Math.abs(delta)/stride);
    if(!n)return;
    const sign=Math.sign(delta),axis=-sign*(speed==='sneak'?.5:1),axes=i?[0,axis]:[axis,0];
    if(label==='byWindow'&&speed!=='sneak'){
      // Brake, then cover the sub-stride remainder at 1 m/s.
      const steps=Math.floor(Math.abs(delta)/stride);
      if(steps!==n)return move(i,pos[i]+sign*steps*stride,label+'Short',speed);
    }
    legs.push({start:now()+1,last:now()+n,i,sign,label,speed});
    if(click)send(1,'startSprint',{axes,click});
    send(n-Number(click),label,{axes});
    click=false;
    pos[i]+=sign*stride*n;
  }
  for(const [i,to,label] of line)move(i,to,label,pace);
  send(1,'brakeAtWindow');
  move(1,job.y,'closeGap','sneak');
  close(point(pos,[job.x,job.y]),0,'requested stand',1e-6);
  send(per-now()%per,'faceWindow');
  const hand=first('J8'),leaf=hand.approach.slice(-27),twist=motion(hand);
  eq([leaf.reduce((s,r)=>s+r.n,0),hand.span,hand.degrees],[11*per,4*per,75]);
  // Copy only the two controllers and head. The old trip's navigation,
  // seed, session, timing and world-space handle positions are not inputs.
  const rows=finish().rows;
  function pose(q,label){
    send(q.n,label);
    const r=rows.at(-1);
    for(const key of ['left','right','head'])r[key]=structuredClone(q[key]);
    eq([r.left.axes.slice(2),r.right.axes.slice(2),r.right.buttons.some(Boolean)],[[0,0],[0,0],false]);
  }
  for(const [j,q] of leaf.entries())pose(q,['freeEdge',...Array.from({length:24},(_,k)=>'swingLeaf'+(k+1)),
    'releaseLeaf','atLatch'][j]);
  for(const [j,q] of twist.entries())pose(q,j===0?'takeLatch':j<=12?'twistLatch'+j:j===13?'letGoLatch':'settleLatch');
  const a=finish({pace,legs});
  return {...a,last:now(),mode:pace};
}

// Use the shipped meshes for the first two repairs AND the window.
// Leave the loading, real-hand adoption, money ticks and collision code intact.
export async function simulate(api,p){
  return withWindow(api,p,staff);
}
export async function continueNight(api,p){
  return withWindow(api,p,paintings);
}
export async function leaveGallery(api,p){
  return withWindow(api,p,homeward);
}
export async function missLatch(api,p){
  return withWindow(api,p,unlatched);
}
async function withWindow(api,p,replay){
  const props=await mount(api,['phone_handset','window_leaf','window_latch']),window=[];
  const ref=replay({...api,makeFix(o){
    o.scene.add(props);
    const f=api.makeFix(o),{game}=o;
    return {...f,frame(a){
      f.frame(a);
      const k=game.body.state.steps;
      if(k<out)return;
      const state=f.state().pieces.J8,n=game.session.night,j=n.jobs.find(j=>j.code==='J8');
      const signal=game.things.tellLight().tells.find(t=>t.code==='J8');
      eq([state.real,state.adopted,state.told,state.drawn,state.parts.map(t=>t.body)],
        [true,true,true,false,['window_leaf@J8','window_latch@J8']]);
      for(const t of state.parts)assert(api.propBody(t.body).parent===props);
      window.push(structuredClone({k,t:n.t,state,signal,worked:j.prog,fixed:j.fixedAt}));
    }};
  }},p);
  return {...ref,window};
}

export function journey(ref){
  const {plan:p,steps,summary:s,beats,window,events}=ref;
  const {legs,pace}=p.opts;
  eq([s.tape,s.body,s.rules,s.steps,s.calls],[hash(p.rows),hash(steps),hash(beats),steps.length,beats.length]);
  eq([hash(steps.slice(0,out)),hash(beats.filter(b=>b.step<out))],
    ['461bec4dc63b7deabd706274102e918fe534c79d1558c52349586571485a46d8',
     '358c80ae55571695ee30167f3a41b729943717ac84c9ecddc30be54d6980c5f2'],'through H6');
  let metres=0,moving=0;
  const crossings=[],rooms=[];
  for(let k=out+1;k<=s.steps;k++){
    const a=steps[k-2],b=steps[k-1],id=pace+' '+k,leg=legs.find(q=>k>=q.start&&k<=q.last);
    eq(b.slice(4,9),[leg?.speed??'still','free',-1,false,false],id);
    const d=point(b.slice(0,2),a);
    if(!leg){eq(d,0,id);continue;}
    const {i,sign,speed}=leg,stride=rules.player[speed]/hz;
    close(d,stride,id+' length',1e-9);
    close(b[i]-a[i],sign*stride,id+' axis',1e-9);
    close(b[2],Math.PI,id+' heading',2e-7);
    moving++;metres+=d;
    const gate=passage[crossings.length];
    if(!gate||!i||a[1]>=gate.y||b[1]<gate.y)continue;
    const x=a[0]+(b[0]-a[0])*(gate.y-a[1])/(b[1]-a[1]);
    assert(Math.abs(x-gate.x)+rules.hand.body<gate.w/2,gate.code);
    crossings.push([gate.code,k,x-gate.x]);
  }
  const later=beats.filter(b=>b.step>=out-1);
  for(const b of later){
    const room=site(b.guardNode);
    if(room!==rooms.at(-1)?.[1])rooms.push([b.t,room]);
  }
  eq(rooms.map(q=>q[1]),['staff','corridor','antiq','paintings'].slice(0,rooms.length));
  const last=steps.at(-1).slice(0,2);
  if(s.steps>=p.labels.faceWindow){
    eq(crossings.length,3);
    close(point(last,[job.x,job.y]),0,'actual stand',1e-5);
  }
  const paid=window.filter((q,j)=>q.worked>0&&q.worked!==window[j-1]?.worked);
  return {pace,packets:ref.frames.length+2,steps:s.steps,t:s.t,calls:s.calls,metres,moving,rooms,crossings,last,
    at:p.labels.faceWindow,events:events.filter(e=>e.step>=out),caught:s.result?.caughtBy??null,
    during:s.result?.catchWhile??null,paid:paid.map(q=>[q.k,q.t,q.worked]),fixed:window.at(-1).fixed,
    signal:window.at(-1).signal,body:s.body,rules:s.rules,tape:s.tape};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const speed of process.argv.length>2?process.argv.slice(2):speeds){
    const ref=await simulate(api,trip(speed));
    console.log('Gallery',JSON.stringify(journey(ref)));
    console.log('Start',ref.beats.find(b=>b.step===out-1).actors.map(a=>[a.id,a.at,a.mode,a.direct]));
    console.log('Window',JSON.stringify(ref.window.filter(q=>q.k>=ref.plan.labels.faceWindow)
      .map(q=>[q.k,q.t,q.state.turn,q.state.use,q.worked,...q.state.parts.map(t=>[t.held,t.value,t.turned])])));
  }
}
