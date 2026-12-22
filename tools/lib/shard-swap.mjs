// R598. Exercise the game's two actual instance slots for all nine pairs.
// A presentation test, NOT a controller visit or a physics simulation: force
// each broken state in turn, at home and after a move, then restore the body.
// Run the same test on the parent (old) and revised (new) checkouts.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createServer} from 'vite';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Matrix4,MeshStandardMaterial} from 'three';
import {map,nav,world,rules,sim,sha,hash} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {indexPin} from './shard-live.mjs';

const eq=assert.deepEqual,[mode,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['old','new'].includes(mode));
const revised=mode==='new',bytes=read('data/props.json'),p=JSON.parse(bytes);
eq(sha(bytes),revised?indexPin:'ddc4f7bcbdf1c11bc34730e626c5f3d6e2118e313047ef1b36841c6d9c4761f8');
const ids=['shatter','shatter_broken','mugs',...(revised?['mugs_broken']:[])];
const jars=['N3','N4','N10','N20','N21','N22','N23','N26'],all=[...jars,'N31'];
async function load(id){
  const record=p[id],b=read('public/'+record.file);
  eq(sha(b),record.sha256);
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
  const parts=[];scene.updateMatrixWorld(true);
  scene.traverse(m=>{
    if(!m.isMesh)return;
    const [model,piece,surface]=m.name.split('__');
    eq([model,surface],[id,'crock']);
    const geo=m.geometry.clone().applyMatrix4(m.matrixWorld);
    const uv=geo.getAttribute('uv');
    for(let u=0;u<uv.count;u++)uv.setY(u,1-uv.getY(u));
    parts.push({piece,surface,geo});
  });
  eq(parts.length,1);return {id,record,parts};
}
const server=await createServer({configFile:false,appType:'custom',publicDir:false,
  server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true}});
try{
  const [{copyAt,makeCopies,copyKinds},{buildThings}]=await Promise.all(
    ['world/copies','game/things'].map(n=>server.ssrLoadModule('/src/'+n+'.js')));
  const group=await makeCopies(await Promise.all(ids.map(load)),{surface:()=>new MeshStandardMaterial()});
  eq(group.children.map(m=>m.count),revised?[8,8,1,1]:[8,9,1]);
  const free=new Uint8Array(read('data/free.u8')),body=makeBody({map,nav,rules,free,sight:world.sight});
  const s=openSession({nav,map,rules,body,sim,seed:1,source:{read:()=>assert.fail('no steps')}});
  const game=buildThings({map,nav,rules,body});
  game.before();
  const checks=[],matrix=new Matrix4();
  const makers=all.map(code=>body.makers.find(m=>m.code===code));
  eq(makers.map(m=>m.code),all);
  const near=(a,b)=>{eq(a.length,b.length);a.forEach((v,i)=>assert(Math.abs(v-b[i])<5e-6));};
  function check(subject,broken,moved){
    game.show(s,0,0,[],0);
    const row=[];
    for(const m of makers){
      const {i,code}=m,isMug=code==='N31',on=m===subject&&broken;
      const whole=isMug?'mugs':'shatter',pieces=isMug&&revised?'mugs_broken':'shatter_broken';
      const y=m.moved?0:on?game.on(i).shards:game.on(i).stands,at=[m.x,y,m.z];
      eq([game.as(i),game.drawn(i),game.pieces(i)],['copy',on?'broken':'standing',on?{as:'shape',at}:null]);
      const slots=[];
      for(const [kind,key,visible] of [[whole,code,!on],[pieces,code+'/broken',on]]){
        const o=copyAt(key),k=p[kind].place.findIndex(x=>x.code===key),mesh=group.children.find(u=>u.userData.prop===kind);
        assert(k>=0&&k<mesh.count);mesh.getMatrixAt(k,matrix);
        eq([o.kind,o.n,o.shown],[kind,0,visible]);eq(Math.abs(matrix.determinant())>.5,visible);
        if(visible){
          assert(mesh.visible);near(o.at,at);
          const yaw=p[kind].place[k].rot*Math.PI/180;
          near(matrix.elements,new Matrix4().makeRotationY(yaw).setPosition(...at).elements);
        }
        slots.push([kind,k,visible,matrix.toArray()]);
      }
      row.push([code,slots]);
    }
    const counts=copyKinds();
    eq(counts.reduce((sum,c)=>sum+c.shown,0),9);
    for(const c of counts)eq(group.children.find(t=>t.userData.prop===c.kind).visible,c.shown>0);
    checks.push([subject?.code??null,broken,moved,row]);
  }
  check(null,false,false);
  for(const m of makers){
    const {x,y,z}=m;
    m.broken=true;check(m,true,false);
    Object.assign(m,{x:x+.35,y:0,z:z-.23,moved:true});check(m,true,true);
    Object.assign(m,{x,y,z,moved:false,broken:false});check(m,false,false);
  }
  const jar=hash(checks.map(([code,b,m,row])=>[code,b,m,row.slice(0,8)]));
  eq(checks.length,28);
  eq(jar,'89d76ea7b2311c98cec35b305c80e016e7f43ddd083afce85baf1bd46429bd50');
  console.log('Jar transforms',jar);
  console.log('Shape swaps',JSON.stringify({mode,jars,all,states:checks.length,slots:checks.length*18,
    snapshots:hash(checks),jar,meshes:ids.map(id=>[id,p[id].sha256])}));
}finally{await server.close();}
process.exit(0);
