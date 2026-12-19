// Lead 957. These functions run on the live page. Keep the exact QA 7
// J7 walk and the two actual headset cameras, not an imagined centre eye.
export function beginCase({commands,hz,size}){
  const d=window.__court,g=window.__game,r=d.renderers[0];
  const check=d.check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const camera=d.scene.children.find(c=>c.isCamera&&c.getObjectByName('tablet'));
  check(camera&&!g.clock().steps&&g.screen().phase==='night'&&g.speed()===1,'wrong camera or time');
  const h=d.history={steps:[],poses:[],moves:0,keys:[],hand:[]};
  g.onSounds((sounds,events,s)=>{
    check(!d.session||d.session===s,'second session');
    d.session=s;h.steps.push(window.__reading(s));
  });
  for(const name of ['keydown','keyup'])addEventListener(name,e=>{
    h.keys.push([name,e.code,e.isTrusted,g.clock().steps]);
  },true);
  d.controls={words:'keys',name:'J7 walk',read(b,s){
    check(s===d.session&&b.steps===h.moves&&commands[b.steps],'no input '+b.steps);
    return commands[h.moves++];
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
    const n=g.night(),b=d.session.body.state,x=r.xr.isPresenting?window.__gameXR.state():null;
    check(n.phase==='night'&&n.seed===97&&b.steps===g.clock().steps&&!r.getContext().isContextLost(),'lost game');
    const views=(x?r.xr.getCamera().cameras:[camera]).map(c=>({
      world:c.matrixWorld.toArray(),projection:c.projectionMatrix.toArray(),
      viewport:x?c.viewport.toArray():[0,0,size.width,size.height]}));
    const actors=d.scene.getObjectByName('night creatures').children.slice(0,3)
      .map(a=>[a.name,a.visible,...a.position.toArray()]);
    const light=d.scene.children.find(l=>l.isSpotLight&&l.map);
    const first=!h.geometry,piece=window.__sampleCase(first);
    if(first)h.geometry=piece.wood.map(({id,geom})=>({id,geom}));
    for(const v of piece.wood)delete v.geom;
    return {k:b.steps,t:n.t,rule:n.step,room:n.player.room,job:n.faults[0],fx:n.effects,lit:n.lit,
      phase:b.phase,hidden:b.hidden,pose:[b.x,b.z,b.yaw,b.pitch,b.eye],torch:b.torch,tablet:b.tablet,
      spot:[light.visible,light.intensity,light.distance,...light.position.toArray(),...light.target.position.toArray()],
      message:x?x.game.prompt:g.screen().prompt,actors,views,piece,xr:x?d.hand(x):null};
  };
  d.hand=s=>{
    const p=s.fix.pieces.J7;
    check(p?.real&&p.parts[0].kind==='handle'&&p.parts[1].kind==='knob','not the case or key');
    return {k:s.game.steps,t:g.night().t,worked:g.night().faults[0].worked,turn:p.turn,
      glove:s.hands.leftShown,grip:s.fix.hand?.grip,held:p.parts.map(a=>!!a.held),
      at:[p.parts[0].handle,p.parts[1].at],use:!!s.intent?.use,grab:s.wish.grab,
      wrist:p.parts[1].turned,shown:g.things().grips.filter(t=>t.code==='J7').map(t=>t.value)};
  };
}

// The standard repair driver asks for one picture at a time. Give the
// renderer one XR callback for each request; no idle controller motion
// or wall time can advance the work while a screenshot is saved.
export function driveCase(per){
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
  d.travel=async upTo=>{
    const w=await F.work({code:'J7',most:120,upTo});
    const f=F.fault('J7');
    d.check(f.worked===upTo,'stalled at '+JSON.stringify(d.hand(w.st)));
    return [upTo,w.pictures,w.used,w.took,w.wayOff,w.rolled,w.dark];
  };
  d.finish=async()=>{
    await F.release('J7','knob');
    // Withdraw the real glove rather than hiding its geometry.
    const h=window.__headset.controllers.left;
    h.position.set(-.26,window.__headset.position.y-.48,-.16);
    X.after=after;
  };
}
