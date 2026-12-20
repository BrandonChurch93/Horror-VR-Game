// R447. Observe the Lamplighter or Listener as the renderer received it.
// No change to materials, the player, the camera or creature transforms.
export function watchMouth(options){
  const listener=options?.who==='listener',xr=listener?options.xr:options;
  const d=window.__court,r=d.renderers[0],g=window.__game;
  const check=d.check=(ok,why)=>{if(!ok)throw Error(why);};
  const root=d.scene.getObjectByName('night creatures').getObjectByName(listener?'listener':'lamp');
  const parts=[],meshes=[];
  root.traverse(o=>{parts.push(o);if(o.isMesh)meshes.push(o);});
  const heads=meshes.filter(m=>m.geometry.type==='SphereGeometry'&&m.material.isMeshStandardMaterial);
  check(heads.length===1&&d.renderers.length===1,'ambiguous head');
  const head=heads[0],vertices=head.geometry.attributes.position.count;
  const point=head.position.clone();
  d.draws=[];
  for(const m of meshes){
    const before=m.onBeforeRender;
    m.onBeforeRender=function(renderer,scene,camera,geometry,material,...args){
      if(renderer===r&&scene===d.scene&&material===m.material)d.draws.push([camera,m]);
      return before.call(this,renderer,scene,camera,geometry,material,...args);
    };
  }
  const spill=d.scene.getObjectByName('flashlight spill at a catch');
  const bulb=meshes.find(o=>o.material.isMeshBasicMaterial);
  const fire=parts.find(o=>o.isSpotLight);
  check(vertices===221,'unexpected head');
  if(listener)check(!bulb&&!fire&&meshes.length===9&&meshes.slice(3,5).every(m=>
    m.material.color.getHexString()==='d9a7a7'),'unexpected Listener');
  else check(bulb&&fire,'no bulb or glow');
  d.snapshot=()=>{
    const eyes=xr?r.xr.getCamera().cameras:[d.cam];
    check(!!r.xr.isPresenting===xr&&eyes.length===(xr?2:1)&&!r.getContext().isContextLost(),'presentation');
    check(root.visible&&head.visible&&g.speed()===1,'hidden or altered game speed');
    const lenses=eyes.map(c=>{
      const view=c.projectionMatrix.toArray(),near=view[14]/(view[10]-1);
      let clipped=0,minDepth=Infinity;
      const bounds=[Infinity,Infinity,-Infinity,-Infinity];
      for(let k=0;k<vertices;k++){
        const p=head.getVertexPosition(k,point).applyMatrix4(head.matrixWorld).applyMatrix4(c.matrixWorldInverse);
        minDepth=Math.min(minDepth,-p.z);
        if(-p.z<near){clipped++;continue;}
        p.applyMatrix4(c.projectionMatrix);
        const x=(p.x+1)/2,y=(1-p.y)/2;
        bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
        bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
      }
      const viewport=xr?c.viewport.toArray():[0,0,r.domElement.width,r.domElement.height];
      return {camera:c.matrixWorld.toArray(),view,near,viewport,clipped,minDepth,
        bounds:clipped===vertices?null:bounds,
        draws:meshes.map(m=>d.draws.filter(([cam,o])=>cam===c&&o===m).length)};
    });
    return {lenses,spill:spill.intensity,...(listener?{}:{glow:fire.intensity,bulb:bulb.matrixWorld.toArray()}),
      head:point.setFromMatrixPosition(head.matrixWorld).toArray(),
      transforms:parts.map(o=>[...o.position,...o.quaternion,...o.scale]),
      worlds:meshes.map(m=>m.matrixWorld.toArray())};
  };
  d.single=({offset,full})=>{
    d.draws=[];
    const {seed,phase,t,screen,clock,body,caught}=d.frame({offset,full});
    return {offset,seed,phase,t,black:screen.black,steps:clock.steps,alpha:clock.alpha,body,caught,
      pose:phase==='caught'&&!screen.black||phase==='night'?d.snapshot():null};
  };
  return {ids:parts.map(o=>[o.type,o.name,parts.indexOf(o.parent),o.geometry?.type??null]),
    geometry:meshes.map(m=>({id:parts.indexOf(m),type:m.geometry.type,color:m.material.color.getHexString(),
      position:Array.from(m.geometry.attributes.position.array),index:Array.from(m.geometry.index.array)}))};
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
    log.rows.push([...window.__listen(sounds,told,s),s.body.state.x,s.body.state.z,s.body.state.torch]);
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
        ...(p.sprint?{click:L.inputSource.gamepad.buttons[3].pressed,pace:s.game.pace}:{}),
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
    stick(...m.axes);await advance(m.to-m.from);
  }
  stick(0,0);
  const {s:a}=await advance(0);
  check(a.game.steps===p.arrive&&Math.hypot(a.game.x-p.at[0],a.game.z-p.at[1])<.001,'wrong stand');
  const face=p.yaw-rig;
  turn(h,face,p.pitch);turn(R,face,p.pitch);
  let at=p.arrive-p.stop;
  d.reach=async({offset,full})=>{
    const dash=p.sprint,run=dash&&at+p.stop>=dash.from&&at+p.stop<dash.to;
    if(dash){
      check(![dash.from,dash.to].some(k=>at+p.stop<k&&offset+p.stop>k),'missed stick edge');
      turn(h,run?Math.PI/2-rig:face,p.pitch);
      stick(...(run?dash.axes:[0,0]));
      L.setButtonValueImmediate('thumbstick',Number(run));
    }
    const {s,url,gl}=await advance(offset-at,full);at=offset;
    if(run)check(s.wish.pace==='run'&&s.game.pace==='run','sprint not accepted');
    const {seed,phase,t,caught}=g.night(),black=g.screen().black;
    const steps=s.counts.steps,body=s.game.steps;
    if(phase==='caught')check(s.catch?.who===(dash?2:1)&&s.catch.steps===offset,'wrong catch '+JSON.stringify(s.catch));
    check(steps===p.stop+wait+offset,'time jump '+[steps,p.stop,wait,offset]);
    return {offset,seed,phase,t,caught,black,body,steps,alpha:0,gl,url,
      pose:phase==='caught'&&!black||phase==='night'?d.snapshot():null};
  };
  return {stand:[a.game.x,a.game.z],arrive:a.game.steps,torch:a.game.torch,rig,face};
}
