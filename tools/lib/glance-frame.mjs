// R613. Passing the contrast test does not mean that the entire head
// fits in the picture. Count edge contact separately on both axes.
// node tools/lib/glance-frame.mjs RUN_DIR RUN_LOG BACK_DIR BACK_LOG ...
// Supply the four sprint arguments, then the same four for the sneak.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {pair} from './glance-pair.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const size=640;
function bounds(runs,n){
  let minX=n,minY=n,maxX=-1,maxY=-1,last=-1,count=0;
  for(const [i,len] of runs){
    assert(Number.isInteger(i)&&Number.isInteger(len)&&len>0&&i>last&&i+len<=n*n);
    last=i+len-1;
    // Each index is the centre of one pixel in a single eye. Runs may
    // include the end of one scanline and the beginning of the next.
    for(let k=i;k<=last;k++){
      const x=k%n,y=Math.floor(k/n);
      minX=Math.min(minX,x);maxX=Math.max(maxX,x);
      minY=Math.min(minY,y);maxY=Math.max(maxY,y);
    }
    count+=len;
  }
  return {count,box:count?[minX,minY,maxX,maxY]:null};
}
function margin(box,n){
  return box?Math.min(box[0],box[1],n-1-box[2],n-1-box[3]):null;
}
function tests(){
  eq(bounds([],4),{count:0,box:null});eq(margin(null,4),null);
  eq(bounds([[5,2],[9,2]],4),{count:4,box:[1,1,2,2]});
  eq(margin([1,1,2,2],4),1);
  eq(bounds([[7,2]],4),{count:2,box:[0,1,3,2]});
  for(const i of [1,4,7,13])eq(margin(bounds([[i,1]],4).box,4),0);
  for(const r of [[[-1,1]],[[1,0]],[[15,2]],[[1,2],[2,2]]])assert.throws(()=>bounds(r,4));
}
function summarize(list){
  const group=fn=>{
    const hits=list.filter(fn);
    return {n:hits.length,first:hits[0]?.step??null,last:hits.at(-1)?.step??null};
  };
  return {n:list.length,contrast:group(x=>x.clear),headIn:group(x=>x.headIn),changeIn:group(x=>x.changeIn)};
}
export function framing(item,report){
  const {v,plan:{mode,direction}}=item;
  eq(v.eye,size);
  const rows=report.records.map(q=>{
    const s=v.shots.find(t=>t.label===q.label);
    assert(s?.display?.identical&&q.live&&s.step===q.step&&s.index<v.interruption.i);
    eq(s.head.length,2);eq(q.bounds.length,2);
    const heads=s.head.map(r=>bounds(r,size));
    eq(heads.map(h=>h.count),q.projected);
    const edges=heads.map(h=>margin(h.box,size)),frame=q.bounds.map(b=>margin(b,size));
    const clear=q.result==='clear',headIn=clear&&edges.every(x=>x>0);
    // A shadow can reach an edge even when the mesh does not. Never
    // interpret this second check as a silhouette or identity test.
    const changeIn=headIn&&frame.every(x=>x>0);
    return {step:s.step,gap:q.gap,hunt:q.hunt,selected:q.selected,clear,headIn,changeIn,
      heads:heads.map(h=>h.box),edges,changed:q.bounds,frame};
  });
  eq(rows.filter(x=>x.clear).map(x=>x.step),report.brief.all.clearSteps);
  const warnings=rows.filter(q=>q.hunt),chosen=rows.filter(q=>q.selected);
  eq(chosen.length,10);
  return {mode,direction,all:summarize(rows),chase:summarize(warnings),chosen:summarize(chosen),rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  tests();
  const args=process.argv.slice(2);eq(args.length,8);
  for(const [i,k] of ['run','sneak'].entries()){
    const p=await pair(k,...args.slice(4*i,4*i+4));
    const results=p.rows.map((x,j)=>framing(x,p.results[j]));
    for(const {rows,...r} of results){
      console.log('Framing summary',JSON.stringify(r));
      for(const q of rows)console.log('Framing '+k+' '+r.direction,JSON.stringify(q));
    }
    console.log('Framing seal',k,p.seal,hash([p.seal,results]));
  }
}
