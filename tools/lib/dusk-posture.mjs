// R682. Two experiments on the R586 hip correction, in memory only.
// No candidate image is inferred from a change in a triangle count.
//   node tools/lib/dusk-posture.mjs early|cross [roof]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import {buildCreatures as installed} from '../../src/creatures/standins.js';
import {engine} from './dock-throw-replay.mjs';
import {play,itinerary} from './return-xr-route.mjs';
import {map,rules,sha,hash,hz} from './listener-walk.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {stress} from './stoop-motion.mjs';
import {replay,lensAt,stride,impact} from './dusk-replay.mjs';
import {approach,coverage} from './dusk-exposure.mjs';

const eq=assert.deepStrictEqual;
const read=path=>readFileSync(path,'utf8');
const src=read('src/creatures/standins.js');
eq(sha(src),'1d25e08af23a291cf9d03cad61b9633121abf3cf8b34b97ec479a15445390811');
// Trial value, in radians. Same maximum rotation. No player pitch,
// level name, clock, distance from a scripted mark or renderer as input.
const replace='const REAR = { look: 1.13, most: 0.45 };';
eq(src.split(replace).length,2);
const early=src.replace(replace,replace.replace('1.13','0.65'));
// Trial B: as the player passes outside either shoulder, straighten up
// to intercept them. Use the rig's own arm length and shoulder spacing.
// Do not undo the existing steep-angle protection on a direct charge.
const mount='return { root, body, neck, head, arms, legs, cloth:';
const line='    const hip = r.body.position.y, torso = r.neck.position.y,';
eq(src.split(mount).length,2);eq(src.split(line).length,2);
const crossing=`    // Straighten towards the first flash as the guard crosses a shoulder.
    // Only within arm's reach. Keep the original run between the shoulders.
    const shoulder = r.arms[1].position.x, range = Math.hypot(fore, side);
    if (fore > 0 && range < r.reach && Math.abs(side) > shoulder && r.body.rotation.x < 0) {
      const ease = THREE.MathUtils.smoothstep;
      const off = ease(Math.abs(side), shoulder, 2 * shoulder);
      const close = ease(r.reach - range, 0, 2 * shoulder);
      r.body.rotation.x *= 1 - off * close * ease(fore, 0, 2 * shoulder);
    }
`;
export const cross=src.replace(mount,mount.replace('legs,','legs, reach,')).replace(line,crossing+line);
eq(sha(early),'3e5f3147d5a0c194a8f84b8529ca00016fdc91f8fd3d91107cc8b1d009246b73');
eq(sha(cross),'4ec368e9143d46f25520e1b44536fd53146d21d246331badf90807ec2952a9f3');
export async function load(code){
  const text=code.replace("from 'three'", "from '"+import.meta.resolve('three')+"'")
    .replaceAll("from '../core/","from '"+new URL('../../src/core/',import.meta.url).href);
  return (await import('data:text/javascript;base64,'+Buffer.from(text).toString('base64'))).buildCreatures;
}
const point=o=>new Vector3().setFromMatrixPosition(o.matrixWorld);
function landmarks(r){
  r.root.updateWorldMatrix(true,true);
  return [point(r.head),...[0,1].map(i=>{
    const h=r.shapes.find(s=>s.name==='hands '+i);
    return new Vector3(0,h.at[1]-h.box[1]/2,0).applyMatrix4(h.on.matrixWorld);
  })];
}
function delta(x,y){
  return x.map((v,i)=>round(v.distanceTo(y[i])));
}
const matrix=o=>o.matrixWorld.elements;
const skeleton=r=>[r.root,...r.legs].map(o=>matrix(o).slice());
const brief=eyes=>({
  front:eyes.map(e=>e.front),behind:eyes.map(e=>e.projected-e.front),
  top:eyes.map(e=>e.edge.margins[1])
});
async function dash(trial){
  const before=await replay(),after=await replay(trial);
  eq(before.trace,after.trace);eq(before.height,after.height);
  const base=approach(before),next=approach(after);
  const cases=[];
  let last;
  for(const step of [...stride,impact]){
    const k=step-impact;
    const pair=[before,after].map((m,j)=>{
      const q=m.saved.get(k),{a}=m;
      a.at(q.pose);
      const tips=landmarks(a.r),motion=last?delta(tips,last[j]):null;
      const {hip,head,pose,...inputs}=q;
      return {hips:round(a.r.body.rotation.x),tips,motion,inputs,feet:skeleton(a.r)};
    });
    const [a,b]=pair;eq(a.inputs,b.inputs);eq(a.feet,b.feet);
    const index=step-stride[0];
    cases.push({k,hips:pair.map(p=>p.hips),motion:pair.map(p=>p.motion),
      difference:delta(a.tips,b.tips),eyes:k?[base,next].map(s=>brief(s[index].eyes)):null});
    last=pair.map(p=>p.tips);
  }
  // Opening flash and the entire lunge must compare exactly, not just
  // their paths or the final reach. Includes lit and unlit poses.
  for(const [k,q] of before.saved)if(k>=0||k<stride[0]-impact)eq(after.saved.get(k),q);
  return {trace:before.trace,cases};
}

// Replay the much closer catch already protected by R586. The player
// looks up on that sprint. Hold that input exactly, even if it means
// the new test looks worse. The delayed departure must also still work.
export async function armour(mode,trial,onRush=null){
  const {api}=await engine(),p=itinerary(mode),rush=mode==='rush';
  const actors=[installed,trial].map(make=>{
    const cast=make(map,rules);
    return {cast,a:actorOf(()=>cast,0)};
  });
  const samples=[],different=[];
  let hooked=false,count=0;
  const ref=await play({...api,makeFix(o){
    const f=api.makeFix(o),{game}=o;
    return {...f,frame(opt){
      if(!hooked){
        hooked=true;
        const s=game.session,b=game.body.state,advance=s.step;
        eq(b.steps,0);
        s.step=()=>{
          advance();eq(b.steps,++count);
          const c=s.creature(0,1),eye=b.phase==='free'?[b.x,b.eye,b.z]:null;
          for(const {cast} of actors)cast.step([c],null,eye);
          const hips=actors.map(t=>t.a.r.body.rotation.x);
          if(hips[0]!==hips[1])different.push(count);
          if(rush&&onRush&&count>=32730)onRush({actors,c,b,count,s});
          if(!rush||![32726,32730].includes(count))return;
          eq([s.over?1:0,b.phase,b.pace,b.torch,c.lit], [0,'free','run',false,false]);
          const j=p.timeline.find(t=>t.k===count).i, [x,y,z]=p.rows[j].head;
          eq([x,z],[0,0]);assert(Math.abs(y-b.eye)<1e-6);
          const centre=[b.px,y,b.pz],deg=round(b.pitch*180/Math.PI);
          const views=actors.map(({a,cast})=>{
            cast.place([s.creature(0,0)]);cast.group.updateMatrixWorld(true);
            return brief([0,1].map(i=>{
              const {check,edge}=coverage(a,lensAt(centre,b.yaw,b.pitch,i));
              eq(check.summary.lost,0);
              return {...check.surface,edge};
            }));
          });
          samples.push({step:count,deg,hips:hips.map(round),views});
        };
      }
      f.frame(opt);
    }};
  }},p);
  eq(count,rush?32731:36388);eq(ref.summary.steps,count);
  eq(ref.summary.body,rush?'7ca8901f211c3a1f77aba238d4363175866c3c4af5639ce6e85143ebb0379973':
    '31bed7e197b6339f389535d532771b8358ff98f4aed21ff98dce89415db58db7');
  if(rush)eq(ref.summary.result.caughtBy,'statue');
  else eq(ref.beats.at(-1).jobs.at(-1),['J11',602.5]);
  return {mode,commands:p.commands,count,different,samples};
}

// A held beam must actually freeze an altered gait (not an unaffected rig).
function freeze(trial){
  const casts=[installed,trial].map(f=>f(map,rules));
  const one={x:0,z:0,awake:true,lit:false,mode:'chase',vx:0,vz:-rules.statue.chase};
  const state=g=>{
    const r=g.rigs[0];r.root.updateWorldMatrix(true,true);
    return [r.root,...r.shapes.map(h=>h.on)].flatMap(o=>matrix(o));
  };
  const set=(actor,eye)=>casts.forEach(g=>{g.step([actor],null,eye);g.place([actor]);});
  for(const g of casts){g.reset();g.face(0,0,-1);}
  for(let j=0;j<hz;j++)set(one,[.4,rules.hand.eye,-1.2]);
  const held=casts.map(state);
  assert.notDeepStrictEqual(...held);
  for(let j=0;j<hz;j++){
    set({...one,lit:true},[.4,rules.hand.crouch,-4]);
    eq(casts.map(state),held);
  }
  set(one,[0,rules.hand.eye,-4]);eq(...casts.map(state));
  for(const g of casts){g.reset();g.place([one]);}
  eq(...casts.map(state));
  return hz;
}

export const shoulder=()=>load(cross);

// Keep the failed trial as a negative control. Count the actual nearest
// head triangles, not the projected oval, before considering the luma.
function check(choice,test,rush,wait){
  const {cases}=test,last=cases.at(-2),flash=cases.at(-1);
  const [stock,candidate]=last.eyes;
  eq([last.k,flash.k,stock.front],[-1,0,[0,0]]);
  eq(rush.samples.map(q=>[q.step,q.views[0].front]),[[32726,[6490,6357]],[32730,[3231,3083]]]);
  eq(wait.different,[]);
  const id=hash({test,rush,wait});
  if(choice==='early'){
    eq(candidate.front,[3580,3554]);
    eq(rush.samples.at(-1).views[1].front,[1413,1360]);
    assert(flash.motion[1].every((v,i)=>v>flash.motion[0][i]));
    eq(id,'3e88b359b6215c6fafd458b1e0d25e1959c37dd10bf43193a8176889a9d4e455');
  }else{
    eq(rush.different,[]);
    for(const {views} of rush.samples)eq(views[0],views[1]);
    eq(cases.filter(c=>c.hips[0]!==c.hips[1]).map(c=>c.k),[-4,-3,-2,-1]);
    for(const {eyes:[base,next]} of cases.slice(0,-1)){
      for(const [i,v] of next.front.entries()){
        assert(v>0&&v>=base.front[i]);
        assert(next.top[i]>=base.top[i]);
      }
    }
    // Trial B still loses the top of the head. It also quickens one
    // hand on the approach. Do not misreport it as a whole-head fix.
    eq([candidate.front,candidate.behind],[[899,892],[304,302]]);
    assert(candidate.top.every(v=>v<0));
    assert(last.motion[1][2]>last.motion[0][2]);
    assert(flash.motion[1].every((v,i)=>v<flash.motion[0][i]));
    eq(id,'8d333825b544fe22b8c458ba3aae05668e92eb765ee7894fa6ae4f60005e09f7');
  }
  return id;
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [choice,...args]=process.argv.slice(2);
  assert(['early','cross'].includes(choice));
  assert(!args.length||args.length===1&&args[0]==='roof');
  const draft=choice==='early'?early:cross,trial=await load(draft);
  console.log('Drawing trial',sha(draft),'held',freeze(trial));
  if(args.length)stress(trial);
  else{
    const test=await dash(trial);
    for(const c of test.cases)console.log('Aisle',JSON.stringify(c));
    const rush=await armour('rush',trial);console.log('Sentry',JSON.stringify(rush));
    const wait=await armour('wait',trial);console.log('Control',JSON.stringify(wait));
    console.log('Posture',check(choice,test,rush,wait));
  }
}
