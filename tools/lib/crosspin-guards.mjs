// R743. Fault injection on disposable game instances only. No game edits.
// node tools/lib/crosspin-guards.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {PerspectiveCamera,Scene} from 'three';
import {hash} from './listener-walk.mjs';
import {setup,sink,museum} from './crosshand-game.mjs';
import {prepare} from './shackle-run.mjs';
import {recipe} from './shackle-mesh.mjs';
import {mountChain} from './crosspin-mount.mjs';
import {attach,bytes} from './crosspin-replay.mjs';

const eq=assert.deepStrictEqual;
const title='Front doors • trial';
const ordered=(a,b)=>a.length===b.length&&a.every((o,i)=>o===b[i]);
export async function check(){
  const p=await prepare(),{data}=recipe(p),host=setup(),rejected=[],cleanup=[];
  async function fresh(){
    const room=new Scene(),camera=new PerspectiveCamera();room.add(camera);
    return museum(p.f.lib.makeGame,room,camera,sink(),19);
  }
  try{
    const game=await fresh(),t=game.things,m=t.boxes.all,marker=t.group.getObjectByName('front door chain');
    const original=bytes(m,0,337),list=t.group.children.slice(),draw=t.show;
    function refuse(k,message,model=data){
      const before=[m.count,bytes(m,0,337)],children=t.group.children.slice();
      assert.throws(()=>mountChain(game,model),{message:'Front door trial: '+message},k);
      eq([m.count,bytes(m,0,337)],before);
      assert(draw===t.show&&ordered(t.group.children,children)&&!t.group.getObjectByName(title));
      rejected.push(k);
    }
    function change(k,message,obj,field,value){
      const old=obj[field];
      try{obj[field]=value;refuse(k,message);}finally{obj[field]=old;}
    }
    change('hidden','shared mesh',m,'visible',false);
    change('marker gone','marker',marker,'name','absent');
    change('marker turned','marker',marker.rotation,'y',.02);
    change('short batch','layout',m,'count',336);
    change('changed hinge','slot 327',m.instanceMatrix.array,327*16+12,0);
    change('tinted link','slot 330',m.instanceColor.array,330*3,0);
    change('dim lock','slot 336',m.geometry.attributes.glow.array,336,0);
    refuse('extra tick','timing',{...data,end:data.end+1});
    refuse('no collar pivot','fixture',{...data,door:null});
    refuse('low seat','fixture',{...data,seat:data.seat-.001});
    refuse('no pins','invalid pins',{...data,pins:null});
    for(const [part,field,k,value] of [['metal','xyz',22,NaN],['plates','col',8,-1],
      ['pins','ix',0,100],['metal','ix',34,undefined]]){
      const a=data[part][field].slice();
      if(value===undefined)delete a[k];else a[k]=value;
      refuse(part+' '+field,'invalid '+part,{...data,[part]:{...data[part],[field]:a}});
    }
    eq([rejected.length,bytes(m,0,337)],[15,original]);
    const a=attach(game,data);game.frame(0);
    const b=await fresh(),other=attach(b,data);
    assert(other.rig.metal.geometry!==a.rig.metal.geometry&&other.rig.pins.material!==a.rig.pins.material);
    eq(a.finish().at,original);eq(b.things.boxes.all.count,327);
    const again=attach(game,data);eq(again.finish().at,original);eq(other.finish().at,original);
    assert(t.show===draw&&ordered(t.group.children,list));
    game.start();refuse('too late','mount at the opening title');

    // Inject failure AFTER installation. In each case compare the fallback
    // with the old draw for the exact same arguments, not just count=337.
    for(const why of ['clock','detached','show threw']){
      const raw=await fresh(),trial=await fresh(),things=trial.things,box=things.boxes.all;
      const prior=things.show,order=things.group.children.slice(),disposed=[];
      const halt=new Error('injected failure after original draw');
      if(why==='show threw')things.show=function(...args){
        assert(this===things);prior.apply(this,args);throw halt;
      };
      const saved=things.show,handle=mountChain(trial,data);
      for(const obj of handle.rig.group.children)obj.geometry.addEventListener('dispose',()=>disposed.push(obj.name));
      handle.rig.metal.material.addEventListener('dispose',()=>disposed.push('material'));
      trial.start();raw.start();
      const drop=why==='clock'?.5:0;
      const run=g=>g.things.show(g.session,g.session.night.t,drop,[],0,0);
      if(why==='detached')handle.rig.group.removeFromParent();
      run(raw);
      assert.throws(()=>run(trial),why==='clock'?/clock and falling marker disagree/:
        why==='detached'?/mount lost/:e=>e===halt);
      // Check before manually calling dispose: an error must undo itself.
      eq([box.count,disposed,handle.rig.group.parent],[337,['metal','plates','pins','material'],null]);
      assert(things.show===saved&&ordered(things.group.children,order));
      handle.dispose();eq(disposed.length,4);
      const restored=bytes(box,0,337);eq(restored,bytes(raw.things.boxes.all,0,337));
      things.show=prior;
      raw.frame(0);trial.frame(0);
      const next=bytes(box,0,337);eq(next,bytes(raw.things.boxes.all,0,337));
      if(why==='clock')assert.notEqual(restored,next);
      cleanup.push({why,disposed,restored,next});
    }
    eq(new Set(cleanup.map(c=>c.next)).size,1);
    return {original,mesh:hash(data),rejected,cleanup};
  }finally{host.restore();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const r=await check();console.log('Guards',hash(r),JSON.stringify(r));
}
