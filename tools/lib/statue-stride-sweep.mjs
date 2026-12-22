// R586. Compare the actual skinned figures, not the nominal look angle.
// Run at the game revision or its records commit. --rig needs no night.
// --surface PREFIX also compares the model to the saved two-eye masks.
// The walking test observes the existing replay, without changing its
// inputs, the rule events, the body or any of the rendered pictures.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync as read} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {Matrix4,PerspectiveCamera,Ray,Vector3} from 'three';
import {BODY_HZ as hz} from '../../src/core/time.js';

const eq=assert.deepEqual,root=fileURLToPath(new URL('../..',import.meta.url));
const prior='56f06c8e38633a698564ca41e527f3b6e8b6d6dc',rev='faadefd76f702defd7490e94d78a4597e0e08298';
const code=(k,f)=>execFileSync('git',['-C',root,'show',k+':'+f],{encoding:'utf8'});
const id=s=>createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0'+s).digest('hex');
const dig=s=>createHash('sha256').update(JSON.stringify(s)).digest('hex');
const readAt=f=>read(f,'utf8'),part='src/creatures/standins.js',main='src/game/game.js';
const map=JSON.parse(readAt('data/map.json')),rules=JSON.parse(readAt('config/rules.json'));
const prev=code(prior,part),now=readAt(part),game=readAt(main),C=rules.stage.catch;
eq([id(prev),id(now),id(code(prior,main)),id(game)],['af33592de602de7f246f029a2b20c96244138c7b',
  'c33f8b287abb630e081e39c5b4ba42a33430df8e','8955aee1a07cdf4a64d0796b5a5b68501aa24a39',
  '5b4399eac42c5644f16d84c7f724ea174774b275']);
for(const f of [part,main,'src/xr/index.js','src/core/play.js','src/core/time.js','config/rules.json','data/map.json']){
  const bytes=code(rev,f);eq(readAt(f),bytes,f);
  if(f!==part&&f!==main)eq(code(prior,f),bytes,f+' changed');
}
// Only the free body supplies an eye. This is NOT the offset the
// headset can add to its interpolated position in a room-scale lean.
const arg=game.match(/^      creatures\.step\(at, h, (.*?)\);/m)?.[1];
eq(arg,"body.state.phase === 'free' ? [body.state.x, body.state.eye, body.state.z] : null");
const eyeOf=new Function('body','"use strict";return '+arg);
for(const phase of ['entering','hidden','exiting','free']){
  eq(eyeOf({state:{phase,x:1,eye:2,z:3}}),phase==='free'?[1,2,3]:null);
}
async function owner(s){
  const src=s.replace("from 'three'", "from '"+import.meta.resolve('three')+"'")
    .replaceAll("from '../core/","from '"+new URL('../../src/core/',import.meta.url).href);
  return (await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'))).buildCreatures;
}
const builders=await Promise.all([prev,now].map(owner));
const pair=()=>builders.map(f=>f(map,rules));
const point=(joint,xyz=[0,0,0])=>new Vector3(...xyz).applyMatrix4(joint.matrixWorld);
const deg=180/Math.PI,round=x=>+x.toFixed(7);
function pose(r){
  r.root.updateWorldMatrix(true,true);
  const out=[];
  r.root.traverse(m=>out.push([m.name,m.visible,...m.matrixWorld.elements]));
  return out;
}
function hand(r,i){
  const a=r.arms[i],s=r.shapes.find(q=>q.name==='hands '+i);
  eq(s.on,a.children[0]);
  const joint=point(a),middle=point(s.on,s.at),tip=point(s.on,[0,s.at[1]-s.box[1]/2,0]);
  const axis=tip.clone().sub(middle).normalize();
  return {a,s,joint,middle,tip,axis};
}
// Nearest point on the actual oriented hand box, not its centre.
function clearance({s},eye){
  const v=new Vector3(...eye),q=v.clone().applyMatrix4(new Matrix4().copy(s.on.matrixWorld).invert());
  const h=new Vector3(...s.box).multiplyScalar(.5),o=new Vector3(...s.at);
  q.clamp(o.clone().sub(h),o.clone().add(h)).applyMatrix4(s.on.matrixWorld);
  return q.distanceTo(v);
}
function check(a,b){
  a.root.updateWorldMatrix(true,true);b.root.updateWorldMatrix(true,true);
  const same=(u,v)=>eq(u.matrixWorld.elements,v.matrixWorld.elements);
  same(a.root,b.root);same(a.legs[0],b.legs[0]);same(a.legs[1],b.legs[1]);
  eq(a.neck.matrix.elements,b.neck.matrix.elements);eq(a.head.matrix.elements,b.head.matrix.elements);
  eq(a.body.position.toArray(),b.body.position.toArray());eq(a.body.rotation.z,b.body.rotation.z);
  const diff=b.body.rotation.x-a.body.rotation.x;
  assert(diff>=0&&b.body.rotation.x<=.45+1e-12);
  if(!diff){eq(pose(a),pose(b));return null;}
  const hands=[0,1].map(i=>{
    const u=hand(a,i),v=hand(b,i);
    const angle=Math.atan2(u.axis.clone().cross(v.axis).length(),u.axis.dot(v.axis));
    const length=m=>m.joint.distanceTo(m.tip);
    const correction=u.a.rotation.x-v.a.rotation.x;
    assert(Math.abs(correction-diff)<1e-12);
    assert(Math.abs(length(u)-length(v))<1e-12);
    eq(v.s.on.matrix.elements,u.s.on.matrix.elements);
    // Body roll composes before the counter-rotation. Do not pretend
    // local cancellation keeps the fingertip fixed in world space.
    const turn=2*Math.asin(Math.min(1,2*Math.abs(Math.sin(diff/2)*Math.sin(a.body.rotation.z/2))));
    assert(angle<=2*turn+1e-10);
    const shift=v.joint.distanceTo(u.joint),tip=v.tip.distanceTo(u.tip);
    assert(tip<=shift+2*length(v)*Math.sin(angle/2)+1e-10);
    return {angle:round(angle*deg),shoulder:round(shift),tip:round(tip),length:round(length(v))};
  });
  return {turn:round(diff*deg),lean:round(b.body.rotation.x*deg),hands};
}
const step=(both,at,eye,shown=at)=>{
  for(const [i,g] of both.entries()){
    g.step(at,null,i?eye:null);g.place(shown);
  }
};
const statue=both=>both.map(g=>g.rigs[0]);
function rig(){
  const both=pair(),[a,b]=statue(both);
  const out={cases:0,fixed:0,bent:0,lit:0,release:0,reset:0,reach:0,other:0,
    wide:0,shift:0,delta:0,long:0,low:Infinity};
  const subject={x:0,z:0,awake:true,mode:'chase',lit:false,vx:0,vz:-3,up:0};
  const scenario=(eye,data={},yaw=0)=>{
    both.forEach(g=>{g.reset();g.face(0,-Math.sin(yaw),-Math.cos(yaw));});
    const one={...subject,...data},at=[one,{...one,x:1},{...one,x:-1}];
    for(let j=0;j<18;j++)step(both,at,eye);
    for(const i of [1,2]){eq(pose(both[0].rigs[i]),pose(both[1].rigs[i]));out.other++;}
    out.cases++;
    const result=check(a,b);
    if(!result){out.fixed++;return false;}
    out.bent++;
    for(const [i,h] of result.hands.entries()){
      out.wide=Math.max(out.wide,h.angle);out.shift=Math.max(out.shift,h.tip);
      out.delta=Math.max(out.delta,h.shoulder);out.long=Math.max(out.long,h.length);
      out.low=Math.min(out.low,clearance(hand(b,i),eye));
    }
    return true;
  };
  for(const mode of ['patrol','search','open','dormant'])assert(!scenario([0,1.62,-.25],{mode}));
  for(const flag of [{lit:true},{awake:false}])assert(!scenario([0,1.62,-.25],flag));
  for(const eye of [undefined,null,{},[],[0,1.4],[0,NaN,-.2],[Infinity,1.62,-.2],[0,1,.2],[0,1.62,-5]]){
    assert(!scenario(eye));
  }
  for(const mode of ['chase','hunt'])for(const height of [rules.hand.crouch,1.3,rules.hand.eye,1.9])
    for(const yaw of [-2.5,-1,0,.8,2.5])for(const side of [-.6,-.2,0,.2,.6])
      for(const front of [.15,.35,.55,.75,1,2]){
        const si=Math.sin(yaw),co=Math.cos(yaw),x=side*co-front*si,z=-side*si-front*co;
        const did=scenario([x,height,z],{mode,vx:-3*si,vz:-3*co},yaw);
        if(front===2)assert(!did);
        if(!side&&front===.35)assert(did);
      }
  const eye=[0,rules.hand.eye,-.35];assert(scenario(eye));
  const held=pose(b);
  for(let j=0;j<hz;j++){
    step(both,[{...subject,lit:true}],[.3,1.87,-2]);
    eq(pose(b),held);out.lit++;
  }
  step(both,[subject],[0,1.6,-4]);eq(pose(a),pose(b));out.release++;
  // A lit hold, reset, patrol and a new night must not inherit a lean.
  for(const mode of [null,'open','search','patrol']){
    assert(scenario(eye));step(both,[{...subject,mode}],mode?eye:null);
    eq(pose(a),pose(b));out.release++;
  }
  // Call the actual reach function through its whole travel. Include
  // a crouched eye and two different weaves. The head and both hands
  // must be identical at handoff, not only once the cut is black.
  for(const height of [rules.hand.crouch,rules.hand.eye])for(const weave of [C.weaveHeadset,C.weave]){
    assert(scenario([0,height,-.35]));
    for(let j=0;j<=hz;j++){
      const k=j/hz,t=k*C.face*C.gutter;
      both.forEach(g=>g.lunge(0,[0,0],[0,height,-.35],0,k,t,j%2===0,weave));
      eq(pose(a),pose(b));out.reach++;
    }
    both.forEach(g=>{g.reset();g.place([{...subject,awake:false}]);});
    eq(pose(a),pose(b));out.reset++;
  }
  out.low=round(out.low);eq(out.cases,out.fixed+out.bent);assert(out.bent&&out.fixed);
  return out;
}
export function observe(api,plan,inspect=null) {
  const both=pair(),[a,b]=statue(both),tail=[],allowed=[];
  let steps=0,held=0,previous,attached=false;
  const instrument={...api,makeFix(cfg){
    const fix=api.makeFix(cfg),{game}=cfg;
    return {...fix,frame(opts){
      if(!attached){
        const {session,body}=game;eq(body.state.steps,0);attached=true;
        const run=session.step;
        session.step=()=>{
          run();steps++;const x=body.state;eq(x.steps,steps);
          const c=session.creature(0,1),eye=eyeOf(body);
          both[0].step([c],null);both[1].step([c],null,eye);
          const changed=a.body.rotation.x!==b.body.rotation.x;
          if(changed)allowed.push(steps);
          if(c.lit)held++;
          if(!changed&&!(plan.mode==='rush'&&steps>=32724))return;
          const displayed=session.over?c:session.creature(0,0);
          both.forEach(g=>g.place([displayed]));
          const delta=check(a,b);
          const view=body.view(0,steps/hz).pos;
          if(inspect&&plan.mode==='rush'&&(steps===32726||steps===32730))inspect(steps,[a,b]);
          if(delta)assert(c.lit||eye&&c.awake&&['chase','hunt'].includes(c.mode));
          if(session.over){
            const face=Math.atan2(view[0]-c.x,view[2]-c.z)+Math.PI;
            both.forEach(g=>g.lunge(0,[c.x,c.z],view,face,0,0,true,C.weaveHeadset,0));
            eq(pose(a),pose(b));
          }
          const coords=statue(both).map(r=>[point(r.head),hand(r,0).tip,hand(r,1).tip]);
          const motion=coords.map((pose,i)=>pose.map((v,j)=>previous?round(v.distanceTo(previous[i][j])):null));
          previous=coords;
          const reach=statue(both).map(r=>[0,1].map(i=>round(Math.min(...[-1,1].map(side=>
            clearance(hand(r,i),[view[0]+side*.0315,view[1],view[2]]))))));
          tail.push({step:steps,phase:session.over?'catch':x.phase,mode:c.mode,lit:c.lit,
            drawn:[displayed.x,displayed.z].map(round),view:view.map(round),delta,motion,reach,
            head:coords.map(p=>p[0].toArray().map(round))});
        };
      }
      fix.frame(opts);
    }};
  }};
  const result=()=>{
    assert(attached);eq(steps,plan.mode==='wait'?36388:32731);
    if(plan.mode==='wait')eq(allowed,[]);
    else{
      assert(allowed.includes(32730));assert(allowed.every(k=>k>32716&&k<=32731));
      eq(tail.at(-1).phase,'catch');
      for(const row of tail){
        assert(Math.min(...row.reach.flat())>.05,'near plane at hand');
        if(row.phase==='catch')eq(row.head[0],row.head[1]);
      }
    }
    return {steps,held,allowed,tail};
  };
  return {instrument,result};
}

// A ray through the analytic head outline may hit the coat instead.
// Skin every vertex once using three's CPU path, then find the first
// front-facing triangle per ray. No walls or lighting in this model:
// use the drawn, omitted and redrawn RGB frames for contrast separately.
function triangles(r){
  r.root.updateMatrixWorld(true);
  const meshes=[];r.root.traverse(m=>{if(m.isMesh)meshes.push(m);});
  eq(meshes.length,1);
  const [m]=meshes,g=m.geometry,out=[];
  assert(m.isSkinnedMesh&&m.visible&&m.material.side===0&&g.index);
  const v=Array.from({length:g.attributes.position.count},(_,i)=>{
    eq(g.attributes.skinWeight.getX(i),1);
    return m.getVertexPosition(i,new Vector3()).applyMatrix4(m.matrixWorld);
  });
  for(let i=0;i<g.index.count;i+=3){
    const idx=[0,1,2].map(j=>g.index.getX(i+j));
    const bones=idx.map(j=>m.skeleton.bones[g.attributes.skinIndex.getX(j)]);
    assert(bones.every(b=>b===bones[0]));
    const [a,b,c]=idx.map(j=>v[j]);
    out.push({a,b,c,part:bones[0].name});
  }
  eq([out.length,out.filter(s=>s.part==='head').length],[436,352]);
  return out;
}
function firstSurface(rig,skin,row,shot,normal,empty,e){
  const h=row.head,n=640;
  const cam=new PerspectiveCamera(90,1,.05,140);
  cam.position.copy(h);cam.rotation.set(h.pitch/deg,h.yaw/deg,h.roll/deg,'YXZ');
  cam.translateX((e-.5)*h.eyesApart);cam.updateMatrixWorld(true);
  const ray=new Ray(cam.position.clone()),pt=new Vector3();
  const ball=rig.shapes.find(s=>s.on===rig.head);
  eq(ball.at,[0,0,0]);eq(ball.ball,[.13,.2,.15]);
  const inv=rig.head.matrixWorld.clone().scale(new Vector3(...ball.ball)).invert();
  const eye=cam.position.clone().applyMatrix4(inv),u=new Vector3(),k=eye.lengthSq()-1;
  const recorded=new Uint8Array(n*n),own=new Uint8Array(n*n);
  for(const [start,len] of shot.head[e])recorded.fill(1,start,start+len);
  const parts={},raw=new Float64Array(n*n/16),hits=new Uint8Array(raw.length);
  let outline=0,face=0,start=n,end=-1;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const p=y*n+x,d=ray.direction.set(2*(x+.5)/n-1,1-2*(y+.5)/n,-1).applyQuaternion(cam.quaternion);
    // The camera ray has unit depth, not unit length. This permits
    // checking near and far in camera space rather than a radial clip.
    u.copy(d).add(cam.position).applyMatrix4(inv).sub(eye);
    const b=eye.dot(u),inside=b<0&&b*b>=k*u.lengthSq();
    if(+inside!==recorded[p])throw Error('projection mismatch: '+shot.label+' '+e+' '+p);
    if(!inside)continue;
    outline++;
    let near=cam.far,name='gap';
    for(const t of skin){
      if(!ray.intersectTriangle(t.a,t.b,t.c,true,pt))continue;
      const depth=pt.sub(cam.position).dot(d)/d.lengthSq();
      if(depth>cam.near&&depth<near){near=depth;name=t.part;}
    }
    parts[name]=(parts[name]??0)+1;
    if(name!=='head')continue;
    own[p]=1;face++;start=Math.min(start,y);end=Math.max(end,y);
    const i=3*(2*n*y+n*e+x),j=(y>>2)*(n>>2)+(x>>2);
    hits[j]++;
    raw[j]+=.2126*(normal[i]-empty[i])+.7152*(normal[i+1]-empty[i+1])+.0722*(normal[i+2]-empty[i+2]);
  }
  eq(outline,shot.head[e].reduce((a,[,q])=>a+q,0));
  eq(outline,Object.values(parts).reduce((a,x)=>a+x,0));
  const cells=hits.reduce((s,x)=>s+(x===16),0);
  const strong=hits.reduce((s,x,i)=>s+(x===16&&Math.abs(raw[i]/16)>12),0);
  return {outline,parts,rows:face?[start,end]:null,cells,strong,
    mask:createHash('sha256').update(own).digest('hex')};
}
async function surfaces(prefix){
  const {load}=await import('./statue-stride-live.mjs'),{unpack}=await import('./van-xr-pixels.mjs');
  const {engine}=await import('./dock-throw-replay.mjs'),{itinerary,play}=await import('./return-xr-route.mjs');
  const now=load(prefix+'-rush','rush',{game:rev,tree:'1cc49ae25b6097446038d932c7a670598897c3b9'});
  const shots=new Map();
  for(const step of [32726,32730]){
    const pair=[];
    for(const {v,part} of [{v:now.old.v,part:now.old.get},now]){
      const s=v.shots.find(s=>s.label==='step-'+step),row=v.log[s.index];
      eq([s.step,v.eye,row.phase,row.torch.on,row.game.pace],[step,640,'night',false,'run']);
      eq(s.frames.map(x=>x.mask),[false,true,false]);
      const [normal,empty,restored]=await unpack(s,part,v.eye);
      assert(normal.equals(restored));
      pair.push({s,row,normal,empty});
    }
    eq(pair[0].row.head,pair[1].row.head);assert(pair[0].empty.equals(pair[1].empty));
    shots.set(step,pair);
  }
  const {api}=await engine(),p=itinerary('rush'),rows=[];
  const hook=observe(api,p,(step,figures)=>{
    const [before,after]=figures.map((r,i)=>{
      const s=shots.get(step)[i],mesh=triangles(r);
      return [0,1].map(e=>firstSurface(r,mesh,s.row,s.s,s.normal,s.empty,e));
    });
    if(step===32726)eq(before,after);
    else for(const e of [0,1]){
      eq(before[e].strong,0);assert(after[e].strong>0);
      assert(after[e].parts.head>(before[e].parts.head??0));
    }
    rows.push({step,before,after});
  });
  await play(hook.instrument,p);hook.result();
  eq(rows.map(r=>r.step),[32726,32730]);
  return {surface:rows,prior:now.old.visit,current:now.visit};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);
  if(args[0]==='--surface'){
    eq(args.length,2);
    const report=await surfaces(args[1]);
    console.log(JSON.stringify(report));console.log('Statue skin comparison',dig(report));
  }else{
  assert(!args.length||args.length===1&&args[0]==='--rig');
  const report={rig:rig()};
  if(!args.length){
    const {engine}=await import('./dock-throw-replay.mjs'),{itinerary,play}=await import('./return-xr-route.mjs');
    const {api}=await engine();
    for(const mode of ['rush','wait']){
      const p=itinerary(mode),hook=observe(api,p),run=await play(hook.instrument,p);
      report[mode]={body:run.summary.body,rules:run.summary.rules,...hook.result()};
    }
  }
  console.log(JSON.stringify(report));console.log('Statue joint sweep',dig(report));
  }
}
