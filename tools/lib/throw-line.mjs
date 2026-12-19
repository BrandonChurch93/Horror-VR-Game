// Phase 5, lead 944. Predict steps from the raw sight grid and a velocity,
// never from the game's landing report. Y is the height of the object's foot.
import assert from 'node:assert/strict';
import {wrap,near,distance} from './xr-shelter-stick.mjs';

export const codes=['N3','N7','N10','N12','N16','N21','N26','N29','N31'];
export const hands=['left','right'];
export const end=[0,1.43,-.62],begin=[0,1.33,-.22];
export const poses=4; // 4 successive intervals, just over the 60 ms swing window
export const limit=.15; // retain xrtest's strict "<", and its unblocked hand projection
export const flat=a=>[a[0],a[2]];
export const add=(a,b)=>a.map((v,i)=>v+b[i]);
export const sub=(a,b)=>a.map((v,i)=>v-b[i]);
export const scale=(a,k)=>a.map(v=>v*k);
export const mix=(a,b,k)=>add(a,scale(sub(b,a),k));
export const forward=(yaw,x=0,y=0,z=-1)=>[Math.cos(yaw)*x+Math.sin(yaw)*z,y,Math.cos(yaw)*z-Math.sin(yaw)*x];
export const offset=(p,yaw,a)=>add([p.x,0,p.z],forward(yaw,...a));
export const below=(p,h)=>[p[0],Math.max(0,p[1]-h),p[2]];
export const arcLength=(from,to)=>distance(flat(from),flat(to));
export const thrown=(v,max)=>scale(v,Math.min(1,max/(Math.hypot(...v)||1)));
export function blocked(m,[x,,z]){
  const {sight,nav:{res,NX,NY}}=m.data;
  const a=Math.floor(x/res),b=Math.floor(z/res);
  return a<0||b<0||a>=NX||b>=NY||sight[b*NX+a]!==0;
}

export function arc(m,from,v){
  const {hz,data:{rules:{hand:{gravity}}}}=m;
  assert(from[1]>0&&from.concat(v).every(Number.isFinite)&&!blocked(m,from));
  // Solve the finite difference first, then test the last positive sample.
  const b=v[1]-gravity/(2*hz);
  const count=Math.ceil((b+Math.sqrt(b*b+2*gravity*from[1]))*hz/gravity);
  const height=k=>from[1]+k*v[1]/hz-gravity*k*(k+1)/(2*hz*hz);
  assert(count>1&&count<6000&&height(count-1)>0&&height(count)<=0);
  const line=k=>add(from,scale(v,k/hz));
  let stop=null,hit=null;const samples=[];
  for(let k=1;k<=count;k++){
    if(stop===null&&blocked(m,line(k))){stop=k;hit=line(k);hit[1]=height(k);}
    const [x,,z]=line(stop===null?k:stop-1);
    samples.push([x,Math.max(0,height(k)),z]);
  }
  return {count,stop,hit,samples,last:samples.at(-1),free:flat(line(count))};
}

export function throwLine(m,p,height,method,kind,yaw){
  const {data:{rules:{hand}},hz}=m;
  const mouse=method==='mouse',still=kind==='drop';
  const d=forward(yaw,0,Math.sin(p.tilt),-Math.cos(p.tilt));
  const top=mouse?null:offset(p,yaw,end);
  const from=mouse?add([p.x,hand.eye-.15,p.z],scale([d[0],0,d[2]],.3)):below(top,height);
  const delta=still?[0,0,0]:forward(yaw,...sub(end,begin));
  const v=mouse?add(scale(d,hand.throw),[0,1.5,0]):thrown(scale(delta,hz/poses),hand.throwMax);
  const path=arc(m,from,v);
  return {yaw,top,from,v,path};
}

// Pick obstructions before entering any night. Prefer impact near the middle
// of the flight, not adjacent to the hand or on the floor sample. Reject lines
// grazing a cell boundary so rounding of WebXR pad coordinates can't pick the wall.
export function choose(m,p,h,method,kind){
  if(kind!=='wall'){
    const q=throwLine(m,p,h,method,kind,p.heading);
    assert(!q.path.stop);return q;
  }
  const options=[];
  for(let j=0;j<144;j++){
    const yaw=wrap(p.heading+j*Math.PI/72);
    const reach=offset(p,yaw,end);
    // clearLine tests only interior samples. Exclude the endpoint cell too.
    if(blocked(m,reach)||!m.body.clearLine(p.x,p.z,...flat(reach)))continue;
    if(method==='mouse'&&blocked(m,offset(p,yaw,[0,0,-.3*Math.cos(p.tilt)])))continue;
    const q=throwLine(m,p,h,method,kind,yaw),a=q.path;
    if(!a.stop||a.stop<5||a.stop>a.count-5)continue;
    const safe=[a.hit,a.last].every(t=>flat(t).every(x=>Math.abs(x/m.data.nav.res-Math.round(x/m.data.nav.res))>.005));
    if(!safe)continue;
    const bias=Math.abs(a.stop/a.count-.5)+Math.abs(wrap(yaw-p.yaw))*.018;
    options.push({bias,q});
  }
  assert(options.length,'no obstructed trajectory at '+p.k);
  return options.sort((a,b)=>a.bias-b.bias)[0].q;
}

// Independent release audit. First free motion is already one gravity impulse
// in, and a moving controller has also covered the final stretch of its swing.
export function measure(m,row){
  const {method,kind,held,first,flight,command,carry,velocity,point,height}=row;
  const {hz,data:{rules:{hand}}}=m,mouse=method==='mouse';
  const release=add(sub(first,scale(velocity,1/hz)),[0,hand.gravity/(hz*hz),0]);
  const expected=mouse?held:below(point,height);
  const delta=sub(release,expected),gap=Math.hypot(...delta);
  const continued=mouse?null:add(held,sub(point,carry));
  if(continued)near(distance(continued,expected),0);
  const path=arc(m,release,velocity);
  assert.equal(path.count,flight.length);assert.equal(!!path.stop,kind==='wall');
  const miss=Math.max(...flight.map((a,i)=>distance(a,path.samples[i])));
  near(miss,0);
  const last=flight.at(-1);
  // xrtest predicts with T.from, the grip, NOT T.foot. Reconstruct both.
  const handArc=mouse?null:arc(m,point,velocity);
  near(distance(release,command.from),0);
  near(distance(velocity,command.v),0);
  const oldMiss=handArc?distance(flat(last),handArc.free):null;
  if(path.stop){
    assert(path.stop>1&&path.stop<path.count);
    assert(blocked(m,path.hit)&&!blocked(m,last));
    const at=flight[path.stop-2];
    assert(at[1]>0&&flight[path.stop-1][1]>0&&flight[path.count-2][1]>0);
    for(const x of flight.slice(path.stop-1))assert.deepEqual(flat(x),flat(at));
  }
  return {release,delta,gap,miss,firstDisplacement:distance(first,held),steps:path.count,
    stop:path.stop,hit:path.hit,last,length:arcLength(last,release),lost:distance(flat(last),path.free),
    handSteps:handArc?.count??null,oldMiss,within:!mouse&&kind==='open'?oldMiss<limit:null};
}
