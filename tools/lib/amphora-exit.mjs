// R511. Proof from previously recorded input, movement and both eyes.
// node tools/lib/amphora-exit.mjs WALK SHORT PUSH OPEN
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,nav} from './listener-walk.mjs';
import {interval,fade} from './doorway-route.mjs';
import {pick} from './egress-read.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {checkEnd,boundary} from './amphora-return.mjs';
import {compareControls,variants,stopAtCase} from './amphora-after.mjs';
import {gripRows} from './amphora-grip.mjs';
import {tablet} from './amphora-strip.mjs';

const eq=assert.deepEqual,close=(a,b,t=1e-7)=>assert(Math.abs(a-b)<t,JSON.stringify({a,b,t}));
const h=nav.hides[16],N=320,stamp='Left grip on the edge, ';
const exit=stamp+'pushed open: get out',enter=stamp+'pulled open: hide in here (Upright sarcophagus)';
const at=13186,plans=compareControls(),foot=stopAtCase();
const info=(v,i)=>v.displays[i].eyes.map(e=>e.mean);
const same=x=>{for(const y of x.slice(1))eq(x[0],y);return x[0];};
eq([h.code,h.x,h.y,h.ex,h.ey,hz,fade],['H17',46.8,29.3,46.8,28.3,60,18]);

// Map the cues back to ordinary rule steps. These are game requests,
// not recordings of audible events or a sign-off on their final sound.
export function cues(v,mode){
  const rows=v.beats.filter(b=>b.step>=at),what=['steps','out of hiding','cloth','fault starts'];
  const out=rows.flatMap(b=>b.sounds.filter(s=>what.includes(s.what)).map(s=>
    [b.step,b.witness.t,s.what,s.job??s.why??s.pace??null,s.x??null,s.z??null]));
  const expected=[[17025,283.75,'fault starts','J4',16.4,.9]];
  const free=mode==='push';
  if(free){
    expected.push([17295,288.25,'out of hiding',null,null,null],[17295,288.25,'cloth','out',null,null]);
    for(const [i,z] of [28.07,27.82,27.57,27.35].entries())
      expected.push([17370+i*15,289.5+.25*i,'steps','sneak',46.8,z]);
  }
  eq(out,expected);
  eq(rows.flatMap(b=>b.events.filter(e=>e.type==='unhide').map(()=>b.step)),free?[17295]:[]);
  eq(rows.filter(b=>b.input.leave).map(b=>b.step),free?[17250]:[]);
  return out;
}

// A body advances at 60 Hz. The rig sees the preceding body step
// on these frames. Check the whole displacement, not only endpoints.
export function path(v,p){
  const pass=p.mode==='push',start=pick(v,at).i;
  const black=[],levels=[],motion=[],counts={exit:0,enter:0,none:0};
  for(const [j,r] of v.log.slice(start).entries()){
    const k=r.game.steps,through=pass&&k>=p.leave,cut=through&&k<p.ready;
    const phase=!through?'hidden':cut?'exiting':'free',out=phase==='free';
    const words=!through?exit:out&&k<=17376?enter:null;
    const d=v.displays[start+j],means=info(v,start+j);
    eq([r.i,d.body,d.clock,d.phase,r.phase,r.game.phase,r.game.hidden,r.player.hidden,
       r.hide.on,r.player.gettingOut,r.prompt,r.lines,r.game.torch,r.player.fixing],
      [start+j,k,r.clock,'night','night',phase,out?-1:16,out?null:'H17',
       !through,cut,words,words?[words]:[],false,null],String(k));
    if(words){
      eq([r.board.wall,r.board.fits,r.inside.map(a=>[a.ahead,a.whole])],
        [out?null:'front',true,[[true,true],[true,true]]]);
      counts[out?'enter':'exit']++;
    }else{
      eq([r.board,r.inside],[null,null]);counts.none++;
    }
    if(k>=p.push){
      eq([r.pulses,r.last.code,r.last.step,r.last.mode],[pass?4:3,'H17',pass?17244:11902,pass?'out':'in']);
    }
    const factor=out?Math.max(0,1-(k-p.ready+1)/fade):Number(cut);
    close(r.veil.cut,factor,1e-12);close(r.veil.dark,factor,1e-12);eq(r.veil.edge,0);
    if(cut){
      eq([r.controls.n,means,d.unlike,r.edge],[1,[0,0],0,null]);black.push(k);
    }else assert(means.every(x=>x>0));
    if(k<p.leave)continue;
    const position=step=>{
      if(!pass)return [h.x,h.y,'still'];
      if(step<=p.release){
        const t=Math.min(1,Math.max(0,(step-p.leave+1)/(p.ready-p.leave)));
        return [h.x+(h.ex-h.x)*t,h.y+(h.ey-h.y)*t,'still'];
      }
      return foot.track[Math.min(hz,step-p.release)-1];
    };
    const [x,z,pace]=position(k),[prevX,prevZ]=position(k-1);
    close(r.game.x,x);close(r.game.z,z);eq(r.game.pace,pace);
    close(r.rig.x,prevX);close(r.rig.z,prevZ);close(r.head.x,prevX);close(r.head.z,prevZ);
    if(k>=p.release&&k<=p.release+hz||cut)motion.push([k,r.game.z,r.head.z,pace]);
    if(k>=p.ready&&k<=p.ready+fade){
      eq(r.controls.n,1);levels.push([k,r.veil.cut,...means]);
    }
  }
  eq(black,pass?interval(p.leave,p.ready-1):[]);
  eq(levels.length,fade+1);
  if(pass){
    for(let i=1;i<fade;i++)for(const e of [2,3])assert(levels[i][e]>levels[i-1][e]);
    eq(levels[fade-1].slice(1),levels[fade].slice(1));
  }else same(levels.map(t=>t.slice(1)));
  return {black:black.length,span:black.length?[black[0],black.at(-1)]:null,
    firstClear:pass?levels.find(r=>!r[1])[0]:null,levels,counts,motion,blocked:pass?foot.blocked:[]};
}

// The entry words appear above a still-fading room. Test brightness
// in the explicit board bounds and in the top half separately. No
// assumption that all bright sites in a rectangle are letters.
export function returnLight(pixels,v){
  const rows=[];
  const reference=pick(v,17314);
  for(const k of [17296,17297,17314,17356]){
    const r=pick(v,k),a=pixels.get(k);eq(r.head,reference.head);eq(r.board,reference.board);
    eq(r.inside,reference.inside);eq(r.prompt,enter);
    const eyes=[0,1].map(e=>{
      const b=r.inside[e];assert(b.down[0]>.5);
      let total=0,upper=0,sites=0,peak=0,warm=0,anywhere=0;
      for(let y=0;y<N;y++)for(let x=0;x<N;x++){
        const i=3*(2*N*y+N*e+x),R=a[i],G=a[i+1],B=a[i+2];
        if(y<N/2){total+=R+G+B;upper=Math.max(upper,R,G,B);}
        const light=R>=100&&G>=90&&B>=80&&R>=G&&G>=B;
        if(light)anywhere++;
        if((x+.5)/N<b.across[0]||(x+.5)/N>b.across[1]||
           (y+.5)/N<b.down[0]||(y+.5)/N>b.down[1])continue;
        peak=Math.max(peak,R,G,B);sites++;warm+=Number(light);
      }
      // During the first two displays the prompt outshines the room.
      // Once the veil clears a lamp in the upper half is brighter.
      assert(warm>0&&peak>0);
      assert(r.veil.cut>0?peak>upper:peak<upper);
      return {upperMean:total*2/(N*N*3),upper,sites,peak,warm,anywhere};
    });
    rows.push({k,cut:r.veil.cut,eyes});
  }
  for(let i=1;i<3;i++)for(const e of [0,1])
    assert(rows[i].eyes[e].upperMean>rows[i-1].eyes[e].upperMean);
  eq(rows[2].eyes,rows[3].eyes);
  return rows;
}
export async function saved(walk,dirs){
  eq(dirs.length,3);const prior=boundary(walk),all=[];
  for(const [i,dir] of dirs.entries()){
    const mode=variants[i],p=plans[i],{v,proof}=await checkEnd(dir,prior,mode),pixels=new Map();
    eq([p.mode,v.eye,v.log.length,v.beats.length,v.shots.length],[mode,320,1057,1166,24]);
    for(const [j,s] of v.shots.entries()){
      const [a,b,c]=await unpack(s,name=>read(join(dir,name)),v.eye);
      const r=v.log[s.index],d=v.displays[s.index];
      eq([s.step,s.clock,r.count+1,d.eyes,d.samePNG,s.frames[0].image.rgb],
        [r.game.steps,r.clock,s.frames[0].frame,s.frames[0].gl,true,proof.images[j].rgb]);
      assert(a.equals(b)&&a.equals(c)&&!pixels.has(s.step));
      eq(a.every(x=>x===0),mode==='push'&&[p.leave,p.ready-1].includes(s.step));
      pixels.set(s.step,a);
    }
    all.push({v,proof,dir,pixels,mode,p});
  }
  same(all.map(q=>q.proof.beforeTouch));eq(all[0].proof.beforePush,all[1].proof.beforePush);
  eq(all[0].v.beats,all[2].v.beats);same(all.map(q=>hash(q.v.beats.filter(b=>b.step<17250))));
  return all;
}

export function measure(all){
  const [short,push,open]=all;
  const game=same(all.map(q=>q.v.summary.game)),tree=same(all.map(q=>q.v.summary.tree));
  const evidence=hash(all.map(q=>q.proof)),finger=gripRows(all);
  const bands=same(all.map(q=>tablet(q.v,q.pixels)));
  const paths=all.map(q=>({mode:q.mode,path:path(q.v,q.p),sounds:cues(q.v,q.mode)}));
  const rise=returnLight(push.pixels,push.v);
  const visits=all.map(({v,mode,proof,pixels})=>{
    const {visit,observations,contract:{commands},out}=proof;
    const saved=[...pixels].map(([k,b])=>[k,sha(b)]);
    return {mode,visit,observations,commands,grip:out.grip,delta:out.displacement,
      packets:v.log.length,ticks:v.beats.length,saves:saved.length,frames:hash(saved)};
  });
  for(const [k,b] of push.pixels)if(k<=17233)same(all.map(q=>sha(q.pixels.get(k))));
  for(const [k,b] of open.pixels)if(k>=17295)eq(sha(b),sha(short.pixels.get(k)));
  for(const q of all)eq(sha(q.pixels.get(17416)),sha(q.pixels.get(17476)));
  const data={game,tree,evidence,visits,paths,bands,finger,rise};
  return {...data,seal:hash(data)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [walk,...dirs]=process.argv.slice(2);
  const all=await saved(walk,dirs),data=measure(all);
  console.log('Measured',JSON.stringify(data));
  console.log('Matched',data.evidence,'Strip',hash(data.bands),'Grip',hash(data.finger),'Seal',data.seal);
}
