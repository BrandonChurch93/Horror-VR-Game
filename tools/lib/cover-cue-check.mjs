// R396/R397: the two removable covers must be the only changes in the drawing
// and the pull. This is an isolated comparison of way.js in the three-file XR
// patch. Test the real integration with cover-reach-check and the emulator.
// node tools/lib/cover-cue-check.mjs <fresh-tag> <before-sha> [<candidate-sha>]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {createServer} from 'vite';
import {Scene} from 'three';
const {makeBody}=await import(resolve('src/game/body.js'));
const {BODY_DT}=await import(resolve('src/core/time.js'));
const {loadWorld}=await import(resolve('tools/lib/world-node.mjs'));

const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trimEnd();
const [tag,prior,trial=git('rev-parse','HEAD')]=process.argv.slice(2);
const src='src/xr/way.js',dst='out/work/cover-cue-'+tag+'.json';
assert(tag&&/^[A-Za-z0-9-]+$/.test(tag)&&!existsSync(dst));
const inputs=['src','data','config','public','index.html','package.json','package-lock.json','vite.config.js'];
for(const id of [prior,trial]){
  assert(/^[a-f0-9]{40}$/.test(id));
  assert.equal(git('rev-parse',id+'^{commit}'),id);
  assert.equal(git('diff','--name-only',id,'--',...inputs,':!'+src,':!src/xr/hands.js',':!src/xr/index.js'),'','unrelated game input');
}
assert(!git('status','--porcelain','--',...inputs));
assert.equal(git('rev-parse','HEAD'),trial,'run from the candidate');
assert.equal(git('diff','--name-only',prior,trial,'--',...inputs),'src/xr/hands.js\nsrc/xr/index.js\nsrc/xr/way.js');
assert(git('show',trial+':src/xr/index.js').includes("hands.noThingAt((f) => f.kind === 'hide' && way.absent(f.o, !!f.open))"));
assert(!git('show',prior+':src/xr/index.js').includes('hands.noThingAt'));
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
const row=(api,h,light,mode,after)=>{
  const {XR,makeWay,makeHide}=api,scene=new Scene();
  XR.hands.light=light;
  const exit=mode==='exit',approach=mode.startsWith('pass-'),open=mode!=='shut'&&mode!=='pass-shut';
  // Consistent focus and night flags, plus separate pass-by tests without a focus.
  const hideOpen=new Uint8Array(body.hides.length).fill(Number(open));
  const {lookOut}=makeHide({scene}),way=makeWay({scene,game:{body,session:{night:{hideOpen}}},lookOut});
  const absent=after&&!open&&h.coverGoneWhenShut;
  if(after)assert.equal(way.absent(h),absent);
  const b={steps:0,phase:exit?'hidden':'free',hidden:exit?h.i:-1,
    focus:exit||approach?null:{kind:'hide',o:h,open}};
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
    const s=way.state();
    if(after){
      assert.deepEqual(s.absent,open?[]:['H19','H21']);
      assert.deepEqual(s.covers,{H19:{cover:'curtain',goneWhenShut:true},H21:{cover:'coats',goneWhenShut:true}});
      delete s.absent;delete s.covers; // verified diagnostic fields, absent from the control
    }
    if(absent){
      assert.equal(use,null);assert(!way.holds()&&!s.near&&!s.cur&&!s.drawn&&!s.last);
      assert.equal(s.pulses,0);assert.deepEqual(shapes(),[]);
    }else{
      assert.equal(s.drawn?.code,h.code);assert.equal(s.drawn.mode,exit?'out':'in');
      assert(shapes().length>0);
    }
    frames.push({stage,use,holds:way.holds(),...s,shapes:shapes()});
  }
  draw(false);assert.equal(shapes().length,0);
  return {edge,frames};
};
const data={prior,trial,rows:0,frames:0,changed:[],same:0,heldBefore:0,heldAfter:0,hall:0};
for(const rooms of [false,true]){
  const a=await load(prior,rooms),b=await load(trial,rooms);
  for(const h of body.hides)for(const light of ['left','right'])for(const mode of ['entry','shut','exit','pass-open','pass-shut']){
    const old=row(a,h,light,mode,false),now=row(b,h,light,mode,true);
    const key=[rooms?'museum':'rooms=0',h.code,light,mode].join('/');
    const gone=['H19','H21'].includes(h.code)&&['shut','pass-shut'].includes(mode);
    assert.deepEqual(now.edge,old.edge,key);
    assert.equal(now.frames.length,old.frames.length);
    assert.equal(now.frames[0].grips.refused.length,0);
    if(!rooms)assert.deepEqual(now.frames[0].grips.given,{});
    if(gone){
      data.changed.push(key);
      for(const [i,f] of old.frames.entries()){
        const n=now.frames[i];assert.equal(n.stage,f.stage);
        assert(f.drawn&&f.shapes.length>0);assert(!n.drawn&&!n.holds&&!n.use);
        assert.deepEqual(n.grips,f.grips);
        if(f.stage==='grip'){
          assert(f.holds&&f.use&&f.pulses===1);
          data.heldBefore+=Number(f.holds);data.heldAfter+=Number(n.holds);
        }
      }
    }else{
      assert.deepEqual(now,old,key);data.same++;
      if(h.code==='H16')data.hall++;
    }
    data.rows++;data.frames+=now.frames.length;
  }
}
assert.equal(data.rows,23*2*2*5);assert.equal(data.frames,23*2*2*(9*3+2));
assert.equal(data.changed.length,2*2*2*2);assert.equal(data.same,data.rows-data.changed.length);
assert.equal(data.hall,2*2*5);assert.equal(data.heldBefore,2*2*2);assert.equal(data.heldAfter,0);
writeFileSync(dst,JSON.stringify(data,null,2)+'\n',{flag:'wx'});
console.log('XR cue module pairs:',data.rows,'frames',data.frames,'identical',data.same,'H16 identical',data.hall);
console.log('Only on a shut night, walking by or at the spot:',data.changed.join(', '));
console.log('Absent-cover grips:',data.heldBefore,'to',data.heldAfter);
console.log('COVER CUE PASS');
