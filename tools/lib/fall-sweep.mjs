// R641. Run from the repo root: node tools/lib/fall-sweep.mjs PATH base|trial
// Replay identical stick paths at 60 body steps/s without editing any state.
// Inspect all faces at eighths of a step and the actual world transforms at
// alpha zero. The room profile here extends R636 to the full arc of the fall.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {Box3,Euler,Matrix4,Quaternion,Vector3,Ray} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,near=(a,b,d=.00001)=>assert(Math.abs(a-b)<d,a+' vs '+b);
async function load(root,spec){
  const b=read(join(root,'public',spec.file));eq(sha(b),spec.sha256);
  const file=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  const result=[];
  file.scene.traverse(m=>{
    if(!m.isMesh)return;
    m.updateWorldMatrix(true,false);
    const g=m.geometry.clone().applyMatrix4(m.matrixWorld),pos=g.attributes.position;
    const v=Array.from({length:pos.count},(_,i)=>new Vector3().fromBufferAttribute(pos,i));
    const a=g.index?Array.from(g.index.array):v.map((_,i)=>i);
    eq(a.length%3,0);
    result.push({name:m.name,v,a});
  });
  assert(result.length);return result;
}
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import {TextureLoader,Texture} from 'three';
import {route} from './shield-route.mjs';
import {matrix,inspect} from './shield-contact.mjs';
import {play,hz,per,map,nav,rules,hash} from './listener-walk.mjs';
import {game,delivery} from './fall-id.mjs';
async function bay(root){
  const desc=JSON.parse(read(join(root,'data/props.json'))).shield;
  const room=JSON.parse(read(join(root,'data/rooms.json'))).armour;
  eq(room.sha256,'9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c');
  const models=await load(root,desc),hall=await load(root,room);
  const faces={floor:[],plaster:[]};
  for(const {name,v,a} of hall){
    const f=Object.keys(faces).find(k=>name.includes('armour_'+k));if(!f)continue;
    for(let i=0;i<a.length;i+=3){
      const pts=a.slice(i,i+3).map(j=>v[j]);
      const {min:l,max:h}=new Box3().setFromPoints(pts);
      if(h.x>=6&&l.x<=7.5&&l.y<1.41&&h.z>13&&l.z<16)faces[f].push(pts);
    }
  }
  // Shoot from inside the bay towards the actual north wall and floor.
  const ray=new Ray(),hit=new Vector3(),profile=[[0,13.21],[.26,13.21],[.30,13.195],[.32,13.17],[.34,13.15],[1.40,13.15]];
  const distance=(kind,p,d)=>{
    ray.set(p,d);let nearest=Infinity;
    for(const [a,b,c] of faces[kind])if(ray.intersectTriangle(a,b,c,false,hit))nearest=Math.min(nearest,p.distanceTo(hit));
    assert(Number.isFinite(nearest),kind+' at '+p.toArray());return nearest;
  };
  const zAt=y=>{
    if(y<=0)return profile[0][1];
    const j=profile.findIndex(([h])=>h>=y);assert(j>0);
    const [h0,z0]=profile[j-1],[h1,z1]=profile[j];
    return z0+(y-h0)*(z1-z0)/(h1-h0);
  };
  for(const x of [6,6.28,6.55,6.7,6.95,7.15,7.49]){
    for(const y of [.001,.25,.26,.27,.30,.31,.32,.33,.34,.5,.975,1,1.025,1.19,1.25,1.35,1.4]){
      near(16-distance('plaster',new Vector3(x,y,16),new Vector3(0,0,-1)),zAt(y));
    }
    for(const z of [13.22,13.5,14,14.1,14.72,15.46,15.57])near(distance('floor',new Vector3(x,1,z),new Vector3(0,-1,0)),1);
  }
  const surfaces=new Map(),bounds=new Box3();
  for(const {name,v,a} of models){
    const [id,piece,surface]=name.split('__');eq([id,piece],['shield','shield']);
    surfaces.set(surface,(surfaces.get(surface)??0)+a.length/3);for(const p of v)bounds.expandByPoint(p);
  }
  eq([...surfaces.keys()].sort(),['boards','metal','print','wood']);
  [...bounds.min.toArray(),...bounds.max.toArray()].forEach((a,i)=>near(a,desc.box.flat()[i],.00006));
  const down=new Vector3(0,-1,0),north=new Vector3(0,0,-1);
  // The GLB provides the local geometry; the renderer provides its world pose.
  return (parts,player)=>{
    eq(parts.map(p=>p[0]).sort(),[...surfaces.keys()].sort());
    const actual=new Matrix4().fromArray(parts[0][3]);
    for(const [k,n,tris,m] of parts)eq([n,tris,m],[1,surfaces.get(k),actual.toArray()]);
    let count=0,triangles=0,cuts=0,wall=Infinity,skirt=Infinity,axis2=Infinity,at;
    const [gx,gy,gz]=player;
    // Horizontal distance to the entire projected triangle, not just to
    // its vertices. A vertical or degenerate projection still has edges.
    function edge(u,v){
      const dx=v.x-u.x,dz=v.z-u.z,x=gx-u.x,z=gz-u.z,len=dx*dx+dz*dz;
      const f=len?Math.min(1,Math.max(0,(dx*x+dz*z)/len)):0;
      axis2=Math.min(axis2,(x-f*dx)**2+(z-f*dz)**2);
      return dx*z-dz*x;
    }
    const box=new Box3(),contacts=new Map();
    function check(p){
      const gap=p.z-zAt(p.y);assert(gap>0&&p.y>-.00001&&p.x>6&&p.x<7.49&&p.z<16);
      if(gap<wall){wall=gap;at=p.toArray();}
      if(p.y<=.34)skirt=Math.min(skirt,gap);
    }
    for(const {v,a} of models){
      const points=v.map(p=>p.clone().applyMatrix4(actual));
      count+=points.length;triangles+=a.length/3;
      for(const p of points){
        box.expandByPoint(p);check(p);
        const hit=new Vector3(p.x,Math.max(.001,p.y),16);
        near(16-distance('plaster',hit,north),zAt(hit.y));
        near(distance('floor',new Vector3(p.x,1,p.z),down),1);
        if(p.y<=.00001)contacts.set([p.x,p.z].map(x=>x.toFixed(4)).join(','),p.toArray());
      }
      for(let i=0;i<a.length;i+=3){
        let l=Infinity,r=-Infinity;
        for(let j=0;j<3;j++){
          const u=points[a[i+j]],v=points[a[i+(j+1)%3]],cross=edge(u,v);
          l=Math.min(l,cross);r=Math.max(r,cross);
          for(const [h] of profile)if((u.y-h)*(v.y-h)<0){check(u.clone().lerp(v,(h-u.y)/(v.y-u.y)));cuts++;}
        }
        if(l>0||r<0)axis2=0;
      }
    }
    near(box.min.y,0,1e-6);assert(contacts.size&&skirt>0&&box.max.y<1.4);
    const axis=Math.sqrt(axis2);
    assert(Number.isFinite(axis)&&axis>rules.hand.body&&gy>box.max.y);
    return {count,triangles,cuts,low:box.min.y,top:box.max.y,wall,at,skirt,contacts:contacts.size,axis,player};
  };
}

async function world(root){
  register('data:text/javascript,'+encodeURIComponent('export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
  const [P,C,G]=await Promise.all(['world/props','world/copies','game/things'].map(f=>import(pathToFileURL(join(root,'src',f+'.js')))));
  const record=JSON.parse(read(join(root,'data/props.json'))).shield,base='https://fixture.invalid/';
  const old=globalThis.fetch,loader=TextureLoader.prototype,prior=loader.loadAsync;
  // Only geometry is needed for this pass: never request textures over a network.
  try{
    globalThis.fetch=async request=>{
      eq(request.url??request,base+record.file);
      const b=read(join(root,'public',record.file));eq(sha(b),record.sha256);return new Response(b);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o);}};
    loader.loadAsync=async()=>new Texture();
    const p=await P.loadProps({shield:record},base);eq(p.standIns,[]);
  }finally{globalThis.fetch=old;loader.loadAsync=prior;}
  const meshes=globalThis.__play.copies.group.children.filter(m=>m.userData.prop==='shield');
  eq(meshes.length,4);
  function readback(){
    const q=C.copyAt('N17');assert(q.shown);
    const parts=meshes.map(m=>{
      const x=new Matrix4();m.getMatrixAt(0,x);
      return [m.userData.part,m.count,m.geometry.index.count/3,x.premultiply(m.matrixWorld).toArray()];
    });
    for(const p of parts)eq(p[3],parts[0][3]);
    const [x,y,z]=q.at,[yaw,pitch,tip]=q.turn;
    eq([x,z,yaw,pitch],[6.7,14.1,79*Math.PI/180,0]);
    const m=new Matrix4().compose(new Vector3(x,y,z),new Quaternion().setFromEuler(new Euler(pitch,yaw,tip,'YXZ')),new Vector3(1,1,1));
    m.elements.forEach((t,i)=>near(t,parts[0][3][i],1e-6));
    return {y,tip,parts};
  }
  return {build:G.buildThings,readback};
}

export async function sweep(root,side){
  assert(['trial','base'].includes(side));root=resolve(root);
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
  const trial=side==='trial',id=trial?game:delivery.records;
  const input=['src','public','data','config'];
  eq(git('diff','--name-only',id,'--',...input),'');
  eq(git('diff','--cached','--name-only',id,'--',...input),'');
  eq(git('hash-object','src/game/things.js'),trial?delivery.blobs[0]:'ac7d662b6223829884c6b4bb3bd51e9232740f65');
  eq([hz,per,map.noise[16].code],[60,15,'N17']);
  const {build,readback}=await world(root),measure=await bay(root);
  const samples=[],whole=[],proof={side,id},routes={},ends={};
  function path(mode,collect){
    const state=[],events=[],snapshots=[],frames=[],commands=route(mode);
    let thing;
    const {s,n,b}=play(commands.p,({b,n,c,cues,told})=>{
      events.push(structuredClone([b.steps,n.t,n.P.node,c.mode,c.node,c.last,c.heardAt,n.sounds,cues,told]));
    },({s,b,n,c,intent})=>{
      thing??=build({body:s.body,map,nav,rules});
      const k=b.steps;
      const snapshot=()=>[k,b.x,b.z,b.px,b.pz,b.eye,b.yaw,b.pitch,b.phase,b.pace,b.torch,b.crouch,b.hidden,
        b.holding,b.offer,b.focus?.o?.code,b.prompt,n.t,n.step,n.P.hidden,n.P.entering,n.P.node,
        n.nmDone[16],c.mode,c.node,c.last,c.heardAt,c.loud,n.posOf(c),intent.use,intent.grab,intent.hand];
      const guard=snapshot();state.push(guard);
      const draw=alpha=>{
        const [x,,z]=s.body.view(alpha,(k+alpha)/hz).pos;
        thing.show(s,n.t,0,[{id:'player',x,z}],(k+alpha)/hz,alpha);
        const p=readback();
        assert(p.tip>=0&&p.tip<=2.305362);
        const up=mode==='miss'||k<2461||trial&&k===2461&&alpha===0;
        const flat=!up&&(!trial||k>=2497);
        if(up||flat){
          eq([p.tip,p.y],up?[0,0]:[2.305362,.030041]);
          const name=up?'up':'down';
          if(!ends[name]){
            ends[name]=p.parts;
            p.parts[0][3].forEach((x,i)=>near(x,matrix(flat)[i],1e-6));
          }else eq(ends[name],p.parts);
        }else assert(p.tip>0&&p.tip<2.305362);
        return p;
      };
      const first=draw(0);frames.push(first.tip);
      if(k>=2460&&k<=2497){
        snapshots.push([k,first.y,first.tip,first.parts[0][3]]);
        if(collect)whole.push([k,first.y,first.tip,first.parts[0][3]]);
        if(collect&&trial&&k>=2461){
          for(let j=0;j<(k===2497?1:8);j++){
            const q=draw(j/8);
            const data=measure(q.parts,s.body.view(j/8,(k+j/8)/hz).pos);
            samples.push({k,a:j/8,tip:q.tip,y:q.y,...data});
          }
          // Revisit an earlier fraction after later fractions and a title-style draw.
          thing.show(s,n.t,0);const idle=readback();eq([idle.tip,idle.y],[2.305362,.030041]);
          ends.down??=idle.parts;eq(idle.parts,ends.down);
        }
        eq(first,draw(0));eq(first,draw(0));
      }
      eq(snapshot(),guard);
    });
    eq([b.steps,n.step,b.phase,n.P.hidden,n.C[2].mode,s.over],[3510,234,'hidden',10,'patrol',false]);
    const bumps=s.story.filter(q=>q.type==='bump').map(q=>[q.t,q.what]);
    eq(bumps,mode==='knock'?[[41,'N17']]:[]);
    return {ticks:state.length,steps:hash(state),hearing:hash(events),story:hash(s.story),input:hash(s.inputs),
      commands:commands.commands,bumps,poses:hash(snapshots),angles:hash(frames)};
  }
  routes.knock=path('knock',true);routes.miss=path('miss',false);
  eq(path('knock',false),routes.knock);eq(path('miss',false),routes.miss);
  const end=await inspect(root,ends.up,ends.down);
  Object.assign(proof,{routes,replayed:true,model:end.model,room:end.room,endpoints:hash(ends),whole});
  if(trial){
    eq(samples.length,289);
    const changes=samples.slice(1).map((s,i)=>s.tip-samples[i].tip);
    assert(Math.min(...changes)>0&&Math.max(...changes)<.01);
    for(let j=1;j<changes.length;j++)assert(changes[j]>changes[j-1]);
    const maximum=key=>Math.max(...samples.map(d=>d[key])),minimum=key=>Math.min(...samples.map(d=>d[key]));
    eq(minimum('triangles'),maximum('triangles'));eq(minimum('count'),maximum('count'));
    proof.arc={samples:samples.length,trace:hash(samples),triangles:maximum('triangles'),vertices:maximum('count'),
      cuts:samples.reduce((n,q)=>n+q.cuts,0),floor:Math.max(Math.abs(minimum('low')),Math.abs(maximum('low'))),
      top:maximum('top'),wall:minimum('wall'),trim:minimum('skirt'),minContacts:minimum('contacts'),
      maxDelta:Math.max(...changes),start:samples[0],finish:samples.at(-1),
      axis:minimum('axis'),closest:samples.find(q=>q.axis===minimum('axis'))};
  }
  return proof;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,side,...rest]=process.argv.slice(2);eq(rest,[]);
  const proof=await sweep(root,side);console.log('Sweep',JSON.stringify(proof));
}
