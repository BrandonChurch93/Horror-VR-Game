// R779. Title, night, throw, locker, ending, report, fresh Night 2.
// node tools/lib/jamb-toss.mjs left postN nearN
// node tools/lib/jamb-toss.mjs right stockS edgeS
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,rules,nav,world} from './listener-walk.mjs';
import {room,readModule,replace,costs} from './jamb-room.mjs';
import {reference} from './jamb-proof.mjs';
import {watchFlight} from './jamb-flight.mjs';
import {limits,response} from './jamb-contact.mjs';
import {load} from './soffit-room.mjs';
import {soundNode} from './soffit-check.mjs';
import {plan,routes,seed,start} from './clink-input.mjs';
import {play} from './matins-room.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual;
// Nominal swing in m/s. Do not transplant a launch point between
// hands: even their small differences can select different features.
export const angles=Object.freeze({
  high:0,clear:1,postN:-2.45,postS:2.45,nearN:-1.75,nearS:1.8,
  edgeN:-1.765,edgeS:1.815,twice:-2.25,bevel:2.25,
  stockN:-2.45,stockS:2.45,stockEdgeN:-1.765,stockEdgeS:1.815
});
export function route(hand,key){
  assert(Object.hasOwn(angles,key));
  const base=plan(hand,'loft');
  const p=plan(hand,key,{...routes.loft,vy:key==='high'?routes.loft.vy:3.4,vz:angles[key]});
  eq([p.marks,p.rows.length],[base.marks,base.rows.length]);
  const m=p.marks;
  eq([m.grab,m.go,m.brake,m.release,m.hidden],[40972,41760,41775,41780,42226]);
  // The tape is authored left-handed and swapped by play() only after
  // this comparison. Restore just two wrist axes and require a byte
  // match: no aim, head movement, trigger, footstep or grip changes.
  const restored=p.rows.map((row,i)=>{
    const [x]=row.left.pos,[,y,z]=base.rows[i].left.pos;
    return {...row,left:{...row.left,pos:[x,y,z]}};
  });
  eq(hash(restored),base.commands);
  eq(p.commands===base.commands,key==='high');
  return p;
}

// The older observer used a distance approximation. Check the actual
// unrounded landing and all grid squares inside its line to the node.
// If the fine grid permits a landing but there is no graph node in
// that half-metre cell, check the first accessible ring independently.
function receipt(index,x,z){
  const {cell,cellnode,nx,ny,res,NX}=nav,{X,Y,sight}=world;
  const cx=Math.floor(x/cell),cy=Math.floor(z/cell);
  if(cellnode[cy*nx+cx]>=0){
    soundNode(index,x,z);
    return {ring:0,x,z};
  }
  for(let ring=1;ring<=3;ring++){
    const options=[];
    for(let j=cy-ring;j<=cy+ring;j++)for(let i=cx-ring;i<=cx+ring;i++){
      if(i<0||i>=nx||j<0||j>=ny||Math.max(Math.abs(i-cx),Math.abs(j-cy))!==ring)continue;
      const n=cellnode[j*nx+i];
      if(n<0)continue;
      const dx=X[n]-x,dz=Y[n]-z,d=Math.hypot(dx,dz);
      const count=Math.max(2,Math.ceil(d/res));let free=true;
      for(let k=1;k<count;k++){
        const f=k/count;
        if(sight[Math.floor((z+dz*f)/res)*NX+Math.floor((x+dx*f)/res)])free=false;
      }
      if(free)options.push([n,d]);
    }
    if(options.length){
      options.sort((a,b)=>a[1]-b[1]);
      eq(index,options[0][0]);return {ring,x,z};
    }
  }
  assert.fail('no audible landing node');
}
export async function setup(){
  const f=await room();
  f.shape=await reference(f.stock.pool);
  const h=readModule('clink-hearing.mjs','401cf007fb7055d27be7bd77cd7b63581f0e448feb521ca3973088e06aad7cff');
  let text=replace(h.text,'function hearing(p){','function hearing(p,check){');
  text=replace(text,'assert(Math.hypot(nav.x[e.node]-th[0].x,nav.y[e.node]-th[0].y)<.3);',
    'check(e.node,th[0].x,th[0].y);');
  const observer=await load({...h,text});
  eq(observer.hearing.length,2);f.hearing=observer.hearing;
  return f;
}
function verify(p,air,h,r,stock){
  const {key,marks:m}=p;
  const [hit]=air.contacts;
  if(stock){
    eq(air.contacts,[]);assert(air.proof.failure,'stock comparison is not a penetration');
  }else{
    const clear=key==='clear'||key.startsWith('near');
    eq(!!hit,!clear);
    if(clear)assert(air.floor[1]>26.35);
    if(key.startsWith('near'))assert(air.proof.shifted.lo>0&&air.proof.shifted.hi<=5);
    if(key==='high'){
      eq([hit.k,hit.wall,hit.normal[0],h.impact.k,h.impact.target,h.contact.k],
        [41797,'office_plaster#379',-1,41835,7504,42345]);
    }
    if(key.startsWith('post')){
      eq(hit.normal[0],-1);assert(hit.bounce[0]<0&&air.floor[1]<25.65);
      assert(hit.wall.startsWith('office_'));
    }
    if(key.startsWith('edge')){
      eq(hit.normal[2],key==='edgeN'?1:-1);
      assert(hit.wall.startsWith('lobby_')&&hit.v[2]*hit.bounce[2]<0&&air.floor[1]>26.35);
    }
    if(hit){
      assert(air.contacts.every(e=>e.k<air.floor[0]&&e.k<h.impact.k));
      if(key.endsWith('N'))assert(hit.point[2]<37.5);
      if(key.endsWith('S'))assert(hit.point[2]>37.5);
    }
    eq(air.stop,null);
  }
  eq([h.impact.k,h.entry.k,h.entry.heard,h.reach.fresh,h.contact?.hidden??null],
     [Math.ceil(air.floor[0]/per)*per,m.hidden-1,true,!!h.contact,h.contact?21:null]);
  eq(h.reach.age,(h.reach.k-h.entry.k)/hz);eq(h.reach.age<=rules.listener.memory,!!h.contact);
  eq(r.events.filter(e=>e[0]>=start).map(e=>e.slice(0,2)),[
    [m.go+per,'hunt'],[h.impact.k,'thrown'],[h.entry.k,'hide'],
    h.contact?[h.contact.k,'caught']:[h.end,'giveup']]);
}
export async function run(f,hand,key,see=()=>{}){
  const stock=key.startsWith('stock'),p=route(hand,key),history=f.reset();
  let raw,landing;
  const a=watchFlight(p,f.shape,history,stock),b=f.hearing(p,(...args)=>{
    eq(landing,undefined);landing=receipt(...args);
  });
  const r=await play(stock?f.stock:f.trial,p,ctx=>{
    a.watch(ctx);b.watch(ctx);see(ctx,history);
  },q=>{raw=q;});
  eq([hash(raw.steps),hash(raw.beats)],[r.body,r.rules]);
  const air=a.finish(),heard=b.finish(air,raw.beats,r),travel=f.checks.footwork(p,raw.steps);
  eq([landing.x,landing.z].map(x=>+x.toFixed(6)),[air.floor[1],air.floor[3]]);
  eq(travel.body,'f76e42b91e5fa909e04de3a9b2b8eabfe21225f622f22a0d6a8ea3d6d4ddd990');
  // Only the independent reader sees this result. No branch is chosen
  // in the game or the tape based on a target catch time.
  if(heard.contact)f.checks.caught[key]=heard.contact.k;
  else delete f.checks.caught[key];
  // The R777 observer requests a view one second into hiding. An
  // earlier catch ends the night before that sample. Check every
  // single-step sample up to the last playable view instead. Never
  // count the first catch pose as an extra hidden frame.
  const {hidden,outlook}=p.marks;
  const last=Math.min(outlook,r.stop-1);
  if(last<outlook)eq([r.finish,heard.contact?.k],['caught',last]);
  const fade=hz*XR.dark.cut;
  assert(last-hidden+1>=fade);
  eq(r.hidden.filter(([k])=>k<=last).map(([k,d])=>[k,d]),
    Array.from({length:last-hidden+1},(_,j)=>[hidden+j,+Math.max(0,1-(j+1)/fade).toFixed(6)]));
  f.checks.outcome({...p,marks:{...p.marks,outlook:last}},r);
  verify(p,air,heard,r,stock);
  return {key,hand,stock,seed,stepHz:hz,change:f.change,code:f.code,response,limits,work:costs(history),
    geometry:f.shape.diagram,inputs:p.commands,pad:r.pad,stop:r.stop,frames:r.frames,finish:r.finish,
    report:r.report.line,replay:hash(r),next:r.next,rules:r.rules,travel,air,landing,heard};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...keys]=process.argv.slice(2);
  assert(['left','right'].includes(hand)&&keys.length>=1&&keys.length<=2);
  const f=await setup();
  for(const key of keys)console.log('Measured',JSON.stringify(await run(f,hand,key)));
}
