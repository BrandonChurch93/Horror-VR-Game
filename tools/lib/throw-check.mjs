// Compare every launch to a twin that never lets go. Keep failures of the
// existing contract separate from success at reproducing the observed bug.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {setup} from './throw-lab.mjs';
import {drive} from './throw-controls.mjs';
import {measure,codes,hands,arc,blocked,below,flat,offset,sub,scale,add,limit} from './throw-line.mjs';
import {seed} from './xr-door-route.mjs';
import {near,wrap,distance} from './xr-shelter-stick.mjs';
import {digest,sha} from './locker-night.mjs';

const eq=assert.deepEqual,clean=x=>JSON.parse(JSON.stringify(x));
export const cases=codes.flatMap(code=>[...hands,'mouse'].flatMap(method=>
  (method==='mouse'?['open','wall']:['open','wall','drop']).map(kind=>({code,method,kind}))));
export const key=({code,method,kind})=>[code,method,kind].join('-');
const range=n=>[Math.min(...n),Math.max(...n)];
const total=n=>n.reduce((a,b)=>a+b,0);
const xyz=(x,y)=>near(distance(x,y),0);
const flag=(a,label)=>a.states.find(q=>q.label===label);
const cmd=(a,label)=>a.commands.find(q=>q.label===label);
const item=(a,step)=>a.states.find(q=>q.step===step);
const rounded=n=>+n.toFixed(2);

export function check(lab,test,a,b){
  const {m}=lab,{method,kind,code}=test,{row:v,command}=a,{row:w}=b;
  const mouse=method==='mouse',drop=kind==='drop',wall=kind==='wall';
  const {period,hz,data:{rules:{hand},map,nav}}=m;
  const route=lab.routes.get(code),{p,item:o}=route,{height,i}=o;
  eq(command,o.paths[(mouse?'mouse':'xr')+'-'+kind]);eq(b.command,command);
  eq([v.quiet,w.quiet,a.query.sound,v.calls,v.physics,v.beats],[false,true,0,w.calls,w.physics,w.beats]);
  eq([v.seed,w.seed,v.height,v.model,v.radius,v.breaks],[seed,seed,height,o.model,o.radius,o.kind==='shatter']);
  eq(w.events,[]);eq(w.voices,[]);
  const c0=cmd(a,'held'),c1=cmd(a,'release'),from=flag(a,'ready');
  eq([v.mark,v.floor,v.due,v.take],[c1.step,v.mark+command.path.count-1,
    Math.ceil(v.floor/period)*period+1,from.step+1]);
  eq([v.floor,w.mark,w.floor,w.due],[flag(a,'floor').step,v.mark,v.floor,v.due]);
  eq([w.steps,v.steps,v.calls],[v.due+period*2,w.steps+(drop?1:0),Math.ceil(w.steps/period)]);
  eq(a.commands.length,b.commands.length+(drop?1:0));
  const score=(q,quiet)=>{
    const r=q.row;
    eq([r.method,r.kind,r.code,r.i,r.rooms[0],r.rooms.at(-1)],[method,kind,code,i,'office',o.room]);
    eq([q.commands.length,q.commands[0].x,q.commands[0].z],[q.states.length,map.start.x,map.start.y]);
    assert(r.run>0&&r.steps>r.run&&r.calls>0);near(r.metres,route.metres);
    let n=0;
    for(const [j,c] of q.commands.entries()){
      n+=c.count;const t=q.states[j];
      eq([t.label,t.step,c.step],[c.label,n,n]);
      assert(c.count>0&&Math.abs(c.turn)<=1&&Math.hypot(...c.axes)<=1);
      if(c.step<from.step)continue;
      near(c.x,p.x);near(c.z,p.z);eq(c.pace,'still');
      if(c.step>=c0.step)near(wrap(c.yaw-command.yaw),0);
      const second=drop&&!quiet&&!r.breaks&&c.label==='again';
      const held=(n>=r.take&&(n<r.mark||quiet))||second;
      eq(t.holding,held?i:-1);eq(t.moved,n>=r.take);
      eq(t.air,!quiet&&n>=r.mark&&n<r.floor);
      eq(t.broken,!quiet&&r.breaks&&n>=r.floor);
      eq(t.model,t.broken?'shatter_broken':o.model);
      eq(t.drawn,t.broken?'broken':held?'in the hand':t.moved?'where it landed':'standing');
      if(t.air||t.broken)assert(t.eligible!==i&&t.offered!==i);
      if(t.broken)eq(t.pieces,{as:'shape',at:t.point});else eq(t.pieces,null);
      if(!mouse)xyz(c.hand,offset(c,c.yaw,c.pose[method]));
      if(held){
        const foot=mouse?offset(c,c.yaw,[-.25,hand.eye-.45,-.4]):below(c.hand,height);
        xyz(t.point,foot);xyz(t.hand.at,add(foot,[0,height/2,0]));
        eq(t.hand.carries,code==='N12'?null:code);
      }else eq(t.hand,null);
      if(n>=r.mark&&n<=r.floor)eq(t.point,r.flight[n-r.mark]);
      if(n>r.floor&&!second)eq(t.point,r.flight.at(-1));
    }
    eq(n,r.steps);eq(r.held,flag(q,'held').point);eq(r.first,flag(q,'release').point);
    eq(r.flight.length,r.floor-r.mark+1);
    eq([from.eligible,from.offer,from.offered],[i,i,i]);assert(from.prompt.includes(o.what));
  };
  score(a,false);score(b,true);
  eq(a.states.slice(0,a.states.indexOf(flag(a,'release'))),b.states.slice(0,b.states.indexOf(flag(b,'release'))));
  for(const [j,c] of b.commands.entries()){
    const active=a.commands[j];
    if(c.step<v.mark)eq(active,c);
    else{
      const grab=drop&&c.step===v.mark+4;
      eq(c.grip,!mouse);eq(c.press,false);
      eq(active,{...c,grip:grab,press:mouse&&c.step===v.mark});
    }
  }
  eq([c0.step,c1.step],[v.mark-1,v.mark]);
  near(c0.pitch,p.tilt);near(c1.pitch,p.tilt);
  eq([v.carry,v.point],[c0.hand,c1.hand]);
  if(mouse)eq([v.carry,v.point,v.thrown],[null,null,null]);
  else{
    eq(v.thrown.thing,i);xyz(v.thrown.from,v.point);xyz(v.thrown.foot,below(v.point,height));
    const d=sub(c1.hand,a.commands[a.commands.indexOf(c1)-4].hand);
    near(v.thrown.over,4/hz);near(v.thrown.far,Math.hypot(...d));
    xyz(v.velocity,scale(d,hz/4));near(Math.hypot(...v.velocity),v.thrown.speed);
    // An independent derivation using the LAST TWO held samples, not the
    // measured velocity or the stored launch position.
    xyz(add(v.held,sub(v.held,item(a,v.mark-2).point)),v.thrown.foot);
  }
  const z=measure(m,{...v,command});
  eq(z.stop,command.path.stop);near(z.miss,0);
  for(const [j,sample] of v.flight.entries())xyz(sample,command.path.samples[j]);
  eq([z.steps,!!z.stop,z.last[1]],[command.path.count,wall,0]);
  if(wall)assert(z.lost>0&&z.length>0);
  else near(z.lost,0);
  if(drop){
    eq(flag(a,'early').step,v.mark+4);assert(cmd(a,'early').grip);
    eq([flag(a,'early').eligible,flag(a,'before').air,flag(a,'floor').air],[-1,true,false]);
    eq([v.again,cmd(a,'again').grip],[v.breaks?-1:i,true]);near(z.length,0);
  }else assert(z.length>0);
  eq([v.events.length,v.voices.length],[1,1]);
  const e=v.events[0],x=rounded(z.last[0]),y=rounded(z.last[2]),when=(v.due-1)/hz;
  eq([e.step,e.t,e.object,e.rule],[v.due,when,{what:'landed',thing:code,kind:o.kind,name:o.what,x,z:y},
    {type:'thrown',what:code,x,y}]);
  eq(e.loud,{node:e.loud.node,r:o.radius,loud:true,byPlayer:false,hide:-1,what:'thrown'});
  assert(Number.isInteger(e.loud.node)&&e.loud.node>=0&&e.loud.node<nav.N);
  eq(v.voices,[{step:v.due,key:'land.'+code,at:{x,z:y},when,level:1}]);
  const soundMiss=distance([x,y],flat(z.last)),lag=e.step-v.floor;
  assert(soundMiss<=Math.SQRT2*.005+1e-9&&lag>0&&lag<=period);
  // Freeze the two regressions as failures, not alternate acceptance limits.
  const heldPath=mouse&&!blocked(m,v.held)?arc(m,v.held,v.velocity):null;
  if(mouse){
    const gap=Math.hypot(.25,.3,.4-.3*Math.cos(p.tilt));
    near(z.gap,gap);near(z.delta[1],.3);assert(z.gap>.4);
  }else{
    near(z.gap,0);
    if(kind==='open'){eq(z.within,false);assert(z.oldMiss>=limit);}
  }
  return {key:key(test),...test,active:digest(a),quiet:digest(b),height,model:o.model,breaks:v.breaks,steps:v.steps+w.steps,
    callbacks:v.calls+w.calls,path:v.physics,sameSteps:v.beats,arc:z,lag,soundMiss,voice:v.voices[0],event:e,
    retake:v.again,mouseFromHeld:heldPath?{steps:heldPath.count,stop:heldPath.stop,
      delta:distance(flat(z.last),flat(heldPath.last)),last:heldPath.last}:null};
}

function badInputs(lab,route){
  const {test}=route,mutations={
    dropStep:r=>{r.a.row.mark++;},missing:r=>r.a.states.pop(),
    gap:r=>{r.a.row.first[1]+=.001;},flight:r=>{r.a.row.flight[5][2]-=.001;},
    cue:r=>{r.a.row.voices[0].key='land.N0';},twice:r=>r.a.row.events.push(r.a.row.events[0]),
    early:r=>{r.a.row.events[0].step--;},sound:r=>{r.a.row.events[0].object.x+=.01;},
    hand:r=>{flag(r.a,'held').point[0]+=.001;},ready:r=>{flag(r.a,'ready').offer=-1;},
    quiet:r=>r.b.row.voices.push(r.a.row.voices[0]),walking:r=>{r.b.row.physics='';},
    airborne:r=>{flag(r.a,'before').air=false;},ghost:r=>{flag(r.a,'floor').air=true;},
    double:r=>{flag(r.b,'floor').broken=true;},seed:r=>{r.a.row.seed++;},
    body:r=>{cmd(r.a,'release').z+=.001;},radius:r=>{r.a.row.events[0].loud.r++;},
    range:r=>{r.a.command.path.stop=200;}
  };
  if(test.method!=='mouse'){
    mutations.anchor=r=>{r.a.row.thrown.foot[1]+=.01;};
    mutations.swing=r=>{r.a.row.thrown.speed+=.05;};
  }
  if(test.kind==='drop')mutations.again=r=>{r.a.row.again=r.a.row.again<0?r.a.row.i:-1;};
  if(test.kind==='wall')mutations.slide=r=>{r.a.row.flight.at(-2)[0]+=.002;};
  for(const [name,fn] of Object.entries(mutations)){
    const t=clean(route);fn(t);
    assert.throws(()=>check(lab,test,t.a,t.b),{code:'ERR_ASSERTION'},name);
  }
  return Object.keys(mutations);
}

export function summary(rows){
  const xr=rows.filter(r=>r.method!=='mouse'),mouse=rows.filter(r=>r.method==='mouse');
  const drop=rows.filter(r=>r.kind==='drop'),swings=xr.filter(r=>r.kind==='open');
  const wall=rows.filter(r=>r.kind==='wall'),broken=rows.filter(r=>r.breaks);
  const resumed=drop.filter(r=>r.retake>=0),fails=swings.filter(r=>!r.arc.within);
  eq([rows.length,xr.length,mouse.length,wall.length,drop.length,broken.length,resumed.length,fails.length],
    [72,54,18,27,18,40,8,18]);
  const span=(list,select)=>range(list.map(select));
  return {pairs:rows.length,steps:total(rows.map(r=>r.steps)),callbacks:total(rows.map(r=>r.callbacks)),
    throws:rows.length-drop.length,obstructed:wall.length,blockedAt:span(wall,r=>r.arc.stop),
    breaks:broken.length,drops:drop.length,canPickUp:resumed.length,brokenAfterDrop:drop.length-resumed.length,
    tracked:xr.length,trackedGap:span(xr,r=>r.arc.gap),maxError:Math.max(...rows.map(r=>r.arc.miss)),
    originalLimit:limit,clearSwings:swings.length,failed:fails.length,handMiss:span(swings,r=>r.arc.oldMiss),
    mouse:mouse.length,mouseGap:span(mouse,r=>r.arc.gap),rises:span(mouse,r=>r.arc.delta[1]),
    recovered:mouse.filter(r=>r.mouseFromHeld).length,
    rangeShift:span(mouse.filter(r=>r.mouseFromHeld),r=>r.mouseFromHeld.delta),
    voiceDelay:span(rows,r=>r.lag),maxCueError:Math.max(...rows.map(r=>r.soundMiss)),
    codes:[...new Set(rows.map(r=>r.voice.key))]};
}

async function compare(dir,out,mode){
  const lab=await setup(dir);
  try{
    const receipts=[],rows=[],negatives={};
    const prior=mode==='--read'?JSON.parse(gunzipSync(read(out))):null;
    if(prior)eq([prior.identity,prior.records.length],[lab.identity,cases.length]);
    for(const [n,test] of cases.entries()){
      const run=quiet=>clean(drive(lab,{...test,quiet}));
      const v={test,a:run(false),b:run(true)};
      if(prior)eq(digest(v),prior.records[n].receipt,key(test));
      const row=check(lab,test,v.a,v.b);
      if(prior)eq(row,prior.records[n].row);
      if(['N31-left-wall','N29-right-drop','N3-mouse-open','N16-left-open'].includes(row.key))
        negatives[row.key]=badInputs(lab,v);
      const previous=rows.find(t=>t.code===row.code&&t.kind===row.kind&&t.method==='left');
      if(row.method==='right')eq([row.arc,row.voice,row.event,row.path],[previous.arc,previous.voice,previous.event,previous.path]);
      rows.push(row);receipts.push({receipt:digest(v),row});
    }
    const stats=summary(rows);
    const raw=JSON.stringify({identity:lab.identity,stats,negatives,records:receipts})+'\n';
    if(!prior)write(out,gzipSync(raw,{level:9}),{flag:'wx'});
    eq(gunzipSync(read(out)).toString(),raw);
    for(const code of codes){
      const list=rows.filter(r=>r.code===code),q=list[0];
      console.log(code,q.height,q.model,q.arc.steps,q.arc.handSteps,+q.arc.oldMiss.toFixed(3),
        'stops',list[1].arc.stop,list[7].arc.stop,'lag',list.map(v=>v.lag).join('/'));
    }
    console.log(JSON.stringify(stats));console.log('Rejected controls',Object.values(negatives).map(a=>a.length).join('/'));
    console.log('Reproduced observations. FAIL hand-origin clearance and mouse continuity; these are not gameplay passes.');
    console.log('Checks SHA-256',sha(read(out)));
  }finally{await lab.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,out,mode,...extra]=process.argv.slice(2);
  assert(dir&&out&&['--make','--read'].includes(mode)&&!extra.length);
  await compare(dir,out,mode);
}
