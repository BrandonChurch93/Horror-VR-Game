// R503. Check the observed clock, commands, rule reads and actual stereo
// buffers independently of the expected ending. Keep the original moving
// pair, never the omission or an enhanced picture, for presentation.
// node tools/lib/stall-dash-read.mjs sprint|beam DIR
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,lstatSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,hash,hz,per,rules,dt} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {original} from './van-entry-read.mjs';
import {record} from './egress-read.mjs';
import {expanded} from './doorway-route.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {sensitivity} from './xr-booth-meter.mjs';
import {repair} from './tap-cover-read.mjs';
import {modes,route} from './stall-dash-route.mjs';
import {poses,prefix} from './tap-cover-route.mjs';
import {game,tree,pin} from './tap-cover-live.mjs';
import {scriptFor} from './stall-dash-live.mjs';

const eq=assert.deepEqual;
const programs={
  sprint:['b149f53f9766eaef3fd0052b9e562b3c7b8ba37e544e5d7c8b447985e4b984df','dee156b4a4770ffdd29f3a4030221a4b3df0f5ba9c54f2063425c2a21d76b753'],
  beam:['aa13848a0f3678185776c812c45020307178aa6da4ab819b61994b2f95b62be7','3e10a3b092e85838d47e4b77740f06dd848c0b79cc7e23cdcd3e4a1188f51399']
};
export function network(v,p){
  eq(v.mode,p.mode);eq([v.commands,v.program],programs[p.mode]);
  eq([v.commands,v.program],[p.commands,sha(scriptFor(p))]);
  eq([v.stop,v.failed,v.blocked,v.errors],[null,[],[],[]]);
  const s=v.summary;
  eq([s.game,s.tree,s.manifest,s.files,s.js],[game,tree,pin,130,v.script]);
  eq(v.script,'10e3418f5db7b27b37aba8023edca08b25aa6c395a9b2568669b2393f7460196');
  eq([v.iwer,v.query,v.eye,v.device],[driver,p.query,p.payload.eye,'Meta Quest 3']);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  assert(v.card.includes('SwiftShader')&&v.version);
  const files=new Map();
  for(const r of v.requests){
    const url=r.key==='index.html'?'/?'+new URLSearchParams(v.query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected],[url,'GET',200,null]);
    if(files.has(r.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(files.get(r.key),r);
    }
    files.set(r.key,r);
  }
  eq([files.size,files.get(s.asset).hash,files.get('index.html').hash],[120,s.js,s.html]);
  files.delete(s.asset);files.delete('index.html');
  const shared=hash([...files].sort());
  eq(shared,'f5c18238cdf9a40a1dd38a8ac3b3f7745c498614c930090a9e31a3cda0034b02');
  assert(v.requests.length<=121);
  return {distinct:files.size+2,responses:v.requests.length,shared};
}

// Never turn an in-flight catch into a second's worth of extra movement.
// Display time can run beyond a catch, but the last body step is final.
export function clocks(v,p){
  const {log,displays,beats,shots,interruption:hit,first:f}=v;
  const {rows,after,marks}=p.payload;
  eq(v.before,{phase:'title',night:0});
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,p.seed,0,0,null,'office',[],null]);
  const last=hit?.i??rows.length-1,offset=log[2].clock,end=hit?.step??p.end,extra=[];
  assert(Number.isInteger(last)&&last>=3&&last<rows.length&&Number.isSafeInteger(offset)&&offset>=hz);
  if(hit){
    const z=log[last];let elapsed=hit.catch.steps;
    eq(hit,{i:last,clock:z.clock,step:z.game.steps,phase:z.phase,t:z.t,result:z.result,catch:z.catch});
    assert(Number.isInteger(elapsed)&&elapsed>=0&&elapsed<rows[last].n);
    eq([hit.phase,hit.clock,hit.step,hit.t],['caught',offset+p.timeline[last].k,p.timeline[last].k-elapsed,hit.result.endT]);
    eq(end,hit.t*hz+1);
    for(const k of after)if(k>elapsed){extra.push({k,n:k-elapsed});elapsed=k;}
  }
  eq([log.length,displays.length,beats.length],[last+1+extra.length,log.length,Math.ceil(end/per)]);
  const dark=[],checks=[],commands=log.slice(0,last+1).map(r=>r.controls);
  eq(hash(commands.slice(0,551)),prefix);
  if(!hit)eq(hash(expanded(commands)),p.held);
  let count=log[0].count,parts,restores=0;
  assert(Number.isSafeInteger(count)&&count>0);
  for(const [i,r] of log.entries()){
    const more=extra[i-last-1],elapsed=more?.k??(hit&&i===last?hit.catch.steps:null);
    const done=elapsed!==null,k=done?end+elapsed:p.timeline[i].k;
    const body=done?end:Math.max(k,0),n=Math.ceil(body/per);
    const phase=i<2||elapsed>=3*hz?'title':done?'caught':'night';
    eq(r.controls,more?{...rows[last],n:more.n}:rows[i],'controls '+i);
    eq([r.i,r.clock,r.count,r.phase,r.game.steps,r.asked,r.nightSteps,r.views,r.wish.hands,
      r.source,r.seen,r.present,r.tier,r.light],
      [more?null:i,offset+k,count,phase,body,body,body,2,2,'VR sticks and hands','visible',true,'quest','right'],'clock '+i);
    if(i>=2){
      eq([r.rule,r.t,r.result],[n-Number(done),Math.max(0,n-1)*dt,done?hit.result:null]);
      eq(r.actors.map(q=>q.id),['statue','lamp','listener']);
    }
    if(phase==='night'&&i>2)eq(r.lines.join(' | ')||null,r.prompt);
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.black],
        [elapsed,0,'statue',elapsed>Math.round(hz*(rules.stage.catch.turn+rules.stage.catch.face))]);
      eq(r.caught.since,+(elapsed/hz).toFixed(3));
    }else{eq(r.catch,null);assert(!r.caught);}
    if(done){
      eq(r.reports,log[last].reports);eq(r.reports.length,1);
      const report=r.reports[0];
      eq([report.seed,report.night,report.endT,report.reason,report.caughtBy,report.win],[p.seed,1,hit.t,'caught','statue',false]);
    }else eq(r.reports,[]);
    const d=displays[i];
    eq([d.aligned,d.n,d.clock,d.count,d.body,d.phase,d.eyes.length],[true,r.controls.n,r.clock,count,body,phase,2]);
    for(const [j,e] of d.eyes.entries()){
      eq([e.eye,e.x,e.y,e.width,e.height],[j?'right':'left',j*320,0,320,320]);
      assert(e.mean>=0&&e.mean<=255&&e.lit>=0&&e.lit<=1&&/^[0-9a-f]{1,8}$/.test(e.hash));
    }
    if(d.eyes.some(e=>!e.mean))dark.push([i,k,phase]);
    if(done||marks.includes(body)){
      const s=shots[checks.length],frame=s.frames[0];
      const label=more?'end-'+elapsed:done?'interrupted':'step-'+body;
      eq([s.index,s.label,s.step,s.clock],[i,label,body,r.clock]);
      eq([d.samePNG,d.original,d.eyes],[true,undefined,frame.gl]);
      const live=phase==='night'||(phase==='caught'&&!r.caught.black);
      eq(s.frames.map(f=>f.mask),live?[false,true,false]:[false]);
      for(const f of s.frames){
        eq(f.frame,++count);
        for(const key of ['head','rig','torch','veil','hide','catch','edge'])eq(f[key],r[key],key);
        eq(f.words,r.lines);
      }
      if(live){
        parts??=s.parts;assert(parts>0);eq(s.parts,parts);
        const full=f=>[f.image.raw,f.image.rgb,f.gl];
        eq(full(frame),full(s.frames[2]),'restore '+label);restores++;
      }else eq([s.parts,s.head],[undefined,undefined]);
      checks.push(label);
    }else eq([d.samePNG,d.original],[undefined,undefined]);
    count++;
  }
  eq(checks.length,shots.length);
  for(const [i,b] of beats.entries()){
    eq([b.step,b.rule,b.witness.t],[i*per,i+1-Number(!!hit&&i===beats.length-1),i*dt]);
    eq(b.actors.map(c=>c[0]),['statue','lamp','listener']);
  }
  const r=log.at(-1),z=v.final;
  eq([r.game.steps,z.phase,z.step,z.t,z.player,z.creatures,z.result],
    [end,r.phase,r.rule,r.t,r.player,r.actors,r.result]);
  return {packets:last+1,extra:extra.length,steps:end,rules:beats.length,offset,checks:checks.length,restores,parts,dark,
    program:v.program,sent:hash(commands),inputs:hash(beats.map(b=>b.input)),decisions:hash(beats.map(b=>b.actors)),
    catchStep:hit?.catch.steps??null,terminal:r.reports[0]?.line??null};
}

// A bounding box can exclude overlap, not prove it. Where there are
// projected prompts, also count actual changed pixels in their bounds.
function inPrompt(a,b,e,n,rect){
  if(!rect?.ahead)return null;
  const [x0,x1]=rect.across.map(x=>x*n),[y0,y1]=rect.down.map(y=>y*n);
  let touches=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    if(x+1<x0||x>x1||y+1<y0||y>y1)continue;
    const i=3*((2*y+e)*n+x);
    if(a.readUIntBE(i,3)!==b.readUIntBE(i,3))touches++;
  }
  return touches;
}
function outline(eyes){
  const pair=key=>eyes.map(e=>e[key]);
  const grid=eyes.map(e=>e.grid);
  return {pixels:pair('changed'),strong:pair('strong'),head:pair('headStrong'),bounds:pair('box'),
    cells:grid.map(e=>e.changed),mean:grid.map(e=>e.meanDifference),pass:grid.every(e=>e.clears)};
}

export async function inspect(mode,dir){
  const p=route(mode),{data:v,record:visit}=record(dir),raw=record(dir,'observations');
  eq(original(v),raw.data,'uncompressed observation log');
  const proof={mode,visit,observations:raw.record,version:v.version,network:network(v,p),timing:clocks(v,p),tap:repair(v,p)};
  const names=new Set(['observations.json.gz','visit.json.gz']),pixels=new Map(),photos=[],omitted=new Map();
  const get=name=>{
    const path=join(dir,name);eq(realpathSync(path),resolve(path));assert(lstatSync(path).isFile());
    assert(!names.has(name));names.add(name);return read(path);
  };
  const n=v.eye;
  for(const s of v.shots){
    const r=v.log[s.index],images=await unpack(s,get,n),[a,b,c]=images;
    eq(sha(a),s.frames[0].image.rgb);
    const black=a.every(x=>x===0);
    if(r.caught?.black)assert(black);
    const photo={label:s.label,index:s.index,step:s.step,t:r.t,phase:r.phase,cover:r.game.phase,
      fade:r.veil.cut,black,beam:r.torch.on,actor:r.actors[0].mode,rgb:sha(a)};
    pixels.set(s.index,a);
    if(c){
      const eyes=score(a,b,c,n,s.head,r.rays);
      const turn=poses.some(i=>p.idx(i)===s.index);
      const overlap=[0,1].map(e=>inPrompt(a,b,e,n,r.inside?.[e]));
      Object.assign(photo,outline(eyes),{overlap});
      if(turn){
        if(s.index>=p.trigger[0]&&s.index<p.trigger[1])omitted.set(s.index,b);
        const shift=sensitivity(a,b,n,eyes.map(e=>e.grid));
        Object.assign(photo,{yaw:+r.rig.yaw.toFixed(3),beforePull:p.step(598)-s.step,
          prompt:r.prompt!==null,gridRange:shift.map(e=>e.countRange),origins:shift.map(e=>e.originsClearing)});
      }
    }
    photos.push(photo);
  }
  eq([...names].sort(),readdirSync(dir).sort());
  const warn=photos.filter(a=>a.beforePull!==undefined);eq(warn.length,poses.length);
  proof.photoSet=hash(photos);
  proof.turn={drawn:warn.filter(q=>q.pixels.every(Boolean)).length,head:warn.filter(q=>q.head.every(Boolean)).length,
    both:warn.filter(q=>q.pass).length,lit:warn.filter(q=>q.beam).map(q=>q.step),
    anyOverlap:warn.filter(q=>q.overlap.some(Boolean)).map(q=>q.step),
    passAnywhere:warn.filter(q=>q.origins.some(Boolean)).map(q=>q.step)};
  return {p,v,pixels,photos,proof,omitted};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...extra]=process.argv.slice(2);
  assert(modes.includes(mode)&&dir&&!extra.length);
  const {proof,photos}=await inspect(mode,dir);
  console.log('Visit',JSON.stringify(proof));
  for(const photo of photos)console.log('Frame',JSON.stringify(photo));
}
