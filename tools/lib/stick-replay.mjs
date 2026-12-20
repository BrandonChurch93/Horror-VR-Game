// R477. Feed the live pad readings back through the checked source
// module, with no running game or renderer. A second, synthetic pass
// removes the gamepad but keeps its input source. Check unrelated
// movement and button combinations separately, without a renderer.
// Never use any of these in place of the paired in-game visits.
// node tools/lib/stick-replay.mjs ORIGINAL PREFIX REPORT [TRIAL COMMIT]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {local,receipt} from './inset-saved.mjs';
import {heldReturn} from './comfort-release.mjs';
import {digest} from './locker-night.mjs';
import {hands,near} from './stick-read.mjs';
import {clicks} from './stick-check.mjs';
import {audit} from './stick-audit.mjs';

const [original,prefix,file,trial,id,...rest]=process.argv.slice(2);
const eq=assert.deepEqual;
assert(!rest.length&&!!trial===!!id);
local(original,prefix,file);
const {report,visits}=await audit(original,prefix,true);
receipt('read',file,report,'R477 SHA-256');

// Use a reviewed, isolated checkout. No import rewriting, module
// patch, clock, network, working-branch import or private pad data.
async function modules(dir,commit){
  local(dir);assert(/^[a-f0-9]{40}$/.test(commit));
  const git=(...a)=>execFileSync('git',a,{cwd:dir,encoding:'utf8'}).trim();
  eq(git('rev-parse','HEAD'),commit);
  const load=async path=>{
    const p=resolve(dir,path);
    eq(realpathSync(p),p);
    eq(git('hash-object',path),git('rev-parse',commit+':'+path));
    return import(pathToFileURL(p).href);
  };
  eq(git('rev-parse',commit+':src/xr/numbers.js'),git('rev-parse',heldReturn.game+':src/xr/numbers.js'));
  const {readOptions}=await load('src/xr/numbers.js');
  const {makeInput}=await load('src/xr/input.js');
  return {makeInput,readOptions};
}

const pose=hand=>({transform:{
  position:{x:hand==='left'?-.18:.18,y:report.cfg.eye-.29,z:-.38},
  orientation:{x:0,y:0,z:0,w:1}
}});
function controller(handedness,sample){
  const item={handedness,targetRaySpace:handedness,gripSpace:handedness,gamepad:null};
  if(sample){
    const [trigger,stick,down,x,y]=sample;
    const buttons=Array.from({length:6},()=>({value:0,pressed:false}));
    buttons[0]={value:trigger,pressed:!!trigger};
    buttons[3]={value:stick,pressed:down};
    item.gamepad={axes:[0,0,x,y],buttons};
  }
  return item;
}

// Positive controls are identical for the fault witness and a repair.
// No rules or body here: this tests the command, not the player's speed.
function preserved(api,light,missingPad){
  api.readOptions('xrlight='+light+'&xrturn=smooth');
  const input=api.makeInput(),frame={getPose:pose},out=[];
  const read=(name,which,y,click,low,pace,{turn=0,tune=false}={})=>{
    const sources=[];
    for(const hand of hands){
      const down=click===hand,missing=hand===which;
      const axes=hand==='left'?[0,-y]:[turn,0];
      const s=controller(hand,missing?null:[0,+down,down,...axes]);
      if(tune&&hand===light){
        for(const i of [4,5])s.gamepad.buttons[i]={pressed:true,value:1};
      }
      if(!missing||missingPad)sources.push(s);
    }
    const v=input.read({inputSources:sources},frame,{},0);
    const got=[v.move.y,v.turn,v.crouch,v.pace,v.tune,v.tablet,v.flashlight];
    eq(got,[y,turn,low,pace,tune,false,true],name);
    out.push([name,...got]);
  };
  input.reset();
  read('neutral',null,0,null,false,'still');
  read('left click alone','right',1,'left',false,'run');
  read('right back up',null,1,'left',false,'run');
  input.away();input.away();
  read('existing run through pause',null,1,'left',false,'run');
  read('button up, tilt continues',null,1,null,false,'run',{turn:.75});
  read('centred',null,0,null,false,'still');
  read('right click alone','left',0,'right',true,'still',{turn:-.5});
  read('left back at half tilt',null,.5,'right',true,'sneak');
  input.away();
  read('crouch through pause',null,.5,'right',true,'sneak');
  read('one sample up',null,0,null,true,'still');
  read('stand again',null,0,'right',false,'still');
  read('tuning chord',null,0,null,false,'still',{tune:true});
  read('chord held',null,0,null,false,'still',{tune:true});
  read('chord up',null,0,null,false,'still');
  return {controls:out.length,controlTrace:digest(out)};
}

function replay(api,light,missingPad,control){
  const {a}=visits[light],p=clicks(a.frames),cfg=api.readOptions('xrlight='+light);
  eq(cfg.hands.light,light);
  const input=api.makeInput(),w=input.wish,trace=[],incorrect={crouch:[],pace:[]};
  input.reset();
  let low=false,running=false,tilt=0;
  for(const [i,f] of a.frames.entries()){
    const {tag}=f;
    if(f.visibility.resting)input.away();
    else{
      const sources=(missingPad?hands:f.sources).map(h=>controller(h,f.pads[h]));
      const frame={getPose:h=>f.masked&&h===a.actions[i].side?null:pose(h)};
      input.read({inputSources:sources},frame,{},a.actions[i].n/report.cfg.hz);
      if(tag==='start'){assert(w.trigger);input.stale();}
      // This route only uses neutral, half and full tilt. A full loss
      // centres movement; menu pictures make no steps and no reads.
      tilt=-(f.pads.left?.[4]??0);
      if(!tilt)running=false;
      if(tilt&&p.left.fresh.includes(tag))running=true;
      if(p.right.fresh.includes(tag))low=!low;
    }
    const pace=!tilt?'still':running?'run':Math.abs(tilt)>=cfg.stick.walkAt?'walk':'sneak';
    const other=['turn','grab','tablet','use','flashlight'];
    eq(other.map(k=>w[k]),other.map(k=>f.wish[k]),tag+' unrelated inputs');
    eq(Object.values(w.hands).filter(Boolean).length,f.wish.hands,tag+' hands');
    near(w.move.y,tilt,tag+' tilt');near(w.move.x,0,tag+' lateral');
    const actual=[w.crouch,w.pace];
    if(control)eq(actual,[f.wish.crouch,f.wish.pace],tag+' original reproduction');
    else eq(actual,[low,pace],tag+' deliberate clicks only');
    if(w.crouch!==low)incorrect.crouch.push(tag);
    if(w.pace!==pace)incorrect.pace.push(tag);
    trace.push([tag,...actual,w.move.x,w.move.y]);
  }
  if(control){
    assert(incorrect.crouch.includes('kneel-gone-back')&&incorrect.crouch.includes('late-held'));
    assert(incorrect.pace.includes('run-gone-back')&&incorrect.pace.includes('active-held'));
  }
  return {frames:trace.length,trace:digest(trace),incorrect};
}

async function check(dir,commit,control){
  const api=await modules(dir,commit);
  let first;
  for(const light of hands)for(const missing of [false,true]){
    const test={...replay(api,light,missing,control),...preserved(api,light,missing)};
    if(first)eq(test,first);else first=test;
    console.log(commit,light,missing?'synthetic null gamepad':'recorded sources',test.frames,test.trace);
  }
  console.log('Separate synthetic controls per variant:',first.controls,first.controlTrace);
  console.log('Non-deliberate differences by display:',JSON.stringify(first.incorrect));
  console.log(control?'ORIGINAL REPRODUCED, NOT A PASS':'INPUT REPLAY PASS, NOT A GAME VISIT');
}
await check(original,heldReturn.game,true);
if(trial){
  assert.notEqual(id,heldReturn.game);
  await check(trial,id,false);
}
