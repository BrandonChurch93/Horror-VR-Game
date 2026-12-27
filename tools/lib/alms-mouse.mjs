// R764. Separate, original desktop control. Use the game's mouse parser
// and old fixed wall aim. Neither the rejected collision table nor the
// rejected change of release origin is part of this test.
// node tools/lib/alms-mouse.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read,existsSync} from 'node:fs';
import * as T from 'three';
import {prepare} from './tins-route.mjs';
import {map,hz,nav,per,rules,world,hash,sha,sim} from './listener-walk.mjs';
import {hall,form,wallsAt} from './alms-contact.mjs';
import {mount} from './alms-object.mjs';
import {height} from './alms-input.mjs';
import {drive} from './throw-controls.mjs';
import {choose,measure,throwLine} from './throw-line.mjs';
import {plan} from './noise-route.mjs';
import {survey} from './patrol-map.mjs';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import * as words from '../../src/game/input.js';
import {makeBank} from '../../src/audio/bank.js';
import {PLAY} from '../../src/audio/table.js';
import {XR} from '../../src/xr/numbers.js';
import {installed} from './rush-build.mjs';

const eq=assert.deepStrictEqual;
const data={map,nav,sight:world.sight,rules,sim,free:new Uint8Array(read('data/free.u8')),
  makeBody,makeKeyboardMouse:words.makeKeyboardMouse,openSession};
function prepareDesk(pool){
  // Use the retained installed package, not a different build left
  // in root dist. For a fresh checkout, build dist first. Every room
  // must agree with both the public payload and the source inventory.
  const root='out/work/live575/',file=root+'receipt.json',retained=existsSync(file);
  if(retained)eq(JSON.parse(read(file)).summary,installed);
  const rooms=JSON.parse(read('data/rooms.json'));
  const g=survey({read(path){
    const file=path.slice(path.indexOf('/')+1);
    const info=Object.values(rooms).find(o=>o.file===file);assert(info);
    const bytes=read(retained&&path.startsWith('dist/')?root+path:path);
    eq([bytes.length,sha(bytes)],[info.bytes,info.sha256]);return bytes;
  }},data),body=makeBody(data);
  const route=(a,b)=>{
    eq(a,g.start);
    const list=[b];assert(g.parent[b]>=0&&g.parent[a]===a);
    for(let k=b;k!==a;k=g.parent[k]){assert(list.length<=g.parent.length);list.push(g.parent[k]);}
    list.reverse();
    return list.filter((k,j)=>j&&(j===list.length-1||k-list[j-1]!==list[j+1]-k));
  };
  const m={g,data,hz,period:per,body,route};
  const {i,code,kind,node}=body.makers[28],p=map.noise[i];
  const f={code,i,kind,node,room:p.room,what:p.name,takes:p.throw,radius:rules.noise[p.reach],how:'throw'};
  // This route-finding body has no renderer. drive() builds Things on
  // each new body; inspect() checks the fitted height on every frame.
  eq([code,f.room,f.takes,pool.clatter.box[1][1]],['N29','lobby','coins',height]);
  const r=plan(m,f),cmd=choose(m,r.p,height,'mouse','wall'),bank=makeBank();
  assert(bank.has('land.N29'));
  const base={m,api:{...pool.api,XR,words,bank,PLAY},props:JSON.parse(read('data/props.json')),
    copies:pool.props.copies,room:hall(pool),pool};
  return delta=>{
    const aim=delta?throwLine(m,r.p,height,'mouse','wall',cmd.yaw+delta*Math.PI/180):cmd;
    const item={...f,height,model:kind,paths:{'mouse-wall':aim}};
    return {...base,routes:new Map([[code,{...r,item}]])};
  };
}

function play(lab,swap,quiet,install){
  const {pool,room}=lab,probe=[],contacts=[],modelAt=new Map(),old=pool.old[0],k=pool.index;
  let model,trial;
  function sample(q,things,s){
    const ref=new T.Matrix4();old.getMatrixAt(k,ref);
    const before=pool.api.copyAt('N29');assert(before.shown);
    if(swap){
      trial??=install({pool,things,i:28,o:s.body.makers[28]});
      trial.sync();things.group.updateMatrixWorld(true);
      assert(!pool.api.copyAt('N29').shown&&trial.mesh.visible);
      // Copy matrices are Float32. The scene multiply can turn -0
      // into +0, as in the two controller comparisons.
      assert(trial.mesh.matrixWorld.elements.every((v,j)=>Number.isFinite(v)&&Math.fround(v)===ref.elements[j]));
    }
    const mesh=swap?trial.mesh:old,pos=swap?mesh.matrixWorld:ref;
    model??=form(mesh);
    const key=pos.elements.join('/');
    if(!modelAt.has(key))modelAt.set(key,wallsAt(model,pos,room));
    const {at,hits,floor}=modelAt.get(key);
    const v=[q.step,q.label,at,Object.keys(hits),floor];
    probe.push(v);if(Object.keys(hits).length)contacts.push(v);
    if(swap){
      trial.rest();eq(pool.api.copyAt('N29'),before);
      const back=new T.Matrix4();old.getMatrixAt(k,back);eq(back.elements,ref.elements);
    }
  }
  const action={method:'mouse',code:'N29',kind:'wall',quiet};
  let take;
  try{take=drive(lab,action,null,sample);}finally{trial?.remove();}
  const {row:r,command,states}=take;
  // "wall" identifies the fixed central aim and its two neighbours.
  // A neighbour can miss the grid stop but hit the drawn plaster. Do
  // not force such a trajectory into the blocked-arc audit.
  const kind=command.path.stop===null?'open':'wall';
  const check=quiet?null:measure(lab.m,{...r,command,kind});
  const poses=probe.filter(([,k])=>['take','held','release','blocked','floor','settled'].includes(k));
  const ids=[...new Set(contacts.flatMap(a=>a[3]))],first=contacts.at(0)??null,last=contacts.at(-1)??null;
  const result={swap,quiet,hash:hash(take),samples:hash(probe),contacts:hash(contacts),n:contacts.length,
    ids,first,last,poses,route:r.rooms,metres:r.metres,mark:r.mark,floor:r.floor,cue:r.due,voices:r.voices,check};
  eq(r.events.length,+!quiet);
  if(!quiet)eq([r.voices[0].key,states.at(-1).point[1]],['land.N29',0]);
  else assert(states.some(s=>s.holding===28)&&!states.some(s=>s.air));
  return {take,result};
}

// Compare against independent observations, not a classification made
// from the same path as measure(). A floor-height sample is not evidence
// of floor support. Count bottom vertices (including seams), not area.
function verify(r,delta){
  const [stop,mark,floor,cue,supported]={
    '0':[11,254,285,286,24],
    '-2.5':[null,252,283,286,25],
    '2.5':[3,255,286,301,24]
  }[delta];
  eq([r.mark,r.floor,r.cue,r.route],[mark,floor,cue,['office','lobby']]);
  const pose=k=>r.poses.find(v=>v[1]===k);
  eq(pose('take')[0],214);
  eq(pose('release')[0],mark);
  // The longer grid miss travels through more than plaster. The two
  // meshes both cross wood; only the stock drawing crosses the case.
  const extra=delta===-2.5&&!r.quiet?[0,1,6,7,8,9,10,11].map(i=>'lobby_wood:'+i):[];
  if(extra.length&&!r.swap)extra.push('lobby_case:0');
  eq(r.ids.filter(k=>!k.startsWith('lobby_plaster:')).sort(),extra.sort());
  eq(r.ids.includes('lobby_plaster:340'),!r.quiet);
  if(r.quiet){
    eq([r.voices,r.check],[[],null]);
    for(const p of r.poses)eq([p[2][1],p[4]],[1170,{}]);
    return;
  }
  eq([r.check.stop,r.check.steps,r.voices.length,r.voices[0].step],[stop,32,1,cue]);
  assert(r.check.miss<1e-9);
  eq(pose('release')[3],['lobby_plaster:270','lobby_plaster:789']);
  eq(!!pose('blocked'),stop!==null);
  if(stop!==null)eq(pose('blocked')[0],mark+stop-1);
  const at=pose('floor'),last=pose('settled');
  eq([at[0],at[2][1]],[floor,0]);eq(last.slice(2),at.slice(2));
  eq(at[4],r.swap?{lobby_floor:supported,unsupported:49-supported}:{lobby_floor:6,unsupported:6});
  assert(at[3].length>0);
}
export async function check(install=mount){
  const pool=await prepare('N29'),setup=prepareDesk(pool),records=[];
  const original=XR.hands.light;
  try{
    for(const delta of [0,-2.5,2.5]){
      const lab=setup(delta),[route]=lab.routes.values();
      const yaw=route.item.paths['mouse-wall'].yaw;
      eq([route.p.x,route.p.z,route.p.tilt],[26.55,34.85,-.18]);
      eq(yaw,1.598111622797119+delta*Math.PI/180);
      console.log('Station',delta,route.p.x,route.p.z,yaw,route.p.tilt);
      const rows=[];
      for(const quiet of [false,true]){
        const a=play(lab,false,quiet,install),b=play(lab,true,quiet,install);
        eq(a.result.hash,b.result.hash);
        for(const r of [a,b]){
          verify(r.result,delta);records.push(r.result);
          console.log('Desktop',delta,JSON.stringify(r.result));
        }
        rows.push(a.take);
      }
      const [a,b]=rows;
      eq(a.row.physics,b.row.physics);eq(a.row.beats,b.row.beats);
      const commands=structuredClone(a.commands);
      eq(commands.filter(c=>c.label==='release').length,1);
      commands.find(c=>c.label==='release').press=false;
      eq(commands,b.commands);
    }
  }finally{XR.hands.light=original;}
  console.log('Mouse',hash(records));
  return records;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);await check();
}
