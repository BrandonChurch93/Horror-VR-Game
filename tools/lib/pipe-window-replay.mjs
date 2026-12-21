// Independent replay of the physical keys and integer mouse deltas in
// Node, using the shipped input parser. These listeners and the minimal
// DOM below exist only here, never in the compiled game or in a browser.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {makeKeyboardMouse} from '../../src/game/input.js';
import {createSim} from '../../src/sim/night.js';
import {BODY_HZ as hz,BODY_PER_RULE as period} from '../../src/core/time.js';
import {loadWorld} from './world-node.mjs';
import {room,crossing} from './first-repair-plan.mjs';
import {digest} from './locker-night.mjs';
import {planFor,schedule} from './pipe-window-live.mjs';

export const rules=JSON.parse(read('config/rules.json')),map=JSON.parse(read('data/map.json'));
const eq=assert.deepEqual;
const world=loadWorld(resolve('data'),{losTable:false,keep:1500}),{nav,sight}=world;
const free=new Uint8Array(read('data/free.u8'));
export function replay(plan,observeSound){
  const {seed}=plan,grid=schedule(plan);
  const body=makeBody({nav,sight,map,rules,free}),b=body.state;
  const hooks={},canvas={requestPointerLock(){},addEventListener(){}};
  assert(!('document' in globalThis)&&!('addEventListener' in globalThis));
  try{
    globalThis.document={pointerLockElement:canvas,addEventListener(){},exitPointerLock(){}};
    globalThis.addEventListener=(name,f)=>(hooks[name]??=[]).push(f);
    const source=makeKeyboardMouse(canvas,{offer:()=>-1,hide:{spots:body.hides,
      turn:()=>rules.stage.hide.turn!==false,lightOff:()=>rules.stage.hide.lightOff!==false,
      seconds:()=>rules.player.hideEnter}});
    const s=openSession({sim:createSim(world),nav,map,rules,body,source,seed}),n=s.night;
    const h=body.hides.find(h=>h.code==='H15');
    eq([n.hideOpen[h.i],b.steps,room(map,b.x,b.z)],[1,0,'office']);
    const poses=[],beats=[],events=[],doors=[],samples=[],inputs=[],changes=[],uses=[];
    let metres=0;
    const snap=()=>({body:b.steps,t:n.t,pose:[b.x,b.z,b.yaw,b.pitch,b.eye],bodyPhase:b.phase,
      pace:b.pace,torch:b.torch,hidden:b.hidden,bodyPrompt:b.prompt,focus:b.focus?.o?.code});
    s.onStep((sounds,told)=>{
      const c=n.C.find(q=>q.id==='listener');
      const cues=sounds.filter(q=>!['breath','heartbeat','creature','fault'].includes(q.what));
      beats.push({id:beats.length+1,k:b.steps,t:n.t,pose:[b.x,b.z,b.yaw,b.pitch],pace:b.pace,phase:b.phase,
        held:b.hidden,hidden:n.P.hidden,entering:n.P.entering,fixing:n.P.fixing,work:n.jobs.map(j=>[j.code,j.prog,j.fixedAt]),
        listener:{awake:c.awake,mode:c.mode,far:c.dP,at:n.posOf(c),heard:c.heardAt},told,cues});
      events.push(...told.map(e=>({k:b.steps,t:n.t,...e})));
      // The small browser ledger intentionally omits repetitive cues.
      // An optional, separate, silent witness gets the complete list and
      // listener and door states as they stood on this exact rules tick.
      if(observeSound){
        const {player,lit,effects,doors,phase}=s.state();
        observeSound(structuredClone({sounds,id:beats.length,t:n.t,listener:{x:b.x,z:b.z,yaw:b.yaw},
          state:{player,lit,effects,doors,phase}}));
      }
    });
    let last;
    const send=(k,type,value)=>{
      inputs.push([k,type,value]);
      if(s.over){assert(type==='keyup');return;}
      const e=type==='mousemove'?{movementX:value[0],movementY:value[1],buttons:0}:
        {code:value,repeat:false,preventDefault(){}};
      if(type==='keydown'&&value==='KeyE')uses.push({k,...snap()});
      hooks[type].forEach(f=>f(e));
    };
    for(const {k,tag,events:commands} of grid){
      while(!s.over&&b.steps<k){
        const before=[b.x,b.z],was=b.phase,step=b.steps;
        s.step();eq(b.steps,step+1);
        const q=snap();
        poses.push(q);
        if(!last||last.bodyPhase!==q.bodyPhase||last.pace!==q.pace||last.focus!==q.focus||
          last.torch!==q.torch||last.bodyPrompt!==q.bodyPrompt)changes.push(q);
        last=q;
        if(was==='free'&&b.phase==='free'){
          const after=[b.x,b.z],d=Math.hypot(b.x-before[0],b.z-before[1]);
          assert(d<=rules.player.run/hz+1e-8&&body.ok(...after),'invalid free movement '+step);
          if(d){
            metres+=d;
            const door=crossing(map,before,after,rules.hand.body);
            if(door)doors.push({step:b.steps,...door});
          }
        }
      }
      if(k)samples.push({k,tag,...snap()});
      for(const [op,value] of commands){
        if(op==='move')send(k,'mousemove',value);
        else {
          if(op!=='up')send(k,'keydown',value);
          if(op!=='down')send(k,'keyup',value);
        }
      }
    }
    eq(beats.length,Math.ceil(b.steps/period));
    const finish=s.state();
    return {inputs,poses,beats,events,doors,metres,uses,changes,samples,finish,
      hashes:{inputs:digest(inputs),poses:digest(poses),beats:digest(beats)}};
  }finally{delete globalThis.addEventListener;delete globalThis.document;}
}

export function reading(r){
  const first=(what,who='listener')=>r.beats.find(row=>row.cues.some(q=>q.what===what&&
    (what==='music'?q.near.some(c=>c.who===who):q.who===who)))?.t??null;
  const {finish:f}=r;
  return {hashes:r.hashes,metres:r.metres,through:r.poses.length,doors:r.doors.map(q=>q.door),
    event:r.events.map(q=>[q.t,q.type,q.who]),music:first('music'),sting:first('sting'),
    use:r.uses.map(q=>[q.k,q.t,q.bodyPrompt,q.focus]),hidden:r.beats.find(q=>q.hidden>=0)?.t??null,
    phase:r.poses.at(-1).bodyPhase,fixed:f.faults[0]?.fixedAt,water:f.effects.water,over:f.over,
    t:f.t,why:f.result?.reason,caught:f.result?.caughtBy};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const arg of process.argv.slice(2)){
    const plan=planFor(arg);
    const r=replay(plan);console.log(plan.name,JSON.stringify(reading(r)));
  }
}
