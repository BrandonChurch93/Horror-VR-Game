// R730. Is the stowed front in the way of ANY previously clear part?
// Use the same visible-side triangles, clipping, lenses and depth rule
// in the game, in R729 and in the trial. Not a measure of brightness.
// node tools/lib/stow-depth.mjs [out/work/ledge574]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Box3,Triangle} from 'three';
import {hash} from './listener-walk.mjs';
import {fixed,distances} from './parallax-depth.mjs';
import {trial} from './rush-depth.mjs';
import {recorded,folder} from './rush-replay.mjs';
import {hands,moved} from './stow-sweep.mjs';

const eq=assert.deepStrictEqual,n=640;
const baseline='ffb105e0b8a66092e791f0cc60905a65b517bcffca97db5144e89f3165e8297d';
const bin=()=>({before:0,kept:0,lost:0,gain:0,clear:0,oldLost:0,restored:0,lessThanOpen:0,
  lid:0,lining:0,other:0});
const kinds=q=>Object.keys(q.parts);
function analyse(actor,closed,prior,room,q,h){
  const all=bin(),parts=Object.fromEntries(kinds(q.closed).map(k=>[k,bin()]));
  eq(kinds({parts}).length,9);
  eq(actor.owner.length,n*n);
  for(let j=0;j<n*n;j++){
    const id=actor.owner[j];if(!id)continue;
    const d=actor.depth[j],was=closed.depth[j]<=d,open=prior.depth[j]<=d,now=room.depth[j]<=d;
    const name=room.names[room.owner[j]];
    const why=name==='lid'||name==='reverse lid'?'lid':name==='lining'?'lining':'other';
    for(const b of [all,parts[actor.names[id]]]){
      if(was){
        b.before++;
        if(now)b.kept++;else b.lost++;
        if(!open){b.oldLost++;if(now)b.restored++;}
      }else if(now)b.gain++;
      if(open&&!now)b.lessThanOpen++;
      if(now)b.clear++;else b[why]++;
    }
  }
  function check(a,base,previous){
    eq(a.before,base.clear);
    eq(a.oldLost,previous.lost);
    eq(a.kept+a.lost,a.before);
    eq(a.kept+a.gain,a.clear);
    eq(a.clear+a.lid+a.lining+a.other,base.clear+base.lid+base.shell+base.lining+base.other);
  }
  check(all,q.closed.all,q[h].all);
  for(const [k,b] of Object.entries(parts))check(b,q.closed.parts[k],q[h].parts[k]);
  for(const k of Object.keys(all))eq(all[k],Object.values(parts).reduce((s,b)=>s+b[k],0));
  return {all,parts};
}

// Each pair of front triangles is one axis-aligned rectangle at rest.
// Check for cuts through these nine actual patches, not the empty
// shoulder corners, and independently of camera clipping and occlusion.
function patches(faces){
  const lid=faces.filter(f=>f.name==='lid'),list=[];
  for(let i=0;i<lid.length;i+=2){
    const [a,b]=lid.slice(i,i+2).map(q=>new Box3().setFromPoints(q.tri));
    eq(a,b);eq(a.min.x,a.max.x);
    const common=lid[i].tri.filter(u=>lid[i+1].tri.some(w=>u.equals(w)));
    assert(common.length===2&&common[0].y!==common[1].y&&common[0].z!==common[1].z);
    const unique=new Set(lid.slice(i,i+2).flatMap(t=>t.tri.map(q=>q.toArray().join(','))));
    eq(unique.size,4);list.push(a);
  }
  eq(list.length,9);return list;
}
function cuts(mesh,sheets){
  const x=sheets[0].min.x,count={};
  for(const s of sheets)eq(s.min.x,x);
  for(const {tri,name} of mesh.faces){
    if(tri.every(v=>v.x<x)||tri.every(v=>v.x>x))continue;
    const t=new Triangle(...tri);
    if(sheets.some(b=>b.intersectsTriangle(t)))count[name]=(count[name]??0)+1;
  }
  return count;
}
const max=(a,key)=>Math.max(...a.map(t=>t[key]));
function summary(rows,h,e){
  const r=rows.map(t=>t.eyes[e][h]);
  const sum=a=>({
    first:a.findIndex(t=>t.clear),firstOld:a.findIndex(t=>t.before),
    kept:a.reduce((s,t)=>s+t.kept,0),gained:a.reduce((s,t)=>s+t.gain,0),
    lost:a.reduce((s,t)=>s+t.lost,0),maxLost:max(a,'lost'),oldMax:max(a,'oldLost'),
    lessThanOpen:max(a,'lessThanOpen'),restored:a.reduce((s,t)=>s+t.restored,0),
    lid:max(a,'lid'),lining:max(a,'lining'),maxGain:max(a,'gain'),added:a.filter(t=>t.gain).length
  });
  const all=sum(r.map(t=>t.all)),parts=Object.fromEntries(kinds(r[0]).map(k=>[k,sum(r.map(t=>t.parts[k]))]));
  eq([all.firstOld,all.oldMax],[11,h==='right'?[4555,2789][e]:0]);
  return {all,parts};
}
function finish(room,geometry,rows){
  eq(rows.length,85);
  const results={};
  for(const h of hands){
    const hit=rows.filter(t=>Object.keys(t.cuts[h]).length);
    results[h]={eyes:[0,1].map(e=>summary(rows,h,e)),
      cuts:hit.map(t=>[t.age,t.cuts[h]])};
  }
  return {baseline,room:room.stamp,geometry,rows:hash(rows),results};
}
export async function depth(run=recorded(),paint){
  const room=await fixed({recording:false});
  const outside=room.faces.filter(q=>q.name!=='sarcophagus'),saved=new Map(),rows=[],far=[],gaps=[];
  eq(room.faces.length-outside.length,58);
  const geometry={},panels={},wide={},sides={};
  const {evidence}=await trial(run,info=>{
    const {camera,age,e,actor,closed,q,sets,mesh}=info;
    if(!saved.has(camera)){
      const masks={},rail={};
      for(const h of hands){
        const set=sets[h],fixedShell=set.faces.filter(q=>!q.name.endsWith('lid'));
        eq(fixedShell.length,80);
        eq(moved(set,'A',h,12),set.faces.filter(q=>q.name.endsWith('lid')));
        const final=moved(set,'B',h);
        eq(final,moved(set,'A',h)); // different paths, same final geometry
        geometry[h]=hash(final);panels[h]=patches(final);
        masks[h]=distances(camera,outside.concat(fixedShell,final));
        const park=moved(set,'C',h);
        wide[h]=hash(park);sides[h]=patches(park);
        rail[h]=distances(camera,outside.concat(fixedShell,park));
      }
      saved.set(camera,{masks,rail});
    }
    const {masks,rail}=saved.get(camera);
    if(!e){
      // A second check that does not depend on the lenses. Include
      // triangles below the floor and behind the player in this bound.
      const box=new Box3();
      for(const part of mesh.parts)for(const p of part.pts)box.expandByPoint(p);
      const gap=[box.min.x-sides.left[0].min.x,sides.right[0].min.x-box.max.x];
      assert(gap.every(v=>v>0));gaps.push(gap);
    }
    const test=(list,walls,tiles)=>{
      if(!e)list.push({age,pose:mesh.stamp,
        cuts:Object.fromEntries(hands.map(h=>[h,cuts(mesh,tiles[h])])),eyes:[]});
      eq([list.length,list[age].eyes.length,list[age].pose],[age+1,e,mesh.stamp]);
      const eye={};
      for(const h of hands)eye[h]=analyse(actor,closed,info[h],walls[h],q,h);
      list[age].eyes.push(eye);return eye;
    };
    const near=test(rows,masks,panels),deck=test(far,rail,sides);
    for(const h of hands)for(const k of ['all',...kinds(deck[h])]){
      const values=obj=>k==='all'?obj[h].all:obj[h].parts[k];
      const a=values(near),b=values(deck);
      eq([b.lost,b.lid,b.lessThanOpen,b.oldLost,b.gain],[0,0,0,b.restored,a.gain]);
      eq(b.clear,a.clear+a.lost);
    }
    // Do not accept equal counts on two different silhouettes. Every
    // projected centre must have the same visibility from either rail.
    for(let j=0;j<actor.owner.length;j++)if(actor.owner[j]){
      const d=actor.depth[j],clear=rail.left.depth[j]<=d;
      if(clear!==(rail.right.depth[j]<=d)||(!clear&&(masks.left.depth[j]<=d||masks.right.depth[j]<=d)))
        assert.fail('changed sightline: '+[age,e,j]);
    }
    if(paint)paint({...info,stowed:masks,rail,near,deck});
  });
  eq([hash(evidence),saved.size,gaps.length],[baseline,4,85]);
  const proof=finish(room,geometry,rows),pocket=finish(room,wide,far);
  eq(hash(proof),'d32abd734307b8b8b27faf1771c5fa8858fc32b45b87bed0b8dd89b810fe45b5');
  const bounds=hands.map((h,i)=>{
    eq(pocket.results[h].cuts,[]);
    const min=Math.min(...gaps.map(a=>a[i]));
    return {h,min,age:gaps.findIndex(a=>a[i]===min)};
  });
  const record={near:hash(proof),pocket,bounds,span:hash(gaps)};
  return {proof,rows,pocket,far,record};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {proof,rows,pocket,far,record}=await depth(recorded(process.argv[2]??folder));
  for(const h of hands){
    const {eyes,cuts}=proof.results[h];
    console.log('Clear',h,JSON.stringify(eyes.map(t=>t.all)));
    console.log('Strikes',h,cuts.length,JSON.stringify(cuts.slice(0,3)));
    console.log('Parts',h,JSON.stringify(eyes.map(t=>t.parts)));
    const match=pocket.results[h];
    console.log('Pocket',h,JSON.stringify(match.eyes.map(t=>t.all)));
    console.log('Loss',h,JSON.stringify([0,1].map(e=>{
      const loss=rows.map(t=>t.eyes[e][h].all.lost),peak=Math.max(...loss);
      return {poses:loss.filter(Boolean).length,peak,age:peak?loss.indexOf(peak):null,
        peakFrame:peak?far[loss.indexOf(peak)].eyes[e][h].all:null};
    })));
  }
  for(const t of rows)if([7,8,9,10,11,12,14,19,22,36,42,45,72,84].includes(t.age))
    console.log('Sample',t.age,JSON.stringify(t.eyes.map(r=>hands.map(k=>{
      const t=r[k],a=t.all;
      return [a.before,a.clear,a.lost,a.oldLost,a.gain,a.lid,a.lining,t.parts.head.clear];
    }))));
  console.log('Stowed',hash(proof),JSON.stringify({...proof,results:undefined}));
  console.log('Both',hash(record),JSON.stringify(record));
}
