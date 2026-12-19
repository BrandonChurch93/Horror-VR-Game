// Local QA only. Use the exact byte-checked Play submission with the
// pinned night. Do not compile it into a release. Share Three constructors
// with the original page: a second copy can reuse live geometry IDs.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {rolldown} from 'rolldown';
import {sha} from './locker-night.mjs';

export async function hatchCode(path,pin){
  assert.equal(realpathSync(path),resolve(path));
  assert.equal(dirname(resolve(path)),resolve('out/work'));
  const bytes=read(path);
  assert.equal(sha(bytes),pin);assert(bytes.length>0&&bytes.length<100000);
  const bundle=await rolldown({input:resolve(path),external:['three'],platform:'browser'});
  try{
    const {output}=await bundle.generate({format:'iife',name:'testHatch',globals:{three:'window.__insetThree'}});
    assert.equal(output.length,1);
    const {code,modules}=output[0];
    assert.deepEqual(Object.keys(modules).filter(m=>!m.startsWith('\0')),[resolve(path)]);
    assert(code.includes('testHatch'));
    return {source:pin,library:sha(Buffer.from(code)),code};
  }finally{await bundle.close();}
}

function constructors(probe){
  const state=probe?window.__cost:window.__court;
  const scene=probe?state.scenes.find(s=>s.getObjectByName('sculpture_oak')):state.scene;
  const oak=scene.getObjectByName('sculpture_oak'),g=oak.geometry;
  const BufferGeometry=g.constructor,BufferAttribute=g.attributes.position.constructor;
  const type=a=>new BufferGeometry().setIndex([a]).index.constructor;
  const T={
    BufferGeometry,BufferAttribute,Mesh:oak.constructor,Group:oak.parent.constructor,
    Vector2:oak.material.normalScale.constructor,Vector3:oak.position.constructor,
    Matrix4:oak.matrix.constructor,Quaternion:oak.quaternion.constructor,Color:oak.material.color.constructor,
    Uint16BufferAttribute:type(0),Uint32BufferAttribute:type(70000),
    Float32BufferAttribute:class extends BufferAttribute{
      constructor(array,size,normalized){super(new Float32Array(array),size,normalized);}
    }
  };
  if(g.boundingBox)T.Box3=g.boundingBox.constructor;
  window.__insetThree=T;
}

// This callback runs only before the local test renderer projects the
// scene. It never changes the controller state, work clock, player
// transform, visibility of the case or plug, or a lighting parameter.
function place({probe,source,library}){
  const check=(ok,msg)=>{if(!ok)throw Error('Hatch: '+msg);};
  const d=probe?window.__cost:window.__court;
  const scene=probe?d.scenes.find(s=>s.getObjectByName('sculpture_oak')):d.scene;
  const mesh=k=>scene.getObjectByName('sculpture_'+k);
  const oak=mesh('oak'),brass=mesh('brass'),dark=mesh('dark'),room=oak.parent;
  check(room===brass.parent&&room===dark.parent&&room.isGroup,'pieces in different rooms');
  const {buildHatch,openCase}=window.__insetModule;
  const hatch=buildHatch({oak:oak.material,brass:brass.material,brassPull:false});
  const change=openCase({oak,brass,dark},hatch);
  const leaf=hatch.leaf;
  room.add(leaf);
  const visible=[];
  leaf.traverse(m=>{if(m.isMesh)visible.push(m);});
  check(visible.length===1,'not a single moving draw');
  const panel=visible[0];
  check(panel.material===oak.material&&panel.castShadow&&panel.receiveShadow&&panel.material.depthTest&&
    panel.material.depthWrite&&!panel.material.transparent&&panel.material.opacity===1,'incomplete wood');
  const geom=m=>{
    const g=m.geometry,p=g.attributes.position;
    check(!g.groups.length&&g.drawRange.start===0&&g.drawRange.count>=(g.index?.count??p.count),'partial geometry');
    check(p.itemSize===3&&!p.isInterleavedBufferAttribute,'positions');
    return {vertices:Array.from(p.array),indices:g.index?Array.from(g.index.array):null};
  };
  // Keep actual index buffers, including the part of each mesh outside
  // the test volume. The offline reader compares them with the proposal
  // applied independently to the binary room.
  const actual=[oak,brass,dark,panel].map((m,i)=>({id:['oak','brass','dark','panel'][i],
    geom:geom(m),side:m.material.side,cast:m.castShadow,receive:m.receiveShadow}));
  const h=window.__inset={angle:0,draws:0,shadows:0,degree:null,restore:change.restore,
    trial:{source,library,actual,views:[],log:[]}};
  const before=scene.onBeforeRender,paint=panel.onBeforeRender,depth=panel.onBeforeShadow;
  panel.onBeforeRender=function(...args){h.draws++;return paint.apply(this,args);};
  panel.onBeforeShadow=function(...args){h.shadows++;return depth.apply(this,args);};
  let old=null;
  scene.onBeforeRender=function(...args){
    before.apply(this,args);
    const r=args[0],xr=r.xr.isPresenting;
    let deg=h.angle;
    if(!probe){
      if(xr){
        if(!old){
          const group=scene.getObjectByName('fix by hand (headset only)');
          const active=group.children.filter(o=>o.isGroup&&Math.hypot(
            o.position.x-.48,o.position.y-1.55,o.position.z-36.9)<1e-6);
          check(active.length===1,'control group');
          old=active[0].children[0];
          check(old.isGroup&&old.children.length===2&&old.children.every(o=>o.isMesh),'placeholder');
        }
        old.visible=false;
        deg=-old.rotation.y*180/Math.PI;
      }else{
        const job=window.__game.night()?.faults.find(t=>t.code==='J9');
        deg=job?90*Math.min(1,job.worked):0;
      }
    }
    check(Number.isFinite(deg)&&deg>=-1e-6&&deg<=90.000001,'bad angle '+deg);
    hatch.set(deg);leaf.updateMatrixWorld(true);
    h.degree=deg;
    if(!probe){
      const k=window.__game.clock().steps;
      if(k>=2664)h.trial.log.push({k,xr,deg,old:old?.visible??null,world:panel.matrixWorld.toArray()});
    }
  };
  h.sample=tag=>{
    const z={tag,deg:h.degree,draws:h.draws,shadows:h.shadows,old:old?.visible??null,world:panel.matrixWorld.toArray(),
      root:leaf.matrixWorld.toArray(),held:room.visible,seen:panel.visible&&leaf.visible,
      fixed:[oak,brass,dark].map(b=>b.matrixWorld.toArray())};
    h.trial.views.push(z);return z;
  };
}

export async function attachHatch(page,script,probe=false){
  const {code,source,library}=script;
  await page.evaluate(constructors,probe);
  await page.evaluate('(()=>{'+code+'\nwindow.__insetModule=testHatch;})()');
  await page.evaluate(place,{probe,source,library});
  console.log('QA ONLY, test overlay',source,library);
}
