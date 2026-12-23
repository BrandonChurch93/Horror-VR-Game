// VR 524. Check proposed H6-only reflow in memory. No write or installed
// change. Geometric exclusion test, not new imagery or an eye test.
// node tools/lib/staff-tight-board.mjs out/work/turn474
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import * as THREE from 'three';
import {map,rules,nav,world,sha,hash} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {XR as active} from '../../src/xr/numbers.js';
import {manifest} from './trolley-right-live.mjs';

const eq=assert.deepStrictEqual,rad=Math.PI/180;
const src=k=>read('src/xr/'+k+'.js','utf8');
const replace=(s,old,next)=>{
  eq(s.split(old).length,2,old);return s.replace(old,()=>next);
};
function after(s,key,text){
  const row=s.split('\n').filter(l=>l.includes(key));eq(row.length,1,key);
  return replace(s,row[0],row[0]+'\n'+text);
}
const blob=s=>createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0'+s).digest('hex');
function propose(){
  let numbers=replace(src('numbers'),'    inSpot: {',[
    "    // (R622) tight: in H6 the body's own line for the hand at the edge is no wider than 'text' m on the front wall, its letters 'size' of the board's height, its middle at most 'mid' m to the side of the hand that uses",
    '    inSpot: {'].join('\n'));
  numbers=replace(numbers,'clearTurn: [12, 35]','clearTurn: [12, 35], tight: { H6: { text: 0.155, mid: 0.015, size: 0.25 } }');
  let words=replace(src('words'),'wrap(g, l.text, W - 2 * pad)','wrap(g, l.text, l.max > 0 ? Math.min(W - 2 * pad, W * l.max) : W - 2 * pad)');
  words=after(words,'const aside =',[
    "  // (R622) the side of the hand that uses along the front wall's own right (1, -1; 0: none) and the most, m, the prompt's middle goes to that side",
    "  let tightS = 0, tightM = 0;",
    "  const tight = (o) => { tightS = o ? Math.sign(o.side) || 0 : 0; tightM = o ? +o.mid || 0 : 0; };"].join('\n'));
  words=replace(words,'const c = c0 + t * t','const c1 = c0 + t * t');
  words=after(words,'const c1 = c0 + t * t',[
    "    // (R622) on the opening's wall the middle follows the view as before but stops tightM to the tight side: no step",
    "    const c = w.k === 0 && tightS ? (tightS > 0 ? Math.min(c1, tightM) : Math.max(c1, -tightM)) : c1;"].join('\n'));
  words=replace(words,'where, aside, boards:','where, aside, tight, boards:');
  let index=replace(src('index'),'function boards(w) {','function boards(w, tight = null) {');
  index=replace(index,': boards(w)), head:',': boards(w, tight)), head:');
  index=after(index,'words.aside(spot',[
    "      // (R622) H6's line at the edge (words.inSpot.tight): its numbers, and the side of the hand that uses for words.js",
    "      const tight = spot && gb.state.phase === 'hidden' && hide.state.on && !gb.state.tablet && way.atEdge(spot.code) && !!w.prompt && w.prompt === gb.state.prompt ? XR.words.inSpot.tight?.[spot.code] ?? null : null;",
    "      words.tight(tight ? { side: (([lx, lz]) => Math.sign(lx * Math.cos(hide.state.look) - lz * Math.sin(hide.state.look)))(way.edgeOf(spot, 'out').left2), mid: tight.mid } : null);"].join('\n'));
  index=replace(index,'    if (w.prompt) lines.push({ text: w.prompt, size: 0.28 });',[
    "    if (w.prompt) {",
    "      // (R622) tight spot: no line wider than 'text' m on the front wall; the night's line at a shut edge, inside, in two short lines",
    "      const max = tight ? tight.text * XR.words.prompt.far / (XR.hide.far * XR.words.prompt.width) : 0, m = tight ? /^(\\S+ (?:grip|trigger)) (?:on|at) the edge, pushed open: (.+)$/.exec(w.prompt) : null;",
    "      if (max) for (const l of lines) l.max = max;",
    "      if (m) lines.push({ text: m[1] + ',', size: tight.size, max, gap: 0.3 }, { text: 'push: ' + m[2], size: tight.size, max });",
    "      else lines.push(max ? { text: w.prompt, size: 0.28, max } : { text: w.prompt, size: 0.28 });",
    "    }"].join('\n'));
  const ids=[numbers,words,index].map(blob);
  eq(ids,['31ef906c90760a756f4e2acf5e2d03937abc6755','70bb126ff3c253ca66298b455f43f9bd66017259','0c2d5b6043817ca29774d9104ad9777cf9c7e865']);
  return {numbers,index,words,ids};
}
const trial=propose();
console.log('VR524 blobs',JSON.stringify(trial.ids));

const [base,...more]=process.argv.slice(2);assert(base);eq(more,[]);
const {XR:candidate}=await import('data:text/javascript;base64,'+Buffer.from(trial.numbers).toString('base64'));
const limit=candidate.words.inSpot.tight.H6;
eq(limit,{text:.155,mid:.015,size:.25});
const waySrc=src('way'),hideSrc=src('hide');
const {hides}=makeBody({map,rules,nav,sight:world.sight,free:Uint8Array.from(read('data/free.u8'))});
eq(hides.length,23);const h6=hides[5];eq(h6.code,'H6');
const rooms=JSON.parse(read('data/rooms.json'));
function build(index,wordsSrc,XR){
const block=(start,end)=>{
  const i=index.indexOf(start),j=index.indexOf(end,i+start.length);assert(i>0&&j>i);
  return index.slice(i,j);
};
const boards=block('  function boards(w','  // The catch. The flat');
const adapter=block('words.aside(spot','words.frame({')+index.split('\n').find(s=>s.includes('words.frame({'));
const draw=new Function('spot','gb','wish','w','words','hide','b','way','XR','"use strict";\n'+boards+'\n'+adapter);
const view=new Function('live','XR','return '+block('(kind) => {\n    const h = live.stage?.hide',' });\n  const fix ='));
// No browser here. The canvas only satisfies makeWords' text-measurement
// dependency. No test of a glyph or of headset legibility uses this pen.
const pen=new Proxy({measureText:s=>({width:s.length*11})},{get:(o,k)=>o[k]??(()=>{})});
const doc={createElement:()=>({getContext:()=>pen})};

  const factory=(source,name)=>new Function('THREE','XR','ROOMS','document','"use strict";\n'+
    source.replace(/^import .*$/gm,'').replace('export function '+name,'function '+name)+'\nreturn '+name+';')(THREE,XR,rooms,doc);
  const scene=new THREE.Scene(),hide=factory(hideSrc,'makeHide')({scene,view:view(rules,XR)});
  const words=factory(wordsSrc,'makeWords')({scene});
  const way=factory(waySrc,'makeWay')({scene,game:{body:{hides}},lookOut:hide.lookOut});
  return (q,turn)=>{
    const spot=h6,light=q.prompt.startsWith('Left')?'right':'left',opts={};
    const {tablet=false,panel=false,on=true,enabled=true,phase='hidden',lean=0,forward=0}=opts;
    const label=q.prompt;
    const old=XR.hands.light,setting=XR.way.on;
    try{
      XR.hands.light=light;XR.way.on=enabled;
      hide.frame({spot,eye:spot.eye});
      const sh=hide.state,{look,place:[x,y,z]}=sh;
      const b={hx:x+lean,eye:y,hz:z+forward,look:look+turn*rad};
      const state={phase,tablet,prompt:label,holding:q.holding,focus:null};
      const w={prompt:opts.other?'Other message':label,said:''};
      draw(spot,{state},{panel:{on:panel}},w,words,{state:{...sh,on}},b,way,XR);
      const grip=way.edgeOf(spot,'out');
      const mesh=words.boards.small.mesh;mesh.updateWorldMatrix(true,false);
      return {p:words.where().prompt,grip,lines:[...words.state.promptLines],matrix:mesh.matrixWorld.toArray()};
    }finally{XR.hands.light=old;XR.way.on=setting;}
  };
}
const original=build(src('index'),src('words'),active),tight=build(trial.index,trial.words,candidate);
const defaults=read('node_modules/iwer/lib/device/XRDeviceBase.js','utf8');
assert(defaults.includes('fovy: Math.PI / 2,')&&defaults.includes('ipd: 0.063,'));
assert.doesNotMatch(read('tools/xrtest.mjs','utf8'),/\.(ipd|fovy)\s*=[^=]/);
const units=active.words.prompt;
function projected(head,matrix,width=units.width,height=units.height){
  const {x,y,z,pitch,yaw,roll,eyesApart}=head;
  assert(Math.abs(eyesApart-.063)<1e-7&&Math.abs(roll)<1e-6);
  const rot=new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch*rad,yaw*rad,roll*rad,'YXZ'));
  const inv=rot.clone().invert(),M=new THREE.Matrix4().fromArray(matrix);
  const local=[];
  for(const dx of [-width/2,width/2])for(const dy of [-height/2,height/2]){
    const v=new THREE.Vector3(dx,dy,0).applyMatrix4(M).sub(new THREE.Vector3(x,y,z)).applyQuaternion(inv);
    assert(v.z<0);local.push(v);
  }
  const arc=a=>[Math.min(...a),Math.max(...a)].map(x=>Math.round(x*1000)/1000);
  return [-1,1].map(sign=>{
    const u=local.map(v=>.5-(v.x-sign*eyesApart/2)/(2*v.z)),v=local.map(q=>.5+q.y/(2*q.z));
    return {ahead:true,across:arc(u),down:arc(v),whole:[...u,...v].every(z=>z>=0&&z<=1)};
  });
}
const rows=[];
for(const key of ['left-carry','left-empty','right-carry','right-empty']){
  const raw=read(base+'-stock-'+key+'/visit.json.gz'),s=JSON.parse(gunzipSync(raw));
  eq([s.summary.manifest,s.config.mode,s.config.eye],[manifest,key,640]);
  const q=s.visits[0].log.find(r=>r.step===3736);
  eq([q.state,q.spot,q.use,q.edge.held,q.edge.d,q.head.yaw],['hidden','H6',true,true,.15,-180]);
  const dir=key.startsWith('left')?1:-1;
  const reference=s.shots.find(r=>r.step===3736).study.rows;
  eq(reference.map(a=>a.angle),[0,22,23,32,33,35]);
  for(const {first:f} of reference){
    const a=original(q,f.head.yaw+180);
    eq(a.lines,[q.prompt]);assert(a.matrix.every((v,i)=>Math.abs(v-f.board[i])<1e-6));
    eq(projected(f.head,a.matrix),f.bounds,key+' projection control');
  }
  const metrics=[];
  for(let t=0;t<=55;t++){
    const a=original(q,dir*t),b=tight(q,dir*t);
    const head={...q.head,yaw:q.head.yaw+dir*t};
    eq(a.grip,b.grip);eq(a.p.wall,'front');eq(b.p.wall,'front');
    eq(b.lines,[q.prompt.split(' ').slice(0,2).join(' ')+',','push: get out']);
    assert(Math.abs(b.p.x-h6.x-dir*Math.min(.5*Math.tan(t*rad),limit.mid))<1e-6);
    const normal=projected(head,a.matrix),board=projected(head,b.matrix);
    const width=limit.text*units.far/active.hide.far;
    const envelope=projected(head,b.matrix,width),middle=projected(head,b.matrix,0,0);
    assert(normal.every(e=>e.whole));
    metrics.push({t,board,envelope,middle});
  }
  const first=k=>[0,1].map(i=>metrics.find(m=>!m[k][i].whole)?.t??null);
  const mid=first('middle');
  // A lost centre in a single eye rejects the two-eye requirement.
  assert(mid.some(t=>t!==null&&t>35&&t<=55));
  const result={key,source:sha(raw),lines:tight(q,0).lines,controls:reference.length,
    board:first('board'),envelope:first('envelope'),middle:mid,
    at45:metrics[45].envelope.map(e=>e.across),at55:metrics[55].middle.map(e=>e.across[0])};
  console.log('H6 geometry',JSON.stringify(result));rows.push(result);
}
eq(rows[0].middle,rows[1].middle);eq(rows[2].middle,rows[3].middle);
eq(rows[0].middle,rows[2].middle.toReversed());
console.log('Geometry only',hash(rows));
