// Is the second line outside the lenses, covered by words, or under
// the opaque part of the headset's locker mask? Measure those separately.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Scene,Vector3,Matrix4} from 'three';
import {makeHide} from '../../src/xr/hide.js';
import {XR} from '../../src/xr/numbers.js';
import {rules,hash} from './listener-walk.mjs';
import {door} from './bolt-route.mjs';
import {strip} from './awning-eyes.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {logOf} from './wick-track.mjs';
import {folder} from './transom-run.mjs';
const eq=assert.deepStrictEqual;
const spans=a=>[Math.min(...a),Math.max(...a)];
function shell(q){
  const h=rules.stage.hide,view=kind=>({...h.byKind&&h.views?.[kind]||h,fov:rules.hand.fov});
  const a=makeHide({scene:new Scene(),view});
  const {x,y,ex,ey,code,kind}=door;
  a.frame({spot:{i:5,code,kind,x,z:y,ex,ez:ey},eye:rules.hand.eye});
  eq({...a.state,look:a.state.look*180/Math.PI},q);
  const {mesh}=a;
  mesh.updateMatrixWorld(true);
  eq([mesh.renderOrder,mesh.material.transparent,mesh.material.depthTest,mesh.material.depthWrite],
    [997,true,false,false]);
  // Verify the actual front grid. All vertices on and below row 1 are
  // opaque. In the middle of rows 2 and 3 the alpha is only q.dim.
  const {position:p,color:c}=mesh.geometry.attributes;
  const xs=[-q.room,-q.left-q.soft.left,-q.left,q.right,q.right+q.soft.right,q.room];
  const ys=[-3,-q.under-q.soft.under,-q.under,q.over,q.over+q.soft.over,3];
  for(let row=0;row<6;row++)for(let col=0;col<6;col++){
    const i=6*row+col,alpha=row>=2&&row<=3&&col>=2&&col<=3?q.dim:1;
    eq([p.getX(i),p.getY(i),p.getZ(i),c.getW(i)],[xs[col],ys[row],-XR.hide.far,alpha].map(Math.fround));
  }
  const inverse=mesh.matrixWorld.clone().invert();
  mesh.geometry.dispose();mesh.material.dispose();
  return {inverse,black:ys[1],bottom:ys[2],top:ys[3],left:xs[2],right:xs[3]};
}
function project(lens,face,limits,band){
  const {inverse,black,bottom,top,left,right}=limits;
  const projected=plane(lens,face,640);
  assert(projected.worst<=1,'not entirely inside lens');
  const eye=new Vector3().setFromMatrixPosition(new Matrix4().fromArray(lens.view)).applyMatrix4(inverse);
  const [w,h]=face.size,m=inverse.clone().multiply(new Matrix4().fromArray(face.world));
  // Each ray intersects the mask beyond the tablet. The four projected
  // corners bound the WHOLE band, not just the centres of the letters.
  const y=[];
  for(const u of [-.5,.5])for(const v of band){
    const d=new Vector3(w*u,h*v,0).applyMatrix4(m).sub(eye);
    const f=(-XR.hide.far-eye.z)/d.z;assert(f>1);
    const x=eye.x+f*d.x;assert(x>left&&x<right);
    y.push(eye.y+f*d.y);
  }
  const [lo,hi]=spans(y);
  const section=hi<black&&lo>-3?'opaque':lo>bottom&&hi<top?'slit':'edge';
  return {section,mm:[lo,hi].map(v=>+(1000*v).toFixed(3)),worst:+projected.worst.toFixed(5)};
}
export function compareSlat(v){
  const select=v.mode==='early'?[19861,19862]:[20161,20162,30451,30452];
  const rows=[];
  for(const step of select){
    const s=v.shots.find(s=>s.step===step),r=v.log[s.index],d=s.draw;
    eq([r.t,r.player.hidden,r.game.tablet,d.drawn],[Math.floor((step-1)/15)/4,'H6',step%15===1,true]);
    const grid=shell(r.hide);
    const readings=d.eyes.map(lens=>{
      const text=project(lens,d.faces.strip,grid,[0,.25]);
      const buttons=project(lens,d.faces.tiles,grid,[-.5,.5]);
      eq([text.section,buttons.section],[r.game.tablet?'slit':'opaque','slit']);
      return {text,buttons};
    });
    rows.push({step,blackMm:+(1000*grid.black).toFixed(3),sillMm:+(1000*grid.bottom).toFixed(3),readings});
  }
  return rows;
}
// A blank strip must still fail the usual raised-tablet test. It is
// accepted as a known failure only at the specified lowering poses.
export function guard(o){
  eq(o.r.game.tablet,true);
  assert(o.b.noTablet);
  const blank={...o,b:{...o.b,live:o.b.noTablet}};
  for(const eye of [0,1]){
    const actual=strip(o,eye,false);
    assert(actual.changed>0&&actual.lit>0);
    assert.throws(()=>strip(blank,eye,false),assert.AssertionError);
    assert.throws(()=>strip({...o,blankOnRelease:true},eye,false),assert.AssertionError);
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const pairs=process.argv.length>2?process.argv.slice(2):['early','wait'];
  const rows=pairs.flatMap(id=>compareSlat(logOf(folder(id),id)));
  console.log('Slit',hash(rows),JSON.stringify(rows));
}
