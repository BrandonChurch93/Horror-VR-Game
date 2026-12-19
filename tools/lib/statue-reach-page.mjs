// Lead 965, R461. Observers for an isolated compiled game. No bone, pose,
// camera or shader overrides. The XR test drives controllers, not an actor.
export function watchHands(xr){
  const d=window.__court,r=d.renderers[0],m=d.mesh,g=window.__game;
  const check=d.check=(ok,why)=>{if(!ok)throw Error(why);};
  const parts=[],indices=[],head=[],names=m.skeleton.bones.map(o=>o.name);
  const {position,skinIndex,skinWeight}=m.geometry.attributes;
  check(m.isSkinnedMesh&&m.parent.name==='statue'&&d.renderers.length===1,'not the joined Statue');
  m.parent.traverse(o=>parts.push(o));
  for(let k=0;k<position.count;k++){
    check(skinWeight.getX(k)===1,'mixed vertex');
    const name=names[skinIndex.getX(k)];
    if(name==='head')head.push(k);
    if(name.startsWith('hands ')||name.startsWith('arms '))indices.push(k);
  }
  const before=m.onBeforeRender;
  d.draws=[];
  m.onBeforeRender=function(renderer,scene,camera,geometry,material,...args){
    if(renderer===r&&scene===d.scene&&material===m.material){
      d.draws.push(camera);d.lastCamera=camera;
    }
    return before.call(this,renderer,scene,camera,geometry,material,...args);
  };
  const point=m.position.clone();
  const vertex=k=>m.getVertexPosition(k,point).applyMatrix4(m.matrixWorld);
  const bone=name=>m.skeleton.bones[names.indexOf(name)];
  d.snapshot=()=>{
    const eyes=xr?r.xr.getCamera().cameras:[d.cam];
    check(!!r.xr.isPresenting===xr&&eyes.length===(xr?2:1)&&!r.getContext().isContextLost(),'presentation');
    check(m.visible&&m.parent.visible&&g.speed()===1,'hidden actor or altered game speed');
    check(eyes.every(c=>d.draws.includes(c)),'no actor submission '+d.draws.length);
    const lenses=eyes.map(c=>{
      const view=c.projectionMatrix.toArray(),near=view[14]/(view[10]-1);
      let clipped=0,minDepth=Infinity;
      const bounds=[Infinity,Infinity,-Infinity,-Infinity];
      for(const k of head){
        const p=vertex(k).applyMatrix4(c.matrixWorldInverse);
        minDepth=Math.min(minDepth,-p.z);
        if(-p.z<near){clipped++;continue;}
        p.applyMatrix4(c.projectionMatrix);
        const x=(p.x+1)/2,y=(1-p.y)/2;
        bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
        bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
      }
      const viewport=xr?c.viewport.toArray():[0,0,r.domElement.width,r.domElement.height];
      return {camera:c.matrixWorld.toArray(),view,near,viewport,clipped,minDepth,bounds,
        draws:d.draws.filter(o=>o===c).length};
    });
    const spill=d.scene.getObjectByName('flashlight spill at a catch');
    return {lenses,spill:spill.intensity,head:point.setFromMatrixPosition(bone('head').matrixWorld).toArray(),
      corners:indices.map(k=>vertex(k).toArray()),
      transforms:parts.map(o=>[...o.position,...o.quaternion,...o.scale])};
  };
  d.single=({offset,full})=>{
    d.draws=[];
    const f=d.frame({offset,full});
    const {seed,phase,t,screen,clock,body,caught}=f;
    return {offset,seed,phase,t,black:screen.black,steps:clock.steps,alpha:clock.alpha,body,caught,
      pose:phase==='caught'&&!screen.black||phase==='night'?d.snapshot():null};
  };
  check(indices.length===96&&head.length===221,'part count');
  return {names,indices,head:head.length,ids:parts.map(o=>[o.type,o.name,parts.indexOf(o.parent),o.geometry?.type??null])};
}

// Read both eyes in the very callback that advances the game. No request
// for an extra picture of a pose already stepped past.
export async function enter({p,home,tall,hz,wait}){
  const d=window.__court,g=window.__game,h=window.__headset,x=window.__gameXR;
  const check=d.check,L=h.controllers.left,R=h.controllers.right;
  const log=d.log={feed:[],changes:[],rows:[],device:h.name};
  const turn=(c,yaw,pitch=0)=>{
    const a=yaw/2,b=pitch/2;
    c.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
  };
  g.onScreen(phase=>log.changes.push(phase));
  g.onSounds((sounds,told,s)=>{
    check(!s.brain&&s.seed===p.seed&&s.cfg.night===720&&g.speed()===1,'not the same night');
    log.rows.push(window.__reportBeat(sounds,told,s));
  });
  h.position.set(0,tall,0);turn(h,0);
  for(const [key,pad] of [['left',L],['right',R]]){pad.position.set(...home[key]);turn(pad,0);}
  const trigger=v=>R.setButtonValueImmediate('trigger',v);
  const stick=(a,b)=>L.updateAxes('thumbstick',a,b);
  x.hold(true,1);d.resumeXR();check(await x.enter(),'emulated session');
  const advance=async(count,photo=false)=>{
    check(Number.isInteger(count)&&count>=0,'backwards');
    let s,url,gl;
    do{
      const n=Math.min(count,hz),last=n===count&&photo,old=x.state().counts.pictures;
      x.hold(true,n||1);d.draws=[];d.calls++;
      const [state,pic,probe]=await Promise.all([x.after(n),last&&x.picture('image/png'),last&&x.probe()]);
      s=state;
      check(s.presenting&&s.views===2&&s.wish.hands===2&&s.settings.light==='right'&&
        s.source==='VR sticks and hands'&&s.counts.pictures===old+1,'held XR step');
      if(last){
        check(pic.state.counts.pictures===probe.state.counts.pictures&&probe.state.counts.pictures===s.counts.pictures,
          'moved during readback');
        url=pic.url;gl=probe.eyes;
      }
      log.feed.push({n,down:R.inputSource.gamepad.buttons[0].pressed,axes:[...L.inputSource.gamepad.axes].slice(2,4),
        phase:s.phase,steps:s.counts.steps,pic:s.counts.pictures,body:s.game.steps,x:s.game.x,z:s.game.z,torch:s.game.torch});
      count-=n;
    }while(count>0);
    return {s,url,gl};
  };
  await advance(0);await advance(wait);trigger(1);
  const {s:start}=await advance(0);
  check(start.phase==='night'&&start.game.steps===0&&g.night().seed===p.seed,'title trigger');
  const rig=start.rig.yaw*Math.PI/180;
  trigger(0);turn(h,Math.PI/2-rig);
  for(const m of p.moves){
    stick(...(m.code==='KeyD'?[1,0]:[0,-1]));await advance(m.to-m.from);
  }
  stick(0,0);
  const {s:a}=await advance(0);
  check(a.game.steps===p.arrive&&Math.hypot(a.game.x-13.9,a.game.z-33.9)<.001,'wrong stand');
  const face=Math.atan2(a.game.x-8.55,a.game.z-34.55)-rig;
  turn(h,face,.08);turn(R,face+.04,.13);
  const {s:lit}=await advance(p.off-p.arrive);
  check(lit.phase==='night'&&lit.game.torch&&lit.game.steps===p.off,'early lamp');
  trigger(1);
  let at=p.off-p.stop;
  d.reach=async({offset,full})=>{
    const {s,url,gl}=await advance(offset-at,full);at=offset;
    const {seed,phase,t,caught}=g.night(),black=g.screen().black;
    const steps=s.counts.steps,body=s.game.steps;
    if(phase==='caught')check(s.catch?.who===0&&s.catch.steps===offset,'wrong catch '+JSON.stringify(s.catch));
    check(steps===p.stop+wait+offset,'time jump '+[steps,p.stop,wait,offset]);
    return {offset,seed,phase,t,caught,black,body,steps,alpha:0,gl,url,
      pose:phase==='caught'&&!black||phase==='night'?d.snapshot():null};
  };
  return {stand:[a.game.x,a.game.z],arrive:a.game.steps,off:lit.game.steps,rig,face};
}
