// R655. The game and all nine routes stay byte-for-byte the same.
// Add stopped redraws to three recordings, only AFTER the player image.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {schedule as original,plans as before,order} from './slip-live.mjs';
export {order};
const eq=assert.deepStrictEqual;
export const history='629e7fd2130461a00134e13547df4a35228d36b9be041d27f2f15263a42a2d8d';
// Includes every R654 no-signal eye inside H21 after the entry fade.
// Leave the other receives (including probe and both catches) alone.
const samples={
  sweep:[2781,2784,2787,2805,2820,2835,2880,2940,3045],
  escape:[3210,3390,3660],
  lower:[2805,2820,3045]
};
const pairs=['shell','scenery','both','loose','structure'];
export const extra=pairs.flatMap(k=>[k,k+'Enemy']);

// Shell: just the dark XR mesh. Structure includes the render batches
// as well as their source objects. Loose includes the hanging coats.
// Do not hide the lights, hands, exit handle, prompt or other creatures.
// Every Listener comparison uses the SAME background on both sides.
async function isolate(pairs,scene,s,r,actor,check,shapes,take,mask){
  check(r.hide.on&&r.hide.i===20&&r.game.phase==='hidden'&&r.phase==='night'&&
    r.veil.cut===0&&r.veil.dark===0&&!r.game.torch&&actor.visible,'not a clear H21 pose');
  const counts={},objects={},initial=new Map(),all=new Set();
  for(const name of ['xr hide','rooms','joined','greybox','props','night things']){
    const parent=scene.getObjectByName(name),meshes=[];
    parent?.traverse(o=>{
      if(!o.isMesh)return;
      if(all.has(o))return;
      all.add(o);meshes.push(o);initial.set(o,o.layers.mask);
    });
    objects[name]={parent,meshes};counts[name]=meshes.length;
  }
  const shell=objects['xr hide'].parent;
  check(shell?.isMesh&&shell.visible&&shell.layers.mask===1&&shell.renderOrder===997&&
    counts.rooms>0&&counts['night things']>0,'missing scenery or opening '+JSON.stringify(counts));
  const walls=['rooms','joined','greybox','props'],loose=['night things'],pane=['xr hide'];
  const sets={shell:pane,scenery:[...walls,...loose],both:[...pane,...walls,...loose],loose,structure:walls};
  const audit=s.audit={counts,pairs:[],shell:shell.matrixWorld.toArray()};
  const same=()=>JSON.stringify(s.rig)===JSON.stringify(shapes())&&
    JSON.stringify(shell.matrixWorld.toArray())===JSON.stringify(audit.shell)&&shell.visible&&actor.visible;
  for(const key of pairs){
    const undo=[],list=sets[key].flatMap(k=>objects[k].meshes);
    const untouched=()=>list.every(m=>(m.layers.mask>>>0)===2**31)&&same();
    try{
      for(const name of sets[key])mask(objects[name].parent,undo);
      check(untouched(),'mask failed '+key);
      await take(key);check(untouched(),'mask lost '+key);
      await take(key+'Enemy');check(untouched(),'mask lost on second read '+key);
    }finally{for(const restore of undo.reverse())restore();}
    check(same()&&[...initial].every(([m,v])=>m.layers.mask===v),'layers not restored '+key);
    audit.pairs.push([key,list.length]);
  }
}

export function schedule(mode,options={}){
  const p=original(mode,options),points=(samples[mode]??[]).filter(k=>p.marks.includes(k));
  return isolateAt(p,points);
}
// R658 reuses the same five tests at the H4 opening, after both live
// eyes have been saved. Keep the earlier H21 recordings byte-identical.
export function isolateAt(p,points){
  if(!points.length)return p;
  const isolateSource=p.watchSheets?isolate.toString()
    .replace('r.hide.i===20','r.hide.i===3').replace('clear H21 pose','clear H4 pose'):isolate.toString();
  let code=p.code;
  const insert=(key,value)=>{
    eq(code.split(key).length,2,key);
    code=code.replace(key,()=>value+'\n    '+key);
  };
  insert("await take('again');",`
    if(${JSON.stringify(points)}.includes(step)){
      await (${isolateSource})(${JSON.stringify(pairs)},scene,s,r,actor,check,shapes,take,mask);
    }`);
  insert("save(mode,f,p,counter.read());",`
    if(${JSON.stringify(points)}.includes(step)){
      const pose=v=>JSON.stringify([v.head,v.rig,v.hide,v.veil,v.game.x,v.game.z,v.game.yaw,v.game.pitch]);
      check(pose(f.state)===pose(live.state)&&pose(p.state)===pose(live.state),'held pose moved '+mode);
    }`);
  insert("check(stamp===JSON.stringify(G.night()),'night changed');",`
    if(s.audit)check(frames[1].copy==='live'&&frames.at(-1).copy==='live'&&
      JSON.stringify(s.head)===JSON.stringify(X.headIn(2,eye,eye).map(ranges)),'live did not return '+step);`);
  assert(code.indexOf("save('live',live,probe,r.draws);")<code.indexOf('async function isolate('));
  new Function('return '+code);
  return {...p,code,program:sha(code),study:{points,extra}};
}
export const managed=m=>schedule(m,{eye:640,letters:true});
export function plans(){
  const old=before(),cases={};eq(sha(JSON.stringify(old)+'\n'),history);
  for(const m of order){
    const p=managed(m),{code,program,query,eye,marks,commands,rows,last,caught}=p;
    const keep=old.cases[m];
    const candidate=cases[m]={query,eye,commands,code,program,marks,packets:rows.length,last,caught};
    eq({...candidate,code:keep.code,program:keep.program},keep);
    eq([program,commands,program===keep.program],[sha(code),hash(rows),!samples[m]]);
    if(samples[m])eq(p.study.points,samples[m]);
  }
  return {...old,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const p=plans(),sum=arr=>arr.reduce((a,v)=>a+v.length,0);
  for(const m of order)console.log('Replayed inputs',m,p.cases[m].commands,samples[m]??[]);
  console.log('Programs',sha(JSON.stringify(p)+'\n'),order.length,sum(order.map(m=>p.cases[m].marks)),
    sum(Object.values(samples)),sum(Object.values(samples))*extra.length);
}
