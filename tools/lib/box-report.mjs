// R637. Match the two first-person visits to the N17 impact and to the
// independently stepped night. Read only closed visits. No camera edits.
// node tools/lib/box-report.mjs out/work
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,nav} from './listener-walk.mjs';
import {path,predict,study,prefix,visits} from './box-search.mjs';
import {readVisit} from './box-live.mjs';
import {audit,decode} from './box-pixels.mjs';
import {readXR} from './shield-live.mjs';
import {readDesk} from './shield-desktop.mjs';
import {trial} from './shield-build.mjs';

const eq=assert.deepStrictEqual,near=(x,y)=>assert(Math.abs(x-y)<1e-6,x+' vs '+y);
const project=(o,keys)=>keys.map(k=>o[k]);
const beat=(v,k)=>v.beats.find(x=>x.k===k);
const shot=(v,k)=>v.shots.find(s=>s.label==='step-'+k);
const packet=(v,k)=>v.log.find(r=>r.k===k);
const at=(v,L,key)=>packet(v,L[key]);
const keys=['k','t','at','mode','heard','target','hidden','phase'];
const mm=x=>Math.round(1000*x);

// A pull/push request is counted from the hand, not the drawn handle.
// The handle stops at its limit; the wrist can and does go farther.
function hands(v,L,mode){
  const get=key=>at(v,L,key),travel=[];
  function check(key,way,displacement,held,spent,pulses){
    const r=get(key),g=r.grip;
    const moved=r.hand[2]-g.rest[2];
    near(moved,displacement/1000);
    eq([g.code,g.mode,g.held,g.spent,r.pulses,r.controls.left.buttons[1]],
      ['H11',way,held,spent,pulses,Number(held)],key);
    if(held)near(g.d,Math.min(g.need,displacement/1000));
    travel.push([key,r.k,mm(moved),mm(g.d),r.pulses]);
  }
  check('readyGrip','in',0,false,false,0);
  check('take','in',0,true,false,0);
  check('short','in',199,true,false,0);
  check('pull','in',201,true,true,1);
  check('let','in',201,false,false,1);
  check('reachOut','out',0,false,false,1);
  check('takeOut','out',0,true,false,1);
  for(const key of ['notYet','heldShort'])check(key,'out',149,true,false,1);
  for(const key of ['leave','heldOut'])check(key,'out',151,true,true,2);
  check('openHand','out',151,false,false,2);
  eq([get('pull').grip.need,get('leave').grip.need],[.2,.15]);
  for(const r of v.log.filter(r=>r.i!==null&&r.k>0)){
    eq(r.pulses,Number(r.k>=L.pull)+Number(r.k>=L.leave));
    if(r.k>=L.let&&r.k<L.takeOut)eq(r.controls.left.buttons[1],0);
  }
  for(const [key,phase] of [['heldShort','hidden'],['leave','hidden'],['insideLast','hidden'],
    ['leaving','exiting'],['endFade','exiting'],['free','free'],['last','free']]){
    const r=get(key);
    eq([r.game.phase,r.now.mode,r.game.torch,r.pulses],[phase,mode,false,key==='heldShort'?1:2]);
  }
  eq([get('pull').last.step,get('leave').last.step],[L.pull-1,L.leave-1]);
  eq(get('free').now.at,[.9,15.05]);
  for(const key of ['offCentre','quarter','last','halfMetre']){
    const r=get(key);eq([r.game.pace,r.game.hidden,r.game.phase],['sneak',-1,'free']);
    near(r.game.x,.9+(r.k-L.free)/hz);near(r.game.z,15.05);
  }
  return travel;
}

function route(q,reference){
  const {v,p}=q,L=p.labels,old=reference.v,mode=p.mode;
  const program=path(mode),r=predict(program),input=v.log.filter(l=>l.i!==null);
  eq(input.map(a=>a.controls),program.rows.slice(0,input.length));
  eq([v.card,v.device,v.version,v.summary],[old.card,old.device,old.version,trial]);
  const end=L.approaching,cut=input.findIndex(a=>a.k===end)+1;
  eq([cut,hash(input.slice(0,cut).map(a=>a.controls))],[107,prefix]);
  for(const [i,l] of input.slice(0,cut).entries()){
    eq(l.controls,old.log[i].controls);eq(l.now,old.log[i].now);
  }
  const same=v.beats.filter(t=>t.k<L.leave);
  eq(same,old.beats.slice(0,same.length));
  eq(v.beats.length,r.checks.length);
  let maxDrift=0,maxNode=0;
  const other=[];
  for(const [i,b] of v.beats.entries()){
    const a=r.checks[i];eq(project(b,keys),project(a,keys),'callback '+i);
    const d=Math.hypot(a.guard[0]-b.guard[0],a.guard[1]-b.guard[1]);
    assert(d<1e-6);maxDrift=Math.max(maxDrift,d);
    if(a.player!==b.player){
      // Do not call the float-input path node-identical. Pin independent
      // cell discrepancies and require none after the shield approach.
      other.push(b.k);
      const dist=Math.hypot(nav.x[a.player]-nav.x[b.player],nav.y[a.player]-nav.y[b.player]);
      assert(Number.isFinite(dist));maxNode=Math.max(maxNode,dist);
    }
  }
  eq([other.length,other[0],other.at(-1)],[104,195,2430]);
  const nearest=v.beats.filter(b=>b.phase==='hidden').reduce((a,b)=>b.physical<a.physical?b:a);
  eq([nearest.k,nearest.t,nearest.physical,nearest.at],[r.closest.k,r.closest.t,r.closest.d,r.closest.at]);
  eq([nearest.k,nearest.t,nearest.mode,nearest.hidden],[2820,47,'search',10]);
  const clang=v.beats.flatMap(b=>b.sounds.filter(s=>s.what==='knocked').map(s=>[b.k,s.thing,s.kind]));
  eq(clang,[[2460,'N17','clang']]);
  eq(beat(v,2460).signal.map(s=>[s.node,s.r]),[[2705,25],[2705,20]]);
  const changes=v.beats.flatMap((q,i)=>i&&v.beats[i-1].mode!==q.mode?[[q.k,q.t,q.mode]]:[]);
  const expected=[[1800,30,'patrol'],[2460,41,'hunt'],[2790,46.5,'search']];
  if(mode==='patrol')expected.push([3390,56.5,'patrol']);
  eq(changes,expected);
  eq([beat(v,2565).target,beat(v,2670).hidden,beat(v,2685).phase],[2865,10,'hidden']);
  const travel=hands(v,L,mode),last=input.at(-1),endT=v.final.t;
  eq([r.end.k,r.end.t,r.end.who],[last.k,endT,v.interruption?.result.caughtBy??null]);
  near(r.end.x,last.game.x);near(r.end.z,last.game.z);
  const walked=last.game.x-at(v,L,'free').game.x;
  if(mode==='search'){
    eq([last.k,last.phase,last.catch.steps,v.interruption.step,endT],[2986,'caught',0,2986,49.75]);
    const after=v.log.slice(input.length);
    eq(after.map(a=>a.clock-last.clock),p.payload.after);
    eq(after.map(a=>a.phase),p.payload.after.map(k=>k>=180?'title':'caught'));
    eq(v.interruption.result,v.final.result);
    eq([v.final.phase,v.final.result.caughtBy,v.final.result.hides,v.final.result.bumps],['title','listener',1,1]);
    near(walked,.5);
  }else{
    eq([last.k,v.final.phase,endT,last.now.mode,last.now.phase,last.now.inside,last.game.pace],
      [3871,'night',64.5,'patrol','free',-1,'still']);
    eq(v.beats.flatMap(b=>b.events).filter(e=>e.type==='caught'),[]);
    eq(at(v,L,'five').game.pace,'sneak');near(walked,5);
  }
  const record={mode,visit:q.visit,commands:p.commands,packets:input.length,callbacks:v.beats.length,
    start:cut,prior:same.length,maxDrift,maxNode,other:[other.length,other[0],other.at(-1)],
    closest:r.closest,changes,travel,leave:L.leave,free:L.free,last:last.k,walked,endT,phase:v.final.phase};
  console.log('Path',JSON.stringify(record));return record;
}

function sight(data,v){
  const lines=[],effects=[];
  for(const [i,s] of data.samples.entries()){
    eq([s.step,s.t,s.corners.map(o=>o.whole),s.restores],[study[i],46.5+i*.25,[true,true],7]);
    const b=beat(v,(s.t*hz));
    // First sample: last body step of an interval. The other four are
    // the FIRST step after a rule update, not the end of that interval.
    eq(s.step-b.k,i===0?per:1);
    const drawn=i===0?b:beat(v,b.k-per);
    eq(s.actor,b.at);
    const rounded=drawn.at.map(x=>+x.toFixed(2));
    eq(s.shown.at,[rounded[0],0,rounded[1]]);
    for(const [e,m] of s.stats.live.entries()){
      const open=s.stats.shell[e],hidden=open.blocked;
      assert(open.grid.clears&&open.inside>0);
      for(const tag of ['grip','words']){
        const alt=s.stats[tag][e],d=alt.blocked;
        assert(d.layerChanged>0);
        effects.push([s.step,e,tag,d.pixels,d.inHead,d.changedEffect,d.headEffect]);
      }
      lines.push([s.step,s.t,e,m.changed,m.inside,m.grid.changed,m.grid.clears,open.changed,open.inside,
        hidden.pixels,hidden.black,hidden.blackInHead,hidden.absoluteContrast]);
    }
  }
  const end=data.rest.filter(x=>x.label.startsWith('end-'));
  if(data.mode==='search'){
    eq(end.map(x=>[x.label,x.phase,x.black]),[['end-12','caught',false],['end-85','caught',true],['end-180','title',false]]);
    eq(data.samples[2].stats.live.map(m=>m.changed),[0,6]);
    for(const s of data.samples.slice(3))eq(s.stats.live.map(m=>m.changed),[0,0]);
  }else eq(end,[]);
  console.log('Eyes',data.mode,JSON.stringify(lines));
  console.log('Grip or lettering',data.mode,JSON.stringify(effects));
  return {mode:data.mode,digest:hash(data),files:data.files,lines,effects,ending:end};
}

export async function report(w){
  eq([hz,per],[60,15]);
  const ref=readXR(join(w,'shield483-trial-knock'),'knock',trial);
  const desk=readDesk(join(w,'desk483-trial-knock'),'knock',trial);
  const pair=visits.map(mode=>readVisit(join(w,'box484-'+mode),mode));
  const [first,second]=pair,[u,l]=pair.map(x=>x.v),paths=pair.map(q=>route(q,ref));
  const early=first.p.labels,late=second.p.labels;
  const a=packet(u,early.match),desktop=desk.frames.find(r=>r.label==='near');
  const shared=['k','t','at','phase','torch','inside','target','actor','mode'];
  eq(project(a.now,shared),project(desktop.now,shared));
  eq([desktop.now.prompt,desktop.k,desktop.now.t],['E: get out',2805,46.5]);
  const previous=ref.v.shots.find(s=>s.step===early.match);
  const [oldRGB]=await decode(ref.dir,previous),[newRGB]=await decode(first.dir,shot(u,early.match));
  assert(oldRGB.equals(newRGB));
  const same=previous.frames[0].image.rgb;eq(same,shot(u,early.match).frames[0].image.rgb);
  console.log('Reference',desktop.jpg,ref.visit,same);
  eq(late.leave-early.leave,10*hz);
  eq(late.free-early.free,10*hz);
  const suffix=(q,end)=>q.v.log.filter(a=>a.k>=q.p.labels.reachOut&&a.k<=end).map(a=>a.controls);
  const actions=suffix(first,early.halfMetre);eq(actions,suffix(second,late.halfMetre));
  eq(actions.length,23);
  eq(path('search').rows,path('patrol',{lean:false,delay:0}).rows);
  for(const k of study){
    const A=packet(u,k),B=packet(l,k);
    eq(A.now,B.now);
    eq(A.controls.head.slice(3),B.controls.head.slice(3));eq(A.figure,B.figure);
    near(A.head.y-B.head.y,.1);near(Math.hypot(A.head.x-B.head.x,A.head.z-B.head.z),.04);
  }
  const views=[];
  for(const q of pair)views.push(sight(await audit(q),q.v));
  for(const [i,v] of views.entries()){
    eq(v.lines.map(x=>x[3]),i?[272,269,134,141,0,1,0,0,0,0]:[1312,1286,755,731,0,6,0,0,0,0]);
    eq(v.lines.filter(x=>x[0]===2836).map(x=>x[7]),i?[33514,31129]:[28186,25978]);
    eq(v.effects.length,20);
    for(const x of v.effects)eq(x.slice(3),[0,0,0,0]);
  }
  const record={game:trial.game,manifest:trial.manifest,prior:ref.visit,matched:same,desktop:desktop.jpg,
    sameInputs:actions.length,pushAndSneak:hash(actions),paths,views};
  console.log('Comparison',hash(record),'matching exit packets',actions.length,hash(actions));
  return record;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await report(process.argv[2]);
