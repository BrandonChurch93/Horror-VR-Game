// R623. Repeat T9 with the game's actual controller reader and rule
// clocks. A chase in Node is not a claim about either rendered eye.
// node tools/lib/between-check.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hz,per,dt,sim,rules,hash} from './listener-walk.mjs';
import {run,runBetween,markPackets} from './trolley-pass-play.mjs';
import {plan,takes,readout,samples,trolleyAt,neighbours} from './between-two.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,clean=x=>JSON.parse(JSON.stringify(x));
const rad=Math.PI/180,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const six=x=>+x.toFixed(6),at=(v,t)=>v.beats[Math.round(t/dt)];
const tail=p=>p.rows.slice(p.timeline.findIndex(q=>q.label==='go')+1);

export function tapes(){
  const p=Object.fromEntries(Object.keys(takes).map(k=>[k,plan(k)]));
  const {west:w,dark:d,late:l,shelter:s,shoulder:b,early:e,edge:h}=p;
  const split=plan('west',true);
  for(const a of [...Object.values(p),split]){
    eq([a.seed,a.hand,a.query.seed,a.query.xrlight,a.labels.waits,a.commands],
       [425,'left',425,'right',250*hz,hash(a.rows)]);
    eq(a.rows.slice(0,w.timeline.findIndex(r=>r.label==='north')+1),
       w.rows.slice(0,w.timeline.findIndex(r=>r.label==='north')+1));
    eq(a.labels.go,a.opts.go*hz);
    let k=0;
    for(const [i,r] of a.rows.entries()){
      assert(Number.isInteger(r.n)&&r.n<=hz&&(i<=2?r.n>=0:r.n>0));
      if(i>2)k+=r.n;
      eq([a.timeline[i].i,a.timeline[i].k],[i,k]);
      for(const hand of ['left','right']){
        assert(Math.hypot(...r[hand].axes.slice(2))<=1.0000001);
        assert(r[hand].buttons.every(v=>v===0||v===1));
      }
      eq(r.head[0],0);eq(r.head[2],0);
    }
    eq(k,a.opts.until);
  }
  // The 281 s alternative is two more one-second waits, not a
  // different turn or sprint. The 279 s alternatives differ by exactly
  // one right trigger for one body step.
  const idle=w.timeline.findIndex(q=>q.label==='go');
  const held=w.rows[idle-1];
  eq(held,{...w.rows[idle],n:hz});eq(l.labels.go-w.labels.go,120);
  eq(l.rows,[...w.rows.slice(0,idle),held,held,...w.rows.slice(idle)]);
  eq(tail(l),tail(w));
  const dark=structuredClone(d.rows),first=d.timeline.findIndex(q=>q.label==='sprint');
  eq([dark[first].n,dark[first].right.buttons[0],dark[first].left.buttons[3]],[1,0,1]);
  dark[first].right.buttons[0]=1;eq(dark,w.rows);
  const close=s.timeline.findIndex(q=>q.label==='take');
  eq(s.rows.slice(close-1,close+3).map(q=>q.left.buttons[1]),[0,1,1,0]);
  eq(s.rows.filter(q=>q.left.buttons[3]),[]);
  const walk=a=>a.rows.slice(a.timeline.findIndex(q=>q.label==='go')+1,
      a.timeline.findIndex(q=>q.label==='inside')+1);
  eq([e.labels.go,h.labels.go,s.labels.go],[16575,16590,16620]);
  for(const a of [e,h,s]){
    eq(walk(a),walk(s));eq(a.labels.take-a.labels.go,265);
    const i=a.timeline.findIndex(q=>q.label==='north'),j=a.timeline.findIndex(q=>q.label==='go');
    for(const q of a.rows.slice(i+1,j+1))eq({...q,n:hz},held);
    const k=a.timeline.findIndex(q=>q.label==='inside');
    for(const q of a.rows.slice(k+1))eq({...q,n:hz},a.rows[k]);
  }
  eq(b.timeline,split.timeline);
  let different=0;
  for(const [i,r] of b.rows.entries()){
    const z=split.rows[i],copy=structuredClone(r);
    if(hash(r)!==hash(z)){
      different++;
      assert(b.timeline[i].k>b.labels.lookStart&&b.timeline[i].k<b.labels.lookEnd);
      eq(r.head.slice(0,3),z.head.slice(0,3));
      copy.head=z.head;copy.left.axes=z.left.axes;
    }
    eq(copy,z);
  }
  assert(different>0);eq(b.labels.lookLast-b.labels.lookBack,36);
  return {p,split};
}

// Feed the recorded decisions, not the controller tape, to a second
// night. On a terminal rule tick the body still takes its last step.
function replay(v){
  const {steps,beats,summary:s,plan:p}=v,cfg=structuredClone(rules);delete cfg._from;
  const night=sim.openNight(cfg,null,425,{tell:true,wish:false});
  eq([s.steps,s.calls,s.body,s.rules,s.tape],[steps.length,Math.ceil(steps.length/per),hash(steps),hash(beats),p.commands]);
  eq(beats.length,s.calls);
  for(const [i,b] of beats.entries()){
    assert(!night.done);night.tick(structuredClone(b.input));
    const guard=i?steps[b.step-1].slice(0,2):[23,37.4];
    eq([b.step,b.t,b.guard],[i*per,i*dt,guard]);
    eq(clean([night.t,night.step,night.P.hidden,night.P.entering,night.P.node,night.told,night.sounds,night.hideOpen[8]]),
      [b.t,b.rule,b.hidden,b.entering,b.guardNode,b.events,b.noise,b.open]);
    eq(clean(night.C.map(c=>[c.id,c.awake,c.mode,night.posOf(c),c.node,c.sees,c.knowsHide,c.heardAt,c.dP,c.eP])),
      b.actors.map(a=>[a.id,a.awake,a.mode,a.at,a.node,a.sees,a.knows,a.heard,a.path,a.direct]));
  }
  eq([night.t,night.done],[s.t,!!s.result]);
  if(night.done)eq(clean(night.result),clean(s.result));
  let fastest=0,turn=0,run=0,walk=0;
  for(const [i,q] of steps.entries()){
    if(i===0||q[5]!=='free')continue;
    const a=steps[i-1],stride=Math.hypot(q[0]-a[0],q[1]-a[1]);
    fastest=Math.max(fastest,stride);
    if(q[4]==='run')run++;if(q[4]==='walk')walk++;
    if(p.name!=='shoulder'||i<p.labels.sprint)turn=Math.max(turn,Math.abs(wrap(q[2]-a[2])));
    assert(!q[8]&&(q[4]==='still'?stride<.0001:stride<=rules.player[q[4]]/hz+1e-6));
  }
  assert(turn<=XR.turn.smooth*rad/hz+1e-6);
  const state=readout(v),window=state.between.map(q=>q[0]);
  const events=state.story.map(e=>[e.t,e.type,e.who??e.hide]);
  const sums=beats.map(b=>b.sounds);
  const r={name:p.name,commands:p.commands,rows:p.rows.length,used:s.steps,callbacks:s.calls,
    body:s.body,rules:s.rules,sounds:sums.flat().length,soundHash:hash(sums),events,walk,run,
    stride:six(fastest),turn:six(turn/rad),end:state.end,uses:s.uses,changes:s.changes,
    window:window.length?[window[0],window.at(-1),window.length]:[]};
  return r;
}

// Count samples in the squeeze, not elapsed time. The last sample may
// already be the catch. "West" describes the lane, not the direction
// of the headset during the look back. Never infer visibility from it.
function squeeze(v,r){
  const {name}=r, {result}=v.summary;
  const [listenerStart,lampStart,first,last,total,contact,who]=({
    west:[280.5,281.5,281.5,284.75,14,284.75,'lamp'],
    late:[281.25,283.25,283.25,285.25,9,285.25,'listener'],
    dark:[280.5,285.25,285.25,285.75,3,285.75,'lamp'],
    shoulder:[280.5,282.5,282.5,284.75,10,285,'lamp']
  })[name];
  eq(r.window,[first,last,total]);
  eq(r.end,[contact,who,'caught']);
  eq([r.used,r.callbacks],[hz*contact+1,1+contact/dt]);
  eq(r.events,[[listenerStart,'hunt','listener'],[lampStart,'hunt','lamp'],[contact,'caught',who]]);
  eq([result.tCatch,result.caughtBy,result.reason],[contact,who,'caught']);
  eq(readout(v).between.map(x=>x[0]),Array.from({length:total},(_,i)=>first+i*dt));
  const times=[];
  for(const b of v.beats){
    const [s,m,l]=b.actors,[x,z]=b.guard;
    if(b.t>=first&&b.t<=last){
      eq([s.awake,m.awake,l.awake,m.mode,l.mode,b.phase,b.hidden],[false,true,true,'chase','hunt','free',-1]);
      assert(m.at[0]<x&&x<l.at[0]);
      assert([z,m.at[1],l.at[1]].every(a=>a>=10&&a<13));
      eq(v.steps[b.step-1][4],'run');
    }
    for(const sound of b.sounds)if(['hunt starts','scream','catch hit'].includes(sound.what))
      times.push([b.t,sound.what,sound.who]);
  }
  eq(times,[[listenerStart,'hunt starts','listener'],[lampStart,'hunt starts','lamp'],
    [contact,'scream',who],[contact,'catch hit',who]]);
  eq([result.catchWhile,result.others],['travel',1]);
  const end=at(v,contact);eq(end,v.beats.at(-1));
  const a=end.actors.find(q=>q.id===who);
  const range=who==='lamp'?rules.catchR:rules.listener.touch;
  assert(a.direct<=range&&a.path<=range+1.2);
  const before=at(v,contact-dt).actors.find(q=>q.id===who);
  assert(before.direct>range);
  if(who==='lamp')assert(a.sees);else assert(contact-a.heard<=rules.listener.memory);
  const x=q=>[q.t,...[q.actors[1].at[0],q.guard[0],q.actors[2].at[0]].map(six)];
  return {first:x(at(v,first)),last:x(at(v,last)),times,
    terminal:[who,six(before.direct),six(a.direct),six(a.path),result.catchWhile]};
}

// A grip, a successful entry and a successful escape are distinct.
// The rules decide a catch just before the body updates the door phase.
function trolley(v,r){
  const {plan:p,summary:s,beats,frames,steps}=v;
  const take=p.labels.take,enter=take+6,cover=enter+75;
  const early=p.name==='early',edge=p.name==='edge';
  const frame=k=>frames.find(f=>f.label===k);
  const closed=frame('take').cur;
  eq([closed.code,closed.open,closed.mode,closed.kind,closed.rest.map(six)],['H9',true,'in','take',[32.3,.8,10.95]]);
  eq(['reach','take','held','let'].map(k=>{
    const f=frame(k);return [f.k-take,f.pulses,f.cur.held,f.focus,f.phase];
  }),[[-1,0,false,'H9','free'],[0,1,true,'H9','free'],[1,1,true,'H9','free'],[2,1,false,'H9','free']]);
  eq(r.uses,[[take,'free']]);eq([r.run,r.window],[0,[]]);
  assert(steps.slice(1).every(q=>!q[7]&&!q[8]));
  eq(steps.flatMap((q,i)=>q[9]?[i+1]:[]),[take]);
  const entry=(enter-1)/hz,hidden=(cover-1)/hz;
  const changes=[[enter,entry,'entering']];
  if(early||edge)changes.push([cover,hidden,'hidden']);
  eq(r.changes,changes);
  eq([at(v,entry).input.hide,at(v,entry).open,at(v,entry).entering],[8,1,rules.player.hideEnter]);
  const last=beats.at(-1),c=last.actors[2];
  const timeline=[[early||edge?279.5:279.75,'hunt','listener']];
  if(early||edge)timeline.push([hidden,'hide','H9']);
  if(early)timeline.push([292.25,'giveup','listener']);
  else timeline.push([edge?282.25:282.5,'caught','listener']);
  eq(r.events,timeline);
  const short={grip:take,enter,hidden:early||edge?cover:null,first:frame('inside').k};
  if(!early){
    eq(r.end,[edge?282.25:282.5,'listener','caught']);
    eq([last.phase,last.hidden,s.result.catchWhile,steps.at(-1)[5],s.steps],
       ['entering',edge?8:-1,edge?'hidden':'getting in',edge?'hidden':'entering',edge?16936:16951]);
    eq([c.mode,c.heardHide,c.heard],['hunt',edge?8:-1,edge?282.25:280.25]);
    assert(last.t-c.heard<=rules.listener.memory);
    if(edge)assert(c.path<=1.2&&last.entering<=0);
    else assert(c.path<=rules.listener.touch&&last.entering>0);
    eq(last.sounds.filter(q=>q.what==='scream'||q.what==='catch hit').map(q=>[q.what,q.who]),
       [['scream','listener'],['catch hit','listener']]);
    return {...short,catchWhile:s.result.catchWhile,heard:c.heard,heardHide:c.heardHide,path:six(c.path)};
  }
  eq([r.end,r.used,r.callbacks,s.result],[[309.75,null,null],18600,1240,null]);
  eq([frame('inside').phase,frame('inside').cur.mode,frame('inside').pulses],['hidden','out',1]);
  const safe=beats.filter(b=>b.hidden===8);
  eq([safe[0].t,safe.at(-1).t,safe.length],[282,309.75,112]);
  for(const b of safe){
    eq([b.open,b.actors[2].heardHide],[1,-1]);
    assert(b.actors.every(c=>c.knows!==8));
  }
  const pass=safe.flatMap(q=>q.actors.filter(a=>a.awake).map(a=>({t:q.t,...a})))
    .sort((a,b)=>a.fromCover-b.fromCover||a.t-b.t)[0];
  eq([pass.t,pass.id,pass.mode,pass.heard,six(pass.fromCover),six(pass.path)],
    [287.25,'listener','search',279.5,1.372344,.6665]);
  assert(pass.t-pass.heard>rules.listener.memory);
  return {...short,pass:pass.t,fromCover:six(pass.fromCover),path:six(pass.path),heard:pass.heard};
}

// Guard position and actor order below are the pre-body-step positions
// of the rules callback. Don't substitute the smoothed draw coordinates.
export function compare(api){
  const {p,split}=tapes(),v={},results=[];
  assert.throws(()=>run(api,p.west),{code:'ERR_ASSERTION'});
  for(const [name,tape] of Object.entries(p)){
    const a=runBetween(api,tape);v[name]=a;results.push(replay(a));
  }
  const {west:w,late:l,dark:d,shelter:s,shoulder:g,early:e,edge:h}=v;
  const plain=runBetween(api,split);
  for(const k of ['steps','beats','events','offers'])eq(plain[k],w[k],k);
  eq({...plain.summary,tape:w.summary.tape},w.summary);
  const end=p.west.labels.west;
  eq(w.steps.slice(0,end),d.steps.slice(0,end));
  eq(w.beats.filter(q=>q.step<end),d.beats.filter(q=>q.step<end));
  const cut=e.plan.labels.go;
  for(const b of [l,d,g,s,e,h]){
    eq(b.steps.slice(0,cut),w.steps.slice(0,cut));
    eq(b.beats.filter(q=>q.step<cut),w.beats.filter(q=>q.step<cut));
  }
  // Match each body step from the door through the last common step,
  // regardless of the wait. Never substitute a close but different path.
  for(const b of [s,e,h]){
    const track=z=>z.steps.slice(z.plan.labels.go,z.plan.labels.go+s.steps.length-s.plan.labels.go);
    eq(track(b),track(s));
    const r=results.find(r=>r.name===b.plan.name);
    r.trolley=trolley(b,r);
  }
  for(const b of [w,l,d,g]){
    eq([b.summary.uses,b.summary.changes],[[],[]]);
    const j=b.plan.labels.sprint-1;
    eq([b.steps[j][4],b.steps[j][7]],['run',b.plan.opts.lit]);
    eq(b.steps.slice(1,j).filter(q=>q[7]),[]);
    assert(b.steps.slice(j).every(q=>q[4]==='run'&&q[7]===b.plan.opts.lit));
    const r=results.find(r=>r.name===b.plan.name);
    r.squeeze=squeeze(b,r);
  }
  const gap=(a,b,i)=>Math.hypot(a.steps[i][0]-b.steps[i][0],a.steps[i][1]-b.steps[i][1]);
  let deviation=0;
  for(let i=end;i<Math.min(w.steps.length,g.steps.length);i++)deviation=Math.max(deviation,gap(g,w,i));
  const mark=g.plan.labels.lookBack-1,back=wrap(g.steps[mark][2]-w.steps[mark][2])/rad;
  const a=g.plan.labels.lookEnd-1,returnYaw=wrap(g.steps[a][2]-w.steps[a][2])/rad;
  assert(Math.abs(back+150)<.001&&Math.abs(returnYaw)<.001);
  const comparison={split:split.commands,back:six(back),returnYaw:six(returnYaw),maxPathDeviationMetres:six(deviation)};
  for(const r of results)console.log('Measured',JSON.stringify(r));
  console.log('Compared',JSON.stringify(comparison));
  return {results,comparison};
}
// Compare every step of the frame-addressable version against the
// controller rehearsal. Never substitute the last slow packet for
// contact or the first clear view in a headset.
export function sampling(api){
  const {p}=tapes(),observations=[];
  for(const [name,tape] of Object.entries(p)){
    const marked=samples(name);
    eq(marked.original,tape.commands);
    const a=runBetween(api,tape),b=runBetween(api,marked);
    eq({...b.summary,tape:a.summary.tape},a.summary);
    for(const key of ['beats','steps','offers','events'])eq(b[key],a[key],name+' '+key);
    const frames=b.frames.filter(f=>marked.marks.includes(f.k));
    eq(frames.map(f=>f.k),marked.marks);
    eq(marked.contact,b.summary.result?b.summary.steps:null);
    if(marked.contact!==null){
      eq(marked.marks.slice(-2),[marked.contact-1,marked.contact]);
      eq(frames.at(-1).t,b.summary.result.tCatch);
    }else{
      eq(frames.find(f=>f.phase==='hidden').k,tape.labels.inside);
      eq(frames.at(-1).t,309.75);
    }
    const q={name,commands:marked.commands,rows:marked.rows.length,original:tape.commands,
      body:b.summary.body,rules:b.summary.rules,marks:frames.map(f=>[f.k,f.t,f.phase])};
    observations.push(q);
    console.log('Samples',JSON.stringify(q));
    if(name!=='early')continue;
    // Same kneel at the very same hem with the hand left open.
    // It must not request a hide, even on the surviving path.
    const open=trolleyAt(0,false);
    const control=runBetween(api,open),k=open.labels.take;
    eq(control.steps.slice(0,k-1),a.steps.slice(0,k-1));
    eq(control.frames.find(f=>f.label==='take').focus,'H9');
    eq([control.summary.uses,control.summary.changes],[[],[]]);
    assert(control.steps.every(row=>row[5]==='free'&&!row[9]));
    q.open={commands:open.commands,body:control.summary.body,rules:control.summary.rules,
      end:readout(control).end,uses:control.summary.uses,changes:control.summary.changes};
    console.log('Open hand',JSON.stringify(q.open));
  }
  return observations;
}
// A quarter-second is fifteen movement steps. Test every intervening
// departure, with and without using H9. The outcome in the open is
// measured, not inferred from the outcome in cover.
export function interval(api){
  const {p}=tapes(),table=[];
  eq(trolleyAt(0),p.early);
  eq({...trolleyAt(15),name:'edge'},p.edge);
  const cut=a=>a.rows.slice(a.timeline.findIndex(q=>q.label==='go')+1,-1);
  for(let offset=0;offset<=15;offset++){
    const take=trolleyAt(offset),open=trolleyAt(offset,false);
    eq(cut(take),cut(p.early));
    const k=take.labels.take,rows=structuredClone(take.rows);
    for(const q of rows)q.left.buttons[1]=0;
    eq(open.rows,rows);eq(open.timeline,take.timeline);
    const a=runBetween(api,take),b=runBetween(api,open);
    eq(a.steps.slice(0,k-1),b.steps.slice(0,k-1));
    eq(a.summary.uses,[[k,'free']]);eq(b.summary.uses,[]);eq(b.summary.changes,[]);
    const read=v=>{
      const q=v.frames.find(f=>f.label==='take'),s=v.summary;
      eq([q.focus,q.k],['H9',k]);
      const who=s.result?.caughtBy??null,how=s.result?.catchWhile??null;
      const hide=v.beats.find(y=>y.hidden===8);
      return {end:[s.t,who,how],entry:s.changes[0]?.[1]??null,hide:hide?.t??null,
        heardHide:hide?.actors[2].heardHide??null,tape:s.tape,body:s.body,rules:s.rules};
    };
    const line={offset,go:take.labels.go,press:k,grip:read(a),open:read(b)};
    const missed=offset>=5;
    eq([line.grip.entry,line.grip.hide,line.grip.heardHide],
      [offset<6?280.75:281,offset<6?282:282.25,missed?8:-1]);
    eq(line.grip.end,missed?[282.25,'listener','hidden']:[309.75,null,null]);
    eq(line.open.end,missed?[282.25,'listener','idle']:[309.75,null,null]);
    eq([line.open.entry,line.open.hide],[null,null]);
    table.push(line);console.log('Departure',JSON.stringify(line));
    if(offset!==0)continue;
    // Negative control: a view at the hide callback would change
    // the body yaw before the source's first displayed hidden step.
    const inside=a.summary.changes.at(-1)[0];
    const test=runBetween(api,markPackets(take,[inside])),shift=[];
    eq(test.steps.length,a.steps.length);
    for(const [j,t] of test.steps.entries()){
      const ref=a.steps[j];if(t[2]!==ref[2])shift.push(j+1);
      eq(t.with(2,ref[2]),ref);
    }
    eq(shift,Array.from({length:take.labels.inside-inside},(_,i)=>inside+1+i));
    assert(shift.length>0);console.log('Premature turn',JSON.stringify(shift));
  }
  return table;
}

// Compare the last two walking callbacks in the exact same approach.
// The player stops at the same place, but the later walk contributes
// one more footstep. Compare contact to the actual last-heard time,
// not merely to a distance from the hiding spot.
export function footstep(api){
  const records=[];
  for(const offset of [4,5])for(const grip of [true,false]){
    const p=neighbours(offset,grip),raw=trolleyAt(offset,grip);
    const a=runBetween(api,raw),b=runBetween(api,p),later=offset===5;
    eq(p.original,raw.commands);
    eq({...b.summary,tape:p.original},a.summary);
    for(const k of ['steps','beats','offers','events'])eq(b[k],a[k],k);
    const frames=b.frames.filter(q=>p.marks.includes(q.k));
    eq(frames.map(f=>f.k),p.marks);
    eq(p.contact,b.summary.result?b.summary.steps:null);
    if(grip){
      eq(b.summary.changes,[[16846,280.75,'entering'],[16921,282,'hidden']]);
      eq(b.frames.find(q=>q.phase==='hidden').k,p.labels.inside);
    }else eq([b.summary.uses,b.summary.changes],[[],[]]);
    const stamps=[279.5,279.75,282,282.25];
    const sample=stamps.map(t=>{
      const q=at(b,t),c=q.actors[2];
      return [q.t,q.input.pace,q.hidden,c.heard,c.heardHide,c.mode,six(c.path),six(c.direct)];
    });
    eq(sample[0].slice(1,6),['walk',-1,279.5,-1,'hunt']);
    const last=later?279.75:279.5;
    eq(sample[1].slice(1,6),[later?'walk':'still',-1,last,-1,'hunt']);
    for(const j of [2,3])eq(sample[j].slice(2,5),[grip?8:-1,later&&grip?282:last,later&&grip?8:-1]);
    const final=at(b,282.25).actors[2],fresh=282.25-final.heard<=rules.listener.memory;
    eq(fresh,later);
    if(later){
      eq([b.summary.result.tCatch,b.summary.result.caughtBy,b.summary.result.catchWhile],
        [282.25,'listener',grip?'hidden':'idle']);
      if(grip)assert(final.path<=1.2&&final.heardHide===8);
      else assert(final.direct<=rules.listener.touch&&final.path<=rules.listener.touch+1.2);
    }else eq([b.summary.result,b.summary.t],[null,309.75]);
    const record={offset,grip,original:p.original,commands:p.commands,marks:p.marks,
      sample,stop:at(b,279.75).guard,body:b.summary.body,rules:b.summary.rules};
    eq(record.stop,records[0]?.stop??record.stop);
    records.push(record);console.log('Footsteps',JSON.stringify(record));
  }
  return records;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(process.argv[2]==='inputs'){
    eq(process.argv.length,3);const {p,split}=tapes();
    console.log('Commands',JSON.stringify([...Object.values(p),split].map(q=>[q.name,q.rows.length,q.commands])));
  }else if(process.argv[2]==='samples'){
    eq(process.argv.length,3);const {api}=await engine();
    const id=hash(sampling(api));eq(id,'28218a047619819f50b1fa33ffa2507a53c3d04a4637edeace07b7f02a8442e0');
    console.log('Sampled',id);
  }else if(process.argv[2]==='interval'){
    eq(process.argv.length,3);const {api}=await engine();
    const id=hash(interval(api));eq(id,'01f8a14af82b94be5cfaaccdd6d8991ff9d2996e64246c234eb77a7a72fd6a36');
    console.log('Interval',id);
  }else if(process.argv[2]==='neighbours'){
    eq(process.argv.length,3);const {api}=await engine();
    console.log('Adjacent',hash(footstep(api)));
  }else{
    eq(process.argv.length,2);const {api}=await engine();
    const id=hash(compare(api));eq(id,'cd3fe0c4a4e6dc0c2a8183501687b46a199fbb82aae97377555a3eae9e406ad8');
    console.log('Between checked',id);
  }
}
