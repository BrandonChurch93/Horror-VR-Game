// Lead 1001 / R491. Compare the old controller test and the candidate
// beside it. No change to the test, the tolerances or the served game.
// node tools/lib/floor-check.mjs GAME DOCK DROPS REPORT write|read
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {digest,sha} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';
import {near,distance} from './xr-shelter-stick.mjs';
import {open,plan,delta,query,start,end} from './dock-throw-route.mjs';
import {match,xyz,velocity,predict,backwards,prior,historical,compareOwner,onFloor} from './dock-throw-flight.mjs';
import {load,walk,land} from './dock-throw-check.mjs';
import {eyes,difference,contact} from './dock-throw-pixels.mjs';
import {add,sub,flat,scale,forward} from './throw-line.mjs';
import {items,anchor,settle,within,range} from './floor-contact.mjs';

const eq=assert.deepEqual;
const at=(v,label)=>{
  const rows=v.rows.filter(r=>r.label===label);
  eq(rows.length,1,label);return rows[0];
};
const codes=Object.keys(items);
const original={
  N3:{hand:prior.hand,base:prior.base,observed:prior.landed,air:false},
  N7:{hand:[39.74964188933373,1.2341421842575073,7.8539798080921175],
    base:[39.74964188933373,.8964421842575073,7.8539798080921175],
    observed:[39.74964188933373,prior.controlY,7.8539798080921175],air:true},
  N12:{hand:[15.446020191907882,1.41414213180542,12.119641840457916],
    base:[15.446020191907882,1.1141421318054199,12.119641840457916],
    observed:[15.446020191907882,0,12.119641840457916],air:false}
};

// Extra cross-check when the full original report is available. The
// comparison above needs no private file or visits from the old checkout.
export function archived(bytes){
  const receipt=compareOwner(bytes),r=JSON.parse(bytes);
  for(const [code,k] of [['N3','throw'],['N7','drop'],['N12','late']]){
    const {name,i,held,after,thrown:t,landed:o}=r[k];
    const spec=items[code];
    eq([name,i,held,after,t.thing,o.code],[spec.name,spec.i,spec.i,-1,spec.i,code]);
    eq({hand:t.from,base:t.foot,observed:xyz(o),air:o.air},original[code]);
    eq(onFloor(o),code!=='N7');
  }
  return receipt;
}

// Compare the full controller paths. Absolute frame numbers may differ:
// the extra eye readbacks are paused and do not advance the body clock.
export function twins(code,a,h){
  const {mode,hold,before}=items[code];
  eq([a.mode,h.mode],[mode,hold]);assert(a!==h);
  for(const k of ['identity','first','version','iwer','card','device'])eq(a[k],h[k]);
  eq(a.rows.length,h.rows.length);
  let changed=0;
  for(const [i,r] of a.rows.entries()){
    const b=h.rows[i],past=r.game.steps>before;
    eq(r.clock-a.menu[2].clock,b.clock-h.menu[2].clock);
    for(const k of ['n','label','head','rig','room','rule','t','left','inRig','light','tier'])eq(r[k],b[k]);
    eq(r.game.steps,b.game.steps);
    const controls=structuredClone(r.controls);
    if(past){
      eq([controls.left.buttons[1],b.controls.left.buttons[1]],[0,1]);
      controls.left.buttons[1]=1;changed++;
    }else{
      const body=({clock,frame,...o})=>o;
      eq(body(r),body(b));
    }
    eq(controls,b.controls);
  }
  const common=v=>v.beats.filter(b=>b.step<=before);
  eq(common(a),common(h));assert(changed>0);
  return {shared:a.rows.length-changed,changed,sharedBeats:common(a).length};
}

// The same hand, timing, direction and travel tests as the owner. Check
// the recorded pose interval as well as the source's velocity history.
export function motion(lab,code,v){
  const {i,before}=items[code],{m:{hz,data:{rules}},api:{XR}}=lab;
  const late=code==='N12',swing=code==='N3',n=late?12:3;
  const frame=label=>at(v,label),aim=frame(late?'aim-1':'aim-3'),opened=frame('at-'+n);
  const far=frame('far'),offered=frame('offer'),held=frame('taken');
  const t=opened.thrown,history=opened.swing;
  assert(!far.canTake&&frame('far-grip').game.holding===-1&&frame('refused').game.holding===-1);
  assert(offered.canTake&&held.game.holding===i&&distance(held.heldAt,held.left)<.01);
  assert(opened.game.holding===-1&&t&&t.thing===i);
  eq([aim.game.steps,aim.game.holding,aim.wish.grab,opened.game.steps,opened.wish.grab],
    [before,i,true,before+n,false]);
  const aims=v.rows.filter(r=>r.label.startsWith('aim-'));
  eq(aims.map(r=>r.n),late?[12]:[3,3,3]);
  for(const r of aims)match(r.controls.left.pos,start,2e-7);
  if(!swing)assert(!v.rows.some(r=>r.label==='turned'));
  match(opened.controls.left.pos,code==='N7'?start:end,2e-7);
  const gap=(opened.clock-aim.clock)/hz,moved=distance(aim.left,opened.left);
  const length=Math.hypot(...delta);
  near(moved,code==='N7'?0:length,1e-6);
  eq(gap,n/hz);
  near(t.speed,history.speed);near(t.far,history.far);near(t.over,history.over);
  if(late){
    assert(gap>XR.swing.late);eq([t.over,t.far],[0,0]);
  }else{
    assert(gap<XR.swing.over&&t.over>=XR.swing.over);
    near(t.over,(opened.clock-frame('aim-2').clock)/hz);
    match(history.v,scale(sub(opened.inRig,frame('aim-2').inRig),1/t.over));
  }
  let angle=null;
  if(swing){
    const want=forward(aim.rig.yaw*Math.PI/180,...delta);
    const cosine=t.dir.reduce((s,v,j)=>s+v*want[j],0)/(Math.hypot(...t.dir)*length);
    angle=Math.acos(Math.min(1,Math.max(-1,cosine)))*180/Math.PI;
    assert(t.speed>0&&Math.abs(t.far-length)<.002&&t.over>0);
    assert(Math.abs(t.speed-length/t.over*XR.swing.gain)<.01&&angle<.5);
    match(t.dir,prior.dir);near(t.speed,prior.speed);
  }else{
    eq([t.speed,history.v,t.dir],[0,[0,0,0],[0,-1,0]]);
    if(!late)eq([aim.swing.speed,aim.swing.far,moved],[0,0,0]);
  }
  return {gap,moved,window:t.over,far:t.far,speed:t.speed,cut:Math.min(rules.hand.throwMax,t.speed),angle,
    hand:opened.left,handGap:distance(held.left,held.heldAt),reachToAim:distance(held.left,aim.left)};
}

export function compare(lab,code,v,h){
  const {m}=lab,{i,before,flight,kind}=items[code],old=original[code];
  const pair=twins(code,v,h),gesture=motion(lab,code,v);
  const after=r=>r.game.steps>before,rows=v.rows.filter(after),held=h.rows.filter(after);
  const first=rows[0],t=first.thrown,base=anchor(code,first,held[0]);
  const firstBeat=v.beats.find(b=>b.step===before+1);
  assert(firstBeat&&firstBeat.air&&firstBeat.holding===-1&&firstBeat.moved&&!firstBeat.broken);
  match(firstBeat.hand,t.from);match(firstBeat.held,base);
  match(t.from,old.hand);match(base,old.base);
  const prev=v.rows.find(r=>r.game.steps===before);
  match(add(xyz(prev.item),sub(first.left,prev.left)),base);
  for(const r of held){
    eq([r.game.holding,r.item.air,r.thrown,r.item.drawn],[i,false,null,'in the hand']);
    match(xyz(r.item),base);match(r.intent.held,base);match(r.left,t.from);
  }
  for(const b of h.beats.filter(b=>b.step>before)){
    eq([b.holding,b.air,b.broken,b.moved],[i,false,false,true]);
    match(b.item,base);match(b.held,base);
  }
  const vel=velocity(m,t),reverse=backwards(m,firstBeat.item,vel);
  match(reverse,base);match(reverse,t.foot);
  const observed=rows.map(({game,item})=>({step:game.steps,holding:game.holding,item}));
  const rest=settle(code,observed),{step,point}=rest,k=step-before;
  assert(at(v,'at-'+(k-1)).item.air);eq(at(v,'at-'+k).game.steps,step);
  // predict also checks the sight grid independently. A wall stops
  // horizontal motion; it does not invalidate gravity or mean "landed".
  const hand=predict(m,t.from,vel),foot=predict(m,base,vel);
  const error=p=>distance(flat(point),p.sum.slice(0,2));
  const target=code==='N3'?foot.sum.slice(0,2):flat(code==='N7'?prev.left:first.left);
  const {travel,off}=range(code,t.from,point,target);
  if(code==='N3'){
    near(error(hand),prior.miss);match(hand.sum,prior.want);
    eq([within(code,error(hand)),rest.pause],[false,null]);
  }else{
    eq([gesture.speed,travel],[0,0]);assert(rest.pause!==null&&rest.pause<step);
  }
  eq([k,foot.sum[2]],[flight,k]);
  const errors=[];
  function check(n,pos,air,broken){
    const j=n-before;
    const expected=foot.samples[Math.min(j,k)-1];
    eq([air,broken],[j<k,j>=k&&kind==='shatter']);
    match(pos,expected);errors.push(distance(pos,expected));
  }
  for(const b of v.beats.filter(b=>b.step>before)){
    eq([b.holding,b.moved],[-1,true]);check(b.step,b.item,b.air,b.broken);
  }
  for(const r of rows){
    const o=r.item,broken=kind==='shatter'&&r.game.steps>=step;
    eq([r.game.holding,r.heldAt,r.carrier,r.thrown],[-1,null,null,t]);
    eq([o.drawn,o.pieces],broken?['broken',{as:'shape',at:point}]:['where it landed',null]);
    // These two drops finish within reach. Eligibility alone is not a
    // landing detector: verify it AFTER establishing rest from the body.
    const can=kind==='clatter'&&r.game.steps>=step;
    eq([r.canTake,r.prompt],[can,can?at(v,'offer').prompt:[]]);
    check(r.game.steps,xyz(o),o.air,broken);
  }
  const oldStep=code==='N7'?23:k,seen=at(v,'at-'+oldStep).item;
  match(xyz(seen),old.observed);eq([seen.air,onFloor(seen)],[old.air,!old.air]);
  if(code==='N7'){
    eq(seen.y,prior.controlY);
    assert.throws(()=>settle(code,observed.filter(r=>r.step<=before+23)),/missing contact/);
  }
  const cue=land(lab,v,step,point),quiet=land(lab,h,null,null);
  eq(quiet,null);assert(cue);
  const offered=rows.find(r=>r.canTake)?.game.steps??null;
  return {code,pair,gesture,base,reverse,first:before+1,firstPoint:firstBeat.item,velocity:vel,
    handPrediction:hand.sum,handMiss:error(hand),basePrediction:foot.sum,baseMiss:error(foot),
    travel,off,compared:errors.length,worst:Math.max(...errors),old:{...old,onFloor:onFloor(seen)},
    before,flight:k,lastAir:xyz(at(v,'at-'+(k-1)).item),...rest,offered,cue,quiet};
}

export async function inspect(game,dock,dir){
  local(game,dock,dir);sharp.cache(false);sharp.concurrency(1);
  const lab=await open(game);
  try{
    const checked={},visits={};
    for(const code of codes){
      const {mode,hold}=items[code],root=code==='N3'?dock:dir;
      const pair=[];
      for(const key of [mode,hold]){
        const {v,record,observed}=load(root,key);
        const route=walk(lab,v,plan(lab,key)),pixels=await eyes(v,join(root,key));
        visits[key]={record,observed,route,pixels};pair.push(v);
      }
      const [v,h]=pair,result=compare(lab,code,v,h),grip=await difference(root,v,h);
      eq(grip.length,h.views.length);assert(grip.every(f=>f.changed.every(n=>n>0)));
      const change=await contact(root,v,result.flight),still=await contact(root,h,result.flight,true);
      assert(change.boxes.every(b=>b.count>0));
      if(code!=='N3'){
        const {upper,lower}=change.bands;
        assert(lower.every(b=>b.count>0));
        assert(upper.every(b=>(b.count>0)===(code==='N12')));
        assert(still.boxes.every(b=>b.count===0));
      }
      checked[code]={...result,grip,change,still};
    }
    const {version,card,device,iwer}=load(dock,'swing').v;
    return {game:lab.identity,query,version,card,device,iwer,owner:historical(lab.m),
      ownerFile:sha(read('tools/xrtest.mjs')),checked,visits};
  }finally{await lab.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [game,dock,dir,path,action,...more]=process.argv.slice(2);eq(more,[]);
  const audit=await inspect(game,dock,dir);
  receipt(action,path,audit,'Floor audit');
  for(const code of codes)console.log(code,JSON.stringify(audit.checked[code]));
  console.log('MEASURED visits',digest(audit.visits),'original failure retained, not a QA 18 pass');
}
