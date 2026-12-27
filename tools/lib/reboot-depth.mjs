// R773. Where is the Listener while the guard is holding Restart?
// Use the replayed poses, including the head turn, not a target lookAt.
// node tools/lib/reboot-depth.mjs left glance 33135 33149 33165
// node tools/lib/reboot-depth.mjs timing
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,sha,hz} from './listener-walk.mjs';
import {distances} from './parallax-depth.mjs';
import {links,lock,transform} from './redial-metal.mjs';
import {load,trace} from './reboot-route.mjs';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),size=640;

// Reuse the R741 triangle, culling, overlay and independent-ray checks
// without modifying that control. Only add exports to a private URL.
async function expose(part,digest,names){
  const url=new URL('./redial-'+part+'.mjs?reboot',import.meta.url);
  const code=readFileSync(url,'utf8');eq(sha(code),digest);
  const hook='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:url.href,code:code+'\nexport {'+names+'};'}});
  return import(url.href);
}
function lenses({rig,row}){
  const origin=new T.Vector3().fromArray(row.head),head=new T.Quaternion().fromArray(row.head,3);
  return ['left','right'].map((name,i)=>{
    const c=new T.PerspectiveCamera(90,1,.05,140);
    c.name=name;c.viewport=new T.Vector4(i*size,0,size,size);
    c.position.set(i?.0315:-.0315,0,0).applyQuaternion(head).add(origin).applyMatrix4(rig.matrixWorld);
    c.quaternion.multiplyQuaternions(rig.quaternion,head);c.updateMatrixWorld(true);
    return c;
  });
}
// Do not take the old instance numbers on faith in the larger fixture.
function chain(scene){
  const box=scene.getObjectByName('night things: boxes'),m=new T.Matrix4(),color=new T.Color();
  for(const i of links){
    assert(i<box.count);box.getMatrixAt(i,m);m.premultiply(box.matrixWorld);
    const rest=transform(i,0);
    assert(m.elements.every((v,j)=>Math.abs(v-rest.elements[j])<2e-6),'chain index '+i);
    box.getColorAt(i,color);eq(color.getHexString(),i===lock?'b08d3c':'9a9aa0');
  }
}
// A geometry count, not screen colour or evidence for glyphs. The
// historic left mesh plays the active hand, whichever physical grip.
export function features(d){
  return d.marks.map(m=>[m.projected,m.visible,m.solo,m.seen.head??0,
    (m.seen.ear0??0)+(m.seen.ear1??0),m.seen.jaw??0,m.count['hand: left']??0,
    m.count.restart??0,m.count['ring J11']??0,m.count[d.signal]??0,m.count.lens??0,
    m.count.warning??m.count.feed??0,m.count.strip??0,m.count.tiles??0,m.count['way edge inside']??0]);
}
export async function stereo(){
  const reader=await expose('depth','f46f5863284482a0c7223ccd28eb263962b67dcdbe7d7c18371f0f2b2aa6cb5b','snapshot,readEye,batches');
  const art=await expose('stills','ad58ebab4ec0e98b8b9f8cc914047c7b53b0b84fb07d5edcad6a082c5af2abfa','eyePixels,together,palette');
  eq(Object.keys(reader.id),Object.keys(art.palette));
  return function setup(){
    const cache=reader.batches();
    return function frame(q,p,key,{pixels=true}={}){
      const {scene,pool,hide,hand,actors,body,b,things,tablet,way,session:s,headMotion:h}=q;
      const k=b.steps,w=way.state(),n=s.night,rig=actors.rigs[2],at=rig.root.position;
      assert(k>=p.marks.start&&!s.over);eq([h.lean,h.rise,h.dark,b.torch],[0,0,0,false]);
      chain(scene);
      const ctx={mode:'wait',scene,api:pool.api,cameras:lenses(q),rig,game:{things,tablet,body},
        state:{hide:hide.state,way:w}};
      const raw=reader.snapshot(ctx,cache,false);
      const head=raw.actor.flatMap(a=>a.faces.filter(f=>f.name==='head'));assert(head.length);
      const data=[0,1].map(i=>reader.readEye(raw,i));
      const marks=data.map((d,i)=>{
        eq(sha(d.mask),d.out.mask);
        const single=distances(raw.lenses[i],head);
        let solo=0;
        for(let j=0;j<d.mask.length;j++){
          if(single.owner[j])solo++;
          else assert(d.mask[j]!==reader.id.head);
        }
        return {...d.out,solo};
      });
      const f=q.fix.state(),r=f.pieces.J11,a=r.parts[0],j=n.jobs[2],g=w.cur;
      const notes={source:'stereo depth',n:size,key,step:k,time:n.t,hand,phase:b.phase,pace:b.pace,
        guard:[b.x,b.z],at:at.toArray(),mode:n.C[2].mode,distance:round(Math.hypot(at.x-b.x,at.z-b.z)),
        pose:hash(raw.actor.map(o=>o.faces.map(f=>f.tri))),lenses:raw.lenses,head:q.row.head,
        yaw:round(b.yaw),pitch:round(b.pitch),pad:hash([q.row.left,q.row.right]),words:tablet.words(),
        grip:g?[g.code,g.mode,g.held,g.spent,round(g.d)]:null,signal:raw.signal,
        job:[j.prog,j.fixedAt,n.F.nocam],touch:[b.focus?.o.code??null,r.pressed,r.use,round(-1000*a.value)],
        tip:f.hand.tip?.map(round)??null,prompt:b.prompt,marks};
      return {notes,pixels:pixels?art.together(...data.map(d=>art.eyePixels(d))):null};
    };
  };
}
// Measure the approach continuously, including the step just before
// the 8 mm press. Do not infer onset by interpolating between stills.
// Report disjoint intervals too: a glimpse can vanish and come back.
function intervals(rows,part,both){
  const ranges=[];
  for(const [k,,,,,eyes] of rows){
    const hit=eyes.map(e=>e[part]>0);
    if(both?!hit.every(Boolean):!hit.some(Boolean))continue;
    if(ranges.at(-1)?.[1]===k-1)ranges.at(-1)[1]=k;
    else ranges.push([k,k]);
  }
  return ranges;
}
async function timing(){
  const pool=await load(),make=await stereo(),sets=[];
  for(const hand of ['left','right'])for(const key of ['run','glance','turn']){
    const frame=make(),rows=[],masks=[];
    const r=await trace(pool,hand,key,(q,p,id)=>{
      const k=q.b.steps,start=p.marks.touch;
      if(k<start||q.session.over)return;
      eq(k,start+rows.length);
      const {notes:d}=frame(q,p,id,{pixels:false});
      eq([d.mode,d.phase,d.pace,d.job[2]],['hunt','free','still',true]);
      for(const m of d.marks){
        eq(m.visible,Object.values(m.seen).reduce((a,b)=>a+b,0));
        eq(m.projected-m.visible,Object.values(m.blocked).reduce((a,b)=>a+b,0));
        assert(m.rays.length>0);
      }
      const row=[k,d.distance,d.touch,d.job,d.signal,features(d),d.pose,d.marks.map(m=>m.rays.length)];
      rows.push(row);masks.push(d.marks.map(m=>m.mask));
      console.log('Step',hand,key,JSON.stringify(row));
    });
    const stop=r.events.at(-1)[0];
    eq(r.events.at(-1),[stop,'caught','listener']);
    eq([rows[0][0],rows.at(-1)[0],rows.length],[stop-hz,stop,hz+1]);
    const report={hand,key,stop,hz,count:rows.length,any:intervals(rows,1,false),
      both:intervals(rows,1,true),head:intervals(rows,3,true),route:hash(r),
      rows:hash(rows),masks:hash(masks)};
    sets.push(report);console.log('Window',JSON.stringify(report));
  }
  console.log('Windows',sets.length,sets.reduce((s,r)=>s+r.count,0),hash(sets));
}
async function selected([hand,key,...steps]){
  const pool=await load(),make=await stereo(),frame=make(),wanted=new Set(steps.map(Number));
  assert(wanted.size>0&&wanted.size===steps.length);
  const result=await trace(pool,hand,key,(q,p,name)=>{
    if(!wanted.delete(q.b.steps))return;
    const {notes:d}=frame(q,p,name,{pixels:false});
    console.log('Eyes',hand,name,d.step,d.mode,d.distance,d.signal,JSON.stringify(d.touch),JSON.stringify(d.job),
      JSON.stringify(features(d)),JSON.stringify(d.marks.map(m=>m.bounds.restart??m.blocked)));
  });
  eq(wanted.size,0);console.log('Input',result.pad,'result',result.proof);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);
  if(args.length===1&&args[0]==='timing')await timing();
  else await selected(args);
}
