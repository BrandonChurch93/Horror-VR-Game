// R688. Did the eyes actually receive the hunter, the warning and the
// keys? The rules' sight radius is not used anywhere in this test.
// node tools/lib/crossing-eyes.mjs [recording]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import {sha,hash} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {sample} from './diorama-eyes.mjs';
import {open} from './crossing-run.mjs';
import {schedule} from './crossing-live.mjs';
import {order,windows,contacts} from './crossing-route.mjs';
import {faces,front} from './trolley-keys.mjs';
import {point,close} from './crossing-play.mjs';
const n=640,eq=assert.deepStrictEqual,eyes=[0,1];
const M=m=>new Matrix4().fromArray(m);
const near=(x,y,id)=>close(x,y,id,2e-7);
const rounded=x=>+x.toFixed(4);
const hit=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];

// Separate the prompt from the tablet. "bare" removes the prompt;
// "clear" additionally removes the tablet. All four views are at
// exactly the same instant. The two changes need not be disjoint.
function tablet(o,e,seen){
  const {s,b}=o;
  if(!s.draw.drawn){assert(!b.clearPursuer);return null;}
  const whole=b.bare??b.live,empty=b.barePursuer??b.pursuer;
  const noBoard=compareEye(whole,empty,n,e,s.head[e]);
  const absent=compareEye(b.clear,b.clearPursuer,n,e,s.head[e]);
  const lcd=compareEye(whole,b.clear,n,e,[]);
  let gained=0,lost=0;
  for(let y=0;y<n;y++)for(let i=(2*y+e)*3*n,end=i+3*n;i<end;i+=3){
    const a=hit(whole,empty,i),c=hit(b.clear,b.clearPursuer,i);
    if(a!==c){if(c)gained++;else lost++;}
  }
  eq(gained-lost,absent.changed-noBoard.changed);
  if(!b.bare)eq(noBoard,seen);
  return {pixels:lcd.changed,strong:lcd.strong,box:lcd.box,through:noBoard.strong,
    without:absent.strong,headWithout:absent.headStrong,gained,lost};
}

// The four meshes are removed as a group; measuring a group cannot
// tell us the owner of an individual pixel. Keep the projection of
// each moving face and the glove's physical tip as separate readings.
function panel(p,{s,r,b},e){
  if(!p.caps.includes(s.step)){assert(!b.noKeys&&!b.noGloves);return null;}
  eq([s.faces.length,s.hands,b.noKeys.length,b.noGloves.length],[4,2,6*n*n,6*n*n]);
  const lens=s.draw.eyes[e],cam=M(lens.proj).multiply(M(lens.view).invert());
  const project=xyz=>{
    const [x,y,z]=new Vector3(...xyz).applyMatrix4(cam).toArray();
    assert([x,y,z].every(Number.isFinite)&&z> -1&&z<1);
    return [(1+x)*n/2,(1-y)*n/2].map(rounded);
  };
  const screen=s.faces.map((m,i)=>{
    const [x,y,z]=faces[i],q=r.keys.parts[i];
    near(point(m.slice(12,15),[x-front+q.value,y,z]),0,'origin '+s.step+'/'+i);
    near(point(q.face,[x+q.value,y,z]),0,'touch '+s.step+'/'+i);
    return project(q.face);
  });
  const glove=project(r.grasp.tip);
  const layer=buffer=>{
    const {strong,changed,box}=compareEye(b.live,buffer,n,e,[]);
    assert(strong>0&&changed>=strong);
    return {strong,changed,box};
  };
  return {turn:r.keys.turn,pressed:r.keys.pressed,progress:r.alerts[0].worked,glove,screen,
    keys:layer(b.noKeys),hands:layer(b.noGloves)};
}
export function inspect(p,o){
  const {s,b}=o;
  // Never measure an omission as the real frame, a stale feed or one
  // eye twice. Recompute the XR readback in every changed layer.
  eq(s.frames.map(f=>f.mode),Object.keys(b));
  for(const f of s.frames){
    const bytes=b[f.mode];
    eq([sha(bytes),eyes.map(e=>gl(bytes,n,e))],[f.rgb,f.gl],p.mode+' '+s.step+' '+f.mode);
  }
  const q=sample({...p,windows:windows(p.mode)},o);
  for(const [e,x] of q.eyes.entries()){
    x.tablet=tablet(o,e,x.seen);
    x.panel=panel(p,o,e);
  }
  return q;
}
export function compact(q){
  return [q.m,q.k,q.a,q.t,q.mode,q.prompt,...q.eyes.map(({seen:x,grid:g,tablet:t,panel:b})=>
    [x.projected,x.changed,x.strong,x.headStrong,g.clears,t?.strong,t?.gained,b?.keys.strong,b?.hands.strong])];
}
export function measure({result},log=false){
  const all=[],cuts=[],layers={},evidence=[];
  for(const k of order){
    const {v,observations}=result[k],p=schedule(k),rows=[];
    eq(observations.length,p.marks.length);
    for(const o of observations){
      const q=inspect(p,o);all.push(q);rows.push(q);
      if(log){
        console.log('Eyes',JSON.stringify(compact(q)));
        console.log('Frame',JSON.stringify(q));
      }
      for(const f of o.s.frames)layers[f.mode]=(layers[f.mode]??0)+1;
      if(q.black)cuts.push([k,q.k,q.a]);
      if(q.eyes[0].panel||q.eyes[0].tablet)evidence.push([k,q.k,q.eyes.map(x=>x.panel??x.tablet)]);
    }
    eq(rows.map(q=>q.k),v.shots.map(s=>s.step));
    if(contacts[k]){
      const caught=rows.filter(q=>q.k===contacts[k]);
      eq(caught.map(q=>q.a),[0,...p.ages]);
      for(const q of caught.slice(0,-1))assert(q.eyes.every(x=>x.mean>0));
    }
  }
  eq(cuts,['quiet','dash','again'].map(k=>[k,contacts[k],85]));
  eq([layers.noKeys,layers.noGloves,layers.live,layers.held,layers.pursuer,layers.again],
     [6,6,all.length,all.length,all.length,all.length]);
  const summary={shots:all.length,eyes:all.length*2,layers,cuts,
    raw:hash(all),evidence:hash(evidence),indices:hash(all.map(compact))};
  if(log){console.log('Hands and screen',JSON.stringify(evidence));console.log('Pixels',JSON.stringify(summary));}
  return {all,summary};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,...more]=process.argv.slice(2);eq(more,[]);
  const {summary}=measure(await open(dir),true);
  console.log('Stereo',summary.shots,hash(summary));
}
