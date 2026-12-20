// Additional R471 probes. These hooks run ONLY in the -light reports.
// Observe what actually crossed start/read, including the absence of a
// keyboard start method on the old fixture. Never synthesize its answer.
import assert from 'node:assert/strict';

export function observe(vr,keys,wrap,pads,hand,getFiller,events){
  const control=()=>getFiller()===vr?'vr':events?'keys':'blank';
  const button=pads.find(p=>p.handedness!==hand).gamepad.buttons[0];
  const starts=[],reads=[];
  for(const [name,source] of [['vr',vr],['keys',keys]]){
    if(!source.start)continue;
    const start=source.start;
    source.start=function(...args){
      starts.push({name,args:structuredClone(args)});
      return start.apply(this,args);
    };
  }
  const read=wrap.read;
  wrap.read=function(b,session){
    const before=[b.steps,b.phase,b.torch,b.holding];
    const i=read.call(this,b,session);
    reads.push({before,light:i.flashlight,use:i.use,grab:i.grab,drop:i.throw||false});
    return i;
  };
  function key(code){
    assert(events&&getFiller()===keys&&['KeyF','KeyE'].includes(code));
    for(const type of ['keydown','keyup']){
      const event=Object.assign(new Event(type),{code,repeat:false});
      events.dispatchEvent(event);
    }
  }
  return {control,starts,reads,key,button};
}

// Short test stands, not a playable walk. One row per picture, change
// of source or body step. Keep the rule clock separate from the light a
// source requested and the value actually written to the body that step.
function record(h){
  const {control,starts,reads,key,button}=h.watch,rows=[];
  function save(tag,fields={}){
    const b=h.b,p=h.session.night.P;
    rows.push({tag,source:control(),at:b.steps,phase:b.phase,hidden:b.hidden,torch:b.torch,
      holding:b.holding,rule:p.flash,ruleStep:h.session.night.step,
      ...(control()==='vr'?{wish:h.input.wish.flashlight,trigger:button.pressed}:{}),
      ...fields,...(starts.length?{starts:starts.splice(0)}:{}),...(reads.length?{reads:reads.splice(0)}:{})});
  }
  save('night');
  function switchTo(direction){
    if(direction==='leave')h.leave();
    else if(direction==='enter')h.enter();
    else {assert.equal(direction,'restart');h.night(h.seed+1);}
    save(direction);
  }
  function step(tag,{down=false,code, ...pose}={}){
    if(control()==='vr'){
      assert(!code);
      Object.assign(button,{pressed:down,value:Number(down)});
      const p=h.picture(tag,pose);
      save(tag,{steps:p.steps,closed:!!pose.closed,eighths:pose.eighths??8,
        grab:p.grab,drop:p.thrown,speed:p.speed,use:p.use});
    }else{
      assert(!down&&!Object.keys(pose).length);
      if(code)key(code);
      h.flat(tag,1);save(tag,{steps:1,...(code?{code}:{})});
    }
  }
  function repeat(n,...args){for(let i=0;i<n;i++)step(...args);}
  return {rows,switchTo,step,repeat};
}

// Trigger held across a return is not another pull. Just one observed
// release, on a picture with NO body step, should let a fresh pull work.
function pull({step,repeat},closed=false){
  repeat(3,'held',{closed,down:true});
  step('up between steps',{closed,eighths:0});
  step('pull',{closed,down:true});
  step('still down',{closed,down:true});
  step('released',{closed});
}

function shelter({open,body,BODY_PER_RULE},hand,origin,path,auto,dark){
  const hd=body.hides.find(v=>v.code==='H20');
  const len=Math.hypot(hd.x-hd.ex,hd.z-hd.ez),ux=(hd.x-hd.ex)/len,uz=(hd.z-hd.ez)/len;
  const h=open(hand,{leave:true,seed:83,
    place:bd=>bd.put(hd.ex-ux*.4,hd.ez-uz*.4,hd.x,hd.z)||bd.put(hd.ex,hd.ez,hd.x,hd.z),
    at:({way})=>[...way.edgeOf(hd,'in').rest]});
  const rec=record(h),{rows,step,repeat,switchTo}=rec;
  const result={hand,origin,path,auto,dark,rows};
  if(origin==='keys')switchTo('leave');
  repeat(3,'ready');
  assert.equal(h.b.focus?.o?.code,hd.code);
  if(dark)step('off',origin==='keys'?{code:'KeyF'}:{down:true});
  step('before');
  if(path==='free'||path==='restart'){
    switchTo(origin==='vr'?'leave':'enter');
    step('first');
    if(path==='restart'){switchTo('restart');step('fresh night');}
  }else{
    if(origin==='keys')step('use',{code:'KeyE'});
    else{
      step('grip',{closed:true});
      const c=h.way.state().cur;
      const at=c?.way?c.rest.map((v,i)=>v+c.way[i]*c.need):h.AT;
      step('stroke',{closed:true,at});
    }
    for(let i=0;h.b.phase!=='hidden'&&i<1500;i++)step('approach');
    assert.equal(h.b.phase,'hidden',[hand,origin,path,'no entry'].join(' '));
    assert.equal(h.b.hidden,hd.i);
    const out=origin==='vr'?'leave':'enter',back=origin==='vr'?'enter':'leave';
    if(path==='relit'){
      step('auto');
      step('relight',origin==='keys'?{code:'KeyF'}:{down:true});
      step('manual');
    }
    if(path!=='stay')switchTo(out);
    if(path==='bounce')switchTo(back);
    // Do not press on a continuous VR visit. A newly arriving VR
    // controller, by contrast, reports the trigger down from picture 1.
    const down=rows.at(-1).tag==='enter';
    step('first',{down});repeat(2*BODY_PER_RULE,'settle',{down});
  }
  if(h.watch.control()!=='vr'){
    switchTo('enter');
    pull(rec);
  }else if(path==='free'||path==='restart'||rows.at(-1).trigger){
    // In free space the receiver already saw the trigger up. Make
    // another genuine change of controls before the held-trigger test.
    if(!rows.at(-1).trigger){switchTo('leave');switchTo('enter');}
    pull(rec);
  }else{
    step('pull',{down:true});step('still down',{down:true});step('released');
  }
  return result;
}

function carry({open,by},hand,o,kind,gap,closed,dark){
  const h=open(hand,by(o)),rec=record(h),{rows,step,repeat,switchTo}=rec;
  repeat(3,'open');
  if(dark)step('off',{down:true});
  step('before');
  const at=k=>[h.AT[0],h.AT[1]+.012*k,h.AT[2]];
  if(kind!=='owed')step('take',{closed:true});
  for(let k=1;k<=6;k++)step('rise',{closed:kind!=='owed',at:at(k)});
  if(kind==='owed'){
    step('close between',{closed:true,eighths:4,at:at(7)});
    step('take open',{eighths:4,at:at(8)});
  }else if(kind==='waits')step('open between',{eighths:4,at:at(7)});
  assert.equal(h.b.holding,o.i);
  switchTo('leave');repeat(gap,'flat');switchTo('enter');
  pull(rec,closed);
  if(!closed&&h.b.holding===o.i)step('close again',{closed:true});
  step('open again');repeat(3,'after');
  return {hand,code:o.code,item:o.i,kind,gap,closed,dark,rows};
}

export function probes(env){
  const {HANDS,rules,things,current}=env,hide=[],held=[];
  const setting=rules.stage.hide;
  assert.equal(setting.lightOff,true);
  try{
    for(const hand of HANDS)for(const origin of current?['vr','keys']:['vr']){
      for(const auto of [true,false])for(const dark of [false,true]){
        setting.lightOff=auto;
        for(const path of ['stay','switch','bounce'])hide.push(shelter(env,hand,origin,path,auto,dark));
        if(!auto)continue;
        for(const path of ['free','restart'])hide.push(shelter(env,hand,origin,path,auto,dark));
        if(current&&!dark)hide.push(shelter(env,hand,origin,'relit',auto,dark));
      }
    }
  }finally{setting.lightOff=true;}
  for(const o of things)for(const hand of HANDS)for(const kind of ['kept','owed','waits'])
    for(const gap of [0,1,5])for(const closed of [false,true])for(const dark of [false,true])
      held.push(carry(env,hand,o,kind,gap,closed,dark));
  return {hide,carry:held};
}
