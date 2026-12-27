// R774. Inspect the active game's paired cameras during the last run.
// No retargeting, reprojection, relighting, cached poses or time skips.
// node tools/lib/matins-depth.mjs left late 41955 c0 c6 c18 c42
// node tools/lib/matins-depth.mjs right escape 42454 42601 43051 d180
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz} from './listener-walk.mjs';
import {distances} from './parallax-depth.mjs';
import {take} from './matins-input.mjs';
import {play,lab} from './matins-room.mjs';
import {check} from './matins-check.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),n=640;
// The older door crop starts two lines below the top of the falling
// chain in this night. Use one fixed window across both eyes and all
// three poses, and keep the full-eye digest. Do not render a longer lens.
const door=[240,268,160,160,4];
function enlarge(pair,marks){
  const [x,y,w,h,z]=door,out=Buffer.alloc(pair.length);
  eq([w*z,h*z,pair.length],[n,n,6*n*n]);
  assert(x>=0&&y>=0&&x+w<=n&&y+h<=n);
  for(const [eye,m] of marks.entries()){
    for(const name of ['chain','lock']){
      const [l,t,r,b]=m.bounds[name];
      assert(m.count[name]>0&&l>=x&&t>=y&&r<x+w&&b<y+h,name);
    }
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const from=3*((y+Math.floor(j/z))*2*n+eye*n+x+Math.floor(i/z));
      const to=3*(j*2*n+eye*n+i);
      out[to]=pair[from];out[to+1]=pair[from+1];out[to+2]=pair[from+2];
    }
  }
  return out;
}
// Borrow the two sealed readers used for R773. The extra exports are
// in memory only; do not edit either control or the game.
export async function stereo(){
  const url=new URL('./reboot-depth.mjs?matins',import.meta.url),code=readFileSync(url,'utf8');
  eq(sha(code),'526fd4f1be77445a2ca3efa05b7a68ff71f6138f204c915a9c61f16ec5e5bb31');
  const hook='let a;export function initialize(x){a=x}export function load(u,c,n){return u===a.url?{format:"module",shortCircuit:true,source:a.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:url.href,code:code+'\nexport {expose};'}});
  const {expose}=await import(url.href);
  const reader=await expose('depth','f46f5863284482a0c7223ccd28eb263962b67dcdbe7d7c18371f0f2b2aa6cb5b','snapshot,readEye,batches');
  const art=await expose('stills','ad58ebab4ec0e98b8b9f8cc914047c7b53b0b84fb07d5edcad6a082c5af2abfa','eyePixels,together,draw,palette');
  eq(Object.keys(reader.id),Object.keys(art.palette));
  return function make(){
    const cache=reader.batches();
    return function measure(ctx,key,{pixels=false,crop=null}={}){
      const {rig,game,phase,elapsed,k,hand,row,state:s}=ctx;
      const b=game.body.state,j=game.session.night.jobs[2],g=s.way.cur;
      eq([game.phase,b.steps,s.views,rig===game.creatures.rigs[2]],[phase,k,2,true]);
      const raw=reader.snapshot(ctx,cache,false),data=raw.lenses.map((_,i)=>reader.readEye(raw,i));
      const head=raw.actor.flatMap(a=>a.faces.filter(f=>f.name==='head'));assert(head.length);
      const marks=data.map(({mask,out},i)=>{
        eq(sha(mask),out.mask);eq(sum(out.count),n*n);
        eq(out.projected,out.visible+sum(out.blocked));eq(sum(out.seen),out.visible);
        const single=distances(raw.lenses[i],head);
        let solo=0;
        for(let u=0;u<n*n;u++){
          if(single.owner[u])solo++;
          else assert(mask[u]!==reader.id.head);
        }
        return {...out,solo};
      });
      const actor=rig.root.position.toArray(),guard=[b.x,b.z],night=game.session.night;
      const notes={key,hand,mark:mark(ctx),step:k,time:night.t,elapsed,phase,body:b.phase,pace:b.pace,
        actor,guard,distance:round(Math.hypot(actor[0]-b.x,actor[2]-b.z)),mode:night.C[2].mode,
        pose:hash(raw.actor.map(a=>a.faces.map(f=>f.tri))),head:row.head,pad:hash([row.left,row.right]),
        eyes:hash(raw.lenses),yaw:round(b.yaw),pitch:round(b.pitch),dark:round(s.veil.dark),
        signal:raw.signal,job:[j.prog,j.fixedAt,night.F.nocam],tablet:b.tablet,screen:s.tablet.shown,
        camera:game.tablet.words()?.camera??null,clock:game.tablet.words()?.clock??null,hide:s.hide.on,
        pulse:s.way.pulses,grip:g?[g.code,g.mode,g.held,g.spent,round(g.d*1000)]:null,marks};
      let paired=null;
      if(pixels){
        eq(notes.dark,0);
        const full=art.together(...data.map(d=>art.eyePixels(d)));notes.full=sha(full);
        if(crop==='door'){
          eq(phase,'dawn');paired=enlarge(full,marks);notes.crop=door;
        }else if(crop){
          eq(crop,'pull');
          paired=art.together(...data.map(d=>art.draw(d,crop)));
          notes.crop=[160,216,320,320,2];
        }else paired=full;
      }
      return {notes,pixels:paired};
    };
  };
}
const sum=o=>Object.values(o).reduce((s,x)=>s+x,0);
export const mark=({phase,k,elapsed})=>phase==='night'?String(k):phase==='caught'?'c'+elapsed:
  phase==='dawn'?'d'+elapsed:'t'+elapsed;
export const metrics=d=>d.marks.map(m=>[m.projected,m.visible,m.solo,m.seen.head??0,
  (m.seen.ear0??0)+(m.seen.ear1??0),m.seen.jaw??0,m.count['hand: left']??0,
  m.count['way edge']??0,m.count['way edge inside']??0,m.count.feed??0,m.count.warning??0,
  m.count.strip??0,m.count.tiles??0,m.count.chain??0,m.count.lock??0,m.rays.length]);
export const short=d=>[d.mark,d.phase,d.body,d.dark,d.mode,d.distance,d.yaw,d.pitch,d.signal,d.grip,metrics(d)];
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,key,...steps]=process.argv.slice(2),f=await lab(),p=take(hand,key);
  const make=await stereo(),measure=make(),want=new Set(steps),all=[];
  eq(want.size,steps.length);assert(want.size);
  const r=await play(f,p,ctx=>{
    if(!want.delete(mark(ctx)))return;
    const {notes:d}=measure(ctx,key);
    console.log('Look',hand,key,JSON.stringify(short(d)));
    console.log('Where',d.mark,JSON.stringify(d.marks.map(m=>[m.bounds,m.seen,m.blocked])));
    all.push(d);
  });
  eq(want.size,0);eq(all.map(d=>d.mark),steps);check(r,p);
  console.log('Recorded',hand,key,all.length,hash(r),hash(all),hz);
}
