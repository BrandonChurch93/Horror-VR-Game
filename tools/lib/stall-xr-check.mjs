// R485. Check each complete visit against the compiled R484 opening,
// then against a new night driven by the observed pads and grip edges.
// node tools/lib/stall-xr-check.mjs GAME CONTROL PREFIX REPORT write|read
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';
import {map,rules,hz,per,dt} from './listener-walk.mjs';
import {near,point} from './plant-xr-replay.mjs';
import {sample as at,span,runPads,loadSecond} from './second-xr-replay.mjs';
import {edge,repair,stall} from './second-xr-check.mjs';
import {digest} from './locker-night.mjs';
import {receipt} from './inset-saved.mjs';
import {loadVisit,measure} from './stall-xr-pixels.mjs';

const eq=assert.deepEqual,pad=({head,left,right})=>({head,left,right});
const key=({n,label,...r})=>({n,label,...pad(r)});
const axes=r=>[...r.left.axes.slice(2),...r.right.axes.slice(2)];
const body=r=>[r.game.x,r.game.z],stamp=r=>({step:r.game.steps,t:r.t});
const round=x=>+x.toFixed(6);
const stallSpot=map.hides.find(h=>h.code==='H23');
const walkSteps=15;

export function source(game,control){
  const old=loadSecond(game,control),v=old.v;
  eq(digest(v.rows.map(key)),'4054bf04203b557544070a2f7c3ffbbdee5f07071faf2cd93704c3160749bbf3');
  eq(digest(v.beats),'571a0776308b788f0279f09360ad343959ba0209f1f8c877011f2287af1f8037');
  const night=runPads(v),base=stall(v),tap=repair(v);
  eq([night.steps,night.ticks,base.attempt,base.catchSteps,tap.fixed],[22936,1530,4,23,376]);
  return {...old,tap,base,night};
}

// A hold is allowed to be subdivided but not to move a button edge.
// Check pad states on every piece, then compare observations at the
// original endpoints. Idle draws change the page's picture counter.
export function prefix(v,old){
  const end=v.mode==='low'?'sink':'tap-release';
  const size=old.rows.indexOf(at(old,end))+1;
  const controls=old.rows.slice(0,size).map(key);
  eq([size,v.opening.samples,v.opening.controls],[v.mode==='low'?545:573,size,digest(controls)]);
  const shared=v.mode==='late'?old.rows:old.rows.slice(0,size);
  const keys=['phase','game','rig','body','source','eyes','present','asked','seen',
    'wish','intent','raw','grip','near','t','rule','player','fault','dark','edge','drawn',
    'pulses','last','shell','veil','prompt','light','mirrored','lines','litAt','boardAt','inside',
    'faults','water','torch','actors','catch','tap','piece','figures','rays'];
  let i=0,pieces=0;
  for(const expected of shared){
    let rest=expected.n,r;
    do{
      r=v.rows[i++];
      assert(r&&r.n>=0&&r.n<=rest&&(!rest||r.n>0));
      eq(pad(r),pad(expected),'controller change at '+r.label);
      rest-=r.n;
      if(rest)pieces++;
    }while(rest);
    eq(r.clock-v.rows[0].clock,expected.clock-old.rows[0].clock);
    for(const k of keys)eq(r[k],expected[k],expected.label+' / '+k);
    if(expected.label&&expected.phase==='night')eq(r.label,expected.label);
  }
  const last=v.rows[i-1],rule=last.rule;
  eq(digest(v.beats.slice(0,rule)),digest(old.beats.slice(0,rule)),'opening rules');
  return {through:last.label,batches:shared.length,additional:pieces,rule,step:last.game.steps,
    controls:digest(shared.map(key)),beats:digest(v.beats.slice(0,rule))};
}

// A floor-ray check at every movement step. The drawn yaw and location
// are interpolated at alpha zero. Use the unrounded positions from the
// replay, not the two-decimal values printed in the ordinary HUD.
export function replay(v,control){
  const lines=[];
  const run=runPads(v,{from:control.v.opening.samples,walk:v.mode==='dark',
    crouch:v.mode==='low',split:v.mode==='late',sightStep:r=>lines.push(r)});
  const first=lines.find(l=>l.clear),before=lines[lines.indexOf(first)-1];
  eq([first.step,first.t,before.step,before.clear],[22244,370.5,22243,false]);
  const windows=[];
  for(const r of lines){
    if(!r.clear)continue;
    const prev=windows.at(-1);
    if(!prev||r.step>prev.to+1)windows.push({from:r.step,to:r.step});
    else prev.to=r.step;
  }
  const sight=[];
  const index=new Map(lines.map(r=>[r.step,r]));
  for(const r of v.rows){
    if(r.phase!=='night'||r.game.steps<before.step||r.game.phase!=='free')continue;
    const p=index.get(r.game.steps);assert(p);
    point([r.rig.x,r.rig.z,r.rig.yaw],[p.x,p.z,p.yaw]);
    const [x,z]=p.root,angle=p.yaw*Math.PI/180;
    const ahead=-(x-p.x)*Math.sin(angle)-(z-p.z)*Math.cos(angle);
    sight.push({...stamp(r),label:r.label,clear:p.clear,yaw:round(p.yaw),distance:round(p.metres),
      front:round(ahead),projected:r.rays[0],lit:r.actors[0].lit,sees:r.actors[0].sees,mode:p.mode});
  }
  return {steps:run.steps,ticks:run.ticks,t:run.t,rooms:run.rooms,ran:run.ran,sneaked:run.sneaked,
    walked:run.walked??0,metres:round(run.runMetres+run.sneakMetres+(run.walkMetres??0)),
    events:run.events,actions:run.actions,nearest:run.nearest,lines:run.lines.statue,
    first,before,windows,sight,input:run.input,poses:run.poses,grid:digest(lines)};
}

// An incoming prompt on the walk past the stalls, an offer AFTER the
// tap, contact, a request and an accepted request are not the same.
// Only bound the prompt by the two actual observations around it.
function offerAgain(v){
  const pass=v.rows.find(r=>r.phase==='night'&&r.edge?.code==='H23');
  const release=at(v,'tap-release'),after=v.rows.slice(v.rows.indexOf(release));
  const n=after.findIndex(r=>r.phase==='night'&&r.edge?.code==='H23');
  assert(pass&&pass.game.steps<release.game.steps&&n>0);
  const before=after[n-1],offered=after[n];
  for(const r of [pass,offered]){
    eq([r.game.focus,r.prompt,r.game.prompt,r.edge.mode,r.edge.open,r.edge.held],
      [{kind:'hide',i:22},'Left grip on the edge, pulled open: hide in here (Middle stall)',
       r.prompt,'in',true,false]);
    eq([r.game.phase,r.left.buttons[1],r.intent.use,r.player.gettingIn,r.player.hidden,r.shell,r.pulses],
      ['free',0,false,false,null,false,2]);
  }
  assert(!before.prompt?.includes('Middle stall')&&before.game.steps<offered.game.steps);
  eq(offered.game.steps-before.game.steps,offered.n);
  return {pass:stamp(pass),before:stamp(before),offered:stamp(offered),label:offered.label};
}

export function shelter(v){
  const off=at(v,'lights-out'),released=at(v,'tap-release'),line=at(v,'middle');
  eq([released.game.steps,off.n,off.game.steps,off.right.buttons[0],off.game.torch],
    [22562,1,22563,1,false]);
  const leg=span(v,'lights-out','stay');
  for(const r of leg){
    eq([r.phase,r.game.torch,r.torch.on,r.game.tablet,r.right.buttons[0],r.left.buttons[3]],
      ['night',false,false,false,+(r===off),0],r.label);
    eq([r.left.buttons[0],r.right.buttons[1],r.right.buttons[3],r.left.buttons[4]],[0,0,0,0]);
    assert(!r.reports.length&&!r.caught);
    eq(r.faults.map(j=>[j.code,j.fixedAt]),[['J1',46],['J12',376]]);
  }
  const back=at(v,'back'),approach=at(v,'approach');
  eq([back.n,line.n,approach.n],[36,42,27]);
  eq([axes(back),axes(line),axes(approach)],[[0,1,0,0],[-1,0,0,0],[0,-.5,0,0]]);
  eq([back.game.pace,line.game.pace,approach.game.pace],['walk','walk','sneak']);
  point(body(back),[37.9,37.5]);point(body(line),[36.5,37.5]);
  point(body(approach),[stallSpot.ex,stallSpot.ey]);
  const turns=span(v,'turn-22.5','turn-180');eq(turns.length,8);
  for(const [i,r] of turns.entries()){
    eq([r.n,axes(r)],[per,[0,0,1,0]]);point(body(r),body(line));
    near(r.body.look,-(i+1)*per*XR.turn.smooth/hz);
  }
  for(const r of leg)if(!turns.includes(r)&&![back,line,approach].includes(r))eq(axes(r),[0,0,0,0]);
  const offer=offerAgain(v),pull=edge(v,'pull',false);
  assert(offer.offered.step<pull.offer.step&&pull.offer.step<pull.moves[0].step);
  const yes=at(v,'pull-accepted'),inside=leg.find(r=>r.player.hidden==='H23'),settled=at(v,'sheltered'),last=leg.at(-1);
  assert(inside&&v.first.hides.open.includes('H23'));
  eq(yes.game.phase,'entering');
  eq(inside.game.steps-yes.game.steps,Math.ceil(rules.player.hideEnter/dt)*per);
  for(const r of leg.slice(leg.indexOf(yes),leg.indexOf(inside)))
    eq([r.game.phase,r.player.gettingIn,r.veil.cut],['entering',true,1]);
  for(const r of leg.slice(leg.indexOf(inside))){
    eq([r.game.phase,r.shell,r.game.hidden,r.player.hidden,r.pulses,r.left.buttons[1]],
      ['hidden',true,22,'H23',3,0]);
    point(body(r),[stallSpot.x,stallSpot.y]);
    if(r.game.steps>=settled.game.steps)eq([r.veil.dark,r.veil.cut],[0,0]);
  }
  eq([inside.t-yes.t,settled.t-inside.t,last.t-settled.t],[1.25,.5,12]);
  eq([v.final.over,v.final.phase,v.final.player.hidden,v.final.faultsToCome],[false,'night','H23',1]);
  const events=v.beats.flatMap(b=>b.events.map(e=>({t:b.t,...e})));
  eq(events.filter(e=>e.type==='hide').map(e=>[e.t,e.hide]),[[52.25,'H7'],[inside.t,'H23']]);
  eq(events.filter(e=>['hunt','found','caught'].includes(e.type)),[]);
  const sounds=v.beats.flatMap(b=>b.sounds.filter(s=>s.what==='in hiding').map(s=>[b.t,s.spot]));
  eq(sounds,[[52.25,'H7'],[inside.t,'H23']]);
  const positions=leg.filter(r=>r.label).map(r=>({...stamp(r),label:r.label,mode:r.actors[0].mode,
    sees:r.actors[0].sees,lit:r.actors[0].lit,projected:r.rays[0]}));
  // These samples were logged once per second, but not all were
  // photographed. A projected head can be outside the shell's slit.
  const wait=leg.slice(leg.indexOf(settled)+1);
  eq(wait.length,12);
  const crossing=[];
  for(const [i,r] of wait.entries()){
    eq([r.n,r.game.steps,r.t,r.actors[0].mode,r.actors[0].sees,r.actors[0].lit],
      [hz,settled.game.steps+hz*(i+1),settled.t+i+1,'patrol',false,false]);
    if(!r.rays[0]?.some(Boolean))continue;
    crossing.push({...stamp(r),projected:r.rays[0],drawn:r.figures[0].at,
      saved:v.shots.some(s=>s.index===v.rows.indexOf(r))});
  }
  eq(crossing.map(r=>[r.step,r.projected,r.saved]),
    [[23236,[8,17],false],[23296,[42,43],false],[23356,[47,46],false]]);
  return {off:stamp(off),back:stamp(back),middle:stamp(line),approach:stamp(approach),offer,pull,
    inside:stamp(inside),settled:stamp(settled),last:stamp(last),positions,crossing,
    events:events.filter(e=>e.t>=released.t),hiddenFor:last.t-inside.t};
}

export function low(v,control){
  const base=control.tap,less=base.floorOnly.forward;
  // The shared trip already uses 'lower' when putting away the first
  // alert. Identify the click in the basin leg, never by a global label.
  const leg=span(v,'sink','list-empty-down').slice(1);
  const click=at({rows:leg},'lower'),last=at(v,'closer'),dark=at(v,'tap-dark');
  assert(leg[0]===click&&leg[1]===last&&leg[2]===dark);
  eq(click.game.steps,at(v,'sink').game.steps+1);
  eq(v.rows.filter(r=>r.right.buttons[3]).map(stamp),[stamp(click)]);
  eq(base.floorOnly.freeSteps,walkSteps);
  near(less,walkSteps*rules.player.sneak/hz);
  eq([click.n,click.right.buttons[3],last.n,last.right.buttons[3]],[1,1,walkSteps-1,0]);
  for(const r of [click,last])eq([axes(r),r.game.pace],[[0,-.5,0,0],'sneak']);
  point(body(last),base.floorOnly.last);
  for(const r of leg){
    eq([r.right.buttons[3],r.wish.crouch,r.body.low,r.game.crouch,r.intent.crouch,r.phase],
      [+(r===click),true,true,true,true,'night']);
    if(r.game.steps>=dark.game.steps){
      point(body(r),body(last));near(r.rig.y+r.head[1],rules.hand.crouch);
      eq(axes(r),[0,0,0,0]);
    }
  }
  const turn=repair(v,less);
  for(const k of ['grip','half','release','fixed','turns','work','credited'])eq(turn[k],base[k],k);
  const {eyeBounds:bounds,...sheet}=turn.cleared,{eyeBounds:old,...earlier}=base.cleared;
  eq(sheet,earlier);
  // World-to-eye projection at the new height differs in the last
  // decimal places. Each view must independently fit on both displays.
  point(bounds,old,1e-12);
  near(turn.reach.initial.metres,base.floorOnly.crouched);
  assert(turn.reach.farthest.metres<base.reach.nearest.metres);
  eq([v.final.over,v.final.phase,v.final.faultsToCome],[false,'night',1]);
  return {click:stamp(click),closer:stamp(last),forward:less,position:body(last).map(round),
    eye:round(dark.body.eye),turn,standing:base.reach,
    reduction:round(base.reach.farthest.metres-turn.reach.farthest.metres)};
}

// Calculate each light interval and travel independently of the XR
// report. Going dark between flashes is not the opaque black ending.
function lunge(i){
  const c=rules.stage.catch,t=i/hz;
  const into=(t-.5*c.turn)/(c.face*c.gutter/c.flickers);
  const slot=Math.floor(into),progress=into-slot;
  const beam=slot<0||slot>=c.flickers||progress<c.lit;
  const fraction=slot<0?0:slot>=c.flickers?1:(slot+(beam?0:(progress-c.lit)/(1-c.lit)))/c.flickers;
  return {beam,k:+fraction.toFixed(3),black:t>c.turn+c.face};
}
export function encounter(v,control){
  const loss=control.base;
  const same=at(v,'lunge-'+loss.catchSteps),caught=v.rows.filter(r=>r.phase==='caught');
  const start=caught[0],report=at(v,'report'),title=at(v,'lunge-180');
  const c=rules.stage.catch;
  eq([caught.length,caught.length/hz,loss.catchSteps,loss.hunt],[180,c.turn+c.face+c.black,23,378]);
  eq([stamp(start),start.n,body(start),start.pulses],
    [{step:loss.caught.step,t:loss.caught.t},1,body(control.v.rows.at(-1)),2]);
  eq(digest(v.beats),digest(control.v.beats));
  eq(same.caught,control.v.final.caught);
  eq(v.final,{...control.v.final,phase:'title',caught:null});
  const clock=clockText(start.t,rules.night);
  const line='Night 1: The Statue caught you at '+clock+', with 2 of '+rules.jobs.count+' faults fixed.';
  eq([report.reports.length,report.reports[0].line,report.reports[0].clock],[1,line,clock]);
  const changes=[];
  for(const [i,r] of caught.entries()){
    const q=r.catch,k=r.caught,{beam,black,k:progress}=lunge(i);
    eq([r.clock-start.clock,r.n,r.game.steps,r.asked,r.t,r.rule,r.pulses,r.reports],
      [i,1,start.game.steps,start.asked,start.t,start.rule,2,report.reports]);
    eq([k.who,k.beam,k.black,k.k,k.since,q.who,q.steps,r.game.torch,r.torch.on],
      ['statue',beam,black,progress,+(i/hz).toFixed(3),0,i,true,beam],r.label);
    eq([r.left.buttons[1],r.right.buttons[0],r.player.hidden,r.player.gettingIn],[0,0,null,false]);
    eq(axes(r),[0,i<=loss.catchSteps?-.5:0,0,0]);
    eq([r.game,r.actors,r.player],[start.game,start.actors,start.player]);
    near(r.rig.yaw,-180);point(r.head,start.head);
    if(i>0)point([r.rig.x,r.rig.z],body(start));
    if(black){eq(q.aim,null);eq(r.veil.dark,1);}
    else{
      assert(q.shown);point(q.aim.head,q.head);
      if(i>=c.turn*hz){near(q.aim.yaw,-Math.PI);near(q.aim.pitch,0);}
      if(i&&beam&&caught[i-1].caught.beam)eq(k.k,caught[i-1].caught.k);
    }
    if(!i||beam!==caught[i-1].caught.beam||black!==caught[i-1].caught.black)changes.push({i,beam,black,k:k.k});
  }
  eq(changes.filter(c=>!c.beam).length,c.flickers);
  eq([title.phase,title.clock-start.clock,report.phase,report.clock-title.clock,report.veil.dark],
    ['title',caught.length,'title',hz,0]);
  const turn=at(v,'toward-stalls'),door=at(v,'toward-door');
  eq([turn.t,turn.actors[0].lit,door.t,door.edge.code,door.edge.held],[381,true,382,'H23',false]);
  for(const r of span(v,'tap-release',start.label))eq([r.left.buttons[1],r.pulses],[0,2]);
  const offer=offerAgain(v);
  assert(offer.offered.step<=door.game.steps&&offer.offered.step<start.game.steps);
  return {at:stamp(start),offer,hunt:loss.hunt,result:v.final.result,from:start.caught.from,
    metres:start.caught.far,changes,firstBlack:caught.find(r=>r.caught.black).catch.steps,
    full:caught.find(r=>r.caught.k===1).catch.steps,steps:caught.length,line};
}

export function proof(v,mode,pixels,run){
  const frames=pixels.photos,shot=label=>{const f=frames.find(q=>q.label===label);assert(f,label);return f;};
  const seen=q=>q.eyes.every(e=>e.changed>0),heads=q=>q.eyes.every(e=>e.inside>0);
  const hit=(a,p)=>a.find(p)?.label??null;
  const angle=frames.filter(q=>q.step>=22562&&q.phase==='night'&&q.pose==='free');
  // The two paths cross at the same point and facing. Keep the actual
  // headset and both controllers, not just the nominal end of the turn.
  const doorway=label=>{
    const r=at(v,label),p=shot(label),s=run.sight.find(q=>q.step===p.step);
    assert(s&&s.label===label&&angle.includes(p)&&s.front>0);
    eq([s.yaw,s.t,s.mode,p.torch],[p.yaw,p.t,r.actors[0].mode,r.torch.on]);
    return {pose:{...pad(r),rig:r.rig},label,step:p.step,t:p.t,beam:p.torch,mode:s.mode,
      yaw:s.yaw,metres:s.distance,changed:p.eyes.map(e=>e.changed),inside:p.eyes.map(e=>e.inside)};
  };
  if(mode==='late'){
    for(const k of ['grid-before','grid-clear','tap-release','toward-stalls','toward-door','lunge-23',
      'lunge-48','lunge-84','lunge-85','lunge-179','report'])shot(k);
    const first=shot('grid-clear'),turn=shot('toward-stalls'),back=shot('toward-door');
    eq([first.step,first.t],[run.first.step,run.first.t]);
    assert(turn.front>0&&seen(turn)&&heads(turn));
    assert(back.front<0&&back.eyes.every(e=>e.changed===0));
    const caught=frames.filter(f=>f.phase==='caught');
    assert(caught[0].catchStep===0&&caught.at(-1).catchStep===179);
    for(const f of caught)eq(f.black,lunge(f.catchStep).black,f.label);
    assert(heads(shot('lunge-48'))&&heads(shot('lunge-84'))&&!shot('report').black);
    return {earliestBoth:hit(angle,seen),earliestHead:hit(angle,heads),
      lastBoth:hit(angle.slice().reverse(),seen),lastHead:hit(angle.slice().reverse(),heads),
      catchBoth:hit(caught,seen),catchHead:hit(caught,heads),samples:angle.length,catchSamples:caught.length,
      doorway:doorway('toward-stalls')};
  }
  const needed=mode==='dark'?['lights-out','middle','turn-90','near-door','stall','pull-grip','pull-short',
    'pull-request','pull-accepted','sheltered','stay']:['tap-light','tap-grip','wrist','tap-done'];
  for(const k of needed)assert(shot(k).black===(k==='pull-accepted'),k);
  return {earliestBoth:hit(angle,seen),earliestHead:hit(angle,heads),samples:angle.length,
    ...(mode==='dark'?{doorway:doorway('turn-90')}:{})};
}

export function sameView(early,late){
  eq(early.pose,late.pose,'different headset, stick or glove at the doorway');
  eq([early.beam,late.beam,early.mode,late.mode],[false,true,'patrol','chase']);
  for(const t of [early,late]){
    eq(t.yaw,round(t.pose.rig.yaw));
    eq([t.changed.length,t.inside.length],[2,2]);
    assert(t.inside.every((n,i)=>n>0&&t.changed[i]>=n));
  }
  assert(late.step>early.step&&late.t>early.t&&early.metres>late.metres);
  // The rules time is quantised. It is not the exact step difference.
  return {steps:late.step-early.step,seconds:round((late.step-early.step)/hz),ruleGap:late.t-early.t};
}

export async function inspectOne(game,control,root,mode){
  const live=loadVisit(game,control,root+'-'+mode,mode),{v}=live;
  const common=prefix(v,control.v),run=replay(v,control);
  const route=mode==='late'?encounter(v,control):mode==='low'?low(v,control):shelter(v);
  const pixels=await measure(v,live.dir),sample=proof(v,mode,pixels,run);
  return {...live.proof,batches:v.rows.length,common,run,route,pixels,sample};
}
export async function inspect(game,dir,root){
  const control=source(game,dir),v=control.v;
  const report={game:v.summary,script:v.script,card:v.card,version:v.version,iwer:v.iwer,query:v.query,
    control:control.record,ruleHash:digest(v.beats),opening:digest(v.rows.map(key))};
  for(const mode of ['late','dark','low'])report[mode]=await inspectOne(game,control,root,mode);
  report.doorway=sameView(report.dark.sample.doorway,report.late.sample.doorway);
  return report;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [game,dir,root,report,action,...extra]=process.argv.slice(2);eq(extra,[]);
  const a=await inspect(game,dir,root);
  receipt(action,report,a,'Stall VR audit');
  for(const k of ['late','dark','low']){
    const q=a[k];
    console.log(k,q.record,q.run.steps,q.run.ticks,q.pixels.photos.length,q.pixels.masked,q.pixels.eyes);
  }
}
