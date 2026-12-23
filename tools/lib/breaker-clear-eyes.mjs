// R628. Match the prompt texture, the actual pixels of the letters and
// the five underlying objects. Never infer visibility from a centre ray.
// node tools/lib/breaker-clear-eyes.mjs MODE OLD [NEW PIN [REPORT]]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,readdirSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {glyphs} from './trolley-ink-eyes.mjs';
import {colour} from './trolley-armour-eyes.mjs';
import {load} from './breaker-clear-build.mjs';
import {study,marks,masks,visits,pitchAt} from './breaker-clear-live.mjs';
import {releaseAfter} from './breaker-clear-hands.mjs';

const eq=assert.deepStrictEqual,n=640,pair=[0,1];
const names=['xr words prompt','hand: left','breaker_lever__lever__metal'];
const parts=masks.slice(1),round=x=>Math.round(1000*x)/1000;
const near=(a,b,tol=1e-5)=>assert(Math.abs(a-b)<tol,a+' vs '+b);
const lever=r=>r.prompt?.startsWith('Lift the lever with your ')===true;
const origin=v=>v.log[2].clock;

// Only the editor's plane and its projection can differ. A title draw can
// precede mesh upload on one machine. Both hands must be ready in play.
export function packet(r,q,zero,base){
  eq(r.clock-zero,q.clock-base);
  const strip=({clock,inside,board,...s})=>s;
  const title=({draws,gloves,fit,drawn,...s})=>{
    eq([s.phase,s.i,s.count,draws.error,draws.omit,fit.leftShown,fit.rightShown],
      ['title',0,1,0,false,true,true]);
    assert(['blocks','gloves'].includes(gloves)&&draws.canvas>0);
    return s;
  };
  const a=strip(r),b=strip(q);
  if(!r.i&&a.gloves!==b.gloves)eq(title(a),title(b));
  else eq(a,b,'packet changed '+r.i);
  if(r.i===1)eq([r.gloves,q.gloves],['gloves','gloves']);
  if(hash([r.board,r.inside])===hash([q.board,q.inside]))return false;
  assert(lever(r)&&r.game.phase==='free'&&r.game.focus?.kind==='job');
  eq([r.game.focus.i,r.breaker.panel.body,r.hide.on,r.board.fits],[0,'breaker_lever@J1',false,true]);
  eq({...r.board,y:q.board.y},q.board,'not a vertical move');
  return true;
}

export function route(item,old){
  const {v,p}=item,key=p.mode.slice('breaker-'.length);
  assert(visits.includes(key));
  const right=key==='right',letGo=key==='release',get=k=>v.log[p.timeline.find(t=>t.k===k).i];
  eq([v.device,v.eye,v.first.seed,v.log.length,v.beats.length,v.shots.length,v.interruption],
    ['Meta Quest 3',n,425,551,1507,marks.length+study.length*masks.length,null]);
  eq(v.log.map(r=>r.controls),p.rows);
  const changed=[],placements=[];
  for(const [i,r] of v.log.entries()){
    const k=p.timeline[i].k;
    eq([r.i,r.game.steps,r.nightSteps,r.asked,r.views,r.present,r.light,r.source,r.tier,r.reports],
      [i,k,k,k,2,true,p.query.xrlight,'VR sticks and hands','quest',[]]);
    eq([r.draws.error,r.draws.omit],[0,p.omit.includes(i)]);
    if(i>=2)eq([r.phase,r.rule,r.clock],['night',Math.ceil(k/15),origin(v)+k]);
    if(k>=21947)near(r.head.pitch,key==='look'?pitchAt(k):0);
    if(lever(r)){
      eq([r.lines,r.game.prompt,r.game.focus.kind,r.game.focus.i,r.player.room,r.torch.on],
        [[r.prompt],r.prompt,'job',0,'plant',false]);
      assert(r.prompt.includes('your '+p.hand+' hand'));
      placements.push(k);
    }
    if(old&&packet(r,old.v.log[i],origin(v),origin(old.v)))changed.push(k);
  }
  if(old){
    eq(changed,placements);
    for(const k of ['before','first','beats','final','commands','program','version','card','sceneReader'])eq(v[k],old.v[k],k);
  }
  const from=get(19741),to=get(19759),hand=p.hand;
  eq([from.cur.code,from.cur.mode,from.cur.held,from.pulses,to.pulses,to.game.phase,get(19877).game.phase],
    ['H9','out',true,2,2,'exiting','free']);
  eq(v.beats.filter(b=>b.input.leave).map(b=>b.step),[19755]);
  const a=from.controls[hand].pos;
  for(let i=0;i<=6;i++){
    const h=get(19741+3*i).controls[hand];eq(h.buttons[1],1);
    eq(h.pos.slice(0,2),a.slice(0,2));near(a[2]-h.pos[2],.03*i,1e-7);
  }
  const pushMM=round(1000*(a[2]-to.controls[hand].pos[2]));
  eq(pushMM,180);
  const paid=[],what=[];
  for(const b of v.beats){
    if(b.input.fix>=0){
      eq([b.input.fix,b.alarms[b.input.fix][0]],[1,'J1']);
      paid.push(b.step);
    }
    if(b.breaker.job)eq(b.breaker.job.prog,paid.length/4);
    for(const e of b.events)if(e.type==='fixed')what.push([b.step,e.job]);
  }
  const work=paid.length/4;
  for(const [k,held] of [[22037,false],[22067,false],[22068,true],[22172,true],
    [releaseAfter,true],[22275,!letGo],[22276,!letGo],[22292,false]]){
    const r=get(k);
    eq([r.breaker.panel.real,r.breaker.panel.held,r.breaker.panel.body,r.pulses],
      [true,held,'breaker_lever@J1',2]);
    if(held)eq([r.controls[hand].buttons[1],r.hand],[1,r.breaker.hand.grip]);
  }
  const last=get(22275),next=get(22276),tablet=get(22567),codes=tablet.page.words.jobs.map(j=>j.code);
  eq([last.breaker.dark,last.breaker.panel.broken,next.breaker.dark,next.breaker.panel.broken,
    next.faults[1].worked,tablet.tabletState,tablet.page.onGlove],[true,true,letGo,letGo,work,true,true]);
  eq(codes,letGo?['J6','J1']:['J6']);
  const countdown=last.prompt;
  if(letGo){
    assert(work>0&&work<3);eq(what,[]);
    eq(last.faults[1].worked,work);eq(next.faults[1].fixedAt,-1);
    assert(!paid.some(k=>k-14>releaseAfter));
    assert(v.log.filter(r=>r.game.steps>releaseAfter).every(r=>!r.controls[hand].buttons[1]));
  }else{
    eq([work,what,last.faults[1].worked,next.faults[1].fixedAt,next.prompt],
      [3,[[22275,'J1']],2.75,371.25,null]);
    assert(countdown.endsWith('(0.3 s)'));
  }
  return {key,visit:item.visit,observations:item.observations,beats:hash(v.beats),commands:p.commands,
    pushMM,paid,work,what,codes,countdown,placements,changed};
}

// The reference for every subject is the image without words, even
// under opaque letter strokes. Count any nonzero RGB difference.
function effect(e,display,bare,missing){
  const counts=Object.fromEntries(masks.map(k=>[k,{pixels:0,covered:0,first:n,last:-1}]));
  let lit=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+e)*n+x);
    const changed=t=>bare[i]!==t[i]||bare[i+1]!==t[i+1]||bare[i+2]!==t[i+2];
    const ink=changed(display);
    if(ink&&display[i]+display[i+1]+display[i+2]>bare[i]+bare[i+1]+bare[i+2]+90)lit++;
    for(const k of masks){
      if(k==='panel'?!ink:!changed(missing[k]))continue;
      const c=counts[k];c.pixels++;c.first=Math.min(c.first,y);c.last=y;
      if(k!=='panel'&&ink)c.covered++;
    }
  }
  for(const c of Object.values(counts))if(!c.pixels)c.first=c.last=null;
  return {lit,...counts};
}
function state(r,f){
  eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
    [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines]);
  assert(!f.draws.omit&&f.draws.canvas>0&&f.draws.error===0);
}
export async function measure(item,old){
  const {v,p,dir}=item,summary=route(item,old),rows=[],files=new Set(['visit.json.gz']);
  const get=name=>{
    assert(!files.has(name));files.add(name);
    const path=join(dir,name);eq(realpathSync(path),resolve(path));return read(path);
  };
  let i=0,reads=0;
  for(const k of marks){
    const s=v.shots[i++],r=v.log[s.index],live=k===19680||k===22567;
    eq([s.label,s.step,s.clock,s.display.frame,r.game.steps,s.display.identical,r.tabletState],
      ['step-'+k,k,r.clock,r.count,k,live?null:true,live]);
    eq(s.frames.map(f=>f.mask),live?[0]:[0,1,2,0]);
    if(live)eq(s.display.liveTablet,true);
    for(const f of s.frames)state(r,f);
    const frames=await unpack(s,get,n);reads+=frames.length;
    const a=frames[0];assert(a.equals(frames.at(-1)));eq(pair.map(e=>gl(a,n,e)),s.display.gl);
    const row={k,rgb:sha(a),pitch:round(r.head.pitch),text:r.prompt,held:r.breaker.panel?.held,
      paid:r.faults[1]?.worked,identity:s.frames[0].image.webp};
    rows.push(row);
    const before=old?.rows.find(x=>x.k===k);
    if(old&&!summary.changed.includes(k))eq(row.rgb,before.rgb,'off-job drift '+k);
    if([22275,22276,22447].includes(k)){
      const red=k===22275||summary.key==='release';
      row.colour=pair.map(e=>colour(a,n,e));
      for(const q of row.colour)assert(red?q.red>q.green:q.green>q.red,'signal '+k);
    }
    eq(!!s.ink,study.includes(k));if(!s.ink)continue;
    const m=s.ink.pose[1].matrix;
    eq(Math.sign(new Matrix4().fromArray(m).determinant()),p.hand==='right'?-1:1);
    row.offsetMM=round(1000*Math.hypot(...m.slice(12,15).map((v,j)=>v-r.hand[j])));
    row.glyphs=await glyphs(s,r,names);
    if(summary.key==='look'&&!old){
      // Rejected fixed placement A, projected through this recorded pair
      // of lenses. No client render of A is claimed.
      const high=await glyphs(s,r,names,r.head.y+.2-r.board.y);
      row.fixed=high.lenses.map(l=>({fill:l.fill,cut:l.letterCut}));
    }
    const missing={},under={};let bare;
    for(const part of [...parts,'panel']){
      const h=v.shots[i++];
      eq([h.part,h.label,h.step,h.index,h.clock,h.frames.map(f=>f.mask)],
        [part,part+'-'+k,k,s.index,r.clock,[0,part,0]]);
      for(const f of h.frames)state(r,f);
      const [base,off,back]=await unpack(h,get,n);reads+=3;
      assert(base.equals(back));
      if(part==='panel')assert(a.equals(base)&&off.equals(bare));
      else{
        bare??=base;assert(bare.equals(base));missing[part]=off;under[part]=sha(off);
      }
    }
    row.background=sha(bare);row.under=under;
    row.effect=pair.map(e=>effect(e,a,bare,missing));
    row.placement=r.board.y;row.pose=hash(s.ink.pose.slice(1));
    if(old){
      for(const field of ['pose','background','under','offsetMM','text','held','paid'])eq(row[field],before[field],field+' '+k);
      eq(row.glyphs.canvas,before.glyphs.canvas);
      for(const [eye,q] of row.effect.entries()){
        const lens=row.glyphs.lenses[eye];
        assert(lens.inset>0&&!lens.letterCut&&!lens.outlineCut&&q.lit>0&&q.panel.first>0);
        for(const t of parts)eq(q[t].covered,0,t+' under ink '+k+' eye '+eye);
      }
    }
  }
  eq(i,v.shots.length);eq([...files].sort(),readdirSync(dir).sort());
  if(summary.key==='look'&&!old)assert(rows.find(x=>x.k===22068).fixed.every(e=>e.cut));
  if(summary.key==='left'&&!old)assert(rows.find(x=>x.k===22275).effect.every(q=>q.hand.covered>0));
  return {...summary,files:files.size,reads,rows};
}
export function show(result){
  const {key,visit,reads,work,changed,rows}=result;
  for(const r of rows.filter(x=>x.effect))console.log(key,r.k,r.pitch,'margin / hand / lever / statue / lamp / listener / covered',
    JSON.stringify(r.effect.map((q,i)=>[r.glyphs.lenses[i].inset,...parts.map(t=>q[t].pixels),...parts.map(t=>q[t].covered)])));
  console.log('Checked',key,visit,reads,work,changed.length,hash(result));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key,a,b,pin,out,...extra]=process.argv.slice(2);eq(extra,[]);
  const old=load(a,key),first=await measure(old);show(first);
  if(b){
    const second=await measure(load(b,key,JSON.parse(read(pin))),{...old,...first});show(second);
    if(out)writeFileSync(out,JSON.stringify({first,second})+'\n',{flag:'wx'});
  }
}
