// Lead QA 13. These functions run inside an isolated copy of the compiled
// game. Supply display timestamps, not actor placements or rule changes.
// Draw via the normal page loop, not renderFrame (which is for film takes).
export function observePage(){
  const data=window.__court={scenes:new Set(),loops:[],renderers:[]};
  const dev=window.__THREE_DEVTOOLS__=new EventTarget();
  dev.addEventListener('observe',({detail:r})=>{
    if(r.isScene)data.scenes.add(r);
    if(!r.isWebGLRenderer)return;
    data.renderers.push(r);
    const original=r.setAnimationLoop;
    // Keep this one test page still between callbacks, including on the
    // title. No extra title steps sneak into times used by the dust.
    r.setAnimationLoop=function(cb){
      if(typeof cb==='function'){data.loops.push(cb);return;}
      return original.call(this,cb);
    };
  });
}

export function title(){
  const d=window.__court,g=window.__game;
  if(d.loops.length!==1||d.renderers.length!==1||g.clock().pictures)throw Error('uncontrolled display');
  d.scene=[...d.scenes].find(s=>s.getObjectByName('night creatures'));
  d.mesh=d.scene.getObjectByName('night creatures').getObjectByName('the Statue, one mesh');
  d.now=1000;
  // R421 accepts Enter only after two uncovered title pictures.
  d.loops[0](d.now);
  d.loops[0](d.now);
  return [d.mesh.isSkinnedMesh,d.mesh.parent.name,g.screen().starts.key,g.clock().steps];
}

export function walk({hz,target,sw,door,which,start,press,stop,look,blank,breakAt,resumeAt}){
  const g=window.__game,d=window.__court;
  const check=(ok,k)=>{if(!ok)throw Error(k);};
  check(g.night().phase==='night' && !g.clock().steps,'not a fresh night');
  d.which=which;d.hz=hz;d.count=0;
  g.onSounds((sounds,told,s)=>{d.session=s;});
  const wall=which==='room';
  check(g.source({name:'QA 13 walk through D20',read(b,s){
    const k=b.steps;
    check(k===d.count++ && s===d.session,'missing body or rule step');
    if(!k)d.start=[b.x,b.z,b.yaw];
    if(b.px>door.x && b.x<=door.x){
      check(!d.cross && Math.abs(b.z-door.y)<door.w/2,'missed door');
      d.cross=[k,b.x,b.z];
    }
    const face=([x,z])=>Math.atan2(b.x-x,b.z-z)-b.yaw;
    const yaw=k===look?face(target):wall&&k===126?-b.yaw:wall&&k===stop?face(sw):0;
    const use=wall && k===press;
    if(use){
      d.prompt=b.prompt;
      check(b.focus?.kind==='switch' && b.prompt==='E: light on','no switch');
    }
    if(k===look+1)d.watching=[b.x,b.z,b.yaw];
    if(d.watching)check([b.x,b.z,b.yaw].every((v,i)=>v===d.watching[i]),'observer moved');
    const flashlight=which==='beam' && k>=start && (k<breakAt || k>=resumeAt);
    return {...blank,move:[0,+(k<stop)],turn:[yaw,0],use,flashlight};
  }}),'intent not installed');
  // Rendering at most 58 steps apart avoids the live loop's 60-step
  // cap and debt reset. Sample halfway into each requested body step.
  d.to=k=>{
    const ms=1000+(k+.5)*1000/hz;
    check(ms>=d.now,'backwards display');
    d.loops[0](d.now=ms);
    const c=g.clock();
    check(c.steps===k && d.count===k && Math.abs(c.alpha-.5)<1e-8,'display step '+JSON.stringify(c));
  };
  d.advance=k=>{
    while(k-g.clock().steps>58)d.to(g.clock().steps+58);
    d.to(k);
  };
}

// The moon-facing high point and the screen boxes come from the actual
// skin at this draw, including the live interpolation and joint rotations.
// For conservative part counts expand *each* projected box by two pixels.
// A pixel in more than one class is never assigned to either one.
export function installReadback({width,height,plinth,lamps,moon,torch}){
  const g=window.__game,d=window.__court,{scene,mesh}=d;
  const check=(ok,k)=>{if(!ok)throw Error(k);};
  const one=(a,k)=>{check(a.length===1,k+': '+a.length);return a[0];};
  const r=d.renderers[0],gl=r.getContext(),root=mesh.parent;
  const sun=one(scene.children.filter(l=>l.isDirectionalLight),'directional');
  const spot=one(scene.children.filter(l=>l.isSpotLight&&l.map),'flashlight');
  const pool=scene.getObjectByName('night things').children.filter(l=>l.isPointLight);
  const dir=sun.position.clone().sub(sun.target.position).normalize();
  const moonDir=dir.clone().fromArray(moon.dir).normalize().negate();
  check(dir.distanceTo(moonDir)<1e-8 && sun.intensity===moon.lux && sun.castShadow,'moon mismatch');
  check(spot.intensity===torch.candela && spot.castShadow,'spot mismatch');
  check(mesh.receiveShadow && mesh.material.isMeshStandardMaterial,'different receiver');
  const data=mesh.geometry.attributes,vec=dir.clone();
  function project(camera){
    let h=-Infinity,top;
    const bounds={};
    for(let i=0;i<data.position.count;i++){
      const bone=mesh.skeleton.bones[data.skinIndex.getX(i)].name;
      const head=bone==='head';
      check(data.skinWeight.getX(i)===1 && data.part.getW(i)===(head?0:1),'unexpected shadow flag');
      mesh.getVertexPosition(i,vec).applyMatrix4(mesh.matrixWorld);
      const v=vec.dot(dir);
      if(v>h){top={bone,i,world:vec.toArray()};h=v;}
      vec.project(camera);
      check(vec.z>-1 && vec.z<1,'crosses clipping plane');
      const x=(1+vec.x)*width/2,y=(1-vec.y)*height/2;
      const b=bounds[bone]??=[width,height,0,0];
      b[0]=Math.min(b[0],Math.floor(x)-2); b[1]=Math.min(b[1],Math.floor(y)-2);
      b[2]=Math.max(b[2],Math.ceil(x)+2); b[3]=Math.max(b[3],Math.ceil(y)+2);
    }
    check(top.bone==='head' && Object.keys(bounds).length===8,'missing part');
    return {top,bounds};
  }
  function describe(camera){
    const s=d.session,n=s.night,c=n.C[0],b=s.body.state,clock=g.clock(),p=s.creature(0,clock.alpha);
    const drawn=root.position.toArray(),expected=[p.x,plinth*p.up,p.z];
    check(drawn.every((x,i)=>Math.abs(x-expected[i])<1e-9),'wrong displayed pose');
    check(b.steps===clock.steps && !s.over && !n.P.tablet && !b.tablet && root.visible,'not the eye view');
    const lights=pool.filter(l=>l.intensity>0);
    const room=n.roomLitEff(s.R.sculpture);
    check(lights.length===(room?lamps.length:0) && lights.every(l=>lamps.some(a=>
      l.position.toArray().every((v,i)=>v===a[i]) && l.intensity===a[3])),'wrong pool');
    const beam=n.beamOn(c);
    check(spot.visible===b.torch,'wrong torch');
    return {step:b.steps,alpha:clock.alpha,t:n.t,rule:n.step,node:c.node,lit:!!c.lit,mode:c.mode,
      grace:c.graceUntil,awake:c.awake,beam,torch:b.torch,room,rulePosition:n.posOf(c),
      drawn,expected,yaw:root.rotation.y,joints:mesh.skeleton.bones.map(j=>j.quaternion.toArray()),
      camera:camera.matrixWorld.toArray(),view:camera.projectionMatrix.toArray(),
      shadow:sun.shadow.map?.width,lamps:lights.map(l=>l.position.toArray()),...project(camera)};
  }
  const before=mesh.onBeforeRender,after=mesh.onAfterRender;
  let restore=[],test=null;
  const revert=()=>{for(const [color,old] of restore)color.copy(old);restore=[];};
  mesh.onBeforeRender=function(renderer,s,camera,geo,m,group){
    before.apply(this,arguments);
    if(!test || m!==mesh.material)return;
    check(renderer===r && s===scene && camera.isPerspectiveCamera && test.calls++===0,'second view');
    test.pose=describe(camera);
    const lights=r.properties.get(m).uniforms;
    const sameColour=(value,light)=>value.toArray().every((x,i)=>
      Math.abs(x-light.intensity*light.color.toArray()[i])<1e-7);
    const inView=l=>l.position.clone().applyMatrix4(camera.matrixWorldInverse);
    const aim=dir.clone().transformDirection(camera.matrixWorldInverse);
    const sunU=one(lights.directionalLights.value,'sun uniform');
    check(sunU.direction.distanceTo(aim)<1e-6 && sameColour(sunU.color,sun),'wrong directional source');
    if(spot.visible){
      const u=one(lights.spotLights.value,'spot uniform');
      check(u.position.distanceTo(inView(spot))<1e-5 && sameColour(u.color,spot),'wrong flashlight source');
    }else check(!lights.spotLights.value.length,'unexpected spotlight');
    const targets=new Set();
    if(test.source==='moon')targets.add('directionalLights[0].color');
    if(test.source==='beam' && spot.visible)targets.add('spotLights[0].color');
    for(const a of pool.filter(l=>l.intensity>0)){
      const j=one(lights.pointLights.value.flatMap((q,k)=>
        q.position.distanceTo(inView(a))<1e-5 && sameColour(q.color,a)?[k]:[]),'pool slot');
      if(test.source==='room')targets.add('pointLights['+j+'].color');
    }
    test.targets=[...targets].sort();
    test.colors={};
    for(const type of ['directionalLights','spotLights','pointLights']){
      lights[type].value.forEach(({color},i)=>{
        const field=type+'['+i+'].color';
        if(test.mute && targets.has(field)){
          restore.push([color,color.clone()]);color.setRGB(0,0,0);
        }
        test.colors[field]=color.toArray().map(Math.fround);
      });
    }
  };
  mesh.onAfterRender=function(renderer,s,camera,geo,m,group){
    if(test && m===mesh.material){
      try{
        // Read the actual active shader, not just the JS lights or a flag.
        const program=gl.getParameter(gl.CURRENT_PROGRAM);
        check(program===r.properties.get(m).currentProgram.program,'wrong shader');
        for(const [field,rgb] of Object.entries(test.colors)){
          const loc=gl.getUniformLocation(program,field);
          check(loc!==null,'missing '+field);
          const actual=gl.getUniform(program,loc);
          check(rgb.every((c,i)=>actual[i]===c),'wrong GPU colour '+field+': '+actual+' vs '+rgb);
        }
        test.verified=true;
      }finally{revert();}
    }
    after.apply(this,arguments);
  };
  d.sample=(step,source)=>{
    // The normal first draw also binds the material after a light count
    // change. Then A, B, A' at identical timestamps. No render flags,
    // source objects, geometry, pose, or room materials are changed.
    d.advance(step);
    const frames=[];
    for(const mute of [false,true,false]){
      test={source,mute,calls:0};
      try{
        d.to(step);
        check(test.verified && test.calls===1,'Statue not drawn');
        check(!r.contextLosses && !gl.isContextLost() && gl.getError()===gl.NO_ERROR,'GL error');
        check(gl.drawingBufferWidth===width && gl.drawingBufferHeight===height,'size');
        test.image=r.domElement.toDataURL('image/png');
        frames.push(test);
      }finally{revert();test=null;}
    }
    return frames;
  };
  d.finish=()=>{
    mesh.onBeforeRender=before;mesh.onAfterRender=after;
    const history=d.session.story.filter(e=>['wake','light'].includes(e.type));
    check(g.source(null) && !restore.length,'not restored');
    return {start:d.start,cross:d.cross,watching:d.watching,prompt:d.prompt,history,
      count:d.count,clock:g.clock(),samples:gl.getParameter(gl.SAMPLES)};
  };
}
