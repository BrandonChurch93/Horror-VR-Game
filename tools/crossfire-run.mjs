// R809 · T9. One take starts at the title. No saved positions, actor
// instructions, camera overrides or altered night rules. This is a
// controller and geometry test, not a browser or a headset recording.
// node --max-old-space-size=3900 tools/crossfire-run.mjs shoulder hush
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {PerspectiveCamera,Scene,MathUtils} from 'three';
import {Clock} from '../src/core/time.js';
import {XR} from '../src/xr/numbers.js';
import {hash,hz,per,nav,map,rules} from './lib/listener-walk.mjs';
import {base,setup,free,museum} from './lib/crosshand-game.mjs';
import {fixtures,seal} from './lib/dialtone-room.mjs';
import {plan,samples,trolleyAt,neighbours} from './lib/between-two.mjs';
import {runBetween,markPackets} from './lib/trolley-pass-play.mjs';
import {borrow} from './lib/knuckle-front.mjs';
export {fixtures};

const eq=assert.deepStrictEqual,clean=a=>JSON.parse(JSON.stringify(a));
const {tail,metal}=await borrow('matins-room','0b5681dad514dc0c1ac65c621735515304d1b63bba84c7ce2cbc780689840c8a','tail,metal');
const seed=425;
const prefix='84890a48c2fad42033d04a0f9918fef8be20bb55e64ea35b0d3fe0055402a1a2';
export const lanes={west:17086,late:17116,dark:17146,shoulder:17086};
const patterns={four:null,five:null,hush:'wws',heel:'wsw',soft:'sss'};
export const cases=[...Object.keys(lanes),...Object.keys(patterns).flatMap(x=>[x,x+'-open'])];
const order=marks=>[...new Set(marks)].sort((a,b)=>a-b);

// Only the last THREE forward samples change. Neither the turn, the
// fall to a crouch nor the reach is retimed. The short pulse in hush
// and heel is a timing control, not instructions to a human player.
function foot(p,pattern){
  const q=markPackets(p,[16769,16770,16771]),i=q.timeline.findIndex(x=>x.label==='stand');
  eq(q.timeline.slice(i-2,i+1).map(x=>x.k),q.marks);
  for(const [j,pulse] of Array.from(pattern).entries()){
    const r=q.rows[i-2+j];
    eq([r.n,r.left.axes.slice(2)],[1,[0,-1]]);
    r.left=structuredClone(r.left);
    r.left.axes[3]=pulse==='w'?-1:-.5;
  }
  eq([XR.stick.walkAt,rules.player.walk,rules.player.sneak],[.7,2,1]);
  return {...q,commands:hash(q.rows)};
}
export function take(key){
  assert(cases.includes(key),key);
  const [name,open]=key.split('-'),lane=Object.hasOwn(lanes,name);
  const offset=lane?null:name==='four'?4:5,grip=!lane&&!open;
  const orig=lane?plan(name):trolleyAt(offset,grip);
  const src=lane?samples(name):neighbours(offset,grip);
  eq(src.original,orig.commands);
  const pattern=patterns[name]??null;
  const raw=pattern?foot(orig,pattern):orig;
  const hit=lane?lanes[name]:name==='five'||name==='heel'?16936:null;
  const who=hit===null?null:lane&&name!=='late'?'lamp':'listener';
  const end=hit??18600;
  // Historical sample boundaries are NOT authoritative catch times.
  // Keep the old first hidden display. Emitting a display at the rule
  // transition instead would turn the installed rig early.
  const marks=order([...src.marks,...(lane?
    [16831,16851,16906,16923,16951,16959,17031,17071,17085,17131,hit-15,hit-6,hit-1,hit]:
    [16769,16770,16771,16786,16844,16845,16846,16920,16935,16936,16948,16961,16981,
      17011,17041,17101,17206,17221,17236,17251,17266,17536,18600])].filter(k=>k<=end));
  const p=markPackets(raw,marks);
  eq([p.seed,p.cover,p.hand,p.query.xrlight,hz,per,hash(p.rows.slice(0,254))],
     [seed,'H9','left','right',60,15,prefix]);
  if(!lane)assert(!p.timeline.some(q=>q.k>16920&&q.k<p.labels.inside));
  if(hit)eq(marks.slice(-2),[hit-1,hit]);
  return {...p,key,name,grip,offset,pattern,hit,who,end,raw,src,anchor:orig.commands};
}

// Reconstruct the independent rules observer's schema; important that
// the event goes against the PREVIOUS body step. The camera observes
// its consequences one step later. The actor's rule position and the
// foot of the smoothed, posed mesh are not interchangeable.
function beat(b,h,sounds,told,{night:n,inputs}){
  const {P}=n,actors=n.C.map(c=>{
    const at=n.posOf(c);
    return {id:c.id,awake:c.awake,mode:c.mode,at,node:c.node,sees:c.sees,knows:c.knowsHide,
      heard:c.heardAt,heardHide:c.heardHide,fromCover:Math.hypot(at[0]-h.x,at[1]-h.z),path:c.dP,direct:c.eP};
  });
  return clean({step:b.steps,rule:n.step,t:n.t,phase:b.phase,guard:[b.x,b.z],
    hidden:P.hidden,entering:P.entering,actors,events:told,sounds,input:inputs.at(-1),
    open:n.hideOpen[h.i],noise:n.sounds,guardNode:P.node});
}
const step=(b,use)=>[b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,use];
export const mark=({phase,k,age})=>phase==='night'?String(k):phase==='caught'?'c'+age:phase==='dawn'?'d'+age:'t'+age;
// R810. Mounted parts are shared by the two independent drivers.
// Return the reference driver's parts even when an assertion fails:
// otherwise a second night can start with an already lifted lever.
function reference(api,plan){
  let things;
  try{return runBetween({...api,buildThings:o=>things=api.buildThings(o)},plan);}
  finally{things?.leaveTo(null);}
}
export async function play({stock:{lib,device,pool}},p,watch,route=null){
  eq(hash(pool.assets),route?.seal??seal);
  eq(p.commands,hash(p.rows));
  // R810. The last grip reads the lever's previous *display* pose.
  // For an instrumented route compare that cadence to the original
  // separately, then compare every installed step to its exact peer.
  const plain=reference(lib.api,p.raw);
  const ref=route?reference(lib.api,p):plain;
  if(route)route.compare(plain,ref);
  const {summary:a}=ref;
  eq([a.steps,a.result?.caughtBy??null,a.calls],[p.end,p.who,Math.ceil(p.end/per)]);
  if(!route&&!p.pattern){
    const sampled=reference(lib.api,p.src);
    eq([sampled.summary.body,sampled.summary.rules],[a.body,a.rules]);
  }
  const scene=new Scene(),camera=new PerspectiveCamera(90,1,.05,140),clock=new Clock();
  const {d,navigator,cameras,sample}=device(camera),{room,props}=pool;
  scene.add(camera,room.group,props.group,props.copies);
  const host=setup({navigator,location:{search:'?'+new URLSearchParams(p.query)},
    window:{__headset:true,localStorage:{getItem:()=>null,setItem:()=>assert.fail('settings changed')}}});
  let game,vr,ctrl,torch;
  const starts=[],screens=[],seen=[],calls=[],frames=[],after=[],next=[],poses=[];
  const goal=new Set(p.marks),steps=[],beats=[],links=[];
  try{
    game=await museum(lib.makeGame,scene,camera,d,seed);
    const b=game.body.state,h=game.body.hides[8];
    eq([h.code,h.i,h.node,h.x,h.z],['H9',8,2121,32.3,10.55]);
    const observed=Object.create(game,{step:{value(){
      const before=game.phase;
      game.step();
      if(before!=='night')return;
      if(starts.length===1){
        eq(b.steps,steps.length+1);
        const row=step(b,vr.source.last.use);
        eq(row,ref.steps[steps.length],p.key+' body '+b.steps);
        steps.push(row);
      }else next.push(step(b,vr.source.last.use));
    }}});
    game.onScreen(ph=>{
      screens.push([ph,b.steps]);
      if(ph==='night')starts.push([game.session.seed,b.steps,b.x,b.z]);
    });
    game.onSounds((sounds,told,s)=>{
      if(starts.length!==1)return;
      const q=beat(b,h,sounds,told,s);
      eq(q,ref.beats[beats.length],p.key+' rule '+q.t);
      beats.push(q);
      // The public beat records the post-move distance, not the two
      // incomplete edges needed to reconstruct pre-move hearing.
      if(route?q.t<route.from:!p.opts.hide||q.t<278.75||q.t>292.25)return;
      const {P,F,C}=s.night,c=C[2];
      links.push(clean({t:q.t,node:c.node,at:q.actors[2].at,goal:c.tgt??null,budget:c.budget,
        grace:c.graceUntil,mask:!!F.mask,pa:!!F.pa,guard:[P.node,P.hx,P.hy,P.hop],
        ...(route?route.observe(s.night):{})}));
    });
    vr=lib.installXR({game:observed,renderer:d,scene,camera,clock,tier:()=>p.query.tier,free,grid:nav,
      applyView:v=>{torch={...v.torch};}});
    ctrl=window.__gameXR;
    assert(await ctrl.enter());await vr.hands.load();
    eq([vr.hands.state.gloves,host.used],['on',[base+'nav.json',base+'sight.u8',base+'sight.u8']]);
    let total=0,session,last;
    async function frame(row,age=0){
      const {n}=row;
      assert(Number.isInteger(n)&&n>=0&&n<=hz);
      sample(row);ctrl.hold(true,n||1);
      const ready=ctrl.after(n);assert(vr.frame(n/hz));const state=await ready;
      total+=n;
      const {phase}=game,k=b.steps,w=state.way;
      eq([state.step,state.counts.steps,state.phase,state.views,state.source,state.presenting],
         [total,total,phase,2,'VR sticks and hands',true]);
      if(starts.length!==1){
        if(starts.length===2)route?.restart?.({game,scene,k,row,age,state,next});
        return;
      }
      session??=game.session;assert(session===game.session);
      if(w.pulses!==calls.length){
        eq(w.pulses,calls.length+1);calls.push([k,w.last.code,w.last.mode]);
      }
      if(phase==='night'){
        if(state.hide.on)eq([b.phase,state.hide.i,state.hide.aimed,state.hide.look],
          ['hidden',8,true,MathUtils.radToDeg(Math.atan2(h.x-h.lx,h.z-h.lz))]);
        if(k>=p.labels.go){
          eq([state.settings.light,b.tablet],['right',route?route.tablet(k):false]);
          poses.push([k,hash(cameras.map(c=>c.matrixWorld.elements)),...game.creatures.rigs.slice(1)
            .map(r=>r.root.position.toArray())]);
        }
      }else if(phase==='caught'){
        const c=game.caught();
        eq([state.catch.steps,c.who,c.black,state.hide.on],[age,p.who,age>=85,false]);
        if(c.black)eq([state.veil.dark,state.catch.aim],[1,null]);
        after.push([age,state.veil.dark,state.veil.cut,c.beam]);
      }else if(phase==='dawn'){
        // R811. Check the ten *instances*, not just the invisible
        // pivot. The loss at six is not a catch and has no lunge.
        assert(p.dawn&&!p.hit);
        const win=game.nights[0].win,span=rules.stage.dawn.doors*hz;
        const words=age<=span*.35?'':win?'6 AM. The chain drops from the front doors.':
          '6 AM. The doors stay chained: something is still broken.';
        eq([game.screens.text().words,state.words.screenLines,state.hide.on,game.caught()],
           [words,words?[words]:[],false,null]);
        after.push(metal(scene,age,win));
      }else{
        eq(phase,'title');
        const line=game.nights[0].line;
        eq([game.screens.text().last,state.words.screenLines[1]],[line,line]);
      }
      if(!age&&goal.delete(k))seen.push(k);
      frames.push([k,n,age,phase,b.phase,state.hide.on,state.veil.dark,w.pulses,state.words.prompt]);
      if(k>=p.labels.go)watch?.({p,k,phase,age,scene,cameras,game,b,row,vr,state,torch});
    }
    for(const [j,row] of p.rows.entries()){
      await frame(row);
      eq(b.steps,p.timeline[j].k);
      if(game.phase==='caught'||game.phase==='dawn'){last=row;break;}
    }
    eq([seen,goal.size,!!last,b.steps,steps.length,beats.length],[p.marks,0,!!(p.hit||p.dawn),p.end,p.end,a.calls]);
    eq([hash(steps),hash(beats),session.night.done?session.night.result:null],[a.body,a.rules,a.result]);
    eq(calls,route?.calls??(p.grip?[[p.labels.take,'H9','in']]:[]));
    const report=clean(game.nights[0]??null),result=clean(session.night.result??null);
    const first=hash(session.state()),input=hash(session.inputs);
    if(p.dawn){
      eq([game.phase,report.win,report.reason,report.jobsFixed],['dawn',result.win,result.reason,result.jobsFixed]);
      const end=tail(last,'dawn');
      for(const [i,row] of end.rows.entries())await frame(row,end.ages[i]);
      eq([game.phase,game.nights.length,next.length,b.phase,b.hidden],['night',1,per,'free',-1]);
      eq(screens,[['title',0],['night',0],['dawn',p.end],['title',p.end],['night',0]]);
      eq(after.map(r=>r[0]),[0,...end.ages.filter(t=>t<390)]);
      eq(frames.filter(r=>r[3]==='title').map(r=>r[2]),[390,450]);
      metal(scene,0,false);
    }else if(last){
      const end=tail(last,'caught');
      for(const [i,row] of end.rows.entries())await frame(row,end.ages[i]);
      eq([report.caughtBy,report.win,game.phase,game.nights.length,next.length,b.phase,b.hidden],
         [p.who,false,'night',1,per,'free',-1]);
      eq(screens,[['title',0],['night',0],['caught',p.hit],['title',p.hit],['night',0]]);
      eq(after.map(r=>r[0]),Array.from({length:180},(_,i)=>i));
    }else{
      const hidden=route?route.hidden:p.grip;
      eq([game.phase,game.nights.length,session.over,b.phase,b.hidden],['night',0,false,
        hidden?'hidden':'free',hidden?8:-1]);
      eq(screens,[['title',0],['night',0]]);
    }
    eq(starts,(last?[seed,seed+1]:[seed]).map(n=>[n,0,map.start.x,map.start.y]));
    const state=hash(game.session.state());
    assert(await ctrl.leave());assert(await ctrl.leave());
    eq([game.source.name,camera.parent===scene,vr.session.presenting,hash(game.session.state()),p.commands],
       ['keyboard and mouse',true,false,state,hash(p.rows)]);
    const proof={key:p.key,anchor:p.anchor,raw:p.raw.commands,controls:p.commands,first,input,
      body:a.body,rules:a.rules,steps:a.steps,beats:a.calls,calls,screens,starts,frames:hash(frames),
      poses:hash(poses),tail:hash(after),next:hash(next),end:state,report};
    return {ref,proof,frames,after,result,poses,links};
  }finally{
    try{if(vr?.session.presenting)await ctrl.leave();game?.things.leaveTo(null);}
    finally{scene.remove(room.group,props.group,props.copies);host.restore();}
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await fixtures(),keys=process.argv.slice(2);assert(keys.length);
  for(const key of keys){
    const p=take(key),r=await play(f,p,c=>{
      if(c.phase==='night'&&c.k===p.labels.inside)console.log('Shell',key,JSON.stringify(c.state.hide));
    });
    console.log('Night',key,hash(r.proof),JSON.stringify([r.proof.report?.line,r.ref.summary.changes,
      r.after.slice(0,2),r.frames.filter(([k,n,a])=>a===0&&[16935,16936,16948].includes(k))]));
  }
}
