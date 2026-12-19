// R472. This is NOT a new XR session, an entry transition, a forced
// transfer of the light, a mixer change or a controller for "use".
// Alternate complete loss of the input source, loss of the pose only
// and a menu frame. Both hands and both builds receive the same tape.
export function tape(){
  const actions=[];
  const add=(tag,n,pad,trigger,photo=false)=>actions.push({tag,n,pad,trigger,photo});
  const up=(tag,n=0)=>add(tag,n,'ok',0);
  const press=(tag,n=1,photo=false)=>add(tag,n,'ok',1,photo);
  up('join');up('ready',60);
  // The light starts on. Pull once to turn it off and keep holding
  // that SAME trigger across the missing source and its return.
  // A rules callback precedes the body's read on step 61. Capture
  // after the callback on 76 has also seen the dark flashlight.
  press('dark',16,true);add('missing',1,'gone',1);
  press('back');press('waiting',28,true);up('up');press('new');press('after',14,true);
  // Return twice with the button already down after an observed up.
  up('up2');add('lost2',1,'gone',0);press('back2');press('wait2',28);
  up('up3');add('lost3',1,'gone',0);press('back3');press('wait3',28,true);
  // Another loss holding the still-down switch. All four losses
  // together should leave the two visits in the same state.
  add('lost4',1,'gone',1);press('back4');press('wait4',28);
  // A released controller returning on just one zero-step display
  // must let the very next deliberate pull through.
  add('lost5',1,'gone',1);up('back5');press('first');press('held',13);up('past');
  // A missing pose leaves the actual buttons available. Do not turn
  // that condition into a loss of the pad.
  add('no-pose',1,'pose',0);add('blind-press',1,'pose',1);press('tracked',13);up('tracked-up');
  // The menu has no body step. Record the first and the next read on
  // return separately. A held control is not a button press on exit.
  add('menu',0,'menu',1);press('visible');press('visible-still',14);up('free');
  press('intentional');up('end',14);
  return actions;
}

// No lost controllers and no menu, on the *original* build. Make just
// two ordinary pulls. Keep the same body steps and photo instants as
// the interrupted run, not a frozen version of the lit scene.
export function steady(){
  return [
    ['join',0,0],['ready',60,0],['dark',16,1,true],['waiting',30,1,true],
    ['up',0,0],['new',1,1],['after',14,1,true],['wait3',60,1,true]
  ].map(([tag,n,trigger,photo=false])=>({tag,n,trigger,pad:'ok',photo}));
}

export async function install({hand,height}){
  const d=window.__court,h=window.__headset,g=window.__game,x=window.__gameXR,c=h.controllers[hand];
  const r=d.renderers[0],check=(q,what)=>{if(!q)throw Error(what);};
  check(!g.clock().steps&&g.night().phase==='night'&&!x.state().presenting,'wrong initial position');
  h.position.set(0,height,0);h.quaternion.set(0,0,0,1);
  for(const side of ['left','right']){
    h.controllers[side].position.set(side==='left'?-.18:.18,height-.29,-.31);
    h.controllers[side].quaternion.set(0,0,0,1);
  }
  const counts=d.counts={rules:[],sessions:0};
  let mask=false,masked=0;
  const proto=window.XRFrame.prototype,pose=proto.getPose;
  proto.getPose=function(space,...args){
    if(mask&&(space===c.inputSource.gripSpace||space===c.inputSource.targetRaySpace)){
      masked++;return null;
    }
    return pose.call(this,space,...args);
  };
  g.onSounds((_,__,s)=>{counts.rules.push(window.__reading(s));});
  d.resumeXR();x.hold(true,1);check(await x.enter(),'cannot enter');
  const session=r.xr.getSession();
  check(session&&x.state().presenting,'not presenting');counts.sessions++;
  session.addEventListener('end',()=>{counts.sessions--;});
  d.frame=async step=>{
    const {tag,pad,n,trigger,photo}=step;
    const k=g.clock().steps,prior=x.state().counts.pictures,hidden=masked;
    check(!d.calls&&r.xr.getSession()===session&&counts.sessions===1,'bad session '+tag);
    mask=pad==='pose';
    if(c.connected!==(pad!=='gone'))c.connected=pad!=='gone';
    c.setButtonValueImmediate('trigger',trigger);
    const v=pad==='menu'?'visible-blurred':'visible';
    if(session.visibilityState!==v){
      const event=new Promise(resolve=>session.addEventListener('visibilitychange',resolve,{once:true}));
      h.updateVisibilityState(v);await event;
    }
    check(x.state().seen.now===v,'missing session visibility '+tag);
    x.hold(true,n||1);d.calls++;
    const [s,img,probe]=await Promise.all([x.after(n),photo&&x.picture('image/png'),photo&&x.probe()]);
    check(s.presenting&&s.views===2&&s.source==='VR sticks and hands'&&s.phase==='night','not playing '+tag);
    check(s.game.steps===k+n&&s.counts.pictures===prior+1&&!d.calls,'frame drift '+tag);
    const sources=Array.from(session.inputSources),actual=sources.find(src=>src.handedness===hand);
    if(photo)for(const state of [img.state,probe.state])
      check(state.game.steps===k+n&&state.counts.pictures===prior+1&&state.torch.on===s.torch.on,'capture drift '+tag);
    const beam=d.scene.children.find(m=>m.isSpotLight&&m.map);
    check(beam&&!r.getContext().isContextLost(),'no light or graphics '+tag);
    return {tag,n,k:k+n,t:g.night().t,which:s.settings.light,visible:s.seen,
      sources:sources.map(src=>src.handedness).sort(),available:c.connected,
      trigger:actual?.gamepad?.buttons[0]?.value??null,physical:c.inputSource.gamepad.buttons[0].value,
      masked:masked-hidden,view:s.views,frame:s.counts.pictures,source:s.source,asked:s.asked,
      wish:s.wish,game:s.game,head:s.head,rig:s.rig,torch:s.torch,beam:beam.visible,
      from:beam.position.toArray(),to:beam.target.position.toArray(),intent:s.intent?.flashlight??null,
      rules:g.night().player.flashlight,...(photo?{gl:probe.eyes,url:img.url}:{})};
  };
  return {device:h.name,start:g.clock().steps,seed:g.night().seed};
}
