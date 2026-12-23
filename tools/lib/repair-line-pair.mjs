// R639. No simulated display positions. The lens, canvas, target vertices
// and the actual tablet come from the same moving stereo draw. Flat
// rectangles are conservative: a hit is a possible collision, not an
// assertion that the eye can or cannot read an individual letter.
// node tools/lib/repair-line-pair.mjs BASE_FOLDER [TRIAL_FOLDER]
import assert from 'node:assert/strict';
import {readFileSync as bytes} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {Matrix4,Vector4} from 'three';
import {read,check} from './repair-line-live.mjs';
import {plan,swapCamera} from './repair-line-route.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {sha,hash} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
const eq=assert.deepStrictEqual;
const rect=([l,t,r,b])=>[[l,t],[r,t],[r,b],[l,b]];
const span=v=>[Math.min(...v),Math.max(...v)];
const bounds=q=>{const [l,r]=span(q.map(x=>x[0])),[t,b]=span(q.map(x=>x[1]));return [l,t,r,b];};
const length=([l,,r])=>r-l;
const sequence=(x,y)=>Array.from({length:y-x+1},(_,i)=>x+i);
function overlaps(a,b){
  for(const q of [a,b])for(const [j,[x,y]] of q.entries()){
    const [u,v]=q[(j+1)%q.length];
    const project=([i,k])=>i*(y-v)+k*(u-x);
    const [l,h]=span(a.map(project)),[s,t]=span(b.map(project));
    if(l>=t||s>=h)return false;
  }
  return true;
}
// Project the actual non-zero-alpha rectangles separately. Do not include
// transparent margins or guess that the clock occupies half the row.
function project(d,e,n){
  const lens=d.eyes[e],m=d.board,[w,h]=d.paint.size;
  const mat=t=>new Matrix4().fromArray(t);
  const M=mat(lens.proj).multiply(mat(lens.view).invert()).multiply(mat(m.world));
  return d.paint.parts.map(p=>{
    const corners=rect(p.box).map(([x,y])=>{
      const v=new Vector4((x/w-.5)*m.size[0],(.5-y/h)*m.size[1],0,1).applyMatrix4(M);
      assert(v.w>0&&Math.abs(v.z)<=v.w);
      return [(1+v.x/v.w)*n/2,(1-v.y/v.w)*n/2];
    });
    return {key:p.key,text:p.text,corners,box:bounds(corners)};
  });
}
const seals=new Set();
async function texture(dir,d){
  const path=join(dir,d.ink+'.png');if(seals.has(path))return;
  assert(/^[0-9a-f]{64}$/.test(d.ink));const b=bytes(path);eq(sha(b),d.ink);
  const {data,info}=await sharp(b,{failOn:'warning'}).raw().toBuffer({resolveWithObject:true});
  const {size,parts}=d.paint,[w,h]=size;
  eq([info.width,info.height,info.channels],[w,h,4]);
  // Confirm every nontransparent pixel belongs to one and only one part.
  const counts=parts.map(()=>0);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    if(!data[(y*w+x)*4+3])continue;
    let hits=0;
    for(let i=0;i<parts.length;i++){
      const [l,t,r,b]=parts[i].box;
      if(x>=l&&x<r&&y>=t&&y<b){counts[i]++;hits++;}
    }
    eq(hits,1);
  }
  eq(counts,parts.map(p=>p.n));seals.add(path);
}
const kinds=['breaker_lever@J1','case_key@J7','hand: left','hand: right','lamp','listener','statue','valve_wheel@J4'];
function events(v){
  const steps=v.shots.filter(s=>s.frames[0].draw.drawn),t=v.mode;
  const active=steps.filter(s=>s.frames[0].draw.board);
  const tail=steps.filter(s=>!v.log[s.index].game.tablet);
  eq([active.length,tail.length],t==='release'?[136,16]:t==='full'?[0,16]:t==='key'?[47,32]:[17,7]);
  const step=v.eye===640?22567:t==='key'?7204:242;
  const hero=v.shots.find(s=>s.step===step),q=hero.frames[0],r=v.log[hero.index],a=q.draw;
  assert(q.image);eq(a.drawn,true);
  if(v.eye===640){
    eq(steps.map(s=>s.step),sequence(22448,22583));
    eq(tail.map(s=>s.step),sequence(22568,22583));
    const get=k=>v.log.find(row=>row.game.steps===k);
    for(const k of sequence(22447,22597)){
      const row=get(k),b=row.controls.left.buttons;
      eq([b[4],b[5],row.game.tablet,row.game.cam],
        [+[22448,22568].includes(k),+(k===swapCamera),k>=22448&&k<22568,+(k>=swapCamera)],'pad '+k);
    }
    eq(v.cams.map(c=>c.step),[19561,19680,...sequence(0,10).map(k=>22448+6*k),...sequence(0,9).map(k=>swapCamera+6*k)]);
    const done=t==='full',work=done?3:1.5;
    eq([r.page.words.camera,r.page.words.name,r.page.words.cameras],[2,'Great Hall',9]);
    eq(r.page.words.jobs.map(j=>j.code),done?['J6']:['J6','J1']);
    eq(r.faults.map(o=>[o.code,o.worked,o.fixedAt]),[['J6',0,-1],['J1',work,done?371.25:-1]]);
    eq(a.strip,r.page.words.lines);eq(r.breaker.panel.held,false);
    for(const k of sequence(22447,22597)){
      const row=get(k);
      eq(row.faults.find(f=>f.code==='J1').worked,work);
      eq(row.prompt,done?null:'Lift the lever with your left hand (1.5 s)');
    }
  }else if(t==='key'){
    eq(active.map(s=>s.step),sequence(7173,7219));
    eq(r.prompt,'Turn the key until the light is green (0.3 s)');
    eq(v.final.faults.map(x=>[x.code,x.worked,x.fixedAt]),[['J7',3,122]]);
  }else{
    eq(r.prompt,'Turn the wheel valve shut (5.5 s)');
    eq(v.final.faults.map(x=>[x.code,x.worked,x.fixedAt]),[['J4',6,9.5]]);
  }
  return {step,active:active.length,tail:tail.length,words:a.labels,screen:a.strip};
}
export async function inspect(dir){
  const test=read(dir),{v,visit}=test,n=v.eye;
  check(v,plan(v.mode));const sample=events(v);
  const rows=[],contacts={},count={},clipped=[],spans=[];
  let saved=0;
  for(const s of v.shots){
    const k=s.step,f=s.frames[0],d=f.draw,r=v.log[s.index];
    eq(d.roster,kinds);eq(d.on,r.game.tablet);
    if(f.image){
      const {data,info}=await sharp(test.frame(s)).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels,sha(data)],[n*2,n,3,f.rgb]);
      eq([gl(data,n,0),gl(data,n,1)],f.gl);
      saved++;
    }
    if(d.drawn){
      eq(d.tiles,sequence(1,9).map(String));
      assert(d.strip.length>0&&d.strip[0].includes('Camera '));
      assert(d.camera>=0&&d.camera<v.cams.length);
    }
    eq(!!d.board,!!r.prompt);
    if(d.board){
      eq([d.labels,d.prompt.join(' '),d.game,r.lines],[[r.prompt],r.prompt,r.prompt,[r.prompt]]);
      eq([r.board.fits,r.board.small],[true,1]);assert(d.paint&&d.ink&&d.font);
      eq(d.paint.parts.map(p=>p.text).join(' '),r.prompt);
      eq(d.paint.parts.filter(p=>p.key==='seconds').length,1);
      assert(d.paint.parts.some(p=>p.key==='action'));
      await texture(dir,d);
    }
    for(const [e,lens] of d.eyes.entries()){
      const calls=d.calls.filter(([,i])=>i===e).map(([key])=>key);
      eq(calls.filter(key=>key==='board').length,+!!d.board);
      if(!d.drawn||!d.board)continue;
      const board=plane(lens,d.board,n),parts=project(d,e,n);
      if(board.worst>1+1e-7)clipped.push([k,e]);
      const width=length(board.box);
      spans.push(width);
      const faces=Object.fromEntries(Object.entries(d.faces).map(([key,b])=>[key,plane(lens,b,n)]));
      const singles=[];
      function testPart(key,q){
        for(const p of parts)if(overlaps(q,p.corners)){
          const tag=e+' '+key+' '+p.key;
          if(!contacts[tag])contacts[tag]=[];
          if(contacts[tag].at(-1)!==k)contacts[tag].push(k);
          singles.push([key,p.text]);
        }
      }
      for(const key of ['tiles','picture','strip','slab'])if(calls.includes(key))testPart(key,faces[key].corners);
      for(const q of d.subjects.filter(q=>q.e===e)){
        assert(kinds.includes(q.name)&&q.count>0);
        count[q.name]=(count[q.name]??0)+1;
        if(q.box)testPart(q.name,rect(q.box));
      }
      rows.push({step:k,eye:e,width,box:board.box,ink:parts.map(p=>p.box),tile:faces.tiles.box,
                 hits:singles,frame:f.frame});
    }
  }
  const summary={visit,mode:v.mode,sample,packets:v.log.length,shots:v.shots.length,saved,feeds:v.cams.length,
    checks:rows.length,clipped,subjects:count,width:spans.length?span(spans):null,
    hero:rows.filter(t=>t.step===sample.step),contacts};
  eq(rows.length,2*sample.active);
  return {...test,summary,rows};
}
// The state comparison is deliberately independent of the placement
// oracle. The full repair has no tablet prompt to move at all.
// The renderer can report the two meshes in opposite orders. Only accept
// an exact exchange of the two complete, named records in each eye. The
// other submissions, their order and EVERY per-hand measurement still
// have to match. Never modify the recorded frame or sort away a duplicate.
function sameOtherDraws(x,y,step){
  if(hash(x)===hash(y))return false;
  const subjects=x.subjects.slice();
  for(const eye of [0,1]){
    const hands=subjects.flatMap(({name,e},k)=>e===eye&&/^hand: (left|right)$/.test(name)?[k]:[]);
    eq(hands.length,2);const [i,j]=hands;
    assert(subjects[i].name!==subjects[j].name);
    [subjects[i],subjects[j]]=[subjects[j],subjects[i]];
  }
  eq(hash({...x,subjects}),hash(y),'other draws '+step);
  return true;
}
export function compare(before,after){
  const a=before.v,b=after.v;
  assert(a.summary.game!==b.summary.game);
  for(const k of ['version','card','mode','commands','device','init','iwer','program','query','eye','cams','first','final','beats','events'])
    eq(hash(a[k]??null),hash(b[k]??null),k);
  eq(a.log.length,b.log.length);
  // A staged wheel visit starts its tape after the controller is set
  // up. These two counters include pre-tape XR callbacks. Compare their
  // exact deltas, never shift game steps, rules, events, times or inputs.
  const offset=['clock','count'].map(k=>b.log[0][k]-a.log[0][k]);
  assert(offset.every(Number.isSafeInteger));
  if(!['left','right'].includes(a.mode))eq(offset,[0,0]);
  for(const [i,r] of a.log.entries()){
    const {board,inside,...x}=r,{board:other,inside:inB,...y}=b.log[i];
    eq([y.clock-x.clock,y.count-x.count],offset,'fixed pre-tape counters '+i);
    x.clock+=offset[0];x.count+=offset[1];
    eq(hash(x),hash(y),'non-prompt fields, packet '+i);
  }
  let same=0,changed=0,unchangedEnd=0,handOrder=0;
  const offTablet=[];
  eq(a.shots.length,b.shots.length);
  for(const [i,s] of a.shots.entries()){
    const t=b.shots[i],f=s.frames[0],g=t.frames[0];
    eq([s.step,s.index,f.frame+offset[1]],[t.step,t.index,g.frame]);
    const {board,...x}=f.draw,{board:other,...y}=g.draw;
    if(sameOtherDraws(x,y,s.step))handOrder++;
    eq(!!f.rgb,!!g.rgb);eq(!!board,!!other);
    if(!x.drawn||!board){
      // A displaced prompt after lowering is a failed control, not a
      // reason to discard the evidence or to accept unrelated pixel drift.
      if(!x.drawn&&board&&hash(board)!==hash(other)){
        offTablet.push({step:s.step,rgbChanged:f.rgb?f.rgb!==g.rgb:null});
      }else{
        if(f.rgb)eq(f.rgb,g.rgb,'unchanged pair '+s.step);
        if(!x.drawn)unchangedEnd++;
      }
    }
    if(f.rgb){if(f.rgb===g.rgb)same++;else changed++;}
  }
  const sizes=before.rows.map((x,i)=>{
    const y=after.rows[i];eq([x.step,x.eye],[y.step,y.eye]);return y.width/x.width;
  });
  const ratio=sizes.length?span(sizes):null;
  const hits=after.summary.contacts;
  const clear=!offTablet.length&&!Object.keys(hits).length&&!after.summary.clipped.length&&(!ratio||ratio[0]>=1-1e-7);
  if(a.mode==='full')eq(changed,0);
  return {mode:a.mode,matched:a.log.length,feeds:a.cams.length,same,changed,unchangedEnd,ratio,clear,offset,handOrder,offTablet};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [base,trial,...rest]=process.argv.slice(2);eq(rest,[]);
  const a=await inspect(base);
  console.log('Parent',JSON.stringify(a.summary));
  if(trial){
    const b=await inspect(trial);
    console.log('Candidate',JSON.stringify(b.summary));
    console.log('Paired',JSON.stringify(compare(a,b)));
  }
}
