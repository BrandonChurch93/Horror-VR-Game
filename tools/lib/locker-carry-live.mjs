// R595. Start the real night at the desk. The only movement controls
// are the sticks. A trigger operates the locker while a grip holds N31.
// node tools/lib/locker-carry-live.mjs plan|carry|toss|outside DIR GAME TREE [left|right]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {plan,hands,opposite} from './cover-plan.mjs';
import {choose,observe,record,start} from './locker-gap-live.mjs';
import {meter} from './cover-sample.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepEqual;
export function design(p,hand,mode){
  const cfg=choose(p,hand),r=cfg.rows[0];
  const map=JSON.parse(readFileSync('data/map.json')),rules=JSON.parse(readFileSync('config/rules.json'));
  const {x,y,code}=map.noise.find(o=>o.code==='N31');
  eq([map.start.x,map.start.y,x,y,r.code,r.open,p.speed],[23,37.4,25.1,39.5,'H22',true,90]);
  eq([r.rest,r.inner.map(v=>+v.toFixed(3)),r.need,r.push],
    [[21.38,1.02,39.15],[hand==='left'?21.05:21.35,1.32,39.15],.2,.15]);
  const kinds=mode==='carry'?['ray','source','intact']:[mode];
  const rows=kinds.map(kind=>({...r,id:kind,kindIn:kind,kindOut:kind}));
  const photos=mode==='carry'?(hand==='left'?
    ['ray-offer','ray-take','ray-across','ray-in-half','ray-in-returned','ray-in-clear','source-in-returned']:
    ['ray-at-door','ray-out-half','ray-out-returned','source-out-returned','source-out-clear','intact-in-clear']):
    mode==='toss'?['toss-wind','toss-release','toss-flight','toss-in-half','toss-in-clear','toss-peek','toss-floor']:[];
  return {...cfg,name:mode+'-'+hand,suite:mode,rows,photos,turn:p.speed,walk:rules.player.walk,
    sneak:rules.player.sneak,shelf:[x,y],item:code,goal:[21.35,38.65]};
}

// The page reads its own poses, held geometry, rule packets and the
// simulator's sound list. Missing poses are scoped to the carrying hand.
async function visit({hand,seed,rows,times:t,turn,walk,photos,item,shelf,goal,suite},draw){
  const H=window.__headset,G=window.__game,X=window.__gameXR;
  const C=H.controllers[hand],side=hand==='left'?-1:1,T=H.controllers[side<0?'right':'left'];
  const proto=window.XRFrame.prototype,read=proto.getPose;
  const vec=p=>[p.x,p.y,p.z],sub=(a,b)=>a.map((v,i)=>v-b[i]),rad=Math.PI/180;
  const check=(value,message)=>{if(!value)throw Error(message);};
  const visits=[],events=[],shots=[],first=G.night(),initial=G.things().makers.find(o=>o.code===item);
  let q,offset,begin,attempt,session,stop,loss,trace,grip=0;
  proto.getPose=function(space,...args){
    const k=space===C.inputSource.gripSpace?'grip':space===C.inputSource.targetRaySpace?'ray':null;
    if(!k||!trace)return read.call(this,space,...args);
    if(loss===k){trace[k].push(null);return null;}
    const p=read.call(this,space,...args);trace[k].push(p?vec(p.transform.position):false);return p;
  };
  function pitch(d){H.quaternion.set(Math.sin(d*rad/2),0,0,Math.cos(d*rad/2));}
  function reach(at){
    const r=q.rig,c=Math.cos(r.yaw*rad),s=Math.sin(r.yaw*rad),x=at[0]-r.x,z=at[2]-r.z;
    C.position.set(...sub([c*x-s*z,at[1]-r.y,s*x+c*z],offset));
  }
  function illuminate(){
    const d=sub(vec(C.position),vec(T.position)),a=Math.atan2(-d[0],-d[2])/2,b=Math.atan2(d[1]+.1,Math.hypot(d[0],d[2]))/2;
    T.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
  }
  function rest(){C.position.set(.17*side,1.31,-.43);T.quaternion.set(0,0,0,1);}
  const state=s=>{
    const b=s.body.state,m=s.body.makers[initial.i];
    return {holding:b.holding,offer:b.offer,at:[m.x,m.y,m.z],broken:m.broken,moved:m.moved,air:m.air};
  };
  G.onSounds((sounds,ev,s)=>{
    check(!session||s===session,'night changed');session=s;
    const b=s.body.state,n=s.night;
    events.push(structuredClone({step:b.steps,t:n.t,rule:n.step,phase:b.phase,hidden:n.P.hidden,
      input:s.inputs.at(-1),ev,sounds,noise:n.sounds,item:state(s)}));
  });
  async function move(key,n,settings={}){
    // Once the hand opens read every single body step, even under the
    // veil. Do not change the sampling schedule when an object lands:
    // the old game and the candidate must receive the same input tape.
    if(n>1&&q.thrown){
      for(let k=1;k<n;k++)await move(key+'-tick-'+k,1,settings);
      n=1;
    }
    const {at,trigger=0,light=0,missing=null,forward=0,steer=0,aim=false}=settings;
    const prev=q.game.steps,label=attempt.id+'-'+key,take=photos.includes(label);
    check(n>=0&&n<=60&&Number.isInteger(n),'step '+label+' '+n);
    if(at)reach(at);
    if(aim)illuminate();
    C.setButtonValueImmediate('squeeze',grip);C.setButtonValueImmediate('trigger',trigger);
    T.setButtonValueImmediate('trigger',light);
    H.controllers.left.updateAxes('thumbstick',0,-forward);H.controllers.right.updateAxes('thumbstick',steer,0);
    if(C.connected!==(missing!=='source'))C.connected=missing!=='source';
    trace={grip:[],ray:[]};loss=missing;
    draw.begin(!take);X.hold(true,n||1);
    const [s,pic,probe]=await Promise.all([X.after(n),take&&X.picture('image/png'),take&&X.probe()]);
    q=s;loss=null;
    const game=s.game,w=s.way,R=G.night(),placed=G.things(),m=placed.makers[initial.i];
    const pad=window.__pads(C,hand);
    const v=structuredClone({key,n,step:game.steps,asked:s.asked,frame:s.counts.pictures,draws:draw.read(),
      pad,triggerValue:pad.same?C.inputSource.gamepad.buttons[0].value:null,
      sticks:['left','right'].map(h=>Array.from(H.controllers[h].inputSource.gamepad.axes).slice(2,4)),
      trace,missing,pos:vec(C.position),squeeze:grip,trigger,light,forward,steer,
      button:s.wish.grab,pressed:s.wish.use,hands:s.wish.hands,shown:s.hands.leftShown,canTake:s.hands.canTake,
      hand:s.intent?.hand,use:s.intent?.use,take:s.intent?.grab,release:s.intent?.throw,thrown:s.thrown,
      gripWorld:s.hands.left,held:s.hands.heldAt,foot:s.intent?.held,model:placed.hand,
      drawn:m.drawn,as:m.as,tall:m.tall,thing:state(session),head:s.head,beam:s.intent?.beam,
      edge:w.cur,pulses:w.pulses,last:w.last,phase:game.phase,hidden:game.hidden,spot:R.player.hidden,
      pace:game.pace,x:game.x,z:game.z,look:s.body.look,eye:s.body.eye,rig:s.rig,shell:s.hide.on,cut:s.veil.cut,
      focus:game.focus,torch:game.torch,lit:s.torch?.on,words:s.words.promptLines,prompt:game.prompt,
      bounds:X.promptIn(),t:R.t});
    trace=null;attempt.log.push(v);
    check(s.presenting&&s.views===2&&s.phase==='night'&&s.tier==='quest'&&s.source===begin.source&&
      !R.over&&!R.creatures.some(c=>c.awake)&&!R.faults.length&&!game.tablet&&game.holding===v.thing.holding&&
      game.steps===prev+n&&game.steps===s.asked&&m.code===item,'state '+label);
    if(take){
      for(const a of [pic.state,probe.state])check(a.counts.pictures===v.frame&&a.game.steps===v.step&&
        a.views===2&&a.way.pulses===v.pulses&&a.game.holding===v.thing.holding,'wrong picture '+label);
      shots.push({label,step:v.step,frames:[{frame:v.frame,rig:s.rig,gl:probe.eyes,url:pic.url}]});
    }
    return v;
  }
  async function chunks(name,n,input){
    let count=0;
    while(n>60){await move(name+'-'+(++count),60,input);n-=60;}
    if(n)await move(name,n,input);
  }
  async function face(name,deg){
    const delta=((deg-q.body.look)%360+540)%360-180,n=Math.ceil(Math.abs(delta)*t.hz/turn);
    if(n)await chunks(name,n,{steer:-delta*t.hz/(turn*n)});
  }
  const towards=([x,z])=>Math.atan2(q.game.x-x,q.game.z-z)/rad;
  async function cross(){
    await move('desk',t.fade+1,{light:Number(!q.game.torch)});
    await face('face-shelf',towards(shelf));pitch(-28);
    await chunks('sneak',119,{forward:.5});
    const at=[shelf[0]-.19,1.19,shelf[1]-.19];
    const offer=await move('offer',1,{at,aim:true});
    check(offer.canTake&&offer.thing.offer===initial.i,'not offered '+JSON.stringify(offer.thing));
    grip=1;await move('take',1,{at});
    check(q.game.holding===initial.i,'empty after closing');
    pitch(-19);rest();await face('face-locker',towards(goal));
    await chunks('across',Math.round(Math.hypot(q.game.x-goal[0],q.game.z-goal[1])*t.hz/walk),{forward:1});
  }
  async function toss(){
    // A 4-step swing, not an injected velocity. Give the hand time to
    // settle before measuring it. The opened grip can then take the door.
    const a=[21.22,1.26,38.98],d=[.05,.045,-.044];
    await move('wind',10,{at:a,aim:true});
    for(let i=1;i<=4;i++){
      if(i===4)grip=0;
      await move(i===4?'release':'swing-'+i,1,{at:a.map((x,k)=>x+i*d[k])});
    }
    check(q.game.holding<0&&q.thrown?.thing===initial.i,'no throw');
    await move('flight',5);
  }
  async function door(r,inside){
    const kind=r.id,mode=inside?'out':'in',at=inside?r.inner:r.rest,need=inside?r.push:r.need;
    const base=q.way.pulses,edge=q.way.cur,carry=suite==='carry';
    check(edge?.code===r.code&&edge.mode===mode&&edge.open&&edge.need===need,'no door '+mode+' '+JSON.stringify(edge));
    const call=(k,n,x)=>move(mode+'-'+k,n,x);
    const pull=(k,n,a,on=true,missing=null)=>{
      grip=Number(carry||on);
      return call(k,n,{at:a,trigger:Number(carry&&on),missing,aim:!inside});
    };
    const point=d=>at.map((v,i)=>v+edge.way[i]*d),end=point(need+.002);
    pitch(inside?-16:-33);
    await pull('ready',1,at,false);
    await pull('begin',1,at);
    await pull('half',1,point(need/2));
    if(carry)await pull('gap',0,point(need/2),true,kind==='intact'?null:kind);
    await pull('returned',1,end);await pull('closed',1,end);
    const continued=q.way.pulses!==base;
    if(!continued){
      await pull('cancel',2*t.period,at,false);
      await pull('fresh',1,at);
      await pull('finish',1,end);
    }
    const request=q.way.last;
    check(q.way.pulses===base+1&&request.code===r.code&&request.mode===mode,'request '+mode);
    const acceptance=1+Math.ceil((request.step+1)/t.period)*t.period,finish=acceptance+t[mode];
    attempt[inside?'exit':'entry']={kind,base,continued,request,acceptance,finish};
    grip=Number(carry);pitch(0);rest();
    const go=async(k,to)=>{const n=to-q.game.steps;if(n>=0)await call(k,n);};
    await go('accepted',acceptance);
    check(q.game.phase===(inside?'exiting':'entering'),'not accepted');
    if(!inside)await go('steering',acceptance+t.period);
    await go('last',finish-1);await go('arrive',finish);await go('next',finish+1);await go('clear',finish+t.fade+1);
    check(q.game.phase===(inside?'free':'hidden'),'not settled');
  }
  try{
    check(first.seed===seed&&first.player.room==='office'&&X.state().game.steps===0,'fresh start');
    H.position.set(0,1.7,0);pitch(0);rest();C.quaternion.set(0,0,0,1);T.position.set(-.26*side,1.30,-.14);
    for(const c of [C,T]){
      c.updateAxes('thumbstick',0,0);
      for(const k of ['trigger','squeeze'])c.setButtonValueImmediate(k,0);
    }
    X.hold(true,1);check(await X.enter(),'enter');q=await X.after(0);
    offset=sub(q.hands.inRig.left,vec(C.position));
    begin={source:q.source,light:q.settings.light,offset,head:q.head,canvas:q.canvas,frame:q.counts.pictures,
      at:[q.game.x,q.game.z],look:q.body.look};
    check(q.game.steps===0&&q.views===2&&q.settings.light!==hand&&Math.hypot(...offset)<.2,'first pose');
    for(const [i,r] of rows.entries()){
      attempt={id:r.id,code:r.code,hand,log:[]};visits.push(attempt);
      if(!i)await cross();
      pitch(-20);rest();await face('turn',r.look);
      await move('at-door',2,{light:Number(!q.game.torch)});
      check(q.game.focus?.kind==='hide'&&q.game.focus.i===r.i,'no offer '+r.id);
      if(suite!=='carry')await toss();
      if(suite!=='outside'){await door(r,false);await door(r,true);}
      if(suite!=='carry'){
        if(suite==='outside')await face('turn-back',r.out);
        // Turn the head toward the landing lane on emerging. Do not
        // aim from the item state: same view even if it is still aloft.
        const a=-48*rad/2,b=-26*rad/2;
        const pose=[Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b)];
        H.quaternion.set(...pose);T.quaternion.set(...pose);
        await move('peek',1,{light:Number(!q.game.torch)});
        await move('floor',65-t.fade);
      }
      console.log('Cover',hand,r.id,q.game.steps,attempt.entry?.continued,attempt.exit?.continued,q.game.holding);
    }
  }catch(e){
    stop={id:attempt?.id,why:String(e),last:attempt?.log.at(-1),stack:e.stack};
    console.log('Cover stop',JSON.stringify(stop));
  }finally{proto.getPose=read;}
  return {first,initial,begin,events,visits,shots,stop:stop??null,final:G.night()};
}
export const script=()=>'async c=>('+visit.toString()+')(c,('+meter.toString()+')())';
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,out,game,tree,only,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['plan','carry','toss','outside'].includes(mode)&&(!only||hands.includes(only)));
  const p=await plan(),todo=[];
  for(const kind of mode==='plan'?['carry','toss','outside']:[mode]){
    for(const h of only?[only]:hands){
      const c=design(p,h,kind);
      eq(c.query.xrlight,opposite(h));console.log(c.name,hash(c),c.times,c.photos.length);todo.push(c);
    }
  }
  console.log('Page',sha(script()));
  if(mode!=='plan')await start(out,{game,tree},async(browser,b)=>{
    for(const c of todo)await record(c,script(),observe,out,browser,b);
  });
  process.exit(0);
}
