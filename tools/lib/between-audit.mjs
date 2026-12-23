// R624. Verify the installed player's clocks, packets and causes of each
// catch from the title. A geometry test is not a picture or a hearing test.
// node tools/lib/between-audit.mjs out/work/PREFIX west late
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {map,hz,per,dt,rules,hash} from './listener-walk.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {card} from './locker-gap-live.mjs';
import {engine} from './dock-throw-replay.mjs';
import {runBetween} from './trolley-pass-play.mjs';
import {plan as controls,trolleyAt} from './between-two.mjs';
import {build} from './trolley-right-live.mjs';
import {enemy as ids,visits,load} from './between-live.mjs';

const eq=assert.deepStrictEqual,deg=180/Math.PI,copy=x=>JSON.parse(JSON.stringify(x));
const h=map.hides[8],gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const near=(a,b,t,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t,id+': '+a+' vs '+b);
const named=(v,p,key)=>v.log[p.timeline.find(t=>t.label===key).i];

// R626: X toggles the tablet. On the packet that lowers it the game
// toggle is already off, but the slab is still being drawn. No earlier
// corridor schedule presses X or has a tablet interval.
export function screenAt(p,k){
  const L=p.labels;
  const up=['first','second'].some(key=>k>=L[key+'Up']&&k<L[key+'Down']);
  const down=k===L.firstDown||k===L.secondDown;
  return {up,visible:up||down,press:down||k===L.firstUp||k===L.secondUp};
}

// A caught player no longer advances the night. Count the lunge, black,
// report and title against the headset clock. No extra steps for masks.
export function packets(v,p){
  const {log,before,first,interruption:hit}=v,{timeline,rows,contact,who,after}=p;
  const {marks}=p.payload,skip=new Set(p.omit),origin=log[2].clock;
  const stop=hit?.i??rows.length-1,c=rules.stage.catch;
  const dark=Math.round((c.turn+c.face)*hz),title=dark+Math.round(c.black*hz);
  eq([hz,per,dt,dark,title,h.code,h.kind],[60,15,.25,84,180,'H9','under']);
  eq([v.stop,v.device,before,!!hit],[null,'Meta Quest 3',{phase:'title',night:0},contact!==null]);
  eq([first.phase,first.night,first.seed,first.step,first.t,first.brain,first.player.room,first.faults,first.result],
    ['night',1,425,0,0,null,'office',[],null]);
  eq(rows.slice(0,5).map(q=>[q.n,q.right.buttons[0]]),[[0,0],[60,0],[0,1],[1,0],[1,1]]);
  if(hit){
    const r=log[stop];
    eq(hit,{i:stop,clock:r.clock,step:contact,phase:'caught',t:(contact-1)/hz,result:r.result,catch:r.catch});
    eq([hit.clock,hit.catch.steps,hit.result.caughtBy],[origin+contact,0,who]);
  }
  eq(log.length,stop+1+after.length);
  let k=-hz,count=log[0].count,index=0,redraws=0,omitted=0;
  const totals={canvas:0,skipped:0,other:0},photos=[],seen=[];
  assert(Number.isSafeInteger(count)&&count>0&&Number.isSafeInteger(origin)&&origin>=hz);
  function draws(d,off,id){
    eq([d.omit,d.canvas>0,d.skipped>0,d.error],[off,!off,off,0],id+' draw');
    for(const key in totals){assert(Number.isSafeInteger(d[key])&&d[key]>=0);totals[key]+=d[key];}
  }
  for(const [i,r] of log.entries()){
    const id=p.mode+' '+i,tail=i>stop,end=!!hit&&i>=stop;
    const j=i-stop-1,q=tail?{...rows[stop],n:after[j]-(after[j-1]??0)}:rows[i];
    eq(r.controls,q,id+' controller');
    assert(Number.isSafeInteger(q.n)&&q.n>=(i<3?0:1)&&q.n<=hz);k+=q.n;
    if(!tail)eq([timeline[i].i,timeline[i].k],[i,Math.max(0,k)],id+' movement');
    const step=end?hit.step:Math.max(0,k),age=end?k-step:0;
    const phase=i<2||age>=title?'title':end?'caught':'night';
    eq([r.i,r.phase,r.game.steps,r.nightSteps,r.asked,r.clock,r.count],
      [tail?null:i,phase,step,step,step,origin+k,count],id+' clocks');
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
      ['VR sticks and hands','visible',true,2,2,'quest','right'],id+' headset');
    if(i>=2){
      const n=Math.ceil(step/per);
      eq([r.rule,r.t,r.result,r.actors.map(o=>o.id)],
        [n-Number(end),Math.max(0,n-1)*dt,end?hit.result:null,ids],id+' rules');
      const lit=p.opts.lit&&step>=p.labels.sprint;
      const {up,visible,press}=screenAt(p,step);
      eq([q.left.buttons[0],q.right.buttons[0],q.left.buttons[4],r.game.tablet,r.tabletState],
        [0,+(i===2||i===4||lit&&step===p.labels.sprint),+press,up,visible],id+' controls');
      if(phase==='night'&&step>=2)eq([r.game.torch,r.torch.on],[lit,lit],id+' light');
    }
    const off=!tail&&skip.has(i);
    draws(r.draws,off,id);
    if(off){
      omitted++;
      if(i>=5&&i<254)eq([q.n,r.game.pace,r.game.phase,r.player.room,r.player.hidden],
        [hz,'still','free','office',null],id+' office');
    }
    if(phase==='caught'){
      const t=age/hz,lunge=Math.min(1,Math.max(0,(t-c.turn*.5)/(c.face*c.lunge)));
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black,r.caught.k],
        [age,ids.indexOf(who),who,+t.toFixed(3),age>dark,+lunge.toFixed(3)],id+' catch');
    }else{eq(r.catch,null);assert(!r.caught);}
    if(end){
      eq(r.reports,log[stop].reports);eq(r.reports.length,1);
      const a=r.reports[0];
      eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win],[1,p.seed,hit.t,'caught',who,false]);
    }else eq(r.reports,[]);
    if(end||marks.includes(step)){
      assert(!off);
      const name=tail?'end-'+age:end?'interrupted':'step-'+step;
      const countMasks=phase==='night'&&!r.tabletState||(phase==='caught'&&!r.caught.black)?4:1;
      const s=v.shots[index++];
      eq([s.index,s.label,s.step,s.clock,s.frames.length,s.display.frame],[i,name,step,r.clock,countMasks,count],id+' photo');
      if(r.tabletState){
        const [f]=s.frames;
        eq([s.display.liveTablet,s.display.identical,f.mask,f.frame,f.draws,f.gl],
          [true,null,0,count,r.draws,s.display.gl],name+' original tablet');
      }else{
        eq([s.display.liveTablet,typeof s.display.identical],[undefined,'boolean']);
        for(const f of s.frames){eq(f.frame,++count);draws(f.draws,false,name);redraws++;}
      }
      if(s.display.identical===false){
        const a=v.shots[index++];
        eq([a.index,a.label,a.part,a.frames.length,a.frames[0].frame,a.frames[0].draws],
          [i,'live-'+name,'live',1,r.count,r.draws]);
      }
      if(!tail)seen.push(step);
      photos.push(name);
    }
    count++;
  }
  eq(seen,marks);eq(index,v.shots.length);
  const r=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [r.phase,r.rule,r.t,r.result,r.player,r.actors]);
  eq(r.phase,hit?'title':'night');
  eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),hit?[85,120,179]:[]);
  return {planned:rows.length,issued:stop+1,tail:after.length,origin,end:r.clock,omitted,photos:photos.length,
    redraws,totals,report:r.reports[0]?.line??null,controls:hash(log.map(q=>q.controls))};
}

// Read the unrounded interpolated roots at the end of each input.
// These are not necessarily the AI positions. Observe from outside
// the original controller replay; never steer the walk from a sighting.
export function follow(api,plan){
  const roots=[];
  const ref=runBetween({...api,makeWay(args){
    const way=api.makeWay(args);
    return {...way,frame(o){
      const result=way.frame(o),s=args.game.session;
      roots.push(s.over?null:ids.map((_,j)=>{
        const {id,x,z,awake,up}=s.creature(j,0);
        return {id,x,z,awake,up};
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
    // The full night includes the Statue stepping down. The plinth height
    // is not the root height once the first step has begun.
    const expected=shown.map(({id,awake,x,z,up},k)=>({name:id,shown:!k||awake,at:[cm(x),k?0:cm(high*up),cm(z)]}));
    eq(r.figures,expected,'rendered roots '+f.k);
    roots.push(expected);
    if(!p.payload.marks.includes(f.k))continue;
    const actors=shown.slice(1).map((a,i)=>{
      const {head:b}=r,location=[a.x,a.z],ai=v.beats[r.t/dt].track[i+1];
      const theta=Math.atan2(b.x-a.x,b.z-a.z)-b.yaw/deg;
      const bearing=Math.atan2(Math.sin(theta),Math.cos(theta))*deg;
      return {name:a.id,bearing,ai:ai.at,location,
        fromSpot:gap(location,[h.x,h.y]),fromHead:gap(location,[b.x,b.z]),lag:gap(location,ai.at)};
    });
    marks.push({step:f.k,t:r.t,yaw:r.head.yaw,actors});
  }
  eq(marks.map(q=>q.step),p.payload.marks.filter(k=>k!==v.interruption?.step));
  return {count:roots.length*ids.length,hash:hash(roots),marks};
}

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
  if(p.opts.hide){
    const down=Array.from({length:7},(_,j)=>Math.fround(start+(low-start)*(j/6)));
    const stood=p.labels.rise<=v.log.at(-1).game.steps;
    eq(heights,stood?[...down,...down.slice(0,-1).reverse()]:down);
    eq(named(v,p,'reach').controls.head[1],low);
  }else eq(heights,[Math.fround(start)]);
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
  // On a full night, allow a direction component the same maximum
  // rotation error as the body (degrees converted to radians). The
  // measured discrepancy reached 1.89e-15 after the turn out of Plant.
  if(p.mode==='morning')bound.axis=bound.angle/deg;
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
      [i*per,i*dt,-1,1,ids,actors.filter(o=>o.awake).map(o=>o.id),i===beats.length-1&&hit?s.result.catchWhile:null],id);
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
  const take=p.opts.hide&&!p.mode.endsWith('open');
  if(p.labels.takeOut!==undefined){
    // A lever continuously requests work but never sends a way pulse.
    // Account for every such step independently of the two H9 events.
    const lever=ref.actions.filter(a=>a.use).map(a=>[a.k,'free']);
    eq(uses,[[p.slide,'free'],[p.labels.takeOut,'hidden']]);
    eq(s.uses,[...uses,...lever]);
  }else{eq(uses,s.uses);eq(uses,take?[[p.slide,'free']]:[]);}
  eq(orders,take?[[s.changes[0][0]-1,s.changes[0][1],8]]:[]);
  eq(hit?.step??null,s.result?s.steps:null);
  if(hit)for(const [key,value] of Object.entries(hit.result))eq(value,s.result[key],'outcome '+key);
  const hidden=log.find(r=>r.game.phase==='hidden')?.game.steps??null;
  if(take&&p.mode!=='shelter'){
    // On the edge case the rules have noticed cover, but the first
    // rendered inside pose would be after contact. Don't claim that view.
    const beforeHit=log.find(r=>r.phase==='night'&&r.game.phase==='hidden');
    eq(beforeHit?.game.steps??null,p.mode==='edge'?null:p.labels.inside);
  }
  const close=beats.filter(b=>b.witness.hidden===8&&b.track[2].awake)
    .sort((a,b)=>a.track[2].fromCover-b.track[2].fromCover)[0];
  return {rules:beats.length,steps:s.steps,through:s.t,body:s.body,reference:s.rules,callbacks:hash(beats),
    uses,orders,changes:s.changes,firstOffer:s.offer,clipped,max,hidden,eventHash:hash(events),
    story:events.filter(e=>['hunt','giveup','caught','hide','found','chase','unhide'].includes(e.type)),
    nearest:close?{t:close.witness.t,...close.track[2]}:null};
}

// Requests only: sound is disabled on all these replays. Compare every
// music request with path distance (not drawing position or line of sight).
export function signals(v){
  const {music,stage:{catch:c}}=rules;
  eq([music,v.query.sound],[16,0]);
  const spans={lamp:[],listener:[]},hunt=[],impact=[],all=[];
  for(const {track,sounds,witness:{t}} of v.beats){
    all.push(...sounds);
    const tune=sounds.filter(s=>s.what==='music');eq(tune.length,1);
    for(const a of track.slice(1)){
      const near=tune[0].near.filter(x=>x.who===a.id);
      eq(near,a.awake&&a.path<=music?[{who:a.id,far:+a.path.toFixed(2),within:music}]:[],t+' '+a.id);
      if(!near.length)continue;
      const list=spans[a.id],last=list.at(-1);
      if(last&&last[1]===t-dt)last[1]=t;else list.push([t,t,near[0].far]);
    }
    for(const s of sounds){
      if(['sting','hunt starts'].includes(s.what))hunt.push([t,s.who,s.what]);
      if(['scream','catch hit'].includes(s.what))impact.push([t,s.who,s.what,s.after??null]);
    }
  }
  const hit=v.interruption,delay=+(c.turn/2+c.face*c.lunge).toFixed(3);
  // R626: reaching dawn also stops the night, but has no attacker.
  if(hit?.phase==='dawn')eq([hit.result.win,hit.result.caughtBy],[true,null]);
  eq(impact,hit&&hit.phase!=='dawn'?[[hit.t,hit.result.caughtBy,'scream',null],[hit.t,hit.result.caughtBy,'catch hit',delay]]:[]);
  return {count:all.length,hash:hash(all),byRule:hash(v.beats.map(b=>b.sounds)),spans,hunt,impact};
}

// Reconstruct the squeeze from the browser callback, not from how many
// pictures were saved or the last rule tag. Use the lane limits of R623.
export function lane(v){
  const inLane=([,z])=>z>=10&&z<13;
  const events=[];
  for(const q of v.beats){
    const {guard:g,t}=q.witness,[,m,l]=q.track;
    if(q.phase!=='free'||!m.awake||!l.awake||m.mode!=='chase'||l.mode!=='hunt')continue;
    if(![g,m.at,l.at].every(inLane)||!(m.at[0]<g[0]&&g[0]<l.at[0]))continue;
    events.push({t,guard:g,lamp:m.at,listener:l.at,route:[m.path,l.path],direct:[m.direct,l.direct]});
  }
  return {window:events.length?[events[0].t,events.at(-1).t,events.length]:[],events};
}

// Corrupt copies only. A test that notices the catch but misses a
// controller error, a changed sound or a different pursuer is not enough.
export function rejectChanges(v,p,ref){
  const replace=(list,k,x)=>list.map((q,i)=>i===k?x:q);
  const k=p.timeline.find(t=>t.label==='go').i,r=v.log[k];
  const wrong=patch=>({...v,log:replace(v.log,k,{...r,...patch})});
  assert.throws(()=>packets(wrong({controls:{...r.controls,n:r.controls.n+1}}),p),/controller/);
  assert.throws(()=>packets(wrong({clock:r.clock+1}),p),/clocks/);
  assert.throws(()=>rawGrips(wrong({raw:r.raw.map((x,i)=>i?x:x+1e-6)}),p),/grip/);
  const j=v.beats.length-1,b=v.beats[j],bad=patch=>({...v,beats:replace(v.beats,j,{...b,...patch})});
  for(const patch of [{sounds:b.sounds.slice(1)},{events:[...b.events,{type:'giveup'}]},
    {track:replace(b.track,2,{...b.track[2],path:b.track[2].path+.01})}]){
    assert.throws(()=>replay(bad(patch),p,ref),/rule/);
  }
  return ['packet','clock','grip','sound','event','listener path'];
}

// Verify the complete unbroken rehearsal as well as the packetised run.
// The clock used to read pixels cannot add a body or hearing opportunity.
export function audit(item,api,b){
  const {v,p,visit,observations}=item;
  eq([v.card,v.version],[card,'159.0.8154.6']);
  const net=network(v,b);eq(net,{requests:123,distinct:122});
  const timing=packets(v,p),profile=rawGrips(v,p),head=tracking(v,p);
  const original=p.offset?trolleyAt(p.offset,p.grip):p.mode==='open'?trolleyAt(0,false):controls(p.mode);
  eq(original.commands,p.original);
  const ref=follow(api,p.source),source=runBetween(api,original);
  eq({...ref.summary,tape:p.original},source.summary);
  for(const k of ['steps','events','offers','beats'])eq(ref[k],source[k],k+' vs unsplit');
  const route=replay(v,p,ref),sound=signals(v),roots=bearings(v,p,ref);
  eq([sound.count,sound.hash],[source.beats.reduce((t,b)=>t+b.sounds.length,0),hash(source.beats.flatMap(b=>b.sounds))]);
  const hit=v.interruption,between=lane(v),tests=rejectChanges(v,p,ref);
  if(!p.opts.hide){
    const range=between.window;
    assert(range.length===3);
    eq(between.events.map(x=>x.t),Array.from({length:range[2]},(_,i)=>range[0]+i*dt));
  }
  // The end-screen result is abbreviated. The last observed rules
  // callback retains the activity; replay() checked it against the night.
  const activity=v.beats.at(-1).caught;
  eq(activity,hit?ref.summary.result.catchWhile:null);
  return {mode:v.mode,visit,observations,commands:v.commands,program:v.program,original:p.original,net,timing,
    profile,head,route,sound,roots,between,tests,contact:hit?[hit.step,hit.t,hit.result.caughtBy,activity]:null};
}
export async function checks(prefix,keys){
  assert(keys.length);const b=await build(),{api}=await engine(),all=[];
  try{
    for(const mode of keys){
      const item=load(prefix+'-'+mode,mode);
      const report=audit(item,api,b);
      console.log('Audit',JSON.stringify(report));all.push(report);
    }
    console.log('Checked',keys,hash(all));
  }finally{b.site.clean();}
  return all;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,...modes]=process.argv.slice(2);assert(prefix);
  await checks(prefix,modes.length?modes:visits);
}
