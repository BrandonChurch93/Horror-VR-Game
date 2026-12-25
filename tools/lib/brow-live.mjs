// R677. Keep the existing escape, down to every controller sample and the
// second night's trigger. Extra eyes are stopped redraws, never player frames.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {tape} from './casket-live.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const views=[38085,38116,38131,38146,38191,38836];
export const evidence=['room','roomEmpty','brow','browEmpty'];
export const points=[37806,37876,37877,37891,37951,37966,...views,43185,43186];
export const reference='1976df75835da260f5b3861f00a27c0581b487a0786b2744cb9a7a8e810ab5b5';

// One fixed pair of sight holes in the raised metal head. No viewer, pose,
// time, or enemy input. Keep a black bridge, a lintel and the whole original
// soft edge. Units are metres from the centre of the upright lid at eye level.
// Replace just the two black triangles above the front opening. Stitch all
// four sides to their existing corners without any new points on shared edges.
export function carve(pos,col,idx){
  const z=pos[26*3+2],dim=col[14*4+3],start=idx.findIndex((v,i)=>v===26&&idx[i+1]===27&&idx[i+2]===32);
  if(start<0||idx.slice(start, start+6).join()!=='26,27,32,27,33,32'||
     pos[26*3+1]>=.295||pos[27*3]<=.25||pos[32*3+1]<=.42||dim!==.25)
    throw Error('unexpected H17 front');
  idx.splice(start,6);
  const cols=[-.25,-.23,-.09,-.07,.07,.09,.23,.25];
  const rows=[.295,.315,.395,.415].map((y,j)=>cols.map((x,i)=>{
    const k=pos.length/3,lit=(j===1||j===2)&&(i===1||i===2||i===5||i===6);
    const rise=j>1&&Math.abs(x)<.1?-.025:0;
    pos.push(x,y+rise,z);col.push(0,0,0,lit?dim:1);return k;
  }));
  for(let j=0;j<3;j++)for(let i=0;i<7;i++){
    const a=rows[j][i],b=rows[j+1][i];idx.push(a,a+1,b,a+1,b+1,b);
  }
  function rim(a,b,line){
    idx.push(a,b,line.at(-1));
    for(let i=1;i<line.length;i++)idx.push(a,line[i],line[i-1]);
  }
  rim(26,27,rows[0]);rim(27,33,rows.map(r=>r[7]));
  rim(33,32,rows[3].slice().reverse());rim(32,26,rows.map(r=>r[0]).reverse());
}

// Snapshot the actual skinned triangles (not the navigation location),
// the shell's triangles and the transforms used for the two moving eyes.
function survey(find,s,r,check,carve){
  const shell=find('xr hide'),mesh=find('night creatures').getObjectByName('the Statue, one mesh'),g=shell.geometry;
  check(r.player.hidden==='H17'&&r.game.phase==='hidden'&&!r.torch.on&&
    !r.veil.dark&&!r.veil.cut&&shell.visible&&mesh.isSkinnedMesh,'not an exposed H17 view');
  const geometry=g=>({pos:Array.from(g.attributes.position.array),col:Array.from(g.attributes.color.array),idx:Array.from(g.index.array)});
  const trial=geometry(g);carve(trial.pos,trial.col,trial.idx);
  const p=mesh.position.clone(),m=mesh.geometry,bones=mesh.skeleton.bones;
  s.surface={front:geometry(g),trial,world:shell.matrixWorld.toArray(),depth:[shell.material.depthTest,shell.material.depthWrite],
    vertices:Array.from({length:m.attributes.position.count},(_,i)=>mesh.getVertexPosition(i,p).applyMatrix4(mesh.matrixWorld).toArray()),
    triangles:Array.from(m.index.array),joints:bones.map(b=>b.name),
    joint:Array.from({length:m.attributes.position.count},(_,i)=>m.attributes.skinIndex.getX(i)),
    head:bones.find(b=>b.name==='head').matrixWorld.toArray(),side:mesh.material.side};
}
function fit(find,s,undo){
  const shell=find('xr hide'),was=shell.geometry,g=was.clone(),q=s.surface.trial;
  undo.push(()=>{shell.geometry=was;g.dispose();});
  for(const [key,x,n] of [['position',q.pos,3],['color',q.col,4]]){
    const A=was.attributes[key].constructor;g.setAttribute(key,new A(new Float32Array(x),n));
  }
  g.setIndex(q.idx);g.computeBoundingSphere();shell.geometry=g;
}
export function program(mode){
  eq(mode,'veil');
  const p=tape(mode),marks=[...points,...p.marks.slice(-p.extra.length)];
  eq(p.program,'6e7983998e603a6e372965ce550419deee62eebbd88cb28956f519d44e8110a8');
  const marked=p.timeline.filter(r=>points.includes(r.k));
  eq(marked.map(t=>t.k),points);
  let code=p.code;
  const once=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  const at=p.timeline.filter(t=>p.marks.slice(0,-p.extra.length).includes(t.k)).map(t=>t.i);
  once('const liveAt=new Set('+JSON.stringify(at)+');','const liveAt=new Set('+JSON.stringify(marked.map(t=>t.i))+');');
  once('"marks":'+JSON.stringify(p.marks.slice(0,-p.extra.length)),'"marks":'+JSON.stringify(points));
  once("list.push('again');",`if(${JSON.stringify(views)}.includes(step)){
        (${survey})(find,s,r,check,(${carve}));list.push(...${JSON.stringify(evidence)});
      }
      list.push('again');`);
  once("if(mode==='pursuer'||mode==='barePursuer'){",`if(mode==='room'||mode==='roomEmpty')mask(find('xr hide'),undo);
          if(mode==='brow'||mode==='browEmpty')(${fit})(find,s,undo);
          if(mode==='pursuer'||mode==='barePursuer'||mode==='roomEmpty'||mode==='browEmpty'){`);
  const payload=JSON.parse(code.slice(code.lastIndexOf('})(')+3,-1));
  eq([payload.marks,payload.eye,hash([...payload.rows,...payload.after])],[points,640,p.commands]);
  new Function('return '+code);
  return {...p,marks,code,program:sha(code),brow:views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const p=program('veil');
  console.log('H17',p.rows.length,p.extra.length,p.commands,p.program,p.marks);
}
