// R302 / H16. Read the actual GLB, then drive the active hand via IWER. Run at repo root.
// node tools/lib/hall-grip-check.mjs <unused-tag> <left|right|mesh> [--before] [--pickup] [--cue] [--prior-cue] [--root=<checkout>]
// The named hand operates the door. "before" requires the air grip instead of accepting it as a fix.
// No renderer overrides, altered night rules, mesh swaps, body state writes or simulated door travel.
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
import {Box3, Triangle, Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import sharp from 'sharp';

const {positionals,values}=parseArgs({allowPositionals:true,options:{
  root:{type:'string'},before:{type:'boolean'},pickup:{type:'boolean'},cue:{type:'boolean'},'prior-cue':{type:'boolean'}
}});
const [tag,hand]=positionals;
assert(positionals.length===2 && /^[A-Za-z0-9-]+$/.test(tag) && ['left','right','mesh'].includes(hand));
const before=!!values.before, pickup=!!values.pickup;
const cue=!!values.cue, prior=!!values['prior-cue'];
assert((!cue||(!before&&hand!=='mesh'))&&(!prior||cue),'compare the H16 cue only on trees that already have the pull');
const root=path.resolve(values.root??'.'), dest=path.resolve('out/work','hall-'+tag);
const file=f=>path.join(root,f);
const read=f=>fs.readFileSync(file(f)),json=f=>JSON.parse(read(f));
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const load=f=>import(pathToFileURL(file(f)).href);
const sha=b=>createHash('sha256').update(b).digest('hex');
const revision=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
const check=()=>{
  assert.equal(git('rev-parse','HEAD'),revision);
  assert(!git('status','--porcelain','--','src','config','data','public','pipeline/blender/rooms/hall.py'));
};
check();
const report={revision,tree,hand,before,pickup,seed:8,states:{},frames:[],checks:[],errors:[]};
if(cue)report.cue=prior?'across':'upright';
fs.mkdirSync(dest);
const save=()=>fs.writeFileSync(path.join(dest,'report.json'),JSON.stringify(report,null,2)+'\n');
function expect(ok,detail){
  report.checks.push({detail,ok:!!ok});
  console.log(ok?'PASS':'FAIL',detail);save();assert(ok,detail);
}
const distance=(a,b)=>!a||!b?Infinity:Math.hypot(...a.map((v,i)=>v-b[i]));
const prev=[40.75,1.05,14], recorded=[40.548,1.02,14.26];
const room=json('data/rooms/hall.json'),index=json('data/rooms.json');
assert.deepEqual(room,index.hall,'the browser reads the index, not the room file');
const own=Object.values(index).flatMap(r=>r.own_things||[]).filter(r=>r.code==='H16');
assert.deepEqual(own,before?[]:[{code:'H16',grip:recorded}]);
const glb=read('public/rooms/hall.glb');
assert.equal(sha(glb),room.sha256);
const {scene}=await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength),'');
scene.updateMatrixWorld(true);
const points=[prev,recorded].map(p=>({p:new Vector3(...p),dist:Infinity}));
const t=new Triangle(), pt=new Vector3(), n=new Vector3(), box=new Box3();
let meshCount=0,tris=0,outer=0,area=0;
scene.traverse(m=>{
  if(!m.isMesh)return;
  meshCount++;
  const g=m.geometry,a=g.getAttribute('position'),i=g.getIndex();
  const v=(out,k)=>out.fromBufferAttribute(a,i?i.getX(k):k).applyMatrix4(m.matrixWorld);
  for(let k=0;k<(i??a).count;k+=3){
    v(t.a,k);v(t.b,k+1);v(t.c,k+2);tris++;
    for(const q of points){
      t.closestPointToPoint(q.p,pt);const d=pt.distanceTo(q.p);
      if(d<q.dist){q.dist=d;q.nearest=pt.toArray();q.mesh=m.name;}
    }
    // The grip should be centred on a single east-facing rectangle, not just close to some part of the case.
    if(m.name!=='hall_wood'||t.getNormal(n).x<.99999||![t.a,t.b,t.c].every(p=>
      Math.abs(p.x-recorded[0])<1e-5&&Math.abs(p.y-recorded[1])<.071&&Math.abs(p.z-recorded[2])<.013))continue;
    outer++;area+=t.getArea();for(const p of [t.a,t.b,t.c])box.expandByPoint(p);
  }
});
const centre=box.getCenter(pt).toArray(),size=box.getSize(pt).toArray();
report.mesh={sha:sha(glb),tris,meshCount,points,outer,area,centre,size};
console.log('Distances to actual room',points.map(v=>v.dist),'centre',centre,'size',size);
expect(outer===2&&distance(centre,recorded)<1e-5&&distance(size,[0,.14,.024])<1e-5&&Math.abs(area-.00336)<1e-6,
  'two east-facing triangles of the keeper pull, 140 by 24 mm and centred at the proposed grip');
expect(Math.abs(points[0].dist-.21)<.00001&&points[1].dist<.00001&&points[1].mesh==='hall_wood',
  'old grip 210 mm from the nearest face; new grip on the mesh');
const target=before?prev:recorded, wrong=before?recorded:prev;
const cfg=json('config/measure.json'),head=cfg.probe.eye,nav=json('data/nav.json');
const spot=nav.hides.find(h=>h.code==='H16'),active=hand==='right'?'left':'right';
const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
const {installHand}=await load('tools/xrfixdo.mjs');
assert.equal(ROOT,root);
if(hand==='mesh'){check();report.pass=true;save();console.log('HALL MESH PASS');process.exit(0);}
const site=await serve(),browser=await launch();
const init=fs.readFileSync(file('node_modules/iwer/build/iwer.min.js'),'utf8');
report.iwer=json('node_modules/iwer/package.json').version;
const ctx={newPage:async opts=>{
  const p=await browser.newPage(opts);
  await p.addInitScript({content:init+'\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}'});
  return p;
}};
try {
  const {page,errors}=await openGame(ctx,site.url,{mode:'live',tier:'quest',seed:report.seed,xrlight:active},{width:1280,height:640});
  report.errors=errors;
  await installHand(page,head,hand==='right');
  const xr=(fn,a)=>page.evaluate(fn,a);
  const after=n=>xr(k=>window.__gameXR.after(k),n);
  const hold=k=>xr(n=>{window.__gameXR.hold(true,n);},k);
  const button=(h,id,v)=>xr(([who,i,m])=>window.__headset.controllers[who].setButtonValueImmediate(i,m),[h,id,v]);
  const squeeze=v=>button(hand,'squeeze',v);
  const move=p=>xr(p=>window.__fx.hand('grip',...p),p);
  const put=p=>xr(p=>window.__fx.put('grip',...p),p);
  const look=(x,z,yaw,pitch)=>xr(p=>window.__fx.stand(...p),[x,z,yaw,pitch]);
  const light=p=>xr(p=>window.__fx.light(...p),p);
  const hidden=()=>xr(()=>window.__game.night().player.hidden);
  function note(label,s) {
    report.states[label]={step:s.step,game:s.game,way:s.way,hand:s.fix.hand?.grip,visible:s.hands.leftShown,
      handWorld:s.hands.left,heldAt:s.hands.heldAt,take:s.hands.canTake,button:s.wish.grab,eyes:s.views,
      light:s.settings.light,phase:s.phase,shell:s.hide.on,torch:s.torch?.on,drawn:s.drawn};
    console.log(label,'step',s.step,s.phase,s.game.phase,s.way.cur?.code,s.way.near,
      'pulses',s.way.pulses,'holding',s.game.holding,s.game.prompt);save();
  }
  async function shot(name) {
    const p=await xr(()=>window.__gameXR.picture('image/png'));
    const data=Buffer.from(p.url.split(',')[1],'base64'),{width,height}=await sharp(data).metadata();
    fs.writeFileSync(path.join(dest,name+'.png'),data,{flag:'wx'});
    report.frames.push({name,step:p.state.step,width,height,sha:sha(data)});
    assert.equal(p.state.views,2);note(name,p.state);return p.state;
  }
  await page.click('#enter-vr');
  await page.waitForFunction(()=>window.__gameXR.state().presenting,null,{timeout:180000});
  const start=await xr(y=>{
    const h=window.__headset,X=window.__gameXR;X.hold(true,15);
    h.position.set(0,y,0);h.quaternion.set(0,0,0,1);
    for(const [side,k] of [['left',-1],['right',1]]){
      h.controllers[side].position.set(k*.25,y-.48,-.22);h.controllers[side].quaternion.set(0,0,0,1);
    }
    return X.numbers.words.startAfter;
  },head);
  let s=await after(Math.ceil(60*start)+15);
  assert(s.phase==='title'&&s.counts.titleSteps>=60*start);
  await button(active,'trigger',1);await after(1);await button(active,'trigger',0);s=await after(30);
  expect(s.presenting&&s.phase==='night'&&s.views===2&&s.settings.light===active&&s.game.torch,
    'night starts in stereo with '+hand+' operating and '+active+' on the flashlight');
  // Stand on the map entry, looking slightly down and towards the pull, rather than putting the player inside.
  const yaw=Math.atan2(spot.ex-recorded[0],spot.ey-recorded[2])*180/Math.PI;
  s=await look(spot.ex,spot.ey,yaw,-33);
  if(!s)s=await look(nav.x[spot.node],nav.y[spot.node],yaw,-33);
  assert(s,'could not stand at the entry');await light(recorded);s=await after(15);
  note('stood',s);
  const c=s.way.cur,pulses=s.way.pulses;
  expect(c?.code==='H16'&&c.open&&c.kind==='take'&&c.mode==='in'&&!c.way&&c.need===0&&
    c.given===!before&&distance(c.handle,target)<.00001&&distance(s.way.bar,target)<.00001,
    'the loaded handle, drawn marker and gesture use the same target; no opening motion');
  expect(!s.way.grips.refused.length&&s.game.phase==='free'&&s.game.focus?.i===nav.hides.indexOf(spot),
    'H16 is in focus and every supplied grip is accepted');
  await shot('door');
  // R427: use the other controller's trigger, not a change to the scene, material or night.
  async function torch(on){
    await button(active,'trigger',1);await after(1);await button(active,'trigger',0);
    const snap=await after(8);
    expect(snap.game.torch===on&&snap.game.phase==='free'&&snap.way.pulses===pulses,
      'flashlight '+(on?'on':'off')+' without an entry');
  }
  if(cue){
    expect(!!s.way.cur.upright===!prior&&!!s.way.drawn.upright===!prior&&!s.way.near,
      'matched reported orientation while approaching, not yet in reach');
    await torch(false);
    const dark=await shot('dark');
    expect(!dark.game.torch&&dark.way.bar&&dark.way.drawn.code==='H16'&&!dark.way.near,
      'the cue still draws before contact in the dark');
    const short=[target[0]+.25,target[1],target[2]];
    await move(short);await after(2);
    const miss=await shot('short');
    expect(distance(miss.fix.hand.grip,short)<.001&&!miss.way.near&&miss.way.pulses===pulses,
      '25 cm short of the pull, no amber request or hidden player');
  }
  await hold(3);
  s=await move(wrong);await squeeze(1);s=await after(6);note('wrongGrip',s);
  expect(distance(s.fix.hand?.grip,wrong)<.001&&!s.way.near&&s.way.pulses===pulses&&s.game.phase==='free'&&s.game.holding<0,
    'closing at the other point does not enter or pick up a prop');
  await squeeze(0);await after(3);s=await move(target);s=await after(3);
  expect(s.way.near&&distance(s.fix.hand?.grip,target)<.001&&distance(s.hands.left,target)<.001&&s.hands.leftShown,
    'the tracked and drawn hand reach the marker within one millimetre');
  if(cue){
    const dim=await shot('dimTouch');
    expect(!dim.game.torch&&dim.way.near&&dim.way.pulses===pulses&&dim.game.holding<0,
      'contact in darkness, no entry until the squeeze');
    await torch(true);
  }
  const atPull=await shot('touch');
  if(cue)expect(atPull.game.torch&&atPull.way.near&&distance(atPull.hands.left,target)<.001,
    'relighting preserves contact');
  await squeeze(1);s=await after(3);note('closed',s);
  expect(s.way.pulses===pulses+1&&s.way.last?.code==='H16'&&s.way.last?.mode==='in'&&s.game.holding<0,
    'one entry request and no accidental pickup');
  if(cue)await shot('taken');
  await squeeze(0);await hold(30);
  await xr(side=>{
    const h=window.__headset;h.quaternion.set(0,0,0,1);
    h.controllers[side].position.set(side==='left'?-.3:.3,.88,-.19);
  },hand);
  s=await after(120);report.hidden=await hidden();note('entered',s);
  expect(s.game.phase==='hidden'&&report.hidden==='H16'&&s.hide.on&&s.way.pulses===pulses+1&&s.way.cur?.mode==='out',
    'the actual night now hides the guard in H16 and offers the exit');
  await shot('inside');
  await hold(4);
  const g=await xr(async()=>{const {did,mode,kind,code,far}=await window.__fx.hide();return {did,mode,kind,code,far};});
  report.exit=g;
  await hold(30);s=await after(90);report.after=await hidden();note('returned',s);
  expect(g.did&&g.code==='H16'&&g.mode==='out'&&g.far<.001&&s.way.pulses===pulses+2&&s.game.phase==='free'&&
    !s.hide.on&&report.after!=='H16'&&Math.hypot(s.game.x-spot.ex,s.game.z-spot.ey)<.001,'one exit returns to the entry with the shell gone');
  if(cue){
    const back=await shot('back');
    expect(back.way.pulses===pulses+2&&!back.hide.on&&back.game.phase==='free'&&back.game.holding<0,
      'after leaving there is no third pulse, retained shell or held prop');
  }
  report.hallPass=true;save();

  if(pickup){
    // Put a grip and a move in different headset pictures with NO body step between them. Use the real night and real input path.
    const i=nav.noise.findIndex(m=>m.code==='N3'),m=nav.noise[i],h=1.12;
    const radius=await xr(()=>window.__gameXR.numbers.hand.reach);
    const near=[m.x,h,m.y-radius+.09], far=[m.x,h,m.y-radius-.13];
    const dist=q=>Math.hypot(q.hands.left[0]-m.x,q.hands.left[2]-m.y);
    await hold(6);
    const tries=[[m.x,m.y-.8],[m.x,m.y-.65],[m.x+.75,m.y],[m.x-.72,m.y],[nav.x[m.node],nav.y[m.node]]];
    for(const [x,z] of tries){
      s=await look(x,z,Math.atan2(x-m.x,z-m.y)*180/Math.PI,-28);
      if(s?.game.prompt?.includes(m.name))break;
    }
    assert(s?.game.prompt.includes(m.name),'no pickup prompt');
    await light(near);await hold(1);
    for(const [name,press,next,want] of [['outside',far,near,-1],['inside',near,far,i]]){
      await move(press);await squeeze(1);
      const a=await after(0);note(name+'Pressed',a);
      await put(next);const b=await after(0);note(name+'Moved',b);
      const z=await after(1);note(name+'Applied',z);
      expect(a.wish.grab&&b.wish.grab&&a.step===b.step&&z.step===a.step+1&&a.game.holding===-1&&
        (dist(a)<radius)===(want===i)&&(dist(b)<radius)!==(want===i)&&z.game.holding===want,
        name+' press counts at the press position, not the later position');
      if(want<0){await squeeze(0);await after(2);}
    }
    await move([m.x+.09,h+.04,m.y-.42]);s=await after(4);
    expect(s.game.holding===i&&s.hands.heldAt&&s.wish.grab,'the pickup remains drawn at the gripping hand');
    await shot('carried');
    await squeeze(0);s=await after(3);note('released',s);
    expect(s.game.holding<0,'release clears the held object');
  }
  expect(errors.length===0,'no page errors');
  check();report.pass=true;
}catch(e){report.stopped=String(e.stack);console.error(report.stopped);}
finally{save();await browser.close();await site.close();}
console.log(report.pass?'HALL GRIP PASS':'HALL GRIP INCOMPLETE',report.checks.filter(x=>x.ok).length,'checks',
  report.frames.length,'frames, emulated only');
process.exit(report.pass?0:1);
