// R597. Match R596's office start on the original renderer. Never edit the
// older reader, or substitute a different hand pose into a recorded frame.
// node tools/lib/rim-live.mjs pin|tilt|carry|toss|low|high GAME TREE [NEW_DIR]
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {media,byName} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {launch} from './harness.mjs';
import {record} from './locker-gap-live.mjs';
import {design,script} from './locker-carry-live.mjs';
import {plan,hands} from './cover-plan.mjs';
import {driver} from './van-xr-live.mjs';
import {setup,newFolder,observeCopies,compile as oldCompile} from './office-crockery.mjs';

const eq=assert.deepEqual;
export const previous='89c523203152dbb042401def3fbed9366f995a5b';
export const parent='d2cf30e323b77d16a139e8bdf59791c4dc8fcc50';
export const originalSet='52be59a22c8234ef3216c8596c1a71c5462e04067066350354d93e5a3d9e1644';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:8e6}).trim();
const paths=['src','public','config','data','index.html','package.json','package-lock.json','vite.config.js'];
export async function compile(game,tree){
  assert([game,tree].every(s=>/^[a-f0-9]{40}$/.test(s)));
  if(game===previous){
    const b=await oldCompile(game,tree);
    eq(b.summary.manifest,originalSet);
    return b;
  }
  const clean=()=>{
    eq(git('log','-1','--format=%T %P',game),tree+' '+parent);
    const changes=git('diff','--name-only',parent,game).split('\n');
    assert(changes.includes('src/xr/hands.js'));
    assert(changes.every(f=>['src/xr/hands.js','src/xr/numbers.js'].includes(f)));
    eq(git('diff','--name-only',game,'--',...paths),'');
    eq(git('ls-files','--others','--exclude-standard','--',...paths),'');
  };
  clean();
  const {build}=await import('vite');
  const result=await build({logLevel:'warn',define:{__COMMIT__:JSON.stringify(game.slice(0,7))},
    build:{write:false,copyPublicDir:false}});
  const files=new Map();
  function add(name,b){
    const type=media(name);assert(type&&!files.has(name),name);
    files.set(name,{b,type,hash:sha(b)});
  }
  for(const f of result.output)add(f.fileName,Buffer.from(f.type==='chunk'?f.code:f.source));
  for(const path of git('ls-tree','-r','--name-only',game,'--','public').split('\n')){
    eq(realpathSync(path),resolve(path));add(path.slice(7),read(path));
  }
  const html=files.get('index.html'),asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const entry=files.get(asset);eq(files.size,131);
  eq(files.get('props/mugs.glb').hash,'72b6ddb857d9f4d6cd75a9d9e390ec61ce481e55c60cd24ef2b1785c5e4434e3');
  eq(files.get('hands/left.glb').hash,'df1b0b4257cdc85e49c1aa2b15a4e63511630ead7bc57f1ff872c21d67cbd8f9');
  eq(entry.b.toString().split(game.slice(0,7)).length,2);
  const manifest=hash([...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]));
  const summary={game,tree,asset,js:entry.hash,html:html.hash,files:files.size,manifest};
  assert(manifest!==originalSet);clean();
  return {summary,files,site:{asset,clean}};
}

function once(code,find,insert){
  eq(code.split(find).length,2,find);
  return code.replace(find,()=>insert);
}
// The normal test records ten poses. Here read the actual skinned surface
// at every visible hold and through the first 12 observations off the grip.
// Retain one micrometre steps in object space, rather than ten. This does
// not claim micron accuracy for the headset, tracking or rendered picture.
function expanded(){
  let s=observeCopies;
  eq(sha(s),'734e1c3e4332059a0953067f5411e0e7e4ed62f14cdc43b833b0d9a327dea8c2');
  s=once(s,'let samples=0;','let remaining=0;');
  s=once(s,"if(samples<10&&window.__game.things().hand?.carries==='N31'){",
    "if(window.__game.things().hand?.carries==='N31')remaining=13; if(whole.shown&&remaining>0){ remaining--;");
  s=once(s,'samples++;',`const holder=root.getObjectByName('hand left');
        if(holder?.getObjectByName('hand: left')!==glove)throw Error('Missing glove root');
        visual.anchor=holder.parent.matrixWorld.toArray();
        const lamp=root.getObjectByName('hand: right');
        if(!lamp?.isSkinnedMesh)throw Error('missing torch hand');
        visual.lamp=lamp.matrixWorld.toArray();`);
  s=once(s,'x*100000','x*1000000');
  return once(s,'scale:100000,','scale:1000000,');
}
export const hook=expanded();

// Intrinsic YXZ. These are *controller inputs*, not writes to a scene,
// hand, cup or actor. Settle, interrupt only the grip pose for one frame,
// come back still closed, then drop from rest with a tilted wrist.
export const angles=[
  ['level',0,0,0],['up',0,25,0],['down',0,-25,0],
  ['in',0,0,35],['out',0,0,-35],['side',65,0,0],['back',-65,0,0],
  ['across',105,21,28],['away',-105,-21,-28],['mix',29,-24,32]
];
function wrist(){
  return (async()=>{
    pitch(-28);
    C.position.set(.105*side,1.48,-.415);
    T.position.set(-.38*side,1.59,-.05);
    illuminate();
    for(const [k,y,x,z] of turns){
      const a=y*rad/2,b=x*rad/2,c=z*rad/2;
      const [Y,X,Z]=[a,b,c].map(Math.sin),[A,B,D]=[a,b,c].map(Math.cos);
      C.quaternion.set(A*X*D+Y*B*Z,Y*B*D-A*X*Z,A*B*Z-Y*X*D,A*B*D+Y*X*Z);
      await move(k,1);
    }
    await move('gap',0,{missing:'grip'});
    await move('back-on',1);
    await move('steady',12);
    grip=0;
    await move('release',1);
    check(q.game.holding<0&&q.thrown?.thing===initial.i,'no drop');
    await move('fall',41);
  })();
}
export function tilt(p,hand){
  const d=design(p,hand,'outside');
  const cfg={...d,name:'tilt-'+hand,photos:['level','mix','release','fall-tick-6'].map(k=>'outside-'+k)};
  let s=script();
  eq(sha(s),'feb5de77da3d0123509788a47836600615e45f08c033612eead3ab8b0fe4152f');
  s=once(s,'const p=read.call(this,space,...args);trace[k].push',
    'const p=read.call(this,space,...args);if(p){const o=p.transform.orientation;trace[k+"Turn"]=[o.x,o.y,o.z,o.w];}trace[k].push');
  s=once(s,"if(suite!=='carry')await toss();",
    'const turns='+JSON.stringify(angles)+';await ('+wrist.toString()+')();');
  s=once(s,"if(suite!=='carry'){","if(suite==='toss'){");
  return [cfg,s];
}
export function visits(p,mode){
  return mode==='tilt'?hands.map(h=>tilt(p,h)):setup(p,mode);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,game,tree,out,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(['pin','tilt','carry','toss','low','high'].includes(mode));
  const b=await compile(game,tree);
  console.log('Pinned package '+JSON.stringify(b.summary));
  if(mode!=='pin'){
    newFolder(out);b.iwer=read('node_modules/iwer/build/iwer.min.js');
    eq([sha(b.iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
    const todo=visits(await plan(),mode),browser=await launch();
    try{
      eq(browser.version(),'159.0.8154.6');
      for(const [cfg,code] of todo){
        console.log('Visit',cfg.name,hash(cfg),sha(code),sha(hook));
        await record(cfg,code,hook,out,browser,b);
      }
    }finally{await browser.close();}
  }
  b.site.clean();process.exit(0);
}
