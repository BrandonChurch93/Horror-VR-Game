// R436. Extra observations only for the explicit Lobby subject comparison.
// Stand the game's actual sleeping rig on a walkable node. Never touch a
// material, gain, texture, controller, lens, light, job or camera refresh.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import {hash} from './tablet-warning-fixture.mjs';

export function site(nav,map,node,visibility){
  const cam=map.cams[0];
  assert(Number.isInteger(node)&&node>=0&&node<nav.N);
  assert.equal(cam.room,'lobby');
  assert.equal(nav.rooms[nav.room[node]].id,cam.room);
  assert(nav.cam[node]&1);assert(nav.indptr[node+1]>nav.indptr[node]);
  assert(['shown','absent'].includes(visibility));
  return {node,at:[nav.x[node],nav.y[node]],face:[cam.x,cam.y],visibility};
}

export function watch(subject){
  const q=window.__refusals,g=window.__game;
  const {board,faces}=q.targets,tex=faces.picture.material.map;
  const mesh=board.parent.getObjectByName('the Statue, one mesh'),rig=mesh?.parent;
  const check=(ok,s)=>{if(!ok)throw Error('R436 subject: '+s);};
  check(rig?.name==='statue'&&mesh.isSkinnedMesh&&tex.isRenderTargetTexture,'missing original subject');
  const observed={draws:[],passes:[],mips:[],sensors:[]};
  let placed=false,lastRenderer;
  const removed=subject.visibility==='absent',done=mesh.onAfterRender;
  mesh.onAfterRender=function(renderer,scene,camera){
    if(renderer.getRenderTarget()?.texture===tex){
      check(!renderer.xr.enabled&&camera.isPerspectiveCamera,'wrong lens');
      observed.draws.push(q.session.body.state.steps);
    }
    done.apply(this,arguments);
  };
  // Read the real 1x1 level that the screen shader samples. A change to a
  // single object can brighten the rest of the display via automatic gain.
  function lastMip(renderer){
    const gl=renderer.getContext(),t=gl.READ_FRAMEBUFFER;
    const fb=gl.createFramebuffer(),old=gl.getParameter(gl.READ_FRAMEBUFFER_BINDING);
    const data=new Float32Array(4);
    const {width,height}=tex.image,level=Math.floor(Math.log2(Math.max(width,height)));
    check(width===480&&height===270&&level===8&&tex.generateMipmaps&&gl.getError()===gl.NO_ERROR,'mip input');
    try{
      gl.bindFramebuffer(t,fb);
      gl.framebufferTexture2D(t,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,renderer.properties.get(tex).__webglTexture,level);
      check(gl.checkFramebufferStatus(t)===gl.FRAMEBUFFER_COMPLETE,'mip attachment');
      gl.readPixels(0,0,1,1,gl.RGBA,gl.FLOAT,data);
      check(gl.getError()===gl.NO_ERROR&&data.every(Number.isFinite)&&data[3]>0,'mip read');
      return Array.from(data);
    }finally{
      gl.bindFramebuffer(t,old);gl.deleteFramebuffer(fb);
    }
  }
  function geometry(){
    // Read the skinned, posed vertices from the draw, not a box around a
    // guessed height. Each vertex in this rig has exactly one named joint.
    const {attributes:a,index}=mesh.geometry,points=[],joints=[],v=mesh.position.clone();
    for(let i=0;i<a.position.count;i++){
      check(a.skinWeight.getX(i)===1,'unrecognised skin');
      joints.push(mesh.skeleton.bones[a.skinIndex.getX(i)].name);
      points.push(mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld).toArray());
    }
    return {points,joints,indices:Array.from(index.array)};
  }
  const bytes=a=>{
    const buf=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);
    let s='';for(let k=0;k<buf.length;k+=16384)s+=String.fromCharCode(...buf.subarray(k,k+16384));
    return btoa(s);
  };
  q.lensSample=(renderer,step,data)=>{
    lastRenderer=renderer;
    const awake=!!q.session.night.C[0].awake;
    check(!awake,'unexpected pursuit');
    const pose=rig.matrixWorld.toArray(),head=rig.getObjectByName('head').matrixWorld.toArray();
    observed.passes.push({step,placed,visible:rig.visible,pose,head,awake});
    if(step===194||step===212){
      check(placed&&rig.visible===!removed,'unexpected visibility');
      observed.sensors.push({step,geometry:removed?null:geometry(),bytes:bytes(data)});
    }
  };
  const take=q.take;
  q.take=async(...args)=>{
    const res=await take(...args),{id,step}=res.row;
    if(id==='rise'){
      check(!placed&&step===180&&!q.session.night.C[0].awake,'unexpected staging step');
      check(g.stand('statue',...subject.at,...subject.face),'stand refused');
      check(g.leaveOut(0,removed),'leaveOut refused');
      placed=true;
    }
    if(['valve','grasp','turn','lower'].includes(id)){
      const pass=observed.passes.at(-1).step;
      observed.mips.push({id,step,pass,value:lastMip(lastRenderer)});
    }
    return res;
  };
  q.subjectResult=()=>observed;
}

export async function record(page,tag,passes){
  const result=await page.evaluate(()=>window.__refusals.subjectResult());
  assert.deepEqual(result.sensors.map(s=>s.step),[194,212]);
  for(const s of result.sensors){
    const pass=passes.find(p=>p.step===s.step);
    const b=Buffer.from(s.bytes,'base64');delete s.bytes;
    assert.equal(b.length,pass.size[0]*pass.size[1]*4*4);assert.equal(hash(b),pass.hash);
    const packed=gzipSync(b),file='sensor-'+s.step+'.rgba32f.gz';
    const path=join('out/work','tablet-warning-'+tag,file);
    fs.writeFileSync(path,packed,{flag:'wx'});
    assert(gunzipSync(fs.readFileSync(path)).equals(b));
    Object.assign(s,{file,digest:hash(packed),raw:hash(b)});
    console.log('R436 sensor',s.step,s.raw,packed.length,'packed bytes');
  }
  console.log('R436 subject draws',result.draws,'mip samples',JSON.stringify(result.mips));
  return result;
}
