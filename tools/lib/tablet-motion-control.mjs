// R506, independent reader for the short comparisons.
// node tools/lib/tablet-motion-control.mjs left|right|rail DIRECTORY
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {sha,hash,rules,hz,per} from './listener-walk.mjs';
import {setup,control} from './tablet-motion-stand.mjs';
import {assets,ranges} from './tablet-motion-read.mjs';
import {shot,feeds} from './tablet-motion-pixels.mjs';
import {load} from './tablet-motion-store.mjs';

const eq=assert.deepEqual,seq=(n,i=0)=>Array.from({length:n},(_,j)=>i+j);
const near=(a,b,err=1e-6)=>assert(Math.abs(a-b)<=err,a+' vs '+b);
const apart=(p,q)=>Math.hypot(...p.map((x,i)=>x-q[i]));
const byName=v=>Object.fromEntries(v.log.map(r=>[r.label,r]));
const toggle=new Set(['lift','lower','again','lower-away','late','lower-spent','late-again','lower-empty','relift']);
export function common(v,mode){
  const p=control(mode),{pose,light}=setup(mode);
  assets(v);
  eq([v.mode,v.eye,v.query,v.commands,v.program],[mode,p.eye,p.query,p.commands,sha(p.code)]);
  const rail=mode==='rail',first=v.opening;
  eq([hz,per,rules.dt,first.night,first.seed,first.brain],[60,15,.25,1,1,null]);
  eq(first.faults,[]);
  eq([v.final.night,v.final.seed,v.final.result],[1,1,null]);
  const names=byName(v);eq(Object.keys(names).length,v.log.length);
  let up=false,lift=0,prev,offset,frame,at=0;
  for(const [i,r] of v.log.entries()){
    const k=r.game.steps,id=r.label,press=toggle.has(id);
    eq(r.i,i);assert(Number.isSafeInteger(r.n)&&r.n>0);
    if(prev!==undefined)eq(k,prev+r.n,id+' body');
    offset??=r.clock-k;frame??=r.count;prev=k;
    eq([r.clock,r.count,r.rule,r.t],[offset+k,frame,Math.ceil(k/per),Math.floor((k-1)/per)*rules.dt],id+' time');
    eq([r.room,r.game.phase,r.game.holding,r.game.hidden,r.game.torch,r.light,r.wish.hands,r.game.cam],
      [rail?'lobby':'storage','free',-1,-1,true,light,2,0],id+' controls');
    near(r.game.x,pose[0]);near(r.game.z,pose[1]);
    eq(r.buttons[4],+press);if(press)up=!up;
    // Animation is updated on body steps. Compare the model with the
    // actual hand, live text, GL submissions and the screen readout.
    for(let j=0;j<r.n;j++){lift+=((up?1:0)-lift)*.25;if(lift<.01&&!up)lift=0;}
    eq([r.switched,r.game.tablet,!!r.words,r.tablet,!!r.eyes,!!r.tiles],[up,up,up,lift>0,lift>0,lift>0],id+' tablet');
    if(lift){
      eq([r.eyes.length,r.tiles.length,r.onHand],[2,9,true]);
      assert(r.eyes.every(e=>e.front&&Number.isFinite(e.worst)));
    }
    if(up)eq([r.words.camera,r.words.name,r.words.cameras,r.words.noPicture],[1,'Lobby',9,null]);
    eq([r.game.prompt,r.prompt,!!r.board,!!r.inside],[r.raw,r.lines.join(' | ')||null,!!r.lines.length,!!r.lines.length],id+' board');
    if(r.board)eq(r.board.fits,true,id);
    const s=v.shots[at];
    if(s?.index===i){
      eq([s.label,s.step,s.clock],[id,k,r.clock]);
      frame+=s.frames.length-1;at++;
    }
    frame++;
  }
  eq(at,v.shots.length);
  eq(v.events.map(e=>[e.step,e.t]),seq(v.log.at(-1).rule).map(j=>[j*per,j*rules.dt]));
  eq(v.final.t,v.log.at(-1).t);
  return names;
}

export function refusal(v,names){
  const why='Cloakroom rail: rail empty',until=37+150;
  assert(v.opening.hides.shut.includes('H21'));
  const milestones={before:36,press:37,refusal:38,lift:39,...Object.fromEntries(seq(11,1).map(i=>['rise-'+4*i,39+4*i])),
    held:84,nod:87,return:90,lower:91,down:111,again:112,up:152,away:162,'lower-away':163,
    'clear-away':183,last:186,expiry:187,late:188,back:191,'spent-facing':232,'lower-spent':233,
    'clear-facing':253,'late-again':254,'spent-away':298,'lower-empty':299,empty:319,'look-back':322};
  eq(v.log.map(r=>[r.label,r.game.steps]),Object.entries(milestones),'R426 timing');
  const wanted=Object.keys(milestones).filter(id=>!id.startsWith('rise-')||[4,12,24,44].includes(+id.slice(5)));
  eq(v.shots.map(s=>s.label),wanted);
  for(const r of v.log){
    const k=r.game.steps,away=(k>=162&&k<=188)||(k>=298&&k<=319),press=k===37,up=r.game.tablet;
    const raw=away?'':why,said=away&&k<until&&!up?why+'.':'',p=up?'':raw;
    eq([r.buttons[0],r.buttons[1],r.wish.use,r.use,r.edge],[+press,0,press,press,null],r.label+' press');
    eq([r.focus,r.open,r.raw,r.wheel],[away?null:'H21',away?null:false,raw,null]);
    eq([r.text,r.about,r.until],press||k>37?[why+'.','shut spot',until]:['','',-1]);
    eq([r.screen,r.said,r.lines],[p,said,[said,p].filter(Boolean)],r.label+' notice');
    if(r.words)eq(r.words.jobs,[]);
  }
  near(apart(names.press.hand,setup('rail').centre),0,.001);
  eq([names.last.until-names.last.game.steps,names.expiry.until-names.expiry.game.steps],[1,0]);
  return {press:37,reappeared:names['lower-away'].game.steps,expiry:until,
    up:v.log.filter(r=>r.game.tablet).length,hidden:v.log.filter(r=>r.game.tablet&&!r.lines.length).length};
}

export function wheel(v,names){
  const {hand,centre,radius,wheel,travel}=setup(v.mode),[x,y,z]=centre;
  const model=JSON.parse(read('data/props.json')).valve_wheel;
  eq(sha(read('public/'+model.file)),wheel);
  eq(wheel,'bce811a02becd9ae8612e33976d5894f2e24478fe3555b77691f25c3485b9908');
  const kept=['ready','lift',...seq(6).map(i=>'rise-'+i),'grip','turn-1','inspect','lower',
    ...seq(8).map(i=>'fall-'+i),'turn-2','turn-12','turn-24','finish','released','relift','checked'];
  eq(v.shots.map(s=>s.label),kept);
  eq(v.log.filter(r=>r.label.startsWith('turn-')).map(r=>r.label),seq(24,1).map(j=>'turn-'+j));
  let work=0,fixed=-1,first=null,last,mesh=120,sweep=0,worst=0;
  for(const e of v.events){
    if(e.t<2){eq(e.work,undefined);continue;}
    const earned=e.audio.filter(a=>a==='fixing');
    if(earned.length){
      eq([earned.length,e.buttons[1],e.other[1]],[1,1,0]);
      work+=rules.dt;first??=e.t;
    }
    eq(e.work,work,'charged '+e.t);assert(work<=6);
    if(work===6&&fixed<0){
      fixed=e.t;last=e.step;
      eq(e.events.filter(a=>a.type==='fixed').length,1);
      eq(e.audio.filter(a=>a==='fault fixed').length,1);
    }else assert(!e.events.some(a=>a.type==='fixed')&&!e.audio.includes('fault fixed'));
    eq(e.fixedAt,fixed);
  }
  eq(work,6);assert(fixed>=first+5.75);
  // The final snapshot only includes the last tick's notices. Check
  // the complete sequence at the rule boundary, then the persisted job.
  eq(v.events.flatMap(e=>e.events.map(a=>[a.type,a.job,e.t,e.step])),
    [['break','J4',2,2*hz],['fixed','J4',fixed,last]]);
  eq(v.final.faults,[{code:'J4',room:'storage',brokeAt:2,fixedAt:fixed,worked:6,secs:6,loud:true}]);
  for(const r of v.log){
    const id=r.label,m=r.wheel,g=m.grips[0],f=m.fault,p=m.job,j=p.left??p.parts[0].left??p.parts[0];
    const done=r.t>=fixed,closed=r.i>=names.grip.i&&r.i<names.released.i;
    const tick=v.events[r.rule-1];
    eq([f.worked,f.fixedAt],[tick.work,tick.fixedAt],id+' paid');
    eq([r.buttons[0],r.buttons[1],r.other[1],r.wish.grab,j.held],[0,+closed,0,closed,closed&&!done],id+' squeeze');
    eq([p.real,p.drawn,p.parts.length,p.parts[0].kind,m.grips.length,g.body,g.code,g.kind,m.submitted],
      [true,false,1,'wheel',1,'valve_wheel@J4','J4','turn',[0,1]],id+' one wheel');
    if(id.startsWith('turn-')){sweep+=travel/24;eq(r.n,12);}
    eq(m.sweep,sweep);
    const a=((hand==='left'?-90:90)+sweep)*Math.PI/180;
    near(apart(m.wanted,[x+radius*Math.sin(a),y+radius*Math.cos(a),z]),0);
    worst=Math.max(worst,apart(r.hand,m.wanted));assert(worst<.0005,id+' controller');
    near(m.mesh,g.value);near(p.angle,-g.value);near(120*g.progress,120-g.value);
    assert(m.mesh<=mesh+.000001&&m.mesh>=-.000001,id+' reverse');mesh=m.mesh;
    const instruction=done?'':'Turn the wheel valve shut ('+(6-f.worked).toFixed(1)+' s)';
    eq([r.focus,r.raw,r.screen,r.lines],[done?null:'J4',instruction,instruction,instruction?[instruction]:[]],id+' countdown');
    if(r.words)eq(r.words.jobs,done?[]:[{code:'J4',words:'Burst pipe (Storage)',row:2}]);
  }
  near(names.ready.wheel.mesh,120,1e-12);
  eq([sweep,mesh,names.inspect.wheel.fault.worked,names.inspect.game.tablet,
    names.released.wheel.fault.worked,names.checked.words.jobs],[120,0,.5,true,6,[]]);
  return {hand,light:names.ready.light,work,first,fixed,last,sweep,worst,
    at:names.inspect.game.steps,lower:names.lower.game.steps,turns:24};
}

export function verifyControl(run,mode){
  const {v,pixels}=run,names=common(v,mode);
  const timing=mode==='rail'?refusal(v,names):wheel(v,names);
  const boardPasses=[],feedSteps=feeds(v,boardPasses);
  assert(feedSteps.length);
  for(const k of feedSteps)assert(v.log.some(r=>r.game.steps===k&&r.game.tablet),'wrong exposure '+k);
  const rows=v.shots.map((s,i)=>({...shot(v,pixels,i),label:s.label}));
  for(const r of rows)for(const e of r.eyes)if(r.repair)assert(e.action.changed&&e.seconds.changed);
  return {rows,timing,feedSteps,boardPasses,summary:ranges(rows),data:hash(rows)};
}
export async function readControl(mode,dir){
  const run=await load(dir);
  return {...run,...verifyControl(run,mode)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...rest]=process.argv.slice(2);eq(rest,[]);
  const {v,pixels,rows,...proof}=await readControl(mode,dir);
  console.log('Verified',JSON.stringify({...proof,requests:v.requests.length}));
  console.log('Samples',JSON.stringify(rows));
}
