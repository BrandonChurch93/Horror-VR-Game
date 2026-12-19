// Lead 943. The game modules in the clean checkout, not a sensor simulator.
// Plan a route with sticks, deliver it through makeInput and openSession,
// and observe buildThings moving the instances made from the actual GLB.
// The browser replays only pad values, physical controller poses and counts.
import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {Group,Scene,Vector3,Box3,MeshStandardMaterial,Matrix4} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {museum} from './shelter-route.mjs';
import {near,wrap,other} from './xr-shelter-stick.mjs';
import {sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual,sides=['left','right'];
export const seed=425;
export const codes=['D1','D2','D3','D4','D5','D10','D11','D12'];
export const alarm=1576; // prediction for seed 425; check the actual first break every time
export const home={left:[-.2,1.26,-.12],right:[.2,1.38,-.12]};
const hip={left:[-.22,.99,.1],right:[.22,1.08,.1]};
const button=on=>({pressed:on,value:Number(on)});
const round=n=>+n.toFixed(6);

export async function doorLab(dir){
  const m=await museum(dir),{site}=m.pkg,{rules,map}=m.data,leaf=rules.stage.leaf;
  const record=JSON.parse(site.read('data/props.json')).leaf;
  const bytes=site.read('public/'+record.file);
  eq(bytes,site.read('dist/'+record.file));
  const file=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
  const parts=[],box=new Box3();
  file.scene.traverse(t=>{
    if(!t.isMesh)return;
    t.updateWorldMatrix(true,false);
    const [,piece,surface]=t.name.split('__'),geo=t.geometry.clone().applyMatrix4(t.matrixWorld);
    assert(piece&&surface&&geo.index);
    const uv=geo.getAttribute('uv');for(let j=0;j<uv.count;j++)uv.setY(j,1-uv.getY(j));
    geo.computeBoundingBox();box.union(geo.boundingBox);
    parts.push({piece,surface,geo});
  });
  eq(parts.map(v=>v.surface).sort(),['glass','metal']);
  const bounds=[box.min.toArray(),box.max.toArray()];
  bounds.flat().forEach((n,i)=>near(n,record.box.flat()[i],.00001));
  eq([m.hz,m.period,rules.wakes[0],leaf.near,leaf.beside,leaf.pushed,leaf.open,leaf.shut,leaf.glass],
    [60,15,30,1,.1,90,.25,.6,.08]);
  eq(Object.keys(leaf.stands),codes);
  eq(map.doors.filter(d=>[d.a,d.b].includes('corridor')).map(d=>d.code),codes);
  eq(record.place.map(q=>q.code),codes.flatMap(c=>[c,c]));
  const bare=map.doors.filter(d=>!codes.includes(d.code)).map(d=>d.code);eq(bare.length,15);
  const doors=codes.map(code=>{
    const d=map.doors.find(v=>v.code===code),h=record.place.filter(p=>p.code===code);
    const [a,b]=h;
    eq([d.wall,d.w,a.rot,b.rot,a.swing,b.swing,a.z],['h',1.4,0,180,-1,1,b.z]);
    near(a.z,d.y+.265);near(a.x+box.max.x,d.x,1e-6);near(b.x-box.max.x,d.x,1e-6);
    return {code,x:d.x,z:a.z,hinges:[a.x,b.x],half:d.w/2,rooms:[d.b,d.a]};
  });
  const words=await site.load('src/game/input.js');
  const files=['numbers','way','hands','input','body','fix','hide'].map(s=>'src/xr/'+s+'.js')
    .concat('src/world/copies.js','src/game/things.js');
  const sources=Object.fromEntries([...files,'src/world/props.js','src/game/game.js','src/xr/index.js',
    'src/game/body.js','src/game/session.js','src/game/input.js','src/sim/night.js','src/audio/table.js',
    'config/rules.json','data/map.json','data/props.json','public/'+record.file].map(p=>[p,sha(site.read(p))]));
  const server=await createServer({root:site.root,configFile:false,appType:'custom',publicDir:false,
    server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true}});
  try{
    const [{XR},{makeWay},{makeHands},{makeInput,makeSource},{makeBody:makeRig},{makeFix},{makeHide},
      {makeCopies,copyAt},{buildThings}]=await Promise.all(files.map(p=>server.ssrLoadModule('/'+p)));
    const initial=XR.hands.light;
    eq([initial,XR.turn.mode,XR.turn.smooth],['right','smooth',90]);
    // The CPU check needs vertices and transforms only. No room shading
    // is simulated here. Photographs and the glass material check use dist.
    const copies=await makeCopies([{id:'leaf',record,parts}],{surface:name=>
      new MeshStandardMaterial({transparent:name==='glass'})});
    eq(copies.children.map(q=>q.count),[16,16]);
    // Unknown codes throw. A null result would denote a known but unloaded copy.
    for(const code of bare)assert.throws(()=>copyAt(code),new RegExp('there is no copy for "'+code+'"'));
    const identity={...m.pin,sources,bounds,doors,bare};
    return {m,identity,record,copies,leaf,doors,
      api:{words,XR,makeWay,makeHands,makeInput,makeSource,makeRig,makeFix,makeHide,copyAt,buildThings},
      close:async()=>{XR.hands.light=initial;await server.close();site.clean();}};
  }catch(e){await server.close();throw e;}
}

// side: sign of the starting Z offset from the hinge, not the map wall.
// hand names the physical pad. In the mirrored layout the input roles swap.
export function trial(code,side,hand='left',light='right',kind='reach'){
  assert(codes.includes(code)&&[1,-1].includes(side)&&sides.includes(hand)&&sides.includes(light));
  assert(['reach','body','lateral'].includes(kind));
  const key=[code,side===1?'south':'north',kind,hand,light].join('-');
  return {key,code,side,hand,light,kind,role:hand===light?'beam':'grip'};
}
export const matrix=()=>codes.flatMap(code=>[-1,1].flatMap(side=>[
  trial(code,side,'left','right','body'),
  ...sides.flatMap(light=>sides.map(hand=>trial(code,side,hand,light))),
  ...sides.map(hand=>trial(code,side,hand,'right','lateral'))
]));
export const visits={
  hall:trial('D11',1,'left'),workshop:trial('D3',-1,'right'),
  antiquities:trial('D12',1,'right','left'),dock:trial('D1',1,'left','left')
};

function pad(handedness){
  const pose={transform:{position:new Vector3(...home[handedness]),orientation:{x:0,y:0,z:0,w:1}}};
  return {handedness,gripSpace:pose,targetRaySpace:pose,
    gamepad:{axes:[0,0,0,0],buttons:Array.from({length:6},()=>button(false))}};
}

export function drive(lab,test,observeFocus){
  const {code,side,hand,light,kind}=test;
  eq(test,trial(code,side,hand,light,kind));
  const {m,doors,api,copies,leaf,record}=lab,{g,hz,period}=m;
  const {words,XR,makeWay,makeHands,makeInput,makeSource,makeRig,makeFix,makeHide,buildThings,copyAt}=api;
  const {free,sight,map,nav,rules,sim,makeBody,openSession}=m.data;
  const door=doors.find(d=>d.code===code),goal=g.cell(door.x,door.z+side*1.4);
  const [gx,gz]=g.centre(goal),depth=side*(gz-door.z);
  assert(g.parent[goal]>=0&&depth>1.35&&depth<1.45);
  eq(g.room(goal),door.rooms[side===1?1:0]);
  const scene=new Scene(),group=new Group(),body=makeBody(m.data),b=body.state;
  const things=buildThings({map,nav,rules,body}),game={body,things,live:rules,tablet:{group:new Group()}};
  scene.add(group,copies,things.group,game.tablet.group);XR.hands.light=light;
  const rig=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const r=rig.state,input=makeInput(),hands=makeHands({rig:group,game}),fix=makeFix({scene,game});
  const shell=makeHide({scene,view:k=>{
    const h=rules.stage.hide,v=h.byKind&&h.views?.[k]||h;
    return {dim:v.dim,band:v.band,upright:!!v.upright,fov:rules.hand.fov};
  }}),way=makeWay({scene,game,lookOut:shell.lookOut});
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  const pads={left:pad('left'),right:pad('right')},session={inputSources:Object.values(pads)};
  rig.setHead(0,rules.hand.eye,0,0,0);
  let starts=0;
  const source=makeSource({body:rig,input,hands,fix,way,onStart(){
    eq(++starts,1);rig.place(b.x,b.z,b.yaw);
  },lightOff:()=>rules.stage.hide.lightOff!==false});
  body.words(words.wordsOf(source),words.byHandOf(source),words.atEdgeOf(source));
  const s=game.session=openSession({sim,nav,map,rules,seed,body,source}),n=s.night;
  eq([starts,b.steps,b.x,b.z,source.name],[1,0,map.start.x,map.start.y,'VR sticks and hands']);
  const commands=[],path=[],samples=[],events=[],rooms=['office'],rulesPath=[];
  let metres=0,run=0,checks=0,transforms=0;
  s.onStep((sounds,told)=>{
    const room=nav.rooms[nav.room[n.P.node]].id;
    rulesPath.push([b.steps,n.t,room,n.F.fire,n.P.node,n.C.map(c=>c.awake)]);
    for(const e of sounds)if(['fault starts','fire door bangs','wake'].includes(e.what))
      events.push({step:b.steps+1,t:n.t,room,...e});
    eq(told.filter(e=>e.type==='bang').map(e=>e.door),sounds.filter(e=>e.what==='fire door bangs').map(e=>e.door));
  });
  const mat=new Matrix4(),two=record.place.map((q,i)=>q.code===code?i:-1).filter(i=>i>=0);
  function draw(){
    const t=b.steps/hz,v=body.view(0,t),agents=n.C.map((c,i)=>s.creature(i,0)).filter(c=>c.awake);
    eq(agents,[]);eq(b.hand,source.last.hand);eq(b.beamFrom,source.last.beam.from);
    const points=[v.pos,b.hand,b.beamFrom];
    const walkers=points.map(([x,,z],i)=>({id:['player','left hand','right hand'][i],x,z}));
    things.show(s,n.t,0,walkers,t,0);
    const pairs=things.leaves();eq(pairs.map(q=>q.code),codes);
    const d=pairs.find(q=>q.code===code);
    eq([d.shown,d.z,d.hinges],[true,door.z,door.hinges]);
    if(b.steps<alarm||b.steps===alarm+71||b.steps===alarm+72){
      for(const q of pairs){
        eq(q.shown,true);eq(q.push,0);
        q.degrees.forEach((a,i)=>near(a,b.steps<alarm?leaf.stands[q.code][i]:0));
      }
    }
    if(b.steps<alarm-1)return;
    for(let j=0;j<2;j++){
      const i=two[j],p=record.place[i],c=copyAt(code,j);
      eq([c.shown,c.at],[true,[p.x,0,p.z]]);
      const angle=(p.rot+p.swing*d.degrees[j])*Math.PI/180;
      near(c.turn[0],angle,1e-6);
      for(const mesh of copies.children){
        mesh.getMatrixAt(i,mat);
        const target=new Matrix4().makeRotationY(angle).setPosition(p.x,0,p.z);
        mat.elements.forEach((a,k)=>near(a,target.elements[k],4e-6));transforms++;
      }
    }
    // Keep the previous position used for the picture apart from the body
    // after the step. The rule event is earlier still, at the step boundary.
    const flat=points.map(q=>[round(q[0]-door.x),round((q[2]-door.z)*side)]);
    samples.push({step:b.steps,fire:n.F.fire,push:d.push,angles:d.degrees,flat,
      x:round(b.x),z:round(b.z),room:g.room(g.cell(b.x,b.z)),t:n.t});
  }
  function frame(label,count=1,{axes=[0,0],turn=0,click=false,pose=home}={}){
    assert(Number.isInteger(count)&&count>0&&Math.hypot(...axes)<=1&&Math.abs(turn)<=1);
    for(const h of sides)pads[h].gripSpace.transform.position.set(...pose[h]);
    pads.left.gamepad.axes=[0,0,...axes];pads.left.gamepad.buttons[3]=button(click);
    pads.right.gamepad.axes=[0,0,turn,0];
    const wish=input.read(session,{getPose:q=>q},{},count/hz);
    for(let i=0;i<count;i++){
      const x=b.x,z=b.z;
      hands.rest(wish,null);s.step();rig.after(b,wish.crouch,null);
      assert(!s.over&&!b.tablet&&b.holding===-1&&b.phase==='free'&&source.asked===b.steps);
      assert(!source.last.use&&!source.last.grab&&!source.last.throw&&s.inputs.length===Math.ceil(b.steps/period));
      const delta=Math.hypot(b.x-x,b.z-z);
      assert(delta<=(rules.player[b.pace]??0)/hz+1e-8&&body.ok(b.x,b.z),'illegal step '+test.key+' '+b.steps);
      near(r.hx,b.x);near(r.hz,b.z);near(b.px,x);near(b.pz,z);
      const k=g.check(b.x,b.z,rules.hand.eye);g.check((x+b.x)/2,(z+b.z)/2,rules.hand.eye);
      checks+=2;metres+=delta;if(b.pace==='run')run++;
      if(rooms.at(-1)!==g.room(k))rooms.push(g.room(k));
      path.push([b.steps,b.x,b.z,b.yaw,b.pace,b.phase,b.torch]);
      if(i===count-1||b.steps>=alarm-1)draw();
    }
    group.position.set(r.rx,r.ry,r.rz);group.rotation.y=r.yaw;group.updateMatrixWorld(true);
    hands.rest(wish,null);hands.frame(wish,true,null);
    way.frame({presenting:true,dt:count/hz,head:[r.hx,r.hz],b});
    // The prompt is a separate readout, not input, and not part of the path
    // delivered to the controller replay. Copy scalars, never game objects.
    if(observeFocus)observeFocus({label,step:b.steps,kind:b.focus?.kind??null,
      index:b.focus?.i??null,text:b.prompt});
    const c={label,count,axes,turn,click,pose,step:b.steps,pace:b.pace,x:b.x,z:b.z,look:r.look,
      hand:b.hand,from:b.beamFrom,lit:b.torch};
    commands.push(c);return c;
  }
  function aim(yaw){
    const delta=wrap(r.look-yaw),unit=XR.turn.smooth*Math.PI/180/hz;
    if(Math.abs(delta)>1e-8){
      const count=Math.ceil(Math.abs(delta)/unit-1e-8),turn=delta/(count*unit);
      frame('turn',count,{turn:Math.max(-1,Math.min(1,turn))});
    }
    near(wrap(r.look-yaw),0);
  }
  let running=false;
  function travel(x,z){
    const dx=x-b.x,dz=z-b.z;
    assert(Math.min(Math.abs(dx),Math.abs(dz))<1e-7);
    let units=Math.round(Math.hypot(dx,dz)*hz/rules.player.sneak);
    for(const pace of ['run','walk','sneak']){
      const speed=rules.player[pace],count=Math.floor(units/speed+1e-8);
      if(!count)continue;
      if(running&&pace!=='run'){frame('brake');running=false;}
      const axes=[dx,dz].map(v=>Math.abs(v)<1e-7?0:Math.sign(v)*(pace==='sneak'?.45:1));
      eq(frame('travel',count,{axes,click:pace==='run'&&!running}).pace,pace);
      running=pace==='run';units-=count*speed;
    }
    near(b.x,x);near(b.z,z);
  }
  frame('office');aim(0);
  const [cx,cz]=g.centre(g.start);travel(cx,b.z);travel(cx,cz);
  for(const k of m.route(g.start,goal))travel(...g.centre(k));
  frame('stop',2);aim(side===1?0:Math.PI);frame('arrival',2);
  near(b.x,gx);near(b.z,gz);
  const arrival=b.steps;
  assert(arrival<alarm-25&&run>0,'late arrival '+test.key+' '+arrival);
  const aimPose=(off,edge=null)=>{
    const a=kind==='body'?home[hand]:[edge===null?home[hand][0]:
      (hand==='left'?-1:1)*edge-side*(b.x-door.x),1.33,off-depth];
    return {...home,[hand]:a};
  };
  frame('wait',alarm-23-b.steps);
  frame('no-fire',18,{pose:aimPose(.85)});
  frame('open',4);
  frame('alarm');frame('closing',35);frame('closed',36);
  const outside=kind==='lateral'?aimPose(.97,.801):aimPose(1.001);
  const inside=kind==='lateral'?aimPose(.97,.799):aimPose(.999);
  const held=kind==='lateral'?inside:aimPose(.85);
  frame('outside',1,{pose:outside});frame('first',1,{pose:inside});
  frame('swing',7,{pose:held});frame('wide',7,{pose:held});frame('held',1,{pose:held});
  frame('release');frame('return',17);frame('shut',18);
  frame('hips',1,{pose:hip});
  // Only the body is close enough on the first active step. Subsequent
  // hands are carried through. No steering, grabbing or use interaction.
  const speed=rules.player.run/hz,enter=Math.ceil((depth-leaf.near)/speed)+1;
  const cross=Math.ceil(depth/speed)+1,leave=Math.floor((depth+leaf.near+.1)/speed)+2;
  const runSteps=Math.round(2.8/speed),base=b.steps;
  const stops=[['approach',enter-1],['body',enter],['running',enter+7],['through',cross],
    ['leaving',leave-1],['clear',leave],['beyond',runSteps]];
  for(const [label,tick] of stops){
    const count=base+tick-b.steps;
    assert(count>0);eq(frame(label,count,{axes:[0,-1],click:label==='approach',pose:hip}).pace,'run');
  }
  near(b.x,gx);near(b.z,gz-side*2.8);
  frame('behind',leave+Math.round(leaf.shut*hz)-1-runSteps,{pose:hip});
  frame('end',1799-b.steps,{pose:hip});
  eq([n.jobs.length,n.jobs[0].code,n.jobs[0].brokeAt,n.jobs[0].fixedAt,n.F.fire,starts],
    [1,'J10',26.25,-1,true,1]);
  eq(s.state().doors.shut,codes);
  eq(events.map(e=>[e.what,e.job??e.door]),[['fault starts','J10'],['fire door bangs',code]]);
  eq(rooms.at(-1),door.rooms[side===1?0:1]);
  const stats={arrival,starts,steps:b.steps,checks,metres:round(metres),run,rooms,transforms,
    path:digest(path),rules:digest(rulesPath),inputs:digest(s.inputs),walk:n.jobs[0].walk};
  return {test,query:{mode:'live',tier:'quest',seed,sound:0,xrlight:light},eye:rules.hand.eye,
    door,depth,stats,events,commands,samples};
}
