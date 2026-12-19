// Lead 944. Feed real stick and keyboard parsers in isolated game sessions.
// No spawn override, change of rules or synthetic pickup/throw intent.
import assert from 'node:assert/strict';
import {Group,Scene,Vector3} from 'three';
import {near,wrap,other,distance} from './xr-shelter-stick.mjs';
import {digest} from './locker-night.mjs';
import {inspect,observe} from './throw-lab.mjs';
import {hands as sides,begin,end,mix,poses,below,scale} from './throw-line.mjs';
import {home,seed} from './xr-door-route.mjs';

const eq=assert.deepEqual,btn=b=>({pressed:!!b,value:+!!b});
function pad(handedness){
  const pose={transform:{position:new Vector3(...home[handedness]),orientation:{x:0,y:0,z:0,w:1}}};
  return {handedness,gripSpace:pose,targetRaySpace:pose,
    gamepad:{axes:[0,0,0,0],buttons:Array.from({length:6},()=>btn(false))}};
}

function sticks(lab,game,method){
  const {m:{data:{free,sight,nav,rules},hz},api,copies}=lab;
  const {makeRig,makeInput,makeHands,makeHide,makeFix,makeWay,makeSource,XR}=api;
  const scene=new Scene(),group=new Group(),{body,things}=game,b=body.state;
  scene.add(group,copies,things.group,game.tablet.group);
  const rig=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const r=rig.state,input=makeInput(),hands=makeHands({rig:group,game}),fix=makeFix({scene,game});
  const shell=makeHide({scene,view:k=>{
    const h=rules.stage.hide,v=h.byKind&&h.views?.[k]||h;
    return {dim:v.dim,band:v.band,upright:!!v.upright,fov:rules.hand.fov};
  }}),way=makeWay({scene,game,lookOut:shell.lookOut});
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  const pads={left:pad('left'),right:pad('right')},session={inputSources:Object.values(pads)};
  rig.setHead(0,rules.hand.eye,0,0,0);
  let starts=0,wish;
  const source=makeSource({body:rig,input,hands,fix,way,onStart(){
    eq(++starts,1);rig.place(b.x,b.z,b.yaw);
  },lightOff:()=>rules.stage.hide.lightOff!==false});
  return {
    source,
    feed(c){
      const {pose,axes,turn,click,grip,pitch,count}=c;
      assert(Math.hypot(...axes)<=1&&Math.abs(turn)<=1);
      for(const key of sides)pads[key].gripSpace.transform.position.set(...pose[key]);
      pads.left.gamepad.axes=[0,0,...axes];pads.left.gamepad.buttons[3]=btn(click);
      pads.right.gamepad.axes=[0,0,turn,0];pads[method].gamepad.buttons[1]=btn(grip);
      rig.setHead(0,rules.hand.eye,0,0,pitch);
      wish=input.read(session,{getPose:q=>q},{},count/hz);
      eq(wish.grab,grip);
    },
    step(){
      hands.rest(wish,null);game.session.step();rig.after(b,wish.crouch,null);
      near(r.hx,b.x);near(r.hz,b.z);eq(source.asked,b.steps);
      eq(b.hand,source.last.hand);return source.last;
    },
    finish(c){
      group.position.set(r.rx,r.ry,r.rz);group.rotation.y=r.yaw;group.updateMatrixWorld(true);
      hands.rest(wish,null);hands.frame(wish,true,null);
      way.frame({presenting:true,dt:c.count/hz,head:[r.hx,r.hz],b});
      if(b.holding>=0){
        near(distance(hands.state.heldFootAt,b.held),0);
        near(distance(b.held,below(b.hand,body.makers[b.holding].tall)),0);
      }
      return hands.state.offer;
    },
    done(){source.stop?.();scene.remove(copies);XR.hands.light='right';}
  };
}

function desktop({m},game){
  assert(!('document' in globalThis)&&!('addEventListener' in globalThis));
  const hooks={},keys=new Set(),bind=(k,f)=>{assert(!(k in hooks));hooks[k]=f;};
  const canvas={requestPointerLock(){},addEventListener:bind};
  const b=game.body.state;
  let shown=-1,last;
  const clear=()=>{delete globalThis.addEventListener;delete globalThis.document;};
  globalThis.addEventListener=bind;
  globalThis.document={pointerLockElement:canvas,addEventListener(){},exitPointerLock(){}};
  try{
    const reader=m.data.makeKeyboardMouse(canvas,{offer:()=>shown});
    const source={...reader,read:(...args)=>(last=reader.read(...args))};
    return {
      source,
      feed({axes,pace,turn,pitch,press,crouchKey}){
        if(crouchKey){hooks.keydown({code:'KeyC',repeat:false});hooks.keyup({code:'KeyC'});}
        const want=axes[0]?[axes[0]>0?'KeyD':'KeyA']:axes[1]?[axes[1]>0?'KeyS':'KeyW']:[];
        if(pace==='run')want.push('ShiftLeft');if(pace==='sneak')want.push('KeyZ');
        for(const code of keys)if(!want.includes(code)){hooks.keyup({code});keys.delete(code);}
        for(const code of want)if(!keys.has(code)){hooks.keydown({code,repeat:false});keys.add(code);}
        // Same angular increment per step as the physical stick. Fractional
        // deltas on Node event targets, not a trusted OS or browser event.
        hooks.mousemove({movementX:turn*Math.PI/2/m.hz/.0022,movementY:(b.pitch-pitch)/.0022});
        if(press){hooks.mousedown({button:0});hooks.mouseup({button:0});}
      },
      step(){game.session.step();return last;},
      finish(){return shown=b.offer;},
      done(){try{reader.stop();}finally{clear();}}
    };
  }catch(e){clear();throw e;}
}

// Run in whole grid-aligned stretches. Slow to sneak before a noisy
// crossing, not at the end of a batch. Releasing the run latch takes a step.
export function drive(lab,test,retakeAt=null,sample=null,airCount=null,patrol=null,audit=null){
  const {m,api}=lab,{method,code,kind,quiet}=test,r=lab.routes.get(code);
  const {hz,period,g,data:{makeBody,nav,map,rules,sim,openSession}}=m;
  const {paths,i,height}=r.item,p=r.p,mouse=method==='mouse',light=mouse?'right':other(method);
  const command=paths[(mouse?'mouse':'xr')+'-'+kind];
  assert(command&&(mouse||sides.includes(method))&&typeof quiet==='boolean');
  if(retakeAt)assert(kind==='drop'&&!quiet&&!mouse&&retakeAt.length===3&&retakeAt.every(Number.isFinite));
  const {words,buildThings,XR}=api;XR.hands.light=light;
  const body=makeBody(m.data),b=body.state,o=body.makers[i],things=buildThings({map,nav,rules,body});
  const game={body,things,live:rules,tablet:{group:new Group()}};
  const device=mouse?desktop(lab,game):sticks(lab,game,method),{source}=device;
  try{
    body.words(words.wordsOf(source),words.byHandOf(source),words.atEdgeOf(source));
    const nightSeed=patrol?.seed??seed;
    const s=game.session=openSession({sim,nav,map,rules,seed:nightSeed,body,source}),n=s.night;
    if(patrol){
      assert((kind==='wall'||mouse&&kind==='open')&&Number.isInteger(patrol.wait)&&patrol.wait>0&&Number.isInteger(patrol.after)&&patrol.after>0);
      s.onStep(patrol.watch);
    }
    eq([b.steps,b.x,b.z],[0,map.start.x,map.start.y]);
    const sounds=observe(lab,s,r),commands=[],path=[],states=[],rooms=['office'];
    let metres=0,run=0,slow=0,grip=false,take=null,pitch=0,pose=home,control=null;
    function frame(label,count=1,opts={}){
      if(opts.pose)pose=opts.pose;
      if(opts.grip!==undefined)grip=opts.grip;
      if(opts.pitch!==undefined)pitch=opts.pitch;
      const {turn=0,click=false,press=false,axes=[0,0],pace='still'}=opts;
      assert(Number.isInteger(count)&&count>=1&&(!turn||!mouse||count===1));
      const c={label,count,turn,axes,pace,pose,grip,click,press,pitch};
      if(opts.crouchKey){assert(mouse&&count===1);c.crouchKey=true;}
      device.feed(c);
      for(let j=0;j<count;j++){
        const {x,z}=b;
        control=label==='release'&&audit?.launch?audit.launch(()=>device.step()):device.step();
        audit?.input?.(control,b,s);
        const d=Math.hypot(b.x-x,b.z-z);
        near(d,(rules.player[pace]??0)/hz);
        eq(b.pace,pace);
        assert(!s.over&&!b.tablet&&b.torch&&b.phase==='free'&&!control.use&&body.ok(b.x,b.z));
        const k=g.check(b.x,b.z,b.eye);g.check((x+b.x)/2,(z+b.z)/2,b.eye);
        if(rooms.at(-1)!==g.room(k))rooms.push(g.room(k));
        metres+=d;if(pace==='run')run++;if(pace==='sneak')slow++;
        path.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,b.torch]);
        if(control.grab){eq(control.want,i);assert(label==='take'||label==='again');}
        if(control.throw)assert(label==='release'&&!quiet);
        assert(b.holding===i||b.holding===-1);
      }
      const t=b.steps/hz,points=[body.view(0,t).pos,b.hand,b.beamFrom].filter(Boolean);
      things.show(s,n.t,0,points.map(([x,,z],j)=>({id:String(j),x,z})),t,0);
      const offered=device.finish(c),shown=inspect(lab,r,s,things);
      const state={step:b.steps,holding:b.holding,offered,offer:b.offer,prompt:b.prompt,
        air:o.air,broken:o.broken,moved:o.moved,eligible:body.takeable(),pieces:things.pieces(i),...shown};
      eq(state.pieces,o.broken?{as:'shape',at:state.point}:null);
      if(!mouse&&b.holding===i)near(distance(state.point,b.held),0);
      commands.push({...c,step:b.steps,x:b.x,z:b.z,yaw:b.yaw,hand:b.hand});
      states.push({label,...state});
      if(sample)sample(states.at(-1),things,s);
      return state;
    }
    function aim(yaw){
      const delta=wrap(b.yaw-yaw),unit=XR.turn.smooth*Math.PI/180/hz;
      if(Math.abs(delta)>1e-8){
        const count=Math.ceil(Math.abs(delta)/unit-1e-8);
        const turn=Math.max(-1,Math.min(1,delta/(count*unit)));
        assert(Math.abs(turn)>=XR.stick.dead);
        if(mouse)for(let j=0;j<count;j++)frame('turn',1,{turn});
        else frame('turn',count,{turn});
      }
      near(wrap(b.yaw-yaw),0);
    }
    const hazards=body.makers.filter(q=>q.kind!=='lure');
    let running=false;
    function travel(x,z){
      const dx=x-b.x,dz=z-b.z;
      assert(Math.min(Math.abs(dx),Math.abs(dz))<1e-7);
      const dir=[dx,dz].map(v=>Math.abs(v)<1e-7?0:Math.sign(v));
      let left=Math.round(Math.hypot(dx,dz)*hz);
      const paceAt=(a,f,n)=>{
        if(hazards.some(q=>Math.hypot(q.x-a,q.z-f)<=q.knock+rules.player.run/hz+.004))return 'sneak';
        return n>=rules.player.run?'run':n>=rules.player.walk?'walk':'sneak';
      };
      while(left>0){
        const pace=paceAt(b.x,b.z,left),units=rules.player[pace];
        let count=1;
        while(count*units<left&&paceAt(b.x+dir[0]*units*count/hz,b.z+dir[1]*units*count/hz,left-count*units)===pace)count++;
        assert(count*units<=left);
        if(running&&pace!=='run'){frame('brake');running=false;}
        const axes=scale(dir,pace==='sneak'?.45:1);
        frame('walk',count,{axes,pace,click:pace==='run'&&!running});
        running=pace==='run';left-=count*units;
      }
      near(b.x,x);near(b.z,z);
    }
    function reach(hand){return mouse?home:{...home,[method]:hand};}
    frame('start');aim(0);
    const [cx,cz]=g.centre(g.start);travel(cx,b.z);travel(cx,cz);
    for(const k of m.route(g.start,p.k))travel(...g.centre(k));
    frame('stop',2);aim(p.yaw);
    const takeAt=[0,things.on(i).stands+height,-.84];
    const ready=frame('ready',3,{pose:reach(takeAt),pitch:p.pitch});
    near(metres,r.metres);eq(rooms.at(-1),r.f.room);
    eq([ready.eligible,ready.offer,ready.offered,ready.moved],[i,i,i,false]);
    take=frame('take',1,{grip:!mouse,press:mouse});
    eq([take.holding,control.grab,control.want],[i,true,i]);
    const gripStart=kind==='drop'?end:begin;
    for(let k=1;k<=6;k++)frame('lift',1,{pose:reach(mix(takeAt,gripStart,k/6)),pitch:p.pitch+(p.tilt-p.pitch)*k/6});
    aim(command.yaw);
    frame('aim',period);
    // Whole rule intervals only, while stationary with the same aim.
    // Never alter a creature state, wake time, target or distance.
    if(patrol)frame('wait',period*patrol.wait);
    for(let j=0;j<poses;j++)frame(j===poses-1?'held':'back',1,{pose:reach(mix(gripStart,end,j/poses))});
    const held=states.at(-1).point,carry=b.hand;
    eq(b.holding,i);near(b.pitch,p.tilt);
    if(audit?.motion)assert(mouse&&!patrol);
    const launch=frame('release',1,{...audit?.motion,pose:reach(end),grip:!mouse&&quiet,press:mouse&&!quiet});
    const mark=b.steps,point=b.hand,flight=[launch.point],thrown=source.thrown??null;
    eq([!!control.throw,launch.air,launch.holding],[!quiet,!quiet,quiet?i:-1]);
    // A one-step input probe, not a completed flight. Never issue a
    // flight receipt, change the chosen aim or skip a landing assertion
    // for any of the unmodified release/hold pairs.
    if(audit?.motion)return {commands,states,control,mark,held,launch};
    let velocity=command.v;
    if(!mouse&&!quiet){
      eq([thrown.thing,thrown.from,thrown.foot],[i,point,control.held]);
      near(distance(point,command.top),0);near(distance(thrown.foot,command.from),0);
      near(thrown.over,poses/hz);near(thrown.far,kind==='drop'?0:distance(begin,end));
      velocity=scale(thrown.dir,Math.min(rules.hand.throwMax,thrown.speed)/Math.hypot(...thrown.dir));
    }
    const {count:freeCount,stop}=command.path,breaks=o.kind==='shatter';
    // A landing on furniture can be earlier than the grid-only floor.
    // Never retime the controller or camera to fit such a landing.
    const count=airCount??freeCount;
    assert(Number.isInteger(count)&&count>1&&count<=freeCount);
    for(let k=2;k<=count;k++){
      const label=k===count?'floor':k===count-1?'before':k===stop?'blocked':k===stop-1?'edge':
        k===5?'early':k===Math.floor(count/2)?'half':'moving';
      const angle=Math.atan2(.1-rules.hand.eye,kind==='drop'?.62:.62+((stop??count)-1)*.1);
      // Only the drop stays inside the player's reach throughout. A fresh
      // press while it is still in the air should be ignored, not queued.
      const extra=kind==='drop'&&!quiet&&k===5;
      const aside=kind==='drop'?[method==='right'?.28:-.28,1.17,-.51]:home[method];
      const follow=mouse?null:mix(end,aside,Math.min(1,(k-1)/12));
      const q=frame(label,1,{grip:!mouse&&(quiet||extra),pose:mouse?home:reach(follow),
        pitch:p.tilt+(angle-p.tilt)*(k-1)/(freeCount-1)});
      if(extra)eq([q.eligible,q.offered,!!control.grab],[-1,-1,false]);
      if(quiet){
        eq([q.holding,q.air,q.broken],[i,false,false]);
        near(distance(q.point,mouse?launch.point:below(b.hand,height)),0);
      }
      else{
        eq([q.air,q.broken,q.holding],[k<count,breaks&&k===count,-1]);
        if(k<count)assert(q.eligible!==i);
      }
      flight.push(q.point);
    }
    const floor=b.steps;
    eq(sounds.events,[]);
    const due=Math.ceil(floor/period)*period+1;
    frame('settled',due+period*2-b.steps);
    eq([sounds.events.length,sounds.voices.length],[+!quiet,+!quiet]);
    let again=null;
    if(!quiet){
      const e=sounds.events[0];eq(e.step,due);
      eq([e.object.x,e.object.z],[o.x,o.z].map(v=>+v.toFixed(2)));
      eq(s.inputs.flatMap(a=>a.throws),[{i,x:o.x,y:o.z}]);
      if(kind==='drop'){
        eq([body.takeable(),states.at(-1).offered],breaks?[-1,-1]:[i,i]);
        if(retakeAt){
          // Diagnostic only. The normal run squeezes without changing pose.
          // These controls differ only after the identical settled sample.
          const from=pose[method];
          for(let j=1;j<=30;j++)frame('lower',1,{pose:reach(mix(from,retakeAt,j/30))});
          frame('pause',3);
        }
        again=frame('again',1,{grip:true});
        if(!retakeAt)eq(again.holding,breaks?-1:i);
      }
    }else eq(s.inputs.flatMap(a=>a.throws),[]);
    if(patrol){
      frame('listen',period*patrol.after);
      eq(n.C.filter(q=>q.awake).map(q=>q.id),['listener']);
      eq([sounds.events.length,sounds.voices.length],[+!quiet,+!quiet]);
    }else assert(!n.C.some(q=>q.awake)&&n.t<rules.wakes[0]&&!n.F.fire);
    const row={code,method,kind,quiet,seed:nightSeed,i,height,model:r.item.model,radius:r.item.radius,breaks,metres,rooms,
      steps:b.steps,run,slow,mark,floor,due,held,carry,first:launch.point,flight,point,velocity,thrown,
      take:take.step,again:again?.holding??null,events:sounds.events,voices:sounds.voices,
      physics:digest(path.slice(0,due+period*2)),beats:digest(sounds.calls),calls:sounds.calls.length};
    const query={mode:'live',tier:'quest',seed:nightSeed,xrlight:light,sound:0};
    return {row,states,commands,query,command};
  }finally{device.done();}
}
