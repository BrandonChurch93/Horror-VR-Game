// R719. Re-run the real seed 7 night. Only split packets for exposures;
// the second and third routes repeat every stride and hand coordinate.
// node tools/lib/earpiece-live.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per,rules} from './listener-walk.mjs';
import {record,driver,init} from './valve-glance-live.mjs';
import {followCatch} from './impact-live.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {schedule as cupboard,ages} from './intercom-live.mjs';
import {toPhone,isolateReturn,playReturn,outcome} from './intercom-return.mjs';
const eq=assert.deepStrictEqual;
export {ages};
export const order=['now','wait','open'],contact=19696,delay=15*hz,panel=18995,first=458;
export const shared=[19591,19636,19666,19681,contact-1,contact];
const across=[20676,20776,21013,21276];
export const receiver=[21331,21332,21451,21570,21571,21616];
export const paired=[...receiver,21676,21707];
const prefix='778a3d0c944244928dc5678910478ba82196730147c9c91914b43804963d8cf7';
eq([hz,per,delay,rules.stage.feed.every,rules.stage.feed.pictures],[60,15,900,6,3]);

export function schedule(mode){
  assert(order.includes(mode));
  const caught=mode==='now',source=toPhone(mode),d=source.opts.delay;
  const match=shared.map(k=>k+d);
  const marks=caught?shared:mode==='wait'?[...match,...across,...paired]:paired;
  // Keep the third visit's controller stream aligned even when only
  // the last shots matter. No images from the other runs are replayed.
  const tape=markPackets(source,caught?shared:[...match,...across,...paired]);
  const l=tape.labels,windows=[...cupboard('later').windows,...caught?[]:[[l.showResult,l.lowerResult]]];
  const a=record(tape,mode,marks,true,false,caught,{eye:640,letters:true});
  eq([a.timeline.at(-1).k,a.last,hash(a.rows.slice(0,first)),a.timeline[first-1].k],
     [a.last,caught?contact:21707,prefix,panel]);
  eq(a.timeline.filter(t=>a.rows[t.i].left.buttons[4]).map(t=>t.k),windows.flat());
  for(const [start,end] of windows){
    const ticks=a.timeline.filter(t=>t.k>=start&&t.k<end).map(t=>t.k);
    eq([ticks.length,ticks[0],ticks.at(-1)],[4,start,end-1]);
    assert(!marks.some(k=>ticks.slice(0,-1).includes(k)));
  }
  // Inspect the adopted J2 mesh and its tell, not a replacement. Each
  // leave-out draw happens after a moving picture and is undone in place.
  let code=a.code;
  function once(x,y){eq(code.split(x).length,2,x);code=code.replace(x,()=>y);}
  once('first.seed===666','first.seed==='+tape.seed);
  once("q.id==='listener'","q.id==='statue'");
  once('sound:n.sounds,hidden:',`sees:c.sees,knows:c.knowsHide,direct:c.eP,freeze:c.lit,
      guardNode:n.P.node,open:n.hideOpen[1],other:n.hideOpen[0],flash:n.P.flash,tablet:n.P.tablet,
      pa:n.F.pa,mask:n.F.mask,lit:n.playerLit(),exit:n.P.exiting,
      cast:n.C.map(o=>({id:o.id,awake:o.awake,mode:o.mode,at:n.posOf(o),
        node:o.node,sees:o.sees,knows:o.knowsHide,heard:o.heardAt,heardHide:o.heardHide,
        path:o.dP,direct:o.eP})),sound:n.sounds,hidden:`);
  once('inner:w.inner,','inner:w.inner,van:w.grips.given.H2,');
  once('wheel:t.fix.pieces.J4,','cupboard:t.fix.pieces.J9,phone:t.fix.pieces.J2,');
  once("rim:a.player?G.things().grips.filter(g=>g.code==='J4'):null,",
       "hook:a.player?G.things().grips.filter(g=>g.code==='J2'):null,");
  once("tell:a.player?G.things().tells?.find(q=>q.code==='J4'):null,",
       "signal:a.player?G.things().tellLight.tells.find(q=>q.code==='J2'):null,");
  once('r.actors?.[2]?.mode','r.actors?.[0]?.mode');
  once('X.headIn(2,64,64)','X.headIn(0,64,64)');
  once('head:rail?null:X.headIn(2,eye,eye)?.map(ranges)??null,',
       'actor:0,head:X.headIn(0,eye,eye).map(ranges),');
  once("if(t.phase==='night'){\n      const list=['held'];",
       "if(t.phase==='night'||t.phase==='caught'){\n      const list=['held'];");
  once("list.push('again');",`
      const root=find('night creatures').getObjectByName('statue'),head=root.getObjectByName('head');
      check(head.isBone&&head.parent.name==='neck','Statue head');
      const pose=o=>o.matrixWorld.elements.slice();
      s.drawnPose={feet:pose(root),head:pose(head),neck:pose(head.parent)};
      check(draw.drawn===r.tablet,'tablet draw');
      list.push('pursuer');
      if(draw.board)list.push('barePursuer');
      if(draw.drawn)list.push('clearPursuer');
      if(${JSON.stringify(receiver)}.includes(step))list.push('noPhone','noGloves');
      list.push('again');`);
  once('counter.begin(false);',`
          if(/pursuer$/i.test(mode)){
            const parts=X.leaveOut(0,true);
            undo.push(()=>check(X.leaveOut(0,false)===parts,'restore Statue'));
            s.parts??=parts;check(parts>0&&s.parts===parts,'isolate Statue');
          }
          if(mode==='noPhone'){
            const part=find('phone_handset@J2');
            s.partPose=part.matrixWorld.elements.slice();
            mask(part,undo);
          }
          if(mode==='noGloves'){
            const hands=new Set();
            for(const scene of window.__motionScenes)scene.traverse(m=>{
              if(m.name==='xr hand')hands.add(m);
            });
            check(hands.size===2,'both hands');
            for(const hand of hands)mask(hand,undo);
            s.hands=hands.size;
          }
          counter.begin(false);`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  const points=source.opts.legs.filter(o=>o.end<=a.last).map(o=>[o.end,...o.pos]);
  const p={...a,points,windows,code,program:sha(code),catchDelay:0,enemy:0,slots:[],caps:[],
    diorama:true,crossing:true,watchRail:true,bellwire:!caught,receiver,lantern:null};
  return caught?followCatch(p,ages):p;
}

export function isolate(a,b,c){
  eq([a.mode,b.mode,c.mode,a.last,b.last,c.last],['now','wait','open',contact,21707,21707]);
  eq(a.query,b.query);eq(c.query,b.query);
  const offset=b.timeline.find(o=>o.k===panel+delay).i+1-first;
  eq(offset,15);
  eq(b.rows.slice(0,first),a.rows.slice(0,first));
  for(const row of b.rows.slice(first,first+offset))eq(row,{...a.rows[first-1],n:hz});
  eq(b.rows.slice(first+offset,a.rows.length+offset),a.rows.slice(first));
  eq(b.timeline,c.timeline);
  const buttons=[];
  for(const [i,row] of b.rows.entries()){
    const other=structuredClone(c.rows[i]);
    if(other.left.buttons[1]!==row.left.buttons[1]){
      eq([other.left.buttons[1],row.left.buttons[1]],[0,1]);
      buttons.push([b.timeline[i].k,row.n]);
      other.left.buttons[1]=1;
    }
    eq(row,other,'packet '+i);
  }
  eq([buttons[0][0],buttons.at(-1)[0],buttons.reduce((s,r)=>s+r[1],0)],[21332,21586,255]);
  return {offset,buttons};
}

export function plans(){
  const cases={},list={};
  for(const mode of order){
    const p=list[mode]=schedule(mode);
    const {query,eye,commands,code,program,marks,rows,ages=[],last,caught}=p;
    eq([query,eye,commands,program],[{mode:'live',tier:'quest',seed:7,sound:0,xrlight:'right'},640,hash(rows),sha(code)]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  isolate(list.now,list.wait,list.open);
  return {driver,init,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),{engine}=await import('./dock-throw-replay.mjs'),{api}=await engine();
  const all=isolateReturn(),found=[];
  for(const base of all){
    const ref=await playReturn(api,base);found.push(outcome(ref));
    if(!order.includes(base.mode))continue;
    const p=schedule(base.mode),run=await playReturn(api,p),r=outcome(run);
    eq([run.events,run.steps,run.beats],[ref.events,ref.steps,ref.beats]);
    eq([r.steps,r.caught],[p.last,p.caught?'statue':null]);
    console.log(p.mode,p.rows.length,p.marks.length,p.commands,p.program,r.body,r.rules);
  }
  eq(hash(found),'901e9c64883907ed475c9e97c06fff1822c649605e83ab2f360c02f1e6863e7d');
  console.log('Programs',hash(doc));
}
