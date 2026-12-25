// R707. Recreate the two *isolated* sources from the records parent.
// This is not a package build or an install. Do not read a mutable trial
// directory or substitute a text compositor for the actual words module.
import {execFileSync as run} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {sha} from './listener-walk.mjs';
export const records='5698e9376d546ad16abb60b4509aaada29914046';
const git=path=>run('git',['show',records+':src/'+path],{encoding:'utf8'});
const eq=assert.deepStrictEqual;
const blob=s=>createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex');
function once(s,a,b){
  eq(s.split(a).length,2);return s.replace(a,()=>b);
}
// Variant B: retain all text pixels, the original wrapping and the
// title. Only the unneeded margins around the dawn words go clear.
// Compute the backing after wrapping so a taller font can use more room.
function inset(numbers,words){
  numbers=once(numbers,'    closingUp: 0.47,  // R707: metres over the eyes for the 6 AM message alone; leave the chain below its lower edge',
    '    closing: { up: 0.125, side: 48, top: 160, pad: 32 }, // height in m; texture insets and vertical clearance in px');
  words=once(words,'up: W.closingUp','up: W.closing.up');
  words=once(words,'      show(on, null, screen.lines, true);',
    "      show(on, null, screen.lines, screen.key === 'words' ? W.closing : true);");
  const old=words.split('\n').find(x=>x.startsWith('  if (back) { g.fillStyle'));
  assert(old);words=once(words,old+'\n','');
  return [numbers,once(words,'  let y = Math.max(pad * 0.4, (H - total) / 2);',`  let y = Math.max(pad * 0.4, (H - total) / 2);
  if (back) {
    // Trim empty space, not type. Other screens keep their full backing.
    const x = back === true ? 0 : back.side;
    const t = back === true ? 0 : Math.max(0, Math.min(back.top, Math.floor(y - back.pad)));
    g.fillStyle = 'rgba(8, 9, 11, 0.86)'; g.fillRect(x, t, W - 2 * x, H - 2 * t);
    g.strokeStyle = 'rgba(200, 196, 184, 0.35)'; g.lineWidth = 3;
    g.strokeRect(x + 6, t + 6, W - 2 * x - 12, H - 2 * t - 12);
  }`)];
}
export function sources(variant='raised'){
  assert(['raised','compact'].includes(variant));
  const a=git('xr/numbers.js'),b=git('xr/words.js');
  eq([blob(a),blob(b)],['7a71a3f2c5e5e0c713efeeb5b267394e491638a8','9f54c8d354ea20fce1bd0edee92e4635100774d0']);
  const numbers=once(a,'    titleScale: 1.8,',
    '    closingUp: 0.47,  // R707: metres over the eyes for the 6 AM message alone; leave the chain below its lower edge\n    titleScale: 1.8,');
  const base=once(b,'  const big = makeBoard(scene,',
    '  const closing = { ...W.screen, up: W.closingUp };\n  const big = makeBoard(scene,');
  const words=once(base,"    keep(on, screen?.long ? W.long : screen?.key === 'title' ? title : W.screen, head, yaw);",
    "    const layout = screen?.long ? W.long : screen?.key === 'title' ? title : screen?.key === 'words' ? closing : W.screen;\n    keep(on, layout, head, yaw);");
  const ids=[blob(numbers),blob(words)];
  eq(ids,['b1312bc02a2519d558bb8011dc56c99d5697e7ed','b25fd06f867d6c183e448461b9ac17119f68bd64']);
  const lines=git('game/game.js').match(/screens\.words\(end\.win \? '([^']+)' : '([^']+)', s > d\.doors \* 0\.35 \? 1 : 0\);/);
  assert(lines);const [,win,locked]=lines;
  const xr=git('xr/index.js'),part=xr.slice(xr.indexOf('  function boards(w) {'),xr.indexOf('    const lines = [];',xr.indexOf('  function boards(w) {')));
  assert(part.includes("key: 'words', lines: [{ text: w.words, size: 0.1 }]"));
  // Use the game's screen selector and styles for the report as well.
  const files=new Map();
  const put=(name,data,type='text/javascript')=>{
    const b=Buffer.from(data);assert(!files.has(name));files.set(name,{b,type,hash:sha(b)});
  };
  put('index.html','<!doctype html><meta charset=utf-8><link rel="icon" href="data:,"><script type="importmap">{"imports":{"three":"/three.module.js"}}</script>','text/html');
  for(const name of ['three.module.js','three.core.js'])put(name,read('node_modules/three/build/'+name));
  put('render.js',git('core/renderer.js'));
  put('screen.js','export '+part.trimStart()+'\n    return screen;\n  }\n');
  put('control/numbers.js',a);put('control/words.js',b);
  const selected=variant==='compact'?inset(numbers,words):[numbers,words];
  put(variant+'/numbers.js',selected[0]);put(variant+'/words.js',selected[1]);
  return {files,put,win,locked,ids:selected.map(blob)};
}

// Playwright serializes this function. Use a lossless, unlit texel copy
// of the paired raw readback as a background, then put the real mesh
// through the saved asymmetric eye transforms. There is no game here.
export async function installLab({aa,variant}){
  const T=await import('three'),{glFacts,makeRenderer}=await import('/render.js');
  const {boards}=await import('/screen.js');
  const make={control:(await import('/control/words.js')).makeWords,
    [variant]:(await import('/'+variant+'/words.js')).makeWords};
  const width=1280,height=640;
  const canvas=document.createElement('canvas');
  const renderer=makeRenderer(canvas,{capture:true,antialias:aa});
  renderer.setSize(width,height,false);
  const gl=renderer.getContext(),facts=glFacts(renderer);
  const camera=new T.PerspectiveCamera();camera.matrixAutoUpdate=false;
  const plate=new T.Scene(),flat=new T.Camera();
  const bytes=new Uint8Array(width*height*4);
  const texture=new T.DataTexture(bytes,width,height,T.RGBAFormat);
  texture.generateMipmaps=false;
  const fill=new T.Mesh(new T.PlaneGeometry(2,2),new T.RawShaderMaterial({
    uniforms:{plate:{value:texture}},depthTest:false,depthWrite:false,glslVersion:T.GLSL3,
    vertexShader:'in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:'precision highp float;uniform sampler2D plate;out vec4 color;void main(){color=texelFetch(plate,ivec2(int(gl_FragCoord.x),639-int(gl_FragCoord.y)),0);}'
  }));
  fill.frustumCulled=false;plate.add(fill);
  const cache=new Map();
  function show(model,head,page){
    const scene=new T.Scene(),word=make[model]({scene});
    const frame=(h,p)=>word.frame({head:[h.x,h.y,h.z],yaw:h.yaw*Math.PI/180,screen:boards(p)});
    frame(head,page);scene.updateMatrixWorld(true);
    const board=word.boards.big;
    const info=()=>({at:word.where().screen,world:board.mesh.matrixWorld.toArray(),
      text:word.state.screenLines,key:word.state.screen,texture:board.canvas.toDataURL('image/png')});
    return {scene,word,frame,info};
  }
  const die=s=>{throw new Error(s);};
  async function rgb(key){
    if(cache.has(key))return cache.get(key);
    const response=await fetch('/eye/'+key);
    if(!response.ok)die('no plate '+key);
    const b=new Uint8Array(await response.arrayBuffer());
    if(b.length!==width*height*3)die('plate dimensions');
    cache.set(key,b);return b;
  }
  async function backdrop(key){
    const input=await rgb(key);
    for(let i=0,j=0;i<bytes.length;){
      bytes[i++]=input[j++];bytes[i++]=input[j++];bytes[i++]=input[j++];bytes[i++]=255;
    }
    texture.needsUpdate=true;
    renderer.setViewport(0,0,width,height);
    renderer.clear();renderer.render(plate,flat);
  }
  function photograph(){
    if(gl.getError()!==gl.NO_ERROR||gl.isContextLost())die('drawing failure');
    return canvas.toDataURL('image/png');
  }
  function render(scene,eyes){
    for(const lens of eyes){
      camera.matrix.fromArray(lens.view);camera.updateMatrixWorld(true);
      camera.projectionMatrix.fromArray(lens.proj);
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
      renderer.setViewport(...lens.vp);renderer.render(scene,camera);
    }
    return photograph();
  }
  let held;
  window.start=({head,text,model})=>{
    held=show(model,head,{words:text});return held.info();
  };
  window.next=async({head,eyes,text,base,empty,check})=>{
    const {scene,frame,info}=held;
    frame(head,{words:text});scene.updateMatrixWorld(true);
    const {texture,...where}=info();
    await backdrop(base);
    const bare=check?photograph():null,live=render(scene,eyes);
    await backdrop(empty);
    const without=check?photograph():null,noChain=render(scene,eyes);
    return {where,bare,without,live,noChain};
  };
  window.titleCheck=({head,title})=>{
    const {scene,frame,info,word}=held;
    frame(head,{title});scene.updateMatrixWorld(true);
    const report=info();
    frame(head,{});scene.updateMatrixWorld(true);
    return {report,clear:!word.boards.big.mesh.visible&&word.where().screen===null&&!word.state.screen};
  };
  return {card:facts.card,webgl:facts.webgl2,samples:gl.getParameter(gl.SAMPLES)};
}
