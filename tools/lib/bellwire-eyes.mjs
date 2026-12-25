// R691. Measure the player's moving picture. The stopped comparison
// removes only the meshes; leave the Lamplighter's illumination on.
// The lamp reading includes the bulb. It is NOT a face-only reading.
import assert from 'node:assert/strict';
import {hash,sha} from './listener-walk.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {stereo,strip,difference,phone} from './awning-eyes.mjs';
import {readTablet} from './crossing-check.mjs';
import {windows,contacts} from './bellwire-route.mjs';
import {checkAt} from './awning-route.mjs';

const eq=assert.deepStrictEqual,n=640,both=[0,1],round=x=>+x.toFixed(5);
const diff=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const brief=({changed,strong,projected,inside,headStrong,box})=>({changed,strong,projected,inside,headStrong,box});
export function notifications(v){
  const refresh=windows.flatMap(([a,b])=>[a,b-1]),passes=[];
  eq(refresh,[5750,5809,16216,16275]);
  const lcd=readTablet(v,windows,refresh,k=>k<checkAt?'Broken: Motion sensor (Armour hall)':phone,passes,[16275]);
  eq(lcd.strips[0][3][1],phone);
  return {lcd,passes};
}

// Compute the bearing against the actual two lenses. Depth distinguishes
// behind from ahead, not hidden by a wall from visible. The sign of x
// is in camera space; an object past a side edge can still be in front.
function direction({view:m,proj:p},at){
  assert(at.length===3&&at.every(Number.isFinite));
  const local=k=>at.reduce((v,x,i)=>v+m[k+i]*(x-m[12+i]),0);
  const x=local(0),y=local(4),z=local(8);
  const clip=i=>x*p[i]+y*p[i+4]+z*p[i+8]+p[i+12];
  const w=clip(3),nx=w>0?clip(0)/w:null,ny=w>0?clip(1)/w:null;
  return {depth:round(-z),degrees:round(Math.atan2(x,-z)*180/Math.PI),
    centre:w<=0?'behind':Math.abs(nx)>1?nx<0?'left':'right':Math.abs(ny)>1?ny<0?'below':'above':'inside'};
}

// A net zero change in the number of creature pixels can still conceal
// losses in one part of the picture. Compare the two masks pixel by pixel.
function prompt(b,e,before,absent,without,spans){
  if(!b.bare)return null;
  const after=compareEye(b.bare,without,n,e,spans);
  let gained=0,lost=0,repainted=0,total=0;
  for(let y=0;y<n;y++)for(let j=3*n*(2*y+e),end=j+3*n;j<end;j+=3){
    const a=diff(b.live,absent,j),c=diff(b.bare,without,j),d=diff(b.live,b.bare,j);
    if(d)total++;
    if(a&&c){if(d||diff(absent,without,j))repainted++;}
    else if(a)lost++;else if(c)gained++;
  }
  eq(after.changed-before.changed,gained-lost);
  return {total,gained,lost,repainted,changed:after.changed,strong:after.strong,head:after.headStrong};
}
export function pair(a,p,intervals,done=Infinity){
  const {s,r,b}=a,k=s.step,id=p.mode+' '+k+':'+(s.age??0);
  const q=stereo(a,p,intervals),counts=key=>both.map(e=>difference(b.live,b[key],e));
  const lamp=p.lantern!==null&&k>=p.lantern,part=p.flap.includes(k)?'noFlap':p.receiver.includes(k)?'noPhone':null;
  eq([s.draw.mode,s.frames[0].mode,!!s.lantern,!!b.noLamp,!!b.bareLamp,!!b.noGloves,!!s.partPose],
    ['moving','live',lamp,lamp,!!s.draw.board&&lamp,!!part,!!part],id);
  const statue=counts('pursuer');
  const figures=q.eyes.map(({seen,bare},e)=>{
    eq([seen.changed,seen.box],[statue[e].pixels,statue[e].box],id);
    const aim=direction(s.draw.eyes[e],s.drawnPose.head.slice(12,15));
    return {...brief(seen),aim,words:bare};
  });
  let lantern=null;
  if(lamp){
    const {light,bulb,feet,power,head,parts}=s.lantern;
    eq([light,r.figures[1].name,r.actors[1].id,head.length],[bulb,'lamp','lamp',2],id);
    assert(parts>0&&Number.isFinite(power)&&power>=0,id);
    const total=counts('noLamp');
    const eyes=both.map(e=>{
      const x=compareEye(b.live,b.noLamp,n,e,head[e]);
      eq([x.changed,x.box],[total[e].pixels,total[e].box],id);
      assert(x.headStrong<=x.inside&&x.inside<=x.projected&&x.strong<=x.changed,id);
      if(q.black||q.dark===1)eq(x.changed,0,id);
      const words=prompt(b,e,x,b.noLamp,b.bareLamp,head[e]);
      return {...brief(x),aim:direction(s.draw.eyes[e],bulb),base:direction(s.draw.eyes[e],feet),words};
    });
    lantern={power,eyes,empty:sha(b.noLamp),parts};
  }
  let hand=null;
  if(part){
    eq([s.hands,s.partPose.length,!!s.draw.board],[2,16,k<done],id);
    hand={part,at:s.partPose.slice(12,15),gloves:counts('noGloves'),object:counts(part),words:b.bare?counts('bare'):null};
    if(hand.words)for(const e of both)eq(hand.words[e].pixels,q.eyes[e].bare.total,id);
  }
  const alert=s.draw.drawn?both.map(e=>strip(a,e,p.compareLCD&&!r.game.tablet)):null;
  const who=p.mode==='now'||p.compareLCD?1:0;
  return {k,age:q.a,t:q.t,phase:q.phase,cover:q.cover,hidden:q.hidden,light:q.light,fade:q.dark,cut:q.black,
    room:r.player.room,pace:r.game.pace,mode:r.actors[who].mode,sees:r.actors[who].sees,
    prompt:q.prompt,whole:q.corners,alert,hand,statue:figures,lantern,live:q.live,removed:q.removed,lens:q.lens};
}

// A pursuer seeing the guard does not imply the guard sees a pursuer.
// Separate the projected reference point from the model and the words.
// A missing prompt comparison is not evidence of zero occlusion.
export function warning(live,reach,body){
  const last=live.at(-1),hunt=live.filter(q=>q.sees);
  eq(last.k+1,reach[0].k);
  return both.map(e=>{
    const x=body(last)[e],w=x.words;
    if(w)eq(w.changed,x.changed+w.gained-w.lost);
    const first=key=>reach.find(q=>body(q)[e][key]>0)?.age??null;
    return {step:last.k,reference:x.aim.centre,model:x.changed,withoutWords:w?.changed??null,
      newlyExposed:w?.gained??null,sightSamples:hunt.length,
      modelDuringSight:hunt.filter(q=>body(q)[e].changed>0).map(q=>q.k),
      atContact:body(reach[0])[e].changed,firstModel:first('changed'),firstStrong:first('strong'),
      firstHeadRegion:first('headStrong')};
  });
}

export function eyes({v,observations},p){
  const {lcd,passes}=notifications(v);
  eq([v.eye,v.mode,observations.map(a=>a.s.step)],[n,p.mode,p.marks]);
  const views=observations.map(a=>pair(a,p));
  const body=q=>p.mode==='now'?q.lantern?.eyes:q.statue;
  const lines=views.filter(q=>q.hand),flap=lines.filter(q=>q.hand.part==='noFlap');
  const receiver=lines.filter(q=>q.hand.part==='noPhone'),alerts=views.filter(q=>q.alert);
  eq(alerts.map(q=>q.k),[16275]);
  eq(flap.map(q=>q.k),p.flap);eq(receiver.map(q=>q.k),p.receiver);
  const catchViews=views.filter(q=>q.k===contacts[v.mode]);
  eq(catchViews.map(q=>q.age),[0,1,6,12,22,42,84,85]);
  eq(catchViews.filter(q=>q.cut).map(q=>q.age),[85]);
  const compact=q=>[q.k,q.age,q.t,q.sees,q.fade,...body(q).map(x=>[x.changed,x.strong,x.projected,
    x.headStrong,x.aim.centre,x.aim.degrees,x.words?.gained??null])];
  const live=views.filter(q=>q.phase==='night'&&q.mode==='chase'&&body(q));
  assert(live.length>0);
  const chase=live.map(compact),notice=warning(live,catchViews,body);
  const reach=catchViews.map(compact);
  const pass=views.filter(q=>q.phase==='night'&&q.statue.some(x=>x.changed))
    .map(q=>[q.k,q.t,...q.statue.map(x=>[x.changed,x.strong,x.headStrong])]);
  return {lcd,passes,alerts:alerts[0].alert,flap,receiver,pass,chase,reach,notice,views,trace:hash(views)};
}
