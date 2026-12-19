// R470. Observe an actual first controller sample, not a later redraw.
// In the game the immersive session is installed before the first pose.
// The source doesn't take over until that pose, even on a zero-step frame.
export function observe({height,pitch,hand}){
  const d=window.__court,g=window.__game,x=window.__gameXR,h=window.__headset,check=d.check;
  const r=d.renderers[0],c=h.controllers;
  h.position.set(0,height,0);
  h.quaternion.set(Math.sin(pitch/2),0,0,Math.cos(pitch/2));
  for(const side of ['left','right']){
    const grip=c[side];
    grip.position.set(side==='left'?-.22:.22,height-.30,-.33);
    grip.quaternion.set(Math.sin(pitch/2),0,0,Math.cos(pitch/2));
  }
  const before=d.state();
  check(before.k===2221&&before.t===37&&before.room==='paintings'&&before.fx.haze,'bad gallery mark');
  d.history.inputs=[];
  const active=()=>x.state().presenting;
  const trigger=()=>[...r.xr.getSession().inputSources].find(v=>v.handedness===hand)?.gamepad?.buttons[0]?.value;
  d.pull=v=>{
    d.history.inputs.push(['trigger',hand,v,g.clock().steps,active()]);
    c[hand].setButtonValueImmediate('trigger',v);
  };
  d.walk=v=>{
    d.history.inputs.push(['stick','left',v,g.clock().steps,active()]);
    c.left.updateAxes('thumbstick',0,v);
  };
  // The XR display timestamps and the flat test timestamps have different
  // origins. An initial zero-time draw changes the origin, not the clock.
  // XR's held display has no partial step left when it gives control back.
  d.flat=({tag,steps,first,hz})=>{
    const k=g.clock().steps;
    check(!active()&&!d.calls&&steps>0&&steps<=hz,'not flat '+tag);
    if(first){
      d.loops[0](d.flatTime=1);
      check(g.clock().steps===k&&g.clock().alpha===0,'flat origin drift '+tag);
    }
    d.loops[0](d.flatTime+=(steps+(first ? .25 : 0))*1000/hz);
    const t=x.state(),state=d.state();
    check(!t.presenting&&t.source==='keyboard and mouse'&&t.game.steps===k+steps,'keyboard not resumed '+tag);
    return {tag,steps,state,source:t.source,rules:g.night().player.flashlight};
  };
  d.join=async(held=false)=>{
    const k=g.clock().steps;
    check(!active(),'already in XR');
    x.hold(true,1);
    check(await x.enter(),'enter failed');
    check(active()&&g.clock().steps===k,'entry drift');
    // IWER 2.9.2 resets all buttons on session end. Recreate the held
    // physical input before the game gets its first pose, not as a pull
    // after a released pose. Never change the light or the game's input.
    if(held){
      const pad=c[hand].inputSource.gamepad;
      check(!d.calls&&pad.buttons[0].value===0,'unexpected entry input');
      c[hand].setButtonValueImmediate('trigger',1);
      check(pad.buttons[0].value===1&&pad.buttons[0].pressed,'held trigger missing');
      d.history.inputs.push(['held-at-entry',hand,1,k,active()]);
    }
    const t=x.state();
    return {k,source:t.source,torch:t.game.torch,wish:t.wish.flashlight,light:t.settings.light,device:h.name};
  };
  d.draw=async({tag,steps,photo})=>{
    const k=g.clock().steps;
    check(active()&&!d.calls&&steps>=0&&steps<=60,'no XR step '+tag);
    x.hold(true,steps||1);
    const count=x.state().counts.pictures;
    d.calls++;
    const [t,f,p]=await Promise.all([x.after(steps),photo&&x.picture('image/png'),photo&&x.probe()]);
    check(t.presenting&&t.source==='VR sticks and hands'&&t.views===2&&t.wish.hands===2,'lost controller '+tag);
    check(t.counts.pictures===count+1&&t.game.steps===k+steps&&g.clock().steps===k+steps,'wrong step '+tag);
    if(photo)for(const u of [f.state,p.state])
      check(u.counts.pictures===count+1&&u.game.steps===k+steps&&u.torch.on===t.torch.on,'probe drift '+tag);
    const state=d.state();
    const eyes={views:t.views,frame:t.counts.pictures,head:t.head,rig:t.rig,veil:t.veil,light:t.settings.light,
      source:t.source,wish:t.wish.flashlight,intent:t.intent?.flashlight??null,trigger:trigger(),beam:t.torch.on,
      rules:g.night().player.flashlight,torch:t.game.torch,pace:t.game.pace,use:t.wish.use,grab:t.wish.grab};
    if(d.history.inputs.length)Object.assign(eyes,{
      pad:[...c.left.inputSource.gamepad.axes].slice(2),asked:t.asked,wantPace:t.wish.pace
    });
    return {tag,steps,state,eyes,...(photo?{gl:p.eyes,url:f.url}:{})};
  };
  d.resumeXR();
  return before;
}
