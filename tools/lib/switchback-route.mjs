// R692. Play through the tent and face north as before. The only
// change on the way to the wall phone is how the guard takes corners.
// This module cannot see the night, its clock, or the pursuers.
import assert from 'node:assert/strict';
import {hash,hz,rules} from './listener-walk.mjs';
import {route as original,walk,handset,windows as earlier,contacts} from './bellwire-route.mjs';
import {trim,append} from './crossing-route.mjs';
const eq=assert.deepStrictEqual;
export const from=16501,count=538;
export const prefix='9321f43e6eb56ddaa8e01787f5130cda9c111c3d777d1f6d46291c620a717b2a';
export const saved=4*hz;

// Reuse the *durations* of the ten straight legs, not a list of
// positions to place the player at. The last turn centres the stick,
// which ends the sprint. No new click for the short walk to the hook.
export function strafe(){
  const old=original('now'),base=trim(old,from-hz,[from-hz]);
  eq(base.labels.clearTent,from-hz);
  const {send,finish,now}=append(base),route=[];
  send(hz,'northAisle',{stick:1});
  const start=finish();
  eq([start.rows.length,start.commands,start.labels.northAisle],[count,prefix,from]);
  for(const [i,leg] of old.opts.route.entries()){
    const {axis,sign,speed,label}=leg,n=leg.last-leg.start+1;
    const walk=label==='atPhone';
    eq(speed,walk?rules.player.walk:rules.player.run);
    if(walk)send(hz,'facePhone',{stick:-1});
    const axes=walk?[0,-1]:axis?[0,sign]:[sign,0];
    const start=now()+1;
    if(!i)send(1,'',{axes,click:true});
    send(n-Number(!i),label,{axes});
    route.push({...leg,start,last:now()});
  }
  eq(now(),old.labels.atPhone-saved);
  send(1,'haltPhone');
  return finish({mode:'strafe',route});
}

export function full(){
  const p=handset(strafe()),old=handset(walk('now'));
  const tail=a=>a.rows.slice(a.timeline.find(x=>x.label==='haltPhone').i);
  eq(tail(p),tail(old),'the complete gesture and both X presses must match');
  eq(old.labels.takePhone-p.labels.takePhone,saved);
  return {...p,mode:'strafe'};
}

// Same left hand, same X presses and same duration. In the second
// visit the player holds the right stick left while checking the LCD.
// A quarter turn is complete before the tablet starts to go down.
export const order=['strafe','look'];
export const last=contacts.now,green=17806,look=17852;
export const windows=[...earlier,[look,look+hz]];
export const receiver=[17512,17566,17567,17626,17686,17700,17746,17791,17805,green,17821,17851];
export function route(mode){
  assert(order.includes(mode));
  const p=full(),old=original('now'),{labels:l}=p;
  eq([l.receiver16,l.showResult,l.lowerResult,l.afterCall],[green,look,look+hz,last+1]);
  const marks=[...old.marks.filter(k=>k<from),from,l.byArch,l.byDais,l.byMammoth,16966,
    l.byCorridor,l.staffDoor,l.byTable,l.pastTable,17386,l.byPhone,l.facePhone,
    ...receiver,l.phoneList,l.lowerResult,17926,last-1,last];
  const q=trim(p,last,marks);
  eq([hash(q.rows.slice(0,count)),q.timeline[count-1].k],[prefix,from]);
  eq(q.timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
  eq(q.timeline.filter(t=>q.rows[t.i].left.buttons[4]).map(t=>t.k),windows.flat());
  let turn=0;
  for(const {i,k} of q.timeline)if(k>=look&&k<l.lowerResult){
    const row=structuredClone(q.rows[i]);
    assert(k-row.n>=look-1);eq(row.right.axes,[null,null,0,0]);
    if(mode==='look')row.right.axes[2]=-1;
    q.rows[i]=row;turn+=row.n;
  }
  eq(turn,hz);
  return {...q,mode,last,marks,windows,flap:old.flap,commands:hash(q.rows)};
}

// Packet boundaries can be split to photograph a moment. The actual
// input at every step up to contact in the old visit remains testable.
export function unpack(p,lo,hi){
  const a=[];
  for(const {i,k} of p.timeline){
    const {n,...buttons}=p.rows[i];
    for(let t=Math.max(k-n+1,lo);t<=Math.min(k,hi);t++)a.push(buttons);
  }
  eq(a.length,hi-lo+1);
  return a;
}
export function isolate(){
  const old=original('now'),a=route('strafe'),b=route('look');
  eq(a.timeline,b.timeline);
  eq(a.rows.slice(0,count),old.rows.slice(0,count));
  const gesture=unpack(old,old.labels.haltPhone,old.last);
  eq(unpack(a,a.labels.haltPhone,old.last-saved),gesture);
  const changed=[];
  for(const {i,k} of b.timeline){
    const row=structuredClone(b.rows[i]);
    if(k>=look&&k<look+hz){
      eq(row.right.axes[2],-1);changed.push([k,row.n]);row.right.axes[2]=0;
    }
    eq(row,a.rows[i],modeLabel(i));
  }
  eq(changed.reduce((s,[,n])=>s+n,0),hz);
  return {old:old.commands,shared:prefix,gesture:hash(gesture),ticks:gesture.length,changed};
}
const modeLabel=i=>'extra change during the turn at packet '+i;
