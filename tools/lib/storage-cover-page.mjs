// R539. Page-side controls. No stand(), forced alert, warping, freeze of
// individual actors or write to the session. Photos can skip the actor's
// mesh (not its lamp) for an occlusion control, only at zero elapsed time.
export function walkIn({keys,plan:p,size}){
  const d=window.__court,g=window.__game,r=d.renderers[0];
  const check=d.check=(ok,why)=>{if(!ok)throw Error(why);};
  const h=d.history={rules:[],poses:[],packets:[],phases:[],moves:0,keys:[]};
  check(!g.clock().steps&&g.screen().phase==='night'&&g.speed()===1,'not at the title start');
  g.onScreen(phase=>h.phases.push([phase,g.clock().steps]));
  g.onSounds((sounds,events,s)=>{
    check(!d.session||d.session===s,'changed session');
    d.session=s;
    const n=s.night,b=s.body.state,c=n.C[p.who],j=n.jobs[0];
    h.rules.push(structuredClone({step:b.steps,t:n.t,rule:n.step,
      pos:[b.x,b.z],body:b.phase,job:j?[j.code,j.prog,j.fixedAt]:null,
      input:s.inputs.at(-1),events,sounds,noise:n.sounds,hidden:n.P.hidden,entering:n.P.entering,
      awake:n.C.filter(a=>a.awake).map(a=>a.id),actor:c.id,mode:c.mode,at:n.posOf(c),node:c.node,
      sees:c.sees,heard:c.heardAt,heardHide:c.heardHide,knows:c.knowsHide,
      player:c.ep?.player??false,path:c.dP,gap:c.eP,end:n.done?n.result.caughtBy:null}));
  });
  for(const k of ['keydown','keyup'])addEventListener(k,e=>h.keys.push([k,e.code,g.clock().steps]),true);
  check(g.source({words:'keys',name:'Office to burst pipe',read(b,s){
    check(s===d.session&&b.steps===h.moves&&keys[b.steps],'unexpected key request '+b.steps);
    return keys[h.moves++];
  }}),'input source');
  function to(k){
    const ms=1000+(k+.5)*1000/p.hz;
    check(ms>d.now,'backwards display');d.loops[0](d.now=ms);
    const v=g.clock();
    check(v.steps===k&&Math.abs(v.alpha-.5)<1e-8,'clock drift '+k);
  }
  g.setFormat({width:320,height:180});
  while(p.start-30-g.clock().steps>58)to(g.clock().steps+58);
  to(p.start-30);g.setFormat(size);to(p.start);
  const b=d.session.body.state,n=g.night();
  check(!r.getContext().isContextLost()&&n.phase==='night'&&n.seed===p.seed,'lost night');
  return {step:b.steps,pose:[b.x,b.z,b.yaw,b.pitch,b.eye],torch:b.torch,tablet:b.tablet,
    room:n.player.room,hide:n.hides,job:n.faults[0],order:n.order};
}

export function headset(plan){
  const d=window.__court,g=window.__game,H=window.__headset,X=window.__gameXR,F=window.__fx;
  const L=H.controllers.left,R=H.controllers.right,{check}=d,native=X.after;
  const xyz=q=>[q.x,q.y,q.z],rot=q=>[...xyz(q),q.w];
  const pad=c=>{const a=c.inputSource.gamepad;
    return {pos:xyz(c.position),rot:rot(c.quaternion),axes:[...a.axes],buttons:a.buttons.map(b=>b.value)};};
  const aim=(c,a)=>c.quaternion.set(Math.sin(a/2),0,0,Math.cos(a/2));
  const home=()=>{L.position.set(-.22,plan.eye-.30,-.33);R.position.set(.22,plan.eye-.30,-.33);
    aim(H,0);aim(L,0);aim(R,0);};
  const record=(s,n,tag)=>{
    const a=g.night(),u=g.screen(),w=s.way,j=s.fix.pieces.J4;
    check(s.presenting&&s.views===2&&s.wish.hands===2&&s.source==='VR sticks and hands'&&
      s.seen.now==='visible'&&s.tier==='quest'&&!d.renderers[0].getContext().isContextLost(),'no stereo input');
    const v={n,tag,clock:s.step,frame:s.counts.pictures,phase:s.phase,seen:s.seen.now,views:s.views,
      source:s.source,head:s.head,rig:s.rig,t:a.t,rule:a.step,game:s.game,wish:s.wish,
      raw:{head:[...xyz(H.position),...rot(H.quaternion)],left:pad(L),right:pad(R)},
      use:!!s.intent?.use,grip:s.fix.hand?.grip,light:s.settings.light,beam:s.torch.on,
      veil:s.veil,hide:s.hide,way:{cur:w.cur,drawn:w.drawn,near:w.near,pulses:w.pulses,last:w.last},
      prompt:s.words.prompt,lines:s.words.promptLines,inside:s.words.prompt?X.promptIn():null,
      player:a.player,job:a.faults?.[0],water:a.effects?.water,actor:a.creatures?.[plan.who],
      drawn:u.creatures?.[plan.who],caught:a.caught,result:a.result,catch:s.catch,
      wheel:j?{real:j.real,turn:j.turn,part:j.parts[Math.max(0,j.turn)]}:null};
    d.history.packets.push(structuredClone(v));return v;
  };
  X.after=async (n,tag='align')=>{
    const before=X.state();
    X.hold(true,n||1);d.calls++;
    const t=await native(n);
    check(t.step===before.step+n,'display skipped '+tag);
    if(t.phase==='night')check(t.game.steps===before.game.steps+n,'missed steps '+tag);
    record(t,n,tag);return t;
  };
  d.act=async a=>{
    let s=X.state();
    check(a.n>0&&a.n<=plan.hz,'invalid packet');
    if(a.wheel!==undefined){
      const j=F.piece('J4',s),t=F.part(j);
      if(a.aim)F.light(...t.centre);
      if(a.reach)await F.hand('grip',...F.rim(j,t,a.wheel));
      else F.put('grip',...F.rim(j,t,a.wheel));
    }
    if(a.edge){
      const cur=s.way.cur;
      check(cur?.code==='H4'&&cur.mode===a.edge&&cur.open&&cur.kind==='take','not a take grip');
      await F.hand('grip',...cur.rest);
    }
    if(a.home)home();
    if(a.look!==undefined){
      const y=a.look*Math.PI/360;
      H.quaternion.set(0,Math.sin(y),0,Math.cos(y));
    }
    if(a.grip!==undefined)L.setButtonValueImmediate('squeeze',a.grip);
    if(a.move)L.updateAxes('thumbstick',...a.move);
    if(a.run!==undefined)L.setButtonValueImmediate('thumbstick',a.run);
    if(a.turn!==undefined)R.updateAxes('thumbstick',a.turn,0);
    if(a.trigger!==undefined)R.setButtonValueImmediate('trigger',a.trigger);
    await X.after(a.n,a.tag);
    return d.history.packets.at(-1);
  };
  d.headPixels=n=>{
    const rays=X.headIn(plan.who,n,n);
    check(rays?.length===2,'missing left or right head projection');
    return rays.map(eye=>{
      const runs=[];
      for(const i of eye){
        const last=runs.at(-1);
        if(last&&last[0]+last[1]===i)last[1]++;
        else runs.push([i,1]);
      }
      return runs;
    });
  };
  d.photo=async (mask,omitWords=false)=>{
    const s=X.state(),who=plan.who,before=g.night(),actor=d.scene.getObjectByName('night creatures').children[who];
    const rays=X.headIn(who,128,128);
    const board=omitWords?d.scene.getObjectByName('xr words prompt'):null,prior=board?.layers.mask;
    if(omitWords)check(s.words.prompt&&board?.isMesh&&board.visible&&prior!==2**31,'no prompt to isolate');
    let parts=0;
    try{
      if(mask)parts=X.leaveOut(who,true);
      if(omitWords)board.layers.set(31);
      d.calls++;
      const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
      for(const v of [f.state,p.state])check(v.step===s.step&&v.game.steps===s.game.steps&&v.phase===s.phase&&
        v.counts.pictures===p.state.counts.pictures&&v.game.phase===s.game.phase&&v.views===2&&
        v.words.prompt===s.words.prompt&&v.way.pulses===s.way.pulses,'stereo drift');
      check(JSON.stringify(g.night())===JSON.stringify(before),'time passed in a control draw');
      if(omitWords)check(board.layers.mask===2**31,'prompt mask changed');
      return {url:f.url,mask,parts,probe:p.eyes,frame:f.state.counts.pictures,clock:s.step,
        ...(omitWords?{wordsOut:[board.name,prior,board.layers.mask]}:{}),
        index:d.history.packets.length-1,head:s.head,veil:s.veil,rig:s.rig,eyes:rays?.map(r=>r.length),
        actor:[actor.name,actor.visible,...actor.position.toArray()]};
    }finally{
      if(omitWords)board.layers.mask=prior;
      if(mask)check(X.leaveOut(who,false)===parts&&parts>0,'mesh restore');
    }
  };
  const s=X.state(),j=F.piece('J4',s),t=F.part(j);
  check(t.kind==='wheel'&&s.game.steps===plan.ready,'not at valve');
  return {sweep:t.sweep,centre:t.centre,r:t.r,ready:record(s,0,'ready'),aim:X.hideAim(3)};
}
