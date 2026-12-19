// QA 8. Generate continuous inputs from the normal night start. The
// photographs and the two arms of each hearing test use the same route.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {museum} from './shelter-route.mjs';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual;
export const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const close=(a,b)=>assert(Math.abs(a-b)<1e-8,a+' != '+b);
const wrap=t=>Math.atan2(Math.sin(t),Math.cos(t));
const rest={move:[0,0],pace:'walk',turn:[0,0],flashlight:true,tablet:false,cam:-1,use:false,keep:true};
export const origin=o=>[o.x,o.z],foot=o=>[o.x,o.y,o.z];
export const keys={knock:'knocked',lure:'lure starts',throw:'landed'};
export const name=({code,how})=>code+'-'+how;
const point=(x,z,t,r)=>[x-Math.sin(t)*r,z-Math.cos(t)*r];
export async function lab(dir,release=null){
  const m=await museum(dir,release),{rules,map,makeBody,nav}=m.data,body=makeBody(m.data);
  const cases=[],kinds={};
  for(const o of body.makers){
    const {code,i,kind,canThrow,node}=o,r=map.noise[i];
    eq([r.code,r.x,r.y,r.kind,!!r.throw,r.reach],[code,o.x,o.z,kind,canThrow,nav.noise[i].reach]);
    kinds[kind]=(kinds[kind]||0)+1;
    const spec={code,i,kind,node,room:r.room,what:r.name,takes:r.throw||null,radius:rules.noise[r.reach]};
    cases.push({...spec,how:kind==='lure'?'lure':'knock'});
    if(canThrow)cases.push({...spec,how:'throw'});
  }
  eq(kinds,{shatter:10,clatter:11,clang:8,lure:2,auto:2});eq(cases.length,42);
  eq([rules.hand.lure,rules.hand.lureRest,rules.player.walk/rules.player.sneak],
     [{N8:15,N27:.25},30,2]);
  return {...m,cases,body};
}

// Geometry only. In particular, no test of whether the Listener comes.
// Choose the nearest open approach in the right room close to a chosen
// viewing distance. Leave enough room to actually cross a trigger.
function station(m,f){
  const {g,body,data:{rules,nav}}=m,o=body.makers[f.i],h=rules.hand;
  const hit=f.how==='knock',toss=f.how==='throw',options=[];
  const mid=hit?o.knock+.105:toss?Math.max(1.12,o.take-.25):1.09;
  const uses=[...body.hides.map(p=>[p.ex,p.ez]),...body.switches.map(origin),
    ...body.makers.filter(p=>p.kind==='lure').map(origin)];
  for(let a=-19;a<=19;a++)for(let b=-19;b<=19;b++){
    const k=g.cell(o.x+a*.1,o.z+b*.1);
    if(g.parent[k]<0||g.room(k)!==f.room)continue;
    const [x,z]=g.centre(k),d=distance([x,z],origin(o)),yaw=Math.atan2(x-o.x,z-o.z);
    if(!body.ok(x,z)||!body.clearLine(x,z,nav.x[o.node],nav.y[o.node]))continue;
    let end=[x,z];
    if(hit){
      if(d<o.knock+.05||d>o.knock+.18)continue;
      end=point(x,z,yaw,d-o.knock+.003);
      if(!body.ok(...end)||!body.walkable(x,z,...end))continue;
      if(body.makers.some(p=>p.i!==o.i&&p.kind!=='lure'&&
        distance([x,z],origin(p))<=p.knock+d-o.knock+.005))continue;
    }else if(toss){
      if(d>o.take-.005||d<.55||!body.clearLine(x,z,o.x,o.z))continue;
      if(body.makers.some(p=>p.i!==o.i&&p.canThrow&&distance([x,z],origin(p))<=d))continue;
    }else if(d>h.use-.02||d<.6)continue;
    const conflict=toss&&uses.some(q=>distance([x,z],q)<=h.use+.01);
    options.push({k,x,z,yaw,d,end,score:(conflict?100:0)+Math.abs(d-mid)+g.depth[k]*.0001});
  }
  for(const p of options.sort((a,b)=>a.score-b.score||a.k-b.k)){
    if(!toss)return p;
    // The centre line of the lane must be unobstructed all the way
    // to the floor. Predict the number of gravity steps independently.
    for(const tilt of [-.18,-.28,-.38,-.48]){
      const vy=h.throw*Math.sin(tilt)+1.5,H=h.eye-.15;
      const b=vy-h.gravity/(2*m.hz);
      const frames=Math.ceil((b+Math.sqrt(b*b+2*h.gravity*H))*m.hz/h.gravity);
      const length=Math.cos(tilt)*(.3+h.throw*frames/m.hz);
      for(let j=0;j<48;j++){
        const heading=wrap(p.yaw+Math.PI+(j%2?1:-1)*Math.ceil(j/2)*Math.PI/24);
        const land=point(p.x,p.z,heading,length);
        if(length<2||!body.walkable(p.x,p.z,...land)||!body.clearLine(p.x,p.z,...land))continue;
        return {...p,heading,tilt,frames,land};
      }
    }
  }
  assert.fail(name(f)+': no legal approach');
}

export function plan(m,f){
  const {body,hz,g,data:{rules,map},period}=m,o=body.makers[f.i],p=station(m,f);
  const approach=[],action=[],control=[];
  const send=it=>approach.push({...rest,...it});
  let x=map.start.x,z=map.start.y,yaw=body.state.yaw,pitch=0,metres=0;
  const suspects=body.makers.filter(t=>t.kind!=='lure');
  function travel(X,Z){
    const length=Math.hypot(X-x,Z-z);
    if(length<1e-8)return;
    const a=x,b=z,dx=(X-x)/length,dz=(Z-z)/length;
    for(let at=0;at<length-1e-8;){
      const run=rules.player.run/hz;
      const pace=suspects.some(t=>Math.hypot(t.x-x,t.z-z)<=t.knock+run+.004)?'sneak':'run';
      const stride=rules.player[pace]/hz;
      const steps=Math.ceil((length-at)/stride-1e-7),d=(length-at)/steps;
      assert(d>stride*.01&&d<=stride+1e-8);
      send({pace,move:[dx*d/stride,-dz*d/stride],turn:[-yaw,0]});
      at+=d;metres+=d;yaw=0;x=a+dx*at;z=b+dz*at;
    }
  }
  const [X,Z]=g.centre(g.start);travel(X,z);travel(X,Z);
  for(const k of m.route(g.start,p.k))travel(...g.centre(k));
  close(x,p.x);close(z,p.z);
  const high=({N8:1.17,N11:0,N12:.64,N16:.26,N19:1.32,N20:1.02,N22:1.2,
    N27:1.02,N32:1.1,N31:1.02,N26:.95,N10:.95})[o.code]??.37;
  pitch=Math.max(-1.3,Math.atan2(high-rules.hand.eye,p.d));yaw=p.yaw;
  send({turn:[yaw,pitch]});
  while((approach.length-1)%period)send({});
  for(let i=0;i<period;i++)send({});
  // Both twins walk the last few centimetres. Only the last body
  // tick in the control is a sneak at exactly the same velocity.
  // The louder walk is still the pace sent in that rules interval.
  const pair=(active={},quiet=active)=>{
    action.push({...rest,...active});control.push({...rest,...quiet});
  };
  const marks={};
  if(f.how==='knock'){
    const stride=distance([x,z],p.end),n=Math.ceil(stride*hz/rules.player.sneak);
    assert(n>=2&&n<period&&stride/n>.003);
    const forward=pace=>({pace,move:[0,stride*hz/(n*rules.player[pace])]});
    for(let i=0;i<n-1;i++)pair(forward('walk'));
    pair(forward('walk'),forward('sneak'));marks.cross=action.length;
  }else if(f.how==='lure'){
    pair({use:true},{});marks.press=1;
  }else{
    pair({grab:true,want:f.i});marks.grab=1;
    while(action.length<period)pair();
    const n=period*2,turn=[wrap(p.heading-yaw)/n,(p.tilt-pitch)/n];
    for(let i=0;i<n;i++)pair({turn});
    while(action.length<period*4)pair();
    marks.held=action.length;pair({throw:true},{});marks.release=action.length;
    marks.floor=marks.release+p.frames-1;
  }
  const delay=period*Math.ceil((marks.floor??marks.press??marks.cross)/period);
  // body step one follows the first rules callback, so an event
  // on the last tick of a block belongs to the next callback.
  assert((marks.floor??marks.press??marks.cross)%period!==0);
  while(action.length<delay)pair();
  return {f,p:{...p,pitch},approach,metres,marks,action,control,delay};
}

export function player(m,f,seed,keep=false){
  const {sim,nav,map,makeBody,openSession,rules}=m.data,body=makeBody(m.data),b=body.state;
  let next;const s=openSession({sim,nav,map,rules,seed,body,source:{read:()=>next}});
  const n=s.night,c=n.C.find(q=>q.id==='listener'),o=body.makers[f.i];
  eq([b.x,b.z,b.steps,o.code],[map.start.x,map.start.y,0,f.code]);
  const commands=[],trace=[],events=[];
  s.onStep((sounds,told)=>{
    if(keep)trace.push(sample(s,f.i));
    for(const cue of sounds)if(cue.thing||cue.what==='lure')events.push({t:n.t,cue});
  });
  function step(it=rest,walk=false){
    assert(!s.over);next=it;
    if(keep)commands.push(it);
    const a=b.steps,X=b.x,Z=b.z;
    s.step();assert(b.steps===a+1&&b.phase==='free');
    if(walk){
      const d=Math.hypot(...it.move)*rules.player[it.pace]/m.hz;
      close(Math.hypot(X-b.x,Z-b.z),d);close(b.px,X);close(b.pz,Z);
      assert(body.ok(b.x,b.z)&&d<=rules.player.run/m.hz+1e-8);
      if(keep)m.g.check(b.x,b.z,b.eye);
    }else if(!it.move[0]&&!it.move[1])eq([b.x,b.z],[X,Z]);
  }
  function wait(k){
    assert(Number.isInteger(k)&&k>=0);for(let j=0;j<k;j++)step();
  }
  function reach(r){
    for(const it of r.approach)step(it,true);
    close(b.x,r.p.x);close(b.z,r.p.z);close(b.yaw,r.p.yaw);close(b.pitch,r.p.pitch);
    eq([o.broken,o.moved,b.holding,events.length,n.C.some(q=>q.awake)],[false,false,-1,0,false]);
    eq((b.steps-1)%m.period,0);eq(n.t*m.hz,b.steps-1);
  }
  function act(r,on){
    const record={},arc=[],pose=()=>[...foot(o),o.air,o.broken,o.moved,b.holding];
    if(f.how==='throw'){
      eq([b.offer,body.takeable(),b.holding],[f.i,f.i,-1],name(f)+' '+b.prompt);
      assert(b.prompt.includes(f.takes)&&b.prompt.includes(f.what));
    }else if(f.how==='lure')eq([b.focus?.kind,b.focus?.i],['lure',f.i]);
    const start=b.steps,offer=b.prompt;
    for(const [j,it] of (on?r.action:r.control).entries()){
      step(it,true);const k=j+1;
      if(k<r.delay)eq(events.length,0);
      for(const [what,at] of Object.entries(r.marks))if(k===at)record[what]=pose();
      if(f.how==='throw'){
        const inHand=k<r.marks.release||!on;
        eq([b.holding,o.moved,o.air,o.broken],[inHand?f.i:-1,true,!inHand&&k<r.marks.floor,
          !inHand&&k>=r.marks.floor&&o.kind==='shatter']);
        if(!inHand&&k<=r.marks.floor)arc.push(foot(o));
      }
    }
    close(b.x,r.p.end[0]);close(b.z,r.p.end[1]);
    eq(b.steps,start+r.delay);eq(n.t*m.hz,b.steps-1);
    if(f.how==='knock')eq(o.broken,on&&o.kind==='shatter');
    if(f.how==='throw'&&on){
      eq(arc.length,r.p.frames);close(distance(origin(o),r.p.land),0);eq(o.y,0);
    }
    eq(events.filter(v=>v.cue.thing).map(v=>[v.cue.what,v.cue.thing]),on?[[keys[f.how],f.code]]:[]);
    return {start,offer,record,arc};
  }
  return {s,n,c,b,o,body,step,wait,reach,act,events,commands,trace};
}

// Also serialized into Chromium. Compare the actual callbacks, not
// just a final pose. The body count is pre-input on a rules step.
export function sample(s,i){
  const b=s.body.state,n=s.night,o=s.body.makers[i],c=n.C.find(v=>v.id==='listener');
  return [b.steps,n.t,b.x,b.z,b.yaw,b.pitch,b.holding,b.offer,o.x,o.y,o.z,o.air,o.moved,o.broken,
    n.P.node,c.awake,c.node,c.mode,c.last,c.heardAt,c.ep?.player??null,
    s.sounds.filter(v=>v.thing||v.what==='steps'||v.what==='lure'||v.what==='hunt starts')];
}

export function calibrate(m,r){
  const t=player(m,r.f,1,true);t.reach(r);
  const a=t.act(r,true),loud=t.n.sounds.filter(v=>v.loud);
  eq(loud.length,1);eq(loud[0].r,r.f.radius);
  if(r.f.how!=='throw')eq(loud[0].node,r.f.node);
  assert(!t.c.awake);
  return {event:loud[0],time:t.n.t,command:digest(t.commands),trace:digest(t.trace),offer:a.offer};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const m=await lab(process.argv[2]),bad=[];
  for(const f of m.cases){
    try{
      const r=plan(m,f),cal=calibrate(m,r);
      console.log(name(f),r.p.k,r.metres.toFixed(2),cal.time,cal.event.node,r.delay,cal.offer);
    }catch(e){bad.push([name(f),e.message.slice(0,180),e.stack.split('\n').find(s=>s.includes(' at '))]);}
  }
  m.pkg.site.clean();
  console.log('cases',m.cases.length,'exceptions',bad.length,JSON.stringify(bad));
  if(bad.length)process.exitCode=1;
}
