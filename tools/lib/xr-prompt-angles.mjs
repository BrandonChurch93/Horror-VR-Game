// R434. Arithmetic check, not a renderer. Use the original pair of J8
// camera records from 284i and j, not a picture resized for a phone.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {XR} from '../../src/xr/numbers.js';
const paths=process.argv.slice(2);
assert.equal(paths.length,2,'pass both original repair-grasp-live report.json files');
const seen=new Set(),a=paths.map(p=>{
  const r=JSON.parse(readFileSync(p));
  assert(r.complete&&!r.errors.length&&!r.network.length&&r.jobs.J8.prep.took);
  assert.equal(r.rev,'db24cf9b24659143e9c8aa28b15cde62cce8d916');
  assert.equal(r.tree,'08ed9f4bbe7ad48ae04c1e560b7b84ae6cb184e1');
  assert.equal(r.bundle,'a70b28d8324ad478fc6f9b109b98f8c885ba90a327c61749657bad781da3a74c');
  assert.deepEqual([r.width,r.height,r.seed,r.head,r.iwer],[1280,640,1,1.62,'2.9.2']);
  seen.add(r.hand);
  const {pitch,headTurn,rig}=r.jobs.J8.prep;
  return {pitch,headTurn,rig,eyePixels:r.height};
});
assert.deepEqual([...seen].sort(),['left','right']);assert.deepEqual(a[0],a[1]);
const {pitch,headTurn,eyePixels}=a[0];
const {width,height,far,up}=XR.words.prompt;
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
const {sin,cos}=Math;
// IWER 2.9.2 defaults, 90 degree vertical field, 63 mm eye separation.
// Each eye is square. Board local coordinates measured from the head at
// placement, no roll or translation. No Three or promptIn() projection.
function corners(boardPitch,look,yaw=0,half=width/2,top=0,bottom=1){
  return [-.0315,.0315].map(eye=>{
    const u=[],v=[];
    for(const x of [-half,half])for(const row of [top,bottom]){
      const y=up+height*(.5-row);
      const lift=y*cos(boardPitch)+far*sin(boardPitch);
      const along=far*cos(boardPitch)-y*sin(boardPitch);
      const side=x*cos(yaw)+along*sin(yaw)-eye;
      const f=along*cos(yaw)-x*sin(yaw);
      const d=f*cos(look)+lift*sin(look);
      assert(d>0,'behind the eye');
      u.push(.5+side/(2*d));
      v.push(.5-(lift*cos(look)-f*sin(look))/(2*d));
    }
    const span=z=>[Math.min(...z),Math.max(...z)];
    const [left,right]=span(u),[first,last]=span(v);
    return {left,right,first,last,whole:left>=0&&right<=1&&first>=0&&last<=1,low:first>=.5};
  });
}
const round=x=>+x.toFixed(3);
const box=q=>[q.left,q.right,q.first,q.last].map(round);
const current=corners(0,pitch,headTurn),level=corners(0,0);
assert.deepEqual(current.map(box),[[.255,.766,.882,1.041],[.219,.730,.882,1.041]]);
assert(current.every(q=>!q.whole));assert(level.every(q=>q.whole&&q.low));
// Idealised second line box, not the ink bounds. Two 72 px lines, with the
// existing 0.45 gap on a 256 px drawing; use the centre, not a guessed width.
const px=Math.round(256*.28),start=(256-px*2.45)/2+px*1.45;
const second=corners(0,pitch,headTurn,0,start/256,(start+px)/256);
assert(second.every(q=>q.first<1&&q.last>1));
console.log('J8 level placement, two eyes',current.map(box),'row 2 centre bounds in pixels',
  second.map(q=>[round(q.first*eyePixels),round(q.last*eyePixels)]));
// Critical angles using the most exposed corner in either eye. The first
// side is the near edge of the board seen by the opposite eye.
const upLimit=45-deg(Math.atan2(-up+height/2,far));
const sideLimit=deg(Math.acos(.0315/Math.hypot(far+width/2,far-width/2))-
  Math.atan2(far+width/2,far-width/2));
for(const sign of [-1,1]){
  assert(corners(0,0,sign*rad(sideLimit-.01)).every(q=>q.whole));
  assert.equal(corners(0,0,sign*rad(sideLimit+.01)).filter(q=>!q.whole).length,1);
}
assert(corners(0,rad(upLimit-.01)).every(q=>q.whole));
assert(corners(0,rad(upLimit+.01)).every(q=>!q.whole));
console.log('model edge angles, degrees: up',round(upLimit),'side',round(sideLimit));
// A pitch-matched board has the same bounds as a level one at placement.
for(const d of [pitch,rad(45),rad(70)])assert.deepEqual(corners(d,d).map(box),level.map(box));
// A return can skip the level pose. A guard that refuses a placement
// unless it is BOTH whole and low would keep the raised board off-screen.
const held=corners(rad(70),rad(-30)),rest=corners(0,rad(-30));
assert(held.every(q=>!q.whole&&q.last<0));
assert(rest.every(q=>q.whole&&!q.low));
console.log('direct +70 to -30 degrees: kept high',held.map(box),'level fallback',rest.map(box));
console.log('Angles only. No judgment of lamp glare, lettering, real optics or comfort.');
