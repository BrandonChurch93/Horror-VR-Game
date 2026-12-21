// R500. Observe a real game from the title. Three's callback runs unchanged
// on headset frames. For flat play feed only the requested display times,
// including a display with no movement between Enter and the first step.
export function watchDisplay(){
  const d=window.__nightTest={scenes:[],now:1000};
  const dev=window.__THREE_DEVTOOLS__=new EventTarget();
  dev.addEventListener('observe',({detail:r})=>{
    if(r.isScene)d.scenes.push(r);
    if(!r.isWebGLRenderer)return;
    d.r=r;
    const install=r.setAnimationLoop;
    r.setAnimationLoop=function(fn){
      if(!fn)return install.call(this,fn);
      d.flat=fn;
      return install.call(this,(ms,...rest)=>{
        if(r.xr.isPresenting){d.now=ms;fn(ms,...rest);}
      });
    };
  });
}

export function observe({hz,per,seed,from,to,first,eye,height,walk,release,late,black,end}){
  const A=window.__game,X=window.__gameXR,d=window.__nightTest;
  const H=window.__headset,L=H.controllers.left,R=H.controllers.right;
  const scene=d.scenes.find(s=>s.getObjectByName('night creatures'));
  const light=scene.children.find(o=>o.isSpotLight&&o.map);
  const check=(v,msg)=>{if(!v)throw Error(msg);};
  const rec=d.rec={keys:[],changes:[],beats:[],rows:[],shots:[]};
  // The first notification supplies the body, which the game then reuses.
  // On a fresh page there is no body reference until the first rule:
  // record the actual drawn spot, not an invented earlier body sample.
  const clone=structuredClone;
  let session=null,b=null;
  const G={get phase(){return A.night().phase;},get session(){return session;},
    get source(){return session?.source??{name:null};}};
  const pose=()=>!b?null:clone({steps:b.steps,x:b.x,z:b.z,yaw:b.yaw,eye:b.eye,beam:b.beam??null,
    from:b.beamFrom??null,hand:b.hand??null,torch:session.body.view(0,0).torch,
    phase:b.phase,pace:b.pace,held:b.held,holding:b.holding,hidden:b.hidden});
  const lit=()=>({on:light.visible,pos:light.position.toArray(),aim:light.target.position.toArray()});
  const snap=label=>{
    const n=A.night();
    return clone({label,clock:A.clock(),phase:G.phase,night:n.night,seed:n.seed,rule:n.step,t:n.t,
      person:pose(),spot:lit(),source:G.source.name,player:n.player,caught:n.caught,
      result:n.result,creatures:n.creatures,report:A.screen().last});
  };
  for(const name of ['keydown','keyup'])window.addEventListener(name,e=>{
    rec.keys.push([name,e.code,e.isTrusted,e.repeat,G.phase,A.clock().steps]);
  },true);
  A.onScreen(phase=>{
    const n=A.night();
    rec.changes.push({phase,night:n.night,seed:n.seed,person:pose(),clock:A.clock(),
      inputs:phase==='night'?n.step:session?.inputs.length??0,result:n.result,source:G.source.name});
  });
  A.onSounds((sounds,events,s)=>{
    check(!b||b===s.body.state,'body changed');
    session=s;b=s.body.state;
    const n=s.night,c=n.C[0];
    rec.beats.push(clone({seed:s.seed,steps:b.steps,rule:n.step,t:n.t,input:s.inputs.at(-1),sounds,events,
      statue:{position:n.posOf(c),awake:c.awake,lit:!!c.lit,inBeam:!!n.beamOn(c),mode:c.mode},
      at:[b.x,b.z,b.phase,b.pace],pose:b.steps<=per*2?pose():null,done:n.done}));
  });
  check(A.night().phase==='title'&&!A.night().night&&!G.session,'not a fresh title');
  const hand=from==='fresh'?to:from,torch=hand==='left'?L:R;
  function aim(yaw,pitch=0){
    const a=yaw*Math.PI/360,u=pitch*Math.PI/360;
    torch.quaternion.set(Math.cos(a)*Math.sin(u),Math.sin(a)*Math.cos(u),
      -Math.sin(a)*Math.sin(u),Math.cos(a)*Math.cos(u));
  }
  function hands(restart){
    H.position.set(0,height,0);H.quaternion.set(0,0,0,1);
    L.position.set(-.22,height-.36,-.25);R.position.set(.22,height-.36,-.25);
    L.quaternion.set(0,0,0,1);R.quaternion.set(0,0,0,1);
    if(restart){torch.position.set(hand==='left'?-.26:.26,height-.26,-.32);aim(7,-4);}
    else aim(-20);
  }
  const trigger=v=>torch.setButtonValueImmediate('trigger',v);
  const forward=v=>L.updateAxes('thumbstick',0,-v);
  const pad=c=>({pos:[c.position.x,c.position.y,c.position.z],
    rot:[c.quaternion.x,c.quaternion.y,c.quaternion.z,c.quaternion.w],
    axes:[...c.inputSource.gamepad.axes].slice(2),buttons:c.inputSource.gamepad.buttons.map(b=>b.value)});
  let t;
  async function xr(n,label='',photo=false){
    check(n>=0&&n<=hz&&Number.isInteger(n),'invalid frame');
    const prior=A.clock().steps;
    X.hold(true,n||1);
    const [v,f,p]=await Promise.all([X.after(n),photo?X.picture('image/png'):null,photo?X.probe():null]);
    t=v;
    check(t.step===prior+n&&t.views===2&&t.presenting&&t.seen.now==='visible'&&
      t.settings.light===hand&&t.wish.hands===2,'input or display slip '+label);
    const row={...snap(label),n,kind:'xr',left:pad(L),right:pad(R),xr:clone({count:t.counts.pictures,
      head:t.head,rig:t.rig,torch:t.torch,veil:t.veil,catch:t.catch,wish:t.wish,light:t.settings.light,
      hands:t.hands.inRig,steps:t.game.steps,shown:t.words.screenLines,views:t.views})};
    rec.rows.push(row);
    if(photo){
      for(const a of [p.state,f.state])check(a.step===t.step&&a.game.steps===t.game.steps&&
        a.phase===t.phase&&a.counts.pictures===t.counts.pictures,'stereo timing '+label);
      rec.shots.push({label,index:rec.rows.length-1,kind:'xr',frames:[{url:f.url,gl:p.eyes}]});
    }
    if(label)console.log('Restart',label,row.phase,t.game.steps,row.t,!!b?.beam,
      JSON.stringify([row.spot.pos,t.veil.dark,row.result?.caughtBy]));
  }
  d.enter=async()=>{
    hands(from==='fresh');X.hold(true,1);check(await X.enter(),'no headset');
    await xr(0,'title');await xr(hz,'armed');
    check(G.phase==='title'&&!G.session,'early start');
  };
  d.previousXR=async()=>{
    trigger(1);await xr(0,'begin');trigger(0);
    check(G.phase==='night'&&A.night().seed===seed&&!t.game.steps,'wrong old night');
    forward(1);
    async function until(k,label='',photo=false){
      while(G.phase==='night'&&t.game.steps+hz<k)await xr(hz);
      if(G.phase==='night')await xr(k-t.game.steps,label,photo);
    }
    await until(walk,'court');forward(0);
    await until(release,'held',true);aim(-68);
    await until(release+per+1,'turn',true);
    await until(late,'closer',true);
    if(hand==='left')trigger(1);
    await until(late+1,'switch');trigger(0);
    // The clock continues only while there is an actual session. Keep the
    // first caught frame we get, even if part of the catch has passed.
    while(G.phase==='night'&&b.steps<release+20*hz){
      const n=per-(b.steps-1)%per;
      await xr(n,'approach-'+(b.steps+n),true);
    }
    check(G.phase==='caught'&&t.catch,'no natural catch');
    for(const k of [12,24,42,60,black-1,black+1,2*hz,end-1,end]){
      if(k>t.catch.steps)await xr(k-t.catch.steps,'catch-'+k,[12,24,42,black+1].includes(k));
    }
    check(G.phase==='title'&&G.session.over,'no return');
    hands(true);await xr(hz,'report',true);
    check(G.phase==='title','unasked start');
    return A.screen().last;
  };
  d.nextXR=async()=>{
    trigger(1);await xr(first,'restart',true);trigger(0);
    check(G.phase==='night'&&t.game.steps===first&&A.night().seed===seed+1,'restart failed');
    if(!first)await xr(1,'one',true);
    forward(1);await xr(per-1,'walk');await xr(1,'two',true);await xr(per,'three',true);
    forward(0);check(b.steps===2*per+1,'last movement');
  };
  d.leave=async()=>{A.holdAt(0);await X.leave();};
  // Flat game: fire Enter and the movement keys through Playwright.
  // Never call game.start, body.step, or change the rules for this test.
  d.paint=(n,label='',photo=false)=>{
    const k=A.clock().steps;
    d.flat(d.now+=n*1000/hz);
    const row={...snap(label),kind:'flat',advance:n,delta:A.clock().steps-k};
    rec.rows.push(row);
    if(photo){
      const canvas=d.r.domElement,gl=d.r.getContext();
      check(!gl.isContextLost()&&gl.drawingBufferWidth===canvas.width,'bad flat context');
      const rgba=new Uint8Array(canvas.width*canvas.height*4);
      gl.readPixels(0,0,canvas.width,canvas.height,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
      const url=canvas.toDataURL('image/png');
      rec.shots.push({kind:'flat',label,index:rec.rows.length-1,width:canvas.width,height:canvas.height,
        url,corner:[...rgba.slice(0,3)],centre:[...rgba.slice(rgba.length/2+2*canvas.width,rgba.length/2+2*canvas.width+3)]});
    }
    if(label)console.log('Restart',label,row.phase,b?.steps,row.t,!!b?.beam,JSON.stringify(row.spot.pos));
  };
  d.title=previous=>{
    check(!X.state().presenting&&G.phase==='title','not flat title');
    A.setFormat(previous?{width:320,height:180}:{width:1280,height:720});
    d.paint(0);d.paint(0,'keyboard-title');
    check(A.screen().starts.key,'title not ready');
    A.holdAt(0);
  };
  d.flatFirst=()=>{
    check(G.phase==='night'&&!A.night().step&&A.night().seed===seed,'wrong keyboard start');
    d.paint(0,'begin');A.holdAt();d.paint(.5);
  };
  d.flatWalk=k=>{
    while((b?.steps??0)<k&&G.phase==='night'){
      const step=Math.min(k-(b?.steps??0),hz-2);d.paint(step);
      check(rec.rows.at(-1).delta===step,'wrong step count');
    }
    return [b.steps,G.phase];
  };
  d.flatEnd=()=>{
    d.flatWalk(release+20*hz);check(G.phase==='caught','no keyboard catch');
    while(G.phase==='caught')d.paint(hz-2);
    check(G.phase==='title'&&G.session.over,'missing last title');
    return A.screen().last;
  };
  d.nextFlat=()=>{
    check(G.phase==='night'&&A.night().step===0&&A.night().seed===seed+1,'Enter did not start');
    d.paint(0,'restart',true);
    A.holdAt(1);d.paint(1.5,'one',true);
    check(b.steps===1,'first body step');
  };
  d.nextWalk=()=>{
    A.holdAt(2);d.paint(per+.5,'two',true);
    A.holdAt(3);d.paint(per+.5,'three',true);
    check(b.steps===2*per+1&&G.session.inputs.length===3,'third rule');
  };
  d.finish=()=>({...rec,last:A.night(),history:A.nights(),story:session?.story});
}
