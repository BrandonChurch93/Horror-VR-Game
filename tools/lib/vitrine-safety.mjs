// R678: run the exact two XR dispatchers with every place and job.
// Exercise selection and release separately from the pixel tests.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import * as THREE from 'three';
import {game,delivery} from './vitrine-id.mjs';
import {game as previous,delivery as old} from './casket-id.mjs';
import {fixture,alternate} from './vitrine-source.mjs';
const eq=assert.deepStrictEqual,files=process.argv[2]==='--checkouts',second=process.argv[2]==='--second';
eq(process.argv.slice(2),files?['--checkouts']:second?['--second']:[]);
const map=JSON.parse(readFileSync('data/map.json'));
const sha=b=>createHash('sha256').update(JSON.stringify(b)).digest('hex');
const paths=delivery.paths,prior=[...old.blobs,'a2cb1c05259151644970ab124555d4e781c1fc5a'];
const prepared=second?alternate():fixture();
const pins=second?['28c5f249b57a9846444b29fba3dbaab3fae38c30','9351c11683adc71fc6a6c2b0776f4ec6509632f8','edf5ed18cd0501d4f1762726feeb172f3c8e5edb']:delivery.blobs;
const read=(fresh,k)=>{
  const b=fresh?(files?readFileSync('out/work/trial525/'+paths[k]):Buffer.from(prepared[paths[k].slice(4,-3)])):
    execFileSync('git',['show',previous+':'+paths[k]]);
  eq(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),(fresh?pins:prior)[k]);
  return b.toString();
};
const field=(s,x,y)=>{
  const i=s.indexOf(x),j=s.indexOf(y,i);assert(i>=0&&j>i,x);return s.slice(i,j);
};
const pen={measureText:s=>({width:s.length*11}),clearRect(){},strokeText(){},fillText(){}};
const page={createElement:name=>{eq(name,'canvas');return {getContext:()=>pen};}};
async function build(fresh){
  const src=read(fresh,0),words=read(fresh,2);
  const {XR}=await import('data:text/javascript;base64,'+Buffer.from(read(fresh,1)).toString('base64'));
  const maker=new Function('THREE','XR','document',
    words.slice(words.indexOf('const PX')).replace('export function makeWords','function makeWords')+'\nreturn makeWords;');
  const make=()=>maker(THREE,XR,page)({scene:new THREE.Scene()});
  const dispatch=new Function('gb','wish','w','XR','tabletDock','words','G','renderer','promptEyes',
    field(src,'const fNow = gb.state.focus','// (R627)')+
    field(src,'const faultLine =','// (R647)')+
    (fresh?field(src,'const caseView =','words.frame({ caseView'):'const caseView=null;')+
    'return [aboutNow,caseView];');
  return {make,dispatch,XR};
}
const base=await build(false),next=await build(true),both=[base,next];
const priorRules=structuredClone(next.XR);delete priorRules.words.caseLine;eq(priorRules,base.XR);
const c=next.XR.words.caseLine;
eq([c.down,c.back,c.inside,c.floor],[28,22,.99,.3]);
const lens={head:[0,1.62,0],whole:()=>true};
const routes=[],keys=new Set([null]);
function route(focus,visible,u={}){
  const gb={state:{focus,phase:'free',holding:-1,prompt:'Grip',...u.state}};
  const wish={panel:{on:!!u.panel}},w={prompt:'Grip',said:null,...u.display};
  const renderer={xr:{getCamera:()=>({cameras:[0,1]})}};
  const G={tablet:{group:{visible}}};
  const got=both.map(({dispatch,XR})=>{
    let count=0,asked=0;const placed=[];
    const [name,selected]=dispatch(gb,wish,w,XR,()=>{count++;return visible?'drawn':null;},
      {dockAt:x=>placed.push(x)},G,renderer,cams=>{eq(cams,[0,1]);asked++;return lens;});
    eq(placed.length,1);eq(asked,+!!selected*+!visible);if(selected)eq(selected,visible?'drawn':lens);
    return [name,count,placed[0],!!selected];
  });
  const own=!u.panel&&!w.said&&!!w.prompt&&w.prompt===gb.state.prompt&&gb.state.holding<0&&gb.state.phase==='free';
  const fault=focus?.kind==='job'&&focus.left>0&&!!w.prompt&&w.prompt===gb.state.prompt;
  const dock=fault||got[0][0]==='H17',yes=own&&fault&&focus.o.code==='J7'&&(second||!visible);
  eq(got[0].slice(1),[+dock,dock&&visible?'drawn':null,false]);
  eq(got[1],[...got[0].slice(0,3),yes]);routes.push(got);keys.add(got[0][0]);
}
const places=[null,...map.hides.flatMap(o=>[false,true].map(open=>({kind:'hide',o,open}))),
  ...map.switches.map((o,i)=>({kind:'switch',o:{...o,i}})),
  ...map.jobs.flatMap(o=>[0,1].map(left=>({kind:'job',o,left})))];
for(const f of places)for(const visible of [false,true]){
  for(const x of [{},{state:{holding:0}},{state:{phase:'hidden'}},{state:{phase:'entering'}},
    {display:{said:'Wait'}},{display:{prompt:null}},{display:{prompt:'Other'}},{panel:true}])route(f,visible,x);
}
eq(routes.filter(r=>r[1][3]).length,second?2:1);eq(keys.size,75);
console.log('Dock routes',routes.length,sha(routes));
const radians=Math.PI/180;
const step=(world,key,angle,travel,pitch=-39,view=lens)=>{
  const head=[travel,1.62,0],yaw=angle*radians;
  const args={screen:null,prompt:{lines:[{text:'Turn the key'}]},head,yaw,pitch:pitch*radians,about:key,
    caseView:view&&{...view,head}};
  const before=sha(args);world.frame(args);eq(sha(args),before);
  const mesh=world.boards.small.mesh;mesh.updateMatrixWorld();
  return [world.where().prompt,mesh.matrixWorld.toArray(),world.state.prompt];
};
const stats=[],diff=[];
for(const key of keys)for(const sign of [-1,1])for(const [turn,walk] of [[21.99,0],[22.01,0],[0,.39],[20,.39],[0,.41],[35.01,0]]){
  const oldNew=both.map(({make})=>{
    const world=make();step(world,key,0,0);
    const draw=()=>step(world,key,turn*sign,-walk*sign);
    const pos=draw();eq(draw(),pos);
    world.frame({screen:null,prompt:null,head:lens.head,yaw:0,about:null});
    eq(world.where().prompt,null);return [pos,step(world,'H17',0,0)];
  });
  eq(oldNew[0][1],oldNew[1][1]);if(key!=='J7')eq(...oldNew);
  else{assert.notDeepEqual(...oldNew);diff.push([key,sign,turn,walk]);}
  stats.push(oldNew);
}
eq(diff.length,12);
const world=next.make(),draw=a=>step(world,'J7',0,0,-a);
const approach=draw(0),down=draw(28.01);
assert.notDeepEqual(approach,down);eq(draw(22.01),down);eq(draw(21.99),approach);
eq(draw(27.99),approach);eq(draw(28.01),down);
const plain=step(base.make(),'J7',0,0);
for(const view of [null,{whole:()=>false}]){
  eq(step(world,'J7',0,0,-39,view),plain);eq(draw(39),down);
}
world.hide();eq(draw(25),approach);
eq(step(world,'J1',0,0),step(base.make(),'J1',0,0));
console.log('Case safety',keys.size,stats.length,diff.length,sha(stats));
