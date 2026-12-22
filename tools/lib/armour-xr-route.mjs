// R579. Keep the whole surviving approach to the trolley. Only
// controller packets follow; no restart, world input or time jump.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {itinerary as trolley,seed,eye} from './trolley-xr-route.mjs';
import {engine} from './dock-throw-replay.mjs';
import {onwardToPanel,mount} from './tree-xr-armour.mjs';
import {run} from './trolley-xr-play.mjs';
import {shift} from './tree-xr-device.mjs';
import {hz,per,dt,hash,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

export {seed,eye};
export const modes=['run','walk','sneak','pass','glance'];
export const visits=['glance','pass'];
export const prefix='7aa6f7bf671f340fb1abd3173dca4e38dd413abab8e09b46f907f9dc6f3a3b83';
const eq=assert.deepEqual,deg=Math.PI/180,f=x=>Math.fround(x)||0;
const H=map.hides.find(o=>o.code==='H9'),W=XR.way.inside;
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export const keys=['1','5','9','enter'].map(s=>'reset_key_'+s);
export function itinerary(mode){
  assert(modes.includes(mode));
  const p=trolley('quiet'),{rows,timeline,labels:L,after}=p,rest=rows.at(-1),cut=rows.length;
  let k=L['ready-out'];
  eq([p.commands,hash(rows),cut,k,hz,per,dt,seed],[prefix,prefix,501,17192,60,15,.25,19]);
  eq([H.x,H.y,H.ex,H.ey,H.look,H.kind,XR.way.grip,rules.hand.eye,rules.player.hideExit],
    [32.3,10.55,32.3,11.4,[24.3,11.5],'under',.14,1.62,.8]);
  eq([rest.left.rot,rest.left.buttons,rest.right.buttons,XR.turn.smooth,XR.stick.walkAt,XR.fix.in],
    [[0,0,0,1],Array(7).fill(0),Array(7).fill(0),90,.7,.006]);
  const off=shift('left'),hand=rest.left.pos.map((x,i)=>x+off[i]);
  const grip=[-W.aside,rules.hand.eye-W.under,-W.far],miss=[grip[0]-.16,...grip.slice(1)];
  function send(n,label='',{at,hold,tilt=0,look=0,axes=[0,0],turn=0,click,crouch,tablet,pose}={}){
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!Object.hasOwn(L,label)),label);
    do{
      const a=structuredClone(pose??rest);a.n=Math.min(hz,n);
      if(!pose){
        a.left.axes.splice(2,2,...axes.map(f));a.right.axes[2]=f(turn);
        a.left.buttons[1]=+!!hold;a.left.buttons[3]=+!!click;a.right.buttons[3]=+!!crouch;
        a.left.buttons[4]=+!!tablet;
        if(at)a.left.pos=at.map((x,i)=>f(x-off[i]));
        a.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(tilt*deg,look*deg,0,'YXZ')).toArray().map(f));
      }
      k+=a.n;n-=a.n;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push(a);
    }while(n);
    if(label)L[label]=k;
  }
  const pass=mode==='pass',glance=mode==='glance';
  if(pass)send(18*hz,'wait-h9');
  // In the lower hiding pose the rig moves with the guard. Its
  // 0.62 m offset cancels the change in eye height at this grip.
  for(let j=1;j<=6;j++)send(3,j===6?'exit-edge':'',{at:mix(hand,miss,j/6),tilt:-40*j/6});
  send(1,'exit-miss',{at:miss,hold:true,tilt:-40});
  for(let j=1;j<=4;j++)send(2,j===4?'exit-held':'',{at:mix(miss,grip,j/4),hold:true,tilt:-40});
  send(2,'exit-open',{at:grip,tilt:-40});
  send(1,'exit-grip',{at:grip,hold:true,tilt:-40});
  send(2,'exit-spent',{at:grip,hold:true,tilt:-40});
  send(1,'exit-release',{at:grip,tilt:-40});
  send(per-k%per,'exit-last',{at:grip,tilt:-40});
  send(1,'exit-start',{at:grip,tilt:-40});
  for(let j=1;j<=6;j++)send(4,j===6?'exit-mid':'',{at:mix(grip,hand,j/6),tilt:-40*(1-j/6)});
  send(20,'exit-end');send(1,'exit-free');send(per,'outside-h9');
  // Stand using a new stick click. Correct the angle of the opening
  // with a partial right turn before moving along the corridor.
  const rate=Math.atan2(H.look[1]-H.y,H.x-H.look[0])/deg*hz/(6*XR.turn.smooth);
  assert(rate>XR.stick.dead&&rate<=1);
  send(1,'rise',{crouch:true,turn:rate});send(5,'line-west',{turn:rate});send(12,'level');
  const pace=pass?'walk':glance?'run':mode;
  const go=(length,x,y,label,begin=false,fast=false)=>{
    const style=fast?'run':pace,speed=rules.player[style],lean=style==='sneak'?.5:1;
    const axes=[x*lean,y*lean],n=length/speed;
    if(begin)send(1,label+'-start',{axes,tilt:-9,click:style==='run'});
    send(n-Number(begin),label,{axes,tilt:-9});
  };
  const turn=(name,sign)=>{
    for(let j=1;j<=6;j++)send(10,j===3?name+'-half':j===6?name:'',{turn:sign,tilt:-9});
  };
  // Lengths in 60ths of a metre. Centre the stick to end each run.
  // Pass the north door D10 and take the lane between cannon and horse.
  go(396,0,-1,'chairs-west',true);go(612,0,-1,'cart-west');go(420,0,-1,'north-door');
  if(glance){
    // Look back over the left shoulder as the stick turns. Same stop,
    // steps and patrols as run; no change to the forward torch aim.
    for(let j=1;j<=4;j++)send(10,'glance-'+j,{turn:-1,look:j*22.5,tilt:-9-j*6});
    send(4,'last-glance',{turn:-1,look:90,tilt:-33});
    send(1,'glance-next',{turn:-1,look:90,tilt:-33});
    send(15,'look-armour',{turn:-1,tilt:-9});
  }else turn('look-armour',-1);
  go(132,0,-1,'d10',true);go(pass?264:288,0,-1,'knight-front');go(156,1,0,'cannon-lane');
  if(pass){
    // Stop 40 cm earlier and look down the gap before starting the
    // last run. The guard waits in real packets, not a clock edit.
    send(329*hz+1-k,'cannon-watch');
    for(let j=1;j<=8;j++)send(per,'sentry-'+j);
    send(334*hz+1-k,'sentry-away');
  }
  go(pass?312:288,0,-1,'cannon-past',pass,pass);send(1,'brake');send(9,'clear-horse',{axes:[0,-.5]});
  turn('look-keys',1);go(288,0,-1,'sensor-near',true,pass);
  send(1,'slow-stop');send(9,'sensor-stop',{axes:[0,-.5]});
  // Reuse just the tracked open-hand motions of R562. Match their
  // sub-tick alignment while standing still; never copy its world.
  const ref=onwardToPanel('keys'),a=ref.labels['face-fault'],b=ref.labels['hand-clear'];
  const gestures=ref.timeline.filter(t=>t.k>a&&t.k<=b);
  eq([gestures.length,ref.commands],[49,'7a0850aba983a17103bf1bd75a0d8c7564ce8d7dc2a3591137a83972d14046ca']);
  send(per+(a-k)%per,'at-keys');
  for(const {i,label} of gestures){
    const q=ref.rows[i];
    for(const c of [q.left,q.right])eq([c.axes.slice(2),c.buttons],[[0,0],Array(7).fill(0)]);
    send(q.n,label,{pose:q});
  }
  eq((L['hand-clear']-b)%per||0,0);
  send(1,'inspect-pad',{tablet:true});send(2*hz,'check-pad');
  send(1,'put-away',{tablet:true});send(hz,'after-pad');
  eq(hash(rows.slice(0,cut)),prefix);
  const names=glance?['chairs-west','cart-west','north-door','glance-2','glance-3','glance-4','last-glance']:
    pass?['exit-miss','exit-held','exit-grip','exit-mid','level','north-door','d10',
      'cannon-watch','sentry-1','sentry-2','sentry-3','sentry-4','sentry-5','sentry-6','sentry-7','sentry-8',
      'cannon-past','at-keys','short-reset_key_1',...keys.map(k=>'hold-'+k+'-2'),
      'lift-reset_key_enter','check-pad','after-pad']:[];
  const marks=names.map(l=>L[l]);
  eq(timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
  const commands=hash(rows);
  const pinned={
    run:'69d3034c1ac6b50257f1d42d8a6e136759b316c67b4b84042c9379feda3d4ef1',
    walk:'0d4678c95140e9f899520a05ab3974af96b03b89c60099c17be9072ef9f78bfc',
    sneak:'9b37b1307bef60d802c623a1cf36b6f687c93f4f46d96371347f29b0f74a15a1',
    pass:'8068676b8ff95f4caf437da551f13d8dd4ffc983685bfdc68d5afe75de67f67c',
    glance:'db1056f581b9d77c634440f8e6a4754ea4ce3cb3f9215122c64e0972174fb759'
  };
  eq(commands,pinned[mode]);
  return {...p,cut,mode,commands,late:!pass,payload:{rows,marks,after,eye,handsAndFloor:true}};
}

// The H9 replay already converts Touch Plus target rays to grip space.
// Do not wrap it in a second device offset. Mount real key meshes to
// test their displacement as well as the index-finger threshold.
export async function play(api,plan){
  const group=await mount(api,['climate_reset','climate_dial']),panel=[];
  const proxy={...api,makeFix(args){
    args.scene.add(group);
    const fix=api.makeFix(args),{game}=args;
    return {...fix,frame(opts){
      fix.frame(opts);
      const k=game.body.state.steps;
      if(k<plan.labels['sensor-stop'])return;
      const n=game.session.night,j=n.jobs.find(j=>j.code==='J6');
      const s=fix.state(),q=s.pieces.J6;
      const lamps=game.things.group.children.filter(l=>l.isPointLight&&l.distance===24&&l.color.getHexString()==='e8f0ff');
      eq(lamps.length,1);
      const buttons=keys.map(id=>{
        const part=api.propBody(id+'@J6');eq(part.parent,group);return part.position.toArray();
      });
      panel.push(structuredClone({k,t:n.t,work:j.prog,fixed:j.fixedAt,strobe:!!n.F.strobe,
        lamp:lamps[0].intensity,light:game.things.tellLight().tells.find(t=>t.code==='J6'),
        q,tip:s.hand?.tip,buttons}));
    }};
  }};
  return {...run(proxy,plan),panel};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const mode of process.argv.length>2?process.argv.slice(2):modes){
    const p=itinerary(mode),v=await play(api,p),{summary:s,beats,frames,events,panel}=v;
    const begin=p.labels['ready-out'];
    console.log(mode,p.rows.length,p.commands,s.steps,s.t,s.body,s.changes,s.result?.caughtBy,s.result?.catchWhile);
    console.log('Additional actions',s.uses.filter(a=>a[0]>begin));
    for(const a of frames.filter(r=>r.k>begin&&r.label)){
      const b=beats[a.t*4],j=panel.find(t=>t.k===a.k);
      console.log(a.label,a.k,a.t,...[a.x,a.z,a.yaw/deg].map(x=>+x.toFixed(5)),a.pace,a.phase,a.tablet,
        a.pulses,a.near,a.focus,a.prompt,b.mode,+b.dist.toFixed(2),b.heard,j?.q.pressed,j?.work);
    }
    console.log('Events',JSON.stringify(events.filter(e=>e.t>286.5)));
    console.log('Jobs',JSON.stringify(beats.at(-1).jobs),'last actors',JSON.stringify(v.creatures.at(-1)));
  }
}
