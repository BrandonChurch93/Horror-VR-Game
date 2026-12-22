// R596. The R595 compiler and tests still require their 130-file input.
// Use the same in-memory build here with precisely one new public model.
// From a clean checkout of either game, passing its exact commit and tree:
// node tools/lib/office-crockery.mjs pin|carry|toss|low|high GAME TREE [NEW_DIR]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {realpathSync,readFileSync as read,mkdirSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {media,byName} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {launch} from './harness.mjs';
import {observe,record} from './locker-gap-live.mjs';
import {plan,hands} from './cover-plan.mjs';
import {design,script} from './locker-carry-live.mjs';
import {challenge,arcScript} from './locker-arc-live.mjs';
import {space,driver} from './van-xr-live.mjs';
const eq=assert.deepEqual;
export const original='17746868d24a2a05cd4ab08765e1429b439e9e01';
export const work=fileURLToPath(new URL('../../out/work',import.meta.url));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:8e6}).trim();
const paths=['src','public','config','data','index.html','package.json','package-lock.json','vite.config.js'];
function clean(game,tree){
  eq(git('rev-parse',game+'^{tree}'),tree);
  eq(git('diff','--name-only',game,'--',...paths),'');
  eq(git('ls-files','--others','--exclude-standard','--',...paths),'');
}
// Use the merge label on the subsequent records-only commit too. Vite
// builds in memory. Load only tracked public files; omit local Film maps.
export async function compile(game,tree){
  assert([game,tree].every(h=>/^[a-f0-9]{40}$/.test(h)));
  clean(game,tree);
  const mug=game!==original,changed=git('diff','--name-only',original,game,'--',...paths);
  eq(changed,mug?'data/props.json\npublic/props/mugs.glb':'');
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
    eq(realpathSync(path),resolve(path));
    add(path.slice(7),read(path));
  }
  const html=files.get('index.html');
  const asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const entry=files.get(asset);eq(files.size,mug?131:130);
  eq(files.has('props/mugs.glb'),mug);
  if(mug){
    const a=JSON.parse(read('data/props.json')).mugs;
    eq([a.sha256,a.bytes],[files.get(a.file).hash,files.get(a.file).b.length]);
  }
  eq(entry.b.toString().split(game.slice(0,7)).length,2);
  const manifest=hash([...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]));
  const summary={game,tree,asset,js:entry.hash,html:html.hash,files:files.size,manifest};
  if(!mug)eq(summary.manifest,'9e9a97fd5a8693b46eb3c349bb7e748e19793c7d4c380340a5aa83d9b6465a92');
  clean(game,tree);
  return {summary,files,site:{asset,clean:()=>clean(game,tree)}};
}
export function newFolder(dir){
  eq(dirname(resolve(dir)),work);eq(realpathSync(dirname(dir)),work);
  const owner=/lead pid ([1-9][0-9]*); [0-9]+(?:xrCover|browser)[A-Za-z0-9]+ /.exec(read(join(work,'slot.lock/who.txt'),'utf8'))?.[1];
  assert(owner,'exclusive browser slot required');process.kill(+owner,0);
  space(16*1024*1024);mkdirSync(dir);
}
export function setup(p,mode){
  if(mode==='carry'||mode==='toss')
    return (mode==='carry'?hands:['left']).map(h=>[design(p,h,mode),script()]);
  return [[challenge(p,mode),arcScript()]];
}
// Keep the exact R595 input and capture programs. The readout of the
// connected pad can also report the actual instance and a few hand poses.
// Only read already-computed transforms. Don't pose or redraw the hand.
function instances(){
  const pad=window.__pads;
  let samples=0;
  window.__pads=(controller,hand)=>{
    const level=pad(controller,hand),c=window.__play.copies;
    const piece=code=>{
      const q=c.at(code),mesh=c.group.children.filter(m=>m.userData.prop===q.kind);
      if(mesh.length!==1)throw Error(code+' requires one surface');
      const m=mesh[0],index=c.list().filter(p=>p.kind===q.kind).findIndex(p=>p.code===code);
      if(index<0||index>=m.count)throw Error('missing instance '+code);
      const matrix=Array.from(m.instanceMatrix.array.slice(index*16,index*16+16));
      return {kind:q.kind,shown:q.shown,at:q.at,turn:q.turn,matrix,index,visible:m.visible,count:m.count};
    };
    const whole=piece('N31'),broken=piece('N31/broken');
    const visual={whole,broken};
    if(samples<10&&window.__game.things().hand?.carries==='N31'){
      let root=c.group;
      while(root.parent)root=root.parent;
      // The action glove is the same left mesh in both settings. Swapping
      // the light mirrors its parent; "hand: right" is always the torch.
      const glove=root.getObjectByName('hand: left');
      if(!glove?.isSkinnedMesh)throw Error('no glove on '+hand);
      let shown=true;
      for(let o=glove;o;o=o.parent)shown&&=o.visible;
      if(shown){
        const world=glove.matrixWorld.clone();
        if((world.determinant()<0)!==(hand==='right'))throw Error('wrong grip mirror');
        const fromWorld=c.group.matrixWorld.clone().fromArray(whole.matrix).premultiply(c.group.matrixWorld).invert();
        const v=glove.position.clone(),points=[];
        for(let i=0;i<glove.geometry.attributes.position.count;i++){
          glove.getVertexPosition(i,v).applyMatrix4(world).applyMatrix4(fromWorld);
          points.push(...v.toArray().map(x=>Math.round(x*100000)));
        }
        visual.glove={hand,mesh:glove.name,points,scale:100000,world:world.toArray()};
        samples++;
      }
    }
    return {...level,visual};
  };
}
export const observeCopies=';('+observe.toString()+')();('+instances.toString()+')();';
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,game,tree,out,...more]=process.argv.slice(2);
  assert(['pin','carry','toss','low','high'].includes(mode));eq(more,[]);
  const b=await compile(game,tree);
  console.log('Pinned package '+JSON.stringify(b.summary));
  if(mode!=='pin'){
    newFolder(out);
    b.iwer=read('node_modules/iwer/build/iwer.min.js');
    eq([sha(b.iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
    const visits=setup(await plan(),mode),browser=await launch();
    try{
      eq(browser.version(),'159.0.8154.6');
      for(const [cfg,program] of visits){
        console.log('Visit',cfg.name,hash(cfg),sha(program));
        await record(cfg,program,observeCopies,out,browser,b);
      }
    }finally{await browser.close();}
  }
  b.site.clean();process.exit(0);
}
