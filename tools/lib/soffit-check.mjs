// R778. Only controller samples go into the game. Discard the trial
// between processes. Example: node tools/lib/soffit-check.mjs left high under
// Also: miss, bevel, split. R777 locked controls: cast short last late loft.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,rules,nav,world} from './listener-walk.mjs';
import {room,source,load} from './soffit-room.mjs';
import {response} from './soffit-sweep.mjs';
import {watchFlight} from './soffit-flight.mjs';
import {plan,routes,start} from './clink-input.mjs';
import {test} from './clink-check.mjs';
import {hearing} from './clink-hearing.mjs';
import {play} from './matins-room.mjs';
const eq=assert.deepStrictEqual;
export const heights={high:routes.loft.vy,under:4.05,miss:3.98,bevel:4.14,split:3.985};
// The R777 observer checked a 30 cm neighbourhood, not the actual
// rule. A nav sample can be off-centre in its half-metre cell. Require
// the exact radius-zero node of nodeNear() and check every fine cell
// in the rectangle between it and the impact. No nearest-node fallback.
export function soundNode(node,x,z){
  const {nx,ny,res,NX,cell,cellnode}=nav,{X,Y,sight}=world;
  const i=Math.floor(x/cell),j=Math.floor(z/cell);
  assert(i>=0&&i<nx&&j>=0&&j<ny&&node>=0);
  eq(node,cellnode[j*nx+i]);
  const span=(a,b)=>[Math.floor(Math.min(a,b)/res),Math.floor(Math.max(a,b)/res)];
  const [l,r]=span(x,X[node]),[t,b]=span(z,Y[node]);
  for(let row=t;row<=b;row++)for(let col=l;col<=r;col++)eq(sight[row*NX+col],0);
}
async function observe(p){
  if(!['under','bevel'].includes(p.key))return hearing(p);
  // Keep the archived observer, the stock game and every other check
  // unchanged. Substitute only its approximate assertion on these two
  // routes. Check the unrounded queued throw, not the rounded event.
  const h=source('clink-hearing.mjs','401cf007fb7055d27be7bd77cd7b63581f0e448feb521ca3973088e06aad7cff');
  const old='assert(Math.hypot(nav.x[e.node]-th[0].x,nav.y[e.node]-th[0].y)<.3);';
  eq(h.text.split(old).length,2);
  const text=h.text.replace('function hearing(p){','function hearing(p,check){')
    .replace(old,'check(e.node,th[0].x,th[0].y);');
  const observer=await load({...h,text});
  eq(observer.hearing.length,2);
  return observer.hearing(p,soundNode);
}
// Hash of the entire R777 control, not just the outcome. The ordinary
// casts run on the trial. Only 'loft' deliberately runs on stock: this
// is the rejected path, kept so the old fault can still be reproduced.
export const pins={
  'left-cast':'52ebf804730ecf40a5fae8eb0b8f43557186d554d2040824969c1ef7a2e8b9f0',
  'left-short':'18996b1c6118b8963c1f8b9b380e0e84427baede684e35266e117eb6d9232f63',
  'left-last':'c8c657cbb476a866d9934f371e35489a162b80e29eb59d27beff6174f3d961ec',
  'left-late':'d5604d51a3d637bdcdfda3c2456cbf1bbbd4d9475d15323254e6729b8a961440',
  'left-loft':'7fb80c8ded3835a7a074af10b39c3f2fb71a012e9cb0c0b7b05fdf5db591f9b6',
  'right-cast':'bae407e17f64cab9435182951d1abe0238ecf525ff95c65abd8d83b7c0aabac6',
  'right-short':'b17f669f255d388c8258d1bf188fcbc29d3992fc4d46d883deed6e3cc0cd686a',
  'right-last':'86393dcdf6b8de005375df78a468eab3313a8edc7d7e68816a76fb87880bc0d6',
  'right-late':'47f0202b9de163ed07bb5f2d2a28117d5bad32fe7972a000125036ed9adaedca',
  'right-loft':'20fc9faf085b0cd0d70694223b0547355710f7772183569dd6aadd20db493d56'
};
export async function control(f,hand,key,see){
  const pin=pins[hand+'-'+key];assert(pin);
  const log=f.reset(),r=await test(key==='loft'?f.stock:f.trial,hand,key,see);
  eq(log.events,[]);eq(log.stepped.length,key==='loft'?0:r.air.steps);eq(hash(r),pin);
  if(key==='loft')eq(r.air.door.over[1],[41798,1032]);
  return {key,hand,sha:hash(r),change:f.change,stop:r.stop,finish:r.finish,release:r.air.release,
    floor:r.air.floor,crash:r.heard.impact?.k??null,ticks:log.stepped.length};
}
export function route(hand,key){
  assert(Object.hasOwn(heights,key));
  const p=plan(hand,key,{...routes.loft,vy:heights[key]}),old=plan(hand,'loft');
  eq([p.marks,p.rows.length],[old.marks,old.rows.length]);
  const {marks:m}=p;
  eq([m.grab,m.go,m.brake,m.release,m.hidden],[40972,41760,41775,41780,42226]);
  // Replacing just the throwing wrist's vertical coordinate by the
  // original must reproduce ALL the samples. That includes the head,
  // both sticks, both triggers, both grips and the later locker pull.
  const restored=p.rows.map((row,i)=>{
    const before=old.rows[i].left.pos;
    if(row.left.pos[1]===before[1])return row;
    return {...row,left:{...row.left,pos:[row.left.pos[0],before[1],row.left.pos[2]]}};
  });
  eq(hash(restored),old.commands);if(key==='high')eq(p.commands,old.commands);
  return p;
}
function verify(p,air,h,r){
  const {hand,key,marks:m}=p,E=air.impact;
  const contact=key!=='miss'&&!(key==='split'&&hand==='right');
  eq(!!E,contact);
  if(E){
    const n=E.normal;
    if(key==='high'){
      eq([E.k,E.wall,n[0]],[41797,'office_plaster#379',-1]);
      assert(E.bounce[0]<0&&E.end[0]<E.at[0]&&air.floor[1]<25.85);
    }else if(key==='bevel'){
      assert(n[0]<0&&n[1]<0&&E.bounce[1]<0);
    }else{
      eq(n[1],-1);assert(E.bounce[0]>0&&E.bounce[1]<0&&air.floor[1]>26.15);
      assert(E.wall.startsWith(key==='under'?'office_':'lobby_'));
    }
    assert(E.k<air.floor[0]&&E.k<h.impact.k);
  }else assert(air.floor[1]>26.15&&air.elevation.gapMM>0);
  eq([r.next,h.impact.k,h.entry.k,h.entry.heard,h.reach.fresh,h.contact?.hidden??null],
     ['a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8',
      Math.ceil(air.floor[0]/per)*per,m.hidden-1,true,!!h.contact,h.contact?21:null]);
  eq(h.reach.age,(h.reach.k-h.entry.k)/hz);eq(h.reach.age<=rules.listener.memory,!!h.contact);
  eq(r.events.filter(e=>e[0]>=start).map(e=>e.slice(0,2)),[
    [m.go+per,'hunt'],[h.impact.k,'thrown'],[h.entry.k,'hide'],
    h.contact?[h.contact.k,'caught']:[h.end,'giveup']]);
  if(key==='high')eq([h.impact.target,h.impact.k,h.reach.age,h.contact.k],[7504,41835,2,42345]);
}
export async function run(f,hand,key,see=()=>{}){
  const p=route(hand,key),history=f.reset(),a=watchFlight(p,f.shape,history),b=await observe(p);
  let raw;
  const r=await play(f.trial,p,ctx=>{a.watch(ctx);b.watch(ctx);see(ctx,history);},q=>{raw=q;});
  eq([hash(raw.steps),hash(raw.beats)],[r.body,r.rules]);
  const air=a.finish(),heard=b.finish(air,raw.beats,r),travel=f.checks.footwork(p,raw.steps);
  soundNode(heard.impact.node,air.floor[1],air.floor[3]);
  eq(travel.body,'f76e42b91e5fa909e04de3a9b2b8eabfe21225f622f22a0d6a8ea3d6d4ddd990');
  // Check the report against the independent rule observer. The
  // table belongs only to this isolated reader, never to game code.
  if(heard.contact)f.checks.caught[key]=heard.contact.k;
  else delete f.checks.caught[key];
  f.checks.outcome(p,r);
  verify(p,air,heard,r);
  return {key,hand,seed:19,stepHz:hz,change:f.change,response,geometry:f.shape.diagram,
    inputs:p.commands,pad:r.pad,stop:r.stop,frames:r.frames,finish:r.finish,report:r.report.line,
    replay:hash(r),next:r.next,rules:r.rules,travel,air,heard};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...keys]=process.argv.slice(2);
  assert(['left','right'].includes(hand)&&keys.length>=1&&keys.length<=2);
  const f=await room();
  for(const key of keys){
    const trial=Object.hasOwn(heights,key);
    const row=trial?await run(f,hand,key):await control(f,hand,key);
    console.log(trial?'Checked':'Reproduced',JSON.stringify(row));
  }
}
