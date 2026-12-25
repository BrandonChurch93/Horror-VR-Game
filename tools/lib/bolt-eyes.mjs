// R693. The saved moving frame is the player's view. A redraw with a
// part omitted only measures its contribution to that same eye. Leave
// illumination alone. A bulb or a strong head-region pixel isn't a face.
import assert from 'node:assert/strict';
import {Matrix4} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {hash,hz} from './listener-walk.mjs';
import {difference} from './awning-eyes.mjs';
import {notifications as first,pair,warning} from './bellwire-eyes.mjs';
import {notifications as later,signal,overlap} from './switchback-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {point,close} from './crossing-play.mjs';
import {look} from './switchback-route.mjs';
import {from,door,cut,pass} from './bolt-route.mjs';
const eq=assert.deepStrictEqual,n=640,eyes=[0,1];
export const notifications=v=>v.mode==='dash'?first(v):later(v);
const changed=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];

// Compare the actual location, axes and dimensions of both render
// objects with an independent reconstruction of the hinged leaf.
export function hinge({s,r,b}){
  const {way:w}=XR,{cur:c}=r,id='H6 hinge '+s.step;
  const width=2*w.aside,px=door.ex+w.aside,pz=1,dy=1.05;
  const dz=c.d,dx=-Math.sqrt(width*width-dz*dz);
  const edge=[px+dx,dy,pz+dz],middle=[px+dx/2,dy,pz+dz/2];
  const y=Math.atan2(-dz,dx);
  const handle=new Matrix4().makeScale(w.bar.thick,w.bar.long,w.bar.thick).setPosition(...edge);
  const leaf=new Matrix4().makeRotationY(y).scale({x:width,y:w.leaf.tall,z:w.leaf.thick}).setPosition(...middle);
  eq([c.code,c.kind,c.open,s.hands,s.noEdge.length,s.noDoor.length],['H6','shut',true,2,16,16],id);
  for(const [a,t] of [[edge,r.bar],[middle,r.panel.at],[handle.elements,s.noEdge],[leaf.elements,s.noDoor]]){
    close(point(a,t),0,id+' transform',2e-8);
  }
  close(Math.abs(r.panel.turn),Math.abs(y*180/Math.PI),id+' angle',2e-8);
  close(r.panel.wide,width,id+' width');
  const parts=eyes.map(e=>['noEdge','noDoor','noHands'].map(k=>difference(b.live,b[k],e)));
  return {k:s.step,d:dz,centre:edge,pivot:[px,dy,pz],angle:r.panel.turn,parts};
}

// With each combination of shell in/out and creature in/out, count
// *which* pixels are affected. Equal totals don't imply equal masks.
export function aperture({s,r,b}){
  const id='H6 opening '+s.step;
  eq([r.game.phase,r.player.hidden,r.hide.on,r.hide.i,r.veil.dark,r.actors[1].mode,r.actors[1].sees],
    ['hidden','H6',true,5,0,'patrol',false],id);
  return eyes.map(e=>{
    const withHead=(a,z)=>compareEye(a,z,n,e,s.lantern.head[e]);
    const actual=withHead(b.live,b.noLamp),uncovered=withHead(b.through,b.throughLamp);
    const shell=difference(b.live,b.through,e);
    let kept=0,gained=0,lost=0,repainted=0;
    for(let row=0;row<n;row++)for(let j=3*n*(row*2+e),end=j+3*n;j<end;j+=3){
      const a=changed(b.live,b.noLamp,j),u=changed(b.through,b.throughLamp,j);
      if(a&&u){
        kept++;
        if(changed(b.live,b.through,j)||changed(b.noLamp,b.throughLamp,j))repainted++;
      }else if(u)gained++;
      else if(a)lost++;
    }
    eq([actual.changed,uncovered.changed,actual.projected],[kept+lost,kept+gained,uncovered.projected],id);
    assert(shell.pixels>0&&repainted<=kept,id);
    const compact=x=>[x.changed,x.strong,x.headStrong];
    return {actual:compact(actual),uncovered:compact(uncovered),shell:shell.pixels,kept,gained,lost,repainted};
  });
}

export function eyesAt({v,observations},p){
  const {lcd,passes}=notifications(v),signals=[],screen=[],doors=[],openings=[];
  const late=v.mode==='tablet';
  eq([v.eye,v.mode,p.openings,p.slots,observations.map(a=>a.s.step)],[n,p.mode,late?[]:pass,[],p.marks]);
  const views=observations.map(a=>{
    const {s,b}=a,k=s.step,h=p.hinges.includes(k),o=p.openings.includes(k);
    const clipped=late&&k===p.labels.leavePhone;
    const q=pair({...a,offscreenStripSubmitted:clipped},p,p.windows,from);
    if(clipped){
      eq(q.alert.length,2);
      for(const eye of q.alert)eq([eye.whole,eye.samples,eye.changed,eye.tilesWhole,
        eye.buttons.filter(Boolean).length],[false,0,0,true,9]);
    }
    eq([!!s.indicator,!!b.clearLamp,!!b.noDoor,!!b.noEdge,!!b.noHands,!!b.through,!!b.throughLamp],
      [p.receiver.includes(k),!!(q.lantern&&s.draw.drawn),h,h,h,o,o],p.mode+' layers '+k);
    if(s.indicator)signals.push(signal(a));
    if(h)doors.push(hinge(a));
    if(o){
      const stats=aperture(a);
      eq(stats.map(x=>x.actual),q.lantern.eyes.map(x=>[x.changed,x.strong,x.headStrong]));
      openings.push({k,t:q.t,stats});
    }
    if(b.clearLamp){
      const stats=overlap(a);
      eq(stats.map(x=>x.up),q.lantern.eyes.map(x=>x.changed));
      screen.push({k,stats});
    }
    return q;
  });
  eq(signals.map(x=>x.k),p.receiver);eq(new Set(signals.map(x=>x.j)).size,1);
  eq(doors.map(x=>x.k),p.hinges);eq(openings.map(x=>x.k),p.openings);
  const alerts=views.filter(q=>[16275,look+hz-1].includes(q.k)&&q.alert);
  eq(alerts.map(q=>q.k),late?[16275,17911]:[16275]);
  for(const q of alerts)for(const eye of q.alert){
    eq([eye.whole,eye.tilesWhole,eye.overlap,eye.buttons.filter(Boolean).length],[true,true,0,9]);
    assert(eye.lit>0);
  }
  eq(screen.map(a=>a.k),late?[17911,17912,17914]:[]);
  const body=q=>q.lantern.eyes,reach=views.filter(q=>q.phase==='caught');
  eq(reach.map(q=>q.k),late?Array(8).fill(cut):[]);
  eq(reach.map(q=>q.age),late?[0,1,6,12,22,42,84,85]:[]);
  eq(reach.filter(q=>q.cut).map(q=>q.age),late?[85]:[]);
  const live=views.filter(q=>q.phase==='night'&&q.lantern&&q.k>=from);
  const chase=live.filter(q=>q.mode==='chase'),patrol=live.filter(q=>q.hidden==='H6');
  const notice=late?warning(chase,reach,body):null;
  if(late)eq([chase[0].k,chase.at(-1).k,patrol.length],[17911,cut-1,0]);
  else eq([chase.length,patrol[0].k,patrol.at(-1).k],[0,p.opts.inside,p.last]);
  const compact=q=>[q.k,q.age,q.t,q.sees,q.fade,...body(q).map(x=>[x.changed,x.strong,
    x.projected,x.headStrong,x.aim.centre,x.aim.degrees,x.words?.gained??null])];
  return {lcd,passes,alerts:alerts.map(q=>[q.k,q.alert]),signals,doors,screen,openings,notice,
    chase:chase.map(compact),reach:reach.map(compact),patrol:patrol.map(compact),views,trace:hash(views)};
}
