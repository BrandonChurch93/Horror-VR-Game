// R788. H23 through the installed game loop. Count pixel centres of
// the nearest opaque surfaces, never brightness or headset visibility.
// node tools/lib/baffle-sight.mjs left 200   (also right 201, left 201)
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,hash,sha,hz} from './listener-walk.mjs';
import {room,visit} from './baffle-room.mjs';
import {control} from './baffle-check.mjs';
import {tools,points,xyz,batch as group,bounds,crossing} from './scuttle-scene.mjs';
import {distances} from './parallax-depth.mjs';
const eq=assert.deepStrictEqual,n=640,tag='middle stall front',round=x=>+x.toFixed(7);
const box=map.furn.find(f=>f.id==='stalls'),mid=(box.x0+box.x1)/2;
eq([box.x0,box.x1,box.y0,box.y1,box.h,hz],[34.6,38.4,38.4,39.85,2.1,60]);

// rest.py: a 720 mm leaf between 150 and 1950 mm. Its shallow
// sculpted front, not the grip's transient 'way panel'. Keep the
// original triangles in the same order. Only annotate a name.
function select(q){
  const wood=q.world.filter(b=>b.name==='rest_wood');eq(wood.length,1);
  const [shell]=wood,indices=[],t=.00001;eq(shell.faces.length,322);
  const part=shell.faces.map((f,i)=>{
    if(!f.tri.every(p=>Math.abs(p.x-mid)<=.36+t&&p.y>=.15-t&&p.y<=1.95+t&&
      p.z>=box.y0-t&&p.z<=box.y0+.028+t))return f;
    indices.push(i);return {...f,name:tag};
  });
  const panel=group(tag,indices.map(i=>part[i]));
  eq([indices.length,bounds(panel)],[32,[[36.139999,.15,38.400002],[36.860001,1.95,38.428001]]]);
  assert(part.every((v,i)=>v.tri===shell.faces[i].tri));
  return {shell,panel,labeled:{...shell,faces:part},selection:hash([indices,panel.faces])};
}

// Cross-check the blocked area independently using only the isolated
// head and the fitted 32 triangles. Do not remove anything from play.
function blocked(q,e,data,front){
  const head=q.actor.find(a=>a.name==='head');
  const face=distances(q.lenses[e],front.faces,null,n);
  const target=distances(q.lenses[e],head.faces,null,n);
  const mask=Buffer.alloc(n*n);let overlap=0,total=0;
  for(let i=0;i<mask.length;i++){
    if(!face.owner[i]||!target.owner[i]||face.depth[i]<target.depth[i])continue;
    overlap++;
    if(face.depth[i]===data.depth[i]){mask[i]=1;total++;}
  }
  eq(total,data.out.overHead[tag]??0);
  return {mask,total,overlap};
}
const pose=q=>hash([q.lenses,q.actor.map(a=>a.world.elements)]);
const time=(a,k)=>a===null?k-3316:a;
function summary(data){
  const {out:r}=data,c=r.count;
  return {projected:r.through+r.behind,body:r.through,head:r.projected,front:c.head??0,
    wood:r.overHead[tag]??0,otherWood:r.overHead.rest_wood??0,panel:c['way panel']??0,
    edge:c['way edge']??0,ray:r.rays.length};
}
export const keyframes=[-18,-16,-15,-1,0,3,4,5,6,16,17,24,84];
export async function trace(f,hand,travel,save,selectOnly,key='brush'){
  const {batches,snapshot,readEye}=await tools(),batch=batches(),rows=[],records=[];
  let frame,contact=null;
  const o=await visit(f,hand,key,ctx=>{
    const {age,k,state:s}=ctx,t=time(age,k);
    if(t< -19||t>84||selectOnly&&!selectOnly.includes(t))return;
    if(age===null)assert(k<3316);
    eq([s.hide.on,s.way.inner!=null&&!!s.way.inner],[false,false]);
    const q=snapshot(ctx,batch),original=pose(q);
    frame??=select(q);assert(q.world.includes(frame.shell));
    const named={...q,world:q.world.map(a=>a===frame.shell?frame.labeled:a)};
    const data=named.lenses.map((_,e)=>readEye(named,e,n));
    const eyes=data.map(summary),head=q.actor.find(a=>a.name==='head');
    const hit=crossing(head,frame.panel);
    if(hit&&!contact)contact={t,...hit};
    const fixed=points(q).map(xyz);
    const row={t,k,age,fade:round(s.veil.dark),turn:s.way.panel?round(s.way.panel.turn):null,
      fixed,eyes,hit:!!hit,actor:original,trace:hash(data.map(d=>d.out))};
    if(keyframes.includes(t)){
      const masks=data.map((d,e)=>blocked(q,e,d,frame.panel));
      row.blocked=masks.map(m=>[m.total,m.overlap,sha(m.mask)]);
      if(t===17){
        for(const [e,d] of data.entries()){
          const raw=readEye(q,e,n);eq(raw.out.mask,d.out.mask);
          assert(raw.depth.every((v,i)=>v===d.depth[i]));
          eq(raw.out.overHead.rest_wood,eyes[e].wood+eyes[e].otherWood);
        }
      }
      save?.(row,data,masks);
      console.log('Stereo',hand,travel,t,row.fade,JSON.stringify(eyes.map(r=>[
        r.projected,r.body,r.head,r.front,r.wood,r.otherWood,r.panel])),row.hit,row.trace);
    }
    eq(original,pose(snapshot(ctx,batch)));records.push(row.trace);rows.push(row);
  },travel);
  const compare=control(o);
  const which=rows.map(a=>a.t);eq(which,selectOnly??Array.from({length:104},(_,i)=>i-19));
  const results={hand,key,travel,compare,selection:frame.selection,count:rows.length,
    rays:rows.reduce((r,s)=>r+s.eyes[0].ray+s.eyes[1].ray,0),contact,
    poses:hash(rows.map(r=>r.actor)),evidence:hash(rows),read:hash(records)};
  if(!selectOnly){
    assert(compare.loss);
    const get=t=>rows.find(x=>x.t===t),all=rows.filter(s=>s.t>=17);
    eq(all.length,68);
    assert(rows.every(r=>r.eyes.every(e=>(e.panel>0)===(r.t<=-16))));
    assert(rows.filter(r=>r.t>=-15&&r.t<0).every(r=>r.fade===1));
    assert(all.every(r=>!r.fade));
    for(const t of [-18,-16,-15,-1,0,4,17,24,84])
      console.log('Lenses',t,get(t).turn,JSON.stringify(get(t).fixed));
    const first=(i,test)=>rows.find(r=>test(r.eyes[i],r))?.t??null;
    const report=[0,1].map(i=>({
      projected:first(i,e=>e.projected),nearest:first(i,e=>e.body),head:first(i,e=>e.head),
      front:first(i,e=>e.front),wood:first(i,e=>e.wood),unfaded:first(i,(e,r)=>e.front&&!r.fade),
      clear:all.filter(r=>r.eyes[i].front&&!r.eyes[i].wood).map(r=>r.t),
      cut:all.filter(r=>r.eyes[i].wood).length,empty:all.filter(r=>!r.eyes[i].front).map(r=>r.t),
      other:all.filter(r=>r.eyes[i].otherWood).length,
      low:Math.min(...all.map(r=>r.eyes[i].wood)),high:Math.max(...all.map(r=>r.eyes[i].wood))
    }));
    results.report=report;
    results.crossed=all.filter(r=>r.hit).length;
    results.geometry=hash(rows.map(r=>[r.t,r.fade,r.fixed,r.actor,r.hit,r.eyes.map(e=>[e.projected,e.head])]));
    console.log('Interval',hash(results),JSON.stringify(results));
  }
  return {results,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand='left',travel='200',key='brush',...rest]=process.argv.slice(2);eq(rest,[]);
  await trace(await room(),hand,Number(travel),undefined,undefined,key);
}
