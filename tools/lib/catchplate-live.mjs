// R720. Real title to Staff locker. The only different input in the
// two visits is the end of the left-hand arc and its return to rest.
// node tools/lib/catchplate-live.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per,rules} from './listener-walk.mjs';
import {record,driver,init} from './valve-glance-live.mjs';
import {watchLamp,compareShell} from './lattice-live.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {followCatch} from './impact-live.mjs';
import {approach,attempts,comparePlans,packets,panelDown,review} from './earpiece-cover.mjs';
import {playCover} from './earpiece-replay.mjs';
import {schedule as phone} from './earpiece-live.mjs';
const eq=assert.deepStrictEqual;
export const order=attempts,contact=24076,entry=21916,hidden=21991;
const end=Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz);
export const ages=[1,6,22,end-2,end+1];
export const hinge=[21897,21898,21901,21903,21904];
export const openings=[24016,24076,29491,31576,31696,31951];
// The rig faces out only on the first *presented* hidden frame.
// Do not split the original packet containing the hidden transition.
export const long=[panelDown,21767,21873,...hinge,entry,21989,22049,22109,...openings,32221,32252];
export const brief=[21898,21903,21904,entry,22109,24016,24061,contact-1,contact];
const boundaries=[...new Set([...long,...brief])].sort((a,b)=>a-b);
eq([hz,per,end,packets,panelDown],[60,15,84,553,21707]);

export function schedule(mode){
  const source=approach(mode),caught=mode==='short',marks=caught?brief:long;
  const {labels:l}=source,base=phone('wait');
  eq([l.readyH6,l.takeH6,l.drawH6_3,l.drawH6_5,l.drawH6_6],hinge);
  eq([l.listH6,l.endH6],[32221,32252]);
  const tape=markPackets(source,boundaries);
  eq(tape.rows.slice(0,packets),base.rows);
  eq(tape.timeline.filter(t=>t.k>=21989&&t.k<=22049).map(t=>[t.k,tape.rows[t.i].n]),[[21989,hz],[22049,hz]]);
  const a=watchLamp(record({...tape,lattice:true},mode,marks,true,false,caught,{eye:640,letters:true}));
  const windows=[...base.windows,...caught?[]:[[l.liftH6,l.dropH6]]];
  eq(a.timeline.filter(t=>a.rows[t.i].left.buttons[4]).map(t=>t.k),windows.flat());
  for(const [up,down] of windows){
    const on=a.timeline.filter(t=>t.k>=up&&t.k<down).map(t=>t.k);
    eq([on.length,on[0],on.at(-1)],[4,up,down-1]);
    assert(!on.slice(0,-1).some(k=>marks.includes(k)));
  }
  eq(a.timeline.at(-1).k,caught?contact:l.endH6);
  const slots=caught?[]:openings,staffEdges=hinge.filter(k=>marks.includes(k));
  let code=a.code;
  function once(x,y){eq(code.split(x).length,2,x);code=code.replace(x,()=>y);}
  once('first.seed===12','first.seed==='+source.seed);
  once('open:n.hideOpen[19],',`open:n.hideOpen[1],other:n.hideOpen[0],staff:n.hideOpen[5],
      flash:n.P.flash,tablet:n.P.tablet,own:n.P.own,dockLight:n.roomLitEff(s.R.dock),
      grace:c.graceUntil,ray:[c.px,c.py,n.P.px,n.P.py],
      cast:n.C.map(o=>({id:o.id,awake:o.awake,mode:o.mode,at:n.posOf(o),
        node:o.node,sees:o.sees,knows:o.knowsHide,heard:o.heardAt,heardHide:o.heardHide,
        path:o.dP,direct:o.eP})),`);
  once('inner:w.inner,','inner:w.inner,van:w.grips.given.H2,staff:w.grips.given.H6,');
  once('wheel:t.fix.pieces.J4,','cupboard:t.fix.pieces.J9,phone:t.fix.pieces.J2,');
  once('false&&'+JSON.stringify(compareShell)+'.includes(step)',JSON.stringify(slots)+'.includes(step)');
  once("r.hide.i===19,'not in H20'","r.hide.i===5,'not in H6'");
  // These omissions affect only stopped comparison draws. The real
  // exposure is first, before the held and fully restored witnesses.
  once("list.push('again');",`
      s.source.visible=root.visible;
      if(${JSON.stringify(staffEdges)}.includes(step)){
        check(r.cur?.code==='H6'&&r.bar&&r.panel,'wrong locker');
        list.push('noEdge','noDoor','noHands');
      }
      list.push('again');`);
  once('counter.begin(false);',`
          if(mode==='noEdge'||mode==='noDoor'){
            const part=find(mode==='noEdge'?'way edge':'way panel');
            s[mode]=part.matrixWorld.elements.slice();
            mask(part,undo);
          }
          if(mode==='noHands'){
            const hands=new Set();
            for(const scene of window.__motionScenes)scene.traverse(m=>{
              if(m.name==='xr hand')hands.add(m);
            });
            check(hands.size===2,'both gloves');
            for(const hand of hands)mask(hand,undo);
            s.hands=hands.size;
          }
          counter.begin(false);`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  const points=[[panelDown,...source.opts.pos],[l.stopH6,...source.opts.stand],[l.takeH6,...source.opts.stand]];
  const p={...a,code,program:sha(code),slots,points,windows,staffEdges,watchRail:true};
  return caught?followCatch(p,ages):p;
}

export function isolate(a,b){
  const {diff}=comparePlans(),changes=[];
  eq([a.mode,b.mode,a.last,b.last],['pull','short',32252,contact]);
  eq(a.query,b.query);eq(a.timeline.slice(0,b.rows.length),b.timeline);
  for(const [i,row] of b.rows.entries()){
    const other=a.rows[i],emulated=structuredClone(row);
    if(hash(row)!==hash(other)){
      changes.push(b.timeline[i].k);
      emulated.left.pos=other.left.pos;
    }
    eq(emulated,other,'packet '+i);
  }
  // The entry photograph splits the same four-step return pose into
  // three steps and one. Account for both, without adding a new pose.
  for(const plan of [a,b]){
    const i=plan.timeline.find(t=>t.k===entry).i;
    const [u,v]=plan.rows.slice(i,i+2);
    eq([u.n,v.n,plan.timeline[i+1].k],[3,1,entry+1]);
    eq({...u,n:1},v);
  }
  eq(changes,[...diff,entry].sort((x,y)=>x-y));
  return changes;
}
export function plans(){
  const cases={},list={};
  for(const mode of order){
    const p=list[mode]=schedule(mode);
    const {query,eye,commands,code,program,marks,rows,ages=[],last,caught}=p;
    eq([query,eye,commands,program],[{mode:'live',tier:'quest',seed:7,sound:0,xrlight:'right'},640,hash(rows),sha(code)]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  isolate(list.pull,list.short);
  return {driver,init,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),{engine}=await import('./dock-throw-replay.mjs'),{api}=await engine();
  const {plans:original,diff}=comparePlans(),results=[];
  for(const raw of original){
    const p=schedule(raw.mode),ref=await playCover(api,raw),run=await playCover(api,p);
    results.push(review(ref));
    for(const k of ['steps','beats','events','offers'])eq(hash(run[k]),hash(ref[k]),p.mode+' '+k);
    eq({...run.summary,tape:raw.commands},ref.summary);
    eq([run.summary.steps,run.summary.result?.caughtBy],[p.last,p.caught?'lamp':undefined]);
    console.log(p.mode,p.rows.length,p.marks.length,p.commands,p.program,run.summary.body,run.summary.rules);
  }
  const receipt=hash({diff,results});
  eq(receipt,'ead89a6820d122d7178acaf9423379de237a354ea6ecc5da222677db5596e692');
  console.log('Rehearsal',receipt,'Programs',hash(doc));
}
