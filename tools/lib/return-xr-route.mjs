// R581. A fixed set of controller gestures after the R580 sentry-box visit.
// Rush and wait differ ONLY by resting inside H11. Contact stops playback;
// the rest of the tape stays available to prove the same path was requested.
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {Euler,Quaternion} from 'three';
import {itinerary as sentry,eye,seed} from './sentry-xr-route.mjs';
import {run} from './sentry-xr-play.mjs';
import {engine} from './dock-throw-replay.mjs';
import {shift} from './tree-xr-device.mjs';
import {mount} from './tree-xr-armour.mjs';
import {hz,per,dt,hash,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

export {eye,seed};
export const visits=['rush','wait'],modes=[...visits,'short','beam','sooner','stay'];
export const prefix='111450f1cacaf1847b8a64d0dd8048fa78fb945325269be33328a23bd2179313';
const eq=assert.deepEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
const H=map.hides.find(o=>o.code==='H11'),W=XR.way.inside;
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export function itinerary(mode){
  assert(modes.includes(mode));
  const wait=mode==='sooner'?24:['wait','short','stay'].includes(mode)?36:0;
  const p=sentry('dash'),{rows,timeline,labels:L,after}=p,rest=rows.at(-1),cut=rows.length;
  let k=L['last-h11'];
  eq([p.commands,hash(rows),cut,k,hz,per,dt,seed],[prefix,prefix,914,32521,60,15,.25,19]);
  eq([H.x,H.y,H.ex,H.ey,H.kind,W.push,W.aside,W.far,W.under],[.9,13.9,.9,15.05,'shut',.15,.15,.35,.30]);
  eq([rest.left.rot,rest.left.buttons,rest.right.buttons,XR.turn.smooth,XR.stick.walkAt],
    [[0,0,0,1],Array(7).fill(0),Array(7).fill(0),90,.7]);
  const off=shift('left'),home=rest.left.pos.map((x,i)=>x+off[i]);
  function send(n,label='',{at,hold,tilt=0,axes=[0,0],turn=0,click,tablet,camera,torch}={}){
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!Object.hasOwn(L,label)),label+' '+n);
    do{
      const a=structuredClone(rest);a.n=Math.min(hz,n);
      a.left.axes.splice(2,2,...axes.map(f));a.right.axes[2]=f(turn);
      a.left.buttons[1]=+!!hold;a.left.buttons[3]=+!!click;
      a.left.buttons[4]=+!!tablet;a.left.buttons[5]=+!!camera;
      a.right.buttons[0]=+!!torch;
      if(at)a.left.pos=at.map((x,i)=>f(x-off[i]));
      a.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(tilt*rad,0,0,'YXZ')).toArray().map(f));
      k+=a.n;n-=a.n;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push(a);
    }while(n);
    if(label)L[label]=k;
  }
  if(wait)send(wait*hz,'wait-box');
  // Stand at the actual interior handle. Try just short, hold over a
  // rules boundary, then press through. Do not use a trigger fallback.
  const reach=d=>[-W.aside,rules.hand.eye-W.under,-W.far-d];
  for(let j=1;j<=6;j++)send(4,j===6?'reach-out':'',{at:mix(home,reach(0),j/6),tilt:-40*j/6});
  const ease=(n,d,label,hold=true)=>send(n,label,{at:reach(d),hold,tilt:-40});
  ease(1,0,'grip-out');ease(6,.05,'push-one');ease(6,.1,'push-two');ease(6,.149,'push-short');
  ease(per-k%per+3,.149,'hold-short');ease(1,.151,'push-away');ease(2,.151,'open-out');ease(1,.151,'let-go-out',false);
  ease(per-k%per,0,'leave-last',false);ease(1,0,'leave-start',false);
  for(let j=1;j<=6;j++)send(4,j===6?'leave-mid':'',{at:mix(reach(0),home,j/6),tilt:-40*(1-j/6)});
  send(20,'leave-end');send(1,'leave-free');send(per,'outside-box');
  // Distances in 1/60 m. Split the identical run at the warning,
  // before contact and on contact. The head looks up, hands stay down.
  let moving=false;
  const go=(length,x,y,label,tilt=-8)=>{
    const axes=[x,y],n=length/rules.player.run;
    if(!moving)send(1,label+'-start',{axes,tilt,click:true,torch:mode==='beam'});
    send(n-Number(!moving),label,{axes,tilt});moving=true;
  };
  const turn=label=>{
    for(let j=1;j<=6;j++)send(10,j===3?label+'-half':j===6?label:'',{turn:-1,tilt:-8});
    moving=false;
  };
  go(72,-1,0,'side-box');
  for(const [n,label,up] of [[12,'warning-box',3],[15,'see-statue',7],[15,'nearer',11],[12,'west-suits',14],
    [3,'last-rule',17],[10,'lift-eyes',27],[4,'last-stride',32],[1,'crossing-box',33],[12,'look-down',12],[15,'by-cannon',-8]]){
    send(n,label,{axes:[0,-1],tilt:up});
  }
  eq([L['warning-box'],L['last-rule'],L['last-stride'],L['crossing-box'],L['by-cannon']].map(x=>x-wait*hz),
    [32671,32716,32730,32731,32758]);
  go(180,0,-1,'niche');go(216,0,-1,'far-case');
  go(192,-1,0,'end-case');go(192,-1,0,'armour-arch');
  go(156,0,-1,'enter-court');go(180,0,-1,'by-casts');go(156,0,-1,'past-statue');
  turn('face-east');
  go(156,0,-1,'past-plinth');go(204,0,-1,'below-bust');go(192,0,-1,'far-wall');
  go(60,1,0,'line-office');go(180,0,-1,'inside-door');go(120,0,-1,'by-desk');go(156,0,-1,'end-desk');
  turn('look-north');
  go(44,0,-1,'approach-restart');send(1,'stop-restart',{tilt:-12});
  // Left index fingertip relative to the unpressed switch, not the
  // spring-loaded face. Eight seconds of input, no progression command.
  const point=d=>[.1,1.25,36.2-(37.45-44/hz)-d].map((x,i)=>x-XR.fix.tipGlove[i]);
  const hover=point(-.030);
  for(let j=1;j<=6;j++)send(5,j===6?'hover-j11':'',{at:mix(home,hover,j/6),tilt:-12-20*j/6});
  send(per,'short-j11',{at:point(.005),tilt:-32});
  for(let j=1;j<=32;j++)send(per,'work-j11-'+j,{at:point(mode==='short'?.005:.008),tilt:-32});
  send(per,'release-j11',{at:hover,tilt:-32});
  for(let j=1;j<=6;j++)send(5,j===6?'lower-j11':'',{at:mix(hover,home,j/6),tilt:-32*(1-j/6)});
  send(1,'screen-j11',{tablet:true});send(hz,'check-court');send(1,'switch-j11',{camera:true});
  send(hz,'check-next');send(1,'close-j11',{tablet:true});send(hz,'after-j11');
  // No new decision after the second feed. Keep the last pose, including
  // the lowered tablet, for the remainder of the night or until caught.
  if(mode==='stay')send(hz*rules.night+1-k,'office-watch');
  eq(hash(rows.slice(0,cut)),prefix);
  const names=mode==='rush'?['grip-out','hold-short','push-away','leave-mid','outside-box','side-box',
    'warning-box','see-statue','nearer','west-suits','last-rule','lift-eyes','last-stride']:
    ['wait-box','grip-out','hold-short','push-away','leave-mid','outside-box','warning-box','last-stride',
      'by-cannon','armour-arch','enter-court','face-east','below-bust','inside-door','end-desk','look-north',
      'stop-restart','short-j11','work-j11-1','work-j11-16','work-j11-31','work-j11-32','release-j11',
      'lower-j11','check-court','check-next','after-j11'];
  const marks=names.filter(l=>L[l]).map(l=>L[l]);
  eq(timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
  const commands=hash(rows);
  return {...p,cut,mode,wait,commands,late:!['wait','short'].includes(mode),
    payload:{rows,marks,after,eye,handsAndFloor:true}};
}
export async function play(api,p){
  const group=await mount(api,['climate_reset','climate_dial','recorder_restart','recorder_lamp']);
  const panel=[],seen=[];
  const ref=run({...api,makeFix(args){
    args.scene.add(group);const fix=api.makeFix(args),{game}=args;let hooked=false;
    return {...fix,frame(o){
      fix.frame(o);
      const n=game.session.night,k=game.body.state.steps;
      if(!hooked){
        hooked=true;
        game.session.onStep(()=>{
          if(n.t<542)return;
          const [s,l,h]=n.C;
          seen.push({t:n.t,lit:s.lit,sees:s.sees,statue:s.mode,lamp:l.mode,listener:h.mode,range:s.dP,at:n.posOf(s),blind:n.F.nocam});
        });
      }
      if(k<p.labels['end-desk'])return;
      const a=fix.state(),b=a.pieces.J11,j=n.jobs.find(j=>j.code==='J11');
      panel.push({k,t:n.t,tip:a.hand?.tip,value:b.parts[0].value,depth:b.parts[0].fromRest,pressed:b.pressed,use:b.use,worked:j.prog,blind:!!n.F.nocam,broken:b.broken,real:b.real,drawn:b.drawn,signal:game.things.tellLight().tells.find(q=>q.code==='J11').set});
    }};
  }},p);
  return {...ref,panel,seen};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const mode of process.argv.length>2?process.argv.slice(2):modes){
    const p=itinerary(mode),v=await play(api,p);
    const {frames,summary:s,beats,steps,creatures,panel,events}=v;
    console.log(mode,p.rows.length,p.commands,s.steps,s.t,s.body,s.result?.caughtBy,s.result?.catchWhile);
    console.log('prefix',hash(steps.slice(0,32521)),hash(creatures.slice(0,2169)),beats.length);
    console.log('events',JSON.stringify(events.filter(e=>e.t>542)));
    console.log('actions',JSON.stringify(s.changes.slice(-3)),s.uses.filter(a=>a[0]>32521).length);
    console.log('last',JSON.stringify(beats.at(-1).jobs),JSON.stringify(panel.at(-1)));
    for(const a of frames)if(p.payload.marks.includes(a.k)){
      const {k,t,label,x,z,phase,pace,focus,cur,pulses,cam,prompt}=a;
      console.log(label,k,t,x,z,phase,pace,focus,cur?.d,pulses,cam,prompt);
    }
  }
}
