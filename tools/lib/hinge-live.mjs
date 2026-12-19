// Direct, unmodified production distribution. One controller route from
// the office at a time. Install the observer before Three is imported.
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {loadNight} from './xr-shelter-stick.mjs';
import {run} from './xr-shelter-screen.mjs';
import {planHinge} from './hinge-path.mjs';
import {pins} from './comfort-release.mjs';

function observer(){
  const seen=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',({detail:o})=>{
    if(o.isScene||o.isWebGLRenderer)seen.add(o);
  });
  const check=(ok,s)=>{if(!ok)throw Error('Hinge draw: '+s);};
  let serial=-1,draws=[],armed=false;
  const one=(a,s)=>{check(a.length===1,s+' '+a.length);return a[0];};
  function attach(){
    check(!armed,'duplicate observer');armed=true;
    const scenes=[...seen].filter(v=>v.isScene);
    const renderer=one([...seen].filter(v=>v.isWebGLRenderer&&v.xr.isPresenting),'renderer');
    const groups=new Set();
    for(const scene of scenes)scene.traverseVisible(m=>{
      if(m.name==='hiding by hand (headset only)')groups.add(m);
    });
    const group=one([...groups],'edges');
    for(const name of ['way panel','way edge','way edge inside']){
      const mesh=one(group.children.filter(m=>m.isMesh&&m.name===name),'mesh '+name);
      check(mesh.geometry.type==='BoxGeometry'&&mesh.geometry.index.count===36,'box');
      const done=mesh.onAfterRender;
      mesh.onAfterRender=function(r,scene,camera){
        if(r===renderer&&r.xr.enabled){
          const eye=r.xr.getCamera().cameras.indexOf(camera);
          if(eye!==-1){
            const s=window.__gameXR.state();
            if(serial!==s.counts.pictures){serial=s.counts.pictures;draws=[];}
            check(mesh.visible&&mesh.material.visible&&camera.layers.test(mesh.layers),'unexpected visibility');
            draws.push({step:s.game.steps,eye,name,matrix:this.matrixWorld.toArray(),
              viewport:camera.viewport.toArray(),view:camera.matrixWorldInverse.toArray(),
              projection:camera.projectionMatrix.toArray(),color:this.material.color.getHex()});
          }
        }
        return done.apply(this,arguments);
      };
    }
  }
  function read(s){
    check(armed&&s.counts.pictures===serial&&s.views===2&&s.hands.gloves==='on','different picture '+s.game.steps+' / '+serial);
    const names=s.way.cur.mode==='in'?['way edge','way panel']:['way edge inside'];
    check(draws.length===2*names.length,'unexpected draws '+s.game.steps+' '+draws.map(x=>x.name));
    for(const eye of [0,1])for(const n of names)
      one(draws.filter(x=>x.eye===eye&&x.name===n&&x.step===s.game.steps),n+' eye '+eye);
    return {serial,draws,edge:s.way.drawn};
  }
  window.__hinge={attach,read};
}

const [dir,id,walk,out,hand,...more]=process.argv.slice(2);
assert(!more.length&&['left','right'].includes(hand));
const release=pins(id),lab=await loadNight(dir,walk,release);
try{
  const plan=planHinge(lab,hand);
  console.log(plan.key,id,plan.commands.length,plan.expected,plan.shots);
  if(out!=='--plan'){
    mkdirSync(out,{recursive:true});
    await run(lab,plan.key,out,{plan,release,observer});
    lab.m.pkg.site.clean();
  }
}finally{await lab.close();}
