// R606, job 463. Input only, appended to the safe seed 20 forward visit
// sidestep(early(rush(repair((await plans()).out))),1), whose last step
// is 7150 with J1 fixed and the left hand already back at rest. A smooth
// right stick turn toward the way in of H7 (the gap between the boilers),
// the left stick forward (a sneak, or one click and a run as the control),
// a second turn to face the gap, the left hand drawing the edge aside,
// and the tablet up and down on X once inside. Every packet of the base
// is the base's own object. Nothing here reads where a creature is.
// node tools/lib/trolley-cover.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,hz,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {plans} from './trolley-leave.mjs';
import {repair} from './trolley-repair.mjs';
import {rush,early,sidestep} from './trolley-repair-check.mjs';
const f=Math.fround,eq=assert.deepStrictEqual,J=JSON.stringify,mm=x=>Math.round(x*1e3)/1e3,rad=Math.PI/180;
const blend=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export const from=7150,tape='817a7830c96f4c9c67137d3b7033c4b0683435b9bacc555ef1351a735dceb2a4',code='H7';
// MEASURED: [x, z, yaw] of the body at step 7150; `check` holds the run to it.
export const start=[59.06541975268167,2.637475463341222,10.995574287603866];
// MEASURED: the edge the game stands at H7 for a body at its way in (way.js, frames' `cur`); `check` holds it.
export const edge={rest:[53.78,1.05,3.05],way:[-1,0,0],need:.2};
// The straight line from the lever to the way in meets the east end of the boilers (MEASURED: the body slid along it
// at x = 56.05). The route turns that corner here, on the line z = 3.5 of the way in.
export const corner=[56.4,3.5];

export async function visit(){return sidestep(early(rush(repair((await plans()).out))),1);}

// pace: 'sneak' (stick at `tilt`), 'walk' or 'run' (full stick; run: one click on the first step).
export function cover(base,{pace='sneak',tilt=.6,settle=30,reach=[6,5],draw=[6,5],keep=120,wait=60,read=120,stay=240,grab=true,tablet=true}={}){
  const last=base.rows.at(-1),h=map.hides.find(q=>q.code===code),speed=rules.player[pace]/hz,per=XR.turn.smooth/hz,rest=[...last.left.pos];
  eq([base.commands,hash(base.rows),base.timeline.at(-1).k,base.timeline.at(-1).label,XR.turn.mode,XR.hands.light],[tape,tape,from,'doneLever','smooth','right']);
  eq([last.left.buttons,last.right.buttons,last.left.axes,last.right.axes[2]],[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[null,null,0,0],0]);
  assert(['sneak','walk','run'].includes(pace)&&(pace!=='sneak'||(tilt>XR.stick.dead&&tilt<XR.stick.walkAt)));
  const rows=[...base.rows],timeline=[...base.timeline],labels={...base.labels},n0=rows.length,legs=[];
  let k=from,[x,z,yaw]=start;
  const send=(n,label,{axes=[0,0],turn=0,grip=rest,grab=false,click=false,x:tab=false}={})=>{
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz&&(!label||!Object.hasOwn(labels,label)),label);
    const q=structuredClone(last);q.n=n;q.left.axes.splice(2,2,...axes);q.right.axes[2]=turn;q.left.buttons[1]=+grab;q.left.buttons[3]=+click;q.left.buttons[4]=+tab;
    q.left.pos=grip.map(v=>f(v)||0);
    k+=n;rows.push(q);timeline.push({i:rows.length-1,k,label});if(label)labels[label]=k;
  };
  const many=(n,label,c)=>{for(;n>0;n-=hz)send(Math.min(n,hz),n<=hz?label:'',c);};
  // a smooth turn on the right stick to face `face` degrees (left of north on the map is +); the short way round
  const turnTo=(face,label)=>{
    let deg=((face-yaw/rad)%360+540)%360-180;const side=Math.sign(deg);deg=Math.abs(deg);
    let full=Math.floor(deg/per),part=f(deg/per-full);
    if(part<.16){full--;part=f((part+1)/2);many(1,'',{turn:-side*part});yaw+=side*part*per*rad;}
    many(full,'',{turn:-side});many(1,label,{turn:-side*part});yaw+=side*(full+part)*per*rad;
  };
  // 1. face west into the room, then the left stick: round the corner of the boilers, then along their face to the way in
  turnTo(90,'facedIn');many(settle,'readyGap');
  let click=pace==='run';
  for(const [j,[wx,wz]] of [corner,[h.ex,h.ey]].entries()){
    const c=Math.cos(yaw),s=Math.sin(yaw),dx=wx-x,dz=wz-z,L=Math.hypot(dx,dz),size=pace==='sneak'?tilt:1;
    const axes=[(dx*c-dz*s)/L*size,(dx*s+dz*c)/L*size].map(f),g=axes.map(v=>Math.abs(v)<XR.stick.dead?0:v),m=Math.hypot(...g);let n=Math.round(L/speed);
    // an axis under the dead zone is dropped by the game: the body then goes along the other one, and so does this sum
    assert(m>XR.stick.dead&&(pace==='sneak'?m<XR.stick.walkAt:m>=XR.stick.walkAt));
    x+=(g[0]*c+g[1]*s)/m*speed*n;z+=(-g[0]*s+g[1]*c)/m*speed*n;legs.push([k+n,x,z]);
    if(click){send(1,'click',{axes,click:true});click=false;n--;}
    many(n,j?'wayIn':'cornerGap',{axes});
  }
  // 2. face the gap
  turnTo(Math.atan2(-(h.x-h.ex),-(h.y-h.ey))/rad,'facedGap');many(settle,'atGap');
  // 3. the hand: rig space, forward is -z and right is +x
  const fw=[-Math.sin(yaw),-Math.cos(yaw)],rt=[Math.cos(yaw),-Math.sin(yaw)];
  const at=([wx,wy,wz])=>[(wx-x)*rt[0]+(wz-z)*rt[1],wy,-((wx-x)*fw[0]+(wz-z)*fw[1])];
  const on=at(edge.rest),far=edge.need+.03,off=at([edge.rest[0]+edge.way[0]*far,edge.rest[1],edge.rest[2]+edge.way[2]*far]);
  for(let j=1;j<=reach[0];j++)send(reach[1],j===reach[0]?'reachEdge':'',{grip:blend(rest,on,j/reach[0])});
  send(reach[1],'takeEdge',{grip:on,grab});
  for(let j=1;j<=draw[0];j++)send(draw[1],j===draw[0]?'drawnEdge':'',{grip:blend(on,off,j/draw[0]),grab});
  for(let m=keep;m>0;m-=15)send(15,m<=15?'keptEdge':'',{grip:off,grab});
  send(reach[1],'letEdge',{grip:off});
  for(let j=1;j<=reach[0];j++)send(reach[1],j===reach[0]?'handBack':'',{grip:blend(off,rest,j/reach[0])});
  many(wait,'insideGap');
  // 4. the tablet: X once up, X once down
  if(tablet){send(1,'tabletUp',{x:true});many(read,'readingTablet');send(1,'tabletDown',{x:true});}
  many(stay,'stayedGap');
  for(const [i,q] of base.rows.entries())assert(rows[i]===q);
  eq(timeline.slice(0,n0),base.timeline);
  return {...base,rows,timeline,labels,commands:hash(rows),base:base.commands,pace,yaw,legs,stands:[x,z],reachAt:[on,off],grab,next:code,opts:{...base.opts,until:k}};
}

// Offline body and rules through the recordings' own `run` (the plain lever of the planner, not the installed mesh).
export async function check(pin='fa8c93fe595be04e7e47cac77778e5886387f7461491a0024f60cdb36299e255'){
  const {engine}=await import('./dock-throw-replay.mjs'),{run}=await import('./trolley-cover-play.mjs'),plain=await import('./trolley-pass-play.mjs');
  const {api}=await engine(),base=await visit(),b=run(api,base),e=b.steps.at(-1),h=map.hides.find(q=>q.code===code);
  eq([b.summary.steps,e.slice(0,3),b.summary.result,b.events.filter(q=>q.type==='fixed').map(q=>[q.job,q.step])],[from,start,null,[['J1',6975]]]);
  // trolley-cover-play.mjs is trolley-pass-play.mjs with two lines changed so that a second spot may be entered; on the
  // base it gives what the original gives
  {const o=plain.run(api,base);eq([b.summary,b.steps,b.beats,b.frames,b.events],[o.summary,o.steps,o.beats,o.frames,o.events]);}
  const out={base:base.commands,from,start,edge,corner,gap:[h.code,h.name,h.kind,[h.x,h.y],[h.ex,h.ey],h.vs.lamp]};
  for(const [name,o] of [['sneak',{}],['run',{pace:'run'}],['open',{grab:false}]]){
    const p=cover(base,o),x=run(api,p),s=x.summary,n0=b.beats.length,L=p.labels,later=x.beats.slice(n0),end=x.steps.at(-1),at=k=>x.steps[Math.min(k,x.steps.length)-1];
    eq(x.steps.slice(0,from),b.steps);eq(x.beats.slice(0,n0),b.beats);eq(x.frames.slice(0,b.frames.length),b.frames);eq(x.events.filter(q=>q.step<=from),b.events);
    const prompts=[],phases=[],tab=x.steps.flatMap((q,i)=>i>=from&&q[8]?[i+1]:[]),used=x.steps.flatMap((q,i)=>i>=from&&q[9]?[i+1]:[]);
    for(const q of x.frames)if(q.k>from&&prompts.at(-1)?.[1]!==q.prompt)prompts.push([q.k,q.prompt]);
    for(const [i,q] of x.steps.entries())if(i>=from&&phases.at(-1)?.[1]!==q[5])phases.push([i+1,q[5],q[6]]);
    const lamp=later.map(q=>{const a=q.actors.find(c=>c.id==='lamp');return [q.t,Math.hypot(a.at[0]-q.guard[0],a.at[1]-q.guard[1]),a];}),near=lamp.reduce((a,q)=>q[1]<a[1]?q:a),edgeSeen=x.frames.find(q=>q.k>from&&q.cur?.code===code)?.cur;
    out[name]={tape:p.commands,rows:p.rows.length,planned:p.opts.until,steps:s.steps,t:s.t,result:s.result&&[s.result.reason,s.result.caughtBy??null,s.result.tCatch??null],
      labels:Object.fromEntries(Object.entries(L).filter(q=>q[1]>from)),yaws:['facedIn','facedGap'].map(l=>mm(at(L[l])[2]/rad%360)),
      legMiss:p.legs.map(([k,cx,cz])=>mm(Math.hypot(at(k)[0]-cx,at(k)[1]-cz))),atGap:at(L.atGap).slice(0,2).map(mm),
      edgeSeen:edgeSeen&&[edgeSeen.rest,edgeSeen.way,edgeSeen.need,edgeSeen.kind],
      paces:x.steps.slice(from).reduce((a,q)=>({...a,[q[4]]:(a[q[4]]??0)+1}),{}),phases,prompts,useSteps:used.length?[used[0],used.at(-1),used.length]:[],tabletSteps:tab.length?[tab[0],tab.at(-1),tab.length]:[],
      end:[mm(end[0]),mm(end[1]),end[5],end[6]],events:x.events.filter(q=>q.step>from),
      senses:later.flatMap(q=>q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t)).map(c=>[q.t,c.id,c.sees?'sees':'hears',c.mode])),
      awake:[...new Set(later.flatMap(q=>q.actors.filter(c=>c.awake).map(c=>c.id+':'+c.mode)))],
      lampNearest:[near[0],mm(near[1]),near[2].at.map(mm),near[2].mode],lampAtEnd:[lamp.at(-1)[0],mm(lamp.at(-1)[1]),lamp.at(-1)[2].at.map(mm),lamp.at(-1)[2].mode],
      sounds:Object.entries(later.flatMap(q=>q.sounds.filter(c=>!['music','creature','heartbeat','breath'].includes(c.what)).map(c=>c.what+(c.pace?':'+c.pace:''))).reduce((a,w)=>({...a,[w]:(a[w]??0)+1}),{})),
      body:s.body,rules:s.rules};
  }
  // the sneak and the run both end hidden in H7, unseen and unheard; the open hand at the same place stays outside
  eq([out.sneak.phases.at(-1),out.sneak.result,out.sneak.senses,out.sneak.legMiss,out.sneak.tabletSteps[2]],[[7876,'hidden',6],null,[],[0,0],121]);
  eq([out.run.phases.at(-1),out.run.result,out.run.senses,out.run.legMiss],[[7621,'hidden',6],null,[],[0,0]]);
  eq([out.open.phases.length,out.open.useSteps,out.open.end[2],out.open.result],[1,[],'free',null]);
  // MEASURED Dec 22, records bfe08a85: the whole report, twice the same
  if(pin)eq(hash(out),pin);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log('Trolley cover',J(await check()));
