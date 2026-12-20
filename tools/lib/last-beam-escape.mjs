// R479. Two *real* recordings starting at the title. Reuse the archived
// loss, never load it into a game. The two display schedules differ once
// the additional pre-turn picture has been drawn.
// node tools/lib/last-beam-escape.mjs GAME OLD_VISITS GLANCE NEW_VISITS REPORT [--verify]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {local} from './inset-saved.mjs';
import {sha,digest} from './locker-night.mjs';
import {model,hz,period} from './last-beam-plan.mjs';
import {glance} from './last-beam-glance.mjs';
import {sprint} from './last-beam-sprint.mjs';
import {inWindow} from './last-beam-view.mjs';
import {load,measure,sequence,finish,pageCheck,pictures} from './last-beam-read.mjs';
import {sampleBulb} from './last-beam-review.mjs';

const eq=assert.deepEqual,begin=576*hz,oldHit=577.25*hz+1;
const index=t=>t*hz/period;
const frame=(a,k)=>a.v.frames.find(f=>f.name===k);
const distance=(a,b)=>Math.hypot(a[1]-b[1],a[2]-b[2]);
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const due=([k])=>k<begin;
const planHash='4af2880c5ef13c2fac7fcbe0b3d46f52d96590c05eaf5e0b86c27a61de2c86da';

export function common(loss,run,q,measured){
  const a=loss.r,b=run.r,l=q.turned,tape=sprint(576),prefix=tape.commands.filter(due);
  eq([loss.v.id,run.v.id],['glance','sprint']);
  eq([loss.page,loss.views,loss.v.identity],[l.page,l.views,l.identity]);
  eq([run.page,run.views,run.v.identity],[measured.page,measured.views,l.identity]);
  eq([run.v.entry,run.v.start],[loss.v.entry,loss.v.start]);
  eq([l.rig,l.replies],[measured.rig,measured.replies]);
  eq([q.commands,loss.v.commands],[digest(glance().commands),q.commands]);
  eq([tape.begin,digest(tape.commands),run.v.commands,measured.walked.commands],[begin,planHash,planHash,planHash]);
  eq(prefix,glance().commands.filter(due));
  eq([digest(prefix),prefix.length],[l.walked.commands,183]);
  const actions=b.keys.slice(2).filter(due);
  eq(actions,a.keys.slice(2));
  eq(actions,prefix.flatMap(([k,g])=>g.map(c=>[k,c,false,false,true])));
  eq([actions.length,b.keys.length-2,measured.walked.groups],[228,247,192]);
  eq(b.keys.slice(actions.length+2),tape.commands.filter(([k])=>k>=begin)
    .flatMap(([k,g])=>g.map(c=>[k,c,false,false,true])));
  // The rule callback precedes the new keys and the first changed step.
  const hashes={},updates=begin/period+1;
  for(const [key,n] of Object.entries({traces:begin,inputs:updates,beats:updates,senses:updates})){
    const x=a[key].slice(0,n),y=b[key].slice(0,n);
    eq(x.length,n);eq(y.length,n);
    hashes[key]=digest(x);eq(digest(y),hashes[key],key+' before turn');
  }
  const through=s=>s.story.filter(e=>e.t<=begin/hz);
  eq(through(a),through(b));
  eq(a.beats[updates-1].body,begin);eq(b.senses[updates-1].mode,'chase');
  eq([a.traces[begin][0],b.traces[begin][0]],[begin+1,begin+1]);
  assert(distance(a.traces[begin],b.traces[begin])>0);
  assert.notEqual(a.traces[begin][4],b.traces[begin][4]);
  eq([a.traces.length,a.history[0].caughtBy,a.history[0].endT],[oldHit,'lamp',577.25]);
  eq([frame(loss,'next').phase,frame(loss,'next').body],['caught',oldHit]);
  eq([frame(run,'next').phase,frame(run,'next').body],['night',oldHit]);
  const shared=x=>x.v.frames.filter(f=>f.body<begin);
  eq(shared(loss),shared(run));
  for(const k of ['corner','aisle'])eq(l.photos[k],measured.photos[k]);
  return {groups:prefix.length,events:actions.length,commands:digest(prefix),steps:begin,updates,hashes,
    samples:shared(run).length,firstDifferent:begin+1,oldHit,remaining:(oldHit-1-begin)/hz,
    firstGap:distance(a.traces[begin],b.traces[begin]),gapAtHit:distance(a.traces[oldHit-1],b.traces[oldHit-1])};
}

// Distances are sums of actual successive positions, not nominal speed
// times duration. The guard can slide on a corner or stand still.
export function strides(run,rules){
  const {traces,inputs,beats}=run.r,parts=[];
  const {player}=rules;
  for(const [name,from,to,phase,max] of [
    ['run',576,578.5,'free',player.run],['walk',578.5,578.75,'free',player.walk],
    ['stop',578.75,579,'free',0],['enter',579,580.25,'entering',player.run]
  ]){
    const start=from*hz,end=to*hz,steps=end-start;
    let metres=0,largest=0,moving=0,short=0;
    for(let k=start;k<end;k++){
      const row=traces[k],d=distance(traces[k-1],row);
      eq([row[0],row[6],row[7],row[8],row[9]],[k+1,phase,false,false,name==='enter'?11:-1]);
      assert(d<=max/hz+1e-8,'movement jump at '+(k+1));
      metres+=d;largest=Math.max(largest,d);
      if(d>1e-8)moving++;
      if(max/hz-d>1e-8)short++;
    }
    const pace=name==='run'||name==='walk'?name:'still';
    for(let k=start/period+1;k<=end/period;k++)eq([inputs[k].pace,beats[k].pose[6]],[pace,pace]);
    if(name==='enter')eq(moving,Math.round(hz*player.hideEnter));
    else eq(moving,max?steps:0);
    parts.push({name,start:start+1,end,steps,moving,short,metres,largest});
  }
  const at=traces[580.25*hz];
  eq(at.slice(6),['hidden',false,false,11]);
  eq(distance(traces[580.25*hz-1],at),0);
  for(let k=580.25*hz;k<traces.length;k++){
    const t=traces[k];
    eq([t[0],t[6],t[9]],[k+1,'hidden',11]);
    eq(distance(t,at),0);
  }
  return parts;
}

export async function look(run,measured,q){
  const {projections}=measured,visible=[];
  const first=['corner','aisle','before'];
  for(const [i,name] of first.entries()){
    const f=frame(run,name),p=projections.find(x=>x.name===name);
    eq([f.phase,f.screen.black,f.screen.hidden,f.screen.tablet,f.torch],['night',0,0,false,false]);
    assert(p.shown&&!p.excluded&&p.head.calls&&p.bulb.calls&&p.bulb.inside);
    const v=await sampleBulb(run,p);
    // An amber patch around the projected centre, not the light the
    // creature casts on the case, wall or floor.
    assert(v.region?.inner>0&&v.region?.amber>0);
    if(i<2)eq(v,q.patches.find(y=>y.name===name));
    visible.push(v);
  }
  const away=projections.filter(p=>p.body>begin);
  eq(away.map(p=>p.body),[...seq(5,i=>begin+period*i+1),oldHit-1,
    ...seq(6,i=>oldHit+period*i),578.75*hz,578.75*hz+1]);
  for(const p of away){
    const f=frame(run,p.name);
    eq([f.phase,f.torch,f.screen.tablet,f.screen.black,f.screen.hidden],['night',false,false,0,0]);
    assert(p.shown&&p.excluded&&!p.calls&&!p.inside);
  }
  const turns=run.r.traces.slice(begin,578.75*hz+1).flatMap((row,i)=>{
    const prev=run.r.traces[begin+i-1];
    return row[4]===prev[4]&&row[5]===prev[5]?[]:
      [{step:row[0],yaw:(row[4]-prev[4])*180/Math.PI,pitch:(row[5]-prev[5])*180/Math.PI}];
  });
  eq(turns.map(t=>t.step),[34561,34576,34591,34606,34726]);
  return {visible,turns,away:away.map(p=>({name:p.name,body:p.body,behind:p.behind,
    bearing:p.head.bearing,clip:p.head.clip,calls:p.calls}))};
}

export function shelter(run,measured,loss){
  const {r}=run,{order,ending}=measured;
  eq(order,sequence(r));
  eq(order.lit,loss.order.lit);eq(order.repairs,loss.order.repairs);
  eq(order.detect,[[571,571],[575.5,577.25]]);
  eq(order.alerts,[[571,588.5]]);eq(order.warnings.at(-1),[568.75,595.5]);
  eq(order.triggers.slice(0,3),loss.order.triggers.slice(0,3));
  eq(order.triggers.slice(3),[[580.25,{what:'in hiding',spot:'H12',noisy:false}],
    [588.75,{what:'hunt ends',who:'lamp'}],[719.75,{what:'dawn',chain:true}]]);
  const events=r.story.filter(e=>e.t>=571&&!['aware'].includes(e.type));
  eq(events,[{t:571,type:'hunt',who:'lamp'},{t:571.5,type:'fixed',job:'J6'},
    {t:580.25,type:'hide',hide:'H12',forced:true},{t:588.75,type:'giveup',who:'lamp'}]);
  const {win,reason,caughtBy,jobsFixed,closeCalls,endT}=r.final.result;
  eq([win,reason,caughtBy,jobsFixed,closeCalls,endT],[true,'dawn',null,3,1,719.75]);
  const modes=[],trail=[];
  for(let k=index(576);k<=index(589);k++){
    const {t,human,near,actors}=r.beats[k],s=r.senses[k],{mode,seen,direct,path}=s;
    const hunt=s.sounds.find(e=>e.what==='heartbeat');
    if(mode!==modes.at(-1)?.[1])modes.push([t,mode]);
    eq([s.flash,human[3],human[4],seen,actors[1][2]],[false,false,false,t<=577.25,mode]);
    eq(human[1],t>=580.25?11:-1);
    eq([hunt.hunted,hunt.hiding],[t<588.75,t>=580.25]);
    assert(near.some(n=>n.who==='lamp'));
    assert(direct>0&&path>0);
    trail.push({t,mode,seen,direct,path,hunted:hunt.hunted,hidden:hunt.hiding});
  }
  eq(modes,[[576,'chase'],[577.5,'goto'],[578.75,'search'],[588.75,'patrol']]);
  // Do not mistake the display after the mouse moves on E for the
  // view from which the player could choose to press it.
  const ask='E: hide in here (Campaign tent)',out='E: get out';
  for(const [name,body] of [['walk',34711],['offer',34725],['press',34726]]){
    const f=frame(run,name);inWindow(f.dom,ask);
    eq([f.body,f.phase,f.screen.prompt,f.player.hidden,f.screen.hidden],[body,'night',ask,null,0]);
    eq(r.traces[body-1][6],'free');
  }
  eq(r.keys.filter(([k,e])=>k>=begin&&e[1]==='KeyE'),
    [[34725,['keydown','KeyE'],false,false,true],[34740,['keyup','KeyE'],false,false,true]]);
  eq(r.inputs.flatMap((v,i)=>i>=index(576)&&v.hide>=0?[[r.beats[i].t,v.hide]]:[]),[[579,11]]);
  assert(!r.inputs.slice(index(576)).some(v=>v.leave));
  eq(r.beats[index(578.75)].focus,['hide','H12',ask]);
  for(const [name,body] of [['enter',34741],['cross',34771],['flap',34801]]){
    const f=frame(run,name);
    eq([f.body,f.screen.hidden,f.player.hidden,f.torch,r.traces[body-1][6]],[body,.6,null,false,'entering']);
  }
  for(const [name,t] of [['tent',580.25],['shelter',580.5],['search',588.5],['quit',588.75],['quiet',589],['final',719.5]]){
    const f=frame(run,name);inWindow(f.dom,out);
    eq([f.t,f.body,f.phase,f.player.hidden,f.screen.hidden,f.screen.prompt,f.torch],
      [t,t*hz+1,'night','H12',1,out,false]);
  }
  eq([ending.label,ending.line,frame(run,'report').screen.last],
    ['6:00 AM',r.history[0].line,r.history[0].line]);
  eq(frame(run,'report').screen.starts,{key:true,click:true});
  return {events,modes,trail,offer:frame(run,'offer').dom,press:frame(run,'press').dom,
    request:r.inputs[index(579)],hidden:frame(run,'tent').dom,night:r.history[0]};
}

export async function audit(m,loss,run,bytes,browser){
  const q=JSON.parse(bytes),old=q.turned;
  eq([loss.page,loss.views],[old.page,old.views]);
  eq(pageCheck(m,loss,glance()),old.replies);
  eq(sequence(loss.r),old.order);eq(finish(loss,m.data),old.ending);
  eq(await pictures(loss),old.photos);
  for(const key of ['traces','inputs','beats','senses'])
    eq(digest(loss.r[key]),old.walked[key==='traces'?'path':key]);
  const measured=await measure(m,run,sprint(576),browser);
  const prefix=common(loss,run,q,measured);
  const route=strides(run,m.data.rules),vision=await look(run,measured,q);
  const tent=shelter(run,measured,old);
  return {control:sha(bytes),commands:planHash,prefix,route,vision,tent,measured};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [game,folder,glanceFile,visits,report,mode,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(!mode||mode==='--verify');
  local(folder,glanceFile,visits,report);assert.notEqual(resolve(folder),resolve(visits));
  const loss=load(folder,'glance'),run=load(visits,'sprint'),m=await model(game);
  const {launch}=await m.pkg.site.load('tools/lib/harness.mjs');
  let browser,result;
  try{
    // An empty tab for Math only, as in the earlier audit; no capture.
    browser=await launch();result=await audit(m,loss,run,read(glanceFile),browser);
  }finally{await browser?.close();m.pkg.site.clean();}
  const {measured,vision,tent,route,prefix}=result;
  console.log('Recorded',measured.walked,'same through',prefix);
  console.log('From the turn',route,'camera and bulb',JSON.stringify(vision));
  console.log('Actual hunt',tent.modes,'light readings',measured.order.detect,
    'hunted signal',measured.order.alerts,'near signal',measured.order.warnings);
  console.log('Tent',tent.offer,tent.press,tent.request,tent.hidden,'chain and report',measured.ending);
  const body=Buffer.from(JSON.stringify(result)+'\n');
  if(!mode)write(report,body,{flag:'wx',flush:true});
  assert(read(report).equals(body));
  console.log('R479 audit',sha(body));
}
