// R638. Execute both makeHide implementations against the shipped map,
// rules and rig. Check the real vertex buffers, not just the state label.
// node tools/lib/corner-shell.mjs OLD_ROOT NEW_ROOT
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
// Compare each attribute array, the mesh's transform and the alpha
// values of the main window. No other spot may gain a corner or move.
function clean(s){
  const {corner,...state}=s.state;return {...s,state};
}
function verifyEntry(a,b){
  const c=b.state.corner;
  const {state,vertices,colour,index,...other}=b;
  const {vertices:x,colour:y,index:z,...before}=a;
  eq({state:clean(b).state,...other},before);
  const R=vertices[15],far=-vertices[2];
  assert(R>0&&far>0);eq(c.soft,.05);
  for(const [aa,bb] of [[R,c.x[1]],[R-.2,c.x[0]],[far,c.fwd[1]],[far-.3,c.fwd[0]]])assert(abs(aa-bb)<1e-6);
  eq(c.y,[-1.15,-.62]);eq(state.side,null);
  eq(vertices.slice(0,120),x.slice(0,120));eq(colour.slice(0,160),y.slice(0,160));
  eq(index.slice(0,120),z.slice(30,150));
  eq(vertices.slice(-36),x.slice(-36));eq(colour.slice(-48),y.slice(-48));
  eq(index.slice(-18).map(n=>n-(vertices.length-x.length)/3),z.slice(-18));
  eq([vertices.length%3,colour.length*3,Math.max(...index)+1],[0,vertices.length*4,vertices.length/3]);
  const panels=[0,0,0,0,0,0],count=vertices.length/3;
  const dim=state.dim,coord=(id,i)=>vertices[3*id+i];
  const pos=i=>vertices.slice(3*i,3*i+3),opacity=i=>colour[4*i+3];
  let clear=0,front=0,side=0,shared=0;
  for(let i=40;i<count-12;i++){
    const [x,y,z]=pos(i),value=opacity(i);
    eq(colour.slice(i*4,i*4+3),[0,0,0]);
    assert(x===R||z===-far);assert([1,dim].includes(value));
    if(value===1)continue;
    assert(c.y[0]-1e-6<=y&&y<=c.y[1]+1e-6);
    assert(x>=c.x[0]-1e-6&&-z>=c.fwd[0]-1e-6);
    ++clear;if(x===R)++side;if(z===-far)++front;if(x===R&&z===-far)++shared;
  }
  eq([clear,front,side,shared],[6,4,4,2]);
  const plane=[[2,-far],[0,R],[2,R],[0,-R],[1,3],[1,-3]],edges=new Map();
  for(let k=0;k<index.length;k+=3){
    const t=index.slice(k,k+3);eq(new Set(t).size,3);assert(t.every(i=>i>=0&&i<count));
    const face=plane.findIndex(([axis,q])=>t.every(i=>coord(i,axis)===q));assert(face>=0);
    const axes=[0,1,2].filter(i=>i!==plane[face][0]);
    const [[x,y],[px,py],[qx,qy]]=t.map(i=>axes.map(j=>coord(i,j)));
    panels[face]+=abs((px-x)*(qy-y)-(qx-x)*(py-y))/2;
    if(face>=2)assert(t.every(i=>opacity(i)===1));
    if(face===0||face===1){
      for(let i=0;i<3;i++){
        const a=t[i],b=t[(i+1)%3],key=Math.min(a,b)+'-'+Math.max(a,b);
        edges.set(key,(edges.get(key)||0)+1);
      }
    }
  }
  const wanted=[12*R,(far+R)*6,12*R,(far+R)*6,2*R*(far+R),2*R*(far+R)];
  panels.forEach((q,i)=>assert(abs(q-wanted[i])<1e-6,'incomplete wall '+i));
  for(const [key,n] of edges){
    assert(n===1||n===2);
    if(n===1){
      const [a,b]=key.split('-').map(Number);
      // Only old outer boundaries or original full-black seams may have
      // single incidence. The two halves must share actual corner indices.
      eq([opacity(a),opacity(b)],[1,1]);
    }
  }
  return {corner:c,oldTriangles:z.length/3,triangles:index.length/3,panels,clear,shared,
    over:state.over,under:state.under,dim,original:hash(a),updated:hash(b)};
}
export async function compareShells(oldRoot,newRoot){
  const shared=['config/rules.json','data/nav.json','data/map.json','src/game/body.js','src/xr/index.js',
    'src/xr/way.js','src/xr/words.js'];
  for(const f of shared)assert(read(join(oldRoot,f)).equals(read(join(newRoot,f))),f);
  const results=[];
  for(const byKind of [false,true]){
    const a=await samples(oldRoot,byKind),b=await samples(newRoot,byKind);
    eq(Object.keys(a),Object.keys(b));eq(Object.keys(a).length,23);
    const changed=Object.keys(a).filter(k=>hash(a[k])!==hash(clean(b[k])));
    eq(changed,['H11']);
    for(const k in a)if(k!=='H11'){
      eq(a[k],clean(b[k]),k);eq(b[k].state.corner,null,k);
    }
    results.push({byKind,count:Object.keys(b).length,changed,h12:hash(a.H12),...verifyEntry(a.H11,b.H11)});
  }
  return results;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [a,b,...rest]=process.argv.slice(2);eq(rest,[]);
  const rows=await compareShells(a,b);console.log('Shells',hash(rows),JSON.stringify(rows));
}
