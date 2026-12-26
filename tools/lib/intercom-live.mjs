// R718. Keep the capture clocks separate: the controller simulation,
// the rules callbacks and each of the two eyes have independent checks.
// node tools/lib/intercom-live.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per,rules} from './listener-walk.mjs';
import {record,driver,init} from './valve-glance-live.mjs';
import {followCatch} from './impact-live.mjs';
import {route,contact,delay,alert,stand} from './intercom-route.mjs';
const eq=assert.deepStrictEqual;
export const order=['early','later','still'];
const end=Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz);
export const ages=[1,6,22,end-2,end+1];
export const shared=[16756,16817,17281,17296,17311,contact];
const arrival=[18449,18690,18722,18752,18782],finish=[18814,18874,18965,18995];

export function schedule(mode){
  assert(order.includes(mode));
  const caught=mode==='early',d=caught?0:delay,wait=alert+d;
  eq([hz,per,end,delay,contact,rules.stage.feed.every,rules.stage.feed.pictures],[60,15,84,900,17326,6,3]);
  const marks=mode==='still'?finish:caught?shared:
    [...shared.map(k=>k+d),...arrival,finish[0],18844,...finish.slice(1)];
  // Give each raised tablet four displays. The feed must have refreshed
  // on its last MOVING frame, not during a subsequent diagnostic redraw.
  const windows=[[wait+1,wait+61],...caught?[]:[[18906,18966]]];
  const cuts=[alert,...shared.map(k=>k+d),...windows.flatMap(([a])=>[a+per,a+per*2])].sort((a,b)=>a-b);
  const tape=route(mode,{marks:cuts,lit:true});
  const l=tape.labels;
  eq([l.take,l.read,l.alert,l.push,l.rise,l.stand,l.takeDoor,l.takePlug,l.remaining],
     [3452,wait+1,wait+60,wait+121,wait+211,wait+974,wait+1126,wait+1218,wait+1369]);
  const a=record(tape,mode,marks,true,false,caught,{eye:640,letters:true});
  eq(a.timeline.at(-1).k,a.last);
  eq(a.timeline.filter(t=>a.rows[t.i].left.buttons[4]).map(t=>t.k),windows.flat());
  for(const [first,last] of windows){
    const visible=a.timeline.filter(t=>t.k>=first&&t.k<last).map(t=>t.k);
    eq(visible,[first,first+per,first+per*2,last-1]);
    assert(!visible.slice(0,-1).some(k=>marks.includes(k)));
  }
  // R685's Statue measurements, but on seed 7 from the H2 entrance.
  // The XR observer reads J9's hand pieces. It never places them or
  // changes the fault list, player or hunter.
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
  once('wheel:t.fix.pieces.J4,','cupboard:t.fix.pieces.J9,');
  once("rim:a.player?G.things().grips.filter(g=>g.code==='J4'):null,",
       "pieces:a.player?G.things().grips.filter(g=>g.code==='J9'):null,");
  once("tell:a.player?G.things().tells?.find(q=>q.code==='J4'):null,",
       "tell:a.player?G.things().tellLight.tells.find(q=>q.code==='J9'):null,");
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
      list.push('again');`);
  once('counter.begin(false);',`
          if(/pursuer$/i.test(mode)){
            const parts=X.leaveOut(0,true);
            undo.push(()=>check(X.leaveOut(0,false)===parts,'restore Statue'));
            s.parts??=parts;check(parts>0&&s.parts===parts,'isolate Statue');
          }
          counter.begin(false);`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  const points=[[l.take,3.8,4+37/15],[l.push,3.8,4.95],[l.rise,3.8,6.45],
    [l.eastRun,6,6.45],[l.armourDoor,6+38/15,6.45+76/15],[contact+d,6+8/15,6.45+(76+71+111)/15]];
  if(!caught)points.push([l.stand,...stand]);
  const p={...a,points,windows,code,program:sha(code),catchDelay:0,enemy:0,slots:[],caps:[],
    diorama:true,crossing:true};
  return caught?followCatch(p,ages):p;
}

// Insist on exactly fifteen seconds of unchanged under-van input.
// The comparison stops at the first contact, before the player's
// controller is suspended for the catch.
export function isolate(a,b,c){
  eq([a.mode,b.mode,c.mode,a.last,b.last,c.last],['early','later','still',contact,18995,18995]);
  eq(a.query,b.query);eq(c.query,b.query);
  const through=a.timeline.find(t=>t.k===alert).i+1;
  eq(b.rows.slice(0,through),a.rows.slice(0,through));
  const i=b.timeline.find(t=>t.k===alert+delay).i+1;
  const idle=b.rows.slice(through,i);
  eq(idle.reduce((n,x)=>n+x.n,0),delay);
  for(const r of idle)eq({...r,n:0},{...a.rows[through-1],n:0});
  const last=i+a.rows.length-through;
  eq(b.rows.slice(i,last),a.rows.slice(through));
  for(let j=i;j<last;j++)eq(b.timeline[j].k,a.timeline[j-i+through].k+delay);
  eq(c.timeline,b.timeline);
  const changed=[];
  for(const [j,x] of b.rows.entries()){
    const y=c.rows[j];
    eq({...y,left:{...y.left,pos:x.left.pos}},x);
    if(hash(x.left.pos)!==hash(y.left.pos))changed.push(b.timeline[j].k);
  }
  eq(changed,[18829,18844,18859,18874,18875,18880,18885,18890,18895,18900]);
  return {through,i,last,changed};
}
export function plans(){
  const cases={},list={};
  for(const mode of order){
    const p=list[mode]=schedule(mode);
    const {query,eye,commands,code,program,marks,rows,ages=[],last,caught}=p;
    eq([query,eye,commands,program],[{mode:'live',tier:'quest',seed:7,sound:0,xrlight:'right'},640,hash(rows),sha(code)]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  isolate(list.early,list.later,list.still);
  return {driver,init,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),{engine}=await import('./dock-throw-replay.mjs'),{api}=await engine();
  const {loadingBay}=await import('./trolley-pass-play.mjs');
  for(const [m,q] of Object.entries(doc.cases)){
    const p=schedule(m),{summary:s,frames,events,steps}=loadingBay(api,p),base=loadingBay(api,route(m,{lit:true}));
    eq([s.steps,s.result?.caughtBy],[p.last,p.caught?'statue':undefined]);
    eq(events,base.events);eq(steps,base.steps);
    eq(events.filter(e=>e.type==='fixed'),m==='later'?[{step:18870,t:314.5,type:'fixed',job:'J9'}]:[]);
    for(const [k,x,z] of p.points){
      const f=frames.find(q=>q.k===k);assert(f);
      assert(Math.hypot(x-f.x,z-f.z)<1e-5,m+' missed '+k+' '+f.x+' '+f.z);
    }
    console.log(m,q.packets,q.commands,q.program,q.marks.length,s.t,s.body,s.rules);
  }
  console.log('Programs',hash(doc));
}
