// First burst pipe. All three functions execute only inside the local QA
// tab. No replacement input source, rule edits or staged creatures.
// Observe the worker before the page can receive its first cue. Keep
// identity (not just sample count) through to the native source's buffer.
export function listen(){
  const names=new WeakMap(),workers=new WeakSet();
  const bank=window.__pipeBank={names,count:0,done:0,unknown:0,untrusted:0,workers:0};
  const post=Worker.prototype.postMessage;
  Worker.prototype.postMessage=function(...args){
    if(!workers.has(this)){
      workers.add(this);bank.workers++;
      this.addEventListener('message',ev=>{
        const {name,cue,done}=ev.data;
        if(!ev.isTrusted)bank.untrusted++;
        if(done===true)bank.done++;
        else if(cue&&typeof name==='string'){names.set(cue,name);bank.count++;}
        else bank.unknown++;
      },true);
    }
    return post.apply(this,args);
  };
}

export function atTitle(){
  const g=window.__game,d=window.__court,a=window.__tap;
  const b=window.__pipeBank;
  if(!a||!b||!b.count||b.done!==1||b.untrusted||b.unknown)throw Error('cue list not received');
  a.names=b.names;
  const log=d.log={keys:[],screens:[],beats:[],draws:[],bank:{...b,names:undefined}};
  for(const type of ['keydown','keyup','mousemove','mousedown','mouseup']){
    addEventListener(type,e=>{
      const motion=type==='mousemove';
      if(motion&&!e.movementX&&!e.movementY)return;
      log.keys.push({k:g.clock().steps,type,value:motion?[e.movementX,e.movementY]:e.code??e.button,
        trusted:e.isTrusted,repeat:!!e.repeat,locked:g.mouse().locked,phase:g.screen().phase});
    },true);
  }
  g.onScreen(phase=>log.screens.push({phase,k:g.clock().steps,beat:log.beats.length}));

  // Like wake-frame: first follow the real connection and gain target.
  // Forward calls before making any observation, including the PCM tap.
  const links=new WeakMap(),gains=new WeakMap(),starts=new WeakMap();
  const edge=AudioNode.prototype.connect,target=AudioParam.prototype.setTargetAtTime;
  const play=AudioBufferSourceNode.prototype.start;
  AudioNode.prototype.connect=function(...args){
    const v=edge.apply(this,args);
    if(this instanceof AudioBufferSourceNode&&args[0] instanceof GainNode)links.set(this,args[0].gain);
    return v;
  };
  AudioParam.prototype.setTargetAtTime=function(...args){
    const v=target.apply(this,args);
    gains.set(this,args);
    const row=starts.get(this);
    if(row)row.later.push([a.step,...args]);
    return v;
  };
  AudioBufferSourceNode.prototype.start=function(...args){
    const i=a.starts.length,v=play.apply(this,args);
    if(a.starts.length>i){
      const row=a.starts[i],gain=links.get(this);
      row.target=gains.get(gain)??null;
      if(gain&&row.cue.startsWith('music.listener.')){starts.set(gain,row);row.later=[];}
      d.context=this.context;
    }else log.unmapped=(log.unmapped??0)+1;
    return v;
  };
  return log.bank;
}

export function monitor({hz,period,width,height}){
  const g=window.__game,d=window.__court,a=window.__tap,sound=window.__sound;
  const log=d.log,r=d.renderers[0],canvas=r.domElement,clock=()=>g.clock().steps;
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const cam=d.scene.children.find(c=>c.isCamera&&c.getObjectByName('tablet'));
  const actors=d.scene.getObjectByName('night creatures'),who=actors.getObjectByName('listener');
  check(cam?.isPerspectiveCamera&&who&&window.__gameXR.leaveOut,'missing camera or Listener');
  check(!clock()&&g.screen().phase==='night'&&g.speed()===1&&g.mouse().locked,'not a normal start');
  check(sound.ready()&&sound.facts().made&&!sound.facts().steps,'audio not ready');
  const meshes=[],drawn=new Set();
  who.traverse(m=>{
    if(!m.isMesh)return;
    meshes.push(m);
    const before=m.onBeforeRender;
    m.onBeforeRender=function(renderer,scene,c,...args){
      if(renderer===r&&scene===d.scene&&c===cam)drawn.add(m);
      return before.call(this,renderer,scene,c,...args);
    };
  });
  check(meshes.length>0,'empty Listener');
  a.step=1;
  g.onSounds((sounds,told,s)=>{
    check(!d.session||s===d.session,'second session');
    d.session=s;
    const n=s.night,b=s.body.state,fx=sound.facts(),id=log.beats.length+1;
    check(a.step===id&&fx.steps===id&&fx.context==='running'&&b.steps===(id-1)*period,'missed step '+id);
    const c=n.C.find(q=>q.id==='listener');
    const cues=sounds.filter(q=>!['breath','heartbeat','creature','fault'].includes(q.what));
    log.beats.push({id,k:b.steps,t:n.t,pose:[b.x,b.z,b.yaw,b.pitch],pace:b.pace,phase:b.phase,
      held:b.hidden,hidden:n.P.hidden,entering:n.P.entering,fixing:n.P.fixing,work:n.jobs.map(j=>[j.code,j.prog,j.fixedAt]),
      listener:{awake:c.awake,mode:c.mode,far:c.dP,at:n.posOf(c),heard:c.heardAt},
      told,cues,loops:fx.loops,steps:fx.steps,ear:fx.earSteps,dropped:fx.dropped,late:fx.lateSteps,
      starts:a.starts.length,level:fx.level,release:fx.letGo});
    a.step=id+1;
  });
  // Only the real player camera is counted, never a tablet feed or shadow pass.
  function projection(){
    let vertices=0,behind=0,inside=0;
    const p=cam.position.clone(),box=[null,null,null,null];
    for(const m of meshes)for(let i=0;i<m.geometry.attributes.position.count;i++){
      m.getVertexPosition(i,p).applyMatrix4(m.matrixWorld).applyMatrix4(cam.matrixWorldInverse);
      vertices++;
      if(p.z>=0)behind++;
      if(-p.z<cam.near||-p.z>cam.far)continue;
      p.applyMatrix4(cam.projectionMatrix);
      if(Math.abs(p.x)<=1&&Math.abs(p.y)<=1)inside++;
      const x=width*(1+p.x)/2,y=height*(1-p.y)/2;
      box[0]=Math.min(box[0]??x,x);box[1]=Math.min(box[1]??y,y);
      box[2]=Math.max(box[2]??x,x);box[3]=Math.max(box[3]??y,y);
    }
    return {vertices,behind,inside,box,meshes:meshes.length,drawn:drawn.size,shown:who.visible,
      at:who.position.toArray(),camera:cam.matrixWorld.toArray(),lens:cam.projectionMatrix.toArray()};
  }
  const size=(w,h)=>{
    if(canvas.width!==w||canvas.height!==h)g.setFormat({width:w,height:h});
    check(canvas.width===w&&canvas.height===h,'wrong canvas size');
  };
  let omitted=false;
  function draw(k,same=false){
    const ms=1000+(k+.5)*1000/hz;
    check((same?ms===d.now:ms>d.now)&&k-clock()<=58,'uncontrolled step');
    drawn.clear();d.loops[0](d.now=ms);
    const c=g.clock();
    check(c.steps===k&&Math.abs(c.alpha-.5)<1e-7,'display clock '+JSON.stringify(c));
    check(!r.getContext().isContextLost()&&!r.xr.isPresenting,'lost flat view');
    log.draws.push([k,c.pictures,canvas.width,omitted,log.beats.length]);
  }
  function dom(text){
    if(!text)return null;
    const found=[...document.querySelectorAll('#screens div')].filter(e=>e.textContent===text&&e.offsetHeight);
    if(found.length!==1)return {count:found.length};
    const e=found[0],rect=e.getBoundingClientRect();
    return {text:e.innerText,x:rect.left,y:rect.top,w:rect.width,h:rect.height,
      inside:rect.left>=0&&rect.top>=0&&rect.right<=innerWidth&&rect.bottom<=innerHeight,
      visible:e.checkVisibility({opacityProperty:true,visibilityProperty:true})};
  }
  function state(){
    const s=d.session,n=g.night(),b=s.body.state,u=g.screen(),f=sound.facts();
    check(!s.brain&&(n.phase!=='night'||b.steps===clock()),'body drift');
    const e=d.scene.children.find(l=>l.isSpotLight&&l.map);
    return {k:clock(),t:n.t,body:b.steps,rule:n.step,phase:n.phase,player:n.player,pose:[b.x,b.z,b.yaw,b.pitch,b.eye],
      bodyPhase:b.phase,focus:b.focus?.o?.code,pace:b.pace,torch:b.torch,light:e.visible,hidden:b.hidden,
      faults:n.faults,water:n.effects.water,caught:n.caught,result:n.result,listener:n.creatures.find(c=>c.id==='listener'),
      view:projection(),pointer:g.mouse(),prompt:u.prompt,bodyPrompt:b.prompt,dom:dom(u.prompt),said:u.said,
      tablet:u.tablet,strip:u.tabletWords,black:u.black,title:u.title,last:u.last,lastDOM:dom(u.last),ready:u.starts,
      viewport:[canvas.width,canvas.height],audio:[f.steps,f.dropped,f.lateSteps,f.context,d.context?.currentTime]};
  }
  d.to=({k,photo})=>{
    check(!omitted&&k>clock(),'bad stop '+k);
    if(k-clock()>58||!photo)size(256,144);
    while(k-clock()>58)draw(clock()+58);
    if(photo)size(width,height);
    draw(k);return state();
  };
  d.mask=on=>{
    check(on!==omitted,'bad mask order');
    const count=window.__gameXR.leaveOut(2,on);omitted=on;
    check(count>=meshes.length&&meshes.every(m=>m.layers.isEnabled(31)===on),'mask failure');
    draw(clock(),true);return {count,state:state()};
  };
  d.done=async()=>{
    check(!omitted,'mask left on');
    return {log,facts:sound.facts(),audio:await a.result(),nights:g.nights()};
  };
  const n=g.night();
  return {phase:n.phase,night:n.night,seed:n.seed,brain:n.brain,player:n.player,open:n.hides.open,mouse:g.mouse()};
}
