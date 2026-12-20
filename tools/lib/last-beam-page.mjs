// R478. Observers installed AFTER the two title pictures, before Enter.
// The original display loop, keyboard, body, rules and renderer do all the
// work. No developer pose, replacement source, timer or result assignment.
export function observeBeam({commands,hz,period,seed,speed,width,height,patchBulb=false,cadence=null,
  allowEarlyEnd=false,lookUntil=577.25}){
  const d=window.__court,g=window.__game,r=d.renderers[0],v=r.domElement;
  const check=(ok,why)=>{if(!ok)throw Error(why);};
  const o=d.record={phases:[],keys:[],ticks:[],beats:[],senses:[],traces:[],draws:[]};
  const plan=new Map(commands),locked=()=>document.pointerLockElement===v;
  check(v===document.getElementById('view')&&g.speed()===speed,'canvas or clock');
  const base=g.clock().steps,scene=d.scene;
  const rig=scene.getObjectByName('night creatures').getObjectByName('lamp');
  const torch=scene.children.find(c=>c.isSpotLight&&c.map);
  const group=scene.getObjectByName('night things'),chain=group.getObjectByName('front door chain');
  const boxes=group.getObjectByName('night things: boxes');
  const meshes=[],heads=[],bulbs=[];
  rig.traverse(m=>{
    if(!m.isMesh)return;
    check(!m.isSkinnedMesh&&!m.isInstancedMesh&&!m.morphTargetInfluences,'nonrigid mesh');
    const j=meshes.push(m)-1;
    if(m.geometry.type==='SphereGeometry'&&m.material.isMeshStandardMaterial)heads.push(j);
    if(m.material.isMeshBasicMaterial)bulbs.push(j);
    const before=m.onBeforeRender;
    m.onBeforeRender=function(renderer,s,cam,geometry,material,...args){
      if(renderer===r&&scene===s&&material===m.material)d.calls.push([cam,j]);
      return before.call(this,renderer,s,cam,geometry,material,...args);
    };
  });
  check(heads.length===1&&bulbs.length===1&&torch&&chain&&boxes,'unexpected scene');
  o.rig={head:heads[0],bulb:bulbs[0],parts:meshes.map(m=>({name:m.name,type:m.geometry.type,
    vertices:Array.from(m.geometry.attributes.position.array)}))};
  const before=scene.onBeforeRender;
  scene.onBeforeRender=function(renderer,s,cam,...args){
    // The final perspective view is the guard. A tablet feed, when up,
    // is drawn BEFORE this and has a different camera.
    if(renderer===r&&s===scene&&cam.isPerspectiveCamera)d.cam=cam;
    return before.call(this,renderer,s,cam,...args);
  };
  function geom(){
    const c=d.cam;
    return {shown:rig.visible,at:rig.position.toArray(),near:c.near,far:c.far,
      eye:c.position.toArray(),view:c.matrixWorldInverse.toArray(),projection:c.projectionMatrix.toArray(),
      calls:meshes.map((_,j)=>d.calls.filter(([cam,i])=>cam===c&&i===j).length),
      matrices:meshes.map(m=>m.matrixWorld.toArray())};
  }
  function links(){
    const end=boxes.count*16;
    return {at:chain.position.toArray(),rx:chain.rotation.x,group:group.visible,visible:boxes.visible,
      count:boxes.count,m:Array.from(boxes.instanceMatrix.array.slice(end-160,end))};
  }
  function dom(text){
    if(!text)return null;
    const a=[...document.querySelectorAll('#screens div')].filter(e=>e.textContent===text&&e.offsetHeight>0);
    if(a.length!==1)return {n:a.length};
    const e=a[0],b=e.getBoundingClientRect();
    return {text:e.innerText,visible:e.checkVisibility({opacityProperty:true,visibilityProperty:true}),
      rect:[b.left,b.top,b.right,b.bottom]};
  }
  for(const type of ['keydown','keyup','mousemove','mousedown','mouseup'])addEventListener(type,e=>{
    const command=type==='mousemove'?[type,e.movementX,e.movementY]:[type,e.code??e.button];
    o.keys.push([d.s?.body.state.steps??null,command,e.isTrusted,!!e.repeat,locked()]);
  },true);
  function send(k){
    const group=plan.get(k);
    if(!group)return;
    check(locked()&&d.s.body.state.steps===k,'input step or pointer lock');
    for(const [type,value,y] of group){
      window.dispatchEvent(type==='mousemove'?new MouseEvent(type,{movementX:value,movementY:y,buttons:0}):
        new KeyboardEvent(type,{code:value,cancelable:true,repeat:false}));
    }
  }
  g.onScreen(phase=>o.phases.push([phase,g.clock().steps,g.clock().pictures]));
  g.onSounds((sounds,told,s)=>{
    if(!d.s){
      d.s=s;
      // First callback precedes the first movement. Keep the same inputs
      // and return value, copying state only after the real step returns.
      const body=s.body,original=body.step;
      body.step=function(...args){
        const result=original.apply(this,args),b=this.state;
        check(b.steps===o.traces.length+1,'lost movement');
        o.traces.push([b.steps,b.x,b.z,b.eye,b.yaw,b.pitch,b.phase,b.torch,b.tablet,b.hidden]);
        // Between rule readings, queue events only after the real step
        // and its trace. The next source.read consumes them, even when
        // a single display callback advances many movements.
        if(b.steps%period!==0&&!s.over)send(b.steps);
        return result;
      };
    }
    const b=s.body.state,k=b.steps,clock=g.clock();
    check(s===d.s&&k===period*o.beats.length&&clock.steps===base+k,'session or clock');
    // Only a motion proof changes stride. Resume normal batching after
    // the last exported step to verify the rest of a surviving night.
    const rolling=cadence?.ranges
      ?cadence.ranges.some(([from,until])=>k>=from&&k<until)
      :cadence&&k>=cadence.from&&k<(cadence.until??Infinity);
    const stride=rolling?cadence.step:speed;
    check(s.seed===seed&&s.brain===null&&s.source.name==='keyboard and mouse'&&locked()&&
      g.speed()===stride&&s.cfg.night===720&&s.cfg.dt===period/hz,'unexpected input or rules');
    o.ticks.push([clock.steps,clock.pictures,k,s.seed,s.brain,s.source.name,locked(),g.speed()]);
    o.beats.push(window.__stamp(s,sounds,told));
    o.senses.push(window.__sense(s,sounds));
    // These are the keys due AFTER the rule sampler and BEFORE this
    // movement. The next sampler, not this one, can see the new beam.
    send(k);
  });
  function draw(full){
    const w=full?width:width/4,h=full?height:height/4;
    if(v.width!==w)g.setFormat({width:w,height:h});
    d.cam=null;d.calls=[];
    const start=g.clock().steps,batch=g.speed();
    d.loops[0](d.now+=1000/hz);
    const a=g.clock(),phase=g.screen().phase;
    check(d.cam&&a.alpha===0&&a.pictures===o.draws.length+3&&a.steps>start,'display slip');
    check(!r.xr.isPresenting&&!r.getContext().isContextLost()&&v.width===w&&v.height===h,'display');
    o.draws.push([a.pictures,start,a.steps,batch,w,phase]);
  }
  d.inspect=({t,tail=false,full=false,name})=>{
    if(t!==undefined){
      const stop=t*hz+1;
      check(g.screen().phase==='night'&&Number.isInteger(t*hz/period)&&base+stop>g.clock().steps,'bad stop');
      g.holdAt(t*hz/period+1);
      while(base+stop-g.clock().steps>speed&&g.screen().phase==='night')draw(false);
      if(g.screen().phase==='night')draw(full);
      // Keep an earlier real ending, including a catch on a small draw.
      // Never advance to a predicted win after the game has ended.
      check(g.clock().steps===base+stop||
        (allowEarlyEnd&&g.screen().phase!=='night'&&g.clock().steps<base+stop),'missed stop at '+t);
    }else if(tail){
      // The 14 body steps remaining in the group contain NO rules
      // callback. Photograph the final free step, not just its sampler.
      const count=o.beats.length;
      g.holdAt();g.speed(period-1);
      try{draw(full);}finally{g.speed(speed);}
      check(o.beats.length===count&&g.screen().phase==='night','extra rule tick');
    }else{
      g.holdAt();draw(full);
    }
    const a=g.clock(),n=g.night(),u=g.screen(),b=d.s.body.state;
    const ending=n.phase!=='night';
    if(full)check(v.toDataURL('image/png').length>22,'canvas read');
    return {name,clock:a,phase:n.phase,t:n.t,step:n.step,body:b.steps,gameClock:n.clock,
      screen:{prompt:u.prompt,said:u.said,hidden:u.hidden,black:u.black,title:u.title,
        words:u.words,last:u.last,starts:u.starts,tablet:u.tablet,dot:u.dot},
      dom:dom(u.prompt||u.words||(u.title?u.last:'')),torch:torch.visible,player:n.player,
      lamp:n.creatures[1],caught:n.caught,links:ending?links():null,
      ...(allowEarlyEnd&&full&&v.width!==width?{small:true}:{}),
      view:n.phase==='caught'||(n.phase==='night'&&n.t>=566.75&&n.t<=lookUntil)?geom():null};
  };
  g.holdAt(0);
  return {base,clock:g.clock(),keys:g.screen().starts,title:g.screen().title,links:links(),
    ...(patchBulb?{bulb:o.rig.bulb}:{})};
}

// Keep the browser's full precision. Transmit one compressed payload
// rather than letting the protocol convert every coordinate separately.
export async function collectBeam(){
  const d=window.__court,g=window.__game,s=d.s;
  const json=JSON.stringify({...d.record,inputs:s.inputs,story:s.story,final:s.state(),
    history:g.nights(),ending:g.clock(),losses:g.info().gl.losses});
  const zip=new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'));
  const b=new Uint8Array(await new Response(zip).arrayBuffer());
  let text='';
  for(let j=0;j<b.length;j+=16384)text+=String.fromCharCode(...b.subarray(j,j+16384));
  return btoa(text);
}
