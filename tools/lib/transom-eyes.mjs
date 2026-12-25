// The screen's contents, its actual pixels and the hunter's view of
// its light are three different observations. Don't infer one from another.
import assert from 'node:assert/strict';
import {Matrix4} from 'three';
import {hash} from './listener-walk.mjs';
import {close,point} from './crossing-play.mjs';
import {readTablet} from './crossing-check.mjs';
import {phone} from './awning-eyes.mjs';
import {pair} from './bellwire-eyes.mjs';
import {checkAt} from './awning-route.mjs';
import {watch,from} from './bolt-route.mjs';
import {fault} from './wick-exit.mjs';
import {contact,atDoor,free,out} from './transom-route.mjs';
import {compareSlat,guard} from './transom-slat.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual;
const clear='Nothing broken right now.',alarm='Broken: Window (Paintings)';
export function notifications(v,p){
  const pairs=p.windows,refresh=pairs.flatMap(([a,b])=>[a,b-1]),passes=[];
  const ends=pairs.slice(2).map(([,b])=>b-1);
  const notice=k=>k<checkAt?'Broken: Motion sensor (Armour hall)':k<from?phone:k<fault?clear:alarm;
  const lcd=readTablet(v,pairs,refresh,notice,passes,ends);
  eq(lcd.strips.map(([k,,,r])=>[k,r[1]]),p.caught?[[19861,clear]]:[[20161,clear],[30451,alarm]]);
  return {lcd,passes};
}
function handle(a,q){
  const {s,r}=a,b=XR.way.bar,id='edge '+s.step;
  const expected=new Matrix4().makeScale(b.thick,b.long,b.thick).setPosition(...r.inner);
  close(point(expected.elements,s.partPose),0,id+' world matrix',2e-7);
  eq([q.hand.part,r.cur.code,r.cur.mode,r.game.phase,r.player.hidden,r.veil.dark],
    ['noFlap','H6','out','hidden','H6',0],id);
  const perEye=q.hand.gloves.map((g,e)=>{
    const edge=q.hand.object[e],letters=q.hand.words?.[e];
    return [g.pixels,edge.pixels,letters?.pixels??null,q.whole?.[e]??null];
  });
  return [s.step,r.cur.d,r.cur.held,r.cur.spent,r.inner,perEye];
}
// A changed pixel in a creature omission is not a judgement about
// recognising a face. Keep the bulb projection separate as well.
export function eyes({v,observations},p,log=false){
  eq([v.mode,v.eye,observations.map(a=>a.s.step)],[p.mode,640,p.marks]);
  const {lcd,passes}=notifications(v,p),grip=[],alert=[],caught=[],images=[],dark=[],lamps=[];
  for(const a of observations){
    const {s,r,b}=a,k=s.step;
    const blankOnRelease=[19862,20162,30452].includes(k);
    const q=pair({...a,blankOnRelease},p,p.windows),light=q.lantern.eyes;
    eq(!!b.clearLamp,!!s.draw.drawn);
    images.push([k,q.age,q.live,q.lens]);
    const profile=light.map(x=>[x.changed,x.strong,x.headStrong,x.aim.centre,x.words?.gained??null]);
    lamps.push([k,q.age,q.phase,q.mode,profile]);
    if(q.hand)grip.push(handle(a,q));
    if(q.alert){
      if(!blankOnRelease)guard(a);
      const state=q.alert.map(e=>[e.whole,e.samples,e.changed,e.lit,e.overlap,e.tilesWhole,Math.min(...e.buttons)]);
      eq([r.game.tablet,r.player.hidden],[!blankOnRelease,'H6']);
      for(const [j,e] of q.alert.entries()){
        assert(e.whole&&e.tilesWhole&&e.buttons.every(n=>n>0));
        if(blankOnRelease){
          eq([e.samples,e.changed,e.lit,e.overlap],[[3332,3422][j],0,0,[1081,978][j]]);
        }else{
          eq(e.samples,[2367,2435][j]);
          assert(e.changed>0&&e.lit>0);
          eq(e.overlap,0,'words over the repair line '+k);
        }
      }
      alert.push([k,r.game.tablet,s.draw.strip[1],state]);
    }
    if(q.phase==='caught')caught.push([k,q.age,q.cut,profile]);
    if(!p.caught&&k>=30481){
      const mean=s.frames[0].gl.map(g=>g.mean);
      if(k<free){eq(mean,[0,0]);assert(!b.live.some(Boolean));}
      else if(k>=free+17)assert(mean.every(x=>x>0));
      dark.push([k,r.veil.cut,q.cover,mean]);
    }
    if(log)console.log('Eyes',JSON.stringify([k,q.age,q.cover,q.fade,q.cut,q.prompt,q.whole,profile,q.live]));
  }
  eq(grip.map(r=>r[0]),p.caught?[]:atDoor);
  eq(alert.map(r=>r[0]),p.caught?[19861,19862]:[20161,20162,30451,30452]);
  eq(caught.map(r=>r.slice(0,3)),p.caught?[0,...p.ages].map(t=>[contact,t,t===85]):[]);
  if(!p.caught)eq(dark.map(a=>a[0]),[30481,30489,30501,free-1,free,free+1,free+17,out]);
  const first=hash(images.filter(([k])=>k<=watch));
  const slit=compareSlat(v);
  if(log)console.log('Slit',v.mode,hash(slit),JSON.stringify(slit));
  const result={lcd,passes,first,trace:hash(images),grip,alert,dark,caught,lamps,slit};
  if(log)console.log('Screen and grip',JSON.stringify({lcd,passes,first,grip,alert,dark,caught}));
  return result;
}
