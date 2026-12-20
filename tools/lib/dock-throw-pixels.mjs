// R490. Match the raw left and right frames to the GL readback in the
// compiled page. Reopening a JPEG is a separate, later delivery check.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {eye,photos,target} from './dock-throw-route.mjs';

const eq=assert.deepEqual,width=2*eye;
export function separate(rgb,f){
  eq(rgb.length,6*eye*eye);
  eq([0,1].map(i=>gl(rgb,eye,i)),f.gl);
  const sides=[Buffer.alloc(3*eye*eye),Buffer.alloc(3*eye*eye)];
  let diff=0;
  for(let y=0;y<eye;y++){
    const offset=y*width*3;
    for(let e=0;e<2;e++){
      const start=offset+e*eye*3;
      rgb.copy(sides[e],y*eye*3,start,start+eye*3);
    }
    for(let x=0;x<eye*3;x++)diff+=Math.abs(rgb[offset+x]-rgb[offset+eye*3+x]);
  }
  const hashes=sides.map(sha);
  eq(diff/(eye*eye)/3,f.unlike);
  assert(hashes[0]!==hashes[1]&&diff>0&&f.gl.every(q=>q.lit>0&&q.mean>0));
  return hashes;
}
export async function eyes(v,dir){
  const list=photos[v.mode],frames=[];
  eq(v.views.map(f=>f.label),list);
  eq(readdirSync(dir).sort(),['observations.json.gz','visit.json.gz',...list.map(k=>k+'.webp')].sort());
  for(const f of v.views){
    const r=v.rows[f.row];
    eq([f.label,f.step,f.clock,f.head,f.rig],[r.label,r.game.steps,r.clock,r.head,r.rig]);
    const webp=read(join(dir,f.label+'.webp'));
    eq(sha(webp),f.image.webp);
    const image=sharp(webp,{failOn:'warning',limitInputPixels:width*eye});
    const meta=await image.metadata();
    eq([meta.format,meta.width,meta.height],['webp',width,eye]);
    const pixels=await image.removeAlpha().raw().toBuffer();
    eq(sha(pixels),f.image.rgb);
    const pair=separate(pixels,f);
    frames.push({label:f.label,step:f.step,t:r.t,gl:f.gl,unlike:f.unlike,...f.image,eyes:pair,black:false});
  }
  return {n:eye,photos:frames,eyes:digest(frames.map(f=>f.eyes))};
}

// Difference includes the grip, words and shadows. It is evidence that
// two frames differ in BOTH eyes, not a count of pixels belonging to N3.
export async function difference(root,a,b){
  const matched=[];
  for(const label of photos[b.mode]){
    if(!photos[a.mode].includes(label))continue;
    const left=a.rows.find(r=>r.label===label),right=b.rows.find(r=>r.label===label);
    for(const k of ['head','rig','rule','t','room'])eq(left[k],right[k]);
    eq(left.clock-a.menu[2].clock,right.clock-b.menu[2].clock);
    eq(left.controls.right,right.controls.right);
    eq(left.controls.left.pos,right.controls.left.pos);
    const sides=[0,0];
    const load=v=>sharp(read(join(root,v.mode,label+'.webp'))).removeAlpha().raw().toBuffer();
    const one=await load(a),two=await load(b);
    for(let i=0;i<one.length;i+=3){
      if(one[i]!==two[i]||one[i+1]!==two[i+1]||one[i+2]!==two[i+2])
        sides[Number(i%(width*3)>=eye*3)]++;
    }
    matched.push({label,step:left.game.steps,changed:sides});
  }
  return matched;
}

// A last-in-air / first-on-floor pair, not a projected model mask.
// Demand that the grip, gaze, torch, rules and view really did not
// change. Count ALL differences, including cast shadows. The held
// control and the two later views check for unrelated screen motion.
export async function contact(root,v,k,carried=false){
  const row=i=>v.rows.find(r=>r.label==='at-'+i);
  const [a,b,c]=[row(k-1),row(k),row(45)];
  const pin=r=>[r.head,r.rig,r.controls,r.light,r.left,r.intent,r.wish,r.room];
  eq(pin(a),pin(b));eq(pin(b),pin(c));eq(a.rule,b.rule);
  // A reachable intact object is offered again the instant it lands.
  // Keep the old unchanged-prompt requirement on every other pair.
  if(carried||target(v.mode).code==='N3')eq(a.prompt,b.prompt);
  else{
    eq([a.canTake,a.prompt,b.canTake,b.prompt],[false,[],true,v.rows.find(r=>r.label==='offer').prompt]);
    eq(c.canTake,true);
  }
  eq(b.prompt,c.prompt);
  eq(b.game.steps,a.game.steps+1);
  if(carried){
    eq([a.item,b.item],[c.item,c.item]);eq(a.item.drawn,'in the hand');
  }else{
    const drawn=target(v.mode).code==='N3'?'broken':'where it landed';
    eq([a.item.air,b.item.air,b.item.y,b.item.drawn],[true,false,0,drawn]);
    eq(b.item,c.item);
  }
  const samples=[];
  for(const r of [a,b,c]){
    const f=v.views.find(p=>p.label===r.label);assert(f);
    const buf=await sharp(read(join(root,v.mode,r.label+'.webp'))).removeAlpha().raw().toBuffer();
    eq(sha(buf),f.image.rgb);samples.push(buf);
  }
  const [old,now,then]=samples;
  eq(sha(now),sha(then));
  const changed=(top,bottom)=>[0,1].map(side=>{
    let count=0,x0=eye,y0=eye,x1=-1,y1=-1,maximum=0;
    for(let y=top;y<bottom;y++)for(let x=0;x<eye;x++){
      const p=(y*width+side*eye+x)*3;
      const d=Math.max(...[0,1,2].map(j=>Math.abs(old[p+j]-now[p+j])));
      if(!d)continue;
      count++;maximum=Math.max(maximum,d);
      x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);
    }
    if(carried)eq(count,0);
    return {count,maximum,box:count?[x0,y0,x1,y1]:null};
  });
  const boxes=changed(0,eye),result={steps:[a,b,c].map(r=>r.game.steps),boxes,stable:sha(then)};
  if(target(v.mode).code!=='N3'){
    // N12's pickup text comes back above the beam. Count both regions
    // and the full frame; do not count a prompt as movement on the floor.
    const split=Math.floor(eye/3),upper=changed(0,split),lower=changed(split,eye);
    for(const [j,b] of boxes.entries())eq(b.count,upper[j].count+lower[j].count);
    result.bands={split,upper,lower};
  }
  return result;
}
