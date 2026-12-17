// R427. Compare only the hand-edge module between two commits. This checks Three objects
// and gesture results, not pixels, the night itself or a headset. Run at repository root.
// node tools/lib/way-cue-check.mjs <unused-tag> <before-sha> [<candidate-sha>]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {createServer} from 'vite';
import {Scene} from 'three';
import {makeBody} from '../../src/game/body.js';
import {BODY_DT} from '../../src/core/time.js';
import {loadWorld} from '../../tools/lib/world-node.mjs';

const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trimEnd();
const [tag,prior,trial=git('rev-parse','HEAD')]=process.argv.slice(2);
const src='src/xr/way.js',dst='out/work/way-cue-'+tag+'.json';
assert(tag&&/^[A-Za-z0-9-]+$/.test(tag)&&!existsSync(dst));
const inputs=['src','data','config','public','index.html','package.json','package-lock.json','vite.config.js'];
for(const id of [prior,trial]){
  assert(/^[a-f0-9]{40}$/.test(id));
  assert.equal(git('rev-parse',id+'^{commit}'),id);
  assert.equal(git('diff','--name-only',id,'--',...inputs,':!'+src),'','run at matching game inputs');
}
assert(!git('status','--porcelain','--',...inputs));
assert.equal(git('diff','--name-only',prior,trial,'--',...inputs),src);
const json=p=>JSON.parse(readFileSync(p)), {nav,sight}=loadWorld('data',{losTable:false,keep:1500});
const body=makeBody({map:json('data/map.json'),rules:json('config/rules.json'),nav,sight,free:new Uint8Array(readFileSync('data/free.u8'))});
assert.equal(body.hides.length,23);

// Import each unmodified module with a fresh module cache. The only page input is ?rooms=0.
async function load(id,rooms){
  let count=0;
  const server=await createServer({configFile:false,publicDir:false,appType:'custom',
    server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true},
    plugins:[{name:'one-edge',enforce:'pre',load(file){
      if(file===resolve(src)){count++;return git('show',id+':'+src);}
    }}]});
  assert(!('location' in globalThis));
  try{
    globalThis.location={search:rooms?'':'?rooms=0'};
    const {makeWay}=await server.ssrLoadModule('/'+src);
    const {makeHide}=await server.ssrLoadModule('/src/xr/hide.js');
    const {XR}=await server.ssrLoadModule('/src/xr/numbers.js');
    assert.equal(count,1);
    return {makeWay,makeHide,XR};
  }finally{delete globalThis.location;await server.close();}
}
const row=(api,h,light,mode)=>{
  const {XR,makeWay,makeHide}=api,scene=new Scene();
  XR.hands.light=light;
  const {lookOut}=makeHide({scene}),way=makeWay({scene,game:{body},lookOut});
  const exit=mode==='exit',approach=mode==='approach';
  const b={steps:0,phase:exit?'hidden':'free',hidden:exit?h.i:-1,
    focus:exit||approach?null:{kind:'hide',o:h,open:mode==='entry'}};
  const edge=way.edgeOf(h,exit?'out':'in'),p=edge.rest;
  const d=XR.way.grip,offset=n=>[p[0],p[1]+n,p[2]];
  const end=edge.way?p.map((v,k)=>v+edge.way[k]*edge.need):p;
  const draw=(presenting=true)=>way.frame({b,presenting,dt:BODY_DT,head:[edge.mid[0],edge.mid[2]]});
  const shapes=()=>way.group.children.filter(m=>m.visible&&way.group.visible).map(m=>({
    name:m.name,pos:m.position.toArray(),size:m.scale.toArray(),rot:m.quaternion.toArray(),
    colour:m.material.color.getHex(),tint:m.material.emissive?.getHex(),glow:m.material.emissiveIntensity
  }));
  const stages=approach?[['passing',null,false]]:[
    ['away',offset(d+.001),false],['outside',offset(d+.001),true],['closed move',p,true],
    ['near',offset(d-.001),false],['grip',p,true],['travel',end,true],['stay',end,true],
    ['release',end,false],['lost',null,false]
  ];
  const frames=[];
  for(const [stage,grip,grab] of stages){
    b.steps++;
    const use=way.step(b,grip?{left:{grip}}:null,{grab});draw();
    const s=way.state();assert.equal(s.drawn?.code,h.code);assert.equal(s.drawn.mode,exit?'out':'in');
    frames.push({stage,use,holds:way.holds(),...s,shapes:shapes()});
  }
  draw(false);assert.equal(shapes().length,0);
  return {edge,frames};
};
const data={prior,trial,records:[],rows:0,frames:0,changed:[],negatives:[]};
function orientation(edge,expected){
  if(!edge)return;
  assert.equal(!!edge.upright,expected);
  delete edge.upright;
}
for(const rooms of [false,true]){
  const a=await load(prior,rooms),b=await load(trial,rooms);
  for(const h of body.hides)for(const light of ['left','right'])for(const mode of ['entry','shut','exit','approach']){
    const old=row(a,h,light,mode),now=row(b,h,light,mode);
    const key=[rooms?'museum':'rooms=0',h.code,light,mode].join('/');
    const changed=rooms&&h.code==='H16'&&mode!=='exit';
    assert.equal(now.frames.length,old.frames.length);
    orientation(now.edge,changed);
    assert.deepEqual(now.edge,old.edge,key);
    assert.equal(now.frames[0].grips.refused.length,0);
    if(!rooms)assert.equal(Object.keys(now.frames[0].grips.given).length,0);
    for(const [i,current] of now.frames.entries()){
      const before=old.frames[i];
      orientation(current.cur,changed);orientation(current.drawn,changed);
      if(changed){
        const cue=current.shapes.find(m=>m.name==='way edge'),was=before.shapes.find(m=>m.name==='way edge');
        const {long,thick}=b.XR.way.bar;
        assert.deepEqual(was.size,[long,thick,thick]);
        assert.deepEqual(cue.size,[thick,long,thick]);assert.deepEqual(cue.rot,[0,0,0,1]);
        assert.notDeepEqual(cue.rot,was.rot);
        // Only the explicitly verified transform is permitted to differ.
        cue.size=was.size;cue.rot=was.rot;
      }
      assert.deepEqual(current,before,key+'/'+current.stage);
      if(['outside','closed move'].includes(current.stage))assert(!current.holds&&!current.use);
      if(mode==='shut'&&h.coverGoneWhenShut&&current.stage==='grip'&&current.holds)data.negatives.push(key);
      data.frames++;
    }
    if(changed)data.changed.push(key);
    data.rows++;
    if(h.code==='H16'&&mode==='entry')data.records.push({key,point:old.edge.rest,reach:b.XR.way.grip,travel:old.edge.need,
      actions:old.frames.filter(f=>f.use).map(f=>f.stage)});
  }
}
assert.equal(data.changed.length,6);
assert.equal(data.rows,23*2*2*4);
assert.equal(data.frames,23*2*2*(9*3+1));
writeFileSync(dst,JSON.stringify(data,null,2)+'\n',{flag:'wx'});
console.log('Shape and input pairs',data.rows,'frames',data.frames,'orientation differences:',data.changed);
console.log('Held grips at absent covers in the forced-shut control, not a fix:',data.negatives);
console.log('WAY CUE PASS');
