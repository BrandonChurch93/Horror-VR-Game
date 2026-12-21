// R516. Full: node tools/lib/alarm-check.mjs HOLD RETAKE
// Split machines: add --samples before the two paths. See alarm-samples.
// Only the offline controller replay runs here, not another browser session.
import assert from 'node:assert/strict';
import {isDeepStrictEqual} from 'node:util';
import {pathToFileURL} from 'node:url';
import {hz,rules,hash} from './listener-walk.mjs';
import {recordings,options} from './alarm-samples.mjs';
import {desk,replay,doors,near,point} from './alarm-replay.mjs';
import {offset} from './alarm-route.mjs';

const eq=assert.deepEqual,leaf=rules.stage.leaf;
const here=(v,id)=>{const r=v.log.find(b=>b.label===id);assert(r,id);return r;};
// The browser and Node differ in the low bits of the pose transforms.
// No type coercion, omitted arrays or extra fields. Time and counts on
// the controlling clocks are checked separately with strict equality.
function match(a,b,key,stats){
  if(a===b)return;
  if(typeof a==='number'&&typeof b==='number'){
    const d=Math.abs(a-b);assert(d<=1e-9,key+' delta '+d);
    stats.max=Math.max(stats.max,d);return;
  }
  assert(a&&b&&typeof a==='object'&&typeof b==='object',key);
  eq(Array.isArray(a),Array.isArray(b),key);
  eq(Object.keys(a).sort(),Object.keys(b).sort(),key);
  for(const k of Object.keys(b))match(a[k],b[k],key+'.'+k,stats);
}

function display(r){
  const {state:n,game:g,label:k}=r;
  const fire=n.effects.fireDoors,held=['alert','clear'].includes(k);
  const up=held||['raise','verify'].includes(k),visible=up||['lower','put-down'].includes(k);
  eq([g.tablet,r.tablet,!!r.tabletEyes],[up,visible,visible],k+' tablet');
  if(visible){
    eq(r.tabletEyes.map(x=>x.front),[true,true]);
    if(held)assert(r.tabletEyes.every(x=>x.worst>0&&x.worst<1),k+' tablet out of view');
  }
  const clock=n.clock,none='Nothing broken right now.';
  eq(r.tabletWords,up?{clock,camera:1,cameras:9,name:'Lobby',
    sheet:fire?'Broken: The fire panel faults (Lobby)':none,
    lines:[clock+'    Camera 1 of 9: Lobby',fire?'Broken: Fire panel (Lobby)':none],
    noPicture:null,jobs:fire?[{code:'J10',words:'Fire panel (Lobby)',row:2}]:[]}:null,k);
  // The prompt appears on turning west, before the head tips down.
  const atJob=g.steps>=2420&&fire;
  if(atJob)eq(g.focus,{kind:'job',i:9});
  const instruction=atJob?'Hold silence, then reset ('+(5-n.faults[0].worked).toFixed(1)+' s)':
    k==='threshold'?'Left trigger: light on':'';
  eq([g.prompt,r.prompt,r.lines,!!r.inside],[instruction,instruction||null,instruction?[instruction]:[],!!instruction],k);
  if(instruction){
    eq(r.inside.length,2);
    for(const eye of r.inside){
      eq([eye.ahead,eye.whole],[true,true],k);
      for(const [a,b] of [eye.across,eye.down])assert(a>=0&&a<b&&b<=1,k);
    }
  }
  const c=fire?(n.t*2%1<.5?'#ff2a1a':'#400000'):n.faults.length?'#30d060':'#200000';
  eq(r.tell.tells[9],{code:'J10',colour:c,set:c},k+' signal');
  return atJob;
}

// These are the *sampled* pushes on this particular patrol. The rules'
// list of shut doors is not a list of drawing angles. A nearby walker
// can push a pair temporarily without removing the job from the night.
function swing(r,last,pushes){
  const {game:{steps},state:n,leaves}=r,fire=n.effects.fireDoors;
  eq(n.doors.shut,fire?doors:[]);eq(leaves.map(d=>d.code),doors);
  eq(r.glass,{found:true,shows:leaf.glass,built:.12,wornBy:['copies: leaf glass']});
  for(const [i,d] of leaves.entries()){
    const {code}=d;
    const push=code==='D3'&&steps>=2348&&steps<=2360?1:
      code==='D4'&&((steps>=2655&&steps<=2701)||(steps>=2911&&steps<=2941&&fire))?-1:0;
    eq([d.push,d.shown],[push,true],code+' at '+steps);
    if(push){
      const actor=n.creatures[2];
      eq([actor.awake,actor.mode,fire],[true,'patrol',true]);
      assert(Math.hypot(actor.x-d.x,actor.z-d.z)<1.5);
      pushes.push([code,steps,push]);
    }
    const rest=leaf.stands[code];
    if(!last){eq(d.degrees,rest);continue;}
    const prev=last.leaves[i];
    eq([d.hinges,d.x,d.z],[prev.hinges,prev.x,prev.z]);
    const speed=leaf.pushed/(push?leaf.open:leaf.shut)/hz,reach=speed*(steps-last.game.steps);
    const expected=prev.degrees.map((a,j)=>{
      const target=fire?push*leaf.pushed:rest[j];
      return Math.max(a-reach,Math.min(a+reach,target));
    });
    eq(d.degrees,expected,code+' angles at '+steps);
  }
}

export function compare(v,tape){
  const {p,frames,a,report}=tape,stats={max:0},pushes=[];
  eq([v.mode,v.log.length,v.beats.length],[p.mode,p.rows.length,a.length]);
  eq(v.before,{phase:'title',night:0});eq(v.first,v.log[2].state);eq(v.final,v.log.at(-1).state);
  eq([leaf.pushed,leaf.open,leaf.shut,leaf.glass],[90,.25,.6,.08]);
  const initial=v.log[2].clock;
  assert(Number.isSafeInteger(initial)&&initial>=hz);
  for(const [i,b] of a.entries()){
    const observed=v.beats[i];
    eq([observed.t,observed.rule,observed.step],[b.t,b.rule,b.step]);
    match(observed,b,'beat '+i,stats);
  }
  let prompts=0;
  for(const [i,r] of v.log.entries()){
    const step=Math.max(0,p.k[i]),k=p.labels[i],title=i<2;
    eq([r.i,r.label,r.count,r.clock,r.asked,r.nightSteps,r.game.steps,r.phase],
      [i,k,i+1,initial+p.k[i],step,step,step,title?'title':'night'],'display '+i);
    eq([r.present,r.views,r.seen,r.light,r.tier,r.wish.hands,r.source,r.pulses,r.tabletOnHand,r.said],
      [true,2,'visible','right','quest',2,'VR sticks and hands',0,true,''],k);
    eq({n:r.n,head:r.head,left:r.left,right:r.right},p.rows[i],'input '+i);
    point(r.raw,r.left.pos.map((x,j)=>x+offset[j]),'tracked grip '+i);
    const curtain=i===0||i===2?1:0;
    eq(r.veil,{dark:curtain,edge:0,cut:curtain});
    if(i)eq([r.glove,r.gloves],['on','gloves']);
    if(title){eq(r.state,v.before);continue;}
    const f=frames[i-2],g=r.game;
    eq([f.i,f.step,r.state.t,r.state.step],[i,step,f.night.t,f.night.step]);
    match(r.state,{phase:'night',night:1,caught:null,...f.night},'night '+i,stats);
    for(const obj of ['panel','grips','hand','rig'])match(r[obj],f[obj],obj+' '+i,stats);
    match([g.x,g.z,g.yaw,g.shownX,g.shownZ],[f.x,f.z,f.yaw*180/Math.PI,f.rig.x,f.rig.z],'body '+i,stats);
    point([r.look.x,r.look.y,r.look.z,r.look.eyesApart],[g.shownX,g.eye,g.shownZ,.063],k);
    near((r.look.yaw-r.rig.yaw+540)%360,180,k);near(r.look.pitch,g.pitch,k);
    eq([g.prompt,g.torch,g.cam,g.crouch,g.holding,g.hidden,g.phase],[f.prompt,true,0,false,-1,-1,'free']);
    if(step)eq(r.intent.use,r.panel.use,k+' input');
    if(display(r))prompts++;
    swing(r,i>2?v.log[i-1]:null,pushes);
  }
  const d11=['before','break','closing','closed','reset-10','reset-off','opening','restored'].map(k=>{
    const d=here(v,k).leaves[6];eq(d.code,'D11');eq(d.degrees[0],d.degrees[1]);return d.degrees[0];
  });
  eq(d11,[180,177.5,87.5,0,2.5,40,77.5,180]);
  const held=['alert','clear'].map(k=>here(v,k).tabletWords.lines);
  eq(held.map(lines=>lines[1]),['Broken: Fire panel (Lobby)','Nothing broken right now.']);
  eq([here(v,'closed').leaves.every(d=>d.degrees.every(a=>!a)),
    here(v,'restored').leaves.every(d=>isDeepStrictEqual(d.degrees,leaf.stands[d.code])),
    v.final.faults[0].fixedAt,v.final.faults[0].worked,v.final.faultsToCome,v.final.over],
    [true,true,report.end,5,2,false]);
  return {initial,compared:frames.length,beats:a.length,prompts,d11,pushes,held,
    start:here(v,'break').game.steps,finish:here(v,'reset-10').game.steps,maxDelta:stats.max};
}

export function paired(a,b){
  eq([a.mode,b.mode],['hold','retake']);
  function common(x,y){
    const i=x.findIndex((item,i)=>!isDeepStrictEqual(item,y[i]));
    return i<0?x.length:i;
  }
  const prefix={log:common(a.log,b.log),beats:common(a.beats,b.beats),shots:common(a.shots,b.shots)};
  eq(prefix,{log:68,beats:172,shots:15});
  eq(a.log[67].label,'silence-4');eq([a.log[68].label,b.log[68].label],['silence-5','silence-away']);
  eq([a.beats[171].t,b.beats[171].t],[42.75,42.75]);
  for(const name of ['silence','reset']){
    const k=name+'-4',off=here(b,name+'-banked'),back=here(b,name+'-return');
    const time=r=>r.state.faults[0].worked;
    eq([time(off),time(back),off.prompt],[time(here(a,k)),time(here(a,k)),here(a,k).prompt]);
  }
  eq(b.final.faults[0].fixedAt-a.final.faults[0].fixedAt,2);
  return prefix;
}

// Mutate only private copies, one signal at a time. Do not fail a control
// merely because the recording's digest changed: it must fail semantically.
export function controls(v,p,tape){
  const caught=[];
  function reject(name,k,change){
    const log=v.log.slice(),row=here(v,k),i=row.i;
    log[i]=structuredClone(row);change(log[i]);
    assert.throws(()=>compare({...v,log},tape),{name:'AssertionError'},name);caught.push(name);
  }
  reject('clock','stand',r=>r.clock++);
  reject('stick','return-aisle',r=>r.left.axes[2]=0);
  reject('finger','reset-press',r=>r.hand.tip[2]+=.07);
  reject('shallow','silence-short',r=>r.panel.use=true);
  reject('early reset','wrong-reset',r=>r.panel.use=true);
  reject('old key','wrong-silence',r=>r.state.faults[0].worked+=.25);
  reject('ring','silence-10',r=>r.panel.buttons[1].ring=false);
  reject('button','reset-4',r=>r.grips[1].value=0);
  reject('timer','reset-4',r=>r.lines[0]='Hold silence, then reset (5.0 s)');
  reject('right eye','panel',r=>r.inside[1].whole=false);
  reject('door','closing',r=>r.leaves[6].degrees[0]++);
  reject('push','stand',r=>r.leaves[2].push=0);
  reject('list','closed',r=>r.state.doors.shut.pop());
  reject('lamp','reset-off',r=>r.tell.tells[9].colour='#400000');
  reject('alert','alert',r=>r.tabletWords.jobs=[]);
  reject('stale alert','clear',r=>r.tabletWords.lines[1]='Broken: Fire panel (Lobby)');
  reject('rig','east',r=>r.game.shownX+=.05);
  if(p.mode==='retake')for(const key of ['silence','reset']){
    reject(key+' time',key+'-banked',r=>r.state.faults[0].worked=0);
    reject(key+' spring',key+'-banked',r=>r.grips[+('reset'===key)].progress=1);
  }
  const beats=v.beats.slice();beats[105]=structuredClone(beats[105]);
  beats[105].sounds=beats[105].sounds.filter(s=>s.what!=='fault starts');
  assert.throws(()=>compare({...v,beats},tape),{name:'AssertionError'});caught.push('cue');
  return caught;
}

export async function audit(hold,retake,part=false,negative=false){
  const records=await recordings(hold,retake,part);
  const prefix=paired(...records.map(r=>r.v)),runs=[];
  for(const {p,v,evidence} of records){
    const tape=await replay(p.mode,v),display=compare(v,tape);
    const fail=negative?controls(v,p,tape):[];
    runs.push({evidence,replay:tape.report,display,fail,observed:hash([v.log,v.beats,v.shots])});
  }
  const summary={desk:desk(),prefix,runs};
  return {records,summary,seal:hash(summary)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [part,hold,retake,...other]=options(process.argv.slice(2));eq(other,[]);
  const {summary,seal}=await audit(hold,retake,part,true);
  console.log('Audit',JSON.stringify(summary));console.log('Seal',seal);
}
