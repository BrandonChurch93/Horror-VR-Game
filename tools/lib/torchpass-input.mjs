// R792. Construct all packets before play. Nothing here asks what
// the guard, the clocks, the controls or any pursuer actually did.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hz,per,hash,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {plan} from './vernier-replay.mjs';
import {journey} from './thaw-input.mjs';
import {swap} from './tins-route.mjs';

const eq=assert.deepStrictEqual,sides=['left','right'];
export const other=h=>{assert(sides.includes(h));return h==='left'?'right':'left';};
const mix=(a,b,t)=>a.map((u,i)=>T.MathUtils.lerp(u,b[i],t));
const arc=(a,b,t)=>new T.Quaternion(...a).slerp(new T.Quaternion(...b),t).toArray();
const smooth=(j,n)=>T.MathUtils.smoothstep(j,0,n);
eq([hz,per,XR.turn.mode,XR.turn.smooth,rules.player.sneak,rules.player.run],[60,15,'smooth',90,1,4]);
function transit(row,a,b,t){
  eq(a.head.slice(0,3),b.head.slice(0,3));
  row.head=[...a.head.slice(0,3),...arc(a.head.slice(3),b.head.slice(3),t)];
  for(const side of sides){
    row[side].pos=mix(a[side].pos,b[side].pos,t);
    row[side].rot=arc(a[side].rot,b[side].rot,t);
  }
}
function approach(hand){
  let k=0;
  const src=plan(hand,'exit151'),rows=[],at=new Map();
  for(const [i,r] of src.rows.entries()){
    if(i>=2)k+=r.n;
    if(k>3525)break;
    rows.push(r);if(k>0)at.set(k,r);
  }
  eq([k,rows.length],[3526,610]);
  return {rows,at};
}
// The head actually turns. Countersteer on the physical left stick,
// never by moving the body. Begin and finish the turn on a stationary
// interval so neither stick axis enters the dead band during a stride.
function glance(rows,m,angle){
  let k=0,rotated=0;
  const rad=x=>x*Math.PI/180;
  for(const [i,r] of rows.entries()){
    if(i<2)continue;
    k+=r.n;
    const t=Math.min(smooth(k-(m.ready-29),29),smooth(m.sill+64-k,60));
    if(!t)continue;
    const y=rad(angle)*t,q=new T.Quaternion(...r.head.slice(3));
    q.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),y));
    q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),rad(-14)*t));
    r.head.splice(3,4,...q.toArray());
    const [dx,dz]=r.left.axes.slice(2);
    if(dx||dz){
      eq(t,1);
      const s=Math.sin(y),c=Math.cos(y),axes=[c*dx-s*dz,s*dx+c*dz];
      assert(axes.every(a=>Math.abs(a)>=XR.stick.dead&&Math.abs(a)<=1));
      r.left.axes.splice(2,2,...axes);rotated++;
    }
  }
  assert(rotated);
}

// One deliberately difficult passage in cover. Drop a reading on
// the press or just before it; keep the button down on recovery.
// Send a fast close and reopen between two simulation steps too.
function challenges(rows,source,hand){
  const lamp=other(hand);
  function emit(label,press=true,n=1){
    const r=structuredClone(source);r.n=n;r[hand].buttons[5]=+press;
    if(label)r.probe=label;
    rows.push(r);return r;
  }
  const rest=()=>{emit(null,false);emit(null,false);};
  for(const side of sides){
    for(const kind of ['pad','grip','space','ray']){
      for(const edge of [true,false]){
        const key=side+'-'+kind+(edge?'-down':'-prior');
        emit(key,edge).fault=[kind,side];
        emit(key+'-back');rest();
      }
    }
    for(const [key,idx,value] of [['partial',1,.4],['squeeze',1,1],['half-trigger',0,.4]]){
      emit(side+'-'+key)[side].buttons[idx]=value;rest();
    }
    emit(side+'-tilt')[side].axes[3]=.42;rest();
    emit(side+'-boundary')[side].axes[3]=XR.stick.dead;rest();
    emit(side+'-pending',false,0)[side].buttons[1]=1;
    emit(side+'-released',false,0);
    emit(side+'-before-step');rest();
  }
  emit('both')[lamp].buttons[5]=1;rest();
  emit('wrong-hand',false)[lamp].buttons[5]=1;rest();
  emit('pending-use',false,0)[hand].buttons[0]=1;
  emit('use-released',false,0);emit('before-use-step');rest();
  // A pending close on the free hand must be consumed without a pass.
  // No more fingers or buttons move until the deliberate new edge.
  emit(null,false,per);
  const steps=rows.slice(2).reduce((n,r)=>n+r.n,0)-3387;
  if(steps%per)emit(null,false,per-steps%per);
  return Math.ceil(steps/per)*per;
}
export function tape(hand,{action='switch',route='exit',wait=0,look=true,dial='turn',face=false}={}){
  assert(['switch','none','same','hold','double','tablet','guards'].includes(action));
  assert(['exit','sprint','quiet','walk'].includes(route));
  assert(Number.isSafeInteger(wait)&&wait>=0&&wait%per===0);
  assert(!face||!wait&&['quiet','sprint'].includes(route));
  assert(action!=='guards'||!wait&&route==='exit');
  const out=['same','double','tablet'].includes(action)?hand:other(hand);
  const front=approach(hand),back=approach(out);
  const rows=front.rows.slice(0,front.rows.indexOf(front.at.get(3388))+1);
  const a=rows.at(-1),b=back.at.get(3410);
  const marks={grab:3285,pull:3298,inside:3376,pass:3388},legs=[];
  const ready=front.at.get(3387);
  for(const side of sides)eq([ready[side].buttons,a[side].buttons,b[side].buttons],
    Array.from({length:3},()=>Array(7).fill(0)));
  if(action==='guards'){
    // A press made during entry and held on arrival is not a request.
    for(let t=3372;t<=3381;t++)front.at.get(t)[hand].buttons[5]=1;
    rows.pop();wait=challenges(rows,ready,hand);rows.push(a);
    marks.pass+=wait;
    back.at.get(3516)[other(hand)].buttons[5]=1; // already outside
  }
  if(['switch','hold','double','guards'].includes(action))a[hand].buttons[5]=1;
  if(action==='tablet')a[hand].buttons[4]=1;
  for(let i=3389;i<=3410;i++){
    const r=structuredClone(b);transit(r,a,b,smooth(i-3388,22));
    if(action==='hold'&&i<=3408)r[hand].buttons[5]=1;
    if(action==='double'&&i===3402)r[other(hand)].buttons[5]=1;
    if(action==='tablet'){
      if(i===3395)r[hand].buttons[5]=1;
      if(i===3408)r[hand].buttons[4]=1;
    }
    rows.push(r);
  }
  let k=3410+(action==='guards'?wait:0);
  function add(row){rows.push(row);k+=row.n;return row;}
  function pause(n){
    for(let j=0;j<n;){
      const r=structuredClone(rows.at(-1));r.n=Math.min(n-j,per);j+=r.n;add(r);
    }
  }
  if(action!=='guards')pause(wait);
  for(let t=3411;t<=3525;t++)add(back.at.get(t));
  Object.assign(marks,{grip:3426+wait,push:3439+wait,release:3440+wait,ready:k});
  if(route!=='exit'){
    const h=journey(out,{pace:'sneak',wait:960,look,burst:'table',dial});
    const rest=h.rows.slice(1711).map(r=>out==='right'?swap(r):r);
    eq(h.marks.arch,5272);eq(rest.slice(1).reduce((v,r)=>v+r.n,0),h.marks.end-h.marks.arch);
    const end=rest.shift(),start=rows.at(-1);
    let x=36.5,z=37.95;
    function send(){
      const r=structuredClone(start);r.n=1;
      transit(r,start,end,smooth(k-marks.ready+1,42));return add(r);
    }
    function leg(name,u,v,speed){
      const prev=legs.at(-1);
      if(prev?.end===k&&prev.speed!==speed)send();
      const d=Math.abs(u-x)+Math.abs(v-z),n=Math.round(d*hz/rules.player[speed]);
      assert(n>0&&Math.abs(d-n*rules.player[speed]/hz)<1e-9&&(x===u||z===v));
      const tilt=speed==='sneak'?.42:.9,click=speed==='run'&&prev?.end!==k;
      legs.push({name,start:k+1,end:k+n,x,z,u,v,speed});
      for(let i=0;i<n;i++){
        const r=send();r.left.axes.splice(2,2,Math.sign(u-x)*tilt,Math.sign(v-z)*tilt);
        if(click&&!i)r.left.buttons[3]=1;
      }
      x=u;z=v;marks[name]=k;
    }
    const speed=route==='sprint'?'run':route==='walk'?'walk':'sneak';
    leg('tile',x,37.55,speed);leg('west',32.3,z,speed);
    if(speed==='run'){
      leg('lobby',x,z-103*4/hz,speed);leg('northTrim',x,30.65,'sneak');
      leg('sill',x-34*4/hz,z,speed);leg('westTrim',30,z,'sneak');
    }else{leg('lobby',x,30.65,speed);leg('sill',30,z,speed);}
    // Smooth left turn, using the physical right stick. Finish facing
    // west. Align the later button exercise with the rules cadence.
    for(let j=1;j<=64;j++)send().right.axes[2]=-Math.min(1,j/5,(65-j)/5);
    pause((h.marks.arch-k%per)%per);
    marks.arch=k;
    const shift=k-h.marks.arch;eq(Math.abs(shift%per),0);
    for(const [key,v] of Object.entries(h.marks))if(v>h.marks.arch)marks[key==='release'?'dialRelease':key]=v+shift;
    for(const l of h.legs)if(l.start>h.marks.arch)legs.push({...l,start:l.start+shift,end:l.end+shift});
    for(const r of rest)add(r);
    eq(k,marks.end);
    if(face)glance(rows,marks,route==='sprint'?55:-63);
  }
  marks.end=k;
  eq(rows.slice(2).reduce((n,r)=>n+r.n,0),k);
  return {hand,out,action,route,wait,look,dial,face,marks,legs,rows,inputs:hash(rows)};
}
