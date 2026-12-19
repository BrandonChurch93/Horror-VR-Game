// R454. Inspect the actual triangles on the live page. An image-space
// comparison alone is unreliable on desktop because the grain moves.
export function paPage({commands,hz,size,seed,stereo,hand,wall=false}){
  const d=window.__court,g=window.__game,r=d.renderers[0],scene=d.scene;
  const check=d.check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const camera=scene.children.find(c=>c.isCamera&&c.getObjectByName('tablet'));
  const tablet=camera.getObjectByName('tablet');
  check(!g.clock().steps&&g.screen().phase==='night'&&g.speed()===1,'not at start');
  const h=d.history={steps:[],moves:0,poses:[],keys:[],hand:[]};
  g.onSounds((a,b,s)=>{
    check(!d.session||d.session===s,'new night');
    d.session=s;h.steps.push(window.__reading(s));
  });
  for(const type of ['keydown','keyup'])addEventListener(type,e=>{
    h.keys.push([type,e.code,e.isTrusted,g.clock().steps]);
  },true);
  check(g.source({words:'keys',name:'J9 approach',read(b,s){
    check(s===d.session&&b.steps===h.moves&&commands[b.steps],'missing movement '+b.steps);
    return commands[h.moves++];
  }}),'input source');
  const to=k=>{
    const ms=1000+(k+.5)*1000/hz;
    check(ms>d.now,'display reversed');d.loops[0](d.now=ms);
    const c=g.clock();check(c.steps===k&&Math.abs(c.alpha-.5)<1e-8,'display clock');
  };
  function advance(k){while(k-g.clock().steps>58)to(g.clock().steps+58);to(k);}
  d.stop=k=>{
    if(k-g.clock().steps>120){
      g.setFormat({width:320,height:180});advance(k-30);g.setFormat(size);
    }
    advance(k);
  };
  // Reject only triangles disjoint from the entire test volume. The
  // reader separately checks that every eye and signal vertex is inside.
  const span=[[-.5,1.6],[.8,2.3],[36.1,37.7]];
  function nearby(v){
    const a=v.geometry.attributes.position,i=v.geometry.index;
    const point=camera.position.clone(),vertices=[];
    for(let j=0;j<(i?.count??a.count);j+=3){
      const tri=[];
      for(let k=j;k<j+3;k++)tri.push(point.fromBufferAttribute(a,i?i.getX(k):k)
        .applyMatrix4(v.matrixWorld).toArray());
      if(!span.some(([lo,hi],axis)=>tri.every(p=>p[axis]<lo)||tri.every(p=>p[axis]>hi)))
        vertices.push(...tri.flat());
    }
    return {id:v.name,geom:{vertices,indices:null},source:(i?.count??a.count)/3};
  }
  function pieces(){
    const o=g.things(),{set,colour}=o.tellLight.tells.find(t=>t.code==='J9');
    const batch=scene.getObjectByName('night things: boxes'),c=batch.material.color.clone();
    check(colour===set&&batch.material.depthTest&&batch.material.depthWrite&&!batch.material.transparent,
      'signal state or depth');
    const m=batch.matrixWorld.clone(),marks=[];
    for(let i=0;i<batch.count;i++){
      batch.getColorAt(i,c);
      if('#'+c.getHexString()!==colour)continue;
      batch.getMatrixAt(i,m);m.premultiply(batch.matrixWorld);
      const [x,y,z]=m.elements.slice(12,15);
      if(Math.hypot(x-.15,y-1.37,z-36.9)<1)marks.push({index:i,matrix:m.toArray(),
        glow:batch.geometry.attributes.glow.getX(i)});
    }
    check(marks.length>0&&marks.length<=2,'signal instances: '+JSON.stringify(marks));
    const oak=scene.getObjectByName('sculpture_oak');
    check(oak?.isMesh&&oak.material.depthWrite&&!oak.material.transparent&&oak.material.opacity===1,'oak');
    if(!h.geometry){
      h.geometry=[nearby(oak)];h.span=span;h.oak=oak.matrixWorld.toArray();
      check(h.geometry[0].geom.vertices.length>0,'no cupboard triangles');
    }
    check(h.oak.every((v,i)=>v===oak.matrixWorld.elements[i]),'room moved');
    if(wall){
      const plaster=scene.getObjectByName('sculpture_wall');
      check(plaster?.isMesh&&plaster.visible&&plaster.material.visible&&plaster.material.depthTest&&
        plaster.material.depthWrite&&!plaster.material.transparent&&plaster.material.opacity===1,'wall material');
      if(!h.wall)h.wall={geometry:[nearby(plaster)],world:plaster.matrixWorld.toArray(),side:plaster.material.side};
      check(h.wall.world.every((v,i)=>v===plaster.matrixWorld.elements[i])&&h.wall.side===plaster.material.side,
        'wall moved or changed sides');
    }
    const wood=[{id:oak.name,world:m.identity().toArray(),side:oak.material.side}];
    const actual=['amp_door','amp_face','amp_plug'].map(key=>{
      const part=scene.getObjectByName(key+'@J9');
      return part?{name:part.name,on:part.visible,world:part.matrixWorld.toArray()}:null;
    });
    return {...marks[0],marks,colour,wood,actual,grips:o.grips.filter(t=>t.code==='J9'),
      lamp:[o.tellLight.code,o.tellLight.at,o.tellLight.strength,o.tellLight.hand]};
  }
  d.state=()=>{
    const n=g.night(),b=d.session.body.state,u=g.screen(),x=r.xr.isPresenting?window.__gameXR.state():null;
    check(n.phase==='night'&&n.seed===seed&&b.steps===g.clock().steps&&!r.getContext().isContextLost(),'lost game');
    const views=(x?r.xr.getCamera().cameras:[camera]).map(c=>({
      world:c.matrixWorld.toArray(),projection:c.projectionMatrix.toArray(),
      viewport:x?c.viewport.toArray():[0,0,size.width,size.height]}));
    const message=x?x.game.prompt:u.prompt;
    const print=!x&&message?[...document.querySelectorAll('div')].filter(y=>!y.childElementCount&&
      y.textContent===message&&getComputedStyle(y).visibility==='visible'&&+getComputedStyle(y).opacity>0)
      .map(v=>{const a=v.getBoundingClientRect();return [a.x,a.y,a.width,a.height];}):[];
    const [,image,strip,blank,tiles]=tablet.children,spot=scene.children.find(v=>v.isSpotLight&&v.map);
    return {k:b.steps,t:n.t,rule:n.step,room:n.player.room,job:n.faults[0],fx:n.effects,lit:n.lit,
      pose:[b.x,b.z,b.yaw,b.pitch,b.eye],torch:b.torch,tablet:b.tablet,message,print,words:u.tabletWords,
      panel:[u.tablet,tablet.visible,image.visible,strip.visible,blank.visible,tiles.visible],
      views,piece:pieces(),beam:[spot.visible,spot.intensity,...spot.position.toArray(),...spot.target.position.toArray()],
      xr:x?d.hand(x):null,calls:r.info.render.calls,triangles:r.info.render.triangles,programs:r.info.programs.length};
  };
  d.hand=s=>{
    const p=s.fix.pieces.J9;
    check(p?.parts.length===2,'missing PA controls');
    return {k:s.game.steps,t:g.night().t,worked:g.night().faults[0].worked,turn:p.turn,real:!!p.real,
      adopted:p.adopted,drawn:p.drawn,travel:p.parts.map(v=>v.local),
      grip:s.fix.hand?.grip,held:p.parts.map(v=>!!v.held),kinds:p.parts.map(v=>v.kind),hand,
      at:p.parts.map(v=>v.handle),use:!!s.intent?.use,grab:s.wish.grab,light:s.settings.light,
      shown:g.things().grips.filter(t=>t.code==='J9').map(t=>t.value)};
  };
}

// Hold the tracked controller at one position across several rule updates,
// including two release/re-grip cycles, before following the pieces.
export function operate({per,hand}){
  const d=window.__court,X=window.__gameXR,F=window.__fx;
  X.hold(true,per);
  const after=X.after;
  X.after=async n=>{
    d.check(n>=0&&n<=per,'multiple pictures');
    d.calls++;
    const s=await after(n);
    d.check(s.presenting&&s.phase==='night'&&s.hold===per&&s.views===2,'lost hand');
    d.history.hand.push(d.hand(s));return s;
  };
  const h=window.__headset.controllers[hand];
  d.retake=async()=>{
    const x=await F.touch('J9');
    const start=d.hand(x),moves=[];
    for(const pressed of [1,0,1,0,1]){
      h.setButtonValueImmediate('squeeze',pressed);
      for(let i=0;i<5;i++)moves.push(d.hand(await X.after(1)));
    }
    const last=moves.at(-1);
    console.log('Still grip',start.worked,last.worked);
    return {start,end:last,count:moves.length};
  };
  d.travel=async upTo=>{
    const w=await F.work({code:'J9',most:100,upTo}),f=F.fault('J9');
    d.check(f.worked===upTo,'stalled at '+JSON.stringify(d.hand(w.st)));
    return [upTo,w.pictures,w.used,w.took,w.wayOff,w.dark];
  };
  d.finish=async()=>{
    await F.release('J9',F.piece('J9').parts[1].kind);
    h.position.set(hand==='left'?-.26:.26,window.__headset.position.y-.48,-.16);
    X.after=after;
  };
}
