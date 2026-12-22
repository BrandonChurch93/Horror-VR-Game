// R568. Component bench, NOT another full night or a rendered test.
// Drive the real input reader, handedness switch, source and fix.step.
// Mount the room GLBs. Select one job stage at a time, holding the
// fixture and its timer fixed. Separate XR visits prove actual scoring.
// Run from the tested checkout: node PATH/tree-xr-gap-keys.mjs original|trial
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import * as T from 'three';
import {map,hash} from './listener-walk.mjs';
import {shift} from './tree-xr-device.mjs';
import {mount} from './tree-xr-armour.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const current=name=>import(pathToFileURL(resolve(name)).href);
const {makeInput,makeSource}=await current('src/xr/input.js');
const {readOptions,XR}=await current('src/xr/numbers.js');
const {engine}=await current('tools/lib/dock-throw-replay.mjs');
const rooms=Object.values(JSON.parse(read('data/rooms.json'))).flatMap(r=>r.own_things??[]);
const jobs={J3:1,J5:1,J6:4,J10:2,J11:1};
const vec=a=>new T.Vector3(...a),sides=['left','right'];
const tests=[
  ['hover',-.03],['ghost',-.03,'grip'],['back above',-.03],['too short',.005],
  ['press',.008],['gap',.008,'grip'],['still missing',.008,'grip'],['resumed',.008],
  ['lost ray',.008,'ray'],['lamp lost grip',.008,'lamp'],['lift',-.03],
  ['no grip space',.008,'only'],['no grip space lifted',-.03,'only'],['through',.13]
];
function setup(api,scene,code,i){
  const m=map.jobs.find(o=>o.code===code),move=rooms.find(o=>o.code===code&&o.move).move;
  const o={...m,z:m.y,wz:m.wy},w=move.map(p=>p.share??1),sum=w.reduce((a,b)=>a+b,0);
  let total=0;
  const grips=move.map((p,j)=>{
    const body=p.body+'@'+code,b=api.propBody(body),lo=total/sum;
    eq(p.from,p.kind==='turn'?-90:0);total+=w[j];
    return {body,code,kind:p.kind,lo,hi:total/sum,back:p.kind==='slide',at:b.localToWorld(vec(p.grip)).toArray(),
      inTurn:i===j,value:p.from,progress:0};
  });
  const job={code,secs:o.secs,prog:grips[i].lo*o.secs,fixedAt:-1};
  const game={body:{jobs:[o]},things:{grips:()=>grips},session:{night:{jobs:[job]}}};
  const fix=api.makeFix({scene,game});fix.frame({presenting:true,at:[o.x,o.z],dt:1});
  const p=fix.state().pieces[code],q=p.parts[i];
  eq([p.turn,p.broken,p.real,p.drawn,q.kind,q.measured],[i,true,true,false,'button',true],code);
  eq(p.parts.filter(t=>t.kind==='button').length,jobs[code]);
  const [nx,ny,nz]=q.looks;assert(Math.abs(ny)<1e-6);
  const yaw=Math.atan2(nx,nz),origin=[o.x,0,o.z];
  const state={yaw,rx:o.x,ry:0,rz:o.z,head:{x:o.x,y:1.62,z:o.z}};
  const body={state,ask:()=>({move:[0,0],turn:[0,0],pace:'still',crouch:false})};
  const input=makeInput(),hands={tip:()=>XR.fix.tipGlove};
  const source=makeSource({input,body,hands,fix});
  const b={steps:0,phase:'free',focus:{kind:'job',o},cam:0,holding:-1};
  // Keep the world-space target intact for the independent tip check.
  const toRig=v=>v.clone().sub(vec(origin)).applyAxisAngle(new T.Vector3(0,1,0),-yaw);
  const pass=(hand,name,depth,loss)=>{
    const target=vec(q.face).addScaledVector(vec(q.looks),-depth);
    const grip=toRig(target).sub(vec(XR.fix.tipGlove)),ray=grip.clone().sub(vec(shift(hand)));
    const space=position=>({transform:{position,orientation:new T.Quaternion()}});
    const light=vec([.23,1.34,-.27]);
    const inputSources=sides.map(h=>({handedness:h,gamepad:{axes:[0,0,0,0],
      buttons:Array.from({length:7},()=>({value:0,pressed:false}))},
      targetRaySpace:space(h===hand?loss==='only'?grip:ray:light),
      gripSpace:h!==hand?space(light):loss==='only'?null:space(grip)}));
    const use=inputSources.find(p=>p.handedness===hand),lamp=inputSources.find(p=>p.handedness!==hand);
    const missing=loss==='grip'?use.gripSpace:loss==='ray'?use.targetRaySpace:loss==='lamp'?lamp.gripSpace:null;
    const reads=[];
    const wish=input.read({inputSources},{getPose(s){reads.push(s);return s===missing?null:s;}},{},1/60);
    eq(reads.length,loss==='only'?3:4);
    eq([wish.pads.left,wish.pads.right],[use.gamepad,lamp.gamepad]);
    eq(wish.hands.right.pos,light.toArray());
    const intent=source.read(b);b.steps++;
    const z=fix.state(),part=z.pieces[code],a=part.parts[i];
    eq([intent.grab,intent.throw,part.turn,part.use],[false,false,i,intent.use]);
    assert(intent.beam&&intent.beam.dir.every(Number.isFinite));
    if(loss==='ray')eq(z.hand,null);
    else if(loss!=='grip')eq(z.hand.tip.map(round),target.toArray().map(round));
    return {name,pressed:part.pressed,use:intent.use,depth:a.fromRest===null?null:round(a.fromRest),beam:intent.beam,
      tip:z.hand?.tip?.map(round)??null};
  };
  return {pass,part:q.body,face:q.face.map(round)};
}
export async function bench(trial){
  const {api}=await engine(),scene=new T.Scene();
  const models=await mount(api,['fire_reset','fire_silence','climate_reset','climate_dial','hoist_button','recorder_restart']);
  scene.add(models);scene.updateMatrixWorld(true);
  const rows=[],prior=XR.hands.light;
  try{
    for(const hand of sides){
      readOptions('?xrlight='+(hand==='left'?'right':'left'));assert.notEqual(XR.hands.light,hand);
      for(const [code,n] of Object.entries(jobs))for(let i=0;i<n;i++){
        const {pass,part,face}=setup(api,scene,code,i),id=part+' '+hand;
        const rowsAt=tests.map(t=>pass(hand,...t)),first=rowsAt[0];
        const wanted=['press','resumed','lamp lost grip','no grip space'];
        for(const [j,row] of rowsAt.entries()){
          const [name,depth,loss]=tests[j];
          const active=wanted.includes(name)||(!trial&&loss==='grip');
          eq([row.use,row.pressed],[active,active?i:-1],id+' '+name);
          eq(row.beam,first.beam,id+' flashlight');
          if(loss==='ray'||(trial&&loss==='grip'))eq(row.depth,null,id+' absent');
          else eq(row.depth,round(depth+(loss==='grip'?shift(hand)[2]:0)),id+' depth');
        }
        const trace=rowsAt.map(({use,pressed,depth,...other},j)=>tests[j][2]==='grip'?other:rowsAt[j]);
        rows.push({code,i,hand,part,face,cases:rowsAt.length,passing:rowsAt.filter(r=>r.use).length,
          ghost:rowsAt[1].use,still:rowsAt[6].use,stable:hash(trace),all:hash(rowsAt)});
        scene.remove(...scene.children.filter(q=>q!==models));
      }
    }
  }finally{readOptions('?xrlight='+prior);}
  eq([rows.length,new Set(rows.map(q=>q.part)).size,rows.reduce((a,b)=>a+b.cases,0)],[18,9,252]);
  return {trial,tests,rows};
}
export function compare(a,b){
  eq([a.trial,b.trial],[false,true]);eq(a.tests,tests);eq(b.tests,tests);
  eq([a.rows.length,b.rows.length],[18,18]);
  const seen=new Set();
  for(const [i,x] of a.rows.entries()){
    const y=b.rows[i],same=({passing,ghost,still,all,...rest})=>rest;
    eq(same(y),same(x));assert.notEqual(x.all,y.all);
    eq([x.cases,x.passing,y.passing,x.ghost,y.ghost,x.still,y.still],[14,7,4,true,false,true,false]);
    assert(sides.includes(x.hand)&&x.i<jobs[x.code]);
    const key=x.part+' '+x.hand;
    assert(!seen.has(key));seen.add(key);
  }
  const partial=tests.filter(t=>t[2]==='grip').length,per=tests.length;
  return {hands:sides,buttons:seen.size/2,each:seen.size*per,changed:seen.size*partial,stable:seen.size*(per-partial),
    original:hash(a),trial:hash(b)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...args]=process.argv.slice(2);eq(args,[]);assert(['trial','original'].includes(mode));
  const result=await bench(mode==='trial');
  console.log(JSON.stringify(result));console.log('Checked both hands on nine buttons',hash(result));
}
