// R806. Paired controller experiment. Change the drawing at the report,
// not the last inventory, the catch, the buttons or the next night.
// node --max-old-space-size=3900 tools/mug-return.mjs left|right keep:both [key:case ...]
// node tools/mug-return.mjs probe
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import {XR} from '../src/xr/numbers.js';
import {lab} from './lib/matins-room.mjs';
import {hash,sha} from './lib/listener-walk.mjs';
import {replay,tape} from './mug-relay.mjs';

const eq=assert.deepStrictEqual,at=p=>new URL(p,import.meta.url).href;
const read=(path,seal)=>{
  const s=readFileSync(new URL(path,import.meta.url),'utf8');eq(sha(s),seal,path);return s;
};
function edit(s,a,b){eq(s.split(a).length,2,a);return s.replace(a,()=>b);}
const root='../src/',file='./mug-relay.mjs',tag='?r806shelf';
const game=root+'game/game.js',objects=root+'game/things.js',xr=root+'xr/index.js',hands=root+'xr/hands.js';
const source=new Map();
function trial(path,code){source.set(at(path+tag),code);}
// One explicitly named report path. The normal night, the whole
// catch/dawn motion and the very first title still use their old paths.
let g=read(game,'4024d1b3245f5c84e761f9eba6fe801cc71dc51f328f933db5d0d69521275488');
g=edit(g,"from './things.js'","from './things.js"+tag+"'");
trial(game,edit(g,'things.show(session, session.night.t, 0)','things.report(session)'));
let t=read(objects,'c1fd6d4d63b2768ff73805740c1dc2eb633343c711ee4ee144a484616f7b3a3c');
t=edit(t,'return { group, show, before: settle,',
  'return { group, show, report: s => show(s, s.night.t, 0, [], undefined, undefined, true), before: settle,');
t=edit(t,'walkers = [], now = undefined, alpha = undefined) {',
  'walkers = [], now = undefined, alpha = undefined, report = false) {');
const loop='body.makers.forEach((m, i) => {';
t=edit(t,loop,loop+`
      // Only the last thing in the hand. Never reassemble shards or
      // disturb another fallen object. Keep a distinct cache key so a
      // new session or a rebind can always write the next drawing.
      if (report && b.holding === i) {
        const v = makers[i];
        if (v.was !== 'report') { put(v, i, STANDING(v)); v.was = 'report'; wrote = true; }
        return;
      }`);
t=edit(t,'carried = b.holding >= 0','carried = !report && b.holding >= 0');
trial(objects,edit(t,'held.visible = b.holding >= 0;','held.visible = !report && b.holding >= 0;'));

let x=read(xr,'47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569');
trial(xr,edit(x,"from './hands.js'","from './hands.js"+tag+"'"));
let h=read(hands,'eebb279e08b76e55a4d8641b42d78a40c99d0a3080c03bf2f950963e4e48ea81');
const start='const L = wish.hands.left, Rr = wish.hands.right, b = body.state;';
h=edit(h,start,start+"\n    const report = game.phase === 'title' && !!game.session, carried = !report && b.holding >= 0;");
const head='(gloves ? gloves.left : leftHand).curl(wish.curl.left.index, Math.max(wish.curl.left.rest, ';
h=edit(h,head+'b.holding >= 0',head+'carried');
h=edit(h,'s.holding = b.holding;','s.holding = carried ? b.holding : -1;');
h=edit(h,'const keep = presenting && b.holding >= 0','const keep = presenting && carried');
h=edit(h,'if (presenting && L && b.holding >= 0 && !keep)','if (presenting && L && carried && !keep)');
trial(hands,edit(h,'cupFit(wish, presenting ? L : null, b);',
  'if (report) { s.heldFoot = 0; cupRest(); } else cupFit(wish, presenting ? L : null, b);'));

// Keep the original replay's checks on both physical grips. Only the
// expectation of a visible *held* mesh is different on a kept report.
const harness=read(file,'0a28224bcd4c1b392b5137a497b5969dd386ac794fbeba5478cb985c08d68b7f');
const from=harness.indexOf("  eq(obj.slice(0,5),[30,'N31',false,true,false]);");
const to=harness.indexOf('\n}',from);
assert(from>0&&to>from);
trial(file,edit(harness,harness.slice(from,to),`  eq(obj,[30,null,false,true,false,[25.1,.9,39.5]]);
  eq(tip,null);
  const rig=ctx.scene.getObjectByName('xr rig');
  const pt=new Vector3(...grip(row[hand],hand)).applyMatrix4(rig.matrixWorld);
  assert(pt.distanceTo(new Vector3(...s.hands.left))<1e-6,label+' grip');`));
const hook='let src;export function initialize(s){src=s}export function load(u,c,n){return src.has(u)?{format:"module",shortCircuit:true,source:src.get(u)}:n(u,c)}';
register('data:text/javascript,'+encodeURIComponent(hook),{data:source});

export async function experiment(){
  const stock=await lab();
  const [{makeGame},{installXR},{replay:visit}]=await Promise.all([game,xr,file].map(p=>import(at(p+tag))));
  for(const [a,b] of [[makeGame,stock.lib.makeGame],[installXR,stock.lib.installXR],[visit,replay]])assert.notEqual(a,b);
  const changed={...stock,lib:{...stock.lib,makeGame,installXR}};
  return {stock,changed,visit};
}

// Read the live draw buffer, not just the map point or the test label.
function matrix(ctx,broken){
  const model=bits=>ctx.scene.getObjectByName('copies: mugs'+(bits?'_broken':'')+' crock');
  const mesh=model(broken),off=model(!broken);
  eq([mesh.isInstancedMesh,mesh.count,off.isInstancedMesh,off.count],[true,1,true,1]);
  eq([ctx.api.copyAt('N31').shown,ctx.api.copyAt('N31/broken').shown],[!broken,broken]);
  for(let p=mesh;p;p=p.parent)assert(p.visible,mesh.name);
  const m=new Matrix4();off.getMatrixAt(0,m);eq(m.determinant(),0);
  mesh.getMatrixAt(0,m);m.premultiply(mesh.matrixWorld);
  assert(Math.abs(m.determinant()-1)<1e-5);
  const point=ctx.api.copyAt(broken?'N31/broken':'N31').at;
  assert(new Vector3().setFromMatrixPosition(m).distanceTo(new Vector3(...point))<4e-6);
  return m.toArray();
}
const rest=[0,0,0,0,0,0,1];
// Blending from a fully squeezed grip can end one floating-point
// rounding step below the intended shape. Discrete inputs stay exact.
function mugPose(c){
  eq(c.length,2);
  for(let i=0;i<2;i++)assert(Math.abs(c[i]-XR.cups.curl[i])<=Number.EPSILON);
}
function pose(ctx){
  const g=ctx.scene.getObjectByName('hand left');
  assert(g?.isGroup);
  return [...g.position.toArray(),...g.quaternion.toArray()];
}
function watch(p,changed,each){
  const keep=p.key==='keep',end=[],report=[],next=[],audit=[];
  let home,pile,original,choose,shift,release;
  function inspect(ctx){
    const {k,serial,phase,game,api,row,label,state:s,hand}=ctx;
    const o=game.body.makers[30],glove=s.hands;
    if(label==='route'&&k===p.marks.offer)home=matrix(ctx,false);
    if(label==='route'&&k!==p.stop)return;
    if(serial===1){
      const state=game.session.state();
      eq([state.over,state.player.holding,s.game.holding],[true,keep?'N31':null,keep?30:-1]);
      // Compare the frozen route, inventory and report through every
      // intermediate ending and Settings packet, not just at release.
      const now=hash([state,game.nights,game.body.makers]);
      original??=now;eq(now,original,label+' changed the ended night');
      const m=matrix(ctx,!keep);
      if(!keep){
        pile??=m;eq(m,pile);eq(game.things.drawn(30),'broken');
        eq(api.copyAt('N31/broken').at,[o.x,o.y,o.z]);
      }
      if(phase!=='title'){
        if(keep)eq(game.things.hand()?.carries,'N31');
        end.push([ctx.elapsed,m,glove.heldAt,glove.curls,pose(ctx)]);
        return;
      }
      const v=pose(ctx),c=glove.curls.left;
      if(changed){
        eq([v,c],[rest,row[hand].buttons.slice(0,2)],label+' natural glove');
        eq([game.things.hand(),glove.heldAt],[null,null]);
        if(keep){eq(m,home);eq(game.things.drawn(30),'standing');}
      }else if(keep){
        mugPose(c);assert.notDeepStrictEqual(v,rest);
      }
      const point=api.copyAt(keep?'N31':'N31/broken').at;
      if(label==='select')choose=point.slice();
      if(label==='bind')shift=Math.hypot(...point.map((v,j)=>v-choose[j]));
      if(label==='release'){
        eq([row.left.buttons[1],row.right.buttons[1]],[0,0]);
        release=[...c];
      }
      report.push([label,hand,glove.left,glove.rightAt,glove.curls.right,glove.torch,s.settings.light,s.wish.grab]);
      audit.push([label,m,c,v]);
    }else{
      if(label==='start')eq(matrix(ctx,false),home);
      if(label==='take'){eq(game.things.hand()?.carries,'N31');mugPose(glove.curls.left);}
      if(k>=p.next.findIndex(a=>a.label==='offer'))next.push([k,pose(ctx),glove.curls,matrix(ctx,!!o.broken)]);
    }
    each(ctx,changed);
  }
  function result(){
    assert(home&&release&&next.length>0&&Number.isFinite(shift));
    eq(end.length+report.length,p.post.length+1);
    eq(shift>0,!changed&&keep&&p.change);
    return {frozen:original,end:hash(end),frames:end.length,settings:hash(report),rows:report.length,
      shelf:hash(next),display:hash(audit),shift,release};
  }
  return {inspect,result};
}
export async function compare(f,hand,key,name,each=()=>{}){
  const pair=[];
  for(const changed of [false,true]){
    const p=tape(hand,key,name),w=watch(p,changed,each);
    const summary=await (changed?f.visit:replay)(changed?f.changed:f.stock,p,w.inspect);
    pair.push({summary,seen:w.result()});
  }
  const clean=({title,onChoice,...rest})=>rest;
  const [a,b]=pair,[stock,trial]=pair.map(q=>q.seen);
  eq(clean(a.summary),clean(b.summary));
  for(const key of ['frozen','end','frames','settings','rows','shelf'])eq(stock[key],trial[key],key);
  if(key!=='keep')eq(a,b);
  else assert.notEqual(stock.display,trial.display);
  return {hand,key,name,controls:a.summary.controls,run:a.summary.run,restart:a.summary.restart,full:hash(pair),
    frames:stock.frames,rows:stock.rows,metres:[stock.shift,trial.shift],release:[stock.release,trial.release]};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...list]=process.argv.slice(2);
  assert(hand==='probe'?!list.length:['left','right'].includes(hand)&&list.length&&new Set(list).size===list.length);
  const f=await experiment();
  console.log('Return modules',hash([...source.values()]));
  const out=[];
  for(const item of list){
    const args=item.split(':');eq(args.length,2);
    const r=await compare(f,hand,...args);out.push(r);
    console.log('Return pair',JSON.stringify(r));
  }
  if(out.length)console.log('Return suite',hand,out.length,hash(out));
}
