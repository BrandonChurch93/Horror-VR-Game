// R582. From the recorder to the middle office locker. Fixed input only.
// Reuse R581 from its FIRST title button, never a saved world or pose.
// node tools/lib/vigil-xr-route.mjs [locker short stay]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {itinerary as office,eye,seed} from './return-xr-route.mjs';
import {engine} from './dock-throw-replay.mjs';
import {shift} from './tree-xr-device.mjs';
import {hz,per,dt,hash,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {play} from './vigil-xr-play.mjs';
export {eye,seed,play};
export const visits=['locker','stay'],modes=['locker','short','stay'];
export const prefix='1434016f7d9b34a13c5614921c0b3e82d7047f4a71a84d212a58ae802b13df2a';
export const afterDawn=[60,90,120,180,240,300,360,389,390,450];
const eq=assert.deepEqual,f=x=>Math.fround(x)||0;
const H=map.hides.find(o=>o.code==='H22'),W=XR.way;
const grip=JSON.parse(read('data/rooms.json')).office.own_things.find(o=>o.code===H.code).grip;
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export function itinerary(mode){
  assert(modes.includes(mode));
  const p=office('wait'),{rows,timeline,labels:L,after}=p,rest=rows.at(-1),cut=rows.length;
  let k=L['after-j11'];
  eq([p.commands,hash(rows),cut,k,hz,per,dt,seed],[prefix,prefix,1069,36388,60,15,.25,19]);
  eq([H.x,H.y,H.ex,H.ey,H.kind,grip,W.grip,W.pull,W.aside],
    [21.2,39.5,21.2,38.7,'shut',[21.38,1.02,39.15],.14,.2,.18]);
  eq([rest.left.rot,rest.left.buttons,rest.right.buttons,XR.turn.smooth,XR.stick.walkAt,rules.player.sneak],
    [[0,0,0,1],Array(7).fill(0),Array(7).fill(0),90,.7,1]);
  const off=shift('left'),home=rest.left.pos.map((x,i)=>x+off[i]);
  function send(n,label='',{at,hold=false,tilt=0,move=0,turn=0,look=0}={}){
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!Object.hasOwn(L,label)),label+' '+n);
    do{
      const a=structuredClone(rest);a.n=Math.min(hz,n);
      a.left.axes[3]=move;a.right.axes[2]=turn;
      a.left.buttons[1]=+hold;
      if(at)a.left.pos=at.map((x,i)=>f(x-off[i]));
      const q=tilt*Math.PI/360;
      assert(!look||!tilt);
      const angle=look*Math.PI/360;
      a.head.splice(3,4,f(Math.sin(q)),f(Math.sin(angle)),0,f(Math.cos(q||angle)));
      k+=a.n;n-=a.n;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push(a);
    }while(n);
    if(label)L[label]=k;
  }
  if(mode==='stay'){
    const stationary=office('stay');
    eq(stationary.rows.slice(0,cut),rows);
    // The old control is intentionally NOT rebatched. A fixed 60-step
    // update can end after the first lunge step. Report that gap.
    const samples=[1,19,64,69,70,71,72],marks=samples.map(i=>k+i*hz);
    eq(stationary.timeline.filter(q=>marks.includes(q.k)).map(q=>q.k),marks);
    return {...stationary,cut,payload:{...stationary.payload,marks,afterDawn}};
  }
  // Start facing north. Sneak backwards clear of the recorder, then west,
  // then south. Two smooth left turns on the right stick.
  const turn=label=>{
    for(let j=1;j<=6;j++)send(10,j===3?label+'-half':j===6?label:'',{turn:-1,tilt:-8});
  };
  send(hz,'back-from-rack',{move:.5,tilt:-8});
  turn('across-office');
  for(const label of ['by-shelf','past-chair','past-desk','locker-side'])send(hz,label,{move:-.5,tilt:-8});
  send(4,'opposite-locker',{move:-.5,tilt:-8});
  turn('see-locker');
  send(hz/2,'offer-locker',{move:-.5,tilt:-18});
  send(hz/2,'at-locker',{move:-.5,tilt:-28});
  send(1,'stand-locker',{tilt:-32});
  // Grip centre (not ray origin) along a circle, expressed in the
  // controller's local frame at the planned stop, facing south.
  const x=25.3-244/hz,z=37.45-44/hz+2,w=2*W.aside;
  const reach=d=>[x-grip[0]+w-Math.sqrt(w*w-d*d),grip[1],z-grip[2]+d];
  const handle=reach(0),miss=handle.map((q,i)=>i===0?q-.141:q);
  for(let j=1;j<=6;j++)send(4,j===6?'outside-grip':'',{at:mix(home,miss,j/6),tilt:-32-3*j});
  const hold=(n,label,at,held=true)=>send(n,label,{at,hold:held,tilt:-50});
  hold(1,'miss-locker',miss);
  for(let j=1;j<=4;j++)hold(3,j===4?'arrive-closed':'',mix(miss,handle,j/4));
  hold(6,'open-again',handle,false);
  hold(1,'take-locker',handle);
  hold(6,'pull-50',reach(.05));hold(6,'pull-100',reach(.1));
  hold(6,'pull-150',reach(.15));hold(6,'pull-199',reach(.199));
  hold(per-k%per+3,'wait-short',reach(.199));
  const depth=mode==='short'?.199:.201;
  hold(1,'pull-last',reach(depth));hold(2,'keep-last',reach(depth));
  hold(1,'release-locker',reach(depth),false);
  // The hand returns home before the camera looks out. Do not help the
  // body in, turn the actor, or restart the world on either branch.
  hold(per-k%per,'before-entry',reach(.199),false);
  hold(1,'entry-start',reach(.199),false);
  for(let j=1;j<=6;j++)send(5,j===6?'entry-mid':'',{at:mix(reach(.199),home,j/6),tilt:-50*(1-j/6)});
  send(41,'entry-end');send(3,'end-hold');send(1,'behind-slat');send(19,'look-out');
  // The control run puts the nearest quarter-second sample to the
  // right, at 685.5 s. Look across the stationary opening and back;
  // neither a head turn nor a standing patrol is a visibility pass.
  for(const t of [626.5,630,645,660,670,674,675,677.25,679.25,680,684.5,684.75,685,685.25,685.5,685.75,686,686.25,686.5,690,700,710]){
    const look=-80*Math.max(0,1-Math.abs(t-685.5));
    send(t*hz+1-k,'watch-'+t*4,{look});
  }
  send(rules.night*hz-per-k,'last-look');
  send(per+1,'dawn-check');
  eq([k,hash(rows.slice(0,cut))],[rules.night*hz+1,prefix]);
  const names=['back-from-rack','across-office','past-chair','opposite-locker','see-locker-half','see-locker',
    'offer-locker','stand-locker','miss-locker','arrive-closed','open-again','take-locker','pull-100','wait-short',
    'pull-last','release-locker','entry-start','entry-mid','entry-end','look-out',
    'watch-2506','watch-2640','watch-2696','watch-2709','watch-2717','watch-2740','watch-2742','watch-2746','last-look'];
  const marks=names.map(l=>L[l]);
  eq(timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
  return {...p,cut,mode,commands:hash(rows),payload:{rows,marks,after,eye,handsAndFloor:true,afterDawn}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const mode of process.argv.length>2?process.argv.slice(2):modes){
    const p=itinerary(mode),v=await play(api,p);
    const {frames,summary:s,beats,steps,creatures,events,watch}=v;
    console.log(mode,p.rows.length,p.commands,s.steps,s.t,s.body,s.rules,JSON.stringify(v.publicResult));
    console.log('prefix',hash(steps.slice(0,36388)),hash(creatures.slice(0,2426)),hash(beats.slice(0,2426)),beats.length);
    console.log('events',JSON.stringify(events.filter(e=>e.t>606.25)));
    console.log('use',JSON.stringify(s.changes.slice(-3)),s.uses.filter(a=>a[0]>36388),s.offer);
    for(const j of [0,1,2]){
      const group=watch.map(a=>[a.t,...a.seen[j]]);
      console.log('nearest',j,group.sort((a,b)=>a[3]-b[3])[0],group.filter(q=>q[1]).length,'seen');
    }
    for(const a of frames)if(a.i>=p.cut&&a.label){
      const {k,t,label,x,z,phase,pace,focus,cur,pulses,near}=a;
      console.log(label,k,t,+x.toFixed(5),+z.toFixed(5),phase,pace,focus,cur?.d,near,cur?.held,pulses);
    }
  }
}
