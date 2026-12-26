// R738. Feed the installed game Touch Plus inputs, from the title.
// No browser, rendered pixels, save, puppet, clock skip or forced catch.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Scene,Group,PerspectiveCamera,Euler} from 'three';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeInput,makeSource} from '../../src/xr/input.js';
import {XR,readOptions} from '../../src/xr/numbers.js';
import {map,world,nav,hz,per,hash} from './listener-walk.mjs';
import {free,equipment,setup,sink,sensors,museum} from './crosshand-game.mjs';
import {mount} from './tree-xr-armour.mjs';
import {seed,route,modes} from './riser-route.mjs';

const eq=assert.deepStrictEqual,copy=x=>JSON.parse(JSON.stringify(x));
export {equipment};
export function callback(game,sounds,told,session){
  const b=game.body.state,n=session.night,{P}=n;
  const actors=n.C.map(c=>({id:c.id,awake:c.awake,mode:c.mode,at:n.posOf(c),node:c.node,
    last:c.last,seen:c.sees,knows:c.knowsHide,heard:c.heardAt,heardHide:c.heardHide,
    player:c.ep?.player??false,path:c.dP,direct:c.eP}));
  return copy({step:b.steps,t:n.t,rule:n.step,phase:b.phase,guard:[b.x,b.z],node:P.node,
    pace:P.mode,hidden:P.hidden,entering:P.entering,exiting:P.exiting,flash:P.flash,tablet:P.tablet,
    own:P.own,actors,events:told,sounds,input:session.inputs.at(-1),noise:n.sounds,
    muffled:!!(n.F.mask||n.F.pa),water:!!n.F.water,
    open:n.hideOpen[9],jobs:n.jobs.map(j=>[j.code,j.fixedAt]),haze:!!n.F.haze});
}

export async function play({api,makeGame},p){
  eq([p.seed,p.query.mode,p.query.seed,p.query.xrlight,p.hand,hash(p.rows)],[seed,'live',19,'right','left',p.commands]);
  const props=await mount(api,['climate_dial','climate_reset','torch']);
  const host=setup();
  try{
    readOptions('?'+new URLSearchParams(p.query));
    eq([XR.hands.light,XR.hide.eye,XR.hide.turn,XR.way.on],['right',true,true,true]);
    const scene=new Scene(),rig=new Group(),cam=new PerspectiveCamera();
    scene.add(props,rig,cam);
    const game=await museum(makeGame,scene,cam,sink(),seed);
    const {body,live}=game,b=body.state,h=body.hides[9];
    eq([h.code,h.kind,h.eye,h.x,h.z,h.ex,h.ez],['H10','shut',1.62,48.95,12.5,48.95,11.65]);
    const r=makeRig({grid:nav,free,sight:world.sight,speeds:live.player,share:live.hand.crouch/live.hand.eye});
    const input=makeInput(),hands=api.makeHands({game,rig}),fix=api.makeFix({game,scene});
    const hide=api.makeHide({scene,view(kind){
      const m=live.stage.hide,v=(m.byKind&&m.views?.[kind])||m;
      return {dim:v.dim??XR.hide.dim,band:v.band??null,upright:!!v.upright,fov:live.hand.fov};
    }});
    const way=api.makeWay({game,scene,lookOut:hide.lookOut,opening:hide.state});
    hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
    await hands.load();eq(hands.state.gloves,'on');
    const steps=[],beats=[],uses=[],changes=[],contacts=[],turns=[],frames=[],starts=[],screens=[],repair=[];
    let i=-1,prev=false,title=0,screen=null,hidWas='free';
    const source=makeSource({input,body:r,hands,fix,
      way:{...way,step(bs,hands,flags){
        const use=way.step(bs,hands,flags),k=bs.steps+1;
        assert(hands.left&&!hands.left.gripLost&&hands.right&&!hands.right.gripLost);
        if(use)uses.push([k,way.state().last.code,way.state().last.mode]);
        if(k>p.labels.finish&&(flags.opened||flags.closed||flags.grab||use)){
          contacts.push(copy({k,grip:hands.left.grip,closed:flags.closed,opened:flags.opened,
            grab:flags.grab,use:!!use,target:way.state().cur}));
        }
        return use;
      }},
      onStart(sd){starts.push([i,sd,b.steps,b.x,b.z]);r.place(b.x,b.z,b.yaw);},
      lightOff:()=>live.stage.hide.lightOff!==false});
    input.reset();hands.reset();source.reset();input.wish.flashlight=!!b.torch;
    assert(game.setSource(source));eq(game.source.name,'VR sticks and hands');
    game.onScreen(ph=>screens.push([ph,b.steps]));
    game.onSounds((sounds,told,s)=>beats.push(callback(game,sounds,told,s)));
    const rest=()=>hands.rest(input.wish,r.state.hideEye!==null&&r.state.lift<0?XR.hide.handFloor-r.state.ry:null);
    const inside=()=>{
      if(b.phase==='free')return null;
      const spot=body.hides[b.hidden];
      return {phase:game.phase==='night'||b.phase==='exiting'?b.phase:'hidden',eye:spot.eye,roof:spot.roof};
    };
    for(const [index,row] of p.rows.entries()){
      i=index;
      const {n,head}=row,dt=n/hz,{viewer,pads}=sensors(row),{orientation:q}=viewer.transform;
      const a=new Euler().setFromQuaternion(q,'YXZ');
      r.setHead(...head.slice(0,3),a.y,a.x);
      const wish=input.read({inputSources:pads},{getPose:s=>s},{},dt);rest();
      if(game.phase==='title'&&wish.trigger&&!prev&&title>=XR.words.startAfter*hz)game.start();
      prev=wish.trigger||wish.panel.on;
      for(let j=0;j<n;j++){
        rest();const was=game.phase,phase=b.phase;
        game.step();
        if(was==='night'){
          r.after(b,wish.crouch,inside());
          if(b.phase==='free')assert(body.ok(b.x,b.z));
          if(b.phase!==phase)changes.push([b.steps,game.session.night.t,b.phase,b.hidden]);
          steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,source.last.use]);
          if(game.phase!=='night')break; // even halfway through a packet
        }else{
          eq(was,'title');r.idle(wish,wish.crouch,null);title++;
        }
      }
      const ph=game.phase,v=game.frame(0),insideNow=ph==='night'&&b.phase!=='free';
      if(ph!==screen){if(ph==='title')r.place(v.pos[0],v.pos[2],Math.PI);screen=ph;}
      const spot=insideNow?body.hides[b.hidden]:null;
      if(spot&&b.phase==='hidden'&&hidWas!=='hidden'&&XR.hide.turn&&live.stage.hide.turn!==false){
        const before=r.state.look;
        r.face(hide.lookOut(spot));turns.push([b.steps,spot.code,hidWas,before,r.state.look]);
      }
      hidWas=spot?b.phase:'free';
      const g=r.rig(0),s=r.state;
      rig.position.set(g.x,g.y,g.z);rig.rotation.y=g.yaw;rig.updateMatrixWorld(true);
      rest();hands.frame(wish,true,{x:s.head.x,y:s.head.y,z:s.head.z,q});
      fix.frame({presenting:true,dt,at:[s.hx,s.hz]});
      way.frame({presenting:ph==='night',dt,head:[s.hx,s.hz],b});
      hide.frame({spot:spot&&b.phase==='hidden'?spot:null,eye:s.hideEye??s.eye});
      const {k,label}=p.timeline[i];
      if(ph==='night'){
        eq([b.steps,game.session.seed],[k,seed]);
        if(k>=p.labels['hover-reset']&&k<=p.labels.finish){
          const x=fix.state().pieces.J3;
          for(const part of x.parts)assert(api.propBody(part.body).parent===props);
          repair.push(copy([k,x.real,x.adopted,x.drawn,x.parts.map(t=>[t.body,t.value,t.held]),
            game.things.tellLight().tells.find(t=>t.code==='J3').set]));
        }
      }
      if(i>=p.cut-1){
        const {cur,near,last,pulses,bar,inner,panel}=way.state();
        frames.push(copy({i,k:b.steps,label:b.steps===k?label:'',t:game.session.night.t,
          ph,phase:b.phase,x:b.x,z:b.z,pace:b.pace,yaw:b.yaw,pitch:b.pitch,
          torch:b.torch,tablet:b.tablet,cam:b.cam,focus:b.focus?.o?.code,prompt:b.prompt,
          cur,near,last,pulses,bar,inner,panel,rig:[g.x,g.y,g.z,g.yaw],look:s.look,
          tracked:[s.hx,s.eye,s.hz],opening:hide.state.on?hide.state:null,
          words:game.tablet.group.visible?game.tablet.words():null,catch:game.caught()}));
      }
      if(game.session?.over)break;
    }
    eq(starts,[[2,seed,0,map.start.x,map.start.y]]);eq(hash(p.rows),p.commands);
    eq(steps.length,b.steps);eq(beats.length,Math.ceil(steps.length/per));
    const end=game.phase,report=game.nights[0]??null;
    const state=hash(game.session.state());
    fix.hide();way.hide();hide.hide();hands.reset();source.reset();r.seat(0);
    assert(game.setSource(null));eq(hash(game.session.state()),state);
    return {p,steps,beats,repair,uses,changes,contacts,turns,frames,starts,screens,end,report,state};
  }finally{host.restore();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const lib=await equipment(),args=process.argv.slice(2);
  for(const mode of args.length?args:modes){
    const a=await play(lib,route(mode)),{p,steps,beats,frames,contacts,repair}=a;
    console.log(mode,steps.length,beats.length,a.end,a.report?.caughtBy,hash(steps),hash(beats));
    console.log(JSON.stringify([a.uses,a.changes,a.turns,repair.at(-1),beats.at(-1).jobs]));
    for(const f of frames)if(f.ph!=='night'||/^(through-d3|riser-(east|lane|past|beside|south|stop|first|short-199|closed|again-201|left|right|forward|check|probe-149|push-151|outside|end))$/.test(f.label)){
      const {label,k,t,x,z,look,pace,phase,focus,cur,near,tablet}=f;
      console.log(label,k,t,...[x,z,look*180/Math.PI].map(z=>+z.toFixed(4)),pace,phase,focus??'-',cur?.kind,cur?.d,near,tablet);
    }
    console.log('Actions',contacts.length,JSON.stringify(contacts[0]),JSON.stringify(frames.find(x=>x.opening)?.opening));
    console.log('Events',JSON.stringify(beats.filter(b=>b.t>=224.75&&b.events.length).map(b=>[b.t,b.events])));
  }
}
