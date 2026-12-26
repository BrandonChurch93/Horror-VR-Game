// R729. What changed *when the Listener alone was omitted* on each
// display? Do not count a changed lid, a bright wall or a head ellipse
// as the pursuer. Keep all ambiguous edge and shadow samples separate.
// node tools/lib/rush-eyes.mjs [out/work/rush576]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {checkHead} from './parallax-depth.mjs';
import {score} from './van-xr-pixels.mjs';
import {trial} from './rush-depth.mjs';
import {recorded,contact} from './rush-replay.mjs';
import {times,samples,verify} from './rush-route.mjs';
import {pair,folder} from './rush-run.mjs';

const eq=assert.deepStrictEqual,n=640,eyes=[0,1],cases=['stock','open'];
const any=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const sum=(a,i)=>a[i]+a[i+1]+a[i+2];
const luma=(a,i)=>(.2126*a[i]+.7152*a[i+1]+.0722*a[i+2])/16;
const index=(j,e)=>3*(j+(Math.floor(j/n)+e)*n);
const bin=()=>({centres:0,changed:0,strong:0,white:0,full:0,cells:0,brighter:0});
const block=(a,r,j)=>a.owner[j]!==0&&r.depth[j]>a.depth[j];
const isCase=name=>['sarcophagus','lid','reverse lid','lining'].includes(name);
function add(t,live,removed,i){
  t.centres++;
  t.changed+=+any(live,removed,i);
  const a=sum(live,i),b=sum(removed,i);
  t.strong+=+(Math.abs(a-b)>9);
  t.white+=+(a===765);
}

// The full-eye score uses the existing contrast criterion, aligned at
// (0,0). Within the same grid count cells whose 16 pixel centres all
// hit a single clear part. The latter is a subset, never a new score.
function measure(e,sample,actor,room,depth,stat){
  const {b:{live,pursuer}}=sample,groups=new Uint8Array(n*n);
  const all=bin(),outside=bin(),blocked=bin(),parts={};
  const names=[null,...Object.keys(depth.parts)];
  const slots=actor.names.map(name=>names.indexOf(name));
  for(const name of names.slice(1))parts[name]=bin();
  for(let j=0;j<n*n;j++){
    const i=index(j,e),id=actor.owner[j],owner=slots[id];
    if(!id){add(outside,live,pursuer,i);continue;}
    if(block(actor,room,j)){add(blocked,live,pursuer,i);continue;}
    assert(owner>0);groups[j]=owner;
    add(parts[names[owner]],live,pursuer,i);add(all,live,pursuer,i);
  }
  for(const [name,v] of Object.entries(depth.parts))eq(parts[name].centres,v.clear);
  eq(all.centres,depth.all.clear);
  for(const [k,t] of [['centres',n*n],['changed',stat.changed],['strong',stat.strong]]){
    eq(all[k]+outside[k]+blocked[k],t);
    eq(Object.values(parts).reduce((sum,p)=>sum+p[k],0),all[k]);
  }
  let count=0,bright=0,total=0;
  for(let y=0;y<n;y+=4)for(let x=0;x<n;x+=4){
    let a=0,b=0,id=groups[n*y+x];
    for(let dy=0;dy<4;dy++)for(let dx=0;dx<4;dx++){
      const j=n*(y+dy)+x+dx,i=index(j,e);
      a+=luma(live,i);b+=luma(pursuer,i);
      if(groups[j]!==id)id=0;
    }
    const delta=Math.abs(a-b);
    if(delta>12){count++;total+=delta;bright+=+(a>b);}
    if(id)for(const t of [all,parts[names[id]]]){
      t.full++;
      if(delta>12){t.cells++;t.brighter+=+(a>b);}
    }
  }
  eq([count,bright,count?+(total/count).toFixed(1):0],
    [stat.grid.changed,stat.grid.bright,stat.grid.meanDifference]);
  assert(count>=all.cells);
  return {stat,all,parts,blocked,outside};
}

// In both builds remove the figure first and compare the backgrounds.
// At the centres which became clear, count the RGB evidence for a gain.
// At those already clear, count changes in contrast in both directions.
function gains(e,first,second,actor,closed,left,expect){
  const a=first.b,b=second.b;
  const counts={scenery:0,away:0,awayChanged:0,player:0,added:0,addedRGB:0,
    shared:0,newRGB:0,lostRGB:0,lost:0,commonRGB:0};
  for(let j=0;j<n*n;j++){
    const i=index(j,e),before=closed.names[closed.owner[j]],after=left.names[left.owner[j]];
    const bg=any(a.pursuer,b.pursuer,i),visible=any(a.live,b.live,i);
    counts.scenery+=+bg;counts.player+=+visible;
    if(!isCase(before)&&!isCase(after)){counts.away++;counts.awayChanged+=+bg;}
    if(!actor.owner[j])continue;
    const was=!block(actor,closed,j),now=!block(actor,left,j);
    const old=any(a.live,a.pursuer,i),newer=any(b.live,b.pursuer,i);
    if(!was&&now){counts.added++;counts.addedRGB+=+newer;}
    if(was&&!now)counts.lost++;
    if(was&&now){
      counts.shared++;
      counts.newRGB+=+(!old&&newer);counts.lostRGB+=+(old&&!newer);
      counts.commonRGB+=+(old&&newer);
    }
  }
  eq([counts.added,counts.lost,counts.shared],[expect.left.all.gain,0,expect.closed.all.clear]);
  return counts;
}
function read(key,run){
  const tickets=samples(run);eq([...tickets.keys()],times);
  const first=tickets.get(0),held=tickets.get(1),checks=[];
  for(const [age,t] of tickets){
    const {s,b,r}=t;
    eq([r.game.phase,r.game.hidden,r.caught.who,r.catch.shown,r.catch.steps,r.night,r.seed,s.actor,s.step],
      ['entering',16,'listener',true,age,1,7,2,contact]);
    eq([r.edge,r.inner,r.panel,r.bar,r.board,r.hide.on,r.game,r.head,r.controls.head,r.wish.turn],
      [null,null,null,null,null,false,first.r.game,age?held.r.head:first.r.head,first.r.controls.head,0]);
    eq([s.draw.mode,s.draw.drawn,s.frames.map(f=>f.mode),r.views,r.torch.on,r.caught.beam],
      ['moving',false,['live','held','pursuer','again'],2,true,true]);
    assert(b.live.equals(b.held)&&b.live.equals(b.again));
    for(const f of s.frames)eq([sha(b[f.mode]),eyes.map(e=>gl(b[f.mode],n,e))],[f.rgb,f.gl]);
    if(age)eq(s.draw.eyes,held.s.draw.eyes);
    eq(r.clock-first.r.clock,age);
    const stats=score(b.live,b.pursuer,b.again,n,s.head);
    checks.push({age,key,sample:t,stats,eye:[],frame:s.frames[0].frame});
  }
  return checks;
}
export async function measurePair(data){
  eq(hz,60);
  const a=read('stock',data.stock),b=read('open',data.open);
  const rows=a.map(({age},i)=>({age,cut:a[i].sample.r.veil.cut,frame:a[i].frame,
    lens:hash(a[i].sample.s.draw.eyes),stock:{},open:{},compare:[]}));
  const {evidence}=await trial(recorded(),({age,e,actor,closed,left,q,camera,mesh,frame})=>{
    const idx=times.indexOf(age);if(idx<0)return;
    const r=rows[idx];
    for(const [p,room,base] of [[a[idx],closed,q.closed],[b[idx],left,q.left]]){
      const {sample,key,stats}=p,{s,r:log}=sample,t=r[key];
      eq(log.catch.aim.head,log.catch.head);eq(camera,s.draw.eyes[e]);
      const error=new Vector3().setFromMatrixPosition(mesh.head).distanceTo(new Vector3(...log.catch.head));
      assert(error<1e-6);eq(log.caught.k,+frame.k.toFixed(3));
      eq(checkHead(camera,mesh.head,s.head[e]),stats[e].projected);
      t.error=error;t.live=sha(sample.b.live);t.without=sha(sample.b.pursuer);
      (t.eyes??=[]).push(measure(e,sample,actor,room,base,stats[e]));
    }
    r.compare.push(gains(e,a[idx].sample,b[idx].sample,actor,closed,left,q));
    eq([r.open.eyes[e].all.changed,r.stock.eyes[e].all.changed],
      [r.compare[e].addedRGB+r.compare[e].commonRGB+r.compare[e].newRGB,
       r.compare[e].commonRGB+r.compare[e].lostRGB]);
  });
  eq(hash(evidence),'ffb105e0b8a66092e791f0cc60905a65b517bcffca97db5144e89f3165e8297d');
  const first={};
  for(const k of cases)first[k]=eyes.map(e=>{
    const at=f=>rows.find(r=>f(r[k].eyes[e]))?.age??null;
    return {rgb:at(t=>t.stat.changed),clear:at(t=>t.all.changed),strong:at(t=>t.all.strong),
      contrast:at(t=>t.stat.grid.clears),head:at(t=>t.parts.head.changed),headCells:at(t=>t.parts.head.cells),
      ear:at(t=>t.parts['ear 1'].changed),body:at(t=>t.parts.body.changed),jaw:at(t=>t.parts.jaw.changed)};
  });
  return {depth:hash(evidence),bearing:evidence.model.bearing,first,rows};
}
export async function check(data){
  const route=await verify(data),sight=await measurePair(data);
  return {route:hash(route),sight};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);assert(process.argv.length<=3);
  const result=await check(await pair(process.argv[2]??folder));
  for(const r of result.sight.rows)console.log('Measured',JSON.stringify(r));
  console.log('Sight',hash(result),result.route,JSON.stringify(result.sight.first));
}
