// R598. Extend the two wrist drops with a natural lower look at the
// locker. Only the headset and two controller poses change. No copy,
// prop, light intensity, game camera or player state is written.
// node tools/lib/shard-near.mjs run GAME TREE OUT
// node tools/lib/shard-near.mjs check PACKAGE_JSON PROPS_DIR_OR_DASH TILT_DIR OUT
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {compile,hook,jobs} from './shard-live.mjs';
import {hash,sha} from './listener-walk.mjs';
import {launch} from './harness.mjs';
import {newFolder} from './office-crockery.mjs';
import {record,card} from './locker-gap-live.mjs';
import {driver} from './van-xr-live.mjs';
import {load} from './cover-audit.mjs';
import {frame} from './office-compare.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {drawn} from './shard-check.mjs';
import {inspect,landing} from './shard-model.mjs';

const eq=assert.deepEqual;
function kneel(){
  return (async()=>{
    const aim=(body,yaw,angle)=>{
      const a=yaw*rad/2,b=angle*rad/2;
      body.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),
        -Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
    };
    // Same horizontal position. Follow a fixed cue rather than
    // auto-centering on the simulation's object or reading its bounds.
    const angle=side<0?11:-20;
    for(let i=1;i<=42;i++){
      const u=i/42,r=u*u*(3-2*u);
      H.position.set(0,1.7-1.12*r,0);
      aim(H,angle*r,-28-29*r);
      C.position.set(side*(.105+.315*r),1.48-1.06*r,-.415+.355*r);
      T.position.set(-.38*side,1.59-.78*r,-.05);
      aim(T,-side*(53-17*r),-1-48*r);
      await move('lower-'+i,1);
    }
    aim(T,side<0?54:-58,-51);
    await move('direct',1);
    await move('dim',1,{light:1});
    await move('open',1);
    aim(T,side<0?83:-84,-58);
    await move('edge',1,{light:1});
  })();
}
export async function program(){
  const before="await move('fall',41);";
  return (await jobs('tilt')).map(([c,source])=>{
    eq(source.split(before).length,2);
    const cfg={...c,name:'closer-'+c.hand,photos:['lower-42','direct','dim','edge'].map(k=>'outside-'+k)};
    return [cfg,source.replace(before,()=>before+'await ('+kneel.toString()+')();')];
  });
}
const json=x=>JSON.parse(JSON.stringify(x));
const match=(a,b,n)=>eq(hash(a),hash(b),n);
export async function closer(pkg,controls,out,model){
  const results=[];
  for(const [c,script] of await program()){
    const h=c.hand,d=load(join(out,c.name)),a=load(join(controls,'tilt-'+h));
    const {v}=d,r=a.v;
    eq([d.v.summary,r.summary],[pkg,pkg]);
    eq([v.config,v.script,v.version,v.card,v.program,v.iwer,v.hook],
      [json(c),pkg.js,'159.0.8154.6',card,sha(script),driver,sha(hook)]);
    eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
    eq([v.first,v.initial,v.begin],[r.first,r.initial,r.begin]);
    eq(v.requests.length,123);
    const sorted=q=>q.requests.map(x=>[x.key,x.hash,x.status,x.method,x.rejected,x.n]).sort();
    eq(sorted(v),sorted(r));
    eq(v.shots.map(s=>s.label),c.photos);
    eq(v.visits.length,1);const src=r.visits[0].log,log=v.visits[0].log;
    eq([src.length,src.at(-1).step,log.length],[69,542,115]);
    // The new page skipped saving the earlier images; all movements,
    // controller reads and snapshots of actual instances still agree.
    for(const [j,f] of src.entries()){
      const other=log[j],id='outside-'+f.key;
      match(frame(other,false),frame(f,r.config.photos.includes(id)),h+' '+id);
      match(other.pad.visual,f.pad.visual,h+' instance '+id);
    }
    match(v.events.slice(0,r.events.length),r.events,h+' prior rule tape');
    const reference=src.at(-1),matrix=reference.pad.visual.broken.matrix;
    const support=landing(model,matrix);
    eq([support.rays,support.pairs,support.nearby],[1008,0,[]]);
    assert(support.frontGapMM>10);
    const added=log.slice(src.length);
    for(const [j,s] of added.entries()){
      drawn(s);frame(s,c.photos.includes('outside-'+s.key));
      eq([s.step,s.n,s.x,s.z,s.thing,s.pad.visual.broken.matrix,s.phase,s.hidden,s.cut,s.squeeze],
        [543+j,1,reference.x,reference.z,reference.thing,matrix,'free',-1,0,0]);
      assert(s.head.y<=log[src.length+j-1].head.y+1e-6);
    }
    eq(v.events.flatMap(e=>e.noise).filter(o=>o.what==='thrown').length,1);
    const photos=[];
    for(const [i,s] of v.shots.entries()){
      const f=added.find(t=>'outside-'+t.key===s.label);
      eq([s.step,f.step,f.frame,f.rig,f.lit,f.head],
        [[584,585,586,588][i],s.step,s.frames[0].frame,s.frames[0].rig,i!==2,added[41].head]);
      assert(Math.abs(f.head.y-.58)<.00001&&Math.abs(f.head.pitch+57)<.00001);
      const [rgb]=await unpack(s,d.part,c.eye);
      photos.push({label:s.label,step:s.step,light:f.lit,head:f.head,beam:f.beam,rgb:sha(rgb)});
    }
    eq(new Set(photos.map(s=>s.rgb)).size,4);
    d.complete();
    const result={hand:h,visit:d.visit,control:a.visit,frames:log.length,requests:v.requests.length,
      packets:v.events.length,original:src.length,events:hash(v.events),support,photos};
    console.log('Closer '+h,JSON.stringify(result));results.push(result);
  }
  console.log('Close views verified',hash(results));return results;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,x,y,z,dir,...rest]=process.argv.slice(2);eq(rest,[]);
  if(mode==='run'){
    eq(dir,undefined);
    const b=await compile(x,y);
    console.log('Pinned package '+JSON.stringify(b.summary));
    b.iwer=read('node_modules/iwer/build/iwer.min.js');eq(sha(b.iwer),driver);
    newFolder(z);
    const browser=await launch();
    try{
      eq(browser.version(),'159.0.8154.6');
      for(const [c,code] of await program()){
        console.log('Visit',c.name,hash(c),sha(code),sha(hook));
        await record(c,code,hook,z,browser,b);
      }
    }finally{await browser.close();}
    b.site.clean();
  }else{
    eq(mode,'check');
    await closer(JSON.parse(x),z,dir,await inspect(y==='-'?undefined:y));
  }
  process.exit(0);
}
