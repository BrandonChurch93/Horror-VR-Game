// T9, "Between two". A fixed recording of controller poses and buttons,
// not a player position track. Start at the title. Nothing reads an actor,
// a game state or a picture to steer. Node rehearsal, not a film take.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {tape} from './court-crate.mjs';
import {map,hz,rules,hash} from './listener-walk.mjs';
import {cover,route} from './trolley-pass.mjs';
import {runBetween,markPackets} from './trolley-pass-play.mjs';
import {engine} from './dock-throw-replay.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,rad=Math.PI/180,seed=425;
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const door=k=>map.doors.find(d=>d.code===k);
const approach=[['a',28.2,37.4],['b',28.2,32],['c',29.2,30.2],['e',29.2,29.6],
  ['g',26,23.8],['h',26,19],['waitAtDoor',30,14.6]];
export const takes={
  west:{go:279,lit:true},late:{go:281,lit:true},
  dark:{go:279,lit:false},shelter:{go:277,lit:false,hide:true},
  shoulder:{go:279,lit:true,glance:true},
  early:{go:276.25,lit:false,hide:true},edge:{go:276.5,lit:false,hide:true}
};

// The extra packet boundaries for a shoulder check must not, by
// themselves, change the ordinary forward run.
export function plan(name,split=false){
  assert(Object.hasOwn(takes,name));
  assert(!split||name==='west');
  const {go,lit,hide=false,glance=false}=takes[name],{send,to,pull,...p}=tape(seed);
  const from=door('D20'),atDoor=door('D11'),start=map.start;
  eq([atDoor.x,atDoor.y,atDoor.a,atDoor.b],[30,13,'hall','corridor']);
  eq([hz,XR.turn.smooth,rules.player.walk,rules.player.run],[60,90,2,4]);
  const speed=rules.player.walk/hz,turn=rad*XR.turn.smooth/hz;
  let yaw=Math.atan2(start.x-from.x,start.y-from.y),x=start.x,z=start.y;
  const places={};
  function face(want,label){
    const by=wrap(want-yaw);
    // A remainder smaller than the first valid stick increment cannot
    // be sent in one step. Keep the current angle, don't rotate by fiat.
    if(Math.abs(by)<=turn*XR.stick.dead)return;
    const n=Math.ceil(Math.abs(by)/turn),stick=Math.fround(-by/(n*turn));
    assert(Math.abs(stick)>XR.stick.dead&&Math.abs(stick)<=1,label);
    send(n,label,{stick});send(1);yaw-=n*stick*turn;
  }
  function walk(label,tx,tz){
    const n=Math.round(Math.hypot(tx-x,tz-z)/speed);
    face(Math.atan2(x-tx,z-tz),label+'-turn');
    send(n,label,{axes:[0,-1]});
    x-=n*speed*Math.sin(yaw);z-=n*speed*Math.cos(yaw);
    places[label]=[x,z,yaw];
  }
  to(250*hz,'waits');
  for(const mark of approach)walk(...mark);
  face(0,'north');
  to(go*hz,'go');
  if(!hide){
    // Finish the walk through D11 looking west. While the right stick
    // turns, the left swings from forward to right. Let the real dead
    // zone act on both components. Do not correct the resulting steps.
    const n=Math.round((z-11.5)/speed),length=Math.round(Math.PI/2/turn);
    assert(n>length);
    send(n-length,'threshold',{axes:[0,-1]});
    for(let i=1;i<=length;i++){
      const a=i*turn;
      send(1,i===length?'west':i===length/2?'corner':'',
        {axes:[Math.sin(a),-Math.cos(a)],stick:-1});
    }
    send(1,'sprint',{axes:[0,-1],trigger:lit,click:true});
    if(glance||split){
      // Voluntary right shoulder check. Counter-steer on the left
      // stick while keeping the flashlight hand aimed down the lane.
      // Don't override the player's rig, clamp the path to the old
      // line, move an actor or bypass the real controller dead zone.
      const ease=x=>x*x*(3-2*x),begin=18,span=72,hold=36,end=begin+span*2+hold;
      for(let k=2;k<=4*hz;k++){
        const a=ease(Math.max(0,Math.min(1,(k-begin)/span,(end-k)/span)));
        const angle=glance?-150*a:0;
        const label=({18:'lookStart',90:'lookBack',126:'lookLast',198:'lookEnd'})[k];
        send(1,label??(k%hz?'':'run'+k/hz),{
          axes:[Math.sin(angle*rad),-Math.cos(angle*rad)],glance:angle,pitch:glance?-8*a:0
        });
      }
      for(let i=5;i<=7;i++)send(hz,'run'+i,{axes:[0,-1]});
    }else{
      send(hz-1,'run1',{axes:[0,-1]});
      for(let i=2;i<=7;i++)send(hz,'run'+i,{axes:[0,-1]});
    }
  }else{
    // Immediately shelter instead of clicking the stick. Reuse the
    // measured H9 crouch and left grip, not the desktop use command.
    for(const m of [['i',30,13.2],['j',30,12.6],['m',30.6,12.2],
      ['n',32.2,11.6],['stand',32.3,11.55]])walk(...m);
    const h=map.hides.find(a=>a.code===cover);
    face(Math.atan2(x-h.x,z-h.y),'align');
    const ref=route({seed}),first=ref.timeline.findIndex(r=>r.label==='reach')-5;
    assert(Math.hypot(x-ref.stand[0],z-ref.stand[1])<.03);
    assert(Math.abs(wrap(yaw-ref.look))<.03);
    for(const r of ref.timeline.slice(first)){
      const u=ref.rows[r.i];
      send(u.n,r.label);
      p.rows[p.rows.length-1]=structuredClone(u);
      if(r.label==='inside')break;
    }
    const low=p.rows.at(-1);
    while(p.timeline.at(-1).k<310*hz){
      const n=Math.min(hz,310*hz-p.timeline.at(-1).k);
      send(n,p.timeline.at(-1).k+n===310*hz?'end':'');
      p.rows[p.rows.length-1]={...structuredClone(low),n};
    }
  }
  return {...p,name,cover,places,commands:hash(p.rows),slide:p.labels.take,
    opts:{go,lit,hide,leave:p.labels.waits-2,until:p.timeline.at(-1).k}};
}

// Delay only the last neutral hold at D11, shortening the low idle
// at the end by the same number of body steps. Keep the whole gesture,
// even for the open-hand control. No directives are sent to the night.
export function trolleyAt(offset,grip=true){
  assert(Number.isInteger(offset)&&offset>=0&&offset<=15);
  assert.equal(typeof grip,'boolean');
  const p=plan('early'),i=p.timeline.findIndex(q=>q.label==='go');
  const a=p.rows[i],z=p.rows.at(-1);
  eq({...a,n:hz},p.rows[i-1]);eq({...z,n:hz},p.rows.at(-2));
  assert(a.n+offset<=hz&&z.n>offset);
  a.n+=offset;z.n-=offset;
  for(const q of p.timeline.slice(i,-1)){
    q.k+=offset;
    if(q.label)p.labels[q.label]=q.k;
  }
  p.opts.go=p.labels.go/hz;p.slide=p.labels.take;
  const closed=p.rows.filter(q=>q.left.buttons[1]);
  eq(closed.length,2);
  if(!grip)for(const q of closed)q.left.buttons[1]=0;
  p.commands=hash(p.rows);
  return p;
}

// The adjacent departures get paired displays at the two footstep
// checks and just before contact. Stop BEFORE the hide callback,
// then leave the source's first hidden display where it was.
export function neighbours(offset,grip=true){
  assert(offset===4||offset===5);
  const p=trolleyAt(offset,grip),L=p.labels;
  const marks=[L.go,16771,16786,L.reach,L.take,L.held,L.let,16846,16906,
    16920,L.inside,16935,16936];
  if(offset===4)marks.push(L.inside+16,L.inside+17,17236,17536,L.end);
  const framed=markPackets(p,[...new Set(marks)].sort((a,b)=>a-b));
  return {...framed,original:p.commands,offset,grip,contact:offset===5?16936:null};
}

// Candidate XR picture boundaries. They come from the checked night,
// not an actor query during play. Index 1 is the first body step after
// the title. A rule event at t seconds is read by step 60*t+1.
export function samples(name){
  const p=plan(name),L=p.labels,step=t=>Math.round(t*hz)+1;
  const hit={west:284.75,late:285.25,dark:285.75,shoulder:285,edge:282.25,shelter:282.5}[name];
  const marks=[L.go];
  if(p.opts.hide){
    marks.push(L.stand,L.reach,L.take,L.held,L.let,L.take+6);
    if(name==='early'){
      // Don't make a new display at the hide tick. That would turn the
      // existing exit-facing rig five steps sooner than the source.
      marks.push(L.take+80,L.inside,L.inside+16,L.inside+17,
        step(287),step(287.25),step(287.5),step(292.25),L.end);
    }
  }else{
    const [listener,lamp]={
      west:[280.5,281.5],late:[281.25,283.25],dark:[280.5,285.25],shoulder:[280.5,282.5]
    }[name];
    marks.push(L.threshold,L.corner,L.west,L.sprint,step(listener),step(lamp));
    if(name==='shoulder')marks.push(L.lookStart,L.lookBack,L.lookLast,L.lookEnd);
  }
  if(hit!==undefined){
    const end=step(hit);
    marks.push(end-15,end-6,end-1,end);
  }
  const sorted=[...new Set(marks)].sort((a,b)=>a-b);
  const sampled=markPackets(p,sorted);
  return {...sampled,original:p.commands,contact:hit===undefined?null:step(hit)};
}

export function readout(v){
  const {plan:p,summary:s,steps,beats,events,frames}=v;
  const between=beats.filter(b=>{
    const [,m,l]=b.actors,[x]=b.guard;
    const lane=a=>a[1]>=10&&a[1]<13;
    return m.awake&&l.awake&&m.mode==='chase'&&l.mode==='hunt'&&
      lane(b.guard)&&lane(m.at)&&lane(l.at)&&m.at[0]<x&&x<l.at[0]&&b.phase==='free';
  });
  const key=b=>[b.t,b.guard,...b.actors.slice(1).map(a=>[a.id,a.mode,a.at,a.path])];
  return {name:p.name,commands:p.commands,rows:p.rows.length,steps:steps.length,
    post:frames.find(f=>f.label==='go'),end:[s.t,s.result?.caughtBy??null,s.result?.reason??null],
    uses:s.uses,changes:s.changes,body:s.body,rules:s.rules,callbacks:beats.length,
    story:events.filter(e=>['hunt','giveup','caught','hide','found','chase','unhide'].includes(e.type)),
    between:between.map(key),last:steps.at(-1),final:frames.at(-1).label};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const {api}=await engine();
  for(const name of Object.keys(takes)){
    const p=plan(name),v=runBetween(api,p);
    console.log('Between',JSON.stringify(readout(v)));
  }
}
