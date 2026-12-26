// R735. Additional input fixtures and a single XR comparison in memory.
// No build, file swap, persistent hooks or changes to the game. Each
// copy gets a distinct URL. Stock imports still resolve to stock code.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const original='47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569';
const files={
  logic:['../../src/xr/index.js',original],
  controller:['./earpiece-replay.mjs','40a81bb7d2d513f06a5792ea0a96ccf0606d66ab49702f74eaf5a2c26f720571'],
  visit:['./regrip-room.mjs','099b88f1d48f8b255a1d9acb33fcf78d44b21d94bd041833e8c1a849f6550f26']
};
function source(key){
  const [path,id]=files[key],url=new URL(path,import.meta.url),code=read(url,'utf8');
  eq(sha(code),id);return code;
}
function change(code,a,b){
  eq(code.split(a).length,2,a);return code.replace(a,()=>b);
}
const imports=new Map();
async function load(key,code){
  const url=new URL(files[key][0]+'?stillcut='+sha(code),import.meta.url).href;
  if(!imports.has(url)){
    const loader=[
      'let q; export function initialize(d){q=d}',
      'export function load(u,c,next){return u===q.url?{format:"module",shortCircuit:true,source:q.code}:next(u,c)}'
    ].join('\n');
    register('data:text/javascript,'+encodeURIComponent(loader),{data:{url,code}});
    imports.set(url,import(url));
  }
  return imports.get(url);
}

// Independent controller observer, not the app's frame loop. The
// original tape has a fixed digest. Its seated translation has a
// different digest (verified separately) and needs one rise on entry.
export async function calibrated(){
  let code=source('controller');
  code=change(code,"'050001e663614f89b29ad80f92d970e2e88d896fb90c848014f5dc2df53137d3',plan.commands",
    'plan.physicalPrefix,plan.commands');
  const line='      r.setHead(...head.slice(0,3),rot.y,rot.x);';
  code=change(code,line,line+'\n      if(!i&&query.xrseat==="seated")r.seat(Math.min(XR.seat.most,Math.max(0,rules.hand.eye-head[1])));');
  return (await load('controller',code)).playCover;
}

// Turn the physical viewer during the catch. No turn of the body or
// controller, no target locking, no changed game logic. An independently
// verified readout of both camera matrices is required by stillcut-play.
export async function observing(pose='ahead'){
  assert(['ahead','look','skip','stick','rise'].includes(pose));
  const line='    if(i===ages.length-2)r.left.buttons[0]=1;';
  const add=pose==='look'?[
    '    const d=age<=12?age*2:age<=36?48-age*2:age<=48?age*2-96:0;',
    '    const q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),d*Math.PI/180);',
    '    if(d)r.head.splice(3,4,...q.multiply(new T.Quaternion(...r.head.slice(3))).toArray().map(Math.fround));'
  ].join('\n'):pose==='stick'?'    if(age>=4&&age<35)r.right.axes[2]=.8;':
    pose==='rise'?'    r.head[1]+=Math.max(0,1-Math.abs(age-26)/22)*.42;':'';
  let code=change(source('visit'),line,add+'\n'+line);
  // The inert DOM keeps cssText but does not parse it. Honour the
  // game's explicit initial opacity declarations on both copies so
  // the very first title's black value is finite, just as after play.
  const make='    const game=await museum(lib.makeGame,scene,camera,d,query.seed),b=game.body.state;';
  code=change(code,make,[
    '    const el=document.createElement;',
    '    document.createElement=(...args)=>{',
    '      const o=el(...args);let css="";',
    '      Object.defineProperty(o.style,"cssText",{get:()=>css,set(value){',
    '        css=value;const k=css.match(/(?:^|;)\\s*opacity\\s*:\\s*([\\d.]+)/);',
    '        if(k)o.style.opacity=k[1];',
    '      }});return o;',
    '    };',make
  ].join('\n'));
  // Ask for a read-only comparison at every display, including the
  // title, exit, normal entry, subsequent repairs and the second night.
  code=change(code,"if(each&&serial===1&&t>=23910&&(game.phase==='caught'||game.phase==='night'&&t<=24076))",
    "if(each)");
  code=change(code,'game,rig:game.creatures.rigs[1],row});','game,rig:game.creatures.rigs[1],row,serial,index:i,torch});');
  if(pose==='skip'){
    // Miss the first four updates after the hit, then take three at
    // once during the rise. Preserve the real waits and restart.
    code=change(code,'...Array.from({length:86},(_,i)=>i+1)',
      '5,6,7,10,...Array.from({length:76},(_,i)=>i+11)');
    code=change(code,'...Array.from({length:87},(_,i)=>i)',
      '0,5,6,7,10,...Array.from({length:76},(_,i)=>i+11)');
  }
  return (await load('visit',code)).visit;
}

// The experiment. Nothing in src imports this. Preserve the ordinary
// duration of every cut except the unfinished H6 entry. The first idle
// step drops the last interpolated walk point. Require a displayed frame
// at or beyond it, then a further settled display, both wholly black.
// Never wait for a voluntary gaze or stick turn to stop. Wall, roof,
// lean and the final black stay downstream in the real max operation.
export function staffGate(){
  let other=0,seen=false,still=false,elapsed=0;
  function reset(){seen=false;still=false;elapsed=0;}
  function cut(){other=1;reset();}
  function place(stock,entering,target,hiding,lifted,sat,steps,dt,dark){
    if(sat||(!entering&&(hiding||lifted)))other=1;
    else other=Math.max(0,other-dt/dark.cut);
    if(!target){reset();return stock;}
    if(steps<1||lifted||sat)reset();
    else if(!seen)seen=true;
    else if(!still)still=true;
    else elapsed+=dt;
    const fade=elapsed+1e-12>=dark.time?0:1-elapsed/dark.time;
    return Math.max(other,fade);
  }
  return {cut,place};
}

export async function candidate(lib){
  const decl='  let cutWithoutGalleryExit = 0;';
  const cut='  const cutNow = () => { cut = 1; cutOther = 1; cutWithoutSheets = 1; cutWithoutGalleryExit = 1; n.cuts++; };';
  const hook="      if (ph === 'caught' && galleryContact) cut = Math.min(cut, cutWithoutGalleryExit);";
  let code=change(source('logic'),decl,decl+'\n  const staff = ('+staffGate.toString()+')();');
  code=change(code,cut,cut.replace('n.cuts++;','staff.cut(); n.cuts++;'));
  code=change(code,hook,[hook,
    "      const staffIn = gb.state.phase === 'entering' && gb.hides[gb.state.hidden]?.code === 'H6';",
    "      const staffHit = ph === 'caught' && staffIn && G.caught()?.who === 'lamp';",
    '      cut = staff.place(cut, staffIn, staffHit, hiding, lifted, sat, n.caughtSteps, dt, XR.dark);'
  ].join('\n'));
  const {installXR}=await load('logic',code);
  assert(installXR!==lib.installXR);
  return {lib:{...lib,installXR},sha:sha(code)};
}
