// R743. Play an unmounted control, an attached copy, and (on the win)
// one copy unplugged during the fall. All use new scenes and the same
// controller tape. The render sink measures requests, NOT WebGL pixels.
// node tools/lib/crosspin-replay.mjs [locker unfixed wait stay]
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {hash,hz} from './listener-walk.mjs';
import {play} from './redial-play.mjs';
import {route} from './redial-route.mjs';
import {visit} from './redial-room.mjs';
import {test,screen} from './redial-check.mjs';
import {links} from './redial-metal.mjs';
import {recipe} from './shackle-mesh.mjs';
import {prepare} from './shackle-run.mjs';
import {contactPlane,phase,installedBoxes,boxTest} from './shackle-contact.mjs';
import {mountChain} from './crosspin-mount.mjs';
import {layout,pose,mounted,motion,ages} from './crosspin-inspect.mjs';

const eq=assert.deepStrictEqual;
const saved={
  locker:'9a093632c5c9516ab91167bd971587bf7d8a7a072d508f7c5fc4b18d03dbe5b4',
  unfixed:'c65ac8c930c847e92fd025ab2fb38f922b54106a74ba64ed643fd7b7488a1960'
};
const floor='300e06cf4075822b2163f9d97fd8d78aac9c8f07b5f832c32fb4195ff86f49f0';
const glass='354b9fed91fbfbc7f38c16b778e3bac76d80ca0840d4c5f5129a06dc12a837c4';
const mesh='0072fe6990151900098d0fa4029a94ec37946e4ec58d39a48cfa9c208f021ae8';
const view=c=>({view:c.matrixWorld.toArray(),proj:c.projectionMatrix.toArray().map(Math.fround)});
const attrs=b=>[b.instanceMatrix,b.instanceColor,b.geometry.attributes.glow];
export function bytes(box,lo,hi){
  const h=createHash('sha256');
  for(const a of attrs(box)){
    assert(a&&lo>=0&&hi<=a.count&&hi>lo);
    h.update(a.array.subarray(lo*a.itemSize,hi*a.itemSize));
  }
  return h.digest('hex');
}
// Scene order, visible flags, layers, colour, emitted intensity, depth
// and every world matrix. Use stable tree positions, not instance UUIDs.
// The original marker is deliberately included. Skip ONLY the added rig.
function worldReader(){
  let a=new Float64Array(65536),names=null;
  const vocabulary=new Map();
  return function read(scene,rig){
    let size=0,n=0,extra=0;
    function walk(o,parent){
      if(o===rig?.group){extra++;return;}
      const name=JSON.stringify([o.type,o.name,o.material?.type??null,o.geometry?.type??null]);
      let code=vocabulary.get(name);
      if(!code){code=vocabulary.size+1;vocabulary.set(name,code);names=null;}
      if(size+40>a.length){const larger=new Float64Array(a.length*2);larger.set(a);a=larger;}
      a[size++]=code;a[size++]=parent;a[size++]=+o.visible;a[size++]=o.layers.mask;a[size++]=o.renderOrder;
      a.set(o.matrixWorld.elements,size);size+=16;
      const m=o.material;
      a[size++]=m?+m.visible:-1;a[size++]=m?.opacity??-1;
      a[size++]=m?.depthWrite?1:0;a[size++]=m?.depthTest?1:0;
      a[size++]=m?.emissiveIntensity??0;a[size++]=o.intensity??0;
      for(const c of [m?.color,m?.emissive,o.color]){
        a[size++]=c?.r??0;a[size++]=c?.g??0;a[size++]=c?.b??0;
      }
      const index=++n;
      for(const child of o.children)walk(child,index);
    }
    walk(scene,0);eq(extra,rig?1:0);
    const h=createHash('sha256').update(a.subarray(0,size)).digest('hex');
    // A new name might otherwise receive the same ordinal in each arm.
    names??=hash([...vocabulary.keys()]);
    return [n,h,names];
  };
}
function record(control){
  const all={},next=(key,value)=>{
    const rows=all[key]??=[],stamp=hash(value);
    if(control)eq(stamp,control[key]?.[rows.length],key+' changed at sample '+rows.length);
    rows.push(stamp);
  };
  return {next,all,finish(){
    const seals=Object.fromEntries(Object.entries(all).map(([k,v])=>[k,[v.length,hash(v)]]));
    if(control)eq(seals,Object.fromEntries(Object.entries(control).map(([k,v])=>[k,[v.length,hash(v)]])));
    return seals;
  }};
}
export function attach(game,data){
  const {group,boxes:{all:box},show}=game.things;
  const before=group.children.slice(),parts=attrs(box),arrays=parts.map(a=>a.array);
  const present=()=>{for(const [j,a] of attrs(box).entries())assert(a===parts[j]&&a.array===arrays[j]);};
  const body=bytes(box,0,337),events=[];
  const s=mountChain(game,data);
  eq([s.first,s.total,box.count,bytes(box,0,337)],[327,337,327,body]);
  assert(group.children.length===before.length+1&&group.children.at(-1)===s.rig.group);
  assert.throws(()=>mountChain(game,data),/already attached/);
  for(const o of s.rig.group.children)o.geometry.addEventListener('dispose',()=>events.push(o.name));
  s.rig.metal.material.addEventListener('dispose',()=>events.push('material'));
  const warn=()=>events.push('original');
  box.material.addEventListener('dispose',warn);box.geometry.addEventListener('dispose',warn);
  const initial=pose(s.rig);
  return {initial,rig:s.rig,present,finish(){
    const at=bytes(box,0,337),list=group.children.filter(o=>o!==s.rig.group);
    present();eq(events,[]);s.dispose();s.dispose();present();
    box.material.removeEventListener('dispose',warn);box.geometry.removeEventListener('dispose',warn);
    eq([s.rig.group.parent,box.count,bytes(box,0,337)],[null,337,at]);
    eq(events,['metal','plates','pins','material']);
    assert(game.things.show===show&&group.children.length===list.length&&list.every((o,i)=>o===group.children[i]));
    assert(!group.getObjectByName('Front doors • trial'));
    return {events,at};
  }};
}

async function one(prepared,ref,kind,base,watch){
  const {f,exit}=prepared,env={...prepared,doors:exit.doors};
  const {data,tags}=recipe(prepared);eq(hash(data),mesh);
  const mode=ref.p.path,won=ref.report.win,cut=kind==='cut';
  const {all,next,finish}=record(base?.all),world=worldReader();
  let game,mount,rig,frame,render,d,initial,detach=null,door;
  const rows=[],title=[],legacy=[],calls=[],sizes=new Set(),phases={};
  let full=0,trimmed=0,other=0,cameraCount=0,feeds=0;
  const take=()=>{const answer=mount.finish();rig=null;mount=null;return answer;};
  const lib={...f.lib,async makeGame(options){
    const {scene,camera,renderer}=options;
    d=renderer;door=exit.group.clone(true);scene.add(door);
    game=await f.lib.makeGame(options);
    const {things,tablet}=game,boxes=things.boxes.all,markers=things.boxes.makers;
    eq([game.phase,game.session],[ 'title',null ]);
    const stored=attrs(boxes),backing=stored.map(a=>a.array);
    if(kind!=='control'){
      mount=attach(game,JSON.parse(JSON.stringify(data)));
      rig=mount.rig;initial=mount.initial;
    }
    frame=game.frame;render=d.render;
    game.frame=function(...args){
      const v=frame.apply(this,args);
      next('frame',[args,game.phase,game.body.state.steps,v]);
      next('words',[game.screens.text(),tablet.words(),tablet.group.visible]);
      next('leaves',things.leaves());
      return v;
    };
    d.render=function(room,lens){
      assert(room===scene);
      const reply=render.call(this,room,lens);
      const cameraPass=lens===tablet.lens;
      const b=game.body.state;
      for(const [i,a] of attrs(boxes).entries())assert(a===stored[i]&&a.array===backing[i]&&a.count===337);
      assert(boxes.visible&&boxes.material.visible&&!boxes.frustumCulled);
      layout(game,rig);
      if(rig){
        trimmed++;if(game.phase!=='dawn'||!won)eq(pose(rig),initial);
      }else full++;
      next('requests',[cameraPass,game.phase,b.steps,d.xr.enabled,tablet.group.visible,
        boxes.visible,markers.visible,markers.count,stored.map(a=>a.version)]);
      next('untouched',bytes(boxes,0,327));
      next('backing',bytes(boxes,327,337));
      next('makers',bytes(markers,0,markers.instanceMatrix.count));
      if(cameraPass){
        assert(!d.xr.enabled&&!tablet.group.visible&&game.phase==='night');
        calls.push([b.steps,b.cam,game.session.night.t]);
        next('feeds',[b.steps,b.cam,lens.position.toArray(),lens.quaternion.toArray(),
          lens.projectionMatrix.toArray(),tablet.words(),!!game.session.night.F.nocam]);
        feeds++;
      }else{
        assert(lens===camera&&d.xr.enabled);
        const eyes=d.xr.getCamera().cameras;
        eq(eyes.length,2);cameraCount+=eyes.length;
        next('eyes',eyes.map(c=>[c.name,c.viewport.toArray(),view(c)]));
        const visible=world(scene,rig);sizes.add(visible[0]);next('scene',visible);
        phases[game.phase]=(phases[game.phase]??0)+1;
        if(game.session?.seed===20)other++;
      }
      return reply;
    };
    return game;
  }};
  try{
    const vr=await visit({...f,lib},ref,c=>{
      const {state:s,phase:now,elapsed:age,scene}=c;
      next('xr',[s.words,s.veil,s.tablet,s.game,s.way,s.hands,c.torch]);
      if(!['title','dawn'].includes(now))return;
      assert(c.game===game&&door.parent===scene&&door.visible&&door.matrixWorld.equals(exit.group.matrixWorld));
      if(now==='title'){
        if(rig)eq(pose(rig),initial);
        eq(game.screens.text().last,ref.report.line);
        title.push(age);return;
      }
      env.floor??=contactPlane(scene);eq(env.floor.seal,floor);
      const lenses=c.cameras.map(view);eq(hash(lenses),glass);
      const e=phase(age,won),raw=bytes(game.things.boxes.all,0,337);
      if(rig){
        const readback=mounted({rig,env,tags},age,won),row=readback.row;
        rows.push(row);
        if(kind==='trial')watch({c,env,row:{...row,fade:s.veil.dark},lenses},readback);
        eq([pose(rig),bytes(game.things.boxes.all,0,337)],[row.pose,raw]);
        if(cut&&age===105){
          eq(row.e,.25);detach={age,...take()};
          eq(installedBoxes(scene,e).length,links.length);
          layout(game,null);
        }
      }
      if(!rig){
        const a=boxTest(installedBoxes(scene,e),env);
        const point=[age,a.floor.min,a.lock.under,a.digest];
        if(base)eq(point,base.legacy[ages.indexOf(age)]);
        legacy.push(point);
      }
    },{stepDoors:true});
    const checked=screen(vr,ref.p),traces=finish();
    eq([traces.frame[0],traces.scene[0],traces.eyes[0],cameraCount,feeds,calls],
      [vr.frames,vr.frames,vr.frames,2*vr.frames,vr.draws.length,vr.draws]);
    eq([all.requests.length,full+trimmed],[vr.frames+feeds,vr.frames+feeds]);
    if(saved[mode])eq(hash(vr),saved[mode]);
    if(base)eq(vr,base.vr);
    if(kind==='control')eq(trimmed,0);
    if(kind==='trial')eq(full,0);
    if(cut)assert(trimmed&&full&&detach.age===105);
    assert(other>0&&phases.title>=2&&phases.night>0);
    eq([game.phase,game.session.seed,game.body.state.steps,game.source.name],['night',20,15,'keyboard and mouse']);
    if(mount){
      eq(pose(rig),initial);
      detach={age:'Night 2',...take()};
    }
    layout(game,null);eq(installedBoxes(door.parent,0).length,10);
    let moved=null;
    if(ref.end==='dawn'){
      eq(title,[390,450]);eq(phases.dawn,ages.length);
      if(kind==='trial')moved=motion(rows,won);
      else {
        if(cut)eq(rows.map(r=>r.age),ages.filter(k=>k<=105));
        eq(legacy.map(p=>p[0]),ages.filter(k=>!cut||k>=105));
        // The bottom of the old cuboid sits 50 mm higher when locked.
        eq(legacy.at(-1).slice(1,3),won?[-100.3596,6]:[750,0]);
      }
    }else{assert(phases.caught>0&&!phases.dawn);eq(rows,[]);}
    const summary={kind,phases,feeds,cameraCount,other,sizes:[...sizes].sort((a,b)=>a-b),
      full,trimmed,initial,detach,traces,checked:hash(checked),title,moved,
      old:legacy.length?{count:legacy.length,first:legacy[0],last:legacy.at(-1),seal:hash(legacy)}:null};
    return {summary,vr,all,legacy,rows};
  }finally{
    if(mount)mount.finish();
    if(game&&frame)game.frame=frame;
    if(d&&render)d.render=render;
    door?.removeFromParent();
  }
}
export async function pair(prepared,mode,watch=()=>{},{interrupt=mode==='locker'}={}){
  assert(['locker','unfixed','wait','stay'].includes(mode));
  const ref=await play(prepared.f.lib,route(mode)),control=test(ref);
  const a=await one(prepared,ref,'control',null,watch);
  const b=await one(prepared,ref,'trial',a,watch);
  const v=a.vr;
  eq([v.commands,v.body,v.events,v.steps,v.rules],[control.commands,control.body,control.rules,control.steps,control.ticks]);
  eq(a.summary.traces,b.summary.traces);
  const result={mode,gameplay:hash(control),session:hash(v),report:ref.report.line,
    steps:v.steps,rules:v.rules,frames:v.frames,sequence:v.screens,starts:v.starts,night2:v.state,
    exit:prepared.exit.seal,mesh,hz,draws:v.draws,control:a.summary,trial:b.summary};
  if(interrupt){
    assert(mode==='locker');
    const c=await one(prepared,ref,'cut',a,watch);
    eq(c.rows,b.rows.slice(0,c.rows.length));eq(c.summary.traces,a.summary.traces);
    result.interrupted=c.summary;
  }
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const p=await prepare(),list=process.argv.slice(2);
  for(const mode of list.length?list:['locker','unfixed','wait','stay']){
    const r=await pair(p,mode);
    console.log('Paired',mode,hash(r),JSON.stringify(r));
  }
}
