// R693. A player input sequence, not a second implementation of the
// night. Walk the entire route, including the last green picture.
import assert from 'node:assert/strict';
import {hz,per,hash,nav,rules} from './listener-walk.mjs';
import {route as prior,green,look} from './switchback-route.mjs';
import {append,trim} from './crossing-route.mjs';
import {shift} from './tree-xr-device.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual;
export const order=['dash','tablet'],from=green,count=591;
export const prefix='6aebaef9c0013c6094517beca603a10a1c878eabee24cd85543b4a1623f162e6';
export const door=nav.hides[5];
eq([door.code,door.ex,door.ey,door.kind,door.entry,door.node],['H6',49.2,1.45,'shut','noisy',170]);
const mix=(a,b,u)=>a.map((x,j)=>x+(b[j]-x)*u);
export const depths=[.04,.08,.12,.16,XR.way.pull-.001,XR.way.pull+.002];
const arrive=k=>1+Math.ceil(k/per)*per;
const turn=XR.turn.smooth*Math.PI/180/hz,stride=rules.player.run/hz;
eq([hz,per,XR.turn.smooth,XR.way.pull,rules.player.run],[60,15,90,.2,4]);
export function attempt(mode){
  assert(order.includes(mode));
  const late=mode==='tablet',a=prior('strafe'),off=late?look+hz:green;
  const base=trim(a,off,[]),i=base.rows.length;
  eq([hash(base.rows.slice(0,count)),base.timeline[count-1].k],[prefix,green]);
  eq([base.rows.at(-1).left.buttons[1],base.rows.at(-1).left.buttons[4]],[+!late,+late]);
  // Release on a new sample. Never edit the last frame of the repair,
  // or the X press that puts the tablet away.
  const q=structuredClone(base.rows.at(-1));q.n=1;q.left.buttons.fill(0);
  base.rows.push(q);base.timeline.push({i,k:off+1,label:'letFree'});base.labels.letFree=off+1;
  const {send,finish,now}=append(base),low=a.rows[a.timeline.find(t=>t.label==='phoneDown').i].left.pos;
  // Turn right a quarter turn at full stick. Compensate with the left
  // stick every 15 steps, aiming east at the midpoint of each arc.
  let dx=door.ex-base.opts.pos[0],dz=door.ey-base.opts.pos[1];
  for(let j=0;j<4;j++){
    const mid=Math.PI/2-turn*(j*per+(per+1)/2),axes=[Math.cos(mid),Math.sin(mid)];
    assert(axes.every(v=>v>XR.stick.dead));
    for(let n=1;n<=per;n++)dx-=stride*Math.cos(turn*(n-(per+1)/2));
    for(let m=0;m<per;m+=5){
      const u=Math.min(1,(j*per+m+5)/(2*per));
      const pose={axes,stick:1,pitch:late?0:-24*(1-u),pos:mix(q.left.pos,low,u)};
      const click=!j&&!m;
      if(click)send(1,'leavePhone',{...pose,click});
      send(5-Number(click),m===10?'arcEast'+j:'',pose);
    }
  }
  const len=Math.hypot(dx,dz),n=Math.round(len/stride),axes=[dx/len,dz/len];
  assert(axes.every(v=>Math.abs(v)>XR.stick.dead));
  // Account for the controller's *grip* offset, the hinge and the
  // integral number of running steps. The first squeeze must not
  // pull the door. Straddle the threshold without moving the body.
  const [x,z]=[door.ex-dx+n*stride*axes[0],door.ey-dz+n*stride*axes[1]];
  const offset=shift('left'),width=2*XR.way.aside;
  const at=d=>[door.ex+XR.way.aside-Math.sqrt(width**2-d**2)-x,1.05,1+d-z].map((v,j)=>v-offset[j]);
  const hand=at(0);
  // Reach on the final strides; centre the stick for the squeeze.
  send(n-10,'turnIn',{axes});
  for(let j=1;j<=5;j++)send(2,j===5?'atLocker':'',{axes,pos:mix(low,hand,j/5),pitch:-33*j/5});
  send(1,'gripH6',{grab:true,pos:hand,pitch:-33});
  for(const [j,d] of depths.entries())send(1,'pullH6_'+(j+1),{grab:true,pos:at(d),pitch:-33});
  const request=now(),receive=arrive(request),inside=receive+Math.ceil(rules.player.hideEnter/rules.dt)*per;
  const full=at(depths.at(-1));
  send(receive-now(),'waitH6',{pos:full,pitch:-33});
  for(let j=1;j<=5;j++)send(4,j===5?'restH6':'',{pos:mix(full,low,j/5),pitch:-33*(1-j/5)});
  send(inside-now()-1,'lastEntry',{pos:low});send(1,'inH6',{pos:low});
  send(30*hz,'holdDark',{pos:low});
  return {...finish({off,request,receive,inside,stand:[x,z]}),mode,third:'H6',windows:a.windows.slice(0,late?3:2)};
}

// Only the rules rehearsal sets the sample boundaries. A capture
// that actually ends at any other step must fail, not slide to fit.
export const common=[16275,16336,16337,16355,16356,16411,16913,17567,17805,green];
export const cut=18046,watch=19801;
export const pass=[18151,18166,18226,19321,19381,19411];
export function route(mode){
  const p=attempt(mode),late=mode==='tablet',last=late?cut:watch;
  const {atLocker:stop,gripH6:take,pullH6_5:short,pullH6_6:open,waitH6:start,inH6:inside}=p.labels;
  eq([stop,take,short,open,start,inside],late?[18010,18011,18016,18017,18031,18106]:[17904,17905,17910,17911,17926,18001]);
  const hinges=[stop,take,take+3,short,open];
  const marks=[...common,...late?[17911,17912,17914,17943,17973,18000]:[17808,17837,17867,17894],
    ...hinges,start,...late?[cut-1,cut]:[inside-1,inside,18019,18046,18091,18136,...pass.slice(0,3),
      18271,18361,18601,19201,19321,19381,19396,19411,19456,19681,watch]];
  const tape=trim(p,last,marks);
  eq([hash(tape.rows.slice(0,count)),tape.timeline[count-1].k],[prefix,green]);
  eq(tape.timeline.filter(t=>tape.rows[t.i].left.buttons[4]).map(t=>t.k),p.windows.flat());
  return {...tape,last,hinges,marks,caught:late,slots:late?[]:pass};
}
export function isolate(){
  const a=route('dash'),b=route('tablet'),old=prior('strafe');
  eq(a.rows.slice(0,count),old.rows.slice(0,count));
  eq(b.rows.slice(0,603),old.rows.slice(0,603));
  const moves=p=>p.timeline.filter(t=>t.k>=p.labels.leavePhone&&t.k<=p.opts.request).map(({i})=>p.rows[i]);
  const controls=p=>moves(p).map(({n,left,right})=>[n,left.axes,left.buttons,right]);
  eq(controls(a),controls(b));
  eq(moves(a).slice(-9),moves(b).slice(-9));
  const delay=b.labels.leavePhone-a.labels.leavePhone;
  eq(delay,106);
  return {shared:prefix,late:hash(b.rows.slice(0,603)),both:hash(controls(a)),delay};
}
