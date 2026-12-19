// Fault J9. Name the actual oak faces crossed by the two off-path
// movements. Independent of the finger-to-handle contact and the socket
// test. Only fit a continuous path if every vertex has the same shape
// relative to the recorded grip at the ends. Do not alter the poses.
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {close,gripAt,mm,points,triangles,turnAt} from './inset-record.mjs';
import {faces,contact} from './repair-grasp-geometry.mjs';
import {sweep} from './inset-arc.mjs';

const eq=assert.deepEqual;
function boards(trial,stop){
  const ranges=trial.model.leaf.children[0].geometry.userData.parts;
  const partOf=n=>{
    const found=ranges.filter(t=>3*n>=t.start&&3*n<t.start+t.count);
    eq(found.length,1);return found[0].name;
  };
  const wood=trial.movingAt(stop).map(t=>({...t,name:partOf(t.n)})).filter(t=>t.name!=='pull');
  eq(wood.length,trial.summary.moving-ranges.find(r=>r.name==='pull').count/3);
  return wood;
}

// A different question from a recorded contact. Replay the measured UP
// motion, then negate just the translation, not the glove geometry. No
// controller or game-state observations are claimed for the second move.
export function opposite(trial,a){
  const {skin,history}=a,wood=boards(trial,0);
  const at=tag=>history.hand.findIndex(r=>r.tag===tag);
  const i=at('park'),j=at('cross');
  eq(j,i+1);
  const start=history.hand[i],end=history.hand[j];
  eq([start.k,end.k,start.held,end.held,start.travel,end.travel],
    [2882,2897,[true,false],[true,false],[0,0],[0,0]]);
  const shape=skin.shapes[skin.rows[i].working],raised=skin.shapes[skin.rows[j].working];
  eq(shape.id,raised.id);
  const model=skin.models[shape.id],base=points(shape),known=points(raised);
  eq([base.length,known.length],[model.count,model.count]);
  const dy=end.grip[1]-start.grip[1];
  close(start.grip,gripAt(0));close(end.grip,[start.grip[0],start.grip[1]+.15,start.grip[2]]);
  // Use the same rise for both directions. Refit all triangle bounds.
  const shift=f=>base.map(([x,y,z])=>[x,y+f*dy,z]);
  shift(1).forEach((point,n)=>close(point,known[n]));
  const hand=f=>faces({points:shift(f),name:model.name,index:model.index});
  const up=contact(triangles(skin,skin.rows[j].working),wood);
  const replay=contact(hand(1),wood);
  eq(replay.byMesh,up.byMesh);assert(Math.abs(replay.gapMm-up.gapMm)<.002);
  const move=f=>hand(-f),endpoint=contact(move(1),wood);
  const path=sweep(move,()=>wood,0,dy),fixed=sweep(move,()=>trial.solids,0,dy);
  const bottom=wood.filter(x=>['bottom board','pull foot'].includes(x.name));
  assert(bottom.length);
  const foot=Math.max(...bottom.flatMap(t=>t.p.map(v=>v.y)));
  const low=Math.min(...shift(-1).map(p=>p[1]));
  return {translationMm:-mm(dy),observedUp:{hits:up.byMesh,gapMm:up.gapMm},
    predictedDown:{hits:endpoint.byMesh,gapMm:endpoint.gapMm,witness:endpoint.witness,
      boardTopMm:mm(foot),gloveLowMm:mm(low),path:path.outcome,frame:fixed.outcome}};
}

export function clearanceNotes(trial,a,measured){
  const {skin,history}=a;
  const pose=tag=>{
    const i=history.hand.findIndex(r=>r.tag===tag),r=history.hand[i],id=skin.rows[i].working;
    const pts=points(skin.shapes[id]),model=skin.models[skin.shapes[id].id];
    const local=pts.map(v=>v.map((x,j)=>x-r.grip[j]));
    return {r,id,pts,local,model,i};
  };
  const result={};
  for(const [start,end,stop] of [['park','cross',0],['swing2','reverse',.5]]){
    const from=pose(start),to=pose(end),up=end==='cross';
    eq([from.r.k,to.r.k],up?[2882,2897]:[3032,3047]);
    eq(from.i+1,to.i);eq(from.model,to.model);
    eq([from.r.travel,to.r.travel],[[stop,0],[stop,0]]);
    eq([from.r.held,to.r.held],[[true,false],[true,false]]);
    eq([from.r.worked,to.r.worked],[stop,stop]);
    eq([from.local.length,to.local.length],[from.model.count,from.model.count]);
    for(const [j,p] of from.local.entries())close(p,to.local[j]);
    const centre=f=>{
      const p=gripAt(up?0:.5-.25*f);
      if(up)p[1]+=.15*f;
      return p;
    };
    close(from.r.grip,centre(0));close(to.r.grip,centre(1));
    const wood=boards(trial,stop);
    const actual=contact(triangles(skin,to.id),wood),old=measured.touch.detail[to.i];
    eq([old.tag,old.k,old.by.board],[end,to.r.k,[actual.pairs,actual.gapMm]]);
    eq(actual.pairs,Object.values(actual.byMesh).reduce((n,x)=>n+x,0));
    const trajectory=f=>{
      const p=centre(f);
      return faces({name:from.model.name,index:from.model.index,
        points:from.local.map(v=>v.map((x,j)=>x+p[j]))});
    };
    // The hand rises along world Y, or returns through 22.5 degrees
    // while the actual door stays at 45 degrees. The swept surface
    // calculation overestimates the latter's angular range (90 degrees).
    const check=set=>sweep(trajectory,()=>set,up ? 0 : .25,up ? .15 : 0);
    const path=check(wood),frame=check(trial.solids);
    const hits=Object.keys(actual.byMesh).sort();
    const rest=hits.length?check(wood.filter(t=>!hits.includes(t.name))):path;
    // Bounds on the recorded endpoints, NOT a suggested replacement
    // model. At the stop angle, k is local X, negative into the pocket.
    // These extrema include the cuff. A vertex maximum is a conservative
    // plane restriction, not a depth of penetration at a particular point.
    const inv=turnAt(stop).invert();
    const worldY=to.pts.map(v=>v[1]),k=to.pts.map(v=>new Vector3(...v).applyMatrix4(inv).x);
    const area=up?wood.filter(t=>['top board','pull head'].includes(t.name)):
      wood.filter(t=>t.name==='pocket floor');
    assert(area.length);
    const surface=area.flatMap(t=>t.p.map(v=>up?v.y:v.clone().applyMatrix4(inv).x));
    const limit=up?Math.min(...surface):Math.max(...surface);
    const outside=up?Math.max(...worldY):Math.min(...k);
    const envelope={direction:up?'world y, high':'local k, low',gloveMm:mm(outside),woodMm:mm(limit),
      overPlaneMm:mm(up?outside-limit:limit-outside)};
    const detail={step:to.r.k,stop:stop*90,grip:to.r.grip,worked:to.r.worked,vertices:to.pts.length,
      hits:actual.byMesh,witness:actual.witness,path,frame,rest,envelope};
    result[end]=detail;
    console.log('OFF PATH',a.view,end,JSON.stringify(detail.hits),JSON.stringify(envelope),
      'interpolation',path.outcome,'frame',frame.outcome,'other wood',rest.outcome);
  }
  return result;
}

// Only a pre-screen for the wood and existing grip inputs. In particular
// this is NOT a pass on the pin, socket plate, plug, controller or wrist.
// Do not send a new candidate to the picture checks if any ordinary path,
// recorded hand pose or stress move against the wood is unresolved.
export function woodScreen(measured,corners){
  const held=[];
  const separated=(name,t)=>{
    if(t?.outcome!=='separated'||!(t.lowerMm>0))held.push(name);
  };
  for(const k of ['eyeletsVsCase','nonBearingVsCase','inserted','plate','outVsOpen','outVsCase']){
    separated(k,measured.tests[k]);
  }
  eq(measured.gaze.length,3);
  for(const [i,v] of measured.gaze.entries())if(!(v.lowerMm>0))held.push('eye '+i);
  for(const h of ['left','right']){
    const {touch,tests}=measured.hands[h];
    for(const k of ['closedBoard','closedFixed','closedSocket','flashlightHand','plugHandOpen','plugHandCase']){
      separated(h+' '+k,tests[k]);
    }
    eq(touch.detail.length,37);
    for(const r of touch.detail)for(const k of ['board','case']){
      const [pairs,gap]=r.by[k];
      if(pairs||!(gap>0))held.push(h+' '+r.k+' '+k);
    }
    for(const move of ['cross','reverse']){
      const note=corners[h][move];
      for(const k of ['path','frame'])separated(h+' '+move+' '+k,note[k]);
    }
  }
  const other={joint:measured.tests.frame.outcome,forced:measured.tests.forcedReturn.outcome};
  for(const h of ['left','right']){
    const {flags}=measured.hands[h].touch;
    other[h]={bar:flags.bar.count,plate:flags.plate.count,plug:flags.plug.count};
  }
  return {held,other};
}
