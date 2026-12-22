// Phase 5 · controller inputs for the pinned night. No fixture placement,
// desired intents, saved player state, changed wakes or forced availability.
// Vite reads the XR modules (including the rooms' JSON) from that checkout.
import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {Group,Scene,Vector3} from 'three';
import {readFileSync} from 'node:fs';
import {museum} from './shelter-route.mjs';
import {validate} from './shelter-walk.mjs';
import {sha,digest} from './locker-night.mjs';
import {original} from './comfort-release.mjs';

const eq=assert.deepEqual;
export const near=(a,b,eps=1e-7)=>assert(Number.isFinite(a)&&Math.abs(a-b)<eps,a+' vs '+b);
export const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const other=hand=>hand==='left'?'right':'left';
export const home={left:[-.2,1,-.1],right:[.2,1.3,-.25]};
const xyz=(x,z)=>[x,z];
const btn=on=>({pressed:!!on,value:Number(!!on)});

export async function loadNight(dir,walk,release=null){
  const m=await museum(dir,release),site=m.pkg.site;
  const bytes=readFileSync(walk),flat=JSON.parse(bytes);
  eq(sha(bytes),'11664ec6816929371662aab3d5642fb1335bc0962006476c478cdfa0e3c30432');
  // Keep the historical walk pinned. A separately verified release may
  // reuse the route, never the original game identity or its outcome.
  if(release){
    const {game,tree,js,manifest}=original;
    eq(flat.pin,{game,tree,js,manifest,grid:m.pin.grid});
  }else eq(flat.pin,m.pin);
  eq(flat.faces,m.faces);
  eq(validate(m,flat.nights,flat.rows),flat.summary);
  const words=await site.load('src/game/input.js');
  const files=['numbers','way','hands','input','body','fix','hide'].map(s=>'src/xr/'+s+'.js');
  const sources=Object.fromEntries([...files,'src/xr/index.js','src/game/body.js','src/game/session.js',
    'data/rooms.json','data/map.json','config/rules.json'].map(p=>[p,sha(site.read(p))]));
  const server=await createServer({root:site.root,configFile:false,appType:'custom',publicDir:false,
    server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true}});
  try{
    const [{XR},{makeWay},{makeHands},{makeInput,makeSource},{makeBody:makeRig},{makeFix},{makeHide}]=
      await Promise.all(files.map(f=>server.ssrLoadModule('/'+f)));
    eq([XR.way.on,XR.way.pull,XR.way.inside.push,XR.way.grip,XR.turn.mode,XR.turn.smooth,XR.hide.turn,
      XR.hide.eye,m.data.rules.stage.hide.lightOff],[true,.2,.15,.14,'smooth',90,true,true,true]);
    const api={XR,makeWay,makeHands,makeInput,makeSource,makeRig,makeFix,makeHide,words};
    const initial=XR.hands.light;
    return {m,flat,api,identity:{...m.pin,sources,walk:sha(bytes)},close:async()=>{
      XR.hands.light=initial;await server.close();site.clean();
    }};
  }catch(e){await server.close();throw e;}
}

function controller(handedness){
  const pose={transform:{position:new Vector3(...home[handedness]),orientation:{x:0,y:0,z:0,w:1}}};
  return {handedness,targetRaySpace:pose,gripSpace:pose,gamepad:{axes:[0,0,0,0],buttons:Array.from({length:6},()=>btn(false))}};
}

export function start(lab,seed,code,hand){
  const {m,api}=lab,{g,hz,period}=m;
  const {XR,makeWay,makeHands,makeInput,makeSource,makeRig,makeFix,makeHide,words}=api;
  const {free,sight,map,nav,rules,sim,makeBody,openSession}=m.data;
  const scene=new Scene(),group=new Group(),body=makeBody(m.data),b=body.state;
  const game={body,live:rules,tablet:{group:new Group()},things:{group:new Group()}};
  scene.add(group,game.tablet.group);
  assert(['left','right'].includes(hand));XR.hands.light=other(hand);
  const rig=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const r=rig.state,input=makeInput(),hands=makeHands({rig:group,game}),fix=makeFix({scene,game});
  const view=kind=>{
    const h=rules.stage.hide,v=h.byKind&&h.views?.[kind]||h;
    return {dim:v.dim,band:v.band,upright:!!v.upright,fov:rules.hand.fov};
  };
  const shell=makeHide({scene,view}),way=makeWay({scene,game,lookOut:shell.lookOut});
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  const h=body.hides.find(q=>q.code===code),face=m.faces[code];
  const pad={left:controller('left'),right:controller('right')},pads={inputSources:Object.values(pad)};
  // R593 only: the ray can survive a lost grip reading. Give them
  // distinct spaces without moving either hand in the older replays.
  const picture=lab.cover?.(body,rig,shell);
  if(picture)pad[hand].targetRaySpace={...pad[hand].gripSpace};
  const point=pad[hand].gripSpace.transform.position;
  rig.setHead(0,rules.hand.eye,0,0,0);
  // Exactly one rig initialization: at the game's own start, never at cover.
  let starts=0;
  const source=makeSource({body:rig,input,hands,fix,way,
    onStart(){assert.equal(++starts,1);rig.place(b.x,b.z,b.yaw);},
    lightOff:()=>rules.stage.hide.lightOff!==false});
  body.words(words.wordsOf(source),words.byHandOf(source),words.atEdgeOf(source));
  const s=game.session=openSession({sim,nav,map,rules,seed,body,source}),n=s.night,p=n.P;
  eq([starts,b.steps,b.x,b.z,source.name],[1,0,map.start.x,map.start.y,'VR sticks and hands']);
  const open=!!n.hideOpen[h.i],absent=way.absent(h,open);
  const shut=body.hides.filter(v=>!n.hideOpen[v.i]).map(v=>v.code);
  eq(shut,lab.flat.nights.find(v=>v.seed===seed).shut);
  eq(way.grips().refused,[]);
  const pulses=[],phases=[],uses=[],commands=[],rooms=['office'],path=[],notes=[];
  let metres=0,checks=0,gap=0,run=0;
  s.onStep(actions=>{
    for(const e of actions)if(e.what.includes('hiding'))notes.push([b.steps,n.t,e]);
  });
  const spot=()=>b.phase==='free'?null:body.hides[b.hidden];
  const local=([x,y,z])=>{
    const dx=x-r.rx,dz=z-r.rz,c=Math.cos(r.yaw),u=Math.sin(r.yaw);
    return [c*dx-u*dz,y-r.ry,u*dx+c*dz];
  };
  const floor=()=>r.hideEye!==null&&r.lift<0?XR.hide.handFloor-r.ry:null;
  function frame(label,count=1,opts={}){
    const {axes=[0,0],turn=0,click=false,grab=false,trigger=false,head=r.head.y,at}=opts;
    assert(Number.isInteger(count)&&(count>0||picture&&count===0)&&Math.hypot(...axes)<=1+1e-9&&Math.abs(turn)<=1+1e-9);
    if(at)point.set(...local(at));
    rig.setHead(0,head,0,0,0);
    pad.left.gamepad.axes=[0,0,...axes];pad.right.gamepad.axes=[0,0,turn,0];
    pad.left.gamepad.buttons[3]=btn(click);
    pad[hand].gamepad.buttons[0]=btn(trigger);pad[hand].gamepad.buttons[1]=btn(grab);
    const dt=count/hz,prior=b.phase,from=b.steps;
    const wish=input.read(pads,{getPose:q=>picture&&opts.noGrip&&q===pad[hand].gripSpace?null:q},{},dt);
    if(picture)eq(wish.hands.left.gripLost,!!opts.noGrip);
    const fresh=wish.fresh.closed&&wish.fresh.take;
    eq([wish.grab,wish.use],[grab,trigger]);
    for(let j=0;j<count;j++){
      const x=b.x,z=b.z,eye=b.eye,before=b.phase;
      hands.rest(wish,floor());
      s.step();
      const q=spot();
      rig.after(b,wish.crouch,q?{phase:b.phase,eye:q.eye,roof:q.roof??undefined}:null);
      assert(!s.over&&source.asked===b.steps&&s.inputs.length===Math.ceil(b.steps/period));
      assert(!source.last.grab&&!source.last.throw&&b.holding===-1&&!b.tablet,code+' stray pickup');
      if(source.last.use){
        const w=way.state();
        uses.push({label,step:b.steps,phase:before,raw:point.toArray(),world:source.last.hand,
          grab,trigger,pulses:w.pulses,focus:b.focus?.o?.code??null,x:b.x,z:b.z});
        if(w.pulses>pulses.length){eq(w.pulses,pulses.length+1);pulses.push(w.last);}
      }
      const delta=Math.hypot(b.x-x,b.z-z);
      gap=Math.max(gap,Math.hypot(b.px-x,b.pz-z,b.peye-eye));
      if(b.phase==='free'){
        assert(delta<=(rules.player[b.pace]??0)/hz+1e-8&&body.ok(b.x,b.z),code+' discontinuity '+label);
        const k=g.check(b.x,b.z,rules.hand.eye);g.check((b.x+x)/2,(b.z+z)/2,rules.hand.eye);
        checks+=2;metres+=delta;
        if(b.pace==='run')run++;
        if(rooms.at(-1)!==g.room(k))rooms.push(g.room(k));
      }else eq([b.hidden,b.pace],[h.i,'still']);
      const expected=p.entering>0?'entering':p.exiting>0?'exiting':p.hidden>=0?'hidden':'free';
      eq(b.phase,expected);
      if(b.phase!==before)phases.push({step:b.steps,phase:b.phase,t:n.t,hidden:p.hidden});
      near(r.hx,b.x);near(r.hz,b.z);
      path.push([b.steps,b.x,b.z,b.yaw,b.pace,b.phase,p.hidden,b.torch,source.last.use]);
    }
    const q=spot();
    if(picture)picture(dt);
    else if(q&&prior==='free'&&XR.hide.turn&&rules.stage.hide.turn!==false)rig.face(shell.lookOut(q));
    group.position.set(r.rx,r.ry,r.rz);group.rotation.y=r.yaw;group.updateMatrixWorld(true);
    hands.rest(wish,floor());hands.frame(wish,true,null);
    way.frame({presenting:true,dt,head:[r.hx,r.hz],b});
    shell.frame({spot:b.phase==='hidden'?q:null,eye:r.hideEye??r.eye});
    const w=way.state();
    eq(w.pulses,pulses.length);
    const c={label,count,from,step:b.steps,axes,turn,click,head,raw:point.toArray(),grab,trigger,fresh,
      x:b.x,z:b.z,look:r.look,pace:b.pace,phase:b.phase,held:!!w.cur?.held,d:w.cur?.d??null,
      pulses:w.pulses,hidden:p.hidden,lit:b.torch};
    // Read the mesh separately from drawn.handle (straight in lead 942).
    // Neither the observer nor the mesh drives the input.
    if(lab.onBar&&w.cur&&w.cur.held&&w.cur.open&&
      /^(?:(?:in|out)-(?:squeeze|travel-[1-4]|short-by-mm|cross)|fixed-(?:grip|stop))$/.test(label)){
      const inner=w.cur.mode==='out',bar=way.group.getObjectByName(inner?'way edge inside':'way edge');
      assert(bar.visible&&way.group.visible);eq(w.drawn.code,h.code);
      const at=bar.getWorldPosition(new Vector3()).toArray();
      eq(at,inner?w.inner:w.bar);
      lab.onBar({label,step:b.steps,at,logic:w.drawn.handle,hand:source.last.hand,
        panel:w.panel,size:bar.scale.toArray(),mode:w.cur.mode,d:w.cur.d});
    }
    commands.push(c);return c;
  }
  const stats=()=>({steps:b.steps,seconds:n.t,run,metres:+metres.toFixed(5),checks,gap,rooms,starts,
    path:digest(path),inputs:digest(s.inputs),commands:digest(commands),uses,pulses,phases,notes});
  return {m,b,body,p,n,h,hand,open,absent,face,r,way,shell,source,frame,commands,phases,uses,pulses,stats};
}

// Choose a legal floor centre by the actual grip. Aim down the main
// axis so an in-place reach and a stick-only control use the same line.
export function approach(driver){
  const {m,b,r,body,h,way,face,frame,open,absent}=driver,{hz,g}=m,{rules,nav}=m.data;
  const edge=way.edgeOf(h,'in'),[ox,oz]=edge.out2,[gx,,gz]=edge.rest;
  const choices=[];
  for(let j=-4;j<=4;j++)for(let l=-4;l<=4;l++){
    const k=g.cell(h.ex+j*nav.res,h.ez+l*nav.res),[x,z]=g.centre(k);
    if(g.parent[k]<0||g.room(k)!==face.room||!body.ok(x,z))continue;
    if(!body.clearLine(x,z,nav.x[h.node],nav.y[h.node]))continue;
    const depth=(x-gx)*ox+(z-gz)*oz,offset=(x-gx)*oz-(z-gz)*ox;
    if(depth<.25||Math.hypot(x-h.ex,z-h.ez)>.34)continue;
    choices.push({k,x,z,score:Math.hypot(depth-.46,offset)});
  }
  const goal=choices.sort((a,b)=>a.score-b.score)[0];assert(goal,h.code+' missing grip stance');
  const aim=yaw=>{
    const delta=wrap(r.look-yaw),unit=Math.PI/2/hz;
    if(Math.abs(delta)>1e-8){
      const count=Math.ceil(Math.abs(delta)/unit-1e-8),turn=delta/count/unit;
      assert(Math.abs(turn)>.15);frame('turn',count,{turn:Math.max(-1,Math.min(1,turn))});
    }
    near(wrap(r.look-yaw),0);
  };
  let running=false;
  function straight(tx,tz){
    const dx=tx-b.x,dz=tz-b.z;
    assert(Math.min(Math.abs(dx),Math.abs(dz))<1e-7);
    const direction=[dx,dz].map(v=>Math.abs(v)<1e-7?0:Math.sign(v));
    let units=Math.round(Math.hypot(dx,dz)*hz/rules.player.sneak);
    for(const pace of ['run','walk','sneak']){
      const speed=rules.player[pace],ticks=Math.floor(units/speed+1e-8);
      if(!ticks)continue;
      if(running&&pace!=='run'){frame('brake');running=false;}
      const axes=direction.map(v=>v*(pace==='sneak'?.45:1));
      const click=pace==='run'&&!running;
      eq(frame('travel',ticks,{axes,click}).pace,pace,h.code+' '+pace);
      running=pace==='run';units-=ticks*speed;
    }
    near(b.x,tx);near(b.z,tz);
  }
  frame('office');aim(0);
  const [cx,cz]=g.centre(g.start);
  straight(cx,b.z);straight(cx,cz);
  for(const k of m.route(g.start,goal.k))straight(...g.centre(k));
  frame('stop',2);aim(Math.atan2(ox,oz));
  // Lower the tracked head at the van, never the game body or its eye.
  const head=Math.min(rules.hand.eye,edge.rest[1]+.57);
  if(head<rules.hand.eye)for(let i=1;i<=8;i++)frame('lower',3,{head:rules.hand.eye+(head-rules.hand.eye)*i/8});
  frame('offer',3);
  eq([b.focus?.kind,b.focus?.i,b.focus?.open,b.phase],['hide',h.i,open,'free'],h.code);
  eq(way.state().cur?.code??null,absent?null:h.code);
  assert(b.prompt.includes(h.name)&&b.prompt.includes(open?'hide in here':h.shut));
  const toGrip=distance(xyz(b.x,b.z),xyz(gx,gz));
  assert(toGrip<.8,h.code+' grip '+toGrip);
  return {step:b.steps,x:b.x,z:b.z,head,edge,prompt:b.prompt,toGrip,absent};
}
