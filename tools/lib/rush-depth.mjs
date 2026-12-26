// R729. A stereoscopic *depth* comparison, not a rendered frame.
// No camera, joint, stage light, lid texture or elapsed time is changed.
// node tools/lib/rush-depth.mjs [out/work/ledge574]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {distances} from './parallax-depth.mjs';
import {inspect,recorded,folder} from './rush-replay.mjs';
import {setup} from './rush-door.mjs';

const eq=assert.deepStrictEqual,grips=['left','right'];
const bin=()=>({clear:0,lid:0,lining:0,shell:0,other:0,gain:0,lost:0});
const front=(room,actor,j)=>room.depth[j]>actor.depth[j]?room.names[room.owner[j]]:null;
const group=b=>!b?'clear':b==='lid'||b==='reverse lid'?'lid':b==='lining'?'lining':b==='sarcophagus'?'shell':'other';
const total=o=>o.clear+o.lid+o.lining+o.shell+o.other;
const make=parts=>({all:bin(),parts:Object.fromEntries(Object.keys(parts).map(k=>[k,bin()]))});

// Compare the same ray in BOTH rooms. A larger net count could still
// mean something else was covered. Count new and lost rays separately.
function compare(actor,closed,open,base){
  const a=make(base.parts),b=make(base.parts),c=make(base.parts);
  let x=640,y=640,u=-1,v=-1;
  for(let j=0;j<actor.owner.length;j++){
    const name=actor.names[actor.owner[j]];
    if(!name)continue;
    const was=group(front(closed,actor,j));
    a.all[was]++;a.parts[name][was]++;
    const i=j%640,k=Math.floor(j/640);
    x=Math.min(x,i);u=Math.max(u,i);y=Math.min(y,k);v=Math.max(v,k);
    for(let h=0;h<2;h++){
      const t=h?c:b,key=group(front(open[h],actor,j)),part=t.parts[name];
      t.all[key]++;part[key]++;
      if(was!=='clear'&&key==='clear'){t.all.gain++;part.gain++;}
      if(was==='clear'&&key!=='clear'){t.all.lost++;part.lost++;}
    }
  }
  function check(old,base,left,right){
    eq(old,{...bin(),lid:base.lid,shell:base.shell,other:base.other,clear:base.clear});
    for(const q of [old,left,right]){
      eq(total(q),base.projected);eq(q.clear,old.clear-q.lost+q.gain);
    }
  }
  check(a.all,base.all,b.all,c.all);
  for(const k of Object.keys(a.parts))check(a.parts[k],base.parts[k],b.parts[k],c.parts[k]);
  return {bounds:u<0?null:[x,y,u,v],closed:a,left:b,right:c};
}

export async function trial(run=recorded(),draw){
  const {sets,result:door}=await setup(run);
  const cache=new Map(),rows=[];
  const base=await inspect(run,({row,mesh,room,cameras,shot,background,frame})=>{
    const {age}=row;
    const eyes=cameras.map((camera,e)=>{
      if(!cache.has(camera)){
        const other=room.faces.filter(p=>!['sarcophagus','lid'].includes(p.name));
        eq(room.faces.length-other.length,58);
        const rooms=grips.map(h=>{
          const {faces}=sets[h];
          eq(faces.length,116);
          const fixed=room.faces.filter(f=>f.name==='sarcophagus');
          eq(faces.filter(f=>f.name==='sarcophagus'),fixed);
          return distances(camera,other.concat(faces));
        });
        cache.set(camera,rooms);
      }
      const open=cache.get(camera),closed=background.get(camera);
      const actor=distances(camera,mesh.faces);
      const q=compare(actor,closed,open,row.eyes[e]);
      if(draw)draw({age,e,actor,closed,left:open[0],right:open[1],shot,q,camera,sets,mesh,frame});
      return q;
    });
    rows.push({age,eyes});
  });
  eq([rows.length,cache.size],[85,4]);
  const model=base.result;
  eq([model.firstMesh,model.firstClear,model.firstHead],[[7,7],[11,11],[12,12]]);
  const proof={};
  for(const mode of ['closed',...grips])proof[mode]=[0,1].map(e=>{
    const arr=rows.map(t=>t.eyes[e][mode]);
    const onset=k=>arr.findIndex(q=>(k==='all'?q.all:q.parts[k]).clear>0);
    const hits=key=>arr.filter(q=>q.all[key]>0).length;
    const peak=key=>Math.max(...arr.map(q=>q.all[key]));
    const points=Object.fromEntries([7,10,11,12,22,84].map(k=>[k,arr[k].all]));
    return {first:Object.fromEntries(['all',...Object.keys(arr[0].parts)].map(k=>[k,onset(k)])),
      affected:{lid:hits('lid'),lining:hits('lining'),gain:hits('gain'),lost:hits('lost')},
      maxLost:peak('lost'),maxHeadLost:Math.max(...arr.map(q=>q.parts.head.lost)),points};
  });
  const evidence={door,model,proof,hash:hash(rows)};
  return {evidence,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {evidence,rows}=await trial(recorded(process.argv[2]??folder));
  for(const {age,eyes} of rows)if(age>=7&&age<=24||[27,42,72,84].includes(age)){
    const compact=eyes.map(t=>['closed','left','right'].map(k=>{
      const {all,parts}=t[k];
      return [all.clear,all.lid,all.lining,all.lost,parts.head.clear,parts.jaw.clear,parts['ear 0'].clear,parts['ear 1'].clear];
    }));
    console.log('Compare',age,JSON.stringify(compact));
  }
  console.log('Depth',hash(evidence),JSON.stringify(evidence));
}
