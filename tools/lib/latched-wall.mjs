// R703. Same game, path, tracked gaze and fade. Split only idle packets
// after contact to read every 60 Hz pose through the initial advance.
// GAME_ROOT=out/work/trial548 DIORAMA=out/work/diorama532 node tools/lib/latched-wall.mjs plan|run|read
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {walk,mode,hit,marks} from './latched-live.mjs';
import {archive,dictionary,program} from './latched-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {candidate,current} from './unveil-build.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const dir='out/work/latched550-south';
export const control='a3eacd5e6028c83c450bf29eb0d13887fed0714f41eb7e2a9f108e4c5f1a0fdc';
export const tests=[6,9,12,17,22,27,33,38,42,49,72,84];
export const probes=['minusBack','minusInner','minusWall','minusBoth'];
export const ticks=[...Array.from({length:50},(_,k)=>k),55,60,65,72,84];

// Split the office GLB at the planes, not the projected outline. The
// near plaster and the outward-facing metal back occupy the same z.
// Do not change the cut, front of the locker, lighting or camera here.
export function planes(g,steel,check){
  const p=g.getAttribute('position'),ix=g.index;
  check(ix.count===(steel?4356:1518)&&p.count===(steel?2904:1012),'office topology changed');
  const a=[],b=[];
  for(let i=0;i<ix.count;i+=3){
    const v=[0,1,2].map(j=>{
      const k=ix.getX(i+j);
      return [p.getX(k),p.getY(k),p.getZ(k)].map(x=>Math.round(1000*x));
    });
    if(v.every(q=>q[2]===39850)){
      if(steel&&!v.every(([x,y])=>(x===20300||x===22100)&&(y===0||y===1900)))continue;
      a.push(i/3);
    }
    if(v.every(q=>q[2]===40150))b.push(i/3);
  }
  check(a.length===(steel?2:28)&&b.length===(steel?0:2),'office planes changed');
  return {a,b};
}
function omit(name,s,find,undo,check,planes){
  const plaster=find('office_plaster'),steel=find('office_metal');
  const surface=o=>{
    check(o.visible&&o.isMesh&&o.parent.name==='office','wrong room');
    const {side,transparent,depthWrite,depthTest}=o.material;
    return {side,transparent,depthWrite,depthTest,world:o.matrixWorld.toArray(),
      ...planes(o.geometry,o===steel,check)};
  };
  s.wall??={plaster:surface(plaster),steel:surface(steel)};
  const trim=(mesh,faces)=>{
    const g=mesh.geometry,ix=g.index,skip=new Set(faces),keep=[];
    for(let k=0;k<ix.count;k+=3)if(!skip.has(k/3)){
      keep.push(ix.getX(k),ix.getX(k+1),ix.getX(k+2));
    }
    check(keep.length===ix.count-3*faces.length,'incomplete trim');
    const copy=g.clone();copy.setIndex(keep);
    undo.push(()=>{mesh.geometry=g;copy.dispose();});mesh.geometry=copy;
  };
  const {a,b}=s.wall.plaster;
  if(name==='minusBack'||name==='minusBoth')trim(steel,s.wall.steel.a);
  if(name==='minusInner')trim(plaster,a);
  if(name==='minusWall'||name==='minusBoth')trim(plaster,[...a,...b]);
}
export function schedule(id=mode){
  eq(id,mode);
  const a=walk(),p=program();
  eq([a.rows,a.extra,a.ages],[p.rows,p.extra,p.ages]);
  const ages=[],extra=[];
  let k=0;
  for(const row of a.extra){
    const end=k+row.n;
    for(const t of [...ticks.filter(t=>t>k&&t<end),end]){
      ages.push(t);extra.push({...row,n:t-k});k=t;
    }
  }
  eq([0,...ages.filter(t=>t<85)],ticks);
  const expand=packets=>packets.flatMap(({n,...r})=>n?Array(n).fill(r):[{zero:r}]);
  eq(expand(extra),expand(a.extra));
  let code=a.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x.slice(0,40));code=code.replace(x,()=>y);};
  once('"after":'+JSON.stringify(a.extra),'"after":'+JSON.stringify(extra));
  once("list.push('again');",`
      if(r.phase==='caught'&&${JSON.stringify(tests)}.includes(t.catch.steps)){
        check(r.player.hidden==='H22'&&s.actor===0&&s.head,'missing catch');
        for(const name of ${JSON.stringify(probes)})list.push(name,name+'Pursuer');
      }
      list.push('again');`);
  once("if(mode==='pursuer'||mode==='unlinedEmpty'){",`
          const name=mode.replace(/Pursuer$/,'');
          if(${JSON.stringify(probes)}.includes(name)){
            (${omit.toString()})(name,s,find,undo,check,(${planes.toString()}));
          }
          if(mode==='pursuer'||mode.endsWith('Pursuer')){`);
  new Function('return '+code);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  const tail=ages.map((age,i)=>i>=ages.length-2?age-240:hit);
  eq(tail.slice(-2),[0,15]);
  const commands=hash([...a.rows,...extra]),script=sha(code);
  eq([commands,script],['2577b5e8c1bb62293e37486d535fed094b604ca78ea2b39825fcc5779a2256b6',
    '4a227c55b068fcc0bb4a2088150893d8470e0311dab794459d384659e2107870']);
  return {...a,ages,extra,marks:[...marks,...tail],code,program:script,commands,wall:{tests,probes}};
}
export async function south(q=null,record=false){
  q??=await archive('before');eq(hash(q.store),control);
  const dict=dictionary(q);
  let digest;
  if(record){
    await compare(process.env.GAME_ROOT||process.cwd(),dir,[mode],candidate,schedule,async v=>{
      for(const key of ['version','card','iwer','query','eye','summary']){
        eq(v[key],q.v[key],key);
      }
      await save(dir,[v],dict);digest=hash(v);
    });
  }
  const {store,result}=await restoreBatch(dir,{order:[mode],current,schedule,dictionary:dict});
  if(record)eq(hash(result[mode].v),digest);
  return {...result[mode],store};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const op=process.argv[2];assert(['plan','run','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const a=schedule();console.log('South',a.rows.length,a.ages.length,a.marks.length,a.commands,a.program);
  if(op!=='plan'){
    const {store}=await south(null,op==='run');
    console.log('Office wall',hash(store),JSON.stringify(store));
  }
}
