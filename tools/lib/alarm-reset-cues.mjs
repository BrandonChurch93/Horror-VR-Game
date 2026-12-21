// R517. Derive the instruction from the *paid* quarters in the input
// plan, independently of any words, finger or ring read off the page.
// Run in the candidate game, not the previous checkout.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {replay,eachStep,schedule,point,near} from './alarm-replay.mjs';
import {compare,controls} from './alarm-check.mjs';
import {visitPlan} from './alarm-reset-live.mjs';
import {offset} from './alarm-route.mjs';
import {hash,dt,hz} from './listener-walk.mjs';

const eq=assert.deepEqual;
const first='Hold silence, then reset',second='Hold Reset until the light is green';
const here=(v,k)=>{const r=v.log.find(q=>q.label===k);assert(r,k);return r;};
const side=m=>m==='mirror'?'left':'right';
const timing=m=>schedule(m==='mirror'?'retake':m);
function expected(mode,k,step,old){
  const {paid,handOff,end}=timing(mode);
  // A boundary at time t is committed just before step t*hz+1.
  const work=paid.filter(t=>step>t*hz).length*dt;
  const broken=step>26.25*hz&&step<=end*hz;
  const turn=broken?Number(step>handOff*hz):-1;
  const job=broken&&step>=2420,reset=job&&turn===1;
  const prompt=job?(reset&&!old?second:first)+' ('+(5-work).toFixed(1)+' s)':
    k==='threshold'?(mode==='mirror'?'Right':'Left')+' trigger: light on':'';
  eq(turn,broken?Number(work>=2.5):-1);
  return {job,reset,broken,work,turn,prompt};
}
function words(r,p,i,old=false){
  const {mode}=p,k=p.labels[i],step=p.k[i];
  eq([r.i,r.label,r.game.steps,r.light,r.present,r.views],[i,k,Math.max(step,0),side(mode),true,2],k);
  if(i<2){eq([r.phase,r.state.night],['title',0]);return {job:false,reset:false};}
  const e=expected(mode,k,step,old),{job,work,turn,broken,prompt}=e;
  const {state:n,game:g,panel:b}=r;
  eq([r.phase,n.effects.fireDoors,n.faults[0]?.worked??0,b.turn],['night',broken,work,turn],k);
  eq([g.prompt,r.prompt,r.lines,!!r.inside],[prompt,prompt||null,prompt?[prompt]:[],!!prompt],k+' cue');
  if(prompt){
    eq(r.inside.length,2);
    for(const v of r.inside){
      eq([v.ahead,v.whole],[true,true],k+' projection');
      for(const [a,z] of [v.across,v.down])assert(0<=a&&a<z&&z<=1,k);
    }
  }
  if(job){
    eq([g.focus,b.real,b.drawn,b.told,b.target],[{kind:'job',i:9},true,false,true,work/5],k);
    eq(b.buttons.map(a=>a.ring),[turn===0,turn===1],k+' ring');
    eq(r.grips.map(a=>a.inTurn),[turn===0,turn===1],k+' moving faces');
    eq(b.buttons.map(a=>a.role),turn?['done','now']:['now','wait'],k);
    eq(r.grips.map(g=>[g.lo,g.hi]),[[0,.5],[.5,1]]);
  }
  if(work===5){
    eq([r.tell.tells[9].colour,n.faults[0].fixedAt,b.buttons.map(a=>a.ring)],
      ['#30d060',timing(mode).end,[false,false]],k+' complete');
  }
  return e;
}
function sabotage(v,p){
  const caught=[];
  function reject(id,k,fn){
    const i=p.labels.indexOf(k);assert(i>=2);
    const r=structuredClone(v.log[i]);fn(r);
    assert.throws(()=>words(r,p,i),{name:'AssertionError'},id);caught.push(id);
  }
  const say=s=>r=>{r.game.prompt=s;r.prompt=s;r.lines=[s];};
  reject('early','silence-last',say(second+' (2.8 s)'));
  reject('late','silence-10',say(first+' (2.5 s)'));
  reject('old key held','wrong-silence',say(first+' (2.5 s)'));
  reject('timer','reset-4',say(second+' (2.5 s)'));
  reject('old ring','silence-10',r=>r.panel.buttons[0].ring=true);
  reject('wrong eye','reset-press',r=>r.inside[1].whole=false);
  reject('clipped','reset-last',r=>r.inside[0].across[1]=1.01);
  reject('stale on green','reset-10',say(second+' (0.0 s)'));
  if(p.mode!=='hold'){
    reject('release','reset-banked',say(first+' (1.5 s)'));
    reject('re-entry','reset-return',say(first+' (1.5 s)'));
  }
  return caught;
}
export function cues({v,p},old=false){
  const changes=[],list=[];
  eq(v.log.length,p.rows.length);
  for(const [i,r] of v.log.entries()){
    const e=words(r,p,i,old);
    if(!e.job)continue;
    list.push([p.k[i],r.prompt,r.inside]);
    if(e.reset)changes.push([p.k[i],r.label,e.work,r.prompt,r.inside]);
  }
  eq([list.length,changes.length],p.mode==='hold'?[33,16]:[43,21]);
  const {handOff,end}=timing(p.mode);
  eq([changes[0][0],changes[0][1],changes.at(-1)[0],changes.at(-1)[1]],
    [handOff*hz+1,'silence-10',end*hz,'reset-last']);
  eq(here(v,'silence-last').game.steps+1,changes[0][0]);
  eq(changes.at(-1)[0]+1,here(v,'reset-10').game.steps);
  if(p.mode!=='hold')for(const key of ['silence','reset']){
    const from=here(v,key+'-4');
    for(const k of ['away','stopped','held','banked','return']){
      const to=here(v,key+'-'+k);
      eq([to.prompt,to.inside,to.panel.turn],[from.prompt,from.inside,from.panel.turn]);
    }
  }
  return {job:list.length,reset:changes.length,handOff,end,first:changes[0],last:changes.at(-1),
    lines:hash(list),rejected:old?[]:sabotage(v,p)};
}

export async function offline(mode,v,fine=false){
  const tape=await replay(mode,v),{p,frames}=tape;
  for(const f of frames){
    const {prompt,turn}=expected(mode,p.labels[f.i],f.step,false);
    eq([f.prompt,f.panel.turn],[prompt,turn],'independent simulation '+f.step);
  }
  const cadence=fine?await eachStep(tape):null;
  return {tape,cadence};
}

// Validate the old and new words and projections first. The copies passed
// to the frozen R516 verifier use its original wording, *only* for the
// displays on which the R517 instruction was independently required.
// Do not rewrite any observation on disk or edit R516's expectations.
export async function pair(before,after,fine=false){
  const {v,p}=after,old=before.v;
  eq(p,before.p);assert(p.mode!=='mirror');
  const previous=cues(before,true),current=cues(after);
  eq([v.beats,v.before,v.first,v.final],[old.beats,old.before,old.first,old.final],'rules and endpoints');
  const {tape,cadence}=await offline(p.mode,v,fine);
  const log=v.log.map((r,i)=>{
    const a=old.log[i],k=p.labels[i],e=expected(p.mode,k,p.k[i],false);
    if(!e.reset){eq(r,a,'unchanged '+i+' '+k);return r;}
    // No other differences allowed. Projection extents can depend on
    // line wrapping; both sets were checked against both eyes above.
    const q={...r,game:{...r.game,prompt:a.game.prompt},prompt:a.prompt,lines:a.lines};
    eq({...q,inside:a.inside},a,'only instruction and projection '+k);
    return q;
  });
  const frames=tape.frames.map(f=>({...f,prompt:expected(p.mode,p.labels[f.i],f.step,true).prompt}));
  const normalized={...v,log},control={...tape,frames};
  const check=compare(normalized,control);
  eq(compare(old,control),check);
  const rejected=controls(normalized,p,control);
  eq(check.prompts,current.job);
  eq([previous.handOff,previous.end],[current.handOff,current.end]);
  return {mode:p.mode,current,original:previous.lines,observed:hash([v.log,v.beats]),rules:hash(v.beats),
    check,rejected,replay:tape.report,cadence};
}

// "left" in the recorder's inRig field means the working glove. The
// physical controller stays identifiable from its own pose and buttons.
// Use the transform at the stationary panel, not the end-of-frame rig
// to project a previous step on the move.
function workingHand(r,a){
  const k=r.label,L=r.left,R=r.right;
  eq([L.rot,R.rot],[[0,0,0,1],[0,0,0,1]]);
  const off=[-offset[0],offset[1],offset[2]];
  point(r.raw,R.pos.map((n,i)=>n+off[i]),k+' right grip in rig');
  const angle=r.rig.yaw*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
  const world=([x,y,z])=>[r.rig.x+c*x+s*z,r.rig.y+y,r.rig.z-s*x+c*z];
  const finger=[-.021,.032,-.110];
  point(r.hand.grip,world(r.raw),k+' working grip');point(r.hand.grip,r.intent.hand,k);
  point(r.hand.tip,world(r.raw.map((n,i)=>n+finger[i])),k+' world tip');
  point(r.torch.pos,world(L.pos),k+' left flashlight');
  point(r.intent.beam.from,r.torch.pos,k);point(r.intent.beam.dir,[-s,0,-c],k);
  const active=R.pos[2]<-.3;
  if(active){
    point(r.hand.tip,a.hand.tip,k+' common target');
    near(r.hand.grip[2]-r.hand.tip[2],-.021,k);
    near(a.hand.grip[2]-a.hand.tip[2],.021,k);
    for(const j of [0,1]){
      const b=r.panel.buttons[j],z=a.panel.buttons[j];
      near(b.side,z.side,k);near(b.depth,z.depth,k);
    }
  }
  return active;
}
export function mirrored(control,copy){
  const {v:a,p:base}=control,{v,p}=copy;
  eq([a.mode,v.mode],['retake','mirror']);
  eq(p,visitPlan('mirror'));eq(p.labels,base.labels);eq(p.k,base.k);
  const current=cues(copy);
  eq([v.first,v.final,v.before,v.beats],[a.first,a.final,a.before,a.beats],'mirror rules');
  let active=0,stationary=0;
  for(const [i,r] of v.log.entries()){
    const b=a.log[i],k=r.label;
    eq({n:r.n,head:r.head,left:r.left,right:r.right},p.rows[i],'physical controls '+i);
    for(const h of ['left','right']){
      const other=h==='left'?'right':'left';
      eq(r[h].axes,b[h].axes,k+' stick');
      eq(r[h].buttons,b[other].buttons.map((x,j)=>j===3?b[h].buttons[j]:x),k+' switches');
    }
    for(const key of ['n','head','phase','nightSteps','asked','count','state','source','grips','leaves','glass',
      'tablet','tabletWords','tabletOnHand','said','veil','rig','look','wish','tier','seen','glove','gloves','pulses'])
      eq(r[key],b[key],key+' '+i+' '+k);
    eq(r.clock-v.log[2].clock,b.clock-a.log[2].clock);
    eq(r.game,{...b.game,prompt:k==='threshold'?'Right trigger: light on':b.game.prompt},k+' game');
    if(i<2)continue;
    for(const key of ['turn','use','broken','share','target','real','pressed','ringR'])eq(r.panel[key],b.panel[key],k+' '+key);
    eq(r.tell.tells,b.tell.tells);
    if(r.tablet){
      eq(r.tabletEyes.map(x=>x.front),[true,true]);
      if(k==='alert'||k==='clear')assert(r.tabletEyes.every(x=>x.worst>0&&x.worst<1));
    }
    if(r.intent){
      const actions=({hand,beam,...rest})=>rest;
      eq(actions(r.intent),actions(b.intent),k+' intent');eq(r.intent.use,r.panel.use);
    }
    if(i>=p.labels.indexOf('panel')&&i<=p.labels.indexOf('reset-off')){
      stationary++;active+=Number(workingHand(r,b));
    }
  }
  const changed=structuredClone(here(v,'reset-return'));
  changed.hand.tip[2]+=.042;
  assert.throws(()=>workingHand(changed,here(a,'reset-return')),{name:'AssertionError'});
  assert(active>0&&stationary>active);
  return {mode:p.mode,current,stationary,active,wrongTipRejected:true,rules:hash(v.beats),observed:hash([v.log,v.beats])};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const mode of ['hold','retake']){
    const {tape,cadence}=await offline(mode,null,true);
    console.log('Replayed',JSON.stringify(tape.report));console.log('Cadence',JSON.stringify(cadence));
  }
}
