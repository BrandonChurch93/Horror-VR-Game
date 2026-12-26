// R725. Model test. Rebuild the contact and the 84 body steps first.
// The projected ellipses below are not camera frames or visibility tests.
// node tools/lib/taper-motion.mjs [out/work/clasp569]
import assert from 'node:assert/strict';
import {Matrix4,Vector3} from 'three';
import {pathToFileURL} from 'node:url';
import {hash,hz,sha,rules} from './listener-walk.mjs';
import {capture,freeze,advance,lunge,skin} from './crypt-depth.mjs';
import {sweep,clearance} from './crypt-approach.mjs';
import {headFit} from './crypt-clear.mjs';
import {catchFit,lastHead,sizeLimit,source} from './taper-source.mjs';
import {folder} from './clasp-run.mjs';
const eq=assert.deepStrictEqual,c=rules.stage.catch,round=x=>+x.toFixed(9);
const at=m=>new Vector3().setFromMatrixPosition(m);
const err=(a,b)=>Math.max(...a.elements.map((x,i)=>Math.abs(x-b.elements[i])));

// As in bronze-motion, tangents to the uncut, projected head, in px.
function extent(cam,head){
  const m=new Matrix4().fromArray(cam.view).invert().multiply(head).elements;
  eq([cam.vp[2],cam.vp[3],...[0,5,8,9].map(i=>cam.proj[i])],[640,640,1,1,0,0]);
  const prod=(a,b)=>m[12+a]*m[12+b]-m[a]*m[b]-m[4+a]*m[4+b]-m[8+a]*m[8+b];
  const z=prod(2,2);assert(z>0&&m[14]<0);
  return [0,1].map(j=>{
    const w=Math.sqrt(prod(j,2)**2-z*prod(j,j));assert(w>0);return 640*w/z;
  });
}
export function angles(frozen,r){
  const {eye,at:a}=frozen,face=p=>Math.atan2(eye[0]-p[0],eye[2]-p[1]);
  return [face([a.x,a.z]),face(r.caught.from)];
}
function peak(rows,at,fn){
  let d=-Infinity,where;
  for(let i=at;i<rows.length;i++){
    const a=rows[i-at],b=rows[i],v=fn(a,b);
    if(v>d){d=v;where=[a.age,b.age];}
  }
  return [...where,round(d)];
}
function report(rows){
  const ds=(a,b)=>Math.abs(b.scale-a.scale),last=rows.filter(x=>x.k>=.8);
  const delta=(a,b)=>Math.max(...a.extent.map((x,i)=>Math.abs(b.extent[i]-x)));
  const shrink=(a,b)=>Math.max(...a.extent.map((x,i)=>x-b.extent[i]));
  const whole=last.filter(r=>Number.isInteger(r.age));
  return {hash:hash(rows),samples:rows.length,minimum:round(Math.min(...rows.map(r=>r.scale))),
    gap:rows[0].d.map((_,i)=>round(Math.min(...rows.map(r=>r.d[i])))),
    scale:peak(whole,1,ds),quarter:peak(last,1,ds),extent:peak(whole,1,delta),
    loss:peak(last,1,shrink),retreat:peak(last,1,(a,b)=>b.depth-a.depth),
    selected:whole.filter(a=>a.age>=44&&a.age<=50).map(q=>
      [q.age,+q.beam,round(q.scale),round(q.d[0]),...q.extent.map(round)])};
}
export async function check(v){
  const frozen=await freeze(),{actors,spot,at:standing,eye,pose}=frozen;
  const old=headFit(),fix=catchFit(),s=v.shots.find(s=>s.age===84),r=v.log[s.index];
  const [yaw,face]=angles(frozen,r),oldRows=[],rows=[],lit=new Map(),early=[];
  const box=spot.piece,hold=1-1/c.flickers;
  eq([box.id,c.clear,c.reach,hold,hz],['sarcophagus',.11,.45,.8,60]);
  let j=0;
  for(const sample of v.shots.filter(q=>q.step===s.step&&q.age>=12&&q.age<=84)){
    while(j<sample.age)actors.step([{...standing,lit:advance(++j/hz).beam,vx:0,vz:0}],null);
    lunge(frozen,v.log[sample.index]);
  }
  eq(j,84);
  let terminal,formula,projection=0;
  const swept=sweep({frozen,s,r},({name,age,k,beam,rig,aim,mesh,eyes})=>{
    if(name==='early')return;
    const stock=name==='stock',prior=rig.root.position.clone(),full=rig.head.scale.clone();
    const scale=stock?fix.apply(rig,box,aim,age/hz,c,yaw,face):old.apply(rig,aim,c.clear);
    const result=skin(rig),d=clearance(result,eyes);
    const extentPx=eyes.flatMap(cam=>extent(cam,result.head));
    const row={age,k,beam,scale,d,extent:extentPx,bones:result.bones,
      depth:-at(result.head).applyMatrix4(aim.clone().invert()).z};
    assert(d[0]>=c.clear&&d.slice(3).every((x,i)=>x>eyes[i].proj[14]/(eyes[i].proj[10]-1)));
    if(stock){
      rows.push(row);
      if(beam){
        const proof=[scale,result.bones,...extentPx];
        if(!lit.has(k))lit.set(k,proof);
        eq(lit.get(k),proof,'movement during a lit hold');
      }
      if(k>hold&&k<1){
        const stop=lastHead(aim,yaw,face,c);
        const goal=sizeLimit(stop,aim,rig.shapes.find(s=>s.on===rig.head).ball,c.clear);
        const a=(k-hold)/(1-hold);
        assert(Math.abs(scale-(1+(goal-1)*a*a*(3-2*a)))<1e-10,'clearance bound cut into easing');
        assert(scale<=rows.at(-2).scale&&scale>=goal);
      }
      if(k===1){
        terminal=scale;
        const radii=new Vector3(...rig.shapes.find(s=>s.on===rig.head).ball);
        formula=err(lastHead(aim,yaw,face,c).scale(radii),mesh.head);
        assert(formula<1e-10);
      }
      fix.clear();fix.clear();
    }else{
      oldRows.push(row);
      if(k<=hold||k===1){eq(row,rows.at(-1));if(k<=hold)early.push(age);}
      old.clear();
    }
    rig.root.position.copy(prior);eq(rig.head.scale,full);eq(skin(rig).bones,mesh.bones);
  });
  eq(swept.compared[2].path,'e89b16028586764b87a590bb88bada94b349fbc010a4b53e8f32beeb942c4645');
  const before=report(oldRows),now=report(rows);
  eq([before.minimum,before.scale,rows.length,lit.size],[.936326665,[47,48,.057067666],289,c.flickers]);
  eq([now.minimum,now.retreat[2]],[round(terminal),0]);assert(now.scale[2]<before.scale[2]&&now.loss[2]===0);
  assert(rows.every(r=>r.scale>=terminal-1e-9));
  // Evaluate the predictor over the circle, not only this seed. Start
  // at five distances; use the rounded catch facing only for XR.
  const rig=actors.rigs[0],mat=new Matrix4(),vEye=new Vector3(...eye);
  let directions=0;
  for(const radius of [.25,.5,.75,1,1.25])for(let j=0;j<72;j++){
    const deg=j*Math.PI/36,from=[eye[0]-Math.sin(deg)*radius,eye[2]-Math.cos(deg)*radius];
    const f=p=>Math.atan2(eye[0]-p[0],eye[2]-p[1]);
    const yaw=f(from),flat=f(from.map(x=>+x.toFixed(2)));
    actors.place([standing]);
    actors.lunge(0,from,eye,yaw+Math.PI,1,c.face*c.gutter,true,c.weaveHeadset,1,pose);
    rig.head.updateWorldMatrix(true,false);
    const real=new Matrix4().makeRotationY(flat).setPosition(vEye).invert().multiply(rig.head.matrixWorld);
    projection=Math.max(projection,err(lastHead(mat,yaw,flat,c),real));directions++;
  }
  assert(projection<1e-10);
  return {before,now,lit:[...lit.keys()],unchangedEarly:early.length,
    identical:rows.filter((r,i)=>r.bones===oldRows[i].bones).length,terminal,formula,
    endpoints:{directions,projection},code:sha(source())};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const out=await check(capture(process.argv[2]??folder));
  console.log('Motion',hash(out),JSON.stringify(out));
}
