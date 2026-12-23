// R602. Test a whole eye and each projected head separately. Read only
// restored, lossless stopped frames. No changes to the game or the images.
// node tools/lib/lintel-signal.mjs out/work/slat459 out/work/lintel460 crate
import assert from 'node:assert/strict';
import {Vector2, Vector3, Raycaster} from 'three';
import {camera} from './amphora-sight.mjs';
import {hash} from './listener-walk.mjs';
import {pair} from './lintel-check.mjs';
import {pixels} from './slat-check.mjs';
import {contrast} from './xr-booth-meter.mjs';
import {stockIntact} from './slat-live.mjs';

const eq=assert.deepStrictEqual;
const y=(b,k)=>2126*b[k]+7152*b[k+1]+722*b[k+2];
const unit=10000,round=x=>+x.toFixed(4);
const cast=new Raycaster(),uv=new Vector2(),target=new Vector3();
// Independently sum the most favourable 4-by-4 sample at *any* origin.
// No stride of four. The row sums always refer to the last four columns.
function blocks(d,n){
  const sums=new Float64Array(n);
  let best=0,standard=0,count=0,any=0,at;
  for(let v=0;v<n;v++){
    let sum=0;
    for(let u=0;u<n;u++){
      sums[u]+=d[v*n+u]-(v<4?0:d[(v-4)*n+u]);
      sum+=sums[u]-(u<4?0:sums[u-4]);
      if(u<3||v<3)continue;
      const a=Math.abs(sum);
      if(!at||a>best){best=a;at=[u-3,v-3];}
      if(a>12*16*unit)any++;
      if(u%4!==3||v%4!==3)continue;
      standard=Math.max(standard,a);count+=+(a>12*16*unit);
    }
  }
  return {best:round(best/16/unit),at,any,standard:round(standard/16/unit),count};
}
// Synthetic test of both alignment and the strict > 12 rule.
const probe=new Float64Array(64);
for(let j=2;j<6;j++)for(let i=1;i<5;i++)probe[j*8+i]=-12*unit;
eq(blocks(probe,8),{best:12,at:[1,2],any:0,standard:4.5,count:0});
probe[2*8+1]--;eq(blocks(probe,8).any,1);

function signal(r,n,e,runs,rgb){
  const [normal,missing,again]=rgb;assert(normal.equals(again));
  eq([normal.length,missing.length],[6*n*n,6*n*n]);
  const d=new Float64Array(n*n);
  for(let v=0;v<n;v++)for(let u=0;u<n;u++){
    const i=3*((2*v+e)*n+u);d[v*n+u]=y(normal,i)-y(missing,i);
  }
  const grid=blocks(d,n),cam=camera(r,e),h=r.hide;
  eq([r.head.yaw,r.head.pitch,r.head.roll,h.look,h.byBand,h.side,h.dim,h.soft.over],
    [0,0,0,0,true,null,.25,.04603961927873762]);
  eq([h.at,h.place],[[16.2,1.48,38.5],[16.2,1.48,39]]);
  const rec=()=>({n:0,sum:0,peak:0,above:0,strong:0}),bins=[rec(),rec(),rec()];
  let size=0,show=0,empty=0,sum=0,prev=-1,low=Infinity,high=-Infinity;
  for(const [i,len] of runs){
    assert(len>0&&i>prev&&i+len<=n*n);prev=i+len-1;
    for(let k=i;k<i+len;k++){
      const u=k%n,v=Math.floor(k/n),j=3*((2*v+e)*n+u);
      cast.setFromCamera(uv.set((u+.5)*2/n-1,1-(v+.5)*2/n),cam);
      const ray=cast.ray,dist=(h.at[2]-ray.origin.z)/ray.direction.z;
      assert(dist>0);ray.at(dist,target);
      const up=target.y-h.place[1],x=target.x-h.place[0];
      assert(up>=-h.under&&x>=-h.left&&x<=h.right);
      low=Math.min(low,up);high=Math.max(high,up);
      // This labels projected positions, NOT lines clear of wood.
      const b=bins[up<=h.over?0:up<h.over+h.soft.over?1:2],a=Math.abs(d[k]);
      b.n++;b.sum+=a;b.peak=Math.max(b.peak,a);b.above+=+(a>12*unit);
      b.strong+=+(Math.abs(normal[j]+normal[j+1]+normal[j+2]-missing[j]-missing[j+1]-missing[j+2])>9);
      show+=y(normal,j);empty+=y(missing,j);sum+=a;size++;
    }
  }
  assert(size&&Number.isFinite(high));
  return {grid,size,up:[round(1000*low),round(1000*high)],
    mean:[show,empty,sum].map(k=>round(k/unit/size)),
    clearEdgeBlack:bins.map(({n,sum,peak,above,strong})=>({n,strong,above,mean:n?round(sum/unit/n):null,peak:n?round(peak/unit):null}))};
}
const [old,current,mode,...more]=process.argv.slice(2);
eq(more,[]);assert(old&&current&&old!==current&&['crate','lean'].includes(mode));
const a=old+'-'+mode,b=current+'-'+mode,{base,trial,p}=pair(a,b,mode),rows=[];
for(const k of [10800,10815,10875]){
  const row={mode,step:k};
  for(const [dir,{v},key] of [[a,base,'before'],[b,trial,'after']]){
    const s=v.shots.find(s=>s.step===k),r=v.log[s.index];
    eq([p.eye,r.t,r.game.phase,r.torch.on,r.veil.cut,r.veil.dark,r.tabletState,r.player.hidden],
      [640,k/60-.25,'hidden',false,0,0,false,'H14']);
    eq(s.frames.map(f=>f.mask),[false,true,false]);
    const rgb=await pixels(dir,s,v.eye),g=contrast(rgb[0],rgb[1],v.eye);
    eq(s.head.length,2);
    row.t=r.t;row[key]=s.head.map((runs,e)=>{
      const v=signal(r,p.eye,e,runs,rgb);
      eq(v.grid.count,g[e].changed);
      return v;
    });
  }
  for(const e of [0,1]){
    const l=row.before[e],r=row.after[e];eq([l.size,l.up],[r.size,r.up]);
    assert(r.clearEdgeBlack[0].n>=l.clearEdgeBlack[0].n);
  }
  rows.push(row);console.log('Signal',JSON.stringify(row));
}
stockIntact();console.log('Light and opening',hash(rows));
