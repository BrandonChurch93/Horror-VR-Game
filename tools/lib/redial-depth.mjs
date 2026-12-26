// R741. Use both cameras of the installed VR loop and the actual poses.
// Depth only, without light, glass, text, feed pixels or edge blends.
// node tools/lib/redial-depth.mjs [locker beam wait stay unfixed]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,sha} from './listener-walk.mjs';
import {links,lock,transform} from './redial-metal.mjs';
import {distances} from './parallax-depth.mjs';
import {route} from './redial-route.mjs';
import {play} from './redial-play.mjs';
import {stage,visit} from './redial-room.mjs';
import {test,screen} from './redial-check.mjs';
import {fixture} from './postern-fixture.mjs';
const {batches,creature,ray}=await fixture('depth');
const eq=assert.deepStrictEqual,V=()=>new T.Vector3(),M=()=>new T.Matrix4();
const round=x=>+x.toFixed(6),num=640,inside='way edge inside';
const statue=['body','head','arms 0','hands 0','arms 1','hands 1','legs 0','legs 1'];
const ear=['body','head','jaw','ear0','ear1','front0','front1','rear0','rear1'];
const parts=[...new Set([...statue,...ear])],objects=[...parts,'hand: left','hand: right','torch',
  'way panel','way edge',inside,'restart','lens','ring J11','red','dim','green','chain','lock'];
const panes=['main','low','side'],card=['frame','feed','strip','warning','tiles'];
const names=['background',...objects,...card,'mask',
  ...['corridor','armour','office','lobby'].flatMap(r=>['floor','metal','plaster','wood'].map(n=>r+'_'+n)),
  ...['floor','plinth','wall','ceiling','sky','oak','iron','trim','well','cloth','brass','steel','reveal','boards'].map(n=>'sculpture_'+n),'other'];
export const id=Object.fromEntries(names.map((k,i)=>[k,i]));
const tag=k=>k===null?0:id[k]??id.other;
const probes=new Set([...objects,...card]);
eq(new Set(names).size,names.length);

// H11 has a second opening that folds over the right corner. Read
// all three panels from the installed shell. Do not assume the clear
// indices for H10. Exclude soft edges: this is the constant-dim area.
function aperture({scene,state:{hide:q}}){
  const m=scene.getObjectByName('xr hide');
  eq(m.visible,q.on);if(!q.on)return null;
  assert([10,21].includes(q.i));
  eq([q.aimed,q.byBand,q.side,q.dim,!!q.corner],[false,true,null,.25,q.i===10]);
  const {geometry:g,material:a}=m,{index:ix,attributes:{position:p,color:c}}=g;
  eq([a.side,a.transparent,a.depthWrite,a.depthTest,a.vertexColors,m.renderOrder,c.itemSize],
     [T.DoubleSide,true,false,false,true,997,4]);
  const origin=V().fromArray(q.at),right=V().set(1,0,0).applyQuaternion(m.quaternion);
  const far=origin.distanceTo(V().fromArray(q.place)),C=q.corner;
  const close=(x,y)=>Math.abs(x-y)<1e-6;
  assert(close(far,.5));if(C)assert(close(C.x[1],q.room)&&close(C.fwd[1],far));
  const labels={},out=[];
  for(let i=0;i<ix.count;i+=3){
    const indices=[0,1,2].map(j=>ix.getX(i+j));
    if(!indices.every(j=>close(c.getW(j),q.dim)))continue;
    const local=indices.map(j=>V().fromBufferAttribute(p,j));
    const name=!C?'main':local.every(v=>close(v.x,q.room))?'side':local.every(v=>v.y<=C.y[1]+1e-6)?'low':'main';
    const offsets=local.map(v=>[v.x,v.y,-v.z]);
    for(const [x,y,f] of offsets){
      const bounds=name==='main'?[[-q.left,q.right],[-q.under,q.over],[far]]:name==='low'?[C.x,C.y,[far]]:[[q.room],C.y,C.fwd];
      for(const [j,value] of [x,y,f].entries())assert(bounds[j].some(b=>close(b,value)),name+' '+[j,value]);
    }
    const tri=local.map(v=>v.applyMatrix4(m.matrixWorld));
    for(const [j,[x,y,f]] of offsets.entries()){
      const expected=origin.clone().addScaledVector(right,x).addScaledVector(V().set(0,1,0),y);
      expected.addScaledVector(V().fromArray(q.place).sub(origin),1-f/far);
      assert(expected.distanceTo(tri[j])<1e-6);
    }
    (labels[name]??=[]).push(...indices);
    out.push({tri,name},{tri:[...tri].reverse(),name});
  }
  eq(Object.keys(labels).sort(),C?[...panes].sort():['main']);
  for(const v of Object.values(labels))eq([v.length,new Set(v).size],[6,4]);
  if(C)eq(new Set([...labels.low,...labels.side]).size,6);
  return out;
}
// The Statue is a single skinned draw. Recover each face name from
// all three skin indices. Never use the rest pose or a bounding hull.
function sculpt(o,world,batch){
  const {index:ix,attributes:{skinIndex:bone,skinWeight:w}}=o.geometry;
  eq([o.isSkinnedMesh,o.name,ix.count],[true,'the Statue, one mesh',436*3]);
  const item=batch(o,world,'statue',-1),found=new Set();
  for(const [i,face] of item.faces.entries()){
    const indices=[0,1,2].map(k=>ix.getX(3*i+k)),j=bone.getX(indices[0]);
    for(const k of indices)eq([bone.getX(k),w.getX(k)],[j,1]);
    face.name=o.skeleton.bones[j].name;found.add(face.name);
  }
  eq([...found].sort(),[...statue].sort());
  return item;
}
function snapshot(ctx,batch,flat){
  const {rig,scene,cameras,game,state:s,mode,api}=ctx,pane=aperture(ctx),stone=mode!=='wait';
  const one=stone?rig.root.getObjectByName('the Statue, one mesh'):null,cast=stone?new Map():creature(rig,true);
  const cap=api.propBody('recorder_restart@J11'),lens=api.propBody('recorder_lamp@J11');
  assert(cap&&lens&&cap!==lens);
  const alert=game.things.tellLight().tells.find(t=>t.code==='J11');
  const signal=({'#ff2a1a':'red','#400000':'dim','#30d060':'green'})[alert.colour];
  assert(signal&&alert.set===alert.colour);
  if(flat)eq([ctx.phase,ctx.elapsed,mode],['dawn',180,'locker']);
  const world=[],actor=[],overlay=[],grip=[],plate=game.tablet.group;
  function take(o,w,i){
    if(!w.determinant())return;
    if(o===one){actor.push(sculpt(o,w,batch));return;}
    let name=cast.get(o)??(o.name==='copies: torch metal'?'torch':o.name||'other');
    if(o.parent===cap)name='restart';
    if(o.parent===lens)name='lens';
    if(o.name==='night things: boxes'){
      if(links.includes(i)){
        name=i===lock?'lock':'chain';
        // Only try this in the already settled winning pose. Supply
        // a fresh world matrix to the geometry observer, not the game.
        if(flat){
          const old=transform(i,1);
          assert(w.elements.every((v,k)=>Math.abs(v-old.elements[k])<2e-6));
          w=transform(i,1,true);
        }
      }else if(V().setFromMatrixPosition(w).distanceTo(V().set(25.365,1.25,36.186))<1e-5){
        eq(V().setFromMatrixScale(w).toArray().map(round),[.12,.05,.012]);
        const c=new T.Color();o.getColorAt(i,c);eq('#'+c.getHexString(),alert.colour);
        name=signal;
      }
    }
    const tablet=o.parent===plate;
    if(tablet){
      const j=plate.children.indexOf(o);
      name=card[j];assert(name);
      eq([o.name==='camera tiles',o.material.depthFunc,o.renderOrder],
        [j===4,T.AlwaysDepth,j===0?1000:j===3?1002:1001]);
    }
    const layer=cast.has(o)?actor:name===inside?grip:tablet?overlay:world;
    layer.push(batch(o,w,name,i));
  }
  const wm=M();
  scene.traverseVisible(o=>{
    if(!o.isMesh||!o.material.visible||o.isInstancedMesh&&!o.count)return;
    const m=o.material;
    if(o.name===inside)assert(pane&&o.renderOrder===998&&m.transparent&&m.opacity===1&&!m.depthWrite&&!m.depthTest);
    else if(!m.depthWrite)return;
    else assert(m.depthTest&&!m.transparent&&m.opacity===1,o.name);
    assert(!Array.isArray(m)&&m.side===T.FrontSide&&!m.alphaTest&&!m.polygonOffset&&!m.displacementMap,o.name);
    if(o.isInstancedMesh)for(let i=0;i<o.count;i++){o.getMatrixAt(i,wm);take(o,wm.premultiply(o.matrixWorld),i);}
    else take(o,o.matrixWorld,-1);
  });
  eq(actor.map(b=>b.name),stone?['statue']:ear);
  if(plate.visible){
    eq(plate.children.length,5);
    const dead=plate.children[3].visible;
    eq(plate.children[1].visible,!dead);
    if(game.body.state.tablet)eq(dead,!!game.tablet.words().noPicture);
    eq(overlay.map(b=>b.name),card.filter(k=>k!==(dead?'feed':'warning')));
  }else eq(overlay.length,0);
  eq(grip.map(b=>b.name),s.way.inner?[inside]:[]);
  const have=world.map(b=>b.name);
  for(const k of ['hand: left','hand: right','torch','armour_wood','armour_metal','corridor_floor','sculpture_floor',
    'office_floor','lobby_floor','restart','lens',signal,'lock'])
    eq(have.filter(name=>name===k).length,1,k);
  eq(have.filter(k=>k==='chain').length,9);
  eq([have.includes('way edge'),have.includes('way panel')],[!!s.way.bar,!!s.way.panel]);
  const lenses=cameras.map((c,i)=>{
    eq([c.name,c.viewport.toArray(),c.far],[i?'right':'left',[num*i,0,num,num],140]);
    return {view:c.matrixWorld.toArray(),proj:c.projectionMatrix.toArray().map(Math.fround)};
  });
  const eyes=lenses.map(l=>V().setFromMatrixPosition(M().fromArray(l.view)));
  assert(Math.abs(eyes[0].distanceTo(eyes[1])-.063)<1e-6);
  return {lenses,world,actor,pane,grip,overlay,signal};
}
function readEye(q,e){
  const eye=q.lenses[e],clip=new T.Frustum().setFromProjectionMatrix(M().fromArray(eye.proj).multiply(M().fromArray(eye.view).invert()));
  const flat=l=>l.flatMap(f=>f.faces),faces=l=>flat(l.filter(f=>clip.intersectsBox(f.box)));
  const all=flat([...q.world,...q.actor]),buttons=flat(q.overlay),bar=flat(q.grip);
  const world=distances(eye,faces(q.world)),actor=distances(eye,faces(q.actor));
  const inner=bar.length&&distances(eye,bar),band=q.pane&&distances(eye,q.pane);
  const pad=buttons.length&&distances(eye,buttons);
  const check=distances(eye,all),full=check.names.map(tag);
  const mask=Buffer.alloc(num*num),counts=new Uint32Array(names.length),depth=world.depth;
  const seen={},blocked={},samples=new Map(),over={},unmasked={},aperture={},tablet={};
  const wt=world.names.map(tag),at=actor.names.map(tag),pt=pad&&pad.names.map(tag);
  const tick=(set,k)=>{set[k]=(set[k]??0)+1;};
  let projected=0,visible=0;
  for(let i=0;i<mask.length;i++){
    let j=wt[world.owner[i]];
    if(actor.depth[i]>depth[i]){j=at[actor.owner[i]];depth[i]=actor.depth[i];tick(unmasked,names[j]);}
    // Test the full unculled buffer before applying the clear panes.
    if(depth[i]!==check.depth[i]||full[check.owner[i]]!==j)assert.fail('unculled '+[e,i]);
    // At H11 the tablet is in the opaque pass. Even AlwaysDepth
    // surfaces precede the transparent shell and the exit grip.
    // Keep the pre-mask footprint as well as the surviving area.
    if(pad&&pad.owner[i]){
      j=pt[pad.owner[i]];depth[i]=pad.depth[i];tick(tablet,names[j]);
    }
    if(band){
      const panel=band.names[band.owner[i]];
      if(panel)tick(aperture,panel);else{j=id.mask;depth[i]=0;}
    }
    if(inner&&inner.owner[i]){tick(over,names[j]);j=id[inside];depth[i]=inner.depth[i];}
    const k=names[j];assert(k);
    if(actor.depth[i]){
      projected++;
      if(parts.includes(k)){visible++;tick(seen,k);}else tick(blocked,k);
    }
    if(!counts[j]&&probes.has(k))samples.set(j,i);
    counts[j]++;mask[i]=j;
  }
  const bounds={};
  for(let i=0;i<mask.length;i++){
    const k=names[mask[i]];if(!probes.has(k))continue;
    const b=bounds[k]??=[num,num,-1,-1],x=i%num,y=Math.floor(i/num);
    b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y);
  }
  const rays=[];
  for(const [j,i] of samples){
    const name=names[j],layer=name===inside?bar:card.includes(name)?buttons:all;
    rays.push(ray(eye,layer,i,depth[i],name,num));
  }
  eq(counts.reduce((s,x)=>s+x,0),num*num);
  eq(projected,visible+Object.values(blocked).reduce((a,b)=>a+b,0));
  const count=Object.fromEntries(names.map((k,j)=>[k,counts[j]]).filter(([,x])=>x));
  return {mask,depth,out:{projected,visible,unmasked,aperture,seen,blocked,over,tablet,count,bounds,rays,mask:sha(mask)}};
}
// A rising clock can revisit a head transform without revisiting a tick.
// A numerical marker is a body age in a catch. In the locker the same
// packet can last 60 ticks: keep the real end of the packet, not an
// interpolated close-up. "flat" is the isolated matrix check on that pose.
export const marks={
  locker:['hold-short','push-away','outside-box','by-cannon','armour-arch','enter-court','by-casts','face-east',
    'past-plinth','below-bust','inside-door','by-desk','stop-restart','short-j11','work-j11-16','work-j11-31',
    'work-j11-32','release-j11','lower-j11','check-court','check-next','see-locker','miss-locker','take-locker',
    'pull-199','pull-last','look-out','step-41795','step-41855','last','dawn-60','dawn-120','dawn-180','flat'],
  beam:['see-statue','by-cannon','enter-court','inside-door','by-desk','end-desk','look-north',0,6,12,18,42,84],
  wait:['by-desk','short-j11','work-j11-3',0,6,12,18,42,84],
  stay:['work-j11-32','check-next',0,6,12,18,42,84],
  unfixed:['short-j11','work-j11-32','lower-j11','check-court','check-next','look-out','dawn-180']
};
export async function inspect(f,mode,select=marks[mode],save=()=>{}){
  assert(Object.hasOwn(marks,mode)&&select.length&&new Set(select).size===select.length);
  const input=route(mode),v=await play(f.lib,input),proof=test(v),batch=batches(),rows=[];
  const vr=await visit(f,v,ctx=>{
    const {k,label,age,state:s,game,rig,torch,phase,elapsed}=ctx;
    const mark=age??(phase==='dawn'?'dawn-'+elapsed:label?label.replace(/^redial-/,''):'step-'+k);
    for(const t of mark==='dawn-180'&&mode==='locker'?[mark,'flat']:[mark]){
      if(!select.includes(t))continue;
      const n=game.session.night,b=game.body.state,c=s.way.cur;
      assert(rig===game.creatures.rigs[mode==='wait'?2:0]);
      const q=snapshot(ctx,batch,t==='flat'),data=q.lenses.map((_,i)=>readEye(q,i));
      const row={t,k,night:n.t,age,elapsed:elapsed??null,phase,body:b.phase,at:[b.x,b.z],look:b.yaw,fade:round(s.veil.dark),
        target:mode==='wait'?'listener':'statue',attacker:rig.root.position.toArray(),torch:torch.on,
        grip:c?[c.code,c.mode,round(c.d),c.held,c.spent]:null,signal:q.signal,shown:!!q.overlay.length,
        tablet:b.tablet,hide:s.hide.on,views:hash(q.lenses),eyes:data.map(d=>d.out)};
      rows.push(row);save(mode,row,data);
    }
  });
  eq(rows.map(r=>r.t),select);eq([vr.body,vr.events,vr.commands],[proof.body,proof.rules,proof.commands]);
  screen(vr,input);
  return {mode,vr:hash(vr),gameplay:hash(proof),rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await stage(),args=process.argv.slice(2);
  for(const name of args.length?args:Object.keys(marks)){
    const r=await inspect(f,name,marks[name],(m,r)=>{
      const summary=r.eyes.map(({count:a,projected,visible,aperture:q})=>[projected,visible,a.head??0,a.jaw??0,
        a['hand: left']??0,a['way edge']??a[inside]??0,a.restart??0,a['ring J11']??0,a[r.signal]??0,
        a.feed??a.warning??0,q.main??0,a.chain??0,a.lock??0]);
      console.log('Eyes',m,r.t,r.k,r.night,r.fade,r.signal,JSON.stringify(summary));
    });
    console.log('Depth',name,hash(r),JSON.stringify(r));
  }
}
