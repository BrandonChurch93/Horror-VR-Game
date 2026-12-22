// R594, lead QA only. H22, first view and return from cover. An untouched
// player view on each side of each set of diagnostic draws. No change to
// game code, grip target, lighting, pose, night state or camera.
// node tools/lib/locker-layers.mjs plan|left|right|pair DIR REV TREE
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {readFileSync} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {office} from './desk-live.mjs';
import {deskFace} from './desk-pixels.mjs';
import {record,start} from './locker-gap-live.mjs';
import {plan,hands} from './cover-plan.mjs';
import {pages} from './cover-live.mjs';
import {program} from './cover-sample.mjs';

const eq=assert.deepEqual;
export const moments=['in-clear','out-half','out-finish','out-clear'];
export const waits=1190;
export const layers=['game','text','handle','text+handle','desk','text+desk','handle+desk','text+handle+desk','restored'];
export function choose(p,hand){
  const c=pages(p).find(k=>k.name==='matrix-'+hand+'-1');
  const rows=c.rows.filter(r=>r.id==='h22-open');
  eq([rows.length,c.eye,c.rows.indexOf(rows[0])],[1,800,5]);
  return {...c,rows,name:'layers-'+hand};
}
export function script(c){
  let s=program(c);
  const once=(a,b)=>{eq(s.split(a).length,2,a);s=s.replace(a,()=>b);};
  // Hold the normal starting pose in the office up to the original
  // placement step. The other five entries aren't part of this test.
  once('reset();H.position.set(0,r.height,0);',
    'for(let a=0;a<'+waits+';a+=60)await move("wait"+a,Math.min(60,'+waits+'-a));\n'+
    '      reset();H.position.set(0,r.height,0);');
  once('views.push(await window.__coverView(r,q.game.steps,800,draw));','');
  once('    return v;\n  }\n  async function attemptAt',
    '    if('+JSON.stringify(moments)+'.includes(key))views.push(await window.__layers(rows[0],v,draw,'+JSON.stringify(layers)+'));\n'+
    '    return v;\n  }\n  async function attemptAt');
  return s;
}

export function observe(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set(),renderers=new Set();
  hub.addEventListener('observe',({detail:m})=>{
    if(m.isScene)scenes.add(m);
    if(m.isWebGLRenderer)renderers.add(m);
  });
  const ok=(x,why)=>{if(!x)throw Error(why);};
  const one=(a,why)=>{ok(a.length===1,why+' '+a.length);return a[0];};
  const same=(a,b,why)=>ok(JSON.stringify(a)===JSON.stringify(b),why);
  // Only replace the six active indices belonging to the office glow.
  // Neither the desk's body nor any other emissive panel is removed.
  function panel(scene){
    const group=one(scene.userData.playJoined.across.filter(g=>g.mesh.name==='rooms unlit: one mesh'),'unlit');
    const i=group.list.findIndex(p=>p.parent.name==='office'&&p.userData.part==='glow');
    ok(i>=0&&(group.bits&(1<<i))&&group.list[i].name==='office_glow','inactive panel');
    const geo=group.mesh.geometry,{index:idx,drawRange:d}=geo,ids=[...group.corners[i]];
    const active=idx.array.slice(d.start,d.start+d.count),loc=active.indexOf(ids[0]),at=d.start+loc;
    ok(ids.length===6&&loc>=0&&loc%3===0&&ids.every((v,k)=>active[loc+k]===v),'panel indices');
    const points=a=>ids.map(j=>[a.getX(j),a.getY(j),a.getZ(j)]);
    const quad={at,indices:ids,count:d.count,start:d.start,bits:group.bits,part:group.list[i].name,
      points:points(geo.attributes.position),colors:points(geo.attributes.color),world:group.mesh.matrixWorld.toArray()};
    let off=false;
    function check(){
      same([d.start,d.count,group.bits],[quad.start,quad.count,quad.bits],'draw changed');
      ok(active.every((v,j)=>idx.array[d.start+j]===(off&&j>=loc&&j<loc+6?ids[0]:v)),'other index changed');
    }
    const set=hide=>{
      check();if(hide===off)return;
      idx.array.set(hide?Array(6).fill(ids[0]):ids,at);
      idx.clearUpdateRanges();idx.addUpdateRange(at,6);idx.needsUpdate=true;off=hide;check();
    };
    return {quad,set,check};
  }
  window.__layers=async(r,q,draw,names)=>{
    const G=window.__game,X=window.__gameXR,stand=q.key==='in-clear',inside=q.key!=='out-clear';
    const scene=one([...scenes].filter(s=>s.getObjectByName('night creatures')&&s.getObjectByName('way edge inside')),'scene');
    const renderer=one([...renderers].filter(a=>a.xr.isPresenting),'XR');
    const board=scene.getObjectByName('xr words prompt'),bar=scene.getObjectByName(inside?'way edge inside':'way edge');
    for(const mesh of [board,bar])ok(mesh.isMesh&&mesh.visible&&mesh.parent.visible&&mesh.layers.mask===1,'inactive '+mesh.name);
    const eye=()=>renderer.xr.getCamera().cameras.map(c=>({view:c.matrixWorldInverse.toArray(),
      projection:c.projectionMatrix.toArray(),viewport:c.viewport.toArray()}));
    const planes=()=>[board,bar].map(m=>({name:m.name,order:m.renderOrder,world:m.matrixWorld.toArray()}));
    const p={label:q.key,step:q.step,clock:q.t,frames:[],bounds:q.bounds,inside,stand};
    if(stand)ok(G.stand(0,...r.view.place,...r.spot)===true,'stand Statue');
    const frozen=JSON.stringify(G.night());
    let desk;
    try{
      for(const omit of names){
        if(omit.includes('text'))board.layers.set(31);
        if(omit.includes('handle'))bar.layers.set(31);
        desk?.set(omit.includes('desk'));
        draw.begin(false);
        const [pic,probe]=await Promise.all([X.picture('image/png'),X.probe()]);
        const s=pic.state,frame=s.counts.pictures;
        for(const a of [s,probe.state]){
          ok(a.counts.pictures===frame&&a.game.steps===q.step&&a.phase==='night'&&a.game.phase===q.phase&&
            a.game.hidden===q.hidden&&a.hide.on===inside&&!a.torch.on&&!a.game.torch&&a.veil.cut===0&&
            a.views===2&&a.way.pulses===q.pulses,'state drift '+q.key+' '+omit);
          same(a.words.promptLines,q.words,'text');same(a.rig,q.rig,'rig');
        }
        ok(JSON.stringify(G.night())===frozen,'rules changed');
        if(!desk){
          desk=panel(scene);p.desk=desk.quad;p.eyes=eye();p.planes=planes();p.head=s.head;p.hide=s.hide;
          p.texture=board.material.map.image.toDataURL('image/png');
          p.subject=G.screen().creatures[0];
          ok(!stand||p.subject.shown&&p.subject.name==='statue','Statue');
        }
        desk.check();same(planes(),p.planes,'mesh moved');same(eye(),p.eyes,'eye moved');same(s.head,p.head,'head moved');
        same(s.hide,p.hide,'shell changed');
        p.frames.push({omit,frame,draws:draw.read(),masks:[board.layers.mask,bar.layers.mask],
          url:pic.url,gl:probe.eyes,words:s.words.promptLines,handle:s.way.drawn?.handle});
        board.layers.mask=bar.layers.mask=1;
      }
    }finally{
      board.layers.mask=bar.layers.mask=1;desk?.set(false);
      if(stand)ok(G.stand(0)===true,'release Statue');
    }
    console.log('Cover layers',p.label,p.step,p.clock,p.frames.length);
    return p;
  };
}

export function xor(a,b){
  eq(a.length,b.length);const d=Buffer.allocUnsafe(a.length);
  for(let k=0;k<d.length;k++)d[k]=a[k]^b[k];
  return d;
}
export function validateDesk(p,face){
  const d=p.desk;eq(d.part,'office_glow');
  eq(d.indices.map(x=>x-d.indices[0]),face.indices);
  eq(d.points,face.indices.map(i=>face.vertices[i]));
  eq(d.world,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
  assert(d.at>=d.start&&d.at%3===0&&d.at+6<=d.start+d.count);
}
async function saveViews(v,save){
  const n=v.config.eye,prefix='data:image/png;base64,',face=deskFace(readFileSync('public/rooms/office.glb'));
  for(const p of v.views){
    let first;
    eq(p.frames.map(f=>f.omit),layers);validateDesk(p,face);
    for(const [i,f] of p.frames.entries()){
      assert(f.url.startsWith(prefix));
      const png=Buffer.from(f.url.slice(prefix.length),'base64');
      const {data,info}=await sharp(png,{failOn:'warning',limitInputPixels:2*n*n}).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels],[2*n,n,3]);eq(f.gl,[0,1].map(e=>gl(data,n,e)));
      const image={raw:sha(png),rgb:sha(data)};
      if(!i){
        first=data;
        const b=await sharp(first,{raw:{width:2*n,height:n,channels:3}}).webp({lossless:true,effort:4}).toBuffer();
        assert((await sharp(b).raw().toBuffer()).equals(first));image.webp=sha(b);save(p.label+'.webp',b);
      }else if(!first.equals(data)){
        const b=gzipSync(xor(data,first),{level:7});assert(xor(gunzipSync(b),first).equals(data));
        image.delta=sha(b);save(p.label+'-'+i+'.gz',b);
      }
      delete f.url;f.image=image;
    }
    eq(p.frames.at(-1).image.rgb,sha(first));console.log('Restored',p.label,sha(first));
  }
  if(!v.stop)eq(v.views.map(p=>p.label),moments);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,out,game,tree,...extra]=process.argv.slice(2);
  eq(extra,[]);assert([...hands,'plan','pair'].includes(mode));
  const p=await plan(),list=hands.filter(h=>!hands.includes(mode)||h===mode).map(h=>choose(p,h));
  eq(sha(readFileSync('public/rooms/office.glb')),office);
  for(const c of list){new Function('return ('+script(c)+')');console.log(c.name,hash(c),sha(script(c)),sha(observe.toString()));}
  if(mode!=='plan')await start(out,{game,tree},async(browser,b)=>{
    for(const c of list)await record(c,script(c),observe,out,browser,b,saveViews);
  });
  process.exit(0);
}
