// R692. Two separate questions: did the wall signal reach both eyes,
// and did the tablet cover the creature? The diagnostic layers are
// stopped draws. Only 'live' is the player's original moving picture.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Color,Matrix4} from 'three';
import {hash,hz} from './listener-walk.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {readTablet} from './crossing-check.mjs';
import {checkAt} from './awning-route.mjs';
import {phone,difference} from './awning-eyes.mjs';
import {pair,warning} from './bellwire-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {green,last,look,windows,receiver} from './switchback-route.mjs';
const eq=assert.deepStrictEqual,n=640,eyes=[0,1];
const room=JSON.parse(readFileSync('data/rooms/staff.json')).own_things.find(t=>t.code==='J2');
const clearLine='Nothing broken right now.';
export function notifications(v){
  const refresh=windows.flatMap(([a,b])=>[a,b-1]),passes=[];
  eq(refresh,[5750,5809,16216,16275,17852,17911]);
  // readTablet also predicts the camera limiter from each individual
  // frame count. The X press itself is not proof an image was exposed.
  const notice=k=>k<checkAt?'Broken: Motion sensor (Armour hall)':k<green?phone:clearLine;
  const lcd=readTablet(v,windows,refresh,notice,passes,[16275,17911]);
  eq(lcd.strips.map(a=>a[3][1]),[phone,clearLine]);
  return {lcd,passes};
}

// Local +z is the outward surface of the actual unit box. Use the
// instance transform read back from the scene, not the centre of the
// monitor or the y coordinate of the handle. Sample only the central
// half of each dimension to stay away from the edges and nearby trim.
export function signal({s,r,b}){
  const k=s.step,id='J2 signal '+k,{matrix,rgb,j}=s.indicator;
  eq([room.face,room.tell],[[1,0],[42.162,1.12,2.2]]);
  assert(Number.isSafeInteger(j)&&j>=0);
  const [x,y,z]=room.tell;
  const expected=new Matrix4().makeRotationY(Math.PI/2).scale({x:.12,y:.05,z:.012}).setPosition(x+.006,y,z);
  eq(matrix.length,16);
  for(const [i,v] of expected.elements.entries())assert(Math.abs(matrix[i]-Math.fround(v))<1e-7,id+' matrix '+i);
  const colour=k>=green?'#30d060':r.t*2%1<.5?'#ff2a1a':'#400000';
  eq(r.signal,{code:'J2',colour,set:colour},id);
  eq(rgb,new Color(colour).toArray().map(Math.fround),id+' instance colour');
  const world=new Matrix4().fromArray(matrix).multiply(new Matrix4().makeTranslation(0,0,.5)).elements;
  const readings=eyes.map(e=>{
    const lens=s.draw.eyes[e];eq(lens.vp,[e*n,0,n,n]);
    const {inside,box:[l,t,u,d],worst}=plane(lens,{size:[1,1],world},n);
    assert(worst<1,id+' outside image '+e);
    let count=0,red=0,lit=0;
    const total=[0,0,0],centre=[Math.floor((l+u)/2),Math.floor((t+d)/2)];
    for(let y=Math.floor(t);y<d;y++)for(let x=Math.floor(l);x<u;x++){
      const uv=inside(x,y);if(!uv||uv.some(t=>t<.25||t>=.75))continue;
      const i=3*((2*y+e)*n+x),R=b.live[i],G=b.live[i+1],B=b.live[i+2];
      count++;total[0]+=R;total[1]+=G;total[2]+=B;
      if(R>100&&R>2*G&&B<80)red++;
      if(G>215&&G>2*R&&B>120)lit++;
    }
    assert(count>0,id+' no central samples');
    if(k>=green)eq([red,lit],[0,count],id+' green eye '+e);
    if(colour==='#ff2a1a')eq([red,lit],[count,0],id+' red eye '+e);
    if(colour==='#400000')eq(lit,0,id+' false green eye '+e);
    return {centre,count,red,lit,mean:total.map(x=>+(x/count).toFixed(2))};
  });
  return {k,j,colour,readings};
}

// A clear redraw omits the tablet AND the prompt. For a tablet-only
// measurement require the prompt to be absent in all four images.
// Count exact changes of membership, not just net changes of area.
const changed=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
export function overlap({s,r,b}){
  const id='tablet at '+s.step;
  eq([!!s.draw.board,r.tablet,s.draw.drawn,!!b.clearLamp,!!b.clear,!!b.noLamp],
    [false,true,true,true,true,true],id);
  return eyes.map(e=>{
    const count=(a,b)=>compareEye(a,b,n,e,s.lantern.head[e]);
    const up=count(b.live,b.noLamp),down=count(b.clear,b.clearLamp);
    let hidden=0,extra=0,both=0,repainted=0,tablet=0;
    for(let y=0;y<n;y++){
      for(let i=3*n*(2*y+e),end=i+3*n;i<end;i+=3){
        const a=changed(b.live,b.noLamp,i),c=changed(b.clear,b.clearLamp,i),t=changed(b.live,b.clear,i);
        if(t)tablet++;
        if(a&&c){both++;if(t||changed(b.noLamp,b.clearLamp,i))repainted++;}
        else if(a)extra++;else if(c)hidden++;
      }
    }
    eq([up.changed,down.changed,tablet],[both+extra,both+hidden,difference(b.live,b.clear,e).pixels],id);
    return {tablet,hidden,extra,repainted,up:up.changed,down:down.changed,head:up.headStrong,without:down.headStrong};
  });
}

export function eyesAt({v,observations},p){
  const {lcd,passes}=notifications(v),signals=[],screen=[];
  eq([v.eye,v.mode,observations.map(a=>a.s.step)],[n,p.mode,p.marks]);
  const views=observations.map(a=>{
    const {s,b}=a,k=s.step,q=pair(a,p,windows,green);
    eq([!!s.indicator,!!b.clearLamp],[receiver.includes(k),!!(q.lantern&&s.draw.drawn)]);
    if(s.indicator)signals.push(signal(a));
    if(b.clearLamp){
      const stats=overlap(a);
      eq(stats.map(x=>x.up),q.lantern.eyes.map(x=>x.changed));
      screen.push({k,stats});
    }
    return q;
  });
  eq(signals.map(x=>x.k),receiver);
  eq(new Set(signals.map(x=>x.j)).size,1);
  eq(screen.map(x=>x.k),[look+hz-1,look+hz,17926]);
  const dropping=views.filter(q=>q.alert&&q.k>=look+hz);
  eq(dropping.map(q=>q.k),[17912,17926]);
  for(const [i,q] of dropping.entries())for(const eye of q.alert){
    eq([eye.whole,eye.tilesWhole,eye.samples>0,eye.changed>0],[!i,!i,!i,!i]);
    assert(eye.buttons.some(Boolean),'tile bar vanished before the tablet at '+q.k);
  }
  const alerts=views.filter(q=>[16275,look+hz-1].includes(q.k));
  eq(alerts.map(q=>q.k),[16275,17911]);
  for(const q of alerts)for(const eye of q.alert){
    eq([eye.whole,eye.tilesWhole,eye.overlap,eye.buttons.filter(Boolean).length],[true,true,0,9]);
    assert(eye.lit>0);
  }
  const body=q=>q.lantern.eyes,reach=views.filter(q=>q.k===last);
  eq(reach.map(q=>q.age),[0,1,6,12,22,42,84,85]);
  eq(reach.filter(q=>q.cut).map(q=>q.age),[85]);
  const chase=views.filter(q=>q.phase==='night'&&q.mode==='chase'&&q.lantern);
  eq(chase.map(q=>q.k),[17911,17912,17926,17940]);
  const notice=warning(chase,reach,body);
  const compact=q=>[q.k,q.age,q.t,q.sees,q.fade,...body(q).map(x=>[x.changed,x.strong,
    x.projected,x.headStrong,x.aim.centre,x.aim.degrees,x.words?.gained??null])];
  return {lcd,passes,alerts:alerts.map(q=>[q.k,q.alert]),signals,screen,notice,
    chase:chase.map(compact),reach:reach.map(compact),views,trace:hash(views)};
}
