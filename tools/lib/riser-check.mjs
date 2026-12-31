// R738. Ten ordinary starts. The commands are fixed before play; the
// only branch inside any replay is to stop at the game's own result.
// node tools/lib/riser-check.mjs [mode ...]     (no names: compare all)
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {dt,per,hz,rules,hash} from './listener-walk.mjs';
import {onLink} from './scaffold-xr-check.mjs';
import {guardAt,separation,metres,hiddenReach} from './listener-geometry.mjs';
import {route,modes,H} from './riser-route.mjs';
import {play} from './riser-play.mjs';
import {stage,visit} from './riser-room.mjs';

const eq=assert.deepStrictEqual,{listener:L,player:P}=rules;
const approx=(a,b,tol=1e-6)=>assert(Number.isFinite(a)&&Math.abs(a-b)<tol,a+' vs '+b);
const stamp=x=>+x.toFixed(6),deg=180/Math.PI;
const light=JSON.parse(readFileSync('config/showcase.json')).look.bake.level;
eq([hz,per,dt,P.run,P.sneak,L.touch,L.memory,L.hearRun,L.hearSneak,light],[60,15,.25,4,1,.8,2.5,20,2.5,3]);
// First audible sound since the Workshop, last, number heard, contact.
const outcomes={
  quiet:[247.5,247.75,2,247.75],sprint:[242.5,243,3,243],rush:[229.75,234.75,18,235.5],
  wait:[null,null,0,null],chase:[262.5,265.75,14,267.75],brake:[262.5,269.5,13,269.75],
  release:[null,null,0,null],clean:[262.5,265.75,14,267.75],
  hold:[262.5,265,11,null],twitch:[262.5,270,12,270]
};
eq(Object.keys(outcomes),modes);
const F=(v,label)=>v.frames.find(f=>f.label==='riser-'+label);
const at=(v,t)=>v.beats[t/dt];
const events=(v,what)=>v.beats.filter(b=>b.t>=225&&b.events.some(e=>e.type===what)).map(b=>b.t);

// Reconstruct hearing BEFORE movement and touch AFTER movement. The
// movement at an entry/exit is not a new footstep: the occupied node
// stays pinned to the cupboard through the unhide callback itself.
function listen(v){
  const {mode}=v.p,heard=[],sound=[],touch=[],chain=[],changes=[];
  let worst=0,last=at(v,224.75).actors[2].heard,prior=null,closest=null;
  eq(last,130.5);
  for(const [i,b] of v.beats.entries()){
    const {t,guard,hidden,entering,phase,noise}=b;
    if(t<225)continue;
    const old=v.beats[i-1].actors[2],now=b.actors[2];
    eq([t,b.step,b.muffled,b.water,b.haze,b.open,now.id,now.awake],[i*dt,t*hz,false,false,false,1,'listener',true]);
    const feet=guardAt(...guard,entering>0||hidden>=0||phase==='exiting'?9:-1);
    eq(feet[0],b.node);
    const before=separation(onLink({...old,t:t-dt}),feet),after=separation(onLink({...now,t}),feet);
    worst=Math.max(worst,Math.abs(after.direct-now.direct),Math.abs(after.path-now.path));
    assert(worst<2**-37,'listener range at '+t);
    const hide=b.events.some(e=>e.type==='hide');
    const r={run:L.hearRun,sneak:L.hearSneak,still:0}[b.pace];assert(Number.isFinite(r));
    const expected=hide?{node:feet[0],r:L.hearSneak,loud:false,byPlayer:true,hide:9}:
      r?{node:feet[0],r,loud:b.pace==='run',byPlayer:true,hide:-1,what:b.pace,self:true}:null;
    eq(noise,expected?[expected]:[],mode+' sound at '+t);
    const row=[t,now.mode,stamp(before.path),stamp(after.path),stamp(after.direct)];
    if(expected){
      const range=hide?metres(old.node,feet[0]):before.path;
      const sample=[t,hide?'grille':b.pace,stamp(range),expected.r];
      sound.push(sample);
      if(range<=expected.r){last=t;heard.push(sample);}
    }
    eq([now.heard,now.heardHide],[last,-1],mode+' hearing at '+t);
    const fresh=['hunt','search'].includes(now.mode)&&t-last<=L.memory;
    const got=fresh&&(hidden>=0?now.heardHide===hidden&&after.path<=hiddenReach:
      entering>0?after.path<=L.touch:after.direct<=L.touch&&after.path<=L.touch+hiddenReach);
    const caught=b.events.filter(e=>e.type==='caught').map(e=>e.who);
    eq(caught,got?['listener']:[],mode+' contact at '+t);
    if(got)touch.push(row);
    if(prior!==now.mode){changes.push([t,now.mode]);prior=now.mode;}
    if(now.mode==='search'&&(!closest||after.direct<closest.direct))closest={direct:after.direct,row};
    chain.push(row);
  }
  eq([heard[0]?.[0]??null,heard.at(-1)?.[0]??null,heard.length,touch[0]?.[0]??null],outcomes[mode],mode);
  eq(touch.length,Number(outcomes[mode][3]!==null));
  if(['hold','twitch'].includes(mode)){
    // Moving the check to the end of the rules tick would make this
    // step sound audible. The old link is still outside 2.5 metres.
    eq(chain.find(r=>r[0]===267.25),[267.25,'search',3.4577,2.26,2.183905]);
    eq(at(v,267.25).actors[2].heard,265);
    if(mode==='hold'){
      eq(changes,[[225,'patrol'],[262.5,'hunt'],[267.25,'search'],[277.25,'patrol']]);
      eq(closest.row,[270.25,'search',1.534704,1.533204,1.517491]);
      eq(at(v,270).noise,[]);eq(events(v,'giveup'),[277.25]);
    }else{
      eq(heard.at(-1),[270,'sneak',1.895233,2.5]);
      eq(touch,[[270,'hunt',1.895233,.807933,.781111]]);
    }
  }
  return {callbacks:chain.length,worst,changes,sounds:sound.length,heard:heard.length,
    first:heard[0]??null,last:heard.at(-1)??null,closest:closest?.row??null,touch,
    grille:sound.filter(r=>r[1]==='grille'),digest:hash([sound,heard,chain])};
}

function movement(v){
  const {steps,p}=v,from=p.labels.finish;
  // The Workshop route relights the hand torch after leaving the
  // scaffold. VR switches it off on the step AFTER reaching cover.
  const dark={wait:16742,hold:16637}[p.mode]??null;
  eq(steps.flatMap((s,i)=>!i||s[7]!==steps[i-1][7]?[[i+1,s[7]]]:[]),
    [[1,true],[7922,false],[8882,true],...dark?[[dark,false]]:[]]);
  const pace={},used=[];let max=0;
  for(let i=from;i<steps.length;i++){
    const [x,z,,,speed,phase,,torch,,use]=steps[i],prev=steps[i-1];
    const d=Math.hypot(x-prev[0],z-prev[1]);
    max=Math.max(d,max);assert(d<=P.run/hz+1e-6,'discontinuous motion '+(i+1));
    if(phase==='free'&&prev[5]==='free'){
      const rate=speed==='still'?0:P[speed];
      assert(d<=rate/hz+1e-6,speed+' at '+(i+1));
      pace[speed]=(pace[speed]??0)+1;
    }
    if(use)used.push(i+1);
    eq(torch,dark===null||i+1<dark);
  }
  eq(used,v.uses.slice(2).map(e=>e[0]));
  if(['wait','hold','brake','chase','clean','twitch'].includes(p.mode)){
    const a=F(v,'still'),b=F(v,'alcove'),c=F(v,'beside');
    eq([a.k,a.pace,c.focus,c.phase],[15744,'still','H10','free']);
    approx(a.x,36);approx(a.z,11.4);approx(c.x-a.x,776/hz);approx(c.z-a.z,0);
    approx(b.x-a.x,584/hz);
    if(p.mode==='hold'||p.mode==='twitch'||p.mode==='brake'){
      eq([b.pace,F(v,'brake').pace,c.pace,c.k-b.k],['run','still','sneak',193]);
      approx(c.x-b.x,3.2);
    }else eq(c.pace,p.mode==='wait'?'sneak':'run');
  }
  return {max:stamp(max),pace,used,dark};
}
function grip(v){
  const {mode}=v.p,pass=['hold','wait'].includes(mode),quiet=mode==='wait';
  const use=pass?[[quiet?16662:16555,'H10','in'],[17281,'H10','out']]:mode==='clean'?[[16044,'H10','in']]:[];
  eq(v.uses,[[7831,'H13','in'],[8819,'H13','out'],...use]);
  eq(v.changes.slice(4),pass?[[quiet?16666:16561,quiet?277.75:276,'entering',9],
    [quiet?16741:16636,quiet?279:277.25,'hidden',9],[17296,288.25,'exiting',9],[17341,289,'free',-1]]:
    mode==='clean'?[[16051,267.5,'entering',9]]:[]);
  const g=k=>F(v,k),samples=[];
  function check(label,dir,mm,pulse){
    const f=g(label),c=v.contacts.find(e=>e.k===f.k);
    eq([c.target.code,c.target.mode,c.target.held,c.use,c.target.spent,c.grab],['H10',dir,true,pulse,pulse,true]);
    const {rest,way,need,d}=c.target;
    const travel=way.reduce((sum,x,j)=>sum+x*(c.grip[j]-rest[j]),0);
    approx(travel,mm/1000);approx(d,Math.min(need,mm/1000));eq(need,dir==='in'?.2:.15);
    eq(c.closed,mm===0);eq(f.cur.handle,dir==='in'?f.bar:f.inner);
    eq(f.cur.d,d);samples.push([label,f.k,stamp(travel*1000),stamp(d*1000),pulse]);
  }
  if(pass||['chase','clean','release'].includes(mode)){
    check('first','in',0,false);check('short-199','in',199,false);
    eq(g('short-199').pulses,2);
    if(mode==='clean')check('complete','in',201,true);
    else{
      assert(!g('let-go').cur.held&&g('let-go').cur.d<.199);
      if(mode!=='chase')eq([g('closed').cur.d,g('closed').cur.held,g('closed').pulses],[0,false,2]);
    }
  }
  if(mode==='release')eq([g('again-201').cur.held,g('again-201').cur.d,g('end').pulses],[false,0,2]);
  eq(events(v,'hide'),pass?[quiet?279:277.25]:[]);eq(events(v,'unhide'),pass?[289]:[]);
  if(!pass)return {samples};
  check('again-0','in',0,false);check('again-199','in',199,false);check('again-201','in',201,true);
  check('probe-0','out',0,false);check('probe-149','out',149,false);
  eq([g('probe-home').cur.d,g('probe-home').cur.held,g('probe-home').pulses],[0,false,3]);
  check('push-0','out',0,false);check('push-149','out',149,false);check('push-151','out',151,true);
  const view=g('forward'),shell=view.opening;
  eq([view.x,view.z,shell.on,shell.i,shell.aimed,shell.byBand],[H.x,H.y,true,9,true,true]);
  const gaze=[];
  for(const [label,wish] of [['left',30],['centre',0],['right',-30],['forward',0]]){
    const f=g(label);eq([f.opening,f.phase,f.rig],[shell,'hidden',view.rig]);
    approx((f.look-view.look)*deg,wish,1e-5);gaze.push([f.k,wish]);
  }
  eq(g('check').words.jobs,[]);
  const a=g('alarm').words;
  eq([a.camera,a.cameras,a.name,a.jobs.map(o=>o.code),a.noPicture],[1,9,'Lobby',['J6'],null]);
  eq(a.lines.at(-1),'Motion sensor (Armour hall)');eq(events(v,'break'),[285.25]);
  eq([g('outside').phase,g('outside').x,g('outside').z,g('outside').opening],['free',H.ex,H.ey,null]);
  approx(g('end').x-H.ex,3);approx(g('end').z,H.ey);
  eq([g('end').phase,g('end').k,g('end').t,g('end').tablet,g('end').pulses],['free',17576,292.75,false,4]);
  return {samples,gaze,pane:shell.at,alarm:a.lines,end:[stamp(g('end').x),stamp(g('end').z)]};
}

// All routes start with the same Workshop fix. Check the actual parts,
// their travel and the alarm, not a digest of floating-point poses.
function checkClimate({p,repair}){
  const l=p.labels,start=l['hover-reset'],end=l.finish,done=l['turn-90'];
  eq(repair.map(r=>r[0]),p.timeline.filter(q=>q.k>=start&&q.k<=end).map(q=>q.k));
  eq([start,done,end],[13035,222.75*hz+1,13488]);
  let prior=-90;
  for(const [k,real,adopted,drawn,parts,light] of repair){
    const [[button,depth,pressed],[dial,angle,held]]=parts;
    eq([real,adopted,drawn,parts.length,button,pressed,dial],
      [true,true,false,2,'climate_reset@J3',null,'climate_dial@J3'], 'parts '+k);
    // The reset advances for three seconds and springs back at the dial.
    const travel=k>l.press&&k<=l.release?(k-l.press-1)/(3*hz):0;
    approx(depth,-.01*travel);
    eq(held,k>=l['hold-dial']&&k<done,'dial grip '+k);
    if(k<=l['hold-dial'])eq(angle,-90);
    else if(k<done)assert(angle>=prior&&angle<0,'dial turn '+k);
    else eq(angle,0);
    prior=angle;
    const blink=Math.floor((k-1)/per)%2===0?'#ff2a1a':'#400000';
    eq(light,k<done?blink:'#30d060','repair light '+k);
  }
}

export function test(v){
  const {mode,commands}=v.p,t=outcomes[mode][3],caught=t!==null;
  eq([v.end,v.report?.endT??null,v.report?.caughtBy??null],[caught?'caught':'night',t,caught?'listener':null]);
  if(caught)eq([v.report.jobs,v.report.win,v.steps.length],[['J3'],false,t*hz+1]);
  eq(at(v,222.75).events,[{type:'fixed',job:'J3'}]);
  checkClimate(v);
  eq(v.repair.at(-1),[13488,true,true,false,[['climate_reset@J3',0,null],['climate_dial@J3',0,false]],'#30d060']);
  return {mode,commands,body:hash(v.steps),rules:hash(v.beats),session:v.state,result:t,
    steps:v.steps.length,ticks:v.beats.length,changes:v.changes.slice(4),
    movement:movement(v),hearing:listen(v),grip:grip(v)};
}

// Compare the raw samples as well as the game states: equal positions
// alone do not establish that the hands, head or patrols were identical.
export function pairs(runs){
  const witness=[];
  for(const [a,b,k] of [['quiet','sprint',14544],['wait','chase',15744],
    ['chase','clean',16043],['brake','hold',16143],['wait','release',16650],['hold','twitch',16188]]){
    const A=runs[a],B=runs[b],n=A.p.timeline.findIndex(q=>q.k===k)+1;
    assert(n>0&&B.p.timeline[n-1].k===k);
    const prefix=r=>[r.p.rows.slice(0,n),r.steps.slice(0,k),r.beats.slice(0,Math.ceil(k/per))];
    const x=prefix(A),y=prefix(B);eq(x,y);
    assert.notDeepEqual(A.p.rows[n],B.p.rows[n]);
    witness.push([a,b,k,n,hash(x)]);
  }
  const {hold:a,twitch:b,wait:c,release:d}=runs,i=505;
  const other=structuredClone(a.p.rows);
  eq([a.p.timeline[i].k,other[i].n,other[i].left.axes[3]],[16189,1,0]);
  other[i].left.axes[3]=-.5;eq(other,b.p.rows);
  const dx=a.steps[16188][0]-b.steps[16188][0],dz=a.steps[16188][1]-b.steps[16188][1];
  approx(dx,1/hz);approx(dz,0);
  const opened=structuredClone(c.p.rows);
  for(const q of c.p.timeline)if(q.k>16650)opened[q.i].left.buttons[1]=0;
  eq(opened,d.p.rows);
  return {witness,change:[i,16189,stamp(Math.hypot(dx,dz)*1000)],button:1};
}
export async function run(names=modes){
  const f=await stage(),runs={},summary=[];
  for(const mode of names){
    const v=await play(f.lib,route(mode)),proof=test(v);runs[mode]=v;
    const vr=await visit(f,v);
    eq([vr.commands,vr.body,vr.events,vr.seal],[proof.commands,proof.body,proof.rules,proof.session]);
    if(v.report)eq(vr.age.map(x=>[x[0],x[1]]),[0,1,6,18,42,84,85].map(a=>
      [a,a===85?1:mode==='clean'?stamp(Math.max(0,(17-a)/18)):0]));
    summary.push({proof,vr:hash(vr),restart:vr.second});
    console.log('Riser',mode,hash(vr),JSON.stringify(proof));
  }
  const joint=names.length===modes.length?pairs(runs):null;
  console.log('Compared',hash({summary,joint}),JSON.stringify(joint));
  return {summary,joint};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const names=process.argv.slice(2);await run(names.length?names:modes);
}
