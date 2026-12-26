// R732. Observe the installed XR loop's own visible meshes at the J7
// repair in two complete controller replays. No GPU or pixel output.
// AMBER=out/work/amber561 node tools/lib/keyhole-replay.mjs out/work/turnkey568
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {modules,visit} from './crosshand-room.mjs';
import {pair,inputs} from './crosshand-live.mjs';
import {triangles} from './pass-room.mjs';
import {open} from './turnkey-run.mjs';
import {compare,signals,shown,withdraw} from './keyhole-depth.mjs';

const eq=assert.deepStrictEqual,at=[...shown,...withdraw].sort((a,b)=>a-b);
const critical=[37921,37965,37966,37969,37996];
const display={
  left:'093d6a3d1a33829bcb6e4991ade164151f23f1c6bf8f4e508fb9cd7b7beaee88',
  right:'a9f386c7b3476489fddb7ecd6b58cf9aea9a755b35316de0f82b7909ac3fbeee'
};
const point=()=>new T.Vector3(),mat=()=>new T.Matrix4();
const gap=(a,b)=>{eq(a.length,b.length);return Math.max(...a.map((v,i)=>Math.abs(v-b[i])));};
const corners=f=>f.flatMap(t=>t.tri.flatMap(p=>p.toArray()));
function solid(m,name=m.name,world=m.matrixWorld){
  assert(m.isMesh&&m.material.depthWrite&&m.material.side===T.FrontSide);
  return triangles(m,world,name).map(({t:{a,b,c}},index)=>({tri:[a,b,c],name,index}));
}
function skin(mesh,name,mirror){
  assert(mesh.isSkinnedMesh&&mesh.material.depthWrite&&mesh.material.side===T.FrontSide);
  const g=mesh.geometry,mirrored=mesh.matrixWorld.determinant()<0;
  eq(mirrored,mirror);
  mesh.skeleton.update();
  const positions=Array.from({length:g.attributes.position.count},(_,i)=>
    mesh.getVertexPosition(i,point()).applyMatrix4(mesh.matrixWorld));
  // Three flips frontFace on a negative determinant. Preserve the
  // original index for the joint interpolation, not just the winding.
  const order=mirrored?[0,2,1]:[0,1,2];
  return Array.from({length:g.index.count/3},(_,index)=>({name,index,mirrored,
    tri:order.map(i=>positions[g.index.getX(3*index+i)])}));
}
function sceneAt(scene,hand,colour){
  const objects=new Map();
  scene.updateMatrixWorld(true);
  scene.traverseVisible(m=>{
    if(m.isMesh&&m.name&&m.material.visible)objects.set(m.name,m);
  });
  const get=s=>{assert(objects.has(s),s);return objects.get(s);};
  const room=['floor','metal','plaster','wood'].flatMap(id=>solid(get('antiq_'+id)));
  const key=solid(get('case_key__key__print'),'case_key');
  const door=['boards','wood'].flatMap(s=>solid(get('case_door__frame__'+s),'case_door'));
  eq([key.length,door.length,get('case_door__pane__glass').material.depthWrite],[10,52,false]);
  const boxes=get('night things: boxes'),torch=get('copies: torch metal');
  const instance=(mesh,i)=>{
    const m=mat();mesh.getMatrixAt(i,m);return m.premultiply(mesh.matrixWorld);
  };
  const led=[],ref=signals();
  for(const [name,i] of [['tell',77],['lens',76]]){
    const c=new T.Color();boxes.getColorAt(i,c);eq('#'+c.getHexString(),colour);
    const actual=solid(boxes,name,instance(boxes,i));
    assert(gap(corners(actual),corners(ref.filter(t=>t.name===name)))<1e-7);
    led.push(...actual);
  }
  eq(torch.count,1);
  const lamp=solid(torch,'lamp',instance(torch,0));
  assert(Math.abs(instance(torch,0).determinant()-1)<1e-5);
  // Names on the rig describe roles. "hand: left" is always the
  // working mesh, but is mirrored on to the physical right controller.
  const mesh=get('hand: left'),mirrored=hand==='right';
  const working=skin(mesh,hand,mirrored),other=skin(get('hand: right'),mirrored?'left':'right',mirrored);
  return {mesh,poses:{target:key,working,others:[...room,...door,...led,...other,...lamp]}};
}

export async function replay(dir){
  const original=sha(read('src/xr/index.js'));
  eq(original,'47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569');
  const {store,result}=await open(dir);
  eq(hash(store),'7c7316ac927a839e86ea6178d9e1c0aaa1136a902795a5b6de5c78deae853103');
  const {v,observations}=result.sneak;
  const saved=new Map(v.log.filter(r=>at.includes(r.game.steps)).map(r=>[r.game.steps,r]));
  const raw=new Map(observations.filter(a=>shown.includes(a.s.step)).map(a=>[a.s.step,a]));
  eq([...saved.keys()],at);eq([...raw.keys()],shown);
  const lib=await modules(),programs=pair('sneak'),control=hash(inputs(programs)),results=[],views=new Map(),lights=[];
  for(const hand of ['left','right']){
    const p=programs[hand],rows=[];
    function installed(o){
      const vr=lib.installed(o),{renderer:d,camera,game}=o,submit=d.render;
      d.render=(scene,view)=>{
        submit(scene,view);
        const k=game.body.state.steps;
        if(view!==camera||!d.xr.enabled||game.phase!=='night'||!saved.has(k))return;
        const r=saved.get(k),a=raw.get(k)??raw.get(37966);
        const cameras=d.xr.getCamera().cameras,handGap=gap(vr.hands.state.hand,r.hand);
        assert(handGap<1e-6);
        const eyes=a.s.draw.eyes;
        const eyeGap=Math.max(...cameras.map((c,i)=>{
          eq(c.viewport.toArray(),eyes[i].vp);
          return gap(c.matrixWorld.toArray(),eyes[i].view);
        }));
        // Compare both submissions through the archived optics, not
        // the stand-in camera's defaults. No new view has been drawn.
        assert(eyeGap<1e-6);
        const {poses,mesh}=sceneAt(scene,hand,r.lampCase.set);
        const pair=eyes.map((eye,e)=>compare(eye,e,poses,mesh));
        const row={k,handGap,eyeGap,colour:r.lampCase.set,eyes:pair.map(({q})=>q)};
        rows.push(row);views.set(hand+':'+k,{row,pair});
        // The small lamp beside the case is not the block under the
        // key. Test sightlines to it with all key faces put back in.
        if(critical.includes(k)){
          const {target,others,working}=poses;
          const check={target:others.filter(f=>f.name==='lens'),working,
            others:[...target,...others.filter(f=>f.name!=='lens')]};
          eq(check.target.length,12);
          const lamps=eyes.map((eye,e)=>compare(eye,e,check,mesh).q);
          lights.push({hand,k,colour:row.colour,eyes:lamps});
        }
      };
      return vr;
    }
    const {night}=await visit({...lib,installed},p,'installed');
    eq([night.display,night.snapshot],[display[hand],'ec2ee41f223ca711100ae9b5fc589f7767925b948716746f053968544403562e']);
    eq(rows.map(r=>r.k),at);
    const {body,rules,steps,decisions,done,report}=night;
    results.push({hand,program:p.program,commands:p.commands,display:night.display,body,rules,steps,decisions,
      done,line:report.line,rows});
  }
  const common=({body,rules,steps,decisions,done,line})=>({body,rules,steps,decisions,done,line});
  eq(common(results[0]),common(results[1]));
  for(const k of at){
    const optics=hand=>views.get(hand+':'+k).row.eyes.map(q=>[q.mesh,q.noGlove,q.box,q.behindOther]);
    eq(optics('left'),optics('right'));
  }
  const proof={original,control,results};
  eq(hash(proof),'ce92b551b01ef5a971a12ebe922c13ba56c25c0388e73e8b44b41713b58523eb');
  // Independently pinned from keyhole-depth, including all withdrawal
  // poses. Compare ownership, joint group and position, not just totals.
  eq(hash(results[0].rows.map(r=>[r.k,r.eyes.map(q=>q.mask)])),
    '18e45e39733b25fadf9d02f573fcd84363668eabbb25faad48dcc39527365408');
  for(const {hand,rows} of results){
    const step=k=>rows.find(r=>r.k===k).eyes;
    eq(critical.map(k=>step(k).map(q=>q.visible)),[[2,1],[0,0],[0,0],[117,114],[110,110]]);
    for(const k of [37965,37966]){
      const blocking=step(k).map(q=>[q.first[hand],q.first.tell??0]);
      const left=k===37965?[[185,0],[185,0]]:[[186,0],[186,0]];
      const right=k===37965?[[185,0],[184,1]]:[[185,1],[186,0]];
      eq(blocking,hand==='left'?left:right);
      for(const q of step(k))eq(q.noGlove,q.behindGlove);
    }
    eq(lights.filter(x=>x.hand===hand).map(x=>x.k),critical);
  }
  for(const {k,eyes} of lights){
    // The whole solid lens includes its side faces. Keep this count
    // separate from the RGB test on its coloured front rectangle.
    eq(eyes.map(q=>q.mesh),k===37996?[501,529]:[497,522]);
    for(const q of eyes)eq([q.visible,q.first],[q.mesh,{lens:q.mesh}]);
  }
  eq(hash(lights),'e2ca29acdd4c9f751bed4b66664fb7c97b2f4c786029f6292d0a6e364583fceb');
  return {proof,lights,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [dir,mode,...extra]=process.argv.slice(2);eq(extra,[]);
  const {proof,lights,views}=await replay(dir);
  if(mode==='maps'){
    const planes=['left:37966','right:37966','right:37969'].map(id=>{
      const {row,pair}=views.get(id);
      return {id,row,sides:pair.map(({samples})=>samples.map(({x,y,owner,joint})=>[x,y,owner,joint]))};
    });
    console.log(JSON.stringify({installed:hash(proof),lamps:hash(lights),planes}));
  }else{
    eq(mode,undefined);
    for(const r of proof.results)console.log('Grip',JSON.stringify(r));
    for(const s of lights)console.log('Light',JSON.stringify(s));
    console.log('Installed',hash(proof),proof.original,proof.control);
    console.log('Lamps',hash(lights));
  }
}
