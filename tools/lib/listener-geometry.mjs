// Independent observer for QA 14. Use the graph, not the creature's dP
// or the simulator's sync(), nextHop(), nodeNear(), dist() or path cache.
import assert from 'node:assert/strict';
import {nav,world} from './listener-walk.mjs';

const {N,indptr:start,indices:to}=nav;
const pos=Array.from({length:N},(_,n)=>[Math.fround(nav.x[n]),Math.fround(nav.y[n])]);
const weight=Float32Array.from(nav.weights);
const lengths=new Float64Array(to.length);
for(let n=0;n<N;n++)for(let j=start[n];j<start[n+1];j++){
  const b=to[j];
  lengths[j]=Math.hypot(nav.x[n]-nav.x[b],nav.y[n]-nav.y[b]);
  assert(lengths[j]>0 && Math.abs(weight[j]-lengths[j])<.0001);
}
const memo=new Map();
// Queue relaxation in full precision. The game's grid uses a heap and
// walking distances in cm. Do not round intermediate paths to cm.
function row(n){
  if(memo.has(n))return memo.get(n);
  const cost=new Float64Array(N).fill(Infinity),waiting=new Uint8Array(N);
  cost[n]=0;
  const q=[n];
  for(let i=0;i<q.length;i++){
    const a=q[i];
    waiting[a]=0;
    for(let j=start[a];j<start[a+1];j++){
      const b=to[j],next=cost[a]+lengths[j];
      if(cost[b]<=next)continue;
      cost[b]=next;
      if(!waiting[b]){q.push(b);waiting[b]=1;}
    }
  }
  const cm=Uint16Array.from(cost,x=>Math.round(x*100));
  memo.set(n,cm);
  return cm;
}
export const metres=(a,b)=>row(a)[b]*.01;
export const near=(a,b,why='distance')=>{
  assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-6,why+': '+a+' vs '+b);
};

// A body or a landed object maps to the first visible ring of cells.
// Rank candidates by cell ring, range, then cell order on a tie. Do not
// use the observed node or hop to choose the answer.
export function cellAt(x,z){
  const {cell,cellnode,nx,ny,NX,res}=nav;
  const cx=Math.floor(x/cell),cz=Math.floor(z/cell),all=[];
  assert(cx>=0&&cz>=0&&cx<nx&&cz<ny);
  for(let j=Math.max(cz-3,0);j<=Math.min(ny-1,cz+3);j++){
    for(let i=Math.max(cx-3,0);i<=Math.min(nx-1,cx+3);i++){
      const n=cellnode[j*nx+i];
      if(n<0)continue;
      const dx=pos[n][0]-x,dz=pos[n][1]-z;
      all.push({n,dx,dz,sq:dx*dx+dz*dz,ring:Math.max(Math.abs(i-cx),Math.abs(j-cz))});
    }
  }
  all.sort((a,b)=>a.ring-b.ring||a.sq-b.sq);
  for(const {n,dx,dz} of all){
    const steps=Math.max(2,Math.ceil(Math.hypot(dx,dz)/res));
    let free=true;
    for(let k=1;k<steps&&free;k++){
      const i=Math.floor((x+dx*(k/steps))/res),j=Math.floor((z+dz*(k/steps))/res);
      if(world.sight[j*NX+i])free=false;
    }
    if(free)return n;
  }
  assert.fail('no visible cell at '+[x,z]);
}

export function guardAt(x,z,hide=-1){
  if(hide>=0){
    const n=nav.hides[hide].node;
    return [n,...pos[n],null];
  }
  const n=cellAt(x,z),[a,b]=pos[n];
  let best=(x-a)**2+(z-b)**2,hop=null;
  for(let j=start[n];j<start[n+1];j++){
    const m=to[j],[u,v]=pos[m],dx=u-a,dz=v-b;
    const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)));
    const sq=(x-a-t*dx)**2+(z-b-t*dz)**2;
    if(sq<best-1e-12){best=sq;hop=[m,weight[j],weight[j]*t];}
  }
  return [n,x,z,hop];
}

// The Listener has not advanced yet when it checks hearing. Its last
// tick's partial link meets THIS tick's player, not the previous one.
export function beast({node:n,goal,budget,at}){
  let hop=null;
  const [x,z]=pos[n];
  let a=x,b=z;
  if(goal!==null&&n!==goal&&budget>0){
    let best=Infinity;
    const remain=row(goal);
    for(let j=start[n];j<start[n+1];j++){
      const d=weight[j]+remain[to[j]]*.01;
      if(d<best){best=d;hop=[to[j],weight[j],Math.min(weight[j],budget)];}
    }
    const [m,length,t]=hop;
    a+=(pos[m][0]-x)*t/length;b+=(pos[m][1]-z)*t/length;
  }
  near(a,at[0],'creature x');near(b,at[1],'creature z');
  return [n,a,b,hop];
}

// The number 1.2 here is the balanced rules' reach in a hiding place.
// Ordinary hearing and contact both use a path no shorter than direct.
export const hiddenReach=1.2;
function ends([n,,,hop]){
  if(!hop)return [[n,0]];
  const [b,len,t]=hop;
  assert(t>=0 && t<=len && len>0);
  const j=to.indexOf(b,start[n]);
  assert(j>=start[n] && j<start[n+1]);
  near(len,weight[j],'link length');
  return [[n,t],[b,len-t]];
}
export function separation(c,p){
  const direct=Math.hypot(c[1]-p[1],c[2]-p[2]);
  const a=ends(c),b=ends(p);
  const shared=a.length===2 && b.length===2 && a.every(([k])=>b.some(([n])=>k===n));
  let path=shared?direct:Infinity;
  if(!shared)for(const [i,u] of a)for(const [j,v] of b)path=Math.min(path,u+v+metres(i,j));
  return {direct,path:Math.max(direct,path)};
}
