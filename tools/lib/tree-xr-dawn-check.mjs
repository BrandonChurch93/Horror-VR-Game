// R564. One night, two independent readings of the fixed controller
// tape and an earlier fully drawn control. No renderer in this checker.
// node tools/lib/tree-xr-dawn-check.mjs DIR TEN_SECOND_CONTROL
import assert from 'node:assert/strict';
import {readFileSync,realpathSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {WORDS} from '../../src/game/input.js';
import {XR} from '../../src/xr/numbers.js';
import {hash,dt,per,hz,rules,map} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {candidate,network} from './tree-xr-valve-live.mjs';
import {load} from './tree-xr-dawn-live.mjs';
import {playOffice} from './tree-xr-office.mjs';
import {packets,opening,callbacks,path} from './tree-xr-dawn-trace.mjs';
import {chain} from './tent-xr-check.mjs';
import {unpack,score} from './van-xr-pixels.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const shot=(v,name)=>{const r=v.log.find(r=>r.label===name);assert(r,name);return r;};
const pad=(v,p,name)=>{const i=p.timeline.find(r=>r.k===p.labels[name])?.i;assert(i>2,name);return v.log[i];};
const job=(r,code)=>r.alerts.find(j=>j.code===code);
const lamp=(r,code)=>r.signals.find(q=>q.code===code);
const mm=x=>Math.round(1e3*x);
const at=(r,code)=>r.buttons.filter(b=>b.code===code);

export function jobs(v,p,replay){
  const get=name=>pad(v,p,name),sensor=[],recorder=[];
  const keypad=['1','5','9','enter'].map(x=>'reset_key_'+x);
  const press=v.beats.filter(b=>b.input.fix===1);
  const samples=v.log.filter(r=>r.i>=get('face-fault').i&&r.i<=get('hand-clear').i);
  for(const r of samples){
    const q=r.sensor,done=r.t>=324.5,id='J6 '+r.i;
    eq([q.real,q.drawn,q.parts.map(b=>b.body)],[true,false,keypad.map(k=>k+'@J6')],id);
    eq(q.parts.map(b=>b.value),at(r,'J6').map(g=>g.value),id+' binding');
    eq([q.broken,r.strobe,r.out,r.game.torch,r.game.tablet],[!done,!done,false,false,false],id);
    eq(lamp(r,'J6').colour,done?'#30d060':r.t*2%1<.5?'#ff2a1a':'#400000',id+' light');
    for(const h of [r.controls.left,r.controls.right])eq(h.buttons,Array(7).fill(0),id+' button');
  }
  for(const [i,name] of keypad.entries()){
    const rest=get('hover-'+name),short=get('short-'+name),hit=get('touch-'+name),away=get('lift-'+name);
    const depths=[rest,short,hit].map(r=>mm(r.sensor.parts[i].fromRest));
    eq(depths,[-22,5,10],name+' face');
    eq([rest.sensor.pressed,short.sensor.pressed,hit.sensor.pressed,hit.sensor.use,away.sensor.use],
      [-1,-1,i,true,false],name+' touch');
    eq([rest,short,away].map(r=>job(r,'J6').worked),[i,i,i+1],name+' work');
    const times=press.slice(4*i,4*i+4).map((b,j)=>{
      const r=get('hold-'+name+'-'+(j+1));
      eq([b.step+1,b.witness.t,b.input.pace,b.input.flash,b.input.tablet,r.sensor.pressed,job(r,'J6').worked],
        [r.game.steps,320+1.25*i+j*dt,'still',false,false,i,i+(j+1)*dt],name+' '+j);
      return r.t;
    });
    const travel=round(-1000*Math.min(...samples.slice(hit.i-samples[0].i,away.i-samples[0].i+1).map(r=>r.sensor.parts[i].value)));
    assert(travel>0&&travel<=2);
    sensor.push({name,depths,times,travel});
  }
  eq([shot(v,'before-chairs').game.steps,shot(v,'past-chairs').game.steps],[34891,35041]);
  const around=v.log.filter(r=>r.i>shot(v,'before-chairs').i&&r.i<=shot(v,'past-chairs').i);
  for(const r of around){
    eq([Math.hypot(...r.controls.left.axes.slice(2)),r.game.pace],[.5,'sneak'],'chairs '+r.i);
  }
  const state=new Map(replay.panel.map(q=>[q.k,q]));
  for(const r of v.log.slice(get('stop-at-third').i,get('close-recorder').i+1)){
    const f=state.get(r.game.steps),q=r.recorder,b=q.parts[0],j=job(r,'J11'),signal=lamp(r,'J11'),id='J11 '+r.i;
    eq([q.real,q.drawn,b.body,b.kind,b.back],[true,false,'recorder_restart@J11','button',true],id);
    eq(at(r,'J11').map(g=>[g.body,g.value]),[[b.body,b.value]],id+' binding');
    eq([r.t,r.grasp?.tip?.map(round),round(b.fromRest??0),round(b.value),q.use,q.pressed,q.broken,j.worked,r.out,signal.colour],
      [f.t,f.tip,f.depth,f.value,f.use,f.pressed,f.broken,f.worked,f.blind,f.signal],id+' replay');
    eq([r.game.torch,r.actors[0].lit,r.actors[0].id],[true,true,'statue'],id+' beam');
    recorder.push([r.game.steps,r.t,f.tip,f.depth,f.pressed,f.value,j.worked,r.out,signal.colour]);
  }
  const near=get('short-restart');
  eq([mm(near.recorder.parts[0].fromRest),near.recorder.pressed,job(near,'J11').worked],[5,-1,0]);
  const hands=[];
  for(let i=1;i<=32;i++){
    const r=get('restart-'+i),j=job(r,'J11'),last=i===32;
    eq([r.game.steps,r.t,r.game.tablet,j.worked,r.out,j.fixedAt,mm(r.recorder.parts[0].fromRest)],
      [near.game.steps+i*per,617+i*dt,false,i*dt,!last,last?625:-1,8]);
    eq(r.grasp.tip.map(round),[25.4,1.25,36.192]);
    for(const h of [r.controls.left,r.controls.right]){
      eq(h.buttons,Array(7).fill(0));eq(h.axes.slice(2),[0,0]);
    }
    hands.push([r.t,r.grasp.tip.map(round),r.game.yaw,r.torch,r.actors[0].lit]);
  }
  eq([get('release-restart').recorder.parts[0].value,get('read-recorder').t],[0,626.25]);
  return {sensor,panel:samples.length,chairs:around.length,recorder:hash(recorder),observations:recorder.length,
    hands:hash(hands),short:near.t,start:hands[0][0],fixed:hands.at(-1)[0]};
}

export function tablet(v){
  const steps=['read-tablet','read-result','read-pad2','check-recorder','read-recorder'];
  const [fault,clear,down,first,back]=steps.map(k=>shot(v,k));
  for(const r of [fault,clear,down,first,back]){
    const q=r.tabletWords;
    eq([q.camera,q.name,q.clock,q.cameras,r.onGlove,r.game.tablet],[1,'Lobby',r.clockText,9,true,true]);
    eq(q.lines[0],r.clockText+'    Camera 1 of 9: Lobby');
    eq(r.boardState.eyes.map(e=>e.front),[true,true]);
    for(const e of r.boardState.eyes)assert(r===first?e.worst>1:e.worst>0&&e.worst<1,r.label+' tablet bounds');
  }
  eq(fault.tabletWords.jobs,[{code:'J6',words:'Motion sensor (Armour hall)',row:2}]);
  eq(down.tabletWords.jobs,[{code:'J11',words:'Cameras (Security office)',row:2}]);
  eq(down.tabletWords.noPicture,['No picture.','The camera server is down.']);
  for(const r of [clear,first,back]){
    eq([r.tabletWords.sheet,r.tabletWords.noPicture,r.tabletWords.jobs],
      ['Nothing broken right now.',null,[]],r.label);
  }
  const masked=v.log.filter(r=>r.out&&r.game.tablet),before=v.log[masked[0].i-1];
  for(const r of masked)eq([r.feed.drawn,r.tabletWords.noPicture],[before.feed.drawn,down.tabletWords.noPicture]);
  eq(v.log.find(r=>r.i>down.i&&r.tabletWords&&!r.out).i,first.i);
  eq(first.feed.drawn,before.feed.drawn+1,'first visible feed not updated');
  assert(first.feed.triangles>0&&first.feed.calls>0);
  eq([before.feed.drawn,first.feed.drawn,back.feed.drawn],[5,6,6]);
  const redraw=v.shots.find(q=>q.label===back.label).frames;
  eq(redraw.map(f=>f.feed.drawn),[0,1,2].map(k=>back.feed.drawn+k));
  return {samples:steps.map(label=>{const r=shot(v,label);return {label,t:r.t,words:r.tabletWords,feed:r.feed.drawn,
    eyes:r.boardState.eyes.map(e=>round(e.worst))};}),cards:masked.length,forced:redraw.map(f=>f.feed.drawn)};
}

export function ending(v){
  const {final:f}=v,last=shot(v,'last-second'),end=shot(v,'end-night'),report=shot(v,'report');
  const t=rules.night-dt,step=rules.night*hz-per+1,clock='6:00 AM',d=rules.stage.dawn;
  const limit=(d.doors+d.words)*hz;
  const line='Night 1: you made it to 6 AM with all '+rules.jobs.count+' faults fixed. The chain dropped from the front doors.';
  const words='6 AM. The chain drops from the front doors.';
  eq([f.t,f.step,f.clock,f.over,f.night,f.phase,f.caught,f.brain],[t,rules.night/dt-1,clock,true,1,'title',null,null]);
  const {win,reason,caughtBy,jobs,jobsFixed,hides,bumps,faultsAtEnd}=f.result;
  eq([win,reason,caughtBy,jobs,jobsFixed,hides,bumps,faultsAtEnd],[true,'dawn',null,['J4','J6','J11'],3,1,0,[]]);
  // The 55-step turn changes the packet boundaries, not the moment
  // of dawn. The preceding sample is five body steps earlier on that
  // tape. Check both the input width and the actual rules interval.
  assert(v.mode==='press'||v.mode==='center');
  const tail=v.mode==='press'?30:35,prior=rules.night*hz+1-tail;
  eq([end.i-last.i,end.controls.n,last.game.steps,last.phase,last.clockText,last.t,last.game.torch,last.result],
    [1,tail,prior,'night','5:59 AM',(Math.ceil(prior/per)-1)*dt,true,null]);
  const saved={night:1,seed:f.seed,win,reason,caughtBy,endT:t,clock,jobs,jobsFixed,order:v.first.order,shut:v.first.hides.shut,line};
  eq(v.beats.flatMap(b=>b.sounds.filter(s=>['dawn','doors unchain','scream','catch hit'].includes(s.what))
    .map(s=>[b.witness.t,s])),[[t,{what:'dawn',chain:true}]]);
  const links=[chain(last,0)],panels=[],ages=[15,60,90,120,180,240,300,360,389,390,450];
  const titleText=['Horror VR Game',line,WORDS.headset.start,
    'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.',
    ...WORDS.headset.help,'Grey-box stand-ins: nothing here is final.'];
  const lobby=map.rooms.find(r=>r.id==='lobby').rects.reduce((a,b)=>a[3]>b[3]?a:b);
  const after=v.log.slice(end.i);eq(after.length,ages.length);
  for(const [i,r] of after.entries()){
    const age=ages[i],title=age>=limit,seconds=age/hz,closing=!title&&seconds>d.doors*.35;
    const pos=title?[map.start.x,map.start.y]:[(lobby[0]+lobby[2])/2,lobby[3]-map.wall-.06-4.2];
    eq([r.phase,r.isTitle,r.clock-v.log[2].clock,r.asked,r.game,r.rule,r.t,r.player,r.actors,r.alerts,r.clockText,
      r.result,r.reports,r.closing,r.prompt,r.catch,r.caught,r.pulses],
      [title?'title':'dawn',title,step+age,step,end.game,f.step,t,f.player,f.creatures,f.faults,clock,
        f.result,[saved],closing?words:'',null,null,null,2],r.label);
    eq([r.rig.x,r.rig.z,r.rig.yaw].map(round),[...pos,180].map(round),r.label+' camera');
    eq([r.summaryLine,r.screen,r.title],[title?line:'',title?'title':closing?'words':null,title?titleText:closing?[words]:[]],r.label);
    const black=title?0:.85*Math.min(1,Math.max(0,(seconds-d.doors)/.6));
    // A change of camera subtracts the duration of the whole input
    // packet, not just its steps after the end of play (index.js).
    const cut=i===0||age===limit?Math.max(0,1-r.controls.n/(hz*XR.dark.cut)):0;
    eq([r.veil.cut,r.veil.dark].map(round),[cut,Math.max(black,cut)].map(round),r.label+' fade');
    links.push(chain(r,title?0:age));
    panels.push({label:r.label,age,phase:r.phase,screen:r.screen,veil:r.veil.dark});
  }
  eq([links[0].hash,links[2].hash,links.at(-1).hash],[links[1].hash,links[1].hash,links[1].hash]);
  eq([new Set(links.map(a=>a.hash)).size,links[1].first,links.find(q=>q.label==='dawn-words').first,report.veil.dark],[4,1.15,.05,0]);
  return {result:f.result,report:saved,words,panels,links};
}

// R565: promptIn() projects a rectangle, including the empty margin.
// Independently read bright lettering on this dark patch of the office.
// This is a measurement for these three saved views, not a general
// legibility detector. Bounds and last-column rows are per eye, 0-based.
function recorderEdge(rgb,n,r){
  const {turnAway,width,height}=XR.words.prompt;
  eq([n,r.board.wide,r.board.high,r.board.wall,r.board.fits],[640,width,height,null,true]);
  eq(r.lines,['Hold the recorder button until the timer ends (8.0 s)']);
  const yaw=round(r.board.yaw*180/Math.PI),look=round(r.fit.body.look);
  const ink=[0,1].map(eye=>{
    let left=n,right=-1;const border=[];
    for(let y=385;y<511;y++)for(let x=180;x<n;x++){
      const k=3*((2*y+eye)*n+x);
      if(rgb[k]<=135||rgb[k+1]<=130||rgb[k+2]<=100)continue;
      left=Math.min(left,x);right=Math.max(right,x);
      if(x===n-1)border.push(y);
    }
    assert(right>left);
    return [left,right,border];
  });
  return {i:r.i,look,yaw,turnAway,projected:r.inside.map(e=>e.across[1]),ink};
}
export async function eyes(v,p,dir){
  const files=new Set(['visit.json.gz','observations.json.gz']);
  const get=name=>{
    assert(!files.has(name));files.add(name);
    const f=join(dir,name);eq(realpathSync(f),resolve(f));return readFileSync(f);
  };
  const views=[],statue=[],black=[],refresh=[],edge=[];
  let parts;
  for(const s of v.shots){
    const r=v.log[s.index],actor=p.payload.compare.includes(s.label),camera=s.label==='read-recorder';
    eq([s.step,s.clock,s.label],[r.game.steps,r.clock,r.label]);
    eq(s.frames.map(f=>f.mask),actor?[false,true,false]:camera?[false,false,false]:[false]);
    if(actor){parts??=s.parts;assert(parts>0);eq(s.parts,parts);eq(r.actors[0].id,'statue');}
    else eq([s.parts,s.head],[undefined,undefined]);
    for(const [i,f] of s.frames.entries()){
      eq([f.frame,f.glError,f.refresh,f.draws.omit,f.draws.skipped,f.draws.canvas>0],
        [r.count+i,0,camera&&i>0,false,0,true],s.label+' draw '+i);
      eq([f.head,f.rig,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
        [r.head,r.rig,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],s.label+' pose');
    }
    const [normal,a,b]=await unpack(s,get,v.eye);
    if(p.turn==='center'&&[952,953,954].includes(s.index))edge.push(recorderEdge(normal,v.eye,r));
    if(normal.every(n=>n===0))black.push(s.label);
    views.push([s.label,r.t,s.frames[0].image.rgb]);
    if(camera){
      assert(normal.equals(a)&&a.equals(b),'camera does not match two forced updates');
      refresh.push(...s.frames.map(f=>f.image.rgb));
    }
    if(actor){
      const check=score(normal,a,b,v.eye,s.head);
      statue.push({label:s.label,t:r.t,room:r.player.room,lit:r.actors[0].lit,torch:r.game.torch,
        at:r.figures[0].at,eyes:check.map(e=>({strong:e.strong,changed:e.changed,inside:e.inside,head:e.headStrong,projected:e.projected,
          squares:e.grid.changed,mean:e.grid.meanDifference,clears:e.grid.clears,box:e.box}))});
    }
  }
  eq(readdirSync(dir).sort(),[...files].sort());
  if(p.turn){
    const centered=p.turn==='center';
    eq([views.length,statue.length,refresh.length,parts,black],
      centered?[16,7,0,11,[]]:[14,5,0,11,['black']]);
    eq(statue.map(s=>s.label),p.payload.compare);
    if(centered){
      eq(edge.map(e=>[e.i,e.look,e.yaw,e.turnAway,e.projected,e.ink]),[
        [952,-60,-82.5,35,[.96,.927],[[346,587,[]],[330,566,[]]]],
        [953,-52.5,-82.5,35,[1.095,1.058],[[389,638,[]],[373,639,[467,468,469,470,471,480,481,482,483,484]]]],
        [954,-45,-45,35,[.686,.66],[[217,421,[]],[200,404,[]]]]]);
    }
  }else{
    eq([views.length,statue.length,refresh.length,files.size,parts,black],[42,8,3,49,11,[]]);
    const measure=statue.map(s=>[s.label,...s.eyes.map(e=>[e.strong,e.head,e.squares,e.clears])]);
    eq(measure,[
    ['approach',[2576,197,8,false],[2660,197,7,false]],
    ['beam-on',[7242,460,401,true],[6855,463,372,true]],
    ['closing-in',[15816,1007,825,true],[14737,994,779,true]],
    ['crossing',[43603,1258,1452,true],[41837,1272,1316,true]],
    ['turning',[70396,0,1940,true],[57185,0,1554,true]],
    ...['stop-at-third','face-recorder','restart-16'].map(s=>[s,[0,0,0,false],[0,0,0,false]])]);
  }
  return {views:hash(views),files:files.size,black,parts,statue,refresh,...(edge.length?{edge}:{})};
}

export async function check(dir,prior){
  const {v,plan:p,visit,observations}=load(dir,'press');
  const build=await candidate();
  let net,old;
  try{net=network(v,build);old=opening(v,prior,build);}finally{build.site.clean();}
  const timing=packets(v,p),{api}=await engine(),replay=await playOffice(api,p);
  const rules=callbacks(v,p,replay),trace=path(v,p,replay.ref),work=jobs(v,p,replay);
  const screen=tablet(v),dawn=ending(v),pixels=await eyes(v,p,dir);
  return {build:v.summary,card:v.card,version:v.version,commands:p.commands,program:v.program,
    visit,observations,net,old,timing,rules,trace,work,screen,dawn,pixels};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,prior,...more]=process.argv.slice(2);eq(more,[]);assert(dir&&prior);
  const result=await check(dir,prior);
  console.log(JSON.stringify(result));console.log('Verified dawn visit',hash(result));
}
