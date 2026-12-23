// R604. Reconstruct the VR builder's proposed fixed side aperture (VR 511).
// Verify both old and new source IDs, all 23 spots and four transitions.
// node tools/lib/trolley-turn-pane.mjs
import {readFileSync as read,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {Scene} from 'three';
import {makeBody} from '../../src/game/body.js';
import {map,nav,rules,world,hash,sha} from './listener-walk.mjs';
import {makeHide as installed} from '../../src/xr/hide.js';
const eq=assert.deepStrictEqual;
const git=s=>createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0'+s).digest('hex');
const checks=[
  ['hide',166,'f5fba26fc26a0a39c729543fef56449168dce779','568341841b5818eb9cd15238d7953df274ef84b4d04b2927a90fde638608dd9c','d97ba0bd462dd7d2422bf23dd61a33bd80c98a02','b54af735164bac194eed74b3763622217a7bb08df7a3f36905a9b9104532c1b6'],
  ['numbers',497,'5190cd68238313d7b455f1ad3f8fcddbb9e7148f','1d80b87fe86d91546334169a78e3fadaca5ffe0effd2c2e02a650a05d7b6a609','0a797b98012e4d06b4bec49a1e7e9680dd9fb850','6e188fd55fadacc2f708d6fb52151d3d4487e9c0711288c896bc56fcce1b2cbd']
];
export function proposal(){
 return checks.map(([name,lines,old,before,blob,after])=>{
  const file='src/xr/'+name+'.js';eq(realpathSync(file),resolve(file));
  const source=read(file,'utf8');eq([git(source),sha(source)],[old,before]);
  const a=source.split('\n');eq(a.at(-1),'');
  if(name==='hide'){
    a[74]="    const X = w.side?.wall === 'left' ? -R : R;      // (job 461) the wall with the side pane where there is one; the other is plain\n"+a[74].replaceAll('-R,','-X,');
    a[75]=a[75].replaceAll('[R,','[X,');
    a[80]=a[80].replace('pos.push(R,','pos.push(X,');
    a[128]="    const low = !!q && ok(q.top) && Array.isArray(q.at), g = q?.wall === 'left' ? -1 : 1;      // (job 461) low: the pane's top is a hem under the eye (`top` m over the floor, at the map point `at`); g -1: the LEFT wall\n"+
      "    if (!q || !ok(eye) || !(eye > 0) || (low ? !(q.top < eye) : !ok(spot.roof) || !(spot.roof > eye))) return null;";
    a[131]=a[131].replace('d: (p[0]', 'd: g * ((p[0]').replace('Math.sin(a) }','Math.sin(a)) }');
    a[135]='    const hem = low ? end(q.at) : null; if (low && !(hem?.d > 0)) return null;\n'+a[135].replace(', (spot.roof',', low ? (q.top - eye) * (R / hem.d) : (spot.roof');
    a[137]='    const lim = low ? [-3, (P.up - P.height / 2) * (R / P.far) - XR.words.inSpot.gap] : [floor, 3];      // (job 461) a low pane lies under the prompt on this wall, not over it\n'+a[137].replace('Math.max(floor,','Math.max(lim[0],').replace('Math.min(3,','Math.min(lim[1],');
    a[140]=a[140].replace("wall: 'right'","wall: g < 0 ? 'left' : 'right'");
  }else{
    a.splice(355,0,
      "        H9: { wall: 'left', from: [31.6, 11.4], to: [33, 11.4], top: 0.8, at: [32.3, 10.9] },   // (job 461: a candidate, not installed) under the trolley's sheet, in",
      "                       // the LEFT wall. The strip: the line of the way in (z 11.4), as long as the trolley's own face (x 31.6 to 33, the map's piece). `top`: the hem, m over",
      "                       // the floor, at the map point `at` on that face (z 10.9): `way.hem` under the spot's eye, where the hand's bar stands. The real sheet's hem: NOT READ");
  }
  const text=a.join('\n');
  eq([text.split('\n').length-1,git(text),sha(text)],[lines,blob,after],name);
  return {file,before,after,text};
 });
}
const uri=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
async function pair(){
 const [h,n]=proposal();
 const use=async numbers=>(await import(uri(h.text.replace("'three'","'"+import.meta.resolve('three')+"'")
   .replace("'./numbers.js'","'"+uri(numbers)+"'")))).makeHide;
 const dry=await use(read(n.file,'utf8')),test=await use(n.text);
 return {h,n,dry,test};
}
export async function audit(){
 const {h,n,dry,test}=await pair();
 const free=new Uint8Array(read('data/free.u8')),spots=makeBody({map,nav,rules,free,sight:world.sight}).hides;
 const draw=make=>make({scene:new Scene(),view:()=>({...rules.stage.hide,fov:rules.hand.fov})});
 const all=[installed,dry,test].map(draw),ids=[],rows=[];
 const snap=(m,spot)=>{
   m.frame({spot,eye:spot.eye});m.mesh.updateMatrixWorld(true);
   const g=m.mesh.geometry,attribute=t=>[...g.getAttribute(t).array];
   const pos=attribute('position'),color=attribute('color'),index=[...g.index.array];
   return {state:JSON.parse(JSON.stringify(m.state)),world:[...m.mesh.matrixWorld.elements],geo:hash([pos,color,index]),
     face:hash([pos.slice(0,108),color.slice(0,144),index.slice(0,150)])};
 };
 for(const spot of [...spots,spots[8],spots[1],spots[8],spots[0]]){
   const [a,b,c]=all.map(m=>snap(m,spot));eq(a,b);
   if(a.geo!==c.geo){
     ids.push(spot.code);eq(spot.code,'H9');eq(a.state.side,null);eq(c.state.side.wall,'left');
     eq({...c,state:{...c.state,side:null},geo:a.geo},a);
   }else eq(a,c);
   rows.push([spot.code,a.geo,c.geo,c.state.side]);
 }
 eq([spots.length,rows.length,ids],[23,27,['H9','H9','H9']]);
 for(const a of all){a.hide();a.mesh.geometry.dispose();a.mesh.material.dispose();}
 return {inputs:[h,n].map(({file,after,before})=>({file,before,after})),spots:spots.length,placements:rows.length,ids,
   side:rows[8][3],digest:hash(rows)};
}
export async function opening(){
 const {test}=await pair();
 const free=new Uint8Array(read('data/free.u8'));
 const spot=makeBody({map,nav,rules,free,sight:world.sight}).hides[8];
 const s=test({scene:new Scene(),view:()=>({...rules.stage.hide,fov:rules.hand.fov})});
 s.frame({spot,eye:spot.eye});s.mesh.updateMatrixWorld(true);
 eq([s.state.i,s.state.side.wall,s.state.dim,s.mesh.material.depthTest],[8,'left',.25,false]);
 return s;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log('VR 511',JSON.stringify(await audit()));
