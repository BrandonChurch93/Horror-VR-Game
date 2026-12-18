// QA 7: repeat the desk walks. At the repair take the game's XR fix input
// through the actual parts in their prescribed order. No write to use from
// the test after the approach: only makeFix.step may give the intent to work.
// No headset/browser, controllers, physical reach claim or picture judgement.
// node tools/lib/fault-hand.mjs CHECKOUT PAIRS.json [out/work/RESULT.json [VISITS]]
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {dirname,resolve,join} from 'node:path';
import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {sha,digest} from './locker-night.mjs';
import {setup,run,visits,reading} from './fault-route.mjs';

const eq=assert.deepEqual,[dir,pairs,out,visitsDir]=process.argv.slice(2);
register('data:text/javascript,'+encodeURIComponent(
  'export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
const m=await setup(dir),{data,hz,period}=m,{map,nav,rules}=data;
const {read,load}=m.pkg.site,source=JSON.parse(readFileSync(pairs));
eq(source.pin,m.pin);eq(source.rows.length,visits.length*2);
const [{makeFix},{loadProps},{buildThings},{ownThings},{WORDS,blankIntent}]=await Promise.all(
  ['src/xr/fix.js','src/world/props.js','src/game/things.js','src/game/own.js','src/game/input.js'].map(load));
const rooms=JSON.parse(read('data/rooms.json')),finished=map.rooms.map(r=>r.id);
const index=Object.fromEntries(Object.entries(JSON.parse(read('data/props.json')))
  .filter(([,q])=>q.place?.some(p=>/^J\d+$/.test(p.code))));
// GLTFLoader reads the actual binary meshes. In Node, stub only texture
// decoding; never fall back to plain shapes on a missing or changed asset.
async function model(){
  const base='https://fixture.invalid/',request=globalThis.fetch,progress=globalThis.ProgressEvent;
  const files=new Map(Object.values(index).map(p=>[base+p.file,p]));
  const texture=T.TextureLoader.prototype.loadAsync;
  globalThis.fetch=async req=>{
    const p=files.get(req.url);assert(p,req.url);files.delete(req.url);
    const buf=read('public/'+p.file);eq(sha(buf),p.sha256);return new Response(buf);
  };
  globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o,{type});}};
  T.TextureLoader.prototype.loadAsync=async()=>new T.Texture();
  try{const models=await loadProps(index,base);eq(files.size,0);return models;}
  finally{globalThis.fetch=request;globalThis.ProgressEvent=progress;T.TextureLoader.prototype.loadAsync=texture;}
}
const models=await model(),own=ownThings(rooms,finished,map,rules.stage.switchAt);
eq(models.standIns,[]);
eq(own.refused,[]);eq(Object.keys(index).length,20);

// Optional cross-check AFTER fault-live read. In the very same sight line
// as the flat browser, what reaches the nearest face of the warning box
// before it reaches the case door's opaque frame or the fixed court oak?
// No test of other blockers or visual recognition. Use the two settled poses
// from things.show, not a manually rotated approximation of the hinge.
const sight=visitsDir?[]:undefined;
async function courtOak(){
  const r=rooms.sculpture,buf=read('public/'+r.file);
  eq(sha(buf),r.sha256);eq(JSON.parse(read('data/materials.json')).rooms.sculpture.oak.clear,undefined);
  const {scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'');
  const oak=scene.getObjectByName('sculpture_oak');
  assert(oak?.isMesh);oak.updateWorldMatrix(true,false);
  // Same geometry and world transform as rooms.js. Front faces only.
  const mesh=new T.Mesh(oak.geometry.clone().applyMatrix4(oak.matrixWorld),new T.MeshBasicMaterial());
  mesh.name=oak.name;mesh.updateMatrixWorld(true);return mesh;
}
const oak=sight?await courtOak():null;
function markSight(code,scene,things,b,broken){
  const raw=readFileSync(join(visitsDir,code+'.json.gz')),v=JSON.parse(gunzipSync(raw));
  eq([v.header.pin,v.header.pairs,v.header.code,v.script],[m.pin,sha(readFileSync(pairs)),code,m.pin.js]);
  const cabinet=code==='J9',door=scene.getObjectByName('case_door@J7'),id=cabinet?rooms.sculpture:index.case_door;
  eq(v.requests.find(q=>q.key===id.file).hash,id.sha256);
  const grip=things.grips().find(q=>q.body===door.name);
  if(!cabinet){assert(door.visible);eq(grip.progress,broken?0:1);}
  const frames=v.frames.filter(f=>['red','dim','ready','green'].includes(f.name));
  eq(frames.map(f=>f.name),['red','dim','ready','green']);
  eq(frames.map(f=>f.state.tells.find(t=>t.code===code).set),['#ff2a1a','#400000','#ff2a1a','#30d060']);
  // Use the exact recorded camera for the rays. Require a perfectly
  // stationary browser pose. The separate Node re-walk can have a few
  // last-bit differences in its doubles; retain, bound and report them.
  const bodyPose=[b.x,b.z,b.yaw,b.pitch,b.eye];
  const error=bodyPose.map((v,i)=>Math.abs(v-frames[0].state.pose[i]));
  assert(error.every(d=>d<=1e-10));
  for(const f of frames){
    eq(f.state.camera,frames[0].state.camera);
    eq(f.state.pose,frames[0].state.pose);
  }
  const frame=broken?frames[0]:frames[3],{width:W,height:H}=v.header.size;
  eq(frame.state.view,[W,H,W,H]);
  const camera=new T.PerspectiveCamera(rules.hand.fov,W/H,.05,140);
  camera.matrixAutoUpdate=false;camera.matrix.fromArray(frame.state.camera);camera.updateMatrixWorld(true);
  const boxes=scene.getObjectByName('night things: boxes'),c=new T.Color(),indices=[];
  const colour=things.tellLight().tells.find(t=>t.code===code).colour;
  eq(colour,broken?'#ff2a1a':'#30d060');
  for(let i=0;i<boxes.count;i++){
    boxes.getColorAt(i,c);if('#'+c.getHexString()===colour)indices.push(i);
  }
  eq(indices.length,1);
  scene.updateMatrixWorld(true);
  const mark=new T.Mesh(boxes.geometry,boxes.material);
  mark.matrixAutoUpdate=false;boxes.getMatrixAt(indices[0],mark.matrix);
  mark.matrix.premultiply(boxes.matrixWorld);mark.updateMatrixWorld(true);
  const job=map.jobs.find(q=>q.code===code);
  const position=cabinet?[job.wx,1.37,job.wy]:rooms.antiq.own_things.find(q=>q.code===code).tell;
  const centre=new T.Vector3().setFromMatrixPosition(mark.matrix);
  assert(centre.distanceTo(new T.Vector3(...position))<.01);
  const projection=new T.Box2(),a=mark.geometry.attributes.position;
  for(let i=0;i<a.count;i++){
    const p=new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(mark.matrixWorld).project(camera);
    assert(Math.max(Math.abs(p.x),Math.abs(p.y),Math.abs(p.z))<1);
    projection.expandByPoint(new T.Vector2((1+p.x)*W/2,(1-p.y)*H/2));
  }
  const opaque=cabinet?[oak]:door.children.filter(o=>o.visible&&o.isMesh&&o.material.depthWrite&&
    !o.material.transparent&&o.material.opacity===1&&o.userData.part!=='glass');
  assert(opaque.length);
  const ray=new T.Raycaster(),blocked={},hits=[];
  let clear=0;
  for(let y=Math.floor(projection.min.y);y<projection.max.y;y++){
    for(let x=Math.floor(projection.min.x);x<projection.max.x;x++){
      ray.setFromCamera(new T.Vector2(2*(x+.5)/W-1,1-2*(y+.5)/H),camera);
      const [target]=ray.intersectObject(mark,false);
      if(!target)continue;
      const [bar]=ray.intersectObjects(opaque,false);
      const first=bar&&bar.distance<target.distance?bar.object.name:null;
      if(first)blocked[first]=(blocked[first]??0)+1;else clear++;
      hits.push([x,y,first]);
    }
  }
  assert(hits.length);
  const row={code,sample:frame.name,angle:cabinet?null:grip.value,receipt:sha(raw),png:frame.png,mesh:id.sha256,
    box:[...projection.min.toArray(),...projection.max.toArray()],pixels:hits.length,
    blocked,clear,error,rays:digest(hits)};
  sight.push(row);console.log(code,'limited geometry',JSON.stringify(row));
}
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function follow(p,first){
  const t=p.parts[p.turn],{kind}=t;
  let grip,rot=[0,0,0,1];
  if(kind==='button'){
    const n=t.looks??[p.out[0],0,p.out[1]];
    grip=t.face.map((v,i)=>v-n[i]*.01);
  }else if(kind==='lever'){
    grip=[...t.handle];if(!first)grip[1]+=.02;
  }else if(kind==='knob'){
    grip=[...t.at];
    const cw=first?0:t.wanted+Math.sign(t.sweep)*6;
    const a=-cw*Math.PI/360;
    rot=[...t.axis.map(v=>v*Math.sin(a)),Math.cos(a)];
  }else if(kind==='wheel'){
    // One rim, one grip. No second hand and no right-grab edge. Leave
    // the flashlight on. Follow the owed, not the displayed, angle.
    const a=(-90+(first?0:Math.min(t.sweep,t.left.wanted+6)))*Math.PI/180;
    const [x,y,z]=t.centre,k=t.r*Math.sin(a);
    grip=[x+p.out[1]*k,y+t.r*Math.cos(a),z-p.out[0]*k];
  }else{
    assert(['handle','leaf','slide'].includes(kind),kind);
    if(first)grip=[...t.handle];
    else{
      const top=t.way.length-1,f=top*Math.min(1,Math.max(0,(t.goal??t.local)+.02/t.length));
      const i=Math.min(top-1,Math.floor(f));grip=mix(t.way[i],t.way[i+1],f-i);
    }
  }
  assert([...grip,...rot].every(Number.isFinite));
  return {hand:{grip,tip:grip,rot},grab:kind!=='button'};
}

function trial(v){
  const {code,seed}=v,plan=run(m,v),{row,commands}=plan;
  eq(row,source.rows.find(r=>r.code===code&&!r.interrupt));
  const body=data.makeBody(data),b=body.state;
  const scene=new T.Scene(),things=buildThings({map,nav,rules,body,own,finished});
  scene.add(models.group,things.group);
  assert(models.group.parent===scene&&things.group.parent===scene&&models.copies.parent===scene);
  eq(models.group.children.length,Object.keys(index).length);
  const game={body,things,session:null},fix=makeFix({scene,game});
  const trace=[],gesture=[],used=new Set(),marks=[],parts=[],pulses=new Set(),strobe=new Set(),flood=new Set();
  const wet=things.group.children.filter(o=>o.isGroup&&o.children.some(c=>c.geometry?.type==='PlaneGeometry'&&c.position.y===.012));
  eq(wet.length,map.rooms.length);
  const flash=things.group.children.find(o=>o.isPointLight&&o.color.getHexString()==='e8f0ff');
  assert(flash&&fix.byHand(code));
  let hand=null,down=false,prior=false,grips=0,steps=0,work=0,prev=0,second=0;
  const k=row.shots.ready;
  const input={read(q){
    if(q.steps<k)return commands[q.steps];
    const i=blankIntent(),flags={closed:down&&!prior,grab:down,full:false,closedR:false,grabR:false};
    i.use=fix.step(q,{left:hand,right:null,head:[q.x,q.eye,q.z]},flags);
    if(flags.closed)grips++;
    if(i.use){assert(hand);used.add(current);}
    gesture.push([q.steps,hand,down,flags.closed,i.use]);prior=down;
    return i;
  }};
  const s=game.session=data.openSession({...data,seed,body,source:input}),n=s.night;
  s.onStep(()=>{
    const r=reading(s);trace.push(r);
    if(b.steps<k)return;
    const f=n.jobs[0];assert(f&&f.code===code&&b.torch);
    if(f.prog>prev){
      eq(f.prog-prev,rules.dt);work++;prev=f.prog;
      eq(n.sounds.filter(q=>q.what==='loud job').length,Number(f.loud));
    }
    eq(r[7],f.fixedAt<0?row.fx:plan.trace.at(-1)[7]);
  });
  function frame(){
    things.show(s,n.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
    fix.frame({presenting:true,dt:1/hz,at:[b.x,b.z]});
    const f=n.jobs[0],live=f&&f.fixedAt<0;
    const mark=things.tellLight().tells.find(q=>q.code===code);
    eq(mark.colour,mark.set);
    eq(mark.colour,!f?'#200000':live?((n.t*2)%1<.5?'#ff2a1a':'#400000'):'#30d060');
    if(mark.colour!==marks.at(-1))marks.push(mark.colour);
    const w=wet.flatMap((o,i)=>o.visible?[map.rooms[i].id]:[]);
    eq(w.slice().sort(),live?row.fx.water.slice().sort():[]);w.forEach(x=>flood.add(x));
    const beacon=things.dome().light;
    eq(beacon>0,!!live&&code==='J5');eq(flash.intensity>0,!!live&&code==='J6'&&n.t%1.2<.6);
    if(live){pulses.add(beacon);strobe.add(flash.intensity);}
  }
  for(;b.steps<k;){
    s.step();assert(!s.over);
    if(b.steps===row.shots.before||b.steps===row.shots.break||b.steps>k-hz)frame();
  }
  eq(trace,plan.trace.slice(0,trace.length));eq(b.focus.o.code,code);
  if(sight&&['J7','J9'].includes(code))markSight(code,scene,things,b,true);
  body.words(WORDS.headset,o=>fix.byHand(o));
  const f=n.jobs[0],fixedPosition=[b.x,b.z];
  const readPart=()=>fix.state().pieces[code];
  const piece=readPart();
  eq(piece.real,code!=='J9');eq(piece.turn,0);
  // Negative control: one half second at the job with a closed grip well
  // away from the working part. The night must not award any work.
  function step(){
    s.step();assert(!s.over);eq([b.x,b.z,b.torch,b.tablet],[...fixedPosition,true,false]);
    frame();steps++;
  }
  let current=-1;
  const off=[b.x,b.eye-.7,b.z];hand={grip:off,tip:off,rot:[0,0,0,1]};down=true;
  for(let i=0;i<2*period;i++)step();
  down=false;hand=null;step();eq([f.prog,used.size,grips],[0,0,1]);
  const words=b.prompt;
  assert(words.includes(code==='J4'?'Turn the wheel valve shut':map.jobs.find(j=>j.code===code).fix));
  assert(!/both hands|E, held|Keep E held/.test(words));
  for(;f.fixedAt<0;){
    const p=readPart(),t=p.parts[p.turn];
    assert(steps<(row.expected+5)*hz,code+' stopped at '+JSON.stringify([p.turn,t.kind,f.prog,t.held,t.local,t.wanted,t.turned,t.ahead]));
    if(t.kind==='wheel'){eq(t.sweep,120);second=Math.max(second,t.right.takes);}
    const first=current!==p.turn;
    if(first){
      if(current>=0){hand=null;down=false;step();if(f.fixedAt>=0)break;}
      current=p.turn;eq(current,parts.length);parts.push([current,t.kind,t.body??null,f.prog]);
    }
    const next=follow(readPart(),first);hand=next.hand;down=next.grab;
    step();
  }
  const end=b.steps;
  hand=null;down=false;for(let i=0;i<2*hz;i++)step();
  eq([n.t,f.prog,work,second,readPart().turn],[f.fixedAt+2,f.secs,row.worked,0,-1]);
  eq([...used],piece.parts.map((_,i)=>i));
  eq(s.story.filter(e=>e.type==='fixed').map(e=>e.job),[code]);
  eq([...new Set(marks)].sort(),['#200000','#30d060','#400000','#ff2a1a']);
  if(sight&&['J7','J9'].includes(code))markSight(code,scene,things,b,false);
  if(code==='J5')assert(pulses.size>1);
  if(code==='J6')eq([...strobe].sort(),[0,90]);
  return {code,seed,words,roomParts:piece.real,parts,workingGrips:grips-1,otherGrips:second,
    drySteps:period*2,work,begin:k,end,at:f.fixedAt,observedThrough:n.t,
    effects:{water:[...flood],beaconLevels:pulses.size,strobe:[...strobe],blinkChanges:marks.length-1},
    path:digest(gesture),trace:digest(trace),inputs:digest(s.inputs)};
}
const rows=[];
for(const v of visits){
  try{
    const r=trial(v);rows.push(r);
    console.log(r.code,r.roomParts?'room':'substitute',r.parts.map(q=>q[1]).join('+'),r.work,r.at,r.observedThrough);
  }catch(e){if(out)throw e;console.log(v.code,e.message.slice(0,150),e.stack.split('\n').find(l=>l.includes('.mjs:')));}
}
m.pkg.site.clean();
eq(rows.length,visits.length);
if(sight)eq(sight.length,4);
console.log('single-hand input',digest(rows));
if(out){
  eq(dirname(resolve(out)),resolve('out/work'));
  writeFileSync(out,JSON.stringify({pin:m.pin,paired:sha(readFileSync(pairs)),models:digest(index),rows,sight})+'\n',{flag:'wx'});
}
