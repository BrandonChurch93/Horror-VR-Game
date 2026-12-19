// Lead 967. Compare a defect as a SET of native sample positions. An
// equal number of clipped samples elsewhere is not an improvement. The
// actor is free to move; the input, cameras, loss and timings are not.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inspectBuild,recessed,clearance} from './comfort-release.mjs';
import {digest,sha} from './locker-night.mjs';
import {readVisit} from './lamp-clear-read.mjs';
import {hit} from './lamp-jaw-route.mjs';

const eq=assert.deepEqual;
export const keys=['duck','desktop','stereo'];
export function releases(old,next){
  const a=inspectBuild(old),b=next?inspectBuild(next):null;
  eq(a.summary.game,recessed.game);
  if(b){
    const {git}=b.site;
    eq(b.summary.game,clearance.game);
    eq(git('rev-parse','HEAD^^'),a.summary.game);
    eq(git('diff','--name-only','HEAD^','HEAD'),'src/creatures/standins.js');
    eq(git('diff','--name-only','HEAD^^','HEAD','--','data','src','public','pipeline',
      'config','package.json','package-lock.json','index.html','vite.config.js'),'src/creatures/standins.js');
  }
  return {a,b};
}

// Only for DIFFERENT callback schedules on the two flat tiers. Additional
// draws change the order in which fractions of a step are accumulated.
// Compare the unrounded values, allowing 1e-13 for the fraction and
// 1e-14 for the resulting pose. All other fields and the lost positions
// must match exactly. Before/after on the same tier stays exact throughout.
function acrossTiers(x,y,path=''){
  if(Object.is(x,y))return;
  if(typeof x==='number'&&typeof y==='number'){
    const e=path==='.clock.alpha'?1e-13:path.startsWith('.pose.')?1e-14:0;
    assert(Math.abs(x-y)<=e,path+': '+x+' != '+y);
    return;
  }
  if(!x||!y||typeof x!=='object'||typeof y!=='object')return eq(x,y,path);
  eq(Array.isArray(x),Array.isArray(y),path);eq(Object.keys(x),Object.keys(y),path);
  for(const k of Object.keys(x))acrossTiers(x[k],y[k],path+'.'+k);
}
export async function readSet(pkg,duck,shelf,list=keys){
  const visits={};
  assert(list[0]==='duck');
  for(const key of list){
    const v=await readVisit(pkg,key==='duck'?duck:shelf,key,visits.duck?.r);
    const {info:i}=v;
    console.log('Crouch',key,i.game,i.archive,i.path,i.requests,'replies',i.result);
    console.log('Near losses',key,JSON.stringify(i.masks.map(m=>[m.k,m.eye,m.lost])));
    if(i.approach.length)console.log('Before the catch',key,JSON.stringify(i.approach.map(
      m=>[m.k,m.eye,m.draws,m.clipped,m.lost,m.surface.projected,m.surface.front])));
    console.log('Head in front',key,JSON.stringify(i.masks.map(m=>[m.k,m.eye,m.surface.front])));
    console.log('Closest sampled head',key,Math.min(...i.records.filter(v=>v[0]>=0).map(v=>v[4])));
    console.log('Cue requests',JSON.stringify(i.cue));
    if(i.witness)console.log('At 452,16',key,JSON.stringify(i.witness));
    if(key==='desktop'){
      const {r:flat}=visits.duck;
      for(const f of flat.frames){
        const same=v.r.frames.find(x=>x.offset===f.offset);
        // The desktop shot at impact has more screen samples than the
        // original duck record. Its game pose and projection must match.
        const strip=({pose,...clock})=>({clock,pose:pose&&{...pose,
          lenses:pose.lenses.map(({viewport,draws,...lens})=>lens)}});
        acrossTiers(strip(f),strip(same));
      }
      assert(v.mask.equals(visits.duck.mask));
    }
    visits[key]=v;
  }
  pkg.site.clean();
  return visits;
}
function transition(visit){
  const {frames}=visit.r;
  const f=k=>frames.find(v=>v.offset===k)?.pose;
  const at=k=>{
    const t=f(k);
    if(!t)return null;
    const mid=[12,13,14].map(i=>t.lenses.reduce((v,l)=>v+l.camera[i],0)/t.lenses.length);
    const root=t.transforms[0].slice(0,3),head=t.head.slice();
    return {k,mid,root,head,ground:Math.hypot(root[0]-mid[0],root[2]-mid[2])};
  };
  const prev=at(-1),first=at(0);
  const dist=(a,b)=>Math.hypot(...a.map((u,j)=>u-b[j]));
  const delta=prev?Object.fromEntries(['mid','root','head'].map(k=>[k,dist(prev[k],first[k])])):null;
  const ground=[0,1,2,3,4,5,6].map(k=>at(k)?.ground??null);
  return {prev,first,delta,ground};
}
function beforeAfter(a,b){
  const i=a.info,j=b.info,{key}=i;
  for(const k of ['key','model','path','cue','result','cut','steps','approach'])eq(i[k],j[k],key+' '+k);
  for(const k of ['version','card'])eq(a.r.identity[k],b.r.identity[k]);
  for(const k of ['query','size','input','entry','p','device','end','parts'])eq(a.r[k],b.r[k],k);
  const changed=[];
  for(const [n,f] of a.r.frames.entries()){
    const g=b.r.frames[n];
    eq(g.offset,f.offset);
    if(!f.pose)continue;
    eq(f.pose.lenses.length,g.pose.lenses.length);
    for(const [m,c] of f.pose.lenses.entries()){
      const other=g.pose.lenses[m];
      for(const name of ['view','camera','near','viewport'])eq(c[name],other[name]);
    }
    if(digest(f.pose)!==digest(g.pose))changed.push(f.offset);
    if(f.offset<0||f.offset>=6)eq(f.pose,g.pose,'changed approach or finished retreat at '+f.offset);
    eq(f.pose.transforms[0].slice(7),g.pose.transforms[0].slice(7));
    eq(f.pose.spill,g.pose.spill);
  }
  const match=[];
  for(const [k,rgb] of a.pictures){
    const same=b.pictures.get(k).equals(rgb);
    if(k>=hit)assert(same,'changed impact or blackout');
    match.push([k,same]);
  }
  eq(i.masks.map(m=>[m.k,m.eye,m.dimensions]),j.masks.map(m=>[m.k,m.eye,m.dimensions]));
  // A ray with nothing in front of it cannot lose a surface. Guard
  // against passing by dropping the head entirely (as happens at -1).
  // Each eye must see the head in its OWN depth test at every checked
  // catch sample, not just at the full-size picture or in the eye pair.
  eq(changed,[0,1,2,3]);
  if(key==='stereo'){
    eq(i.masks.filter(m=>m.lost).map(m=>[m.k,m.eye,m.lost]),[
      [0,0,102161],[0,1,65224],[1,0,91534],[1,1,57297],
      [2,0,35681],[2,1,17235],[3,0,59592],[3,1,305473]
    ]);
  }
  for(const m of j.approach.filter(t=>t.k===-1)){
    eq(m.surface,{projected:0,front:0});
    eq(m.clipped,221);
  }
  const draws=j.records.filter(([k])=>k>=0);
  for(const [k,eye,,,depth,behind,submitted] of draws){
    eq([behind,submitted],[0,1],'head at '+[key,k,eye]);
    assert(depth>=.05,'head behind the drawing plane at '+[key,k,eye]);
  }
  eq(j.masks.map(m=>[m.k,m.eye]),draws.filter(([k])=>k<=12||k===hit).map(r=>r.slice(0,2)));
  for(const m of j.masks){
    eq(m.lost,0,'near clipping at '+[key,m.k,m.eye]);
    eq(m.extent,null);eq(m.counts,{});eq(m.sha,sha(Buffer.alloc(m.dimensions[0]*m.dimensions[1])));
    assert(m.surface.front>0&&m.surface.front<=m.surface.projected,
      'no exposed head at '+[key,m.k,m.eye]);
  }
  let positions=null;
  if(key!=='stereo'){
    assert(changed.includes(2));eq(match[0],[2,false]);
    const old=a.pictures.get(2),now=b.pictures.get(2),width=a.r.size.width;
    const v={old:0,stillLost:0,newLoss:0,changed:0,over9:0,front:{}};
    eq(a.mask.length,b.mask.length);
    for(let n=0;n<a.mask.length;n++){
      if(!a.mask[n]){v.newLoss+=b.mask[n];continue;}
      v.old++;v.stillLost+=b.mask[n];
      const [front,shown,clipped]=b.owners(n%width,Math.floor(n/width));
      eq(front,shown);eq(clipped,false);
      v.front[shown]=(v.front[shown]??0)+1;
      let delta=0;
      for(let ch=0;ch<3;ch++)delta+=Math.abs(old[3*n+ch]-now[3*n+ch]);
      if(delta)v.changed++;if(delta>9)v.over9++;
    }
    positions=v;
    eq([v.old,v.stillLost,v.newLoss],[24202,0,0]);
    assert(v.over9>0&&v.over9<=v.changed&&v.changed<=v.old);
    assert(j.witness.first?.name==='head'&&j.witness.first.depth>=.05);
    eq(j.witness.first,j.witness.after);
  }
  const earlier=transition(a),later=transition(b);
  eq(earlier.prev,later.prev);eq(earlier.delta?.mid,later.delta?.mid);
  const shift=later.first.ground-earlier.first.ground;
  assert(shift>0);
  console.log('At handoff',key,JSON.stringify({shift,old:earlier.delta,now:later.delta,ground:later.ground}));
  console.log('Comparison',key,'changed poses',changed.join(','),'native pictures equal',
    JSON.stringify(match),'rechecked area',JSON.stringify(positions));
  return {key,before:i,after:j,changed,match,positions,earlier,later,shift};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [mode,old,duck,shelf,...rest]=process.argv.slice(2);
  const only=mode==='control',list=only?['duck',...rest]:keys;
  const [next,duckNew,shelfNew,file]=only?[]:rest;
  for(const p of [old,duck,shelf,...(only?[]:rest)])eq(dirname(resolve(p)),resolve('out/work'));
  const {a,b}=releases(old,next);
  const left=await readSet(a,duck,shelf,list);
  if(only){
    console.log('CONTROL ONLY',digest(Object.values(left).map(v=>v.info)));
  }else{
    assert(['write','read'].includes(mode)&&rest.length===4);
    const right=await readSet(b,duckNew,shelfNew);
    const results=keys.map(key=>beforeAfter(left[key],right[key]));
    const data=Buffer.from(JSON.stringify(results,null,2)+'\n');
    if(mode==='write')write(file,data,{flag:'wx'});
    assert(read(file).equals(data));
    console.log('CROUCH CHECKED',sha(data));
  }
}
