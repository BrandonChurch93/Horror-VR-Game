// A projected lamp through an empty door is not enough. Test the actual
// oak, brass and moving leaf, and separately count the colours in the
// unaltered screen/eye readbacks. The slide and plate are still the
// game's original controller boxes. Neither exists on the keyboard.
import assert from 'node:assert/strict';
import {Matrix4,Vector3} from 'three';
import {blink,delta,project} from './case-meter.mjs';
import {triangles,axis} from './inset-record.mjs';
import {block,rim} from './inset-arc.mjs';
import {sight} from './repair-grasp-geometry.mjs';

const eq=assert.deepEqual,I=new Matrix4().toArray();
// A separating plane for the *entire* cone of rays to the wall lamp.
// On one side: every vertex of the moving model throughout its sweep,
// using the cylinder centred on the hinge. On the other: the recorded
// eye and all eight corners of the actual mark. A linear functional's
// minimum on their convex hull is attained at a vertex. A nonpositive
// bound means unknown, not necessarily blocked. Static fittings and
// actual colours still need the independent per-frame test below.
function cone(eye,matrix,r){
  const origin=new Vector3(...axis),cam=new Vector3().fromArray(eye.world,12).sub(origin);
  const pose=new Matrix4().fromArray(matrix),points=[cam];
  for(const x of [-.5,.5])for(const y of [-.5,.5])for(const z of [-.5,.5]){
    points.push(new Vector3(x,y,z).applyMatrix4(pose).sub(origin));
  }
  const planes=points.slice(1).map(c=>{
    const normal=new Vector3(cam.z-c.z,0,c.x-cam.x).normalize();
    if(normal.dot(cam)<0)normal.negate();
    assert(Math.abs(normal.length()-1)<1e-8);
    const min=Math.min(...points.map(p=>p.dot(normal)));
    return {normal:normal.toArray(),min,r,lowerMm:1000*(min-r)};
  });
  return planes.sort((a,b)=>b.min-a.min)[0];
}
function prompt(f,clear,rgb){
  if(f.state.views.length!==1)return null;
  const rect=f.state.print;
  const outside=clear.filter(i=>!rect.some(([x,y,w,h])=>{
    const u=i%f.width+.5,t=Math.floor(i/f.width)+.5;
    return u>=x&&u<x+w&&t>=y&&t<y+h;
  }));
  let strongRed=0,redLed=0,strongGreen=0;
  for(const i of outside){
    const r=rgb[i*3],g=rgb[i*3+1],b=rgb[i*3+2];
    strongRed+=+(r>155&&r-g>70&&r-b>60);redLed+=+(r>g&&r>b);
    strongGreen+=+(g>145&&g-r>60&&g-b>25);
  }
  return {inBox:clear.length-outside.length,visibleArea:outside.length,strongRed,redLed,strongGreen,rect};
}

// Use the two-sided surface test for this separate diagnostic. It does
// not know about lighting, alpha, the physical headset or a player's
// ability to tell the plug from the seat. Count glove and case overlaps as
// a union, not the sum of two potentially overlapping occlusion masks.
function plug(v,eye,t,frame){
  const {skin}=v.a,f=frame.state;
  const row=skin.rows.filter(r=>r.k===f.k);eq(row.length,1);
  const [{working,light,plate,slide,swing,bar}]=row,fraction=f.xr.travel[0];
  const hands=[...triangles(skin,working),...triangles(skin,light)];
  const socket=block(slide,'slide'),board=block(plate,'seat');
  const local=[...t.solids,...t.movingAt(fraction)];
  const view={...eye,view:new Matrix4().fromArray(eye.world).invert().toArray()};
  const result=sight(view,hands,socket,local),withSeat=sight(view,hands,socket,[...local,...board]);
  // The old temporary pane: src/xr/fix.js leafWay, using the captured
  // hinge frame, J9 width, height and default thickness, not the new axis.
  const pane=new Matrix4().fromArray(swing).multiply(new Matrix4().makeTranslation(.15,0,0));
  const original=sight(view,hands,socket,[...t.oldCase,...board,...block(bar,'old pull'),
    ...block([pane.toArray(),true,.30,.40,.02],'old pane')]);
  eq([result.samples,result.samples],[withSeat.samples,original.samples]);
  assert(result.either<=withSeat.either);
  return {target:result.samples,caseFirst:result.localFirst,handsFirst:result.gloveFirst,
    bothClear:result.samples-result.either,alsoClearOfPlate:withSeat.samples-withSeat.either,
    before:original.samples-original.either,ties:withSeat.ties,rect:result.rect};
}

export function compareEyes(key,control,trial,t){
  const result=[];
  const {a,rows,pixels}=trial,geometry=[...t.stationary,t.part];
  for(const [e,eye] of rows.red.state.views.entries()){
    const current={},slides={},problems=[];
    const rays=cone(eye,rows.red.state.piece.matrix,rim(t.movingAt(0)));
    if(rays.lowerMm<=0)problems.push(['sweep','line to light not certified']);
    assert(cone(eye,rows.red.state.piece.matrix,rays.min+.001).lowerMm<0);
    let first=null;
    for(const [i,f] of a.frames.entries()){
      const {tag,state:s}=f,seen=a.hatch.views[i];
      eq(seen.tag,tag);eq(s.views[e],eye);eq(f.width,control.rows[tag].width);
      const wood=geometry.map(({id})=>({id,world:id==='panel'?seen.world:I,side:0}));
      const {clear,...m}=project(f,e,geometry,{wood},pixels[tag],control.pixels[tag]);
      const {report:r}=m,shade=s.piece.colour;
      assert(r.sampled>0);
      if(r.clear!==r.sampled)problems.push([tag,'light behind geometry',r.blocked]);
      const {report:baseline}=project(control.rows[tag],e,control.a.history.geometry,{},control.pixels[tag]);
      eq([baseline.bounds,baseline.sampled,baseline.clear],[r.bounds,r.sampled,r.sampled]);
      if(tag==='red')first=clear;
      const print=prompt(f,clear,pixels[tag]),field=print??m;
      const count=shade==='#30d060'?field.strongGreen:shade==='#ff2a1a'?field.strongRed:field.redLed;
      if(tag!=='clear'&&!count)problems.push([tag,'no colour outside prompt']);
      const change=delta(f,e,control.pixels[tag],pixels[tag]);
      if(tag!=='clear'&&!change.changed)problems.push([tag,'no image change']);
      current[tag]={step:s.k,time:s.t,colour:shade,work:s.job.worked,deg:seen.deg,
        calls:s.calls,programs:s.programs,triangles:s.triangles,was:control.rows[tag].state.triangles,
        light:m,prompt:print,delta:change};
      if(s.xr&&['take','swing','half','pull','green'].includes(tag))slides[tag]=plug(trial,eye,t,f);
    }
    const pulse=blink(rows.red,e,first,pixels);
    if(pulse.largest<2||!pulse.count||!pulse.peak)problems.push(['red','no actual blink']);
    assert(!blink(rows.red,e,first,{...pixels,dim:pixels.red}).count);
    console.log('SIGNAL',key,e,'bound mm',rays.lowerMm,'area',first.length,'blink',pulse.count,'green',current.green.light.strongGreen,
      'under E',current.half.prompt?.inBox??'-','problems',JSON.stringify(problems));
    if(a.hand)console.log('PLUG',key,e,'clear of case / then gloves / then plate',
      Object.values(slides).map(x=>[x.target-x.caseFirst,x.bothClear,x.alsoClearOfPlate,x.target]));
    result.push({current,slides,pulse,rays,problems});
  }
  return result;
}
