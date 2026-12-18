// QA 16, H5. Offline auditor. No browser, no image adjustments, no edits
// to the study. Run: node tools/lib/xr-booth-read.mjs DIR [--strict]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {frameReader,sha,packed} from './xr-edge-storage.mjs';
import {gl} from './xr-edge-pair.mjs';
import {game,script,n,setup as a,route,schedule,names,near,plinth} from './xr-booth-route.mjs';
import {apart,contrast,sensitivity,enough,reaches,selfTest} from './xr-booth-meter.mjs';

const verifyGL=(f,b)=>assert.deepEqual(f.gl,[gl(b,n,0),gl(b,n,1)],'GL versus lossless RGB');
const vector=(got,wanted)=>{
  assert.equal(got.length,wanted.length);
  wanted.forEach((v,j)=>near(got[j],v));
};
const noVeil=v=>assert.deepEqual([v.dark,v.edge,v.cut],[0,0,0]);
const input='VR sticks and hands';
function opening(s){
  const h=s.head,g=s.game,w=s.shell;
  assert.deepEqual([g.phase,g.hidden,g.tablet,g.pace,g.speed],['hidden',a.id,false,'still',0]);
  assert.deepEqual([s.player.hidden,s.player.room,s.player.gettingIn,s.player.gettingOut],[a.code,'workshop',false,false]);
  vector([h.x,h.y,h.z,h.yaw,h.pitch,h.roll,h.eyesApart],[a.x,a.eye,a.z,0,0,0,.063]);
  vector([g.x,g.z,g.shownX,g.shownZ,g.eye],[a.x,a.z,a.x,a.z,a.eye]);
  assert.deepEqual([w.on,w.i,w.dim,w.place],[true,a.id,a.dim,[a.x,a.eye,a.z]]);
  near(w.look,0);near(w.at[0],a.x);near(w.at[1],a.eye);assert(w.at[2]<a.z);
  assert(w.left>0&&w.right>0&&w.over>0&&w.under>0);
  noVeil(s.veil);
}
function checkHand(g,enter,before){
  const m=enter?'in':'out',step=g.last.step;
  assert.deepEqual([g.pulses,g.before,g.action.did,g.action.mode,g.action.code,g.action.kind],
    [enter?1:2,before,true,m,a.code,'soft']);
  near(g.action.far,0);
  assert.deepEqual([g.last.mode,g.last.kind,g.last.open,g.last.code],[m,'soft',true,a.code]);
  assert(Number.isInteger(step)&&step>g.before&&step<g.after);
  assert(g.trace.length>0);
  for(const [j,t] of g.trace.entries()){
    assert.equal(t.step,g.after+(j+1)*a.per);
    const transition=enter?'entering':'exiting',rest=enter?'hidden':'free';
    assert.equal(t.phase,j===g.trace.length-1?rest:transition);
    if(t.phase===transition)assert.equal(t.cut,1);
  }
  assert.equal(g.game.torch,false);
  if(enter){
    opening(g);
    assert.equal(g.wanted,g.rule);
    assert(g.rule>g.at&&g.rule>=12&&g.rule<=24&&g.rule%4===0);
    assert.equal(g.game.steps,g.rule*a.hz+1);
  }else{
    assert.deepEqual([g.game.phase,g.player.hidden,g.game.hidden,g.shell.on],['free',null,-1,false]);
    vector([g.game.x,g.game.z],[a.x,7.4]);
    assert.equal(g.game.steps,g.trace.at(-1).step+a.hz/2);noVeil(g.veil);
  }
}
function trigger(steps,start,lit){
  assert.deepEqual(steps.map(x=>x.step),[start,start+1,start+1+a.per]);
  for(const [j,s] of steps.entries()){
    const wanted=j===0?!lit:lit;
    assert.deepEqual([s.trigger,s.game,s.drawn,s.hidden],[wanted,wanted,wanted,a.code]);
    if(j!==1)assert.equal(s.rule,wanted);
  }
  return steps.at(-1).step;
}
let expectedPlan;
function approach(m){
  const {office:o,plan,route:r,entry:g}=m;
  expectedPlan??=route();assert.deepEqual(plan,expectedPlan);
  assert.deepEqual([o.game.steps,o.eyes,o.source,o.start.room,o.game.phase,o.game.torch],
    [0,2,input,'office','free',true]);
  assert(o.open.includes(a.code));
  vector([o.game.x,o.game.z,o.head.yaw,o.head.y],[...plan.start,plan.initial,a.head]);
  assert.equal(r.positions.length,plan.steps.length);
  const shots=plan.steps.filter(s=>s.shot);
  assert.deepEqual(r.shots.map(s=>[s.name,s.step,s.torch.on]),shots.map(k=>[k.shot,k.step,true]));
  for(const [j,p] of r.positions.entries()){
    const k=plan.steps[j];
    assert.deepEqual([p.step,p.asked,p.pace,p.phase],[k.step,k.step,k.pace,'free']);
    vector([p.x,p.z,p.look,p.turn,...p.move],[k.x,k.z,k.look,k.turn,k.dx,-k.dz]);
    if(k.shot){
      const s=r.shots.find(s=>s.name===k.shot);
      assert.deepEqual(s.head,p.shown);
      near(s.head.y,a.head);near(s.head.eyesApart,.063);
    }
  }
  assert.deepEqual([r.positions.at(-1).room,r.focus,r.edge.code,r.edge.mode,r.edge.open],
    ['workshop',{kind:'hide',i:a.id},a.code,'in',true]);
  vector(g.action.at,r.edge.rest);
  checkHand(g,true,plan.end);
}

function locked(s,expected,row,m){
  opening(s);
  assert.deepEqual([s.step,s.game.steps,s.asked,s.page,s.alpha],[expected,expected,expected,expected+m.title,0]);
  assert.equal(s.rule,Math.ceil(s.step/a.per));
  assert.equal(s.t,(s.rule-1)*a.per/a.hz);
  assert.deepEqual([s.seed,s.over,s.phase,s.source,s.views,s.tier,s.presenting,s.slot],
    [a.seed,false,'night',input,2,'quest',true,a.eye]);
  assert.deepEqual([s.awake,s.broken,s.lit],[[false,false,false],[],[]]);
  assert(!s.fx.dark&&!s.fx.haze&&!s.fx.strobe);
  assert.deepEqual([s.wish.hands,s.wish.pace,s.wish.turn,s.wish.grab,s.wish.tablet,s.wish.use],[2,'still',0,false,false,false]);
  assert.deepEqual([s.wish.flashlight,s.game.torch,s.player.flashlight],[row.lit,row.lit,row.lit]);
  assert.deepEqual([s.drawn.name,s.drawn.shown],[names[row.i],true]);
  vector(s.drawn.at,[a.x,row.kind==='xr'?plinth:0,a.z-row.d]);
  // IWER stores the two hand positions as Float32. Verify each coordinate
  // at that precision and the two-eye pose again for every held frame.
  assert.deepEqual(s.hands,[a.left.map(Math.fround),a.right.map(Math.fround)]);
  assert.deepEqual([s.shell,s.head],[m.entry.shell,m.entry.head]);
  vector([s.rig.x,s.rig.y,s.rig.z,s.rig.yaw%360],[a.x,a.eye-a.head,a.z,0]);
  vector(s.input.dir,[0,0,-1]);
  vector(s.input.from,[a.x+a.right[0],a.eye-a.head+a.right[1],a.z+a.right[2]]);
  const [x,y,z]=s.beam.pos;
  near(x,a.x);near(y,s.input.from[1]);assert(z>=7.4&&z<s.input.from[2]);
  vector(s.beam.aim,[x,y,z-10]);
}

// Hold one step for each comparison. The elevated, lowered and
// turned controls share one step; each normal pose has its own two
// animation steps. Do not make a same-step claim across trigger pulls.
function timeline(m){
  assert.deepEqual([m.game,m.script,m.served,m.n,m.storage],[game,script,script,n,packed]);
  assert.deepEqual(m.setup,a);
  assert.deepEqual([m.errors,m.network],[[],[]]);
  assert(Number.isInteger(m.title)&&m.title>=0);
  approach(m);
  let step=m.entry.game.steps,idx=0,picture=0;
  const parts=new Map();
  const frame=(f,mask,cut,lit)=>{
    assert.deepEqual([f.step,f.masked,f.suppressed,f.beam],[step,mask,cut,lit&&!cut]);
    assert(Number.isInteger(f.picture)&&f.picture>picture,'Repeated or out-of-order request');
    picture=f.picture;
  };
  for(const lit of [false,true]){
    if(lit)step=trigger(m.on,step,true);
    const held=step;
    for(const row of schedule(lit)){
      const r=m.cases[idx++],s=r.state;
      const {kind,i,d}=r;
      assert.deepEqual({kind,i,d,lit:r.lit},row);
      if(kind==='idle')step+=2;
      assert(step-held<a.per);
      locked(s,step,row,m);
      assert.deepEqual([s.rig,s.hands,s.beam,s.input],[m.cases[0].state.rig,m.cases[0].state.hands,m.cases[0].state.beam,m.cases[0].state.input]);
      assert(Number.isInteger(r.parts)&&r.parts>0);
      if(parts.has(i))assert.equal(r.parts,parts.get(i));else parts.set(i,r.parts);
      assert.equal(r.series.length,lit?2:1);
      for(const [k,frames] of r.series.entries()){
        assert.equal(frames.length,3);
        for(const [t,f] of frames.entries())frame(f,t===1,k===1,lit);
        for(const key of ['png','rgb','gl'])assert.deepEqual(frames[0][key],frames[2][key]);
      }
      if(lit){
        frame(r.back,false,false,true);
        for(const key of ['png','rgb','gl'])assert.deepEqual(r.back[key],r.series[0][0][key]);
      }else assert(!r.back);
    }
  }
  assert.equal(m.cases.length,idx);
  checkHand(m.exit,false,trigger(m.off,step,false));
}

function negative(m){
  const omitted=structuredClone(m);
  for(const bad of [k=>k.cases[0].state.step++,k=>k.cases[1].state.drawn.at[1]=plinth,
    k=>k.cases[0].state.broken.push('J4'),k=>k.cases[5].state.awake[0]=true,
    k=>k.cases[4].state.veil.edge=.3,k=>k.cases[1].series[0][1].masked=false,
    k=>k.cases.at(-1).series[1][1].beam=true,k=>k.cases.at(-1).back.rgb='0'.repeat(64),
    k=>k.route.positions[3].x+=.1,k=>k.exit.pulses++,k=>k.on[2].rule=false]){
    const copy=structuredClone(m);bad(copy);
    assert.throws(()=>timeline(copy),assert.AssertionError);
  }
  assert.deepEqual(m,omitted);
  console.log('Timeline: rejected 11 modified copies; original unchanged.');
}

const key=({kind,i,d,lit})=>[kind,names[i],d,lit?'on':'off'].join('-');
async function approachImage(dir,s){
  assert.match(s.png,/^[a-f0-9]{64}$/);
  const file=read(join(dir,s.png+'.png'));assert.equal(sha(file),s.png);
  const im=sharp(file,{limitInputPixels:2*n*n}),{format,width,height}=await im.metadata();
  assert.deepEqual([format,width,height],['png',2*n,n]);
  const b=await im.removeAlpha().raw().toBuffer();
  assert.equal(b.length,6*n*n);
  verifyGL(s,b);
  return b;
}

// Only submit the existing 3 m, trigger-off standing test to the grid
// decision. Show the same numbers at 6 m, for the other poses, and with
// the beam, without converting diagnostics into a new acceptance rule.
export async function audit(dir,{collect=false,test=false}={}){
  const source=read(join(dir,'study.json')),m=JSON.parse(source);
  timeline(m);
  if(test){selfTest();negative(m);}
  const load=frameReader(dir,n,m.storage),pictures=new Map(),inputs={};
  const match=(name,obj)=>{
    const b=read(join(dir,name));
    assert.deepEqual(JSON.parse(b),obj);inputs[name]=sha(b);
  };
  const save=(label,b)=>{
    assert(!pictures.has(label));
    if(collect)pictures.set(label,b);
  };
  inputs['study.json']=sha(source);
  match('route.json',m.route);match('entry.json',m.entry);
  for(const s of m.route.shots){
    const rgb=await approachImage(dir,s);
    inputs[s.png+'.png']=s.png;save(s.name,rgb);
  }
  const rows=[],empty=new Map(),poses={},anchors=[];
  let triplets=0,probes=m.route.shots.length,beamRestores=0;
  for(const [j,r] of m.cases.entries()){
    match('row-'+(j+1)+'.json',r);
    const label=key(r),groups=[];
    for(const [k,frames] of r.series.entries()){
      const group=[];
      for(const f of frames){
        const b=await load(f);verifyGL(f,b);
        const id=f.delta?.hash??f.png;
        inputs[id+(f.delta?'.xor':'.png')]=id;
        group.push(b);probes++;
      }
      assert(group[0].equals(group[2]),'Repeat did not restore exact RGB');
      const id=label+(k?'-suppressed':'');
      save(id,group[0]);save(id+'-omit',group[1]);
      groups.push(group);triplets++;
    }
    const [shown,omitted]=groups[0],s=r.state;
    const row={label,kind:r.kind,actor:names[r.i],d:r.d,lit:r.lit,step:s.step,t:s.t,at:s.drawn.at,parts:r.parts,
      present:sha(shown),absent:sha(omitted),pixels:apart(shown,omitted,n),grid:contrast(shown,omitted,n)};
    if(!r.lit)row.sensitivity=sensitivity(shown,omitted,n,row.grid);
    if(!r.lit&&r.kind!=='idle'){
      const {drawn,...rest}=s;
      if(!empty.has(s.step))empty.set(s.step,{rest,omitted});
      const ref=empty.get(s.step);
      assert.deepEqual(rest,ref.rest);
      assert(ref.omitted.equals(omitted),'Changed background within height/yaw controls');
      poses[label]=shown;
      if(r.kind!=='xr'){
        const other=key({...r,kind:r.kind==='lower'?'xr':'lower'});
        anchors.push({from:other,to:label,step:s.step,changed:apart(shown,poses[other],n)});
      }
    }
    if(r.lit){
      const [noBeam,neither]=groups[1];
      verifyGL(r.back,shown);beamRestores++;probes++;
      row.noBeam={pixels:apart(noBeam,neither,n),grid:contrast(noBeam,neither,n)};
      row.beamWith=apart(shown,noBeam,n,[omitted,neither]);
      row.beamWithout=apart(omitted,neither,n);
    }
    rows.push(row);
  }
  assert.equal(empty.size,1);assert.equal(anchors.length,4);
  const gates=rows.filter(r=>r.kind==='idle'&&!r.lit&&r.d===3);
  const nominal=rows.filter(r=>r.kind==='xr'),out=nominal.find(r=>r.lit&&r.d===3);
  assert.deepEqual(gates.map(r=>r.actor),names);assert.equal(nominal.length,4);
  const checks={
    xrFigureCountBoth:nominal.every(r=>r.pixels.every(enough)),
    xrBeamBoth:out.beamWith.every(reaches),
    darkThreeBoth:gates.every(r=>r.grid.every(g=>g.clears))
  };
  const summary={game,script,setup:a,n,study:sha(source),inputs,
    runSteps:m.plan.runSteps,metres:m.plan.runMetres,rooms:[...new Set(m.route.positions.map(r=>r.room))],
    actions:[m.entry.last,m.exit.last],entry:m.entry.game.steps,out:m.exit.game.steps,
    beam:m.cases[0].state.beam,input:m.cases[0].state.input,
    triplets,probes,beamRestores,anchors,rows,checks,
    limit:'One grip route to H5 in emulation. Staged geometry, not hunters. Each shown / omitted / restored comparison stays on one body step. The two trigger positions are different steps. The beam-only controls hold the trigger state. No physical Quest or recognition verdict.'};
  return {summary,pictures};
}

function print(s){
  const counts=p=>p.map(g=>g.changed).join('/');
  const grids=p=>p.map(g=>g.changed+'@'+g.meanDifference).join('/');
  console.log('Study',s.study,s.rooms,s.runSteps,s.metres,s.actions,s.entry,s.out,s.beam,s.input);
  console.log('GL views (stereo pairs)',s.probes,'exact triples',s.triplets,'beam returns',s.beamRestores);
  for(const r of s.rows)console.log(r.label,r.step,r.t,'height',r.at[1],counts(r.pixels),grids(r.grid),
    r.lit?'beam '+counts(r.beamWith)+' unchanged without meshes '+r.beamWith.map(p=>p.sameWithoutMeshes).join('/')+
      ' distinct in both '+r.beamWith.map(p=>p.distinct).join('/')+
      ' beam without '+counts(r.beamWithout)+' suppressed grid '+grids(r.noBeam.grid):
      'origins clearing '+r.sensitivity.map(p=>p.originsClearing).join('/'));
  for(const r of s.anchors)console.log(r.from,'=>',r.to,counts(r.changed));
  console.log(s.checks,s.limit);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,arg,path,...other]=process.argv.slice(2);
  assert(dir&&[undefined,'--strict','--report','--test'].includes(arg)&&!other.length);
  assert.equal(!!path,arg==='--report');
  const {summary}=await audit(dir,{test:arg==='--test'});
  print(summary);
  if(path){
    assert(path.endsWith('.json'));
    const data=JSON.stringify(summary,null,2)+'\n';
    writeFileSync(path,data,{flag:'wx'});
    console.log('Result SHA-256',sha(data));
  }
  if(arg==='--strict'&&!Object.values(summary.checks).every(Boolean))process.exitCode=2;
}
