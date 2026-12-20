// R477: actual stick inputs only. Every pass walks out and back, with
// no helper reposition, camera setter, injected intent or reset of state.
// Durations are body steps unless explicitly zero (a display between steps).
export const cases=['plain','pose','menu','up','gone'];
export const photos={
  right:['kneel-gone-first','kneel-gone-held','kneel-gone-fresh',
    'run-gone-walk','run-gone-held','run-gone-fresh','late-wait','late-held','late-fresh'],
  left:['walk-gone-first','walk-gone-held','walk-gone-fresh',
    'run-plain-held','run-gone-held','run-late-held','active-first','active-gap','active-held']
};
export function route(light,hz=60){
  const a=[],unit=hz/4;
  const add=(tag,n,tilt=0,click=null,gap='ok',side='right')=>{
    a.push({tag,n,tilt,click,gap,side,photo:photos[light].includes(tag)});
  };
  add('join',0);add('title',hz);add('start',0);add('office',hz);
  add('door',hz,1);add('court',hz,1);add('planted',1);
  for(const type of ['kneel','walk','run']){
    const sprint=type==='run',move=type==='walk',v=+(sprint||move);
    const side=sprint?'left':'right';
    for(const which of sprint?[...cases,'late']:cases){
      const key=type+'-'+which+'-',late=which==='late',pressed=which==='up'?null:side;
      const at=(tag,n,tilt=0,click=null,gap='ok')=>add(key+tag,n,tilt,click,gap,side);
      // Centre the stick WITHOUT releasing the click. A resumed tilt
      // walks. A new click is required to start a second sprint.
      at('first',unit,v,side);
      if(sprint){
        at('reverse',unit,-1,side);at('center',1,0,late?null:side);
        at('walk',unit,1,late?null:side);
      }
      const gap=which==='plain'?'ok':which==='up'?'gone':late?'menu':which;
      at('gap',0,v,late?null:side,gap);
      if(late)at('covered',0,1,side,'menu');
      at('back',1,v,pressed);at('held',unit-1,v,pressed);
      if(v)at('undo',unit,-1,pressed);
      // A single observed up between steps must suffice.
      at('release',0,+sprint);
      at('fresh',unit,+sprint,side);
      if(sprint){
        at('latched',unit,-1);at('stop',1);
      }else if(which==='gone'){
        // Second held interruption: exercise the reverse edge too.
        // Both a correct and a double-toggle build end upright, so the
        // next pass has the same stance and unmodified input history.
        at('again',0,0,side,'gone');at('restored',unit,0,side);
      }
      at('home',v?unit:1,sprint?-1:move?-.5:0);
    }
  }
  // Real simulation steps with no source. Never let a missing movement
  // controller carry the body, even if the emulator remembers a tilt.
  add('active-first',unit,1,'left');add('active-gap',3,1,'left','gone','left');
  add('active-held',unit,1,'left');add('active-undo',unit,-1,'left');
  add('active-center',1);add('active-home',2*unit,-1);
  // Not a held-through press: the first down happened inside the menu.
  add('late-wait',1);add('late-gap',0,0,null,'menu');
  add('late-covered',0,0,'right','menu');add('late-held',unit,0,'right');
  add('late-release',0);add('late-fresh',unit,0,'right');add('end',1);
  return a;
}

// Runs in the isolated Play page. Read each live gamepad from the session;
// the private emulator pad is evidence of the command, not a player sample.
export async function install({height,light}){
  const d=window.__court,h=window.__headset,g=window.__game,x=window.__gameXR;
  const r=d.renderers[0],check=(pass,msg)=>{if(!pass)throw Error(msg);};
  check(!g.clock().steps&&!x.state().presenting&&g.screen().phase==='title'&&!localStorage.length,'dirty title');
  h.position.set(0,height,0);h.quaternion.set(0,0,0,1);
  const hands=['left','right'],c=h.controllers;
  for(const hand of hands){
    c[hand].position.set(hand==='left'?-.18:.18,height-.29,-.38);
    c[hand].quaternion.set(0,0,0,1);
  }
  const history=d.history={screen:[],rules:[]};
  g.onScreen(s=>history.screen.push(s));
  let current=null,mask=null,masked=0,ended=false;
  g.onSounds((sounds,events,s)=>{
    check(current===null||s===current,'restarted');current=s;
    const b=s.body.state,t=s.state();
    history.rules.push({step:b.steps,t:t.t,x:b.x,z:b.z,pace:b.pace,crouch:b.crouch,player:t.player,
      cues:sounds.filter(q=>q.what==='cloth'||q.what==='steps')});
  });
  const proto=window.XRFrame.prototype,pose=proto.getPose;
  proto.getPose=function(space,...args){
    if(mask&&(space===mask.gripSpace||space===mask.targetRaySpace)){masked++;return null;}
    return pose.call(this,space,...args);
  };
  x.hold(true,1);d.resumeXR();check(await x.enter(),'cannot enter');
  const session=r.xr.getSession();
  check(session&&x.state().presenting&&x.state().settings.light===light,'wrong session');
  session.addEventListener('end',()=>ended=true);
  d.frame=async ({tag,n,click,tilt,gap,side,photo})=>{
    const start=x.state().counts,prev=masked;
    check(!d.calls&&!ended&&session===r.xr.getSession(),'extra display '+tag);
    mask=gap==='pose'?c[side].inputSource:null;
    for(const hand of hands){
      const pad=c[hand],present=hand!==side||gap!=='gone';
      if(pad.connected!==present)pad.connected=present;
      pad.setButtonValueImmediate('trigger',+(tag==='start'&&hand!==light));
      pad.setButtonValueImmediate('thumbstick',+(click===hand));
      pad.updateAxes('thumbstick',0,hand==='left'?-tilt:0);
    }
    const focus=gap==='menu'?'visible-blurred':'visible';
    if(session.visibilityState!==focus){
      const next=new Promise(done=>session.addEventListener('visibilitychange',done,{once:true}));
      h.updateVisibilityState(focus);await next;
    }
    check(x.state().seen.now===focus,'focus '+tag);
    x.hold(true,n||1);d.calls++;
    const [s,png,probe]=await Promise.all([x.after(n),photo&&x.picture('image/png'),photo&&x.probe()]);
    check(!ended&&!d.calls&&s.presenting&&s.views===2&&s.source==='VR sticks and hands'&&
      s.counts.pictures===start.pictures+1&&s.counts.steps===start.steps+n&&!r.getContext().isContextLost(),'drift '+tag);
    if(photo)for(const q of [png.state,probe.state])check(q.counts.pictures===s.counts.pictures&&
      q.game.steps===s.game.steps&&q.head.y===s.head.y&&q.head.x===s.head.x&&q.head.z===s.head.z,'stale shot '+tag);
    const sources=Array.from(session.inputSources),pads={},controllers={};
    const read=p=>p?[p.buttons[0].value,p.buttons[3].value,p.buttons[3].pressed,p.axes[2],p.axes[3]]:null;
    for(const hand of hands){
      pads[hand]=read(sources.find(a=>a.handedness===hand)?.gamepad);
      controllers[hand]=read(c[hand].inputSource.gamepad);
    }
    const eyes=r.xr.getCamera().cameras.map(cam=>cam.matrixWorld.elements.slice(12,15));
    const state=g.night(),screen=g.screen();
    return {tag,frame:s.counts.pictures,k:s.counts.steps,nightSteps:s.counts.nightSteps,reads:s.asked,views:s.views,
      phase:s.phase,screen:screen.phase,night:screen.night,seed:state.seed,t:state.t,player:state.player,
      sources:sources.map(p=>p.handedness).sort(),visibility:s.seen,masked:masked-prev,pads,controllers,
      head:s.head,eyes,rig:s.rig,wish:s.wish,game:s.game,body:s.body,light:s.settings.light,
      boards:[s.tune.open,s.settings.open],settingsWrites:s.settings.writes,ruleCount:history.rules.length,
      beam:s.torch.on,handViews:[s.hands.leftShown,s.hands.rightShown],visible:s.tablet.shown,
      ...(photo?{gl:probe.eyes,url:png.url}:{})};
  };
  return {device:h.name,height,light};
}
