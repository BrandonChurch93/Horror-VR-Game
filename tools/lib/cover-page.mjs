// R593. Runs IN the WebXR page. X.place is the one test placement
// before each trial. From there: pad and head only. No rule writes.
// A zero-step picture is real input to WebXR, not input to the body.
export async function play({hand,seed,times,rows,photos,auto}){
  const G=window.__game,X=window.__gameXR,H=window.__headset;
  const C=H.controllers[hand],right=H.controllers.right,side=hand==='left'?-1:1;
  const T=H.controllers[side<0?'right':'left'];
  const check=(value,why)=>{if(!value)throw Error(why);};
  const vec=p=>[p.x,p.y,p.z],diff=(a,b)=>a.map((v,i)=>v-b[i]),rad=Math.PI/180;
  const proto=window.XRFrame.prototype,get=proto.getPose;
  let loss=null,trace=null,q,offset,begin,session,attempt,stop;
  const visits=[],events=[],shots=[],first=G.night();
  proto.getPose=function(space,...args){
    const which=space===C.inputSource.gripSpace?'grip':space===C.inputSource.targetRaySpace?'ray':null;
    if(!which||!trace)return get.call(this,space,...args);
    if(loss===which||loss==='both'){trace[which].push(null);return null;}
    const p=get.call(this,space,...args);trace[which].push(p?vec(p.transform.position):false);return p;
  };
  const pitch=degrees=>H.quaternion.set(Math.sin(degrees*rad/2),0,0,Math.cos(degrees*rad/2));
  function reset(){
    C.position.set(.27*side,.88,.02);C.quaternion.set(0,0,0,1);
    T.position.set(-.25*side,1.25,-.09);T.quaternion.set(0,0,0,1);
    for(const c of [C,T]){
      c.updateAxes('thumbstick',0,0);
      for(const key of ['squeeze','trigger'])c.setButtonValueImmediate(key,0);
    }
    H.position.set(0,1.7,0);pitch(0);
  }
  const place=p=>{
    const r=q.rig,a=r.yaw*rad,c=Math.cos(a),s=Math.sin(a),x=p[0]-r.x,z=p[2]-r.z;
    C.position.set(...diff([c*x-s*z,p[1]-r.y,s*x+c*z],offset));
  };
  function light(){
    const d=diff(vec(C.position),vec(T.position)),a=Math.atan2(-d[0],-d[2])/2,b=Math.atan2(d[1]+.13,Math.hypot(d[0],d[2]))/2;
    T.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
  }
  G.onSounds((sounds,ev,s)=>{
    check(!session||session===s,'session changed');session=s;
    const b=s.body.state,p=s.night.P;
    events.push(structuredClone({step:b.steps,t:s.night.t,rule:s.night.step,phase:b.phase,
      hidden:p.hidden,entering:p.entering,exiting:p.exiting,input:s.inputs.at(-1),ev}));
  });
  async function move(key,n,{at,squeeze=0,missing=null,steer=0,lightOn=0,trigger=0,aim=false}={}){
    const prev=q.game.steps;
    check(n>=0&&n<=60&&Number.isInteger(n),'time '+key+' '+n);
    if(at)place(at);
    if(aim)light();
    C.setButtonValueImmediate('squeeze',squeeze);C.setButtonValueImmediate('trigger',trigger);
    T.setButtonValueImmediate('trigger',lightOn);right.updateAxes('thumbstick',steer,0);
    loss=missing;trace={grip:[],ray:[]};
    const label=attempt.id+'-'+key,take=photos.includes(label);
    X.hold(true,n||1);
    const [s,pic,probe]=await Promise.all([X.after(n),take&&X.picture('image/png'),take&&X.probe()]);
    q=s;loss=null;
    const R=G.night(),g=s.game,w=s.way,edge=w.cur,p=R.player;
    const v=structuredClone({key,step:g.steps,n,frame:s.counts.pictures,asked:s.asked,trace,missing,
      pos:vec(C.position),squeeze,trigger,lightOn,steer,hand:s.intent?.hand,button:s.wish.grab,
      use:s.intent?.use,take:s.intent?.grab,throw:s.intent?.throw,beam:s.intent?.beam,turn:s.wish.turn,
      shown:s.hands.leftShown,hands:s.wish.hands,near:w.near,pulses:w.pulses,last:w.last,edge,
      drawn:w.drawn?.code,phase:g.phase,hidden:g.hidden,spot:p.hidden,in:p.gettingIn,out:p.gettingOut,
      x:g.x,z:g.z,look:s.body.look,rig:s.rig,eye:s.body.eye,shell:s.hide.on,cut:s.veil.cut,
      dark:s.body.dark,torch:g.torch,lit:s.torch?.on,focus:g.focus,words:s.words.promptLines,
      prompt:g.prompt,bounds:X.promptIn(),t:R.t,said:session?.body.state.said,until:session?.body.state.saidUntil});
    trace=null;attempt.log.push(v);
    check(s.presenting&&s.views===2&&s.phase==='night'&&s.tier==='quest'&&s.source===begin.source&&
      !R.over&&!R.creatures.some(c=>c.awake)&&!R.faults.length&&g.holding===-1&&!g.tablet&&
      g.steps===prev+n&&g.steps===s.asked,'state '+label+' '+JSON.stringify(v));
    if(take){
      for(const z of [pic.state,probe.state])check(z.counts.pictures===v.frame&&z.game.steps===v.step&&
        z.views===2&&z.way.pulses===v.pulses&&z.game.phase===v.phase,'wrong picture '+label);
      shots.push({label,step:v.step,frames:[{frame:v.frame,rig:s.rig,gl:probe.eyes,url:pic.url}]});
    }
    return v;
  }
  async function attemptAt(r,inside,kind){
    const key=(inside?'out-':'in-'),e=q.way.cur,at=inside?r.inner:r.rest;
    const base=q.way.pulses,need=inside?r.push:r.need;
    const call=(k,n,a)=>move(key+k,n,a);
    const point=d=>at.map((v,i)=>v+(e?.way?.[i]??0)*d);
    const end=point(need+.002),start=inside?'hidden':'free';
    check(r.absent?!e:e?.code===r.code&&e.mode===(inside?'out':'in')&&e.open===r.open&&e.need===need,
      key+' edge '+JSON.stringify(e));
    if(!inside)pitch(-32);
    const ready=await call('ready',1,{at,aim:!inside});
    check(Math.hypot(...diff(ready.hand,at))<.001,'grip '+key+JSON.stringify([ready.hand,at]));
    if(!r.open){
      await call('shut',1,{at,squeeze:1});
      await call('still',2,{at:end,squeeze:1});
      await call('release',1);
      if(r.absent)await call('warning',1,{at,trigger:1});
      await call('denied',2*times.period);
      return;
    }
    if(kind==='release'){
      if(need){
        await call('begin',1,{at,squeeze:1});
        await call('half',1,{at:point(need/2),squeeze:1});
      }else{
        await call('miss',1,{at:[at[0],at[1]+.2,at[2]],squeeze:1});
        await call('late',1,{at,squeeze:1});
      }
      await call('cancel',2*times.period,{at});
    }else if(kind!=='plain'){
      // Grip lost while reaching the end. For 'between', recover before
      // the next body step. Test a complete loss as a separate control.
      if(need){
        await call('begin',1,{at,squeeze:1});
        await call('half',1,{at:point(need/2),squeeze:1});
      }
      await call('lost',kind==='between'?0:1,{at:need?point(need/2):at,squeeze:1,missing:kind==='both'?'both':'grip'});
      await call('returned',1,{at:end,squeeze:1});
      await call('closed',1,{at:end,squeeze:1});
      if(q.way.pulses===base)await call('cancel',2*times.period,{at});
    }
    const falsePress=q.way.pulses!==base;
    if(!falsePress){
      await call('fresh',1,{at,squeeze:1});
      if(need)await call('finish',1,{at:end,squeeze:1});
    }
    const request=q.way.last;
    check(q.way.pulses===base+1&&request.code===r.code&&request.mode===(inside?'out':'in'),
      key+' no single request '+JSON.stringify(q.way.cur));
    const acceptance=1+Math.ceil((request.step+1)/times.period)*times.period;
    const finish=acceptance+(inside?times.out:times.in);
    attempt[inside?'exit':'entry']={kind,base,falsePress,request,acceptance,finish};
    pitch(0);
    C.position.set(.27*side,.80,.02);
    const go=async(k,to,a={})=>{
      const n=to-q.game.steps;
      if(n>=0)await call(k,n,a);
    };
    await go('accepted',acceptance);
    check(q.game.phase===(inside?'exiting':'entering'),key+' acceptance '+q.game.phase+' from '+start);
    if(!inside)await go('steering',acceptance+times.period,{steer:r.steer||0});
    await go('last',finish-1);
    await go('arrive',finish);
    await go('next',finish+1);
    await go('clear',finish+times.fade+1);
    check(q.game.phase===(inside?'free':'hidden'),key+' end '+q.game.phase);
  }
  try{
    check(first.seed===seed&&first.player.room==='office'&&X.state().game.steps===0,'fresh night');
    reset();X.hold(true,1);check(await X.enter(),'enter');q=await X.after(0);
    offset=diff(q.hands.inRig.left,vec(C.position));
    begin={source:q.source,light:q.settings.light,offset,head:q.head,canvas:q.canvas,frame:q.counts.pictures};
    check(q.game.steps===0&&q.views===2&&q.wish.hands===2&&q.settings.light!==hand&&Math.hypot(...offset)<.2,'initial pose');
    for(const r of rows){
      attempt={id:r.id,code:r.code,open:r.open,hand,auto,aim:X.hideAim(r.i),log:[]};
      visits.push(attempt);
      check(r.open===first.hides.open.includes(r.code),'wrong night');
      reset();H.position.set(0,r.height,0);
      check(X.place(...r.stand,r.look),'illegal stand '+r.code);
      await move('placed',times.fade+2,{lightOn:Number(!q.game.torch)});
      await move('offer',1);
      attempt.absent=q.way.absent.includes(r.code);
      check(q.game.focus?.kind==='hide'&&q.game.focus.i===r.i,'wrong offer '+JSON.stringify(q.game));
      await attemptAt(r,false,r.kindIn);
      if(r.open)await attemptAt(r,true,r.kindOut);
      console.log('Cover',attempt.id,attempt.entry?.falsePress,attempt.exit?.falsePress,q.game.phase,q.game.steps);
    }
  }catch(err){
    stop={id:attempt?.id,why:String(err),last:attempt?.log.at(-1),stack:err.stack};
    console.log('Cover stop',JSON.stringify(stop));
  }finally{proto.getPose=get;}
  return {begin,first,visits,events,shots,stop:stop??null,final:G.night()};
}
