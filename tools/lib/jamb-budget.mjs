// R779. A browser-target ESM pack, compared in memory with its source.
// Not a browser or timing claim. Prove that *exceeding* the counters
// cannot silently produce either an accepted step or a partial bounce.
// node tools/lib/jamb-budget.mjs
// Also check specific release packets: append the files containing the
// 'Measured' lines from jamb-toss. These are flight-only comparisons,
// not unmodified night or hearing results.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {Vector3} from 'three';
import {rolldown} from 'rolldown';
import {lab} from './matins-room.mjs';
import {createJamb,limits} from './jamb-contact.mjs';
import {readModule,replace} from './jamb-room.mjs';
import {load} from './soffit-room.mjs';
import {map,hz,rules,sha,hash,world,nav} from './listener-walk.mjs';
import {reference} from './jamb-proof.mjs';
const eq=assert.deepStrictEqual;
const src=readModule('jamb-contact.mjs','70fd878f68352ce3c9488da0c94632d23775eca48ea0dd499d478381cb551d05');
const build=await rolldown({input:fileURLToPath(new URL('./jamb-contact.mjs',import.meta.url)),
  platform:'browser',external:['three']});
let chunk;
try{
  const {output}=await build.generate({format:'es',minify:true});
  eq(output.length,1);chunk=output[0];
  eq([chunk.type,chunk.imports,chunk.dynamicImports],['chunk',['three'],[]]);
  eq([...chunk.exports].sort(),['createJamb','limits','response']);
  assert(!/node:|process\.|\brequire\(/.test(chunk.code));
}finally{await build.close();}
const pack=await load({url:src.url+'min',text:chunk.code});
eq(pack.limits,limits);
const {pool}=await lab(),orig=createJamb(pool,map),packed=pack.createJamb(pool,map);
eq(orig.triangles,[688,337]);eq(packed.triangles,orig.triangles);
const dt=1/hz;
const path=[],high=[0,0,0],all=[],features=new Set(),stress=[];
let twice,first,rejected=0;
function read(j,p){
  const before={...p},e=j.advance(p,dt);
  eq(p,before);
  return [e,{...j.work}];
}
function launch(vy,vz,x){
  const p={x,y:1.04,z:37.49666667,vx:10.2,vy,vz};
  const row=[];
  for(let i=0;i<35;i++){
    p.vy-=dt*rules.hand.gravity;
    const trial=read(orig,p),[e,w]=trial;
    eq(read(packed,p),trial);
    if(e?.refused){
      eq(e,{refused:w.refused});rejected++;stress.push([x,vy,vz,i,e.refused]);break;
    }
    assert(!w.refused);
    const cost=[w.nodes,w.pairs,e?.hits.length??0];
    for(const [j,k] of ['nodes','pairs','contacts'].entries()){
      assert(cost[j]<=limits[k]);high[j]=Math.max(high[j],cost[j]);
    }
    path.push(trial);
    if(e){
      first??={...p};if(e.hits.length===2)twice??={...p};
      for(const h of e.hits){features.add(h.feature);row.push([i,h.wall,h.feature]);}
      [p.x,p.y,p.z]=e.end;[p.vx,p.vy,p.vz]=e.velocity;
    }else{
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
    }
  }
  all.push([x,vy,vz,row]);
}
// Workload probes only. No floor, hearing, grid, path or outcome
// assumption is attached to these synthetic body inputs.
for(const x of [22.77,22.778]){
  for(const vy of [3.98,4.05,4.14,4.65])launch(vy,0,x);
  for(const sign of [-1,1])for(const z of [1,1.75,1.765,1.8,1.815,1.95,2.02,2.12,2.25,2.45,2.6,2.8,3])
    launch(3.4,sign*z,x);
}
assert(first&&twice&&features.has('edges')&&features.has('rim'));
const [event]=read(orig,first);
const [x,y,z]=event.hits[0].at;
const [initial]=read(orig,{...first,x,y,z});
eq(initial,{refused:'starting contact'});
const negative=[];
for(const [key,old,value] of [['nodes',limits.nodes,1],['pairs',limits.pairs,1],['contacts',limits.contacts,1]]){
  const text=replace(src.text,key+':'+old,key+':'+value);
  const modified=await load({url:src.url+key,text});
  eq(modified.limits,{...limits,[key]:value});
  const reduced=modified.createJamb(pool,map),[result,w]=read(reduced,twice);
  eq(result,{refused:key});eq(w.refused,key);
  if(key!=='contacts')eq(w[key],value);
  // A refusal cannot contaminate the next step.
  eq(read(reduced,{...first,x:18}),[null,{nodes:0,pairs:0,refused:null}]);
  negative.push([key,value,w.nodes,w.pairs]);
}
console.log('Budget',JSON.stringify({source:sha(src.text),esm:sha(chunk.code),bytes:Buffer.byteLength(chunk.code),
  external:chunk.imports,triangles:orig.triangles,limits,probes:all.length,matched:path.length+rejected,
  path:hash(path),features:[...features],high,sweep:hash(all),stress,initial,negative}));

// Expose an input queue and the original step in a separate test-only
// module. Do not copy the grid test or infer the old result from the new.
// Neither the flight function nor the map, walls or guard are changed.
const files=process.argv.slice(2);
if(files.length){
  const b=readModule('../../src/game/body.js','3b1e6bb3b762dc0fa6396cd193b7d53cda486a63f23d6e732c9a62f2546e8fea');
  const tag='return { state: s, start, step, human, view, put,';
  const text=replace(b.text,tag,tag+' launch:p=>flying.push(p), tick:advanceFlying,');
  const {makeBody}=await load({url:b.url+'-comparison',text});
  const free=new Uint8Array(readFileSync('data/free.u8')),shape=await reference(pool);
  const rows=[],ids=new Set(),round=x=>+x.toFixed(6);
  const point=p=>new Vector3(p.x,p.y,p.z),close=(x,y)=>assert(Math.abs(x-y)<1e-8);
  for(const file of files){
    const lines=readFileSync(file,'utf8').split('\n').filter(l=>l.startsWith('Measured '));
    assert(lines.length);
    for(const line of lines){
      const {key,hand,code,stock,inputs,air}=JSON.parse(line.slice(9));
      eq([stock,code],[false,sha(src.text)]);assert(!ids.has(hand+':'+key));ids.add(hand+':'+key);
      const [x,y,z]=air.from,[vx,vy,vz]=air.velocity,throwable={i:30,x,y,z,vx,vy,vz};
      const body=makeBody({map,nav,free,rules,sight:world.sight}),m=body.makers[30];
      eq([m.code,m.kind],['N31','shatter']);
      const sample={...throwable},p={...throwable},hits=[];
      body.launch(sample);
      let prev=point(sample),failure=null,oldFloor=null,newFloor=null;
      for(let k=air.release;k<=air.release+hz*2&&(!oldFloor||!newFloor);k++){
        if(!oldFloor){
          body.tick();
          const pos=point(m);
          const h=!failure&&shape.test(prev,pos);
          if(h)failure=[k,h.t,h.wall];
          prev=pos;
          if(!m.air){
            eq([m.y,m.broken],[0,true]);
            eq(body.human().throws,[{i:30,x:m.x,y:m.z}]);eq(body.human().throws,[]);
            oldFloor=[k,...pos.toArray().map(round)];
          }
        }
        if(!newFloor){
          p.vy-=rules.hand.gravity*dt;
          const trial=read(packed,p);eq(trial,read(orig,p));
          const [e]=trial;assert(!e?.refused);
          if(e){
            for(const hit of e.hits)hits.push([k,hit.t,hit.wall,hit.feature]);
            [p.x,p.y,p.z]=e.end;[p.vx,p.vy,p.vz]=e.velocity;
          }else{
            p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
          }
          if(p.y<=0)newFloor=[k,round(p.x),0,round(p.z)];
        }
      }
      assert(oldFloor&&newFloor);eq(newFloor,air.floor);
      eq(hits.length,air.contacts.length);
      for(const [i,e] of air.contacts.entries()){
        const [k,t,wall,feature]=hits[i];
        eq([k,wall,feature],[e.k,e.wall,e.feature]);close(t,e.t);
      }
      if(hits.length){
        assert(failure);eq(failure[0],hits[0][0]);close(failure[1],hits[0][1]);
        assert.notDeepEqual(oldFloor,newFloor);
      }else{eq(failure,null);eq(oldFloor,newFloor);}
      rows.push([hand,key,inputs,failure,oldFloor,newFloor,hits]);
    }
  }
  console.log('Launches',hash(rows),JSON.stringify(rows));
}
