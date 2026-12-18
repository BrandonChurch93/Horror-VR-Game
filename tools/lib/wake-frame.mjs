// QA 4, in one isolated Chromium tab. Observe, don't synthesize, sound
// events. Drive only through ordinary body commands and display times.
export function attach({hz,commands,watch,who,width,height}){
  const d=window.__court,g=window.__game,tap=window.__tap,a=window.__sound;
  const check=(ok,err)=>{if(!ok)throw Error(err);};
  const renderer=d.renderers[0],scene=d.scene,clock=()=>g.clock().steps;
  const root=scene.getObjectByName('night creatures').getObjectByName(who);
  const trace=d.trace={rows:[],music:[],reads:0,screens:[]};
  check(a.ready()&&a.facts().made&&a.facts().steps===0,'no initial audio state');
  check(root&&g.screen().phase==='night'&&clock()===0&&g.speed()===1,'not at desk');
  tap.watch=watch;tap.step=1;

  // Record the first real gain target on the loop's own downstream node,
  // not just that an AudioBuffer was created. The existing tap calls the
  // native start and stop, recording successes only. No substitute nodes.
  const links=new WeakMap(),gains=new WeakMap();
  const edge=AudioNode.prototype.connect,target=AudioParam.prototype.setTargetAtTime;
  const play=AudioBufferSourceNode.prototype.start;
  AudioNode.prototype.connect=function(...args){
    const v=edge.apply(this,args);
    if(this instanceof AudioBufferSourceNode&&args[0] instanceof GainNode)links.set(this,args[0].gain);
    return v;
  };
  AudioParam.prototype.setTargetAtTime=function(...args){
    const v=target.apply(this,args);
    gains.set(this,args);return v;
  };
  AudioBufferSourceNode.prototype.start=function(...args){
    const len=tap.starts.length,v=play.apply(this,args);
    if(tap.starts.length>len){
      const r=tap.starts[len];
      r.target=gains.get(links.get(this))??null;
      d.context=this.context;
    }
    return v;
  };
  const before=scene.onBeforeRender,meshes=[];
  scene.onBeforeRender=function(r,s,cam,...args){
    if(r===renderer&&s===scene&&cam.isPerspectiveCamera)d.camera=cam;
    return before.call(this,r,s,cam,...args);
  };
  root.traverse(o=>{
    if(!o.isMesh)return;
    check(!o.isInstancedMesh&&o.geometry.attributes.position,'unexpected geometry');
    meshes.push(o);
    const old=o.onBeforeRender;
    o.onBeforeRender=function(r,s,c,...args){
      if(r===renderer&&s===scene&&d.camera===c)d.drawn.add(o);
      return old.call(this,r,s,c,...args);
    };
  });
  check(meshes.length,'no body');
  // Negative forward depth for every vertex proves the whole body lies
  // behind the camera plane. A vertex projecting inside the rectangle
  // alone does NOT prove visibility through intervening geometry.
  function pose(){
    const cam=d.camera,p=root.position.clone();
    check(cam?.isPerspectiveCamera&&!renderer.xr.isPresenting,'wrong camera');
    const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
    let vertices=0,inFrame=0,behind=0;
    for(const o of meshes){
      for(let i=0;i<o.geometry.attributes.position.count;i++){
        o.getVertexPosition(i,p).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse);
        const depth=-p.z;check(Number.isFinite(depth),'non-finite depth');vertices++;
        lo[2]=Math.min(lo[2],depth);hi[2]=Math.max(hi[2],depth);
        if(depth<=0)behind++;
        if(depth<cam.near||depth>cam.far)continue;
        p.applyMatrix4(cam.projectionMatrix);
        if(Math.abs(p.x)<=1&&Math.abs(p.y)<=1)inFrame++;
        lo[0]=Math.min(lo[0],p.x);hi[0]=Math.max(hi[0],p.x);
        lo[1]=Math.min(lo[1],p.y);hi[1]=Math.max(hi[1],p.y);
      }
    }
    return {vertices,inFrame,behind,lo,hi,models:meshes.length,drawn:d.drawn.size,enabled:root.visible,
      at:root.position.toArray(),camera:cam.matrixWorld.toArray(),projection:cam.projectionMatrix.toArray()};
  }
  g.onScreen(q=>trace.screens.push(q));
  g.onSounds((sounds,told,s)=>{
    check(!d.session||d.session===s,'session changed');
    d.session=s;
    const f=a.facts(),n=trace.rows.length+1;
    check(f.steps===n&&f.context==='running'&&tap.step===n,'audio callback '+n);
    trace.rows.push(window.__wakeRow(sounds,told,s));
    trace.music.push({n,keys:f.loops.filter(k=>k.startsWith('music ')),dropped:f.dropped,
      late:f.lateSteps,ear:f.earSteps,level:f.level});
    tap.step=n+1;
  });
  check(g.source({words:'keys',read(b,s){
    check(s===d.session&&b.steps===trace.reads&&commands[b.steps],'missing step '+b.steps);
    return commands[trace.reads++];
  }}),'source refused');
  function advance(k){
    d.camera=null;d.drawn=new Set();
    const ms=1000+(k+.5)*1000/hz;
    check(ms>d.now,'step order');
    d.loops[0](d.now=ms);
    check(clock()===k&&Math.abs(g.clock().alpha-.5)<1e-7,'clock '+clock()+' vs '+k);
  }
  const set=(w,h)=>{
    const canvas=renderer.domElement;
    if(canvas.width!==w||canvas.height!==h)g.setFormat({width:w,height:h});
    check(canvas.width===w&&canvas.height===h,'size mismatch');
  };
  d.measure=({k,photo})=>{
    if(k-clock()>58||!photo)set(256,144);
    // A long idle spell can otherwise queue hundreds of software draws
    // before the first screenshot. Drain the existing canvas periodically
    // without advancing the simulation or changing the captured size.
    const drain=()=>check(renderer.domElement.toDataURL('image/png').length>22,'empty canvas');
    let batches=0;
    while(k-clock()>58){
      advance(clock()+58);
      if(++batches%32===0)drain();
    }
    if(photo)set(width,height);
    advance(k);
    if(photo)drain();
    const s=d.session,b=s.body.state,night=g.night(),f=a.facts();
    check(!s.brain&&!renderer.getContext().isContextLost(),'lost player or context');
    check(b.steps===Math.min(k,commands.length),'different body clock');
    return {t:s.night.t,k,clock:g.clock(),phase:night.phase,room:night.player.room,
      caught:night.caught,body:b.steps,torch:b.torch,view:pose(),lens:[b.x,b.z,b.eye,b.yaw,b.pitch],
      viewport:[renderer.domElement.width,renderer.domElement.height],audioSteps:f.steps,
      contextAt:d.context?.currentTime??null};
  };
}

export async function finish(){
  const d=window.__court;
  return {trace:d.trace,facts:window.__sound.facts(),end:window.__game.night().result,
    audio:await window.__tap.result()};
}
