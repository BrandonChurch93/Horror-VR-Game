// R598. Replay the saved R596 right flight and R597 grips on the same
// browser. The recorded controller and head programs are unmodified.
// node tools/lib/shard-live.mjs pin|flight|toss|carry|tilt|low|high GAME TREE [OUT]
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
import {plan} from './cover-plan.mjs';
import {driver} from './van-xr-live.mjs';
import {newFolder} from './office-crockery.mjs';
import {hook as grip,visits} from './rim-live.mjs';

const eq=assert.deepEqual;
export const parent='32bb4116cda187db6f643bfcf80477ba30f2f9b1';
export const shape='b12c3a08da7be3b08478eed08a031c21e63119c6d6e383a73b9942adc47ab37f';
export const indexPin='7b8d0b70ed8a10c8008babb13ef1a447a720cbeeaf4faf1f908e2cb6f0908e91';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:8e6}).trim();
const paths=['src','public','config','data','index.html','package.json','package-lock.json','vite.config.js'];
export async function compile(game,tree){
  assert([game,tree].every(s=>/^[a-f0-9]{40}$/.test(s)));
  const clean=()=>{
    eq(git('log','-1','--format=%T %P',game),tree+' '+parent);
    const changes=git('diff','--name-only',parent,game).split('\n');
    eq(changes,['ASSETS.md','data/props.json','pipeline/blender/loose.py','public/props/mugs_broken.glb']);
    eq(sha(read('data/props.json')),indexPin);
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
  const entry=files.get(asset);eq(files.size,132);
  eq(files.get('props/mugs_broken.glb').hash,shape);
  eq(files.get('props/mugs.glb').hash,'72b6ddb857d9f4d6cd75a9d9e390ec61ce481e55c60cd24ef2b1785c5e4434e3');
  eq(files.get('hands/left.glb').hash,'df1b0b4257cdc85e49c1aa2b15a4e63511630ead7bc57f1ff872c21d67cbd8f9');
  eq(entry.b.toString().split(game.slice(0,7)).length,2);
  const manifest=hash([...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]));
  const summary={game,tree,asset,js:entry.hash,html:html.hash,files:files.size,manifest};
  clean();
  return {summary,files,site:{asset,clean}};
}

// Preserve the original program text including function names. Its hash
// and the full input config are tested against the earlier flight record.
const ticks=[10,15,30,48,49];
export async function flight(){
  const p=await plan(),c=design(p,'right','outside');
  eq([p.speed,c.times.hz,c.query.xrlight],[90,60,'left']);
  const cfg={...c,name:'flight-right',photos:ticks.map(n=>'outside-lane-'+n)};
  let code=script();
  eq(sha(code),'feb5de77da3d0123509788a47836600615e45f08c033612eead3ab8b0fe4152f');
  const replace=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  // The guard and light turn to fixed angles, not towards a sampled
  // coordinate. Only emulated controller and head inputs, no scene writes.
  function look(n){
    const t=Math.min(1,Math.max(0,(n-15)/34));
    const aim=(part,yaw,pitch)=>{
      const a=yaw*Math.PI/360,b=pitch*Math.PI/360;
      part.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),
        -Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
    };
    aim(H,25+12*t,-9-17*t);
    aim(T,16+21*t,19-42*t);
  }
  replace("await move('wind',10,{at:a,aim:true});",look.toString()+
    "\n    await face('pivot',-90);look(0);await move('align',3);await move('wind',10,{at:a});");
  replace("await move('flight',5);","for(let n=1;n<=67;n++){look(n);await move('lane-'+n,1);}");
  replace("if(suite!=='carry'){","if(suite==='toss'){");
  eq(hash(cfg),'3b8ae27b055de771516661d3b36b6f7d401b848ba7d0686339645d6615d7998e');
  eq(sha(code),'9f2de18cef1df0b7a519958023691aae6eb3dc390cba31b543850d2552342126');
  return [cfg,code];
}

// Read the game's own fallback decision, the loaded instances and actual
// mesh. A successful HTTP request alone could still leave a flat patch.
// Only read data here. In particular never show, move or re-light a copy.
function placements(){
  const pad=window.__pads;
  let first=true;
  window.__pads=(controller,hand)=>{
    const measured=pad(controller,hand),c=window.__play.copies,v=measured.visual;
    v.debris=window.__game.things().makers.find(m=>m.code==='N31').pieces;
    const own=c.group.children.filter(m=>m.userData.prop==='mugs_broken');
    if(own.length!==1)throw Error('one debris surface required');
    const m=own[0];
    v.group=c.group.matrixWorld.toArray();
    v.surface={part:m.userData.part,world:m.matrixWorld.toArray(),hidden:!m.visible};
    if(first){
      v.lookup=c.list().filter(q=>['mugs','shatter','mugs_broken','shatter_broken'].includes(q.kind));
      v.kinds=c.kinds().filter(q=>['mugs','shatter','mugs_broken','shatter_broken'].includes(q.kind));
      v.mesh={vertices:Array.from(m.geometry.attributes.position.array),indices:Array.from(m.geometry.index.array)};
      first=false;
    }
    return measured;
  };
}
eq(sha(grip),'337a0623250350bc6087fa06fd18fdde5534d35492d617b037069699a6e4dca9');
export const hook=grip+';('+placements.toString()+')();';
export const jobs=async mode=>mode==='flight'?[await flight()]:visits(await plan(),mode);
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,game,tree,out,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(['pin','flight','tilt','carry','toss','low','high'].includes(mode));
  const b=await compile(game,tree);
  console.log('Pinned package '+JSON.stringify(b.summary));
  if(mode!=='pin'){
    newFolder(out);b.iwer=read('node_modules/iwer/build/iwer.min.js');
    eq([sha(b.iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
    const todo=await jobs(mode),browser=await launch();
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
