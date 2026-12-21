// R500. Real body, night and rule cadence; synthetic hand beam only.
// Complete the previous session without altering its duration or forcing
// a catch. This is not a title-screen recording or a headset observation.
// node tools/lib/restart-beam.mjs original|clean
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {isDeepStrictEqual as same} from 'node:util';
import {world,hz,per,nav,map,rules,hash} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {blankIntent} from '../../src/game/input.js';
import {openSession} from '../../src/game/session.js';
import {createSim} from '../../src/sim/night.js';

const [mode,...extra]=process.argv.slice(2),eq=assert.deepEqual;
eq(extra,[]);assert(['original','clean'].includes(mode));
const {seed}=JSON.parse(readFileSync('tools/lib/dock-throw-inputs.json'));
const free=new Uint8Array(readFileSync('data/free.u8'));
const hand=dir=>({dir,from:[map.start.x,rules.hand.eye-.3,map.start.y]});
const blue=hand([1,0,0]),red=hand([-1,0,0]),next=hand([0,0,-1]);
function setup(){
  const body=makeBody({map,nav,sight:world.sight,rules,free});
  const sim=createSim(world);
  function run(seed,beam,flashlight=true){
    const intent={...blankIntent(),beam,flashlight};
    const source={read:()=>intent};
    return openSession({sim,nav,map,rules,seed,body,source});
  }
  return {run,torch:()=>structuredClone(body.view(0,0).torch)};
}
function first(game,beam){
  const s=game.run((seed+1)>>>0,beam),zero=game.torch();
  eq(s.inputs,[]);s.step();
  const one=game.torch();
  for(let j=0;j<2*per;j++)s.step();
  eq(s.inputs.length,3);
  return {zero,one,commands:s.inputs,story:s.story};
}
const proof=[];
for(const [name,beam,on] of [['keyboard',null,true],['right',blue,true],['left',red,true],['unlit',red,false]]){
  for(const follow of [null,next]){
    const fresh=first(setup(),follow);
    const test=setup(),end=test.run(seed,beam,on);
    let steps=0;
    while(!end.over&&steps<rules.night*hz+per){end.step();steps++;}
    assert(end.over);
    const last=test.torch(),result=end.state().result;
    const repeat=first(test,follow);
    const before=fresh.commands[0],after=repeat.commands[0];
    const diff=[...new Set([...Object.keys(before),...Object.keys(after)])].filter(k=>!same(before[k],after[k])).sort();
    const stale=!!beam&&mode==='original';
    eq(diff,stale?['fh','ftall','fup','fx','fy']:[]);
    eq(repeat.zero,stale?{...last,on:true}:fresh.zero);
    eq([repeat.one,repeat.commands.slice(1),repeat.story],[fresh.one,fresh.commands.slice(1),fresh.story]);
    if(stale)eq([after.fx,after.fh,after.flash],[beam.dir[0],beam.from[1],true]);
    proof.push({name,to:follow?'hand':'keyboard',ended:[steps,result.endT,result.reason,result.caughtBy],
      priorLight:last.on,zero:last.pos&&same(last.pos,repeat.zero.pos)?'old position':'fresh',
      start:[before.fx,after.fx],changed:diff,tail:hash(repeat.commands.slice(1))});
  }
}
console.log('Second session',JSON.stringify({mode,seed,per,hz,proof,signature:hash(proof)}));
