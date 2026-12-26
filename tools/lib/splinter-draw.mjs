// R711. Compare the actual batches prepared by the trial game to the
// individual parts of the GLB, including out-of-order draw requests.
// No GL context, screenshot, air lattice, or substitution for the rules.
// node tools/lib/splinter-draw.mjs out/work/<trial>
import ok from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,DynamicDrawUsage} from 'three';
import {setup} from './splinter-hook.mjs';
const eq=ok.deepStrictEqual,first=11528;
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
const same=(a,b,id)=>ok(a.constructor===b.constructor&&bytes(a).equals(bytes(b)),id);
const key=b=>createHash('sha256').update(b).digest('hex');
function dense(p){
  // Give the same held pad to each body step instead of drawing once
  // per packet. Assert below that the full route and rule inputs agree.
  const rows=[];
  for(const [i,r] of p.rows.entries()){
    const {k}=p.timeline[i];
    if(k-r.n>=first&&k<first+120){
      for(let j=0;j<r.n;j++)rows.push({...r,n:1});
    }else rows.push(r);
  }
  return rows;
}
export async function check(root){
  await setup(root);
  const {fixture}=await import('./vessel-load.mjs'),{rig}=await import('./splinter-check.mjs');
  const {follow}=await import('./dock-handoff.mjs'),{pullPlan}=await import('./amphora-inputs.mjs');
  const {map,world,nav,rules,hz,hash}=await import('./listener-walk.mjs');
  const {openSession}=await import('../../src/game/session.js'),{createSim}=await import('../../src/sim/night.js');
  const {BODY_DT}=await import('../../src/core/time.js');eq(BODY_DT,1/hz);
  const {instrument}=await fixture(root,true),s=await rig(root);
  const index=map.noise.findIndex(q=>q.code==='N22'),height=map.noise[index].on;
  eq([index,height],[21,.9]);
  const point=new Vector3(),mat=new Matrix4(),coords=new Map();
  const pointCounts=s.batches.map(b=>b.xyz.count);
  let samples=0,points=0,repeated=0,rewound=0,settled=0,maxRadius=0,firstRadius,restRadius;
  function read(slot,k,alpha){
    const {both}=slot;
    eq(both.map(m=>m.userData.part),['crock','print']);
    ok(both[0].instanceMatrix===both[1].instanceMatrix&&both[0].boundingSphere===both[1].boundingSphere);
    // The reference uses makeRotationY, the game composes a quaternion.
    // Compare the mathematical transform exactly (0 and -0 are equal).
    // splinter-trace separately compares the two game matrices bit for bit.
    both[0].getMatrixAt(0,mat);ok(mat.equals(s.mat));
    const changed=s.pose((k-first+alpha)*BODY_DT,height,rules.hand.gravity);
    const hash=createHash('sha256'),versions=[];
    for(const [j,m] of both.entries()){
      const b=s.batches[j],g=m.geometry,a=g.attributes;
      ok(m.frustumCulled&&m.visible&&m.count===1);
      eq([a.normal.usage,a.position.usage],[DynamicDrawUsage,DynamicDrawUsage]);
      same(a.position.array,b.xyz.array,'points '+k+' '+j);
      same(a.normal.array,b.ns.array,'normals '+k+' '+j);
      same(g.index.array,b.mesh.geometry.index.array,'indices '+k+' '+j);
      const u=b.mesh.geometry.attributes.uv;
      for(let i=0;i<a.position.count;i++){
        ok(a.uv.getX(i)===u.getX(i)&&a.uv.getY(i)===Math.fround(1-u.getY(i)));
        point.fromBufferAttribute(a.position,i);
        if(g.boundingBox)ok(g.boundingBox.containsPoint(point));
        if(g.boundingSphere)ok(g.boundingSphere.distanceToPoint(point)<1e-7);
        ok(m.boundingSphere.containsPoint(point.applyMatrix4(mat)),'sphere '+k+' '+i);
        points++;
      }
      versions.push(a.position.version,a.normal.version);
      hash.update(bytes(a.position.array)).update(bytes(a.normal.array));
    }
    const {radius}=both[0].boundingSphere;
    maxRadius=Math.max(maxRadius,radius);if(k===first&&alpha===0)firstRadius=radius;
    if(k>=first+hz)restRadius=radius;
    const sha=hash.digest('hex'),id=k+alpha;
    if(coords.has(id))eq(sha,coords.get(id));
    else coords.set(id,sha);
    samples++;
    return {sha,versions,changed};
  }
  const p=pullPlan('slow');
  function run(mode){
    let slots,last,body,session,show,spare=0,final=null,whole,broken,original;
    const seen=[];
    const env=instrument((b,g,all)=>{
      if(slots)return;
      slots=all;body=b;original=g;
      whole=slots.find(t=>t.code==='N22');broken=slots.find(t=>t.code==='N22/broken');
      for(const mesh of broken.both){
        mesh.geometry.computeBoundingBox();mesh.geometry.computeBoundingSphere();
      }
    });
    function state(k,split){
      const info=body.makers[index];
      eq([info.code,info.broken,info.crackStep,info.moved,original.drawn(index)],
        ['N22',split,split?first:-1,false,split?'broken':'standing']);
      for(const [t,on] of [[whole,!split],[broken,split]]){
        eq(env.api.copyAt(t.code).shown,on);
        for(const m of t.both){
          eq(m.visible,on);eq(m.boundingSphere.isEmpty(),!on);
          m.getMatrixAt(t.k,mat);eq(Math.abs(mat.determinant())>.5,on);
          if(t===whole&&on)eq(mat.elements.slice(12,15),[44.2,height,19.3].map(Math.fround));
        }
      }
    }
    function buildThings(opts){
      const g=env.api.buildThings(opts);show=g.show;
      return {...g,show(...args){
        session=args[0];const k=opts.body.state.steps;
        if(mode==='skip'&&k>=first&&k<first+7){spare++;return;}
        show(...args);state(k,k>=first);if(k<first)return;
        const view=a=>{show(...args.slice(0,5),a);return read(broken,k,a);};
        if(final){
          eq(broken.both.flatMap(m=>[m.geometry.attributes.position.version,m.geometry.attributes.normal.version]),final.versions);
          settled++;return;
        }
        const plain=read(broken,k,0);seen.push([k,plain.sha]);
        // A controller packet may span several steps. Compare to the
        // last draw, not to the presumed state one body step ago.
        if(last){
          const stillMoving=(last.k-first)*BODY_DT<Math.max(...s.pieces.map(p=>p.stop));
          ok(k>last.k);eq(plain.sha!==last.sha,stillMoving,mode+' '+last.k+' -> '+k);
        }
        last={k,sha:plain.sha};
        if(k===first+7||k===first+24||k===first+57){
          const again=view(0);
          eq([again.sha,again.versions,again.changed],[plain.sha,plain.versions,false]);repeated++;
          const next=view(.75),back=view(.25),same=view(.75),zero=view(0);
          ok(next.sha!==back.sha&&next.sha!==plain.sha);
          eq([same.sha,zero.sha],[next.sha,plain.sha]);rewound++;
        }
        if(k>=first+hz)final=plain;
      }};
    }
    const result=follow({...env,api:{...env.api,buildThings}},mode==='dense'?dense(p):p.rows);
    ok(final);eq(seen[0][0],first+(mode==='skip'?7:0));
    eq(spare,mode==='skip'?7:0);
    if(mode==='dense'){
      eq(seen.map(v=>v[0]),Array.from({length:hz+1},(_,j)=>first+j));
      eq(seen.at(-1)[1],seen.at(-2)[1]);eq(seen.at(-1)[1],seen.at(-3)[1]);
    }
    // New seed on the very SAME body, group, draw cache, and copies.
    // No model re-load and no manual repair between the two nights.
    const {source,seed}=session;
    const next=openSession({sim:createSim(world),nav,map,rules,seed:seed+1,body,source});
    eq([body.state.steps,next.seed],[0,seed+1]);
    show(next,0,0,[],0,0);state(0,false);eq(original.pieces(index),null);
    const reset=whole.both.map(m=>key(bytes(m.geometry.attributes.position.array)));
    next.step();show(next,next.night.t,0,[],BODY_DT,0);state(1,false);
    source.stop?.();
    const {inputs,track,beats,phases,end}=result;
    return {mode,spare,prepared:seen.length,start:seen[0][0],last:seen.at(-1)[0],digest:hash(seen),
      result:hash({inputs,track,beats,phases,end}),reset:hash(reset),atRest:final.sha};
  }
  const runs=['normal','skip','dense'].map(run);
  for(const k of ['result','reset','atRest'])eq(new Set(runs.map(r=>r[k])).size,1,k);
  ok(maxRadius>firstRadius&&restRadius>firstRadius&&repeated>=3&&rewound>=3&&settled>0);
  eq(points,samples*pointCounts.reduce((a,b)=>a+b,0));
  const report={runs,pointCounts,samples,points,repeated,rewound,settled,firstRadius,maxRadius,restRadius};
  console.log('Draw',JSON.stringify(report));console.log('Output hash',hash(report));
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await check(process.argv[2]);
