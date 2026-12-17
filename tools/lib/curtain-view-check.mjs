// Offline H19 sight-line test. Use --clearance and stereo traces from one
// checkout. Compare projected solids and count strong colour samples in the
// saved stereo JPEG separately. Neither measure proves that a user can find
// the grip. Other objects, transparency, compression and comfort still matter.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {Box3,Matrix4,Ray,Vector3} from 'three';
import sharp from 'sharp';

const [clearance,...tags]=process.argv.slice(2);
assert(clearance&&tags.length,'Give the clearance JSON and local stereo tags');
const trials=JSON.parse(readFileSync(clearance));
assert.deepEqual(trials.replaced,[]);
assert.deepEqual(trials.rows.map(r=>r.hand).sort(),['left','right']);
const point=p=>new Vector3(...p);
const box=pair=>new Box3(...pair.map(point));
const digest=b=>createHash('sha256').update(b).digest('hex');
const out={counts:[],total:0,fullyBlocked:0,offScreen:0};
let bundle,tree;

function rays(camera,bar,post,bounds,pixels){
  const [ox,oy,w,h]=camera.viewport;
  assert(oy===0&&h===pixels.info.height&&ox+w<=pixels.info.width);
  const eye=new Matrix4().fromArray(camera.view).invert();
  const world=eye.clone().multiply(new Matrix4().fromArray(camera.projection).invert());
  const origin=new Vector3().setFromMatrixPosition(eye);
  const ray=new Ray(origin),near=new Vector3(),front=new Vector3();
  assert(!post.containsPoint(origin)&&!bar.containsPoint(origin));
  // Use the centres of the native pixels inside the projected rectangle.
  // Clipping the rectangle to this eye avoids counting rays in the other eye.
  const [lo,hi]=bounds;
  let hit=0,blocked=0,amber=0,mint=0;
  for(let y=Math.max(0,Math.floor(lo[1]));y<Math.min(h,Math.ceil(hi[1]));y++){
    for(let x=Math.max(0,Math.floor(lo[0]));x<Math.min(w,Math.ceil(hi[0]));x++){
      ray.direction.set(2*(x+.5)/w-1,1-2*(y+.5)/h,0).applyMatrix4(world).sub(origin).normalize();
      if(!ray.intersectBox(bar,near))continue;
      hit++;
      if(ray.intersectBox(post,front)&&origin.distanceTo(front)+1e-6<origin.distanceTo(near))blocked++;
      // Read the same position in this eye of the unedited recording. These
      // are counts, not an object mask or a threshold for accepting a trial.
      const j=3*(y*pixels.info.width+ox+x);
      const r=pixels.data[j],g=pixels.data[j+1],b=pixels.data[j+2];
      if(r>=210&&g>=160&&b<=130&&r-b>=100&&g-b>=60)amber++;
      if(g>=220&&r<=180&&b>=120&&g-r>=60)mint++;
    }
  }
  return {hit,blocked,clear:hit-blocked,amber,mint};
}

for(const tag of tags){
  assert(/^[a-z0-9-]+$/i.test(tag));
  const dir='out/work/curtain-live-'+tag+'/';
  const r=JSON.parse(readFileSync(dir+'report.json'));
  assert(!r.absent&&!r.failure&&r.walk&&r.onset);
  assert.equal(r.revision,trials.base);
  assert.equal(r.bundle,bundle??=r.bundle);assert.equal(r.tree,tree??=r.tree);
  const row=trials.rows.find(t=>t.hand===r.hand);
  assert(row?.mode==='clearance'&&row.seed===r.seed&&row.samples.length===21);
  const marker=row.samples[0];
  assert(row.samples.every(t=>t.slot===marker.slot&&
    JSON.stringify(t.marker)===JSON.stringify(marker.marker)),'Requires a stationary post');
  const post=box(marker.marker);
  for(const t of r.trace.filter(t=>t.sample&&t.way.cur?.held)){
    assert.equal(t.way.cur.code,'H19');assert.equal(t.sample.name,t.key+'-mesh.json.gz');
    const b=readFileSync(dir+t.sample.name);assert.equal(digest(b),t.sample.sha);
    const raw=JSON.parse(gunzipSync(b));
    const bar=new Box3().setFromPoints(raw.bar.map(point));
    assert(bar.equals(box(t.contact.bar.bounds)));
    assert.equal(raw.cameras.length,2);
    const frame=r.frames.find(f=>f.key===t.key);
    assert(frame&&frame.name===t.key+'.jpg'&&frame.step===t.step&&frame.picture===t.picture);
    const jpg=readFileSync(dir+frame.name);assert.equal(digest(jpg),frame.sha);
    const pixels=await sharp(jpg).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
    assert.equal(pixels.info.channels,3);
    const eyes=raw.cameras.map((c,i)=>{
      const rect=t.contact.eyes[i].grip;
      assert(c.bar&&c.glove&&c.curtain);
      assert.deepEqual(c.viewport,[i*pixels.info.width/2,0,pixels.info.width/2,pixels.info.height]);
      const v=rays(c,bar,post,rect,pixels);
      if(!v.hit)out.offScreen++;
      if(v.hit&&v.blocked===v.hit)out.fullyBlocked++;
      out.total++;
      return v;
    });
    const mm=Number((1000*t.way.pull.m).toFixed(3));
    out.counts.push({tag,key:t.key,mm,eyes});
    console.log(tag,t.key,mm,'mm cloth; post before grip / rays to grip',eyes.map(v=>v.blocked+'/'+v.hit),
      'JPEG amber / mint',eyes.map(v=>v.amber+'/'+v.mint));
  }
}
assert(out.total>=2*tags.length);
console.log('Post first on every sampled ray in',out.fullyBlocked,'of',out.total,'eye views;',
  out.offScreen,'without an in-frame bar sample. Geometry only.');
if(out.fullyBlocked||out.offScreen)process.exitCode=2;
