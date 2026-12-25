// R705. A reversible, in-memory experiment, NOT a change to play.
// Derive the isolated display script from the R704 entry observer. Keep
// the step, view, rig, wrists, light rules and actual game assets intact.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {fixture,blob} from './faceout-source.mjs';
import {delivery as first} from './faceout-build.mjs';
import {current as base,candidate as installed,delivery} from './unveil-build.mjs';
import {match} from './keyway-id.mjs';
import {media,byName} from './static-night-package.mjs';
import {hash,sha} from './listener-walk.mjs';
import {divide} from './pintle-leaf.mjs';
import {bow,pulled} from './pintle-bow.mjs';

const eq=assert.deepStrictEqual;
// Called inside the existing if(finishEntry ...) block only. A lease
// cannot be opened by the ordinary nightly turn, a fresh play or a redraw.
function trial(T,scene,G,XR){
  let door=null,from=null,reset=null,armed=false;
  function restore(){
    if(reset){reset();reset=null;}
  }
  function close(){
    restore();
    if(door)door.release();
    door=null;from=null;armed=false;
  }
  return {
    close,restore,
    arm(){
      if(armed||door)throw Error('duplicate H22 entry');
      armed=true;
    },
    prepare(root,k){
      if(!armed||door)return;
      // Take the pre-camera, unrounded origin at progress zero. A batched
      // display that jumps the entire first flash is outside this trial.
      if(k.who!=='statue'||k.k!==0)throw Error('missed H22 origin');
      from=[root.position.x,root.position.z];
      door=divide(T,scene.getObjectByName('office_metal'));
      door.fit();
    },
    draw(t,k,c){
      if(!door)return;
      if(k.who!=='statue'||k.black||reset)throw Error('unexpected H22 pose');
      // Save the normal joints for the next update. Paused re-exposures
      // of this one picture see the SAME world; nothing advances in them.
      reset=G.creatures.keep(0);
      door.swing(pulled(t,XR));
      bow(T,G.creatures.rigs[0],from,k.k,c);
    }
  };
}
export function source(){
  let code=fixture()['xr/index'];eq(blob(code),first.blobs[0]);
  const once=(a,b)=>{
    eq(code.split(a).length,2,a);
    code=code.replace(a,()=>b);
  };
  const face=code.split('\n').find(s=>s.includes('if (finishEntry &&'));
  assert(face.endsWith('body.face(hide.lookOut(gb.hides[gb.state.hidden]));'));
  once(face,face.replace(') body.face(',') { body.face(')+
    " if (ph === 'caught' && lockerContact) pintle.arm(); }");
  const slot='  let catchAim = null;';
  once(slot,'  const pintle = trial(THREE, scene, G, XR);\n'+slot);
  const exit="  session.on('leave', () => {";
  once(exit,exit+'\n    pintle.close();');
  once('      paceFrame(pose, dt);','      pintle.restore();\n      paceFrame(pose, dt);');
  const before='    const face = Math.atan2(-(caughtFrom[0]';
  once(before,'    pintle.prepare(root, k);\n'+before);
  const after='    // where its head is now, for the light';
  once(after,'    pintle.draw(t, k, c);\n'+after);
  const project="      if (ph === 'caught') catchOnHead(v, clock.alpha); else catchAim = null;";
  once(project,"      if (ph !== 'caught' || G.caught()?.black) pintle.close();\n"+project);
  return [code,divide.toString(),bow.toString(),pulled.toString(),trial.toString(),''].join('\n');
}

// These two identifiers describe test input bytes. Neither names a
// published commit. Only the ordinary installed parent must exist in Git.
const code=source();
export const game=blob(code),input=hash([base,sha(code)]);
export const current={
  game:'471eadd2f0fcc90e501f8e23011140443cec5ffc',
  tree:'9eaca23b5162f0104bc0d3e8fe1dd7023bddb46d',
  asset:'assets/index-BgsOGXsl.js',
  js:'4543f7549bbbd975f45bf3d91ed6e8100e4adb82a6a08d2b0bb782f4c2753c66',
  html:'d6cd7374c74a6e914c6d4c1e1298c6aa2f881126fa1e137d31d751b4ccd09a9b',
  files:135,manifest:'efd26798fa8cedcfc035175d218b77bfd4b6cbc107f0a71ea81db9300ccfc9c2'
};
export async function candidate(root=process.cwd()){
  root=resolve(root);
  const xr=join(root,delivery.paths[0]);
  eq(blob(read(xr)),delivery.blobs[0]);
  const a=await installed(root);
  try{
    eq(a.summary,base);eq(sha(a.iwer),match.driver);
    const {build}=await import('vite');
    let loads=0;
    const made=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
      plugins:[{name:'pintle-only',enforce:'pre',load(id){
        if(id===xr){eq(++loads,1);return code;}
      }}],define:{__COMMIT__:JSON.stringify(game.slice(0,7))},build:{write:false,copyPublicDir:false}});
    eq(loads,1);
    const files=new Map(a.files);
    const rows=()=>[...files].sort(byName).map(([k,f])=>[k,f.b.length,f.hash,f.type]);
    assert(files.delete(base.asset)&&files.delete('index.html'));
    eq([files.size,hash(rows())],[133,match.assets]);
    const changed=[];
    for(const f of made.output){
      const k=f.fileName,b=Buffer.from(f.type==='chunk'?f.code:f.source),type=media(k);
      assert(type&&b.length);
      if(files.has(k))assert(files.get(k).b.equals(b),k);
      else changed.push(k);
      files.set(k,{b,type,hash:sha(b)});
    }
    const [asset,html]=changed.sort();
    eq([changed.length,html,files.size],[2,'index.html',base.files]);
    assert(/^assets\/index-.*\.js$/.test(asset));
    eq(files.get(html).b.toString(),a.files.get(html).b.toString().replace(base.asset,asset));
    eq(blob(read(xr)),delivery.blobs[0]);
    const summary={game,tree:input.slice(0,40),asset,js:files.get(asset).hash,
      html:files.get(html).hash,files:files.size,manifest:hash(rows())};
    eq(summary,current);
    return {files,summary,iwer:a.iwer,site:{asset,clean:a.site.clean}};
  }finally{a.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const p=await candidate();
  console.log('Trial input',input);
  console.log('Package',JSON.stringify(p.summary));
}
