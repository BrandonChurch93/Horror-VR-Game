// R603. Two independent recordings from the title. Never use one eye
// from one entry and the other eye, rule time or outcome from the other.
// node tools/lib/trolley-pass-check.mjs PASS_DIRECTORY CAUGHT_DIRECTORY
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {map,hz,per,dt,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {rawGrips} from './tree-xr-device.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {engine} from './dock-throw-replay.mjs';
import {candidate} from './passage-live.mjs';
import {load,layers} from './trolley-pass-live.mjs';
import {run,compare} from './trolley-pass-play.mjs';
import {waitIndices} from './court-xr-live.mjs';
import {angle} from './trolley-look.mjs';
const eq=assert.deepStrictEqual,deg=180/Math.PI,copy=x=>JSON.parse(JSON.stringify(x));
const h=map.hides[8],ids=['statue','lamp','listener'];
const near=(a,b,t,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t,id+': '+a+' vs '+b);
const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const named=(v,p,key)=>v.log[p.timeline.find(t=>t.label===key).i];

// Read the unrounded interpolated roots at the end of each input.
// These are not necessarily the AI positions. Observe from outside
// the original controller replay; never steer the walk from a sighting.
export function follow(api,plan){
  const roots=[];
  const ref=run({...api,makeWay(args){
    const way=api.makeWay(args);
    return {...way,frame(o){
      const result=way.frame(o),s=args.game.session;
      roots.push(s.over?null:ids.map((_,j)=>{
        const {id,x,z,awake}=s.creature(j,0);
        return {id,x,z,awake};
      }));
      return result;
    }};
  }},plan);
  eq(roots.length,ref.frames.length);
  return {...ref,roots};
}

// The horizontal bearing is to the base, never proof of visibility.
// Compare all three rendered roots against the screen's rounded
// coordinates, excluding the scripted lunge (a different transform).
export function bearings(v,p,ref){
  const w=map.creatures.find(c=>c.id==='statue').wake;
  const high=Math.max(0,...map.furn.filter(f=>f.shape==='rect'&&f.x0<=w.x&&w.x<=f.x1&&
    f.y0<=w.y&&w.y<=f.y1).map(f=>f.h));
  eq(high,.5);
  const cm=x=>+x.toFixed(2)||0,roots=[],marks=[];
  for(const [j,f] of ref.frames.entries()){
    const r=v.log[f.i],shown=ref.roots[j];
    if(r.phase!=='night'){eq(shown,null);continue;}
    const expected=shown.map(({id,awake,x,z},k)=>({name:id,shown:!k||awake,at:[cm(x),k?0:high,cm(z)]}));
    eq(r.figures,expected,'rendered roots '+f.k);
    roots.push(expected);
    if(!p.payload.marks.includes(f.k))continue;
    const a=shown[1],{head:b}=r,location=[a.x,a.z],ai=v.beats[r.t/dt].track[1];
    const theta=Math.atan2(b.x-a.x,b.z-a.z)-b.yaw/deg;
    const bearing=Math.atan2(Math.sin(theta),Math.cos(theta))*deg;
    marks.push({step:f.k,t:r.t,yaw:b.yaw,bearing,ai:ai.at,location,
      fromSpot:gap(location,[h.x,h.y]),fromHead:gap(location,[b.x,b.z]),lag:gap(location,ai.at)});
  }
  eq(marks.map(q=>q.step),p.payload.marks.filter(k=>k!==v.interruption?.step));
  return {count:roots.length*ids.length,hash:hash(roots),marks};
}

// These are counts of headset updates. The measured extra draws for
// omission tests are not additional steps and must not become inputs.
export function packets(v,p){
  const {log,interruption:hit,first:f}=v,{rows,timeline,after,payload:{marks,inspect}}=p;
  // The look test takes out only the opaque shell. The original test
  // still requires all four sets of independent omission pictures.
  const surfaces=p.turn?{shell:layers.shell}:layers;
  eq(p.payload.layers,surfaces);
  const last=hit?.i??rows.length-1,origin=log[2].clock,idle=new Set(waitIndices(p));
  const c=rules.stage.catch,dark=Math.round((c.turn+c.face)*hz),title=Math.round((c.turn+c.face+c.black)*hz);
  eq([hz,per,dt,dark,title,h.code,h.kind],[60,15,.25,84,180,'H9','under']);
  eq([v.stop,v.device,v.before,!!hit],[null,'Meta Quest 3',{phase:'title',night:0},p.mode==='caught']);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,20,0,0,null,'office',[],null]);
  eq(rows.slice(0,5).map(q=>[q.n,q.right.buttons[0]]),[[0,0],[60,0],[0,1],[1,0],[1,1]]);
  const extra=[],totals={canvas:0,skipped:0,other:0},photos=[],seen=[];
  if(hit){
    const r=log[last];
    eq(hit,{i:last,clock:r.clock,step:r.game.steps,phase:r.phase,t:r.t,result:r.result,catch:r.catch});
    eq([hit.step,hit.clock,timeline[last].k,hit.catch.steps,hit.t,hit.phase,hit.result.caughtBy],
       [5026,origin+5026,5026,0,83.75,'caught','lamp']);
    let age=0;
    for(const k of after){extra.push({...rows[last],n:k-age});age=k;}
  }
  eq(log.length,last+1+extra.length);
  let count=log[0].count,k=-hz,offset=0,draws=0;
  assert(Number.isSafeInteger(count)&&count>0&&Number.isSafeInteger(origin)&&origin>=hz);
  const draw=(d,omit,id)=>{
    eq([d.omit,d.canvas>0,d.skipped>0,d.error],[omit,!omit,omit,0],id+' drawing');
    for(const key of Object.keys(totals)){
      assert(Number.isSafeInteger(d[key])&&d[key]>=0);totals[key]+=d[key];
    }
  };
  for(const [i,r] of log.entries()){
    const id=p.mode+' packet '+i,tail=i>last,end=!!hit&&i>=last,q=tail?extra[i-last-1]:rows[i];
    eq(r.controls,q,id+' controls');
    assert(Number.isSafeInteger(q.n)&&q.n>=(i<3?0:1)&&q.n<=hz);
    k+=q.n;
    if(!tail)eq([timeline[i].i,timeline[i].k],[i,Math.max(0,k)],id);
    const step=end?hit.step:Math.max(0,k),age=end?k-step:0;
    const phase=i<2||age>=title?'title':end?'caught':'night';
    eq([r.i,r.phase,r.game.steps,r.nightSteps,r.asked,r.clock,r.count],
      [tail?null:i,phase,step,step,step,origin+k,count],id+' clock');
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
      ['VR sticks and hands','visible',true,2,2,'quest','right'],id+' headset');
    if(i>=2){
      const n=Math.ceil(step/per);
      eq([r.rule,r.t,r.result,r.actors.map(o=>o.id)],
        [n-Number(end),Math.max(0,n-1)*dt,end?hit.result:null,ids],id);
      eq([q.left.buttons[0],q.right.buttons[0],r.game.tablet,r.tabletState],
        [0,+(i===2||i===4),false,false],id+' buttons');
      if(phase==='night'&&step>=2)eq([r.game.torch,r.torch.on],[false,false],id+' flashlight');
    }
    if(idle.has(i))eq([q.n,r.game.pace,r.game.phase,r.player.room,r.player.hidden],
      [hz,'still','free','office',null],id+' wait');
    draw(r.draws,idle.has(i),id);
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black],
        [age,1,'lamp',+(age/hz).toFixed(3),age>dark],id);
      const lunge=Math.min(1,Math.max(0,(age/hz-c.turn*.5)/(c.face*c.lunge)));
      eq(r.caught.k,+lunge.toFixed(3),id+' lunge');
    }else{eq(r.catch,null);assert(!r.caught);}
    if(end){
      eq(r.reports,log[last].reports);eq(r.reports.length,1);
      const a=r.reports[0];
      eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win],[1,p.seed,hit.t,'caught','lamp',false]);
    }else eq(r.reports,[]);
    if(end||marks.includes(step)){
      assert(!idle.has(i));
      const name=tail?'end-'+age:end?'interrupted':'step-'+step;
      const size=phase==='night'||(phase==='caught'&&!r.caught.black)?3:1;
      const s=v.shots[offset++];
      eq([s.index,s.label,s.step,s.clock,s.frames.length,s.display.frame],[i,name,step,r.clock,size,r.count],id+' picture');
      for(const [j,f] of s.frames.entries()){eq(f.frame,++count);draw(f.draws,false,name);draws++;}
      if(!s.display.identical){
        const a=v.shots[offset++];
        eq([a.index,a.label,a.part,a.frames.length,a.frames[0].frame,a.frames[0].draws],
           [i,'live-'+name,'live',1,r.count,r.draws]);
      }
      if(inspect.includes(step)){
        for(const [part,obj] of Object.entries(surfaces)){
          const u=v.shots[offset++];
          eq([u.index,u.label,u.clock,u.step,u.part,u.object.name,u.frames.length],
            [i,part+'-'+step,r.clock,step,part,obj,3],id+' layer');
          for(const f of u.frames){eq(f.frame,++count);draw(f.draws,false,u.label);draws++;}
        }
      }
      if(!tail)seen.push(step);
      photos.push(name);
    }
    count++;
  }
  eq(seen,marks);eq(offset,v.shots.length);
  const r=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [r.phase,r.rule,r.t,r.result,r.player,r.actors]);
  eq(r.phase,hit?'title':'night');
  eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),hit?[85,120,179]:[]);
  return {planned:rows.length,issued:last+1,tail:extra.length,origin,end:r.clock,wait:idle.size,
    photos:photos.length,redraws:draws,totals,report:r.reports[0]?.line??null,controls:hash(log.map(q=>q.controls))};
}

// Same lens check as the court route, except that this is a tracked
// kneel. Never treat lowering the headset as a crouch-button press.
export function tracking(v,p){
  const span=.063,errors={turn:0,centre:0,spacing:0},heights=[];
  const turn=(y,x=0,z=0)=>new Quaternion().setFromEuler(new Euler(x/deg,y/deg,z/deg,'YXZ'));
  const start=rules.hand.eye,low=rules.hand.crouch;
  for(const [i,r] of v.log.entries()){
    const head=r.head,g=r.rig,[x,y,z,...q]=r.controls.head;
    eq([x,z,r.controls.right.buttons[3]],[0,0,0]);
    if(heights.at(-1)!==y)heights.push(y);
    const a=turn(g.yaw).multiply(new Quaternion(...q).normalize()),b=turn(head.yaw,head.pitch,head.roll);
    const d=gap(a.toArray(),b.toArray().map(u=>a.dot(b)<0?-u:u));
    const delta={turn:4*deg*Math.asin(d/2),centre:gap([head.x,head.y,head.z],[g.x,g.y+y,g.z]),
      spacing:Math.abs(head.eyesApart-span)};
    for(const [k,n] of Object.entries(delta)){
      near(n,0,k==='turn'?2e-5:3e-7,'eye '+k+' '+i);errors[k]=Math.max(n,errors[k]);
    }
  }
  eq(heights,Array.from({length:7},(_,j)=>Math.fround(start+(low-start)*(j/6))));
  eq(named(v,p,'reach').controls.head[1],low);
  return {count:v.log.length,span,heights,errors};
}

// Check all three unrounded tracks, not just a rounded screen position
// or the actor who got a catch. The tolerances only cover the platform
// trig residuals already allowed by the walking and headset checks.
export function replay(v,p,ref){
  const {log,beats,interruption:hit}=v,{summary:s}=ref;
  eq([s.t,s.steps,s.tape,s.calls,ref.frames.length],[log.at(-1).t,log.at(-1).game.steps,p.commands,
    beats.length,(hit?.i??p.rows.length-1)-1]);
  eq(beats.length,Math.ceil(s.steps/per));
  const max={position:0,angle:0,axis:0},bound={position:2**-37,angle:2**-42,axis:2**-49};
  const diff=(x,y,type,id)=>{
    if(Object.is(x,y))return;
    near(x,y,bound[type],id);max[type]=Math.max(max[type],Math.abs(x-y));
  };
  const events=[],clipped=[],uses=[],orders=[];
  for(const [i,b] of beats.entries()){
    const {step,rule,phase,input,events:told,sounds,guardNode,track:actors,h9:open}=b;
    const {t,guard,hidden,entering,sound:noise}=b.witness,id=p.mode+' rule '+i;
    const a=copy({step,rule,t,phase,guard,hidden,entering,actors,events:told,sounds,input,open,noise,guardNode});
    const other=ref.beats[i],lamp=actors[1];
    eq([step,t,b.holding,open,actors.map(o=>o.id),b.awake,b.caught],
      [i*per,i*dt,-1,1,ids,actors.filter(o=>o.awake).map(o=>o.id),i===beats.length-1&&hit?'hidden':null],id);
    eq([b.witness.at,b.witness.node,b.witness.mode,b.witness.dist,b.witness.heard,b.witness.hide,b.direct],
      [lamp.at,lamp.node,lamp.mode,lamp.path,lamp.heard,lamp.heardHide,lamp.direct],id+' witness');
    const allow=(obj,cmp,key,type)=>{
      if(Object.is(obj[key],cmp[key]))return;
      diff(obj[key],cmp[key],type,id+' '+key);obj[key]=cmp[key];
    };
    for(const k of ['fx','fy','fup'])allow(a.input,other.input,k,'axis');
    if(i)for(const k of ['x','y'])allow(a.input,other.input,k,'position');
    for(const k of [0,1])allow(a.guard,other.guard,k,'position');
    for(const [j,c] of a.actors.entries()){
      for(const k of ['path','direct','fromCover'])allow(c,other.actors[j],k,'position');
      for(const k of [0,1])allow(c.at,other.actors[j].at,k,'position');
    }
    eq(a,other,id);for(const e of told)events.push({step,t,...e});
    if(input.hide>=0)orders.push([step,t,input.hide]);
  }
  eq(events,ref.events);
  for(const f of ref.frames){
    const r=log[f.i],g=r.game,id=p.mode+' frame '+f.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[f.k,f.t,f.phase,f.pace,f.torch,f.tablet],id);
    for(const k of ['x','z'])diff(g[k],f[k],'position',id+' '+k);
    for(const k of ['yaw','pitch'])diff(g[k],f[k]*deg,'angle',id+' '+k);
    for(const key of ['pulses','last','near','bar','inner','panel','cur'])eq(r[key],f[key],id+' '+key);
    if(r.phase!=='night')continue;
    eq(g.prompt??'',f.prompt??'',id+' request');eq(r.lines.join(' | ')||null,r.prompt);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2,id);
      if(!r.inside.every(e=>e.whole))clipped.push([g.steps,r.inside.map(e=>e.whole),r.prompt]);
    }
    if(f.i>2&&r.pulses>log[f.i-1].pulses)uses.push([g.steps,g.phase]);
  }
  eq(uses,s.uses);eq(uses,[[p.slide,'free']]);eq(orders,[[s.changes[0][0]-1,s.changes[0][1],8]]);
  if(hit)for(const [key,value] of Object.entries(hit.result))eq(value,s.result[key],'outcome '+key);
  const seen=beats.filter(b=>b.track[1].sees).map(b=>b.witness.t);
  const know=beats.find(b=>b.track[1].knows===8);
  const close=beats.filter(b=>b.witness.hidden===8&&b.track[1].awake)
    .sort((a,b)=>a.track[1].fromCover-b.track[1].fromCover)[0];
  return {rules:beats.length,steps:s.steps,through:s.t,body:s.body,reference:s.rules,callbacks:hash(beats),
    events,uses,orders,changes:s.changes,firstOffer:s.offer,clipped,max,seen,knows:know?.witness.t??null,
    nearest:{t:close.witness.t,...close.track[1]}};
}

// H9 takes a single squeeze (no pull). Inspect the actual left glove
// at rest, under pressure, held and open. Reconstruct the black entry,
// first outward-facing view and fade from their distinct clocks.
export function entry(v,p,ref){
  const mark=[h.ex,rules.hand.crouch-XR.way.hem,h.ey-XR.way.in],grip=[],fade=[];
  const at=k=>named(v,p,k),take=at('take'),inside=at('inside');
  const [[start,,enter],[end,,hide]]=ref.summary.changes;
  const seconds=XR.dark.cut,steps=seconds*hz,move=Math.round(rules.player.hideEnter*hz);
  const lag=p.mode==='sprint'?4:2;
  eq([enter,hide,steps,move,end-start,inside.game.steps],['entering','hidden',18,72,75,end+lag]);
  const short='Left grip on the edge: hide in here (Trolley under a dust sheet)';
  for(const [key,held,used] of [['reach',0,0],['take',1,1],['held',1,1],['let',0,1]]){
    const r=at(key),c=r.cur;
    eq([r.game.phase,r.game.crouch,r.player.room,r.torch.on,r.prompt,c.code,c.kind,c.mode,c.open,
      c.held,c.spent,r.near,r.pulses,r.controls.left.buttons[1],r.fit.leftShown,r.fit.rightShown],
      ['free',true,'corridor',false,short,'H9','take','in',true,!!held,!!held,true,used,held,true,true],key);
    near(gap(r.hand,mark),0,2e-6,key+' hand');near(gap(c.rest,mark),0,1e-10,key+' rest');
    eq(c.handle,c.rest);eq([c.way,c.need],[null,0]);
    grip.push([key,r.game.steps,r.pulses,gap(r.hand,mark)]);
  }
  eq(take.last,{code:'H9',mode:'in',kind:'take',open:true,step:p.slide-1});
  const bearing=Math.atan2(h.x-h.look[0],h.y-h.look[1])*deg;
  const first=v.log.find(r=>r.game.phase==='hidden');eq(first.i,inside.i);
  // index.js applies the entire elapsed display interval to the cut,
  // not just the subset of body steps after the rules changed state.
  // Each walk has a boundary immediately before the hidden transition.
  // The sprint retains its one-second packet across the transition.
  const prev=v.log[first.i-1],interval=inside.game.steps-prev.game.steps;
  eq([prev.game.phase,interval,inside.controls.n],['entering',p.mode==='sprint'?60:3,interval]);
  let veil=1;
  for(const r of v.log.filter(r=>r.phase==='night'&&r.game.steps>=start)){
    const k=r.game.steps,n=k-start+1,travel=Math.min(1,n/move),going=k<end;
    const elapsed=r.clock-v.log[r.i-1].clock;
    eq(elapsed,r.controls.n,k+' interval');
    veil=going?1:Math.max(0,veil-elapsed/steps);
    eq([r.game.phase,r.pulses,r.hide.on],[going?enter:hide,1,!going],k+' shell');
    for(const [key,want] of [['x',h.x],['z',h.y]])
      near(r.game[key],take.game[key]+(want-take.game[key])*travel,1e-10,k+' '+key);
    near(r.veil.cut,veil,1e-12,k+' entry cut');
    near(r.veil.dark,veil,1e-12,k+' veil');
    if(!going){
      eq([r.prompt,r.cur.code,r.cur.mode,r.cur.kind,r.cur.held,r.player.hidden],
        ['Left grip on the edge: get out','H9','out','take',false,'H9']);
      const want=bearing+(p.turn?angle(k,p.turn):0);
      near(Math.atan2(Math.sin((r.head.yaw-want)/deg),Math.cos((r.head.yaw-want)/deg))*deg,0,2e-5,k+' outward');
      near(r.head.y,p.low,3e-7,k+' height');
    }
    if(!fade.length||fade.at(-1)[2]!==r.veil.cut)fade.push([k,r.t,r.veil.cut]);
  }
  return {mark,grip,fade,out:inside.cur.rest,yaw:inside.head.yaw,first:inside.game.steps};
}

// Sound output is OFF. These are game requests, never evidence that
// audio played or was heard. Test the onset against the route distance,
// not distance to cover or the moving 3-D root. Keep hunt and impact
// cues separate from the ongoing proximity music for both entries.
export function warning(v){
  const {music,stage:{catch:c}}=rules;
  eq([v.query.sound,music],[0,16]);
  const periods=[],pursuit=[],impact=[],rest=[],breath=[],cloth=[],first=[];
  const delay=+(c.turn/2+c.face*c.lunge).toFixed(3);
  function span(r,t,why){
    const a=r.at(-1);
    if(a&&a[1]===t-dt&&a[2]===why)a[1]=t;else r.push([t,t,why]);
  }
  for(const b of v.beats){
    const {track,sounds,witness:{t,hidden}}=b,lamp=track[1];
    const list=what=>sounds.filter(q=>q.what===what);
    const tune=list('music');eq(tune.length,1,t+' one music update');
    const near=tune[0].near.filter(r=>r.who==='lamp');
    eq(near,lamp.awake&&lamp.path<=music?
      [{who:'lamp',far:+lamp.path.toFixed(2),within:music}]:[],t+' lamp request');
    if(near.length){
      if(!periods.length||periods.at(-1)[1]!==t-dt)first.push([t,near[0].far]);
      span(periods,t,'lamp');
    }
    for(const q of sounds){
      if(q.what==='cloth')cloth.push([t,q.why]);
      if(q.what==='breath')span(breath,t,q.how);
      if(q.what==='heartbeat'&&q.hunted)span(rest,t,'hunted');
      if(q.who!=='lamp')continue;
      if(q.what==='sting'||q.what==='hunt starts')pursuit.push([t,q.what]);
      if(q.what==='scream'||q.what==='catch hit')impact.push([t,q.what,q.after??null]);
    }
    if(hidden===8)eq(list('breath'),[{what:'breath',how:'held'}],t+' breath');
  }
  assert(periods.length);
  const y=!!v.interruption;
  eq(pursuit,y?[[82.75,'sting'],[82.75,'hunt starts']]:[],'witnessed entry');
  eq(impact,y?[[83.75,'scream',null],[83.75,'catch hit',delay]]:[],'contact requests');
  const blinds=pursuit.map(([t,name])=>{
    const r=v.log.find(r=>r.phase==='night'&&r.game.steps===t*hz+1);
    eq([r.t,r.game.phase,r.veil.cut],[t,'entering',1]);
    return [name,r.game.steps,t,v.interruption.t-t];
  });
  return {soundOutput:false,first,periods,cloth,breath,hunted:rest,pursuit,blinds,impact};
}

export function check(v,p,ref){
  const timing=packets(v,p),grips=rawGrips(v,p),eyes=tracking(v,p),route=replay(v,p,ref),hand=entry(v,p,ref);
  const change=(a,i,fn)=>a.map((b,j)=>j===i?fn(b):b);
  const edit=(i,patch)=>({...v,log:change(v.log,i,r=>({...r,...patch}))});
  const t=named(v,p,'take'),q=named(v,p,'inside');
  assert.throws(()=>packets(edit(4,{controls:p.rows[3]}),p),/controls/);
  assert.throws(()=>tracking(edit(t.i,{head:{...t.head,y:t.head.y+.001}}),p),/centre/);
  assert.throws(()=>entry(edit(t.i,{pulses:0}),p,ref),/take/);
  assert.throws(()=>entry(edit(q.i,{veil:{...q.veil,cut:q.veil.cut===0?1:0}}),p,ref),/entry cut/);
  const i=v.beats.length-1;
  const beats=change(v.beats,i,b=>({...b,track:change(b.track,2,a=>({...a,at:[0,0]}))}));
  assert.throws(()=>replay({...v,beats},p,ref),/rule /);
  const cues=warning(v),locations=bearings(v,p,ref);
  const m=q.figures.map((a,i)=>i===1?{...a,at:[0,0,0]}:a);
  assert.throws(()=>bearings(edit(q.i,{figures:m}),p,ref),/rendered roots/);
  const b=v.beats.findIndex(b=>b.sounds.find(s=>s.what==='music').near.some(q=>q.who==='lamp'));
  const mute=change(v.beats,b,r=>({...r,sounds:r.sounds.map(s=>s.what==='music'?{...s,near:[]}:s)}));
  assert.throws(()=>warning({...v,beats:mute}),/lamp request/);
  return {timing,grips,eyes,route,hand,cues,locations,rejected:['trigger','head','grip','cut','other actor','warning','drawn position']};
}
export async function inspect(items){
  const build=await candidate(),{api}=await engine();
  try{
    const refs=[],report={build:build.summary,visits:[]};
    for(const [mode,dir] of items){
      const {v,plan,visit,observations}=load(dir,mode),ref=follow(api,plan);refs.push(ref);
      const net=network(v,build),proof=check(v,plan,ref);
      report.visits.push({mode,visit,observations,net,script:v.program,tape:v.commands,version:v.version,card:v.card,...proof});
    }
    if(refs.length===2){
      const [a,b]=compare(refs);
      eq(a.route,b.route);report.shared=a.route;
    }
    return report;
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert(args.length===1||args.length===2);
  const r=await inspect(args.map((dir,i)=>[i?'caught':'pass',dir]));
  for(const a of r.visits)console.log('Verified walk',JSON.stringify(a));
  console.log('Trolley playback',hash(r));
}
