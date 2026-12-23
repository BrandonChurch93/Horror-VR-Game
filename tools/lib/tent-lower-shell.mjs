// R635. Execute both makeHide implementations against the shipped map,
// rules and rig. Check the real vertex buffers, not just the state label.
// node tools/lib/tent-lower-shell.mjs OLD_ROOT NEW_ROOT
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {join,resolve} from 'node:path';
import {readFileSync as read,realpathSync} from 'node:fs';
import {Scene} from 'three';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,abs=Math.abs;
function json(root,file){return JSON.parse(read(join(root,file)));}
const snap=h=>({
  state:structuredClone(h.state),visible:h.mesh.visible,
  vertices:Array.from(h.mesh.geometry.getAttribute('position').array),
  colour:Array.from(h.mesh.geometry.getAttribute('color').array),
  index:Array.from(h.mesh.geometry.getIndex().array),
  position:h.mesh.position.toArray(),rotation:h.mesh.quaternion.toArray(),
  material:['vertexColors','transparent','depthTest','depthWrite','fog','toneMapped','side']
    .map(k=>h.mesh.material[k]),order:h.mesh.renderOrder
});
async function samples(root,byKind){
  eq(realpathSync(root),resolve(root));
  const {makeHide}=await import(pathToFileURL(resolve(root,'src/xr/hide.js')));
  const map=json(root,'data/map.json'),nav=json(root,'data/nav.json'),cfg=json(root,'config/rules.json');
  const scene=new Scene(),h=cfg.stage.hide,hand=cfg.hand;
  eq(h.byKind,false);eq(nav.hides.length,23);
  const shell=makeHide({scene,view:kind=>{
    const v=(byKind&&h.views?.[kind])||h;
    return {dim:v.dim,band:v.band,upright:!!v.upright,fov:hand.fov};
  }});
  const rows={};
  for(const [i,s] of nav.hides.entries()){
    const q=map.hides.find(a=>a.code===s.code);
    eq([s.x,s.y,s.ex,s.ey,s.kind],[q.x,q.y,q.ex,q.ey,q.kind]);
    const eye=q.eye??(q.posture==='stand'?hand.eye:hand.crouch);
    const spot={i,code:s.code,x:s.x,z:s.y,ex:s.ex,ez:s.ey,kind:s.kind,posture:q.posture,
      lx:q.look?.[0]??s.ex,lz:q.look?.[1]??s.ey,roof:q.roof??null,eye};
    shell.frame({spot:null,eye});eq(shell.mesh.visible,false);
    shell.frame({spot,eye});
    const normal=snap(shell);
    eq([normal.visible,normal.state.on,normal.state.i,normal.position],[true,true,i,[s.x,eye,s.y]]);
    shell.frame({spot,eye:eye-.15});eq(snap(shell),normal,'moved with the head '+s.code);
    shell.frame({spot:null,eye});eq([shell.mesh.visible,shell.state.on],[false,false]);
    eq(shell.state.at,null);
    assert(!rows[s.code]);rows[s.code]=normal;
  }
  shell.mesh.geometry.dispose();shell.mesh.material.dispose();
  return rows;
}
export async function compareShells(oldRoot,newRoot){
  const common=['config/rules.json','data/nav.json','data/map.json','src/game/body.js','src/xr/index.js'];
  for(const f of common)assert(read(join(oldRoot,f)).equals(read(join(newRoot,f))),f);
  const a=await samples(oldRoot,false),b=await samples(newRoot,false);
  eq(Object.keys(a),Object.keys(b));eq(Object.keys(a).length,23);
  const changed=Object.keys(a).filter(k=>hash(a[k])!==hash(b[k]));
  eq(changed,['H12']);
  for(const k in a)if(k!=='H12')eq(a[k],b[k],k);
  const {state:u,vertices:x,...same}=a.H12,{state:v,vertices:y,...rest}=b.H12;
  eq(same,rest);eq(x.length,y.length);
  eq({...u,under:v.under,tall:v.tall,soft:{...u.soft,under:v.soft.under}},v);
  eq([u.under,u.soft.under],[.24554463615326727,.046039619278737676]);
  eq([v.under,v.soft.under],[.30,.025]);
  assert(abs(v.over+v.under-v.tall)<1e-12);
  const diffs=[];
  for(let j=0;j<x.length;j++)if(x[j]!==y[j]){
    const ix=(j-1)/3,row=Math.floor(ix/6);
    assert(j%3===1&&(row===1||row===2));
    eq(x[j],Math.fround(-u.under-(row===1?u.soft.under:0)));
    eq(y[j],Math.fround(-v.under-(row===1?v.soft.under:0)));
    diffs.push(ix);
  }
  eq(diffs,Array.from({length:12},(_,i)=>i+6));
  const altA=await samples(oldRoot,true),altB=await samples(newRoot,true);
  eq(altA,altB,'upright and alternative profiles must not change');
  return {count:Object.keys(b).length,changed,vertexIndices:diffs,
    old:u.under,now:v.under,soft:v.soft.under,top:v.over,wide:v.wide,dim:v.dim,
    before:hash(a),after:hash(b),alternative:hash(altA)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [a,b,...rest]=process.argv.slice(2);eq(rest,[]);
  if(!b){const x=await samples(a,false);console.log('Control',Object.keys(x).length,hash(x),x.H12.state);}
  else console.log('Shells',JSON.stringify(await compareShells(a,b)));
}
