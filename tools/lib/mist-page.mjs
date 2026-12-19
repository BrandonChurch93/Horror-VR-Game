// Functions evaluated only inside the local QA page. The observer keeps
// flat draws at known instants, then hands control to real XR callbacks.
export function watch(){
  const d=window.__court={scenes:new Set(),loops:[],renderers:[]};
  const dev=window.__THREE_DEVTOOLS__=new EventTarget();
  dev.addEventListener('observe',({detail:r})=>{
    if(r.isScene)d.scenes.add(r);
    if(!r.isWebGLRenderer)return;
    d.renderers.push(r);
    const start=r.setAnimationLoop.bind(r);
    r.setAnimationLoop=fn=>{
      if(typeof fn!=='function')return start(fn);
      d.loops.push(fn);
      // The emulated headset can generate many unasked-for held frames
      // while a previous capture is being checked. Permit only the actual
      // XR callbacks requested below. The runtime still supplies both eyes.
      d.calls=0;
      d.resumeXR=()=>start(ms=>{if(r.xr.isPresenting&&d.calls){d.calls--;fn(ms);}});
    };
  });
}

export function begin({commands,hz,size,fixture,old}){
  const d=window.__court,g=window.__game,r=d.renderers[0];
  const check=d.check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const mist=d.mist=d.scene.getObjectByName('gallery floor mist');
  check(old?!mist:mist?.isMesh&&!mist.visible,'wrong mist state at title');
  // The session reparents this very camera to the XR rig.
  const camera=d.scene.children.find(c=>c.isCamera&&c.getObjectByName('tablet'));
  check(camera,'missing player camera');
  // Keep the original object. XR attaches it to the controller, not the camera.
  const tablet=camera.getObjectByName('tablet');
  check(!g.clock().steps&&g.screen().phase==='night'&&g.speed()===1,'not a fresh night');
  const history=d.history={steps:[],phases:[],keys:[],moves:0,poses:[]};
  if(mist){
    const a=mist.geometry.attributes;
    history.geometry={positions:Array.from(a.position.array),boxes:Array.from(a.box.array),
      layers:Array.from(a.layer.array),triangles:Array.from(mist.geometry.index.array),
      options:[mist.castShadow,mist.receiveShadow,mist.material.transparent,
        mist.material.depthWrite,mist.material.depthTest,mist.renderOrder]};
  }
  g.onScreen(phase=>history.phases.push(phase));
  g.onSounds((sounds,events,s)=>{
    check(!d.session||d.session===s,'second session');
    d.session=s;history.steps.push(window.__reading(s));
  });
  // R111. Only the separate, staged visibility visit postpones the
  // actors' wakes. The main visit has ordinary, freely moving actors.
  if(fixture)for(let j=0;j<3;j++)
    check(g.stand(j,...fixture.place,...fixture.pose.slice(0,2))&&g.stand(j),'cannot reserve asleep actor');
  for(const name of ['keydown','keyup'])addEventListener(name,e=>{
    history.keys.push([name,e.code,e.isTrusted,g.clock().steps]);
  },true);
  d.controls={words:'keys',name:'J3 walk',read(b,s){
    check(s===d.session&&commands[b.steps],'missing input '+b.steps);
    history.moves++;
    return commands[b.steps];
  }};
  check(g.source(d.controls),'input not attached');
  function to(k){
    const ms=1000+(k+.5)*1000/hz;
    check(ms>d.now,'backwards display');
    d.loops[0](d.now=ms);
    const c=g.clock();
    check(c.steps===k&&Math.abs(c.alpha-.5)<1e-8,'clock '+k);
  }
  function advance(k){while(k-g.clock().steps>58)to(g.clock().steps+58);to(k);}
  d.stop=k=>{
    if(k-g.clock().steps>120){
      g.setFormat({width:320,height:180});advance(k-30);g.setFormat(size);
    }
    advance(k);
  };
  d.state=()=>{
    const n=g.night(),u=g.screen(),b=d.session.body.state;
    const [,image,strip,blank,tiles]=tablet.children;
    const torch=d.scene.children.find(l=>l.isSpotLight&&l.map);
    const root=d.scene.getObjectByName('night creatures');
    check(!r.getContext().isContextLost()&&n.phase==='night'&&b.steps===g.clock().steps,'lost game');
    check((!mist||mist.visible===n.effects.haze)&&n.seed===83,'alarm and drawing out of step '+b.steps);
    const actors=root.children.slice(0,3).map(a=>[a.name,a.visible,...a.position.toArray()]);
    const uM=mist?.material.uniforms;
    const spot=mist?.visible?{on:uM.uTorchOn.value,t:uM.uT.value,level:uM.uLevel.value,alpha:g.clock().alpha,
      pos:uM.uTorchPos.value.toArray(),at:torch.position.toArray(),aim:torch.target.position.clone().sub(torch.position).normalize().toArray(),
      dir:uM.uTorchDir.value.toArray()}:null;
    if(spot)check(spot.on===+torch.visible&&(!torch.visible||
      [0,1,2].every(i=>spot.pos[i]===spot.at[i]&&Math.abs(spot.aim[i]-spot.dir[i])<1e-9)),'previous flashlight pose '+b.steps);
    return {k:b.steps,t:n.t,rule:n.step,room:n.player.room,light:n.lit,fx:n.effects,jobs:n.faults,spot,
      phase:b.phase,hidden:b.hidden,torch:b.torch,beam:torch.visible,pose:[b.x,b.z,b.yaw,b.pitch,b.eye],
      camera:camera.matrixWorld.toArray(),actors,awake:n.creatures.map(c=>c.awake),message:u.prompt,
      panel:[u.tablet,tablet.visible,image.visible,strip.visible,blank.visible,tiles.visible],
      words:u.tabletWords,feed:u.feed.drawn,tell:g.things().tellLight.tells.find(t=>t.code==='J3'),
      mist:mist?{visible:mist.visible,mask:mist.layers.mask,depthWrite:mist.material.depthWrite,
        depthTest:mist.material.depthTest,transparent:mist.material.transparent}:null};
  };
  d.omit=(what,on)=>{
    if(what==='mist'){
      check(mist?.visible,'no active mist');
      if(on){check(mist.layers.mask===1,'not normal');mist.layers.set(31);}
      else {check(mist.layers.isEnabled(31),'not suppressed');mist.layers.set(0);}
    }else{
      // This test API masks the geometry, not the Lamplighter's light.
      check(window.__gameXR.leaveOut(what,on)>0,'actor not masked');
    }
  };
  d.redraw=()=>{const k=g.clock().steps;d.loops[0](d.now);check(k===g.clock().steps,'extra tick');};
}

export async function enterEyes({height,pitch,steps,dark}){
  const d=window.__court,G=window.__game,X=window.__gameXR,H=window.__headset,check=d.check;
  const start=G.clock().steps;
  H.position.set(0,height,0);H.quaternion.set(Math.sin(pitch/2),0,0,Math.cos(pitch/2));
  for(const k of ['left','right']){
    const c=H.controllers[k];
    c.position.set(k==='left'?-.22:.22,height-.30,-.33);
    c.quaternion.set(Math.sin(pitch/2),0,0,Math.cos(pitch/2));
  }
  d.advanceXR=async n=>{
    const before=G.clock().steps;
    let t;
    do{
      const count=Math.min(60,n);X.hold(true,count||1);d.calls++;t=await X.after(count);
      check(t.presenting&&t.source==='VR sticks and hands'&&t.views===2&&t.wish.hands===2,'no stereo input');
      d.history.poses.push([t.game.steps,count,t.game.x,t.game.z,t.head.yaw,t.head.pitch,t.game.torch]);
      n-=count;
    }while(n>0);
    return [before,t.game.steps];
  };
  X.hold(true,1);d.resumeXR();check(await X.enter(),'enter failed');
  await d.advanceXR(0);
  check(start===G.clock().steps,'drift on XR entry');
  const record={device:H.name,from:start};
  if(dark){
    // R470: the XR source starts with its own flashlight on even if
    // the body entered dark. Observe the first step, then use the real
    // trigger. Finish before the next rule update; never set game state.
    const right=H.controllers.right;
    const read=pressed=>{
      const x=X.state();
      return [x.game.steps,pressed,x.wish.flashlight,x.game.torch,x.torch.on,G.night().player.flashlight];
    };
    record.switch=[read(0)];
    await d.advanceXR(1);
    record.switch.push(read(0));
    check(X.state().game.torch&&!G.night().player.flashlight,'entry relight changed');
    right.setButtonValueImmediate('trigger',1);
    await d.advanceXR(1);
    record.switch.push(read(1));
    right.setButtonValueImmediate('trigger',0);
    await d.advanceXR(steps-2);
    record.switch.push(read(0));
    check(!X.state().game.torch&&!X.state().torch.on&&!G.night().player.flashlight,'trigger did not extinguish the beam');
    console.log('XR flashlight at entry',JSON.stringify(record.switch));
  }else await d.advanceXR(steps);
  return {...record,to:G.clock().steps,pose:X.state().head};
}

export async function eyes(){
  const d=window.__court,X=window.__gameXR;
  d.calls++;
  const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
  const t=f.state;
  d.check(t.counts.pictures===p.state.counts.pictures&&t.game.steps===p.state.game.steps&&
    t.game.steps===window.__game.clock().steps&&t.phase==='night'&&t.views===2,'drift in XR probe');
  return {url:f.url,gl:p.eyes,state:d.state(),
    eyes:{step:t.game.steps,head:t.head,frame:t.counts.pictures,veil:t.veil,rig:t.rig,beam:t.torch.on,
      room:t.game.room??null,settings:t.settings.light,views:t.views}};
}
