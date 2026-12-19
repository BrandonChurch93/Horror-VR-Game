// R464. A side or an apron can arrest a downward sweep. It cannot
// count as a level surface under a fragment. Check the actual lowest
// points, edges and faces in plan, independently of the flight solver.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {releaseLab,pair} from './throw-contact.mjs';
import {world,floors} from './throw-skin.mjs';
import {cases,key} from './throw-check.mjs';
import {throwLine} from './throw-line.mjs';
import {near,wrap,distance} from './xr-shelter-stick.mjs';
import {sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual,tol=.00001;
const turn=([x,z],[u,v],[a,b])=>(u-x)*(b-z)-(v-z)*(a-x);
const edges=p=>p.map((a,i)=>[a,p[(i+1)%p.length]]);
const side=(a,b,p)=>Math.sign(Math.abs(turn(a,b,p))<1e-11?0:turn(a,b,p));
function inside(p,tri){
  const signs=edges(tri).map(([a,b])=>side(a,b,p));
  return !signs.includes(1)||!signs.includes(-1);
}
function meet(bottom,top){
  if(bottom.some(p=>inside(p,top)))return true;
  if(bottom.length===1)return false;
  if(bottom.length===3&&Math.abs(turn(...bottom))>1e-11&&top.some(p=>inside(p,bottom)))return true;
  for(const [a,b] of edges(bottom))for(const [c,d] of edges(top)){
    if(side(a,b,c)*side(a,b,d)>0||side(c,d,a)*side(c,d,b)>0)continue;
    if([0,1].every(k=>Math.max(a[k],b[k])+1e-10>=Math.min(c[k],d[k])&&
      Math.max(c[k],d[k])+1e-10>=Math.min(a[k],b[k])))return true;
  }
  return false;
}
function under(part,at,room){
  // The authoring offset of a tilted piece is the same on a shelf and
  // on the ground. Compare its lowest points, not its projected rim.
  const low=part.bounds.min.y;
  const sole=part.faces.map(f=>f.points.filter(p=>p.y-low<1e-8)
    .map(p=>[at.x+p.x,at.z+p.z])).filter(a=>a.length);
  assert(sole.length);
  for(const f of room){
    if(f.normal.y<1-1e-10||!f.points.every(p=>Math.abs(p.y-at.y)<=tol))continue;
    const tri=f.points.map(p=>[p.x,p.z]);
    if(sole.some(b=>meet(b,tri)))return f.part+'#'+f.face;
  }
  return null;
}
function fixtures(){
  const t=[[0,0],[1,0],[0,1]];
  eq([[[.5,.5]],[[.51,.5]],[[-1,.2],[1.1,.2]],[[2,0],[4,0]],
    [[1,0],[2,0]],[[-3,-3],[6,-3],[-3,6]]].map(p=>meet(p,t)),[true,false,true,false,true,true]);
  const p=(x,y,z)=>({x,y,z}),at=p(0,.9,0);
  const part={bounds:{min:{y:.002}},faces:[{points:[p(.8,.002,.1),p(.1,.012,.1),p(.2,.012,.1)]}]};
  const face=(n,y,x)=>({part:'shelf',face:5,normal:{y:n},points:[p(0,y,0),p(x,y,0),p(0,y,1)]});
  eq([face(1,.9,1),face(1,.899,1),face(1,.9,.7),face(0,.9,1),face(-1,.9,1)].map(f=>under(part,at,[f])),
    ['shelf#5',null,null,null,null]);
  eq(under(part,p(0,0,0),[]),null);
  return 12;
}
function offset(lab,t,side){
  const r=lab.routes.get(t.code),{item,p}=r,alias=(t.method==='mouse'?'mouse':'xr')+'-'+t.kind;
  const yaw=wrap(item.paths[alias].yaw+side*Math.PI/72);
  const cmd=throwLine(lab.m,p,item.height,t.method,t.kind,yaw),routes=new Map(lab.routes);
  routes.set(t.code,{...r,item:{...item,paths:{...item.paths,[alias]:cmd}}});
  return {...lab,routes};
}
// Check height on every step up to, but not through, the impact. None
// of these fixed throws calls for a ceiling strike. A real one would
// need review, not an exemption for every early loss of vertical speed.
function height(a,hz,g){
  const {row:r,command:c}=a,{flight:f}=r;
  near(distance(r.velocity,c.v),0);
  const off=f.findIndex((v,i)=>i<f.length-1&&Math.abs(v[1]-c.path.samples[i][1])>1e-7);
  const last=f.at(-1)[1],before=f.at(-2)[1],step=c.path.samples[f.length-1][1];
  const floor=last<=before+1e-7&&last>=step-1e-7;
  const expected=c.from[1]+(c.v[1]-g/hz)/hz;
  near(expected,c.path.samples[0][1]);
  return {up:expected>c.from[1],launch:Math.abs(f[0][1]-expected)<1e-7,off,floor};
}
const [dir,sweep,fixed,nearby,out,mode,...extra]=process.argv.slice(2);
assert(!extra.length&&out&&['--make','--strict','--read'].includes(mode));
const lab=await releaseLab(dir);
try{
  const main=JSON.parse(read(fixed)),sides=JSON.parse(read(nearby)),control=read(sweep);
  eq(sha(control),'5f67e91001d2ff1816e7654aea3e37af18df253c8e9ee170ea4143707bdcf351');
  eq(main.identity,lab.identity);eq(sides.identity,lab.identity);eq(main.fixed,sha(control));
  eq([main.rows.length,sides.rows.length,sides.stepDegrees],[72,108,2.5]);
  const solids={},rooms=await world(lab,JSON.parse(control)),floor=await floors(lab,solids),rows=[];
  // Separate witness list for neighbouring rooms. It cannot change
  // the older, own-room sweep or manufacture a "changed clear" exemption.
  const outside={},sizes={},extra={},arrivals=[];
  for(const [k,a] of Object.entries(solids)){
    sizes[k]=a.length;
    if(rooms[k])eq(a.length,rooms[k].length,k);
  }
  for(const k of Object.keys(rooms))extra[k]=Object.keys(solids).filter(n=>n!==k).flatMap(n=>solids[n]);
  const levels=Object.fromEntries(Object.entries(rooms).map(([k,faces])=>[k,[...faces,...floor]]));
  let index=0;
  for(const [j,t] of cases.entries())for(const d of t.kind==='drop'?[0]:[0,-1,1]){
    const plan=d?offset(lab,t,d):lab,row=d?sides.rows[index++]:main.rows[j];
    const id=key(t),name=d?id+':'+d:id;
    let rest,base;
    const room=plan.routes.get(t.code).item.room;
    const diag={mode:'actual',actual:true,add:x=>{assert(!rest);rest=x.actual;},
      outside:[],nearby:box=>extra[room].filter(f=>box.intersectsBox(f.box)),
      footprint:(body,parts,pos,faces)=>{
        assert(!base&&faces===rooms[room]);base=[body,...parts].map(p=>under(p,pos,levels[room]));
      }};
    const {a,b,skin}=pair(plan,t,rooms,diag),{row:r}=a;
    eq(base.length,r.breaks?10:2);eq(rest.landed.length,base.length-1);
    eq([digest(a),digest(b)],d?row.pair:[row.active,row.quiet]);
    eq(digest(r.flight),d?row.motion:row.flight);eq(r.flight.at(-1),row.last);
    if(d){
      eq([row.plan.id,row.plan.side,row.plan.command,row.contact,row.rest],
        [id,d,digest(a.command),skin.proof,digest(rest)]);
    }else{eq(row.id,id);eq(digest(row.skin),digest(skin));}
    const v=height(a,lab.m.hz,lab.m.data.rules.hand.gravity);
    const y=row.last[1],bad=skin.hits>0||!v.launch||v.off>=0||!v.floor||base.includes(null)||rest.worst>tol;
    const item={name,y,breaks:r.breaks,base,gap:rest.worst,hits:skin.hits,air:r.flight.length,...v,bad};
    const reached=[...new Set(base.filter(q=>q?.includes('_floor#')).map(q=>q.split('_')[0]))];
    if(reached.some(k=>k!==room))arrivals.push({name,room,reached});
    if(diag.outside.length){
      outside[name]=diag.outside;
      console.log('Other room',name,diag.outside.length,JSON.stringify(diag.outside[0]));
    }
    rows.push(item);
    if((bad&&!skin.hits)||y>tol)console.log('Footing',JSON.stringify(item));
  }
  eq([rows.length,index,new Set(rows.map(q=>q.name)).size],[180,108,180]);
  const count=f=>rows.filter(f).length;
  const summary={cases:rows.length,breaks:count(q=>q.breaks),contacts:count(q=>q.hits),
    elevated:count(q=>q.y>tol),missingBase:count(q=>q.base.includes(null)),
    unsupported:count(q=>q.gap>tol),up:count(q=>q.up),lostLaunch:count(q=>!q.launch),
    changedHeight:count(q=>q.off>=0),badLanding:count(q=>!q.floor),rejected:count(q=>q.bad),
    bases:rows.reduce((n,r)=>n+r.base.length,0)};
  const report={identity:lab.identity,control:sha(control),fixed:sha(read(fixed)),nearby:sha(read(nearby)),
    floors:digest(floor.map(f=>[f.part,f.face,f.points])),examples:fixtures(),summary,rows};
  const bytes=Buffer.from(JSON.stringify(report)+'\n');
  if(mode==='--make')write(out,bytes,{flag:'wx'});
  assert(read(out).equals(bytes));console.log('Support and height',JSON.stringify(summary));
  console.log('Footing SHA-256',sha(bytes));
  const through={surfaces:sizes,otherFloors:arrivals.length,otherContacts:Object.keys(outside).length};
  console.log('Beyond the room',JSON.stringify(through));
  console.log('Crossing SHA-256',digest([sha(bytes),through,arrivals,outside]));
  if(mode==='--strict'&&(summary.rejected||through.otherContacts))process.exitCode=2;
}finally{await lab.close();}
