// R763. Same R762 interaction, controller and build controls. Reuse
// their exact, pinned scripts without editing the original experiments.
// node tools/lib/saltire-check.mjs matrix
// node tools/lib/saltire-check.mjs live stock|trial face back
// node tools/lib/saltire-check.mjs live stock|trial halt
// node tools/lib/saltire-check.mjs build
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Vector3,Triangle,BoxGeometry} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {source,expose} from './saltire-cue.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const revision='0cab3b9f2ec091126f0daeaf169915e977f9b017d915336e10ef2b0c146bdcbd';
const pins={
  matrix:'2e9bdffddf372873bbb965bdb88282f5cb94878a52928c081eb4b2d3ddee210a',
  live:'057b77cf093ce3fd5a78c3e3ff5b689428ac7f5a2fc2cb6daecf92ac633fcadc',
  build:'e4d642731034ee4f0c0ed20e5d1a4e954d5191995a0e274b471739f8f2ea9662'
};
const plain=new BoxGeometry().toNonIndexed(),W=XR.way;
const v=(...p)=>new Vector3(...p),near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);

// Inspect the actual submitted grip. First the uncut box, then a closed
// 12-corner extrusion. Test the distance to the real grab point, not
// the centre of the mark. Grab-only grips can instead lie horizontally.
export function embossed(mesh,e){
  const g=mesh.geometry,{position:p,normal:n}=g.attributes,offset=plain.attributes.position.count;
  eq([g.index,offset,p.count,n.count,g.groups.length],[null,36,168,168,0]);
  for(const key of ['position','normal','uv']){
    const a=plain.attributes[key],b=g.attributes[key];eq(a.itemSize,b.itemSize);
    eq(b.array.slice(0,a.array.length),a.array);
  }
  const out=v(e.out2[0],0,e.out2[1]),along=v(e.left2[0],0,e.left2[1]);
  const rest=v(...e.rest),flat=e.kind==='take'&&!e.upright;
  const local=i=>v().fromBufferAttribute(p,i);
  const at=i=>mesh.localToWorld(local(i)).sub(rest);
  const sides=new Map(),rim=new Set(),corners=new Set(),caps=[0,0];
  const key=i=>local(i).toArray().join(',');
  let reach=0,min=Infinity,max=-Infinity,width=0,height=0;
  for(let i=0;i<p.count;i+=3){
    const tri=new Triangle(local(i),local(i+1),local(i+2));
    assert(tri.getArea()>0&&tri.getNormal(v()).dot(v().fromBufferAttribute(n,i))>.99999);
    const face=new Set();
    for(let k=0;k<3;k++){
      const j=i+k,a=at(j);reach=Math.max(reach,a.length());if(i<offset)continue;
      const x=-a.dot(along),y=a.y,d=a.dot(out),plane=+(d>.0275);
      near(d,plane?.03:.025);face.add(plane);
      const z=flat?y:x;min=Math.min(min,z);max=Math.max(max,z);
      width=Math.max(width,Math.abs(x));height=Math.max(height,Math.abs(y));
      const u=key(j),t=key(i+(k+1)%3);
      assert(!sides.has(u+' / '+t));sides.set(u+' / '+t,[u,t]);
      rim.add(u);corners.add(local(j).toArray().slice(0,2).join(','));
    }
    if(face.size===1)caps[[...face][0]]++;
  }
  for(const [a,b] of sides.values())assert(sides.has(b+' / '+a));
  eq([rim.size,corners.size,caps,sides.size],[24,12,[10,10],132]);
  const t=W.bar.thick;
  near(min,(flat?2.65-1.1:2.75-.9)*t);near(max,(flat?2.65+1.1:2.75+.9)*t);
  near(flat?width:height,(flat?.9:1.1)*t);
  assert(reach<W.grip);
  return [flat?'above':'beside',offset/3,(p.count-offset)/3,Math.round(reach*1e6)/1000];
}

async function fixture(action){
  assert(Object.hasOwn(pins,action));eq(sha(source()),revision);
  const u=new URL('./crossbolt-'+action+'.mjs?saltire',import.meta.url);
  let s=read(u,'utf8');eq(sha(s),pins[action]);
  const replace=(a,b)=>{eq(s.split(a).length,2);s=s.replace(a,()=>b);};
  replace("'./crossbolt-cue.mjs'","'./saltire-cue.mjs'");
  if(action==='matrix'){
    // Change the geometry contract only. No control inputs, expectations
    // for the actions, signatures or state comparisons are replaced.
    replace('geo=silhouette(bar,e);','geo=embossed(bar,e);');
    // A distinct, library-only URL avoids a cycle with this CLI's await.
    s+="\nimport {embossed} from './saltire-check.mjs?profile';";
  }
  if(action==='build'){
    replace('d0eea224337ae03021f60a66de62fd79b05fa5153badd30bc9c2de8ed7492f9e',revision);
    replace('Crossbolt package','Saltire package');
  }
  expose(u,s);return import(u.href);
}
export async function candidate(){return (await fixture('build')).candidate();}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [action,...args]=process.argv.slice(2);
  const lib=await fixture(action);
  if(action==='live'){
    const [mode,...keys]=args;
    assert(['face,back','halt'].includes(keys.join(',')));await lib.live(mode,keys);
  }else{
    eq(args,[]);
    if(action==='matrix'){
      const rows=await lib.matrix();
      const controls=rows.map(r=>({...r,geo:null}));
      console.log('Actions',hash(controls));
    }else await lib.candidate();
  }
}
