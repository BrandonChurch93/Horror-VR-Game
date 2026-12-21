// R512. Independently check the proposed H17 sight line and exit text
// against the original walker. No drawing, modified poses or game edits.
// node tools/lib/amphora-layout.mjs R507_EARLY WALK
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Raycaster,Vector2,Vector3} from 'three';
import {hash} from './listener-walk.mjs';
import {prior} from './sarcophagus-check.mjs';
import {inspect} from './amphora-check.mjs';
import {camera} from './amphora-sight.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual;
export async function layout(dir,ref){
  const {v,proof}=await inspect(dir,ref);
  const chosen=v.shots.filter(t=>v.log[t.index].game.phase==='hidden');
  eq([v.mode,v.eye,chosen.length],['slow',320,23]);
  const r=v.log[chosen[0].index],{hide,head,board}=r;
  const [cx,cy,cz]=hide.at,low=cy-hide.under,high=cy+hide.over;
  const gap=XR.words.inSpot.gap,hh=board.high/2,hw=board.wide/2;
  eq([hide.i,hide.look,board.wall,board.z,board.yaw],[16,0,'front',cz,0]);
  assert(Math.abs(low-hide.soft.under-gap-hh-board.y)<1e-6);
  const cams=pose=>[0,1].map(i=>camera({head:pose},i));
  const eyes=cams(head),pt=new Vector3(),uv=new Vector2(),cast=new Raycaster();
  function whole(x,y,views=eyes){
    for(const c of views)for(const u of [-hw,hw])for(const t of [-hh,hh]){
      pt.set(x+u,y+t,cz).project(c);
      if(Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(pt.z))>1)return false;
    }
    return true;
  }
  const rows=[];
  for(const s of chosen){
    const q=v.log[s.index];
    eq([q.head,q.hide,q.board,q.player.hidden],[head,hide,board,'H17']);
    const samples=s.head.map((runs,i)=>{
      let n=0,min=Infinity,max=-Infinity,overlap=0,black=0;
      for(const [start,length] of runs)for(let k=start;k<start+length;k++){
        uv.set(2*(k%v.eye+.5)/v.eye-1,1-2*(Math.floor(k/v.eye)+.5)/v.eye);
        cast.setFromCamera(uv,eyes[i]);
        const {ray}=cast,dist=(cz-ray.origin.z)/ray.direction.z;
        assert(dist>0);
        const {x,y}=ray.at(dist,pt);
        // Otherwise merely dropping the lower edge would not suffice.
        assert(x>=cx-hide.left&&x<=cx+hide.right&&y<=high);
        if(Math.abs(x-board.x)<=hw&&Math.abs(y-board.y)<=hh)overlap++;
        if(y<=low-hide.soft.under)black++;
        n++;min=Math.min(min,y);max=Math.max(max,y);
      }
      return {n,min:n?min:null,max:n?max:null,overlap,black};
    });
    rows.push({step:s.step,samples});
  }
  const sites=rows.flatMap(t=>t.samples).filter(t=>t.n),poses=rows.filter(t=>t.samples.some(x=>x.n));
  const minimum=Math.min(...sites.map(s=>s.min));
  const worst=rows.filter(t=>t.samples.some(x=>x.black));
  eq(worst.map(t=>t.step),[12185]);
  const peak=worst[0].samples.map(x=>[x.n,x.black,x.overlap]);
  eq(peak,[[1855,1855,191],[1847,1847,194]]);
  const clear=d=>poses.filter(t=>t.samples.every(s=>!s.n||s.min>=low-d/1000)).length;
  const steps=Array.from({length:401},(_,i)=>i);
  const drop=steps.find(n=>n%5===0&&clear(n)===poses.length);
  const keep=steps.filter(n=>whole(board.x,board.y-n/1000)).at(-1);
  assert(keep<drop&&low-drop/1000-gap-hide.soft.under-hh*2<minimum);
  // Only at the full drop: all sampled head sites are already clear.
  // The candidate boards must be wholly outside the clear and soft bands.
  const limit=high+hide.soft.over+gap+hh;
  let above=0,below=0,ymin=Infinity;
  for(let i=0;cx-hide.left+i*.005<=cx+hide.right;i++){
    const x=cx-hide.left+i*.005;
    for(let j=0;j<240;j++){
      const y=.9+j*.005,under=y<=board.y-drop/1000;
      if(!under&&y<limit)continue;
      if(!whole(x,y))continue;
      if(under)below++;else {above++;ymin=Math.min(ymin,y);}
    }
  }
  // Pitch sweep of the board alone, NOT another recorded player pose.
  const fits=p=>whole(board.x,ymin,cams({...head,pitch:p}));
  const lowest=Array.from({length:1201},(_,i)=>(i-600)/10).find(fits);
  assert(fits(head.pitch)&&fits(lowest)&&!fits(lowest-.1));
  const result={visit:proof.visit,shots:chosen.length,poses:poses.length,pitch:head.pitch,peak,
    original:clear(0),millimetres:1000*(low-minimum),drop,keep,below,above,ymin,lowest,points:hash(rows)};
  eq([result.poses,result.original,drop,keep,below,above,lowest],[21,18,310,228,0,376,-7.6]);
  return {...result,seal:hash(result)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [before,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  console.log('Layout',JSON.stringify(await layout(dir,prior(before))));
}
