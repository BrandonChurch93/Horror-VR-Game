// R761. The last repair, H11 and H12. No teleport, manual change
// of phase, artificial goal or stand-in placed for the photograph.
// node tools/lib/bivouac-route.mjs both all
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {board,load} from './sally-route.mjs';
import {visit} from './shoulder-route.mjs';
import {panel} from './pew-tablet.mjs';
import {leave,dawn} from './bivouac-input.mjs';

export {load};
const eq=assert.deepStrictEqual,round=n=>+n.toFixed(6);
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
const span=(start,n)=>Array.from({length:n},(_,j)=>start+j);
const tent={tent:true},read={check:true},short={draw:'short'};
// After the recorded inputs: observed rule steps of going into
// cover, or of the first hunt in the hall and the subsequent catch.
const cases={
  box:[{},33795],
  read:[read,33915],
  pause:[{...read,omit:true},33915],
  shallow:[{shallow:true},33795],
  halt:[{...read,shallow:true},33915],
  short:[short,null,35865,35985],
  open:[{draw:'open'},null,35865,35985],
  turn:[{...short,glance:15},null,35865,35985],
  retry:[{...short,returnAfter:60},33945],
  tent:[tent,null,35340,35415],
  readTent:[{...tent,...read},null,35340,35415],
  pauseTent:[{...tent,...read,omit:true},null,35340,35415],
  face:[{...tent,glance:15},null,35340,35415],
  alarm:[{...tent,...read,shallow:true},null,35730,35820],
  return:[{...tent,returnAfter:15},34590],
  back:[{...tent,...read,returnAfter:15},34710],
  late:[{...tent,returnAfter:900},null,34950,35190],
  later:[{...tent,returnAfter:1080},null,35130,35370]
};
export const routes=Object.keys(cases);
export function plan(hand,key){
  assert(routes.includes(key));
  const [config,hide,hunt=null,caught=null]=cases[key],p=leave(hand,config),m=p.marks;
  const end=caught?caught+1:dawn,win=!caught&&!p.shallow,enter=hide?hide-5*per+1:null;
  const uses=[...(p.tent?[m.close]:[]),...(hide?[m.repull??m.pull]:[])];
  const events=[[32175,'unhide',null]];
  if(!p.shallow)events.push([33420,'fixed','J6']);
  if(hide)events.push([hide,'hide','H11']);
  if(caught)events.push([hunt,'hunt','statue'],[caught,'caught','statue']);
  const outcome={win,reason:caught?'caught':win?'dawn':'jobs left broken',caughtBy:caught?'statue':null,
    endT:(end-1)/hz,jobs:['J8','J4','J6'],faultsAtEnd:p.shallow?['J6']:[],jobsFixed:p.shallow?2:3,
    hides:hide?4:3,lightsOn:0,bumps:1,chases:[+!!caught,0,2],closeCalls:1};
  return {...p,key,hide,hunt,caught,end,enter,uses,events,outcome};
}
export const prior=[[4216,'entering'],[4291,'hidden'],[4591,'exiting'],[4636,'free'],
  [6931,'entering'],[7006,'hidden'],[17266,'exiting'],[17311,'free'],[22666,'entering'],
  [22741,'hidden'],[32131,'exiting'],[32176,'free']];
export const changes=p=>p.hide?[...prior,[p.enter,'entering'],[p.hide+1,'hidden']]:prior;
export const warning='Campaign tent: laced shut';
export const tag=(k,e)=>[k,e.type,e.who??e.job??e.hide??null];
export const foot=({steps:k,x,z,pace,phase,hidden,holding,torch,cam,tablet})=>
  [k,round(x),round(z),pace,phase,hidden,holding,torch,cam,tablet];

// Measure the actual handle and hand, not just the trigger or the
// final change of state. A spent refusal is not permission to enter.
function grip(q,p,prefix,ledger){
  const {b,way,scene}=q,k=b.steps,m=p.marks,cloth=!prefix&&p.tent;
  const code=cloth?'H12':'H11',mode=prefix?'full':p.draw;
  const [touch,close,under,pull,release]=['contact','close','under','pull','release'].map(n=>m[prefix+n]);
  if(![touch,close,under,pull,release].includes(k))return;
  const s=way.state(),g=s.cur,edge=scene.getObjectByName('way edge');
  const held=k>=close&&k<release&&mode!=='open',spent=held&&(cloth||k===pull&&mode==='full');
  const d=k<under?0:k===pull&&mode!=='short'?.201:.199;
  const sign=p.hand==='left'?1:-1;
  eq([g.code,g.mode,g.kind,g.open,g.held,g.spent,g.need,g.given,edge.visible],
    [code,'in',cloth?'soft':'shut',!cloth,held,spent,.2,true,true]);
  eq(g.rest,cloth?[13,1.05,28]:[.9,1.05,14.5]);
  const move=cloth?[0,0,-sign*d]:[sign*(.36-Math.sqrt(.36**2-d*d)),0,d];
  g.rest.forEach((a,i)=>near(b.hand[i],a+move[i]));
  if(k!==release)near(g.d,cloth||!held?0:Math.min(d,g.need));
  eq(g.handle,s.bar);
  const label=p.hand==='left'?'Left':'Right';
  eq(b.prompt,cloth?warning:label+' grip on the edge, pulled open: hide in here (Sentry box)');
  if(cloth&&held)eq([b.said,b.saidAbout,b.saidUntil],[warning+'.','shut spot',close+150]);
  const colour=edge.material.color.getHexString();
  ledger.push([k,code,held,spent,round(1000*g.d),colour,round(edge.material.emissiveIntensity)]);
}

export async function trace(pool,hand,key,show){
  const p=plan(hand,key),{marks:m,end,enter,hide,hunt,caught}=p;
  const screen=panel(),grips=[],path=[],feet=[],creatures=[],poses=[],closest=[null,null,null];
  let drift=0,ran=0,prev,cover=0,first,warningAt=null,position=null;
  function each(q){
    screen.log(q);
    const {b,session:s}=q,k=b.steps,n=s.night;
    feet.push(foot(b));
    if(k<33445)return;
    const l=p.legs.find(a=>k>=a.start&&k<=a.end);
    const phase=!enter||k<enter?'free':k<=hide?'entering':'hidden';
    eq([b.phase,b.hidden,b.torch,b.holding,b.pace,b.cam+1],[phase,phase==='free'?-1:10,false,-1,l?'run':'still',3]);
    if(k===33445){
      eq([n.hideOpen[10],n.hideOpen[11],n.F.strobe],[1,0,p.shallow]);
      near(b.x,.95);near(b.z,23.3);
    }
    if(l){
      const t=(k-l.start+1)/(l.end-l.start+1);
      drift=Math.max(drift,Math.hypot(b.x-l.x-(l.u-l.x)*t,b.z-l.z-(l.v-l.z)*t));
      assert(drift<1e-7);ran++;
    }
    if(prev&&phase==='free')near(Math.hypot(b.x-prev[0],b.z-prev[1]),l?rules.player.run/hz:0);
    if(phase==='hidden'){near(b.x,.9);near(b.z,13.9);cover++;}
    prev=[b.x,b.z];position=prev.map(round);
    if(b.prompt===warning&&!first)first=k;
    if(b.said&&!warningAt)warningAt=k;
    eq(b.said,p.tent&&k>=m.close?warning+'.':'');
    path.push([k,...position,b.pace,b.phase]);poses.push([b.yaw,b.pitch]);
    for(const c of n.C){
      const pt=n.posOf(c),d=Math.hypot(pt[0]-b.x,pt[1]-b.z);
      eq(c.mode,c.i===0&&hunt&&k>hunt?'chase':'patrol');
      if(!closest[c.i]||d<closest[c.i][0])closest[c.i]=[d,k,c.mode,...pt.map(round)];
      if(k%per===1)creatures.push([k,c.i,...pt,c.mode]);
    }
    if(k===end)eq(n.jobs.map(j=>[j.code,j.fixedAt,j.prog]),[['J8',99,3],['J4',374,6],['J6',p.shallow?-1:557,p.shallow?3:4]]);
  }
  function frame(q){
    const k=q.b.steps;if(k<33420)return;
    grip(q,p,'',grips);if(m.reclose)grip(q,p,'re',grips);
    if(hide&&k>hide){
      const h=q.hide.state;
      eq([h.on,h.i,h.dim,!!h.corner],[true,10,.25,true]);
    }
    show?.(q,p,key);
  }
  const r=await visit(pool,p,hand,frame,each,{second:p.covers,tablet:screen.tablet});
  eq([r.seed,r.steps,feet.length,r.grabs,r.throws.map(t=>t.step),r.landings.map(t=>t[0])],
    [1,end,end,[1021],[3580],[3614]]);
  eq(r.changes,changes(p));eq(r.uses.filter(k=>k>=33445),p.uses);
  const beats=r.beats.filter(b=>b.step>=32175);
  const events=beats.flatMap(b=>b.told.filter(e=>e.type!=='aware').map(e=>tag(b.step,e)));
  eq(events,p.events);eq(r.result,p.outcome);
  const last=beats.at(-1).sounds;
  if(caught)eq(last.slice(-2).map(e=>[e.what,e.who]),[['scream','statue'],['catch hit','statue']]);
  else eq(last.at(-1),{what:'dawn',chain:!p.shallow});
  eq([first??null,warningAt,grips.length,cover],[p.tent?m.stop-19:null,p.tent?m.close:null,
    m.reclose&&m.reclose<=end?10:5,hide?end-hide:0]);
  // Only the second camera visit is optional. The check in the
  // wardrobe is part of every attempt.
  const screenEnd=p.check&&!p.omit?end:p.keypad.marks.rest;
  const tablet=board(p.keypad,screen.record(),screenEnd);
  const distances=closest.map(([d,...a])=>[round(d),...a]);
  return {key,hand,steps:end,frames:r.frames,inputs:r.inputs,branches:p.commands,fork:m.fork,
    ran,metres:round(ran*rules.player.run/hz),driftMm:round(drift*1000),position,first:first??null,
    warningAt,grips,uses:p.uses,enter,cover,events,closest:distances,tablet,result:r.result,
    feet:hash(feet),path:hash(path),pose:hash(poses),patrol:hash(creatures),rules:r.rules,finish:r.final};
}
function compare(run){
  for(const [a,b] of [['read','pause'],['readTent','pauseTent'],['short','open'],['short','turn'],['tent','face']]){
    for(const field of ['steps','path','patrol','events','result','closest','uses'])eq(run[a][field],run[b][field],a+' / '+b+' '+field);
    assert.notEqual(run[a].inputs,run[b].inputs);
  }
  for(const [a,b] of [['read','halt'],['box','shallow']]){
    eq(run[a].path,run[b].path);assert.notEqual(run[a].patrol,run[b].patrol);
    eq(run[b].closest[1].slice(0,3),[1.058041,38551,'patrol']);
  }
  for(const [a,b] of [['read','box'],['readTent','tent'],['back','return']]){
    eq(run[a].fork-run[b].fork,111);eq(run[a].metres,run[b].metres);
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which='both',...keys]=process.argv.slice(2),all=!keys.length||keys[0]==='all';
  const pool=await load(),answers=[],sets={};
  for(const hand of which==='both'?['left','right']:[which]){
    const run=sets[hand]={};
    for(const key of all?routes:keys){
      const v=run[key]=await trace(pool,hand,key);
      console.log('Route',hand,key,hash(v),JSON.stringify(v));answers.push(v);
    }
    if(all)compare(run);
  }
  if(which==='both')for(const [key,a] of Object.entries(sets.left)){
    const b=sets.right[key];
    for(const f of Object.keys(a).filter(f=>!['hand','inputs','branches'].includes(f)))eq(a[f],b[f],key+' '+f);
    assert.notEqual(a.inputs,b.inputs);
  }
  console.log('Routes',hash(answers),'assets',hash(pool.assets));
}
