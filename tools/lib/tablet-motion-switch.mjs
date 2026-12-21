// R507 preflight, Node only. Compare two different real word modules
// using R506's measured prompt, head and shutter sequences. Not a render:
// the canvas records calls, not the system font's metrics or XR eye pixels.
// node tools/lib/tablet-motion-switch.mjs ORIGINAL TRIAL LEFT RIGHT RAIL
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Scene} from 'three';
import {readControl} from './tablet-motion-control.mjs';
import {exposures} from './tablet-motion-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepEqual;
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,[a,b].join(' vs '));
function canvas(){
  const calls=[];
  const pen={clearRect(){calls.length=0;},measureText(s){return {width:s.length*20};},
    strokeText(...t){calls.push(['edge',this.font,...t]);},
    fillText(...t){calls.push(['fill',this.font,...t]);}};
  return {calls,getContext:()=>pen};
}
function instance(makeWords){
  const scene=new Scene(),w=makeWords({scene}),b=w.boards.small;
  function visible(){
    let count=0;
    scene.traverseVisible(o=>{if(o===b.mesh)count++;});
    eq(count,+b.mesh.visible);return count;
  }
  function state(){
    scene.updateMatrixWorld(true);
    return structuredClone({visible:visible(),where:w.where(),state:w.state,
      world:b.mesh.matrixWorld.toArray(),texture:b.tex.version,calls:b.canvas.calls,
      placed:b.placed,at:b.at,wall:b.wall,key:b.key,order:b.mesh.renderOrder});
  }
  return {w,visible,state};
}
function replay(v,base,trial){
  const original=instance(base),candidate=instance(trial);
  eq(typeof original.w.offCamera,'undefined');eq(typeof candidate.w.offCamera,'function');
  const pictures=new Map(v.shots.map(s=>[s.index,s.frames.length]));
  const used=exposures(v),scenes=[],oldCameras=[],newCameras=[];
  let seen=-1,exceptions=0,visible=0;
  for(const r of v.log){
    const g=r.game,k=g.steps;
    eq([g.phase,g.hidden],['free',-1]);
    const lines=r.lines.map(text=>r.said?{text,size:.24,dim:true,gap:.3}:{text,size:.28});
    const args={screen:null,prompt:lines.length?{lines}:null,
      head:[g.shownX,g.eye,g.shownZ],yaw:g.yaw*Math.PI/180};
    const held=pictures.get(r.i);
    for(let j=0;j<(held??1);j++){
      const frame=r.count+j;
      const next=held?used.get(frame):seen+Number(v.cams[seen+1]?.step===k);
      assert(next===seen||next===seen+1);
      const before=original.state();eq(candidate.state(),before);
      const boom=new Error('frame '+frame);
      assert.throws(()=>candidate.w.offCamera(()=>{eq(candidate.visible(),0);throw boom;}),e=>e===boom);
      exceptions++;eq(candidate.state(),before,'after exception '+frame);
      let calls=0;
      const got=candidate.w.offCamera(()=>{
        calls++;eq(candidate.visible(),0);
        if(next!==seen){
          const c=v.cams[next];
          eq([c.step,c.calls.length],[k,original.visible()],'old shutter '+frame);
          if(original.visible())oldCameras.push(k);
          if(candidate.visible())newCameras.push(k);
        }
        return r;
      });
      eq(calls,1);assert(got===r);eq(candidate.state(),before,'after game frame '+frame);
      seen=next;
      original.w.frame(structuredClone(args));candidate.w.frame(structuredClone(args));
      const actual=candidate.state();eq(actual,original.state(),'eye state '+frame);
      eq([actual.visible,actual.state.promptLines],[+!!r.board,r.lines]);
      if(r.board){
        visible++;
        for(const p of ['x','y','z','wide','high'])near(actual.where.prompt[p],r.board[p]);
        near(Math.sin(actual.where.prompt.yaw),Math.sin(r.board.yaw));
        near(Math.cos(actual.where.prompt.yaw),Math.cos(r.board.yaw));
      }
      scenes.push([frame,k,hash(actual)]);
    }
  }
  eq(seen+1,v.cams.length);eq(newCameras,[]);
  eq(oldCameras,v.cams.filter(c=>c.calls.length).map(c=>c.step));assert(oldCameras.length);
  return {mode:v.mode,packets:v.log.length,displays:scenes.length,visible,exceptions,
    exposures:seen+1,oldCameras,newCameras,signature:hash(scenes)};
}
async function main(){
  const [old,trial,...dirs]=process.argv.slice(2);
  eq(dirs.length,3);assert(!globalThis.document);
  const files=[old,trial].map(root=>resolve(root,'src/xr/words.js'));
  const sources=files.map(f=>sha(readFileSync(f)));assert.notEqual(...sources);
  const [a,b]=await Promise.all(files.map(f=>import(pathToFileURL(f).href)));
  const result=[];
  globalThis.document={createElement:canvas};
  try{
    for(const [i,mode] of ['left','right','rail'].entries()){
      const {v}=await readControl(mode,dirs[i]);
      result.push(replay(v,a.makeWords,b.makeWords));
    }
  }finally{delete globalThis.document;}
  console.log('Switch',JSON.stringify({sources,result}));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await main();
