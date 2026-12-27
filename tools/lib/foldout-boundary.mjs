// R768. Two falsification controls, independent of the original hit/miss
// pair: walk one notch deeper but STOP at the circle, and sneak through
// the original knock lane. Do not alter any body, sound or actor rule.
// node tools/lib/foldout-boundary.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {prepare,run} from './tins-route.mjs';
import {hash,per,nav,rules} from './listener-walk.mjs';
import {route,seed,rel} from './foldout-input.mjs';
import {foldout,spring,width} from './foldout-object.mjs';
import {probe} from './foldout-clearance.mjs';
import {mm} from './pamphlet-clearance.mjs';
const eq=assert.deepStrictEqual;
export function control(east,stop,hand){
  const {rows,mark}=route({key:'walk',east,hit:true,look:false},hand);
  const i=6+mark.at-63+4;
  eq([rows[i-1].left.axes[3],rows[i].n],[.44,30]);
  // Pay for an extra 1/60 s inward step out of the still wait.
  if(stop){rows[i].n--;rows.splice(i,0,structuredClone(rows[i-1]));}
  let k=0;
  const list=rows.filter((r,j)=>{
    if(j<2)return true;
    const start=k;k+=r.n;
    if(start<mark.go)return true;
    if(start>=mark.go+(stop?32:84))return false;
    eq(r.n,1);assert(!r.left.buttons[3]);
    const speed=stop?(start>=mark.go+27?0:1):.5;
    for(const i of [2,3])r.left.axes[i]*=speed;
    return true;
  });
  eq(list.slice(2).reduce((a,r)=>a+r.n,0),mark.go+(stop?32:84));
  return {rows:list,go:mark.go};
}
export async function test(pool,mesh,east,stop,hand){
  const {rows,go}=control(east,stop,hand),trace=[],home=pool.api.copyAt('N28').home;
  const run0=await run(pool,rows,{seed,hand}),state=spring(mesh,home);
  const run1=await run(pool,rows,{seed,hand,each(q){
    const z=state.each(q),{b,body}=q;
    if(b.steps<go+1)return;
    const p=probe(mesh,q,z);
    const [x,v]=rel(b.x,b.z),d=mm(Math.hypot(b.x-home.x,b.z-home.z));
    const inside=Math.hypot(b.x-home.x,b.z-home.z)<=body.makers[27].knock;
    trace.push({k:b.steps,pace:b.pace,x,z:v,d,inside,touch:p.touches,cut:p.cut,
      indent:+z.travel.toFixed(3),span:mm(z.span),age:z.age});
  }});
  eq(run1,run0);
  const cue=run1.beats.filter(b=>b.sounds.some(e=>e.what==='knocked'&&e.thing==='N28'));
  const began=trace.find(t=>t.inside),touched=trace.filter(t=>t.touch);
  assert(trace.every(t=>!t.cut.length));eq(trace.at(-1).k,run1.steps);
  eq(cue.map(c=>[c.step,...rel(...c.guard)]),stop?[[go+2*per,east?-150:150,-416.6667]]:[]);
  if(stop){
    eq([began.k,began.pace,began.indent,began.touch,began.span],[go+27,'walk',0,0,-29]);
    eq(trace.map(t=>t.pace),[...Array(27).fill('walk'),...Array(5).fill('still')]);
    const sound=trace.find(t=>t.k===cue[0].step);
    eq([sound.span,sound.touch,sound.indent,sound.age],[-29,0,0,null]);
    // Confirm the true closest distance: the outer x of a triangle
    // on the relaxed front lies inside the body's z interval.
    const face=mesh.userData.parts.find(v=>v.piece==='hem');
    const g=mesh.geometry,p=g.attributes.position,ix=g.index,r=rules.hand.body;
    const pts=new Set();let far=0;
    for(let j=0;j<ix.count;j++){
      const h=ix.getX(j),x=p.getX(h),z=p.getZ(h);
      if(h>=face.start&&h<face.end&&Math.abs(z-.001*sound.z)<=r&&Math.sign(x)===Math.sign(sound.x))
        pts.add(mm(Math.abs(x)));
      if(z<=.001*sound.z+r)far=Math.max(far,Math.abs(x));
    }
    eq([[...pts],mm(far),Math.abs(sound.x)-mm(r)-mm(far)],[[width/2],width/2,29]);
    eq([cue[0].target,cue[0].mode],[nav.noise[27].node,'hunt']);
    eq([trace.at(-2).age,trace.at(-2).touch,touched.length],[0,0,0]);
  }else{
    assert(trace.every(v=>v.pace==='sneak'&&v.age===null));
    assert(touched.length>0&&touched.every(v=>v.indent===6.667));
    eq(run1.beats.filter(b=>b.told.some(e=>e.type==='bump')),[]);
  }
  return {east,stop,hand,steps:run1.steps,first:began,cue:cue.map(c=>[c.step,c.mode,c.target]),
    pressed:touched.map(t=>t.k),last:trace.at(-1),tape:hash(rows),seal:hash(run1),path:hash(trace)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const pool=await prepare('N29',true),mesh=foldout(),all=[];
  for(const east of [false,true])for(const stop of [true,false]){
    const sides=[];
    for(const hand of ['left','right']){
      const r=await test(pool,mesh,east,stop,hand);
      console.log('Control',JSON.stringify(r));sides.push(r);all.push(r);
    }
    eq(sides[0].path,sides[1].path);
  }
  console.log('Boundary',hash(all),all.length,all.reduce((s,v)=>s+v.steps,0));
}
