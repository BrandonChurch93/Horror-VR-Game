// R506: independent read of VR 292's lowering question. No redraw.
// node tools/lib/tablet-return-areas.mjs FOLDER_WITH_POSES
// Measure the overall text rectangle AND each painted part at its actual
// position on this step. Ink bounds include gaps; this is not a pixel test.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {Matrix4} from 'three';
import {plane} from './tablet-motion-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepEqual,[folder,...more]=process.argv.slice(2);assert(folder);eq(more,[]);
const sets={
  early:'56952cb36e6138e1129da68a211a2623ea74cdb60c474e6a9a89bd3c6a914a45',
  left:'0d2a7f54a5be6454fdb73457bab9048acae477a15b8669c512b38fa6a325826f',
  right:'91505973c74d5e36cf97323bd6b4230135f3c239b73074d4212331e82980a047',
  rail:'e1316f6bdad24ec95f49e91e48e2f36d2609078cf67cf6f962b38f7f245e6c6b'
};
const faces=['picture','strip','tiles','slab'];
const cross=([x,y],[u,v],[i,j])=>(u-x)*(j-y)-(v-y)*(i-x);
const area=q=>q.reduce((s,p,i)=>s+cross([0,0],p,q[(i+1)%q.length])/2,0);
function overlap(poly,face){
  // Clip in screen coordinates, not the axis-aligned bounding boxes of
  // the projected planes. Check both winding and symmetry for each pair.
  function clipped(q,f){
    const sign=Math.sign(area(f));assert(sign);
    for(const [j,p] of f.entries()){
      const side=x=>sign*cross(p,f[(j+1)%f.length],x),out=[];
      for(const [i,a] of q.entries()){
        const b=q[(i+1)%q.length],u=side(a),v=side(b);
        if(u>=0)out.push(a);
        if((u>=0)!==(v>=0))out.push(a.map((x,k)=>x+(b[k]-x)*u/(u-v)));
      }
      q=out;
    }
    return Math.abs(area(q));
  }
  const n=clipped(poly,face);
  assert(Math.abs(n-clipped(face,poly))<1e-6);
  assert(n<=Math.min(Math.abs(area(poly)),Math.abs(area(face)))+1e-6);
  return n;
}
function subrect(board,[a,b,c,d]){
  const [w,h]=board.size,unit=w/1024;
  assert(0<=a&&a<c&&c<=1024&&0<=b&&b<d&&d<=h/unit+1e-6);
  const shift=new Matrix4().makeTranslation((a+c)*unit/2-w/2,h/2-(b+d)*unit/2,0);
  return {world:new Matrix4().fromArray(board.world).multiply(shift).toArray(),
    size:[(c-a)*unit,(d-b)*unit]};
}
function sample(s){
  const d=s.frames[0].draw;eq(d.mode,'moving');
  // Lifting a tablet is not the same as pressing its button. Insist the
  // two surfaces were actually submitted in both eyes, even on the way down.
  const called=k=>d.calls.filter(c=>c[0]===k).map(c=>c[1]);
  if(!called('slab').length||!called('board').length)return [];
  const noStrip=s.step>=7214&&s.step<=7219;
  for(const k of ['board',...faces])eq(called(k),k==='strip'&&noStrip?[]:[0,1]);
  const parts=s.frames.find(f=>f.draw.paint)?.draw.paint.parts;
  assert(parts?.length>0);eq(parts.map(p=>p.text).join(' '),d.prompt.join(' '));
  for(const f of s.frames)if(f.draw.paint)eq(f.draw.paint.parts,parts);
  const unit=parts.map(p=>p.box),all=unit[0].map((_,i)=>(i<2?Math.min:Math.max)(...unit.map(b=>b[i])));
  const eyes=d.eyes.map((e,j)=>{
    eq(e.vp,[j*320,0,320,320]);
    const bounds=faces.map(k=>plane(e,d.faces[k],320).corners);
    // At the very bottom of the return the clock strip is culled.
    // Require it to have fallen wholly out of this eye before excluding it.
    if(noStrip)assert(bounds[1].every(([,y])=>y>320));
    const measure=b=>{
      const q=plane(e,subrect(d.board,b),320).corners;
      const on=bounds.map(m=>overlap(q,m));
      if(noStrip)eq(on[1],0);
      return {area:Math.abs(area(q)),on};
    };
    const frame=measure(all),rows=parts.map(p=>({key:p.key,...measure(p.box)}));
    for(let f=0;f<4;f++)assert(rows.reduce((n,r)=>n+r.on[f],0)<=frame.on[f]+1e-6);
    return {frame,rows};
  });
  eq(eyes.length,2);
  return [{k:s.step,eyes,y:d.faces.slab.world[13]}];
}
const count=a=>faces.map((_,j)=>a.filter(r=>r.eyes.some(e=>e.frame.on[j]>.5)).length);
const pct=(v,d)=>Math.round(100*v/d);
const masked=(a,key)=>a.flatMap(r=>r.eyes.flatMap(e=>e.rows.filter(p=>p.key===key).map(p=>pct(p.on[3],p.area))));
const range=a=>a.length?[Math.min(...a),Math.max(...a)]:null;
function summary(a){
  return {draws:a.length,over:count(a),boxWorseEye:range(a.map(r=>Math.max(...r.eyes.map(e=>pct(e.frame.on[3],e.frame.area))))),
    actionRows:range(masked(a,'action')),timer:range(masked(a,'seconds')),notice:range(masked(a,'notice'))};
}
for(const [mode,digest] of Object.entries(sets)){
  const b=readFileSync(join(folder,'poses-'+mode+'.json.gz'));eq(sha(b),digest);
  const v=JSON.parse(gunzipSync(b));eq([v.mode,v.eye,v.summary.game],[mode,320,'b1be97053a753ba9d32fc46be25fbeccf928e597']);
  const records=v.shots.flatMap(sample);
  eq(new Set(records.map(r=>r.k)).size,records.length);
  console.log('Both',mode,JSON.stringify({...summary(records),sha:hash(records)}));
  if(mode==='early'){
    eq(records.map(r=>r.k),Array.from({length:47},(_,i)=>7173+i));
    const rising=records.slice(1,16),held=records.slice(16,31),fall=records.slice(31);
    eq([count(rising),count(held),count(fall)],[[15,11,1,15],[15,15,0,15],[1,0,1,2]]);
    eq(fall.filter(r=>r.eyes.some(e=>e.frame.on[3]>.5)).map(r=>r.k),[7204,7205]);
    eq([rising[0].k,held[0].k,fall[0].k,fall.at(-1).k],[7174,7189,7204,7219]);
    for(const [i,a] of [rising,held,fall].entries())console.log('Case',['up','held','down'][i],JSON.stringify(summary(a)));
    for(const r of records.filter(r=>r.k>=7203&&r.k<=7206)){
      const boxes=r.eyes.map(e=>e.frame.on.map(Math.round));
      console.log('Lower',r.k,JSON.stringify({boxes,rows:r.eyes.map(e=>e.rows.map(p=>[p.key,pct(p.on[3],p.area)])),y:+r.y.toFixed(4)}));
    }
  }else{
    eq([records.length,...count(records)],{left:[17,9,0,7,10],right:[17,8,0,9,10],rail:[3,1,0,0,1]}[mode]);
    // The rail overlaps the camera picture, not its buttons. Unlike the
    // first warning this one ends with a period and has different bounds.
    if(mode==='rail')eq(records.filter(r=>r.eyes.some(e=>e.frame.on[3]>.5)).map(r=>r.k),[163]);
  }
}
