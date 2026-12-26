// R709. Follow the same controllers all the way from the title, not
// a Listener spawned at a convenient point in the Lobby.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Texture,TextureLoader,FrontSide} from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {rules,nav,map,sha,hash} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {leaveGallery} from './transom-gallery.mjs';
import {triangles} from './pass-room.mjs';
import {program} from './breakaway-run.mjs';
import {order,places} from './breakaway-route.mjs';
const eq=assert.deepStrictEqual,json=p=>JSON.parse(read(p));
const ids=[0,1,2];

export function looks(mode){
  const p=program(mode),steps=places.filter(k=>k>=240).map(k=>p.free+k);
  if(mode==='beat')steps.push(p.last-1);
  eq(steps,p.marks.filter(k=>k>=p.free+240&&k<p.last));
  return steps;
}

// The session ticks at 60 Hz. The animation takes the NEW velocity,
// yaw and sound before drawing the interpolated positions at alpha=0.
// Only the top-level node is reported in the browser, to centimetres.
function snapshot(cast,at,k){
  cast.place(at);cast.group.updateMatrixWorld(true);
  const {root,head,body,ears,jaw,legs}=cast.rigs[2];
  const pieces=new Map([[body.children[0],'body'],[head,'head'],[jaw.children[0],'jaw'],
    ...ears.map((g,i)=>[g.children[0],'ear'+i]),...legs.map((g,i)=>[g.children[0],'leg'+i])]);
  eq([root.visible,head.scale.toArray(),head.geometry.parameters.radius],[true,[.16,.14,.19],1]);
  const faces=[],matrices={};
  root.traverseVisible(m=>{
    if(!m.isMesh)return;
    const name=pieces.get(m);assert(name&&!matrices[name]);
    const {side,transparent,depthWrite,depthTest}=m.material;
    eq([side,transparent,depthWrite,depthTest],[FrontSide,false,true,true]);
    matrices[name]=m.matrixWorld.toArray();
    faces.push(...triangles(m,m.matrixWorld,name));
  });
  eq([Object.keys(matrices).length,faces.length],[9,448]);
  const center=matrices.head.slice(12,15);
  return {k,at:root.position.toArray(),center,matrices,faces};
}

export async function replay(api,mode){
  const p=program(mode),keys=looks(mode),frames=[],cast=buildCreatures(map,rules);
  cast.reset();
  let steps=0,started=false;
  const ref=await leaveGallery({...api,makeFix(o){
    const f=api.makeFix(o);
    return {...f,frame(a){
      f.frame(a);
      if(started)return;
      const b=o.game.body.state,s=o.game.session,step=s.step;
      eq(b.steps,0);started=true;
      s.step=()=>{
        step();eq(b.steps,++steps);
        const at=ids.map(i=>s.creature(i,1)),j=at[2].heard;
        cast.step(at,j<0?null:[nav.x[j],nav.y[j]],b.phase==='free'?[b.x,b.eye,b.z]:null);
        if(!keys.includes(steps))return;
        eq([b.phase,b.torch,s.over,at[2].mode],['free',false,false,mode==='rush'?'hunt':'patrol']);
        assert(Math.hypot(b.x-30,b.z-38.5)<1e-6);
        frames.push(snapshot(cast,ids.map(i=>s.creature(i,0)),steps));
      };
    }};
  }},{...p,commands:hash(p.rows)});
  eq(steps,p.last);eq(frames.map(f=>f.k),keys);
  const {body,rules:night,tape}=ref.summary;
  return {frames,summary:{steps,body,night,tape,bones:hash(frames.map(f=>f.matrices))}};
}

// Load the game's own materials and transforms. In particular, the
// GLB author's two-sided flags are NOT the game's depth/side settings.
// Texture samples and baked light are not used in a triangle test.
const pins=[
  'b7d8315d32de00af38c4dbea3763fa8cd8ba1bcb448adcf0ad7c432b41675761',
  'adab31f3009da892b87d54da9bfcb6cc01fc5897b7a223a35e43e3865fdb9375',
  'b142f421fad5d4b4fea6b054f5dc6c0a9bc9d99637561d0c154a6b4ee145e7c7'
];
export async function museum(api){
  const {lobby,hall}=json('data/rooms.json'),{mammoth}=json('data/statues.json');
  const light=json('data/light.json').mammoth,{draw}=json('config/showcase.json').tiers.quest;
  eq(mammoth.place,[{code:'dais',room:'hall',x:30,y:.5,z:21.5,rot:0}]);
  eq([draw.lightCopies,lobby.rough,hall.rough],[true,true,true]);
  const base='https://fixture.invalid/',files=new Map([lobby,hall,light].map((p,i)=>{
    eq(p.sha256,pins[i]);return [base+p.file,p];
  }));
  const {fetch,ProgressEvent}=globalThis,proto=TextureLoader.prototype,load=proto.loadAsync;
  const faces=[],summary={};
  try{
    globalThis.fetch=async req=>{
      const f=files.get(req.url);assert(f,req.url);files.delete(req.url);
      const bytes=read('public/'+f.file);eq(sha(bytes),f.sha256);
      return new Response(bytes);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o);}};
    proto.loadAsync=async()=>new Texture();
    const rooms=await api.loadRooms({lobby,hall},base,{baked:false});
    const statue=await api.loadProps({mammoth},base,{draw});
    eq(files.size,0);
    for(const {group} of [rooms,statue]){
      group.updateMatrixWorld(true);
      group.traverseVisible(m=>{
        if(!m.isMesh)return;
        const {name,material:{depthTest,depthWrite,transparent,side}}=m;
        const pane=name.endsWith('_case');
        eq([depthTest,depthWrite,transparent,side],[true,!pane,pane,FrontSide],name);
        const batch=triangles(m,m.matrixWorld,name);
        assert(!summary[name]);summary[name]=[batch.length,depthWrite,side];
        if(!pane)faces.push(...batch);
      });
    }
  }finally{
    globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=load;
  }
  eq([faces.length,Object.keys(summary).length],[27692,10]);
  return {faces,summary,pins};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const mode of order){
    const {frames,summary}=await replay(api,mode);
    console.log(mode,JSON.stringify(summary));
    for(const {k,at,center} of frames)console.log(k,JSON.stringify([at,center]));
  }
  console.log('Solids',JSON.stringify((await museum(api)).summary));
}
