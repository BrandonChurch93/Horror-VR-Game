// R516. Independently predict the paid rules beats. A controller packet
// is not a beat: a hand can change between updates of the night's clock.
// node tools/lib/alarm-replay.mjs (no browser, drawing or saved run needed)
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,per,dt,nav,rules,sim,hash,play} from './listener-walk.mjs';
import {playNight} from './night-xr-tape.mjs';
import {XR} from '../../src/xr/numbers.js';
import {route,offset,modes} from './alarm-route.mjs';

const eq=assert.deepEqual,F=XR.fix;
export const doors=['D1','D2','D3','D4','D5','D10','D11','D12'];
export const keys=['silence','reset'];
export const horizontal=[39.035,38.965];
const rel=1e-5;
export function near(a,b,k=''){
  assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<rel,k+': '+a+' vs '+b);
}
export function point(a,b,k=''){
  eq(a.length,b.length,k);a.forEach((v,i)=>near(v,b[i],k+'['+i+']'));
}
export function schedule(mode){
  assert(modes.includes(mode));
  const extra=Number(mode==='retake');
  // Tick 168 is the first quarter of Silence. The 5 updates between
  // keys are the over-hold (2), release (1), hover (1) and short push (1).
  const paid=Array.from({length:20},(_,i)=>
    (168+i+5*Number(i>=10))*dt+extra*(Number(i>=4)+Number(i>=14)));
  return {extra,paid,end:paid[19],handOff:paid[9],steps:3033+extra*120,ticks:203+extra*8};
}
export function desk(){
  // A separate negative control, not a start position chosen to force J10.
  const d=play({seed:425,moves:[],look:[],actions:[],end:1576});
  eq([nav.start.node,nav.jobs[9].node,rules.jobs.minWalk],[7500,7934,25]);
  const at=d.n.P.node,j=d.n.jobs[0];
  eq([d.b.steps,d.b.x,d.b.z,at,d.n.jobs.length,j.brokeAt,j.code],[1576,23,37.4,7500,1,26.25,'J6']);
  const desk=sim.dist(at,7934);
  near(desk,4.45);near(j.walk,27.89);
  return {node:at,desk,first:j.code,walk:j.walk};
}

export function beats(a,mode){
  const {ticks,end,paid}=schedule(mode),cues={},times=[];
  eq([a.length,hz,dt,per,rules.wakeClear],[ticks,60,.25,15,20]);
  let credit=0;
  for(const [i,b] of a.entries()){
    const t=i*dt,work=paid.includes(t),fire=t>=26.25&&t<end;
    if(work){credit+=dt;times.push(t);}
    eq([b.step,b.t,b.rule,b.prev,b.fire,b.fixing,b.input.fix],
      [i*per,t,i+1,'free',fire,work&&fire?0:-1,work?0:-1],'boundary '+t);
    eq(b.jobs,t<26.25?[]:[{idx:0,code:'J10',node:7934,secs:5,loud:false,brokeAt:26.25,
      fixedAt:fire?-1:end,prog:credit,walk:26.69}],'job '+t);
    eq(b.events,t===26.25?[{type:'break',job:'J10',walk:26.7}]:
      t===31?[{type:'wake',who:'listener'}]:t===end?[{type:'fixed',job:'J10'}]:[],'event '+t);
    eq(b.actors.map(u=>u.slice(0,3)),[['statue',false,'dormant'],['lamp',false,'dormant'],
      ['listener',t>=31,t>=31?'patrol':'dormant']]);
    const expect=[];
    if(work&&fire)expect.push({what:'fixing',job:'J10',loud:false,x:26.8,z:39});
    const at=what=>({what,job:'J10',x:26.9,z:39});
    if(fire)expect.push(at('fault'));
    if(t===26.25)expect.push(at('fault starts'));
    if(t===end)expect.push(at('fault fixed'));
    eq(b.sounds.filter(s=>s.job||s.what.startsWith('fault')||s.what==='fixing'||s.what==='fire door bangs'),expect,'cue '+t);
    for(const {what} of expect)cues[what]=(cues[what]??0)+1;
  }
  eq([credit,times,cues],[5,paid,{fault:(end-26.25)/dt,'fault starts':1,fixing:19,'fault fixed':1}]);
  const {x,z,node,room}=a[105],rounded=sim.nodeAt(30,14.8);
  eq([room,node,sim.nodeAt(x,z),rounded],['hall',2819,2819,2820]);
  near(sim.dist(node,7934),26.69);near(sim.dist(rounded,7934),26.76);
  // Distances are read by the wake decision before that tick's
  // movement. Do not treat the scheduled 30 s as the actual wake.
  const gap=a.slice(119,124).map(b=>+sim.dist(b.node,b.actors[2][3]).toFixed(2));
  eq(gap,[19.6,19.6,19.6,19.6,20.6]);
  const rooms=a.map(b=>b.room).filter((v,i)=>!i||v!==a[i-1].room);
  eq(rooms,['office','lobby','hall','lobby']);
  return {rooms,at:[x,z],node,walk:sim.dist(node,7934),gap,times,cues,ticks,end};
}

// Test the loaded moving faces, not a fallback share, a trigger bit or a
// point projected onto the wall. The last step consumes the old turn and
// the picture immediately after it must already show the new one.
export function surfaces(row,k,previous){
  const {panel:p,grips,night:n,hand}=row;
  const {worked=0}=n.faults[0]??{},broken=n.effects.fireDoors;
  const turn=broken?Number(worked>=2.5):-1,share=broken?worked/5:1;
  eq([p.kind,p.real,p.drawn,p.told,p.adopted,p.broken,p.target,p.share,p.turn,p.out],
    ['buttons',true,false,true,false,broken,share,share,turn,[1,0]],k);
  eq(n.doors.shut,broken?doors:[]);eq(p.parts,p.buttons);eq([p.buttons.length,grips.length],[2,2]);
  eq([F.press,F.in,F.through,F.ringGap,F.seen],[.05,.006,.12,.004,8]);
  for(const [j,g] of grips.entries()){
    const b=p.buttons[j],role=!broken?'rest':turn===j?'now':j<turn?'done':'wait';
    const face=[26.23-.003*g.progress,1.25,horizontal[j]],id='fire_'+keys[j]+'@J10';
    eq([g.code,g.body,g.kind,g.back,g.lo,g.hi,g.inTurn],['J10',id,'slide',true,j/2,(j+1)/2,turn===j],k);
    eq([b.body,b.kind,b.back,b.to,b.role,b.measured,b.local],[id,'button',true,(j+1)/2,role,true,g.progress],k);
    assert(g.progress>=0&&g.progress<=1);
    near(g.value,-.003*g.progress,k);near(b.value,g.value,k);near(b.push,-g.value,k);
    point(b.face,face,k);point(g.at,face,k);point(b.looks,[1,0,0],k);
    near(b.across,Math.hypot(.012,.012),k);
    const on=turn===j&&Math.hypot(row.x-face[0],row.z-face[2])<=F.seen;
    eq(b.ring,on,k+' ring '+j);
    if(on)near(p.ringR,b.across+F.ringGap,k);
  }
  if(!k)return;
  const m=/^(silence|reset)-(.+)$/.exec(k);
  if((m&&m[2]!=='off')||k.startsWith('wrong-')||k==='withdraw-wrong'){
    const j=+(k.includes('reset')||k==='withdraw-wrong'),name=m?.[2]??k;
    const inAir=['away','stopped','held','banked','withdraw-wrong'].includes(name);
    const past=inAir?-.030:name==='short'?.005:name==='hover'?-.022:.012;
    point(hand.tip,[26.23-past,1.25,horizontal[j]],k);
    point(hand.grip,[26.23-past+.110,1.218,horizontal[j]+.021],k);
    const pressed=past>=F.in?j:-1,touch=pressed>=0&&!k.startsWith('wrong-');
    eq([p.pressed,p.use],[pressed,touch],k);
    for(const [other,b] of p.buttons.entries()){
      near(b.side,j===other?0:.07,k);
      // Contact was sampled at the last displayed face, not after this
      // packet's cap spring. E.g. the old key is 2.7 mm in on transfer.
      near(b.depth,past+previous.grips[other].value,k+' contact depth');
    }
  }
  if(['wrong-reset','wrong-silence','silence-short','reset-short'].includes(k)){
    eq([p.use,n.player.fixing,worked],[false,null,k.endsWith('reset')||k.startsWith('silence-')?0:2.5],k);
  }
  if(k==='panel')eq([n.player.room,n.player.pace,worked,p.pressed,p.use],['lobby','still',0,-1,false]);
  if(k==='reset-off'||k==='finish')eq([p.pressed,p.use,p.turn,worked,row.prompt],[-1,false,-1,5,'']);
}

export function handoff(rows,mode){
  const {extra,end,handOff}=schedule(mode);
  const r=k=>{const b=rows.get(k);assert(b,k);return b;};
  const w=k=>r(k).night.faults[0].worked;
  const marks=[];
  for(const [i,k] of keys.entries()){
    const a=k+'-press',last=k+'-last',done=k+'-10',base=2.5*i;
    eq([w(a),r(a).panel.use,w(last),w(done),r(done).step-r(last).step,r(done).night.t],
      [base,true,base+2.25,base+2.5,1,i?end:handOff]);
    eq([r(last).panel.turn,r(done).panel.turn,r(done).panel.pressed],[i,i?-1:1,i]);
    eq([r(last).panel.buttons[i].ring,r(done).panel.buttons[i].ring],[true,false]);
    const paid=[];
    for(let j=1;j<=10;j++){
      const name=k+'-'+j,t=r(name).night.t;eq(w(name),base+j*dt,name);
      eq(r(name).step,t*hz+1,name);paid.push(t);
    }
    eq(paid,schedule(mode).paid.slice(i*10,i*10+10));
    const mark={key:k,contact:r(a).step,first:paid[0],last:paid[9],at:r(done).step};
    if(extra){
      const off=k+'-away',back=k+'-return';
      eq([r(off).step-r(k+'-4').step,r(back).step-r(off).step],[1,hz]);
      for(const suffix of ['4','away','stopped','held','banked','return']){
        const name=k+'-'+suffix;
        eq([w(name),r(name).panel.turn,r(name).panel.buttons[i].ring],[base+1,i,true],name);
      }
      for(const suffix of ['stopped','held','banked']){
        const b=r(k+'-'+suffix);eq([b.night.player.fixing,b.panel.pressed,b.panel.use,b.grips[i].progress],[null,-1,false,0]);
      }
      assert(r(k+'-4').grips[i].progress>0&&r(k+'-5').grips[i].progress>0);
      eq(w(k+'-5'),base+1.25);
      Object.assign(mark,{kept:w(back),off:r(off).step,back:r(back).step,next:r(k+'-5').night.t});
    }
    marks.push(mark);
  }
  return marks;
}

export async function replay(mode,v){
  const p=route(mode),frames=[],a=[],labels=new Map(),s=schedule(mode);
  const outcome=await playNight({offset,seed:425},p.rows,v?{...v,rows:v.log}:null,{
    boundary:b=>a.push(b),
    alarm:r=>{
      const k=p.labels[r.i];eq(r.step,p.k[r.i]);surfaces(r,k,frames.at(-1));
      if(k)labels.set(k,r);
      frames.push(r);
    }
  });
  eq([frames.length,outcome.used,outcome.steps,outcome.ticks,outcome.covers,outcome.events],
    [p.rows.length-2,p.rows.length,s.steps,s.ticks,[],[[26.25,'break','J10'],[31,'wake','listener'],[s.end,'fixed','J10']]]);
  const report={mode,packets:p.rows.length,steps:s.steps,commands:p.commands,...beats(a,mode),
    keys:handoff(labels,mode),timecourse:hash(a),surfaces:hash(frames)};
  return {p,a,frames,report};
}

// Repeat the same controller poses with a fresh input read and pose of
// the mechanical parts on EVERY body step. This is a cadence control,
// not a third browser recording or an estimate of headset frame rate.
export async function eachStep({p,a,frames,report}){
  const rows=p.rows.flatMap((r,i)=>i<3?[r]:Array.from({length:r.n},()=>({...r,n:1})));
  const ticks=[],fine=[],changes=[];
  let last=[-1,false];
  const run=await playNight({offset,seed:425},rows,null,{
    boundary:b=>ticks.push(b),
    alarm:r=>{
      eq(r.step,fine.length);
      surfaces(r,'',fine.at(-1));
      const pair=[r.panel.turn,r.panel.use];
      if(pair.some((x,i)=>x!==last[i])){
        changes.push([r.step,...pair,r.night.faults[0]?.worked??0]);last=pair;
      }
      fine.push(r);
    }
  });
  eq(ticks,a,'rule callbacks with a fresh read on every step');
  eq([run.ticks,run.steps,run.used,fine.length],[a.length,report.steps,rows.length,report.steps+1]);
  const expected=[[1576,0,false,0]];
  for(const [j,key] of report.keys.entries()){
    expected.push([key.contact,j,true,2.5*j]);
    if(key.off)expected.push([key.off,j,false,key.kept],[key.back,j,true,key.kept]);
    const next=j?-1:1;
    // The pose that earns the tenth quarter is still the old finger.
    // That very display must show the new target, not one step later.
    expected.push([key.at,next,true,2.5*(j+1)],[key.at+1,next,false,2.5*(j+1)]);
  }
  eq(changes,expected);
  let maxDepth=0,maxTravel=0;
  const moving=[];
  for(const f of frames){
    const r=fine[f.step];
    const stable=({i,panel,grips,...rest})=>rest;
    eq(stable(r),stable(f),'state, hands and prompt at '+f.step);
    const fixed=({buttons,parts,...panel})=>panel;
    eq(fixed(r.panel),fixed(f.panel),'target and press at '+f.step);
    for(const [j,b] of r.panel.buttons.entries()){
      const old=f.panel.buttons[j],g=r.grips[j],before=f.grips[j];
      // R522: fromRest, like depth, is an input sample, not part of
      // the fixed mount. Inactive keys read the last drawn face; the
      // active key reads from rest even as it transfers to its neighbour.
      const stationary=({value,local,face,push,depth,fromRest,side,...button})=>button;
      const checkDepth=(button,prev)=>{
        if(!Object.hasOwn(button,'fromRest'))return; // pre-R522 replay
        if(button.depth===null){eq(button.fromRest,null);return;}
        const sunk=prev?.panel.turn===j?-prev.grips[j].value:0;
        near(button.fromRest,button.depth+sunk,'input depth at '+f.step+' key '+j);
      };
      // Values freeze when the job loses focus. Test the last contact
      // on the actual award step, not after the inactive cap springs out.
      if(f.panel.broken||f.panel.use){
        checkDepth(b,fine[f.step-1]);checkDepth(old,frames[f.i-3]);
      }
      const mount=({progress,at,value,...grip})=>grip;
      eq(stationary(b),stationary(old));eq(mount(g),mount(before));
      near(g.at[1],before.at[1]);near(g.at[2],before.at[2]);
      if(b.depth!==old.depth){
        const prev=fine[f.step-1].grips[j].value;
        const prior=frames[f.i-3].grips[j].value;
        near(b.depth-old.depth,prev-prior,'last displayed cap');
        near(b.side,old.side,'finger lateral offset');
        maxDepth=Math.max(maxDepth,Math.abs(b.depth-old.depth));
      }
      if(g.value!==before.value){
        moving.push(f.step);maxTravel=Math.max(maxTravel,Math.abs(g.value-before.value));
      }
    }
  }
  eq(moving,p.mode==='hold'?[]:[2581,2641,2866,2926]);
  near(maxDepth,.0027);near(maxTravel,p.mode==='hold'?0:.003*(4/9-1/per));
  return {mode:p.mode,ticks:ticks.length,steps:run.steps,changes,moving,maxTravel,maxDepth,rules:hash(ticks)};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  console.log('Desk',JSON.stringify(desk()));
  for(const m of modes){
    const tape=await replay(m),{report}=tape;
    eq((await replay(m)).report,report);
    console.log('Replayed',JSON.stringify(report));
    console.log('Cadence',JSON.stringify(await eachStep(tape)));
  }
}
