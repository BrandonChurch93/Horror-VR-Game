// R473. Commands to the emulator, not samples read from a disconnected
// controller. One title, two physical triggers and one real night per side.
// The menu-only visit tests the second suspended frame independently.
export const other=side=>side==='left'?'right':'left';
export const titleCases=['plain','pose','up','gone','menu'];
export const tabletCases=['plain','pose','menu','up','gone'];
export function controls(light,wait,mode='play'){
  const work=other(light),a=[];
  const add=(tag,n,side=work,button='none',gap='ok',photo=false,stick=0)=>
    a.push({tag,n,side,button,gap,photo,stick});
  add('join',0);add('title',wait);add('open',0,work,'upper');
  // Make the starting document explicit, even on the first comparison.
  // These are horizontal pushes of the physical left stick, not writes.
  add('rightward',1,work,'none','ok',false,1);
  add('leftward',1,work,'none','ok',mode==='play',-1);
  if(mode==='double'||mode==='opposite'){
    const side=mode==='double'?work:light;
    add('select',1,side,'trigger','ok',true);
    add('blur',0,side,'trigger','menu');add('again',0,side,'trigger','menu');
    add('return',1,side,'trigger','ok',true);
    add('held',59,side,'trigger','ok',true);
    // One observed release with zero body steps is sufficient. The next
    // real pull may start a night, never the held selection on return.
    add('release',0,side);add('pull',1,side,'trigger');add('confirm',59,side,'none','ok',true);
    return a;
  }
  for(const side of [work,light])for(const gap of titleCases){
    const k=side+'-'+gap+'-',inside=gap==='menu',up=gap==='up';
    const down=(tag,n,loss='ok',photo=false)=>add(k+tag,n,side,'trigger',loss,photo);
    down('first',inside?2:1,'ok',true);
    down('gap',inside?0:1,up?'gone':gap==='plain'?'ok':gap,inside);
    if(up){
      // Only one released sample, with no body step. The next display
      // contains a real pull. It must not be swallowed by a timer.
      add(k+'back',0,side,'none','ok',true);down('fresh',2,'ok',true);
    }else{
      down('back',1,'ok',true);
      // The title board closes while blurred. Reopen by hand on release.
      add(k+'lift',0,work,inside?'upper':'none');down('fresh',1,'ok',true);
    }
    add(k+'reset',1,work,'none','ok',false,-1);
  }
  add('close',1,work,'upper');add('rest',1);
  add('start',0,work,'trigger');add('office',60);
  // Select Camera 4 using the hand that holds the tablet. Leave it down.
  add('raise',24,work,'lower');
  for(let i=2;i<=4;i++){add('cam'+i,1,work,'upper');add('read'+i,1);}
  add('put',24,work,'lower');add('ready',1);
  for(const gap of tabletCases){
    const k='tab-'+gap+'-';
    const down=(tag,n,loss='ok',photo=false)=>add(k+tag,n,work,'lower',loss,photo);
    down('first',24,'ok',true);
    down('gap',0,gap==='up'?'gone':gap==='plain'?'ok':gap,gap==='gone'||gap==='pose');
    if(gap==='up'){
      add(k+'back',0,work,'none','ok',true);down('fresh',1);
      add(k+'end',47,work,'none','ok',true);
    }else{
      down('back',1,'ok',gap==='gone'||gap==='plain');
      down('wait',23,'ok',true);
      add(k+'lift',0);down('fresh',1);
      add(k+'end',23,work,'none','ok',true);
    }
  }
  return a;
}

// Runs in the local Play page. Observe text sent to the board texture and
// the actual visible tablet, not just the button detector's state.
export async function installControls({height,light}){
  const d=window.__court,h=window.__headset,g=window.__game,x=window.__gameXR;
  const r=d.renderers[0],check=(test,msg)=>{if(!test)throw Error(msg);};
  const tab=d.scene.getObjectByName('tablet'),board=d.scene.getObjectByName('xr settings');
  const key=x.numbers.settings.key,screen=d.screen=[],inks=d.inks=[];
  check(tab&&board&&!g.clock().steps&&g.screen().phase==='title'&&
    !x.state().presenting&&!localStorage.length,'not a clean title');
  const draw=CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText=function(t,u,v,...rest){
    const value=draw.call(this,t,u,v,...rest);
    if(this.canvas===board.material.map.image){
      if(t==='Settings')inks.push([]);
      inks.at(-1).push([t,u,v]);
    }
    return value;
  };
  g.onScreen(s=>screen.push(s));
  h.position.set(0,height,0);h.quaternion.set(0,0,0,1);
  const sides=['left','right'],buttons={left:['trigger','x-button','y-button'],right:['trigger','a-button','b-button']};
  for(const side of sides){
    const c=h.controllers[side];
    c.position.set(side==='left'?-.18:.18,height-.29,-.38);
    c.quaternion.set(0,0,0,1);
  }
  let mask=null,masked=0;
  const proto=window.XRFrame.prototype,pose=proto.getPose;
  proto.getPose=function(space,...args){
    if(mask&&(space===mask.gripSpace||space===mask.targetRaySpace)){masked++;return null;}
    return pose.call(this,space,...args);
  };
  x.hold(true,1);d.resumeXR();check(await x.enter(),'title entry failed');
  const session=r.xr.getSession();
  check(session&&x.state().presenting&&x.state().settings.light===light,'no VR session');
  let ended=0;session.addEventListener('end',()=>ended++);
  d.frame=async command=>{
    const {tag,n,button,side,gap,stick,photo}=command;
    const before=x.state().counts,count=masked;
    check(!ended&&session===r.xr.getSession()&&!d.calls,'extra session '+tag);
    mask=gap==='pose'?h.controllers[side].inputSource:null;
    for(const hand of sides){
      const c=h.controllers[hand],present=hand!==side||gap!=='gone';
      if(c.connected!==present)c.connected=present;
      buttons[hand].forEach((b,i)=>c.setButtonValueImmediate(b,+(side===hand&&button===['trigger','lower','upper'][i])));
    }
    h.controllers.left.updateAxes('thumbstick',stick,0);
    const visibility=gap==='menu'?'visible-blurred':'visible';
    if(session.visibilityState!==visibility){
      const event=new Promise(done=>session.addEventListener('visibilitychange',done,{once:true}));
      h.updateVisibilityState(visibility);await event;
    }
    check(x.state().seen.now===visibility,'wrong visibility '+tag);
    x.hold(true,n||1);d.calls++;
    const [s,png,probe]=await Promise.all([x.after(n),photo&&x.picture('image/png'),photo&&x.probe()]);
    check(s.presenting&&s.views===2&&s.source==='VR sticks and hands'&&s.counts.pictures===before.pictures+1&&
      s.counts.steps===before.steps+n&&!d.calls&&!ended&&!r.getContext().isContextLost(),'display drift '+tag);
    if(photo)for(const other of [png.state,probe.state])
      check(other.counts.pictures===s.counts.pictures&&other.counts.steps===s.counts.steps&&
        other.game.steps===s.game.steps&&other.settings.writes===s.settings.writes&&
        other.tablet.shown===s.tablet.shown&&other.phase===s.phase,'picture drift '+tag);
    const sources=[...session.inputSources],pads={},privatePads={};
    const report=pad=>pad?[pad.buttons[0].value,pad.buttons[4].value,pad.buttons[5].value,pad.axes[2]]:null;
    for(const hand of sides){
      pads[hand]=report(sources.find(p=>p.handedness===hand)?.gamepad);
      privatePads[hand]=report(h.controllers[hand].inputSource.gamepad);
    }
    const v=g.night(),u=g.screen(),q=s.settings;
    return {tag,frame:s.counts.pictures,k:s.counts.steps,title:s.counts.titleSteps,views:s.views,
      visibility:s.seen,phase:s.phase,screen:u.phase,night:u.night,t:v.t,seed:v.seed,
      sources:sources.map(p=>p.handedness).sort(),pads,privatePads,masked:masked-count,
      settings:{open:q.open,shown:q.shown,mesh:board.visible,sel:q.sel,row:q.row,now:q.now,
        light:q.light,active:x.numbers.turn.mode,reads:q.reads,changes:q.changes,writes:q.writes,
        kept:q.kept,unsaved:q.unsaved,refused:q.refused,save:q.save,stored:localStorage.getItem(key),
        keys:localStorage.length,paint:inks.length},
      head:s.head,rig:s.rig,wish:s.wish,game:s.game,reads:s.asked,
      tab:{...s.tablet,visible:tab.visible,screen:u.tablet,parent:tab.parent.name,onHand:s.hands.tabletOnHand,
        mesh:s.hands.tabletShown,local:tab.position.toArray(),world:s.hands.tabletAt,
        tilt:tab.rotation.x,words:u.tabletWords,tile:u.tabletTiles?.find(c=>c.shown)?.number??null,feeds:u.feed.drawn},
      light:s.torch.on,ruleLight:v.player?.flashlight??null,
      ...(photo?{gl:probe.eyes,url:png.url}:{})};
  };
  return {device:h.name,key,height,hand:light};
}
