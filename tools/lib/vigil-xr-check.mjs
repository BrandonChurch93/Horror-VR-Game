// R582. Two complete headset visits and one input-only control.
// node tools/lib/vigil-xr-check.mjs out/work/watch440
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {candidate} from './court-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {hash,dt,hz,per,rules} from './listener-walk.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {load} from './vigil-xr-live.mjs';
import {itinerary,play,modes,visits} from './vigil-xr-route.mjs';
import {named,first,initial,history,packets,walk,alternatives} from './vigil-xr-trace.mjs';
import {drawing,inspectEyes,looking,sight,patrol} from './vigil-xr-sight.mjs';
import {door,ending} from './vigil-xr-locker.mjs';
import {clockText} from '../../src/game/session.js';
const eq=assert.deepEqual;

// Don't infer a clean finish from the fact a dawn camera came up. Follow
// the state and clock before, across, and after the rule that ended play.
export function watch(v,p){
  const get=k=>named(v,p,k),entry=get('before-entry'),step=entry.game.steps,t=step/hz;
  const paid=get('after-j11').alerts;
  const from=first,ready=t+dt*Math.ceil(rules.player.hideEnter/dt);
  const events=[],times=[],progress=[],blacked=[];
  eq([step%per,t,ready,entry.game.phase],[0,616,617.25,'free']);
  eq(paid.map(f=>[f.code,f.worked,f.fixedAt,f.secs]),
    [['J3',5,222.75,5],['J6',4,343.5,4],['J11',8,602.5,8]]);
  for(const b of v.beats.slice(initial)){
    const now=b.witness.t,id='survival '+now;
    eq(b.jobs,paid.map(f=>[f.code,f.fixedAt]),id+' repairs');
    eq([b.recorder.blind,b.recorder.flash,b.climate.haze,b.sensor.strobe,b.caught],
      [false,false,false,false,null],id+' restored service');
    eq([b.watch.office,b.watch.hidden,b.watch.mode],
      [1,now<ready?-1:21,now<t?b.input.pace:'still'],id+' rules');
    eq(b.awake,['statue','lamp','listener']);
    for(const e of b.events)events.push([now,e]);
    if(now>=t&&now<=ready)progress.push([now,b.watch.entering,b.watch.hidden,b.phase]);
  }
  eq(progress.length,1+Math.ceil(rules.player.hideEnter/dt));
  for(const [i,[now,remain,hidden]] of progress.entries()){
    eq(now,t+i*dt);eq(hidden,now<ready?-1:21);
    assert(Math.abs(remain-(rules.player.hideEnter-i*dt))<1e-10,'countdown '+now);
  }
  for(const r of v.log.slice(p.cut-1)){
    const {game:g,player:b,actors,clockText:label}=r,id='display '+r.clock;
    assert(g.steps>=from);eq(r.alerts,paid,id+' fixed');
    // The dawn camera illuminates the doors. The title has its own
    // beam too. Neither comes from the guard or affects the last patrol.
    eq([r.torch.on,g.torch,g.tablet,b.tablet,b.flashlight,r.climate.tablet,r.climate.words,b.room],
      [r.phase==='dawn'||r.phase==='title',false,false,false,false,false,null,'office'],id+' view and hand lights');
    eq([b.fixing,b.holding,b.gettingOut],[null,null,false],id);
    eq(b.hidden,r.t<ready?null:'H22',id+' hide');
    eq(b.gettingIn,r.t>=t&&r.t<ready,id+' countdown');
    eq(actors.map(c=>c.awake),[true,true,true],id+' no sleeping actor');
    eq(label,clockText(r.phase==='night'?r.t:rules.night,rules.night),id+' clock');
    if(times.at(-1)?.[1]!==label)times.push([r.t,label,g.steps]);
    if(r.veil.dark===1)blacked.push([g.steps,r.phase]);
  }
  eq([times[0][1],times.at(-2)[1],times.at(-1)[1]],['5:03 AM','5:59 AM','6:00 AM']);
  eq(v.final.result,v.interruption.result);
  return {events,times,progress,blacked,paid};
}

// The earlier R581 standing control is not a still pose inserted
// into a new world. Continue from the recorder in the same night,
// without even a new head rotation. Verify the lost night separately.
export function stationary(v,p){
  const at=named(v,p,'after-j11'),s=v.interruption,f=v.final;
  const key='The Statue',clock=clockText(s.t,rules.night);
  const line='Night 1: '+key+' caught you at '+clock+', with 3 of 3 faults fixed.';
  eq([p.mode,s.phase,s.step,s.t,s.catch.steps,s.result.win,s.result.caughtBy,s.result.jobsFixed,
    s.result.hides,s.result.faultsAtEnd,clock,f.phase,f.clock],
    ['stay','caught',40756,679.25,12,false,'statue',3,3,[],'5:39 AM','title','5:39 AM']);
  const ages=[],seen=[],sounds=[],frames=[];
  const expired=v.beats[initial-1].witness.entering;
  assert(expired<=0&&expired>-dt);
  for(const b of v.beats.slice(initial)){
    const t=b.witness.t;
    eq([b.watch.hidden,b.watch.entering,b.watch.mode,b.watch.office,b.input.hide,b.input.leave,
      b.input.tablet,b.input.flash,b.recorder.blind,b.witness.guard,b.jobs],
      [-1,expired,'still',1,-1,false,false,false,false,[at.game.x,at.game.z],[['J3',222.75],['J6',343.5],['J11',602.5]]],String(t));
    for(const e of b.events)if(['hunt','caught','hide'].includes(e.type))seen.push([t,e.type,e.who]);
    for(const a of b.sounds)if(['dawn','hunt starts','scream','catch hit'].includes(a.what))sounds.push([t,a]);
  }
  eq(seen,[[677.25,'hunt','statue'],[679.25,'caught','statue']]);
  const c=rules.stage.catch;
  eq(sounds,[[677.25,{what:'hunt starts',who:'statue'}],[s.t,{what:'scream',who:'statue'}],
    [s.t,{what:'catch hit',who:'statue',after:+(.5*c.turn+c.face*c.gutter).toFixed(3)}]]);
  for(const r of v.log.slice(p.cut)){
    eq(r.controls,{...at.controls,n:r.controls.n},'unchanged input');
    eq([r.game.x,r.game.z,r.game.phase,r.pulses,r.player.hidden,r.alerts,r.game.torch,r.game.tablet],
      [at.game.x,at.game.z,'free',6,null,at.alerts,false,false]);
    eq(r.clockText,clockText(r.t,rules.night));
    if(r.phase==='night'){eq([r.torch.on,r.head],[false,at.head]);continue;}
    const age=r.clock-v.log[2].clock-s.step,title=age>=hz*3;
    ages.push(age);
    eq([r.isTitle,r.phase,r.summaryLine,r.reports.length,r.reports[0].line,r.reports[0].jobsFixed,
      r.reports[0].clock,r.reports[0].caughtBy,r.title.includes(line)],
      [title,title?'title':'caught',title?line:'',1,line,3,clock,'statue',title]);
    if(title)eq(r.torch.on,true);
    else{
      const stage=(age/hz-c.turn/2)/(c.face*c.gutter/c.flickers);
      const beam=stage<0||stage>=c.flickers||stage%1<c.lit;
      const black=age>Math.round((c.turn+c.face)*hz);
      eq([r.caught.name,r.caught.who,r.caught.since,r.caught.black,r.caught.beam,r.torch.on,r.veil.dark],
        [key,'statue',+(age/hz).toFixed(3),black,beam,beam,+black]);
    }
    frames.push({age,phase:r.phase,black:r.caught?.black??false,veil:r.veil.dark,beam:r.caught?.beam??null});
  }
  eq(ages,[12,18,36,72,84,85,120,180,240]);
  eq([f.result,v.log.at(-1).veil.dark,v.beats.at(-1).caught],[s.result,0,'idle']);
  return {at:at.game.steps,seen,sounds,frames,line,clock};
}

// Counterexamples modify only a local decoded copy for a single
// assertion. No browser, saved replay or campaign state is modified.
function rejects(v,p,photos,ref){
  const list=[],get=k=>named(v,p,k);
  function bad(name,check,obj,key,wrong){
    const old=obj[key];assert.notDeepEqual(old,wrong,name);
    try{
      obj[key]=wrong;
      assert.throws(check,{name:'AssertionError'},name);
    }finally{obj[key]=old;}
    list.push(name);
  }
  const handle=()=>door(v,p),last=()=>ending(v,p),game=()=>watch(v,p);
  const danger=()=>patrol(v,p),images=()=>sight(v,p,photos),timing=()=>packets(v,p);
  if(p.mode==='stay'){
    const still=()=>stationary(v,p),b=v.beats[677.25/dt],last=v.log.at(-1),hit=v.log[v.interruption.i];
    bad('new head input',still,v.log[p.cut].controls.head,4,-1);
    bad('changed guard position',still,v.log[p.cut].game,'x',0);
    bad('false cover',still,b.watch,'hidden',21);
    bad('missing hunt',still,b,'events',[]);
    bad('late detection',danger,b.recorder,'sees',false);
    bad('no warning',danger,b,'sounds',b.sounds.filter(s=>s.what!=='music'));
    bad('wrong hunt location',danger,b.track[0],5,-1);
    bad('early impact',still,v.beats.at(-1).sounds.find(s=>s.what==='catch hit'),'after',0);
    bad('contact skipped',danger,v.beats.at(-1),'caught',null);
    bad('false escape',still,v.interruption.result,'win',true);
    bad('lunge called a warning',images,photos.find(q=>q.phase==='caught'),'phase','night');
    bad('single eye control',images,photos[0].eyes[1].grid,'eye','left');
    bad('wrong contrast decision',images,photos[0].eyes[0].grid,'clears',!photos[0].eyes[0].grid.clears);
    bad('invented first lunge pose',timing,hit.catch,'steps',0);
    bad('missed black',still,v.log.find(r=>r.catch?.steps===85).caught,'black',false);
    bad('wrong minute',still,last.reports[0],'clock','5:40 AM');
    bad('title omitted',still,last,'summaryLine','');
    return list;
  }
  const move=get('past-chair'),high=get('pull-last'),low=get('wait-short'),end=v.log.at(-1);
  const edge=photos.find(q=>q.name==='see-locker').entry;
  bad('false prompt margin',images,edge.eyes[0],'margin',19);
  bad('missed turn',images,edge,'turn',0);
  const b=v.beats[p.labels['before-entry']/per],hidden=v.beats[b.witness.t/dt+5];
  const enter=get('entry-mid'),out=get('look-out');
  bad('restart at recorder',()=>history(v,p,ref),get('after-j11').game,'x',0);
  bad('missing stick packet',timing,move.game,'steps',move.game.steps-1);
  bad('missing active frame',()=>drawing(v,p),move.draws,'omit',true);
  bad('lens spacing',()=>lenses(v),move.head,'eyesApart',.069);
  bad('wrong grip pose',()=>grips(v,p),low.raw,0,2);
  bad('stale shown actor',()=>looking(v,p,ref),move.figures[0].at,0,-1);
  bad('taken out of reach',handle,get('miss-locker').cur,'held',true);
  bad('closed arrival latched',handle,get('arrive-closed').cur,'held',true);
  bad('open hand took edge',handle,get('open-again').cur,'held',true);
  bad('fresh grip ignored',handle,get('take-locker').cur,'held',false);
  bad('trigger shortcut',handle,low.controls.left.buttons,0,1);
  bad('panel not moving',handle,get('pull-100').panel,'turn',0);
  const leaf=get('pull-50').panel;
  bad('incorrect hinge angle',()=>history(v,p,ref),leaf,'turn',leaf.turn+1e-8);
  bad('shifted hinge centre',()=>history(v,p,ref),leaf.at,0,leaf.at[0]+1e-8);
  bad('grip separated from leaf',handle,get('pull-150').bar,2,39.15);
  bad('short hold spent',handle,low.cur,'spent',true);
  bad('early pulse',handle,low,'pulses',7);
  bad('missed threshold',handle,high.cur,'spent',false);
  bad('uncapped handle',handle,high.cur,'d',.201);
  bad('second pulse on hold',handle,get('keep-last'),'pulses',8);
  bad('stuck grip',handle,get('release-locker').cur,'held',true);
  bad('dropped request',handle,b.input,'hide',-1);
  bad('entry jump',handle,enter.game,'z',39.5);
  bad('exit instead of entry',handle,b.input,'leave',true);
  bad('light through entry',handle,enter.veil,'cut',0);
  bad('rule early',handle,b.watch,'hidden',21);
  bad('no entry',handle,hidden,'events',[]);
  bad('inside handle missing',handle,out.inner,0,0);
  bad('old alarm',game,move.alerts[2],'fixedAt',-1);
  bad('stale outage',game,b.recorder,'blind',true);
  bad('tablet light on',game,out.player,'tablet',true);
  bad('beam in the locker',game,out.torch,'on',true);
  bad('no light on the front doors',game,v.log[v.interruption.i].torch,'on',false);
  bad('instant cover',game,b.watch,'entering',0);
  bad('stale clock',game,get('last-look'),'clockText','6:00 AM');
  bad('invented hearing',danger,hidden.witness,'heard',hidden.witness.t);
  bad('missing locker noise',danger,hidden.witness,'sound',[]);
  bad('false detection',danger,hidden.recorder,'sees',true);
  bad('patrol deleted',danger,hidden.track[0],1,false);
  bad('warning dropped',danger,hidden,'sounds',hidden.sounds.filter(s=>s.what!=='music'));
  bad('invalid contact range',danger,hidden.recorder,'range',0);
  bad('right eye missing',images,photos[0].eyes[1].grid,'eye','left');
  bad('wrong contrast decision',images,photos[0].eyes[1].grid,'clears',!photos[0].eyes[1].grid.clears);
  bad('substituted picture',images,photos[0],'rgb','not the game');
  bad('short night',timing,v.interruption,'step',43185);
  bad('lost night report',timing,end,'reports',[]);
  bad('false dawn',last,v.final.result,'jobsFixed',2);
  bad('wrong locker count',last,v.final.result,'hides',3);
  bad('frozen chain',last,v.log.find(r=>r.clock===end.clock-270).links,13,1.15);
  bad('skipped close',last,v.log.at(-3),'closing','');
  bad('swapped title',last,end,'summaryLine','');
  bad('stale veil',last,end.veil,'dark',1);
  return list;
}

export async function inspect(prefix){
  const build=await candidate(),results=[],models={};
  try{
    const {api}=await engine();
    for(const mode of modes)models[mode]=await play(api,itinerary(mode));
    const choices=alternatives(models);
    for(const mode of visits){
      const folder=prefix+'-'+mode,{v,plan:p,visit,observations}=load(folder,mode),ref=models[mode];
      eq(p,ref.plan);
      const net=network(v,build),timing=packets(v,p),draws=drawing(v,p),hands=grips(v,p),view=lenses(v);
      const fixed=p.mode==='stay';
      const route=history(v,p,ref),cover=fixed?null:door(v,p),{line,...travel}=walk(ref,p);
      const danger=patrol(v,p),panel=fixed?stationary(v,p):watch(v,p),roots=looking(v,p,ref),dawn=fixed?null:ending(v,p);
      const photos=await inspectEyes(v,p,folder),warning=sight(v,p,photos);
      const before=hash([v,photos]),negative=rejects(v,p,photos,ref);
      eq(hash([v,photos]),before,'restore after counterexamples');
      results.push({mode,visit,observations,tape:p.commands,program:v.program,version:v.version,card:v.card,
        net,timing,draws,hands,view,route,cover,travel,danger,panel,roots,dawn,warning,negative,photos});
    }
    return {build:build.summary,choices,results};
  }finally{build.site.clean();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [prefix,...extra]=process.argv.slice(2);assert(prefix);eq(extra,[]);
  const report=await inspect(prefix);
  console.log(JSON.stringify(report));console.log('Verified Vigil XR',hash(report));
}
