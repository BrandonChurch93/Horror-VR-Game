// Lead 1000 / R490. Confirm what was launched, from which height and
// what really reached the floor. This is NOT a passing run of QA 18.
// node tools/lib/dock-throw-check.mjs GAME VISITS REPORT write|read
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';
import {near,wrap,distance} from './xr-shelter-stick.mjs';
import {open,plan,modes,photos,eye,query,hmd,index,delta,target} from './dock-throw-route.mjs';
import {items} from './floor-contact.mjs';
import {add,below,flat,forward,limit,scale,sub} from './throw-line.mjs';
import {historical,predict,velocity,backwards,match,onFloor,passes,xyz,prior} from './dock-throw-flight.mjs';
import {eyes,difference,contact} from './dock-throw-pixels.mjs';

const eq=assert.deepEqual,rad=x=>x*Math.PI/180,round=x=>+x.toFixed(2);
const source='VR sticks and hands';
const get=(rows,label)=>{
  const matches=rows.filter(r=>r.label===label);eq(matches.length,1,label);return matches[0];
};
const numbers=a=>a.map(x=>x||0); // JSON drops the sign of zero
const first=mode=>mode==='late'?12:3;

export function load(dir,mode){
  target(mode);local(dir);
  const root=join(dir,mode);
  const bytes=read(join(root,'visit.json.gz')),raw=read(join(root,'observations.json.gz'));
  const v=JSON.parse(gunzipSync(bytes));
  const observed={...v,views:v.views.map(({image,...f})=>f)};
  eq(observed,JSON.parse(gunzipSync(raw)));
  return {v,record:sha(bytes),observed:sha(raw)};
}

// Validate the mounted URL, the served bytes, all the responses and
// the double read of the sight grid. No mock responses or dev server.
function network(lab,v){
  const {files,site}=lab.m.pkg,served=new Set(),twice=[];
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  for(const r of v.requests){
    const f=files.get(r.key);assert(f,r.key);
    const path=r.key==='index.html'?'/?'+new URLSearchParams(query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected,r.n,r.hash,r.type],[path,'GET',200,null,f.b.length,f.hash,f.type]);
    if(served.has(r.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key)&&!twice.length);
      twice.push(r.key);
    }
    served.add(r.key);
  }
  const needed=k=>(!k.startsWith('statues/')||k==='statues/mammoth_play.glb')&&!k.startsWith('assets/bank-worker-');
  eq([...served].sort(),[...files.keys()].filter(needed).sort());
  eq(v.requests.filter(r=>r.key===site.asset).map(r=>r.hash),[lab.identity.js]);
  return {responses:v.requests.length,distinct:served.size,twice};
}

function controls(c,a,trigger=false){
  const {left:L,right:R}=c;
  eq(c.height,Math.fround(hmd));match(c.head,a.look,2e-7);
  match(L.pos,a.left,2e-7);match(R.pos,a.right,2e-7);
  eq(L.rot,[0,0,0,1]);match(R.rot,a.ray,2e-7);
  eq(L.axes,[null,null,...numbers(a.axes)]);eq(R.axes,[null,null,a.turn||0,0]);
  eq(L.buttons,[0,+a.closed,0,+a.click,0,0,0]);eq(R.buttons,[+trigger,0,0,0,0,0,0]);
}
function entrance(v,p){
  eq([v.initial.phase,v.initial.night],['title',0]);
  const {menu,first:f}=v;eq(menu.map(r=>[r.label,r.n,r.step,r.phase]),
    [['enter',0,0,'title'],['title',60,0,'title'],['start',0,0,'night']]);
  for(const [i,r] of menu.entries()){
    eq([r.views,r.light,r.presenting,r.source,r.clock],[2,'right',true,source,menu[0].clock+(i?60:0)]);
    controls(r.controls,p.commands[0],i===2);
  }
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,1,0,0,null,'office',[],null]);
  const ticks=p.steps/15,room=items[target(p.mode).code].room;
  eq([v.final.phase,v.final.night,v.final.seed,v.final.step,v.final.t,v.final.brain,v.final.player.room,
    v.final.faults,v.final.result],['night',1,1,ticks,(ticks-1)/4,null,room,[],null]);
}
function held(r,index,mid){
  const {item:o,left:h,carrier:c}=r;
  eq([r.game.holding,o.air,o.drawn,c?.carries,o.pieces],[index,false,'in the hand',mid==='N12'?null:mid,null]);
  match(h,r.heldAt);match(h,r.intent.hand);
  match(xyz(o),below(h,o.tall));match(xyz(o),r.intent.held);
  match(c.at,add(xyz(o),[0,o.tall/2,0]));
}

export function walk(lab,v,p){
  const {mode,rows,beats}=v,{m,api:{XR}}=lab;
  const {code:mid,i:index}=target(mode),fixture=items[mid];
  const {name,kind,takes,height,home,walk:[run,walk,sneak],take}=fixture;
  const inHand=mode==='hold'||mode===fixture.hold,cart=mid==='N12';
  const pickup='Left grip: pick up '+takes+' ('+name+')',carrying='Left grip: throw '+takes+' ('+name+')';
  eq([index,lab.routes.get(mid).item.height],[fixture.i,height]);
  eq([mode,v.plan,v.identity,v.query,v.eye,v.device,v.served,v.iwer],
    [p.mode,digest(p),lab.identity,query,eye,'Meta Quest 3',lab.identity.js,sha(read('node_modules/iwer/build/iwer.min.js'))]);
  eq(v.iwer,'954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844');
  assert(v.version&&v.card);const served=network(lab,v);entrance(v,p);
  eq([p.choice,p.before,p.steps,p.paceSteps,rows.length,beats.length],
    [fixture.choice,fixture.before,fixture.before+76,{run,walk,sneak},p.commands.length,p.steps/m.period]);
  near(p.metres,fixture.metres);match([p.mark.x,p.mark.z],fixture.mark);
  const rooms=[],steps={run:0,walk:0,sneak:0},seen=photos[mode],origin=v.first.player;
  eq([origin.x,origin.z],[m.data.map.start.x,m.data.map.start.y]);
  let frame=rows[0].frame,meters=0,last=origin;
  for(const [i,a] of p.commands.entries()){
    const r=rows[i],b=r.game,o=r.item;
    controls(r.controls,a);
    eq([r.label,r.n,r.phase,r.source,r.views,r.presenting,r.visible,r.light,r.tier,r.drawn],
      [a.label,a.n,'night',source,2,true,'visible','right','quest','gloves']);
    eq([r.clock,r.asked,b.steps,r.rule,r.t,r.frame],
      [v.menu[2].clock+a.step,a.step,a.step,Math.ceil(a.step/m.period),Math.floor((a.step-1)/m.period)*m.data.rules.dt,frame]);
    frame++;
    if(seen.includes(a.label)){eq(get(v.views,a.label).frame,frame);frame++;}
    eq([b.phase,b.hidden,b.torch,b.tablet,b.crouch,b.pace,r.wish.hands,r.wish.pace,r.wish.grab,r.wish.turn],
      ['free',-1,true,false,false,a.pace,2,a.pace,a.closed,a.turn||0]);
    eq([r.wish.flashlight,r.wish.use,r.wish.tablet,r.curls.left],[true,false,false,[0,+a.closed]]);
    match([b.x,b.z],[a.x,a.z],1e-5);
    const lag=rad(XR.turn.smooth)*a.turn/m.hz;
    near(wrap(rad(r.rig.yaw)-a.yaw-lag),0,1e-6);
    const gaze=new Euler().setFromQuaternion(new Quaternion(...a.look),'YXZ');
    near(wrap(rad(r.head.yaw-r.rig.yaw)-gaze.y),0,1e-6);
    near(rad(r.head.pitch),gaze.x,1e-6);
    match(xyz(r.head),add(xyz(r.rig),[0,hmd,0]),1e-6);
    assert(r.head.eyesApart>0);near(r.head.eyesApart/2,r.head.behind,1e-6);
    match([b.shownX,b.shownZ],[r.rig.x,r.rig.z],1e-5);
    match(r.left,add(xyz(r.rig),forward(rad(r.rig.yaw),...r.inRig)),1e-6);
    const dist=Math.hypot(b.x-last.x,b.z-last.z);
    near(dist,a.n*(m.data.rules.player[a.pace]??0)/m.hz,1e-5);
    if(a.pace!=='still')steps[a.pace]+=a.n;
    meters+=dist;last=b;
    if(rooms.at(-1)!==r.room)rooms.push(r.room);
    eq([o.i,o.code,o.name,o.kind,o.takes,o.as,o.tall,o.canThrow,o.take,o.on,o.shardsOn],
      [index,mid,name,kind,takes,cart?'shape':'copy',height,true,1.3,+cart,+cart]);
    if(a.step<take){
      eq([o.drawn,xyz(o),o.air,o.pieces,b.holding,r.carrier,r.heldAt],
        ['standing',home,false,null,-1,null,null]);
    }else if(a.step<=p.before||inHand)held(r,index,mid);
    if(a.step<=p.before||inHand)eq(r.thrown,null);
  }
  eq(rooms,p.rooms);eq(steps,p.paceSteps);near(meters,p.metres,1e-5);
  for(const [i,b] of beats.entries()){
    eq([b.step,b.rule,b.t,b.input.bumps,b.input.fix,b.input.lures],[i*m.period,i+1,i*m.data.rules.dt,[],-1,[]]);
    eq([b.input.x,b.input.y,b.input.hide,b.input.leave,b.input.sw,b.input.flash,b.input.tablet],
      [b.x,b.z,-1,false,-1,true,false]);
    if(b.step>=take)match([b.x,b.z],[p.mark.x,p.mark.z]);
    if(b.step<=p.before)eq([b.air,b.moved,b.broken,b.holding],[false,b.step>=take,false,b.step>=take?index:-1]);
    if(b.step>=take&&b.step<=p.before)match(b.item,below(b.hand,height));
  }
  const far=get(rows,'far'),refused=get(rows,'refused'),offer=get(rows,'offer'),taken=get(rows,'taken');
  eq([far.canTake,get(rows,'far-grip').game.holding,refused.game.holding,offer.canTake,offer.prompt,taken.prompt],
    [false,-1,-1,true,[pickup],[carrying]]);
  const reach=[far,offer].map(r=>distance(flat(r.left),flat(xyz(r.item))));
  assert(reach[0]>lab.api.XR.hand.reach&&reach[1]<lab.api.XR.hand.reach);
  eq(taken.game.steps-taken.n+1,take);
  // A non-breaking item at the player's feet can be offered again.
  eq(rows.filter(r=>r.canTake&&(mid==='N3'||inHand||r.game.steps<=p.before)).map(r=>r.label),['offer']);
  return {served,plan:v.plan,rows:rows.length,reads:beats.length,metres:meters,steps,rooms,reach,
    pickup:offer.prompt[0],holding:taken.prompt[0],handGap:distance(taken.left,taken.heldAt),
    inputs:digest(rows.map(r=>[r.n,r.controls])),beats:digest(beats),poses:digest(rows.map(r=>r.game))};
}

export function land(lab,v,step,where){
  const {i:index,code:mid}=target(v.mode),{name,kind}=items[mid];
  const {m,api:{PLAY,bank}}=lab,{radius}=lab.routes.get(mid).f;
  const next=step?Math.ceil(step/m.period)*m.period:null,found=[];
  for(const b of v.beats){
    const requests=b.sounds.filter(e=>e.thing||e.what==='landed'||e.what==='lure');
    if(b.step!==next){
      eq([b.input.throws,b.events,b.loud,requests],[[],[],[],[]]);continue;
    }
    const [x,,z]=where,at={x:round(x),z:round(z)};
    eq([b.air,b.broken,b.item,b.input.throws],[false,kind==='shatter',where,[{i:index,x,y:z}]]);
    eq(requests,[{what:'landed',thing:mid,kind,name,...at}]);
    eq(b.events,[{type:'thrown',what:mid,x:at.x,y:at.z}]);
    eq(b.loud.map(e=>[e.what,e.r,e.loud]),[['thrown',radius,true]]);
    // Route the observed event through the game's dispatch table to a
    // recorder, not a speaker. No assertion about audible playback.
    const shots=[],e={has:k=>bank.has(k),shot:(key,info)=>shots.push({key,...info})};
    PLAY.landed({when:b.t,e},requests[0]);
    eq(shots,[{key:'land.'+mid,at,when:b.t,level:1}]);
    found.push({step:b.step,read:b.step+1,time:b.t,delay:b.step+1-step,at,radius,shots});
  }
  eq(found.length,step?1:0);
  return found[0]??null;
}

export function release(lab,v,hold){
  const {m}=lab,{mode,rows,beats}=v,{hz}=m;
  const at=k=>get(rows,k),priorPose=at('aim-3'),open=at('at-'+first(mode));
  const before=priorPose.game.steps,heldFrame=get(hold.rows,'at-3');
  const t=open.thrown,anchor=xyz(heldFrame.item),firstRead=beats.find(b=>b.step===before+1);
  const gap=(open.clock-priorPose.clock)/hz;
  eq(before,1109);eq(['aim-1','aim-2','aim-3'].map(l=>at(l).n),[3,3,3]);
  match(open.left,heldFrame.left);match(firstRead.hand,open.left);match(firstRead.held,anchor);
  match(add(xyz(priorPose.item),sub(open.left,priorPose.left)),anchor);
  match(heldFrame.carrier.at,add(anchor,[0,heldFrame.item.tall/2,0]));
  match(heldFrame.left,prior.hand);match(anchor,prior.base);
  const moved=distance(priorPose.left,open.left);
  near(moved,mode==='drop'?0:Math.hypot(...delta),1e-6);
  if(mode==='hold'){
    for(const b of beats.filter(b=>b.step>before)){
      eq([b.holding,b.air,b.broken,b.moved],[index,false,false,true]);match(b.item,anchor);match(b.held,anchor);
    }
    return {before,first:firstRead.step,hand:open.left,centre:open.carrier.at,base:anchor,moved,
      final:at('settled').game.holding,cue:land(lab,v,null,null)};
  }
  assert(t);
  eq([t.thing,firstRead.air,firstRead.holding,firstRead.broken,firstRead.moved],[index,true,-1,false,true]);
  match(t.from,open.left);match(t.foot,anchor);match(t.foot,below(t.from,open.item.tall));
  const s=open.swing;
  near(t.far,s.far);near(t.speed,s.speed);near(t.over,s.over);
  const actual=velocity(m,t);
  if(mode==='late'){
    eq([gap,t.over,t.far,t.speed],[.2,0,0,0]);assert(gap>lab.api.XR.swing.late);
  }else{
    eq(gap,.05);near(t.over,(open.clock-at('aim-2').clock)/hz);
    assert(gap<lab.api.XR.swing.over&&t.over>=lab.api.XR.swing.over);near(t.far,moved);
    match(s.v,scale(sub(open.inRig,at('aim-2').inRig),1/t.over));
  }
  if(mode==='swing'){
    match(t.dir,forward(rad(open.rig.yaw),...s.v));match(t.dir,prior.dir);
    near(t.speed,prior.speed);near(t.speed,Math.hypot(...delta)/t.over,1e-5);
    assert(t.speed<m.data.rules.hand.throwMax&&t.speed>0);
  }else{eq([t.dir,t.speed,s.v],[[0,-1,0],0,[0,0,0]]);}
  const start=backwards(m,firstRead.item,actual);
  match(start,anchor);match(start,t.foot);
  const hand=predict(m,t.from,actual),foot=predict(m,anchor,actual);
  const ground=rows.find(r=>r.game.steps>before&&onFloor(r.item));
  assert(ground,'missing floor contact');
  const step=ground.game.steps,k=step-before,previous=at('at-'+(k-1)),point=xyz(ground.item);
  eq(k,foot.sum[2]);assert(previous.item.air&&previous.item.y>0);
  const errors=[];
  function check(step,pt,air,broken){
    const i=step-before;
    const expected=foot.samples[Math.min(i,k)-1];
    eq([air,broken],[i<k,i>=k]);match(pt,expected);errors.push(distance(pt,expected));
  }
  for(const b of beats.filter(b=>b.step>before)){
    eq([b.holding,b.moved],[-1,true]);check(b.step,b.item,b.air,b.broken);
  }
  for(const r of rows.filter(r=>r.game.steps>before)){
    const o=r.item,broken=r.game.steps>=step;
    eq([r.game.holding,r.heldAt,r.carrier,r.thrown,r.canTake],[-1,null,null,t,false]);
    eq([o.drawn,o.pieces],broken?['broken',{as:'shape',at:point}]:['where it landed',null]);
    check(r.game.steps,xyz(o),o.air,broken);
  }
  const miss=p=>distance(flat(point),p.sum.slice(0,2));
  near(miss(foot),0);
  const travel=distance(flat(t.from),flat(point));
  if(mode==='swing'){
    near(miss(hand),prior.miss);match(point,prior.landed);match(hand.sum,prior.want);
    eq([passes(miss(hand)),hand.sum[2],k],[false,45,41]);assert(travel>.1);
    near(miss(hand),(hand.sum[2]-k)*Math.hypot(...flat(actual))/hz);
  }else{
    eq([travel,k,t.speed],[0,29,0]);
    const early=at('at-25').item;
    eq(flat(xyz(early)),flat(point));assert(early.air&&early.y>0&&!onFloor(early));
  }
  return {before,gap,first:firstRead.step,firstRead:firstRead.item,firstFrame:open.game.steps,
    moved,throw:t,velocity:actual,start,continuity:distance(start,anchor),compared:errors.length,
    worst:Math.max(...errors),airborne:xyz(previous.item),step,flight:k,point,travel,
    hand:{prediction:hand.sum,miss:miss(hand),within:passes(miss(hand))},
    base:{prediction:foot.sum,miss:miss(foot),within:passes(miss(foot))},cue:land(lab,v,step,point)};
}

export function together(all){
  const {swing:a,hold:b,drop:c,late:d}=all;
  const core=(v,max)=>v.rows.filter(r=>r.game.steps<=max).map(({frame,clock,...r})=>r);
  for(const v of [b,c,d]){
    eq([v.first,v.version,v.card,v.device],[a.first,a.version,a.card,a.device]);
    const until=v===c?1100:1109;
    eq(core(v,until),core(a,until));
    eq(v.beats.filter(t=>t.step<=until),a.beats.filter(t=>t.step<=until));
  }
  for(const r of a.rows){
    const twin=b.rows.find(x=>x.game.steps===r.game.steps);
    const {left,...rest}=r.controls;
    eq({...rest,left:{...left,buttons:twin.controls.left.buttons}},twin.controls);
    for(const k of ['head','rig','room','t','rule'])eq(r[k],twin[k]);
  }
  for(const r of c.rows.filter(r=>r.game.steps>=1121)){
    const other=d.rows.find(x=>x.game.steps===r.game.steps);
    eq([r.controls,r.game,r.item],[other.controls,other.game,other.item]);
  }
  eq(c.beats.slice(74),d.beats.slice(74));
  return {swingHold:core(b,1109).length,swingLate:core(d,1109).length,swingDrop:core(c,1100).length,
    sharedBeats:a.beats.filter(b=>b.step<=1100).length};
}

export async function inspect(game,dir){
  local(game,dir);sharp.cache(false);sharp.concurrency(1);
  const lab=await open(game);
  try{
    const all={},visits={};
    for(const mode of modes){
      const {v,record,observed}=load(dir,mode);
      const route=walk(lab,v,plan(lab,mode)),pixels=await eyes(v,join(dir,mode));
      all[mode]=v;visits[mode]={record,observed,route,pixels};
    }
    const common=together(all);
    for(const mode of modes)visits[mode].result=release(lab,all[mode],all.hold);
    const grip=await difference(dir,all.swing,all.hold),falls=await difference(dir,all.drop,all.late);
    eq(grip.length,6);assert(grip.every(f=>f.changed.every(n=>n>0)));
    eq(falls.length,3);assert(falls.every(f=>f.changed.every(n=>n===0)));
    const impact={};
    for(const k of ['swing','hold','drop'])
      impact[k]=await contact(dir,all[k],k==='drop'?29:41,k==='hold');
    const {version,card,device,iwer}=all.swing;
    return {game:lab.identity,device,version,card,iwer,query,limit,old:historical(lab.m),
      common,grip,falls,impact,...visits};
  }finally{await lab.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [game,dir,file,mode,...more]=process.argv.slice(2);
  eq(more,[]);local(file);
  const audit=await inspect(game,dir);
  receipt(mode,file,audit,'Dock throw audit');
  for(const k of modes)console.log('N3',k,JSON.stringify(audit[k].result));
  console.log('Matched',JSON.stringify([audit.common,audit.grip,audit.falls]));
  console.log('Break frames',JSON.stringify(audit.impact));
  console.log('Controller prediction FAIL retained. This is not QA 18.');
}
