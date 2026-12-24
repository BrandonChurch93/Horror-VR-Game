// R644. Draw the real copy in each application tree, including the time
// between consecutive body steps. No writes to a session, clock or pose.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join,resolve} from 'node:path';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {Matrix4,TextureLoader,Texture} from 'three';
import {hz,per,play,pathTo,map,nav,rules,hash,sha} from './listener-walk.mjs';
import {route as sentry} from './shield-route.mjs';
import {seed,at,start} from './rack-route.mjs';
import {game,delivery} from './topple-id.mjs';
import {stock} from './topple-build.mjs';
const eq=assert.deepStrictEqual;
export const first=2461,stop=2503,sub=8;
const near=(a,b,d=1e-9)=>assert(Math.abs(a-b)<d,a+' vs '+b);
export function expected(k,hit,trial){
  if(!hit||k<first)return [0,0];
  if(!trial||k>=stop)return [.16,Math.PI/2];
  const u=(k-first)/(stop-first),a=u*(1+u)*Math.PI/4;
  return [.16*Math.sin(a),a];
}
// Geometry only. Local inputs are re-hashed and the renderer, not a
// duplicate animation function, supplies all the instance matrices.
async function setup(root){
  register('data:text/javascript,'+encodeURIComponent('export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
  const [P,C,G]=await Promise.all(['world/props','world/copies','game/things'].map(f=>import(pathToFileURL(join(root,'src',f+'.js')))));
  const {rack,shield}=JSON.parse(read(join(root,'data/props.json'))),base='https://fixture.invalid/';
  const old=globalThis.fetch,loader=TextureLoader.prototype,prior=loader.loadAsync;
  try{
    globalThis.fetch=async req=>{
      const q=[rack,shield].find(a=>base+a.file===(req.url??req));assert(q);
      const b=read(join(root,'public',q.file));eq(sha(b),q.sha256);return new Response(b);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o);}};
    loader.loadAsync=async()=>new Texture();
    const p=await P.loadProps({rack,shield},base);eq(p.standIns,[]);
  }finally{globalThis.fetch=old;loader.loadAsync=prior;}
  const list=globalThis.__play.copies.group.children;
  function sample(key){
    const rack=key==='N15',q=C.copyAt(key);assert(q.shown);
    eq([q.at[0],q.at[2],q.turn[0],q.turn[1]],rack?[10.7,24.3,273*Math.PI/180,0]:[6.7,14.1,79*Math.PI/180,0]);
    const parts=list.filter(m=>m.userData.prop===(rack?'rack':'shield')).map(m=>{
      const x=new Matrix4();m.getMatrixAt(0,x);
      return [m.userData.part,m.count,m.geometry.index.count/3,x.premultiply(m.matrixWorld).toArray()];
    });
    eq(parts.length,rack?3:4);
    for(const a of parts){eq(a[1],1);eq(a[3],parts[0][3]);}
    return [q.at[1],q.turn[2],parts[0][3]];
  }
  return {make:s=>G.buildThings({body:s.body,map,nav,rules}),sample};
}
// A separate movement control for a second impact. Follow the same path
// from the office, wait for the normal cooldown, then run straight back.
// Full chase and tent inputs are tested separately in topple-live.mjs.
function approach(hit,again){
  const p=pathTo(at);
  p.seed=seed;p.off=0;
  p.arrive+=64;p.moves=p.moves.map(([a,b,...q])=>[a+64,b+64,...q]);
  assert(p.arrive<start-36);
  if(hit)p.moves.push([start-6,start-3,0,-1,'walk']);
  p.moves.push([start,start+60,1,0,'run']);
  // An immediate return after cooldown is interrupted. Wait for the
  // Listener to pass, then reverse; do not remove it or skip any steps.
  if(again)p.moves.push([3600,3660,-1,0,'run']);
  p.end=again?3700:2510;
  return p;
}
function earlyReturn(){
  const p=approach(true,false),hits=[];
  p.moves.push([2821,2881,-1,0,'run']);p.end=2900;
  const {b,n,s}=play(p,({n,cues})=>{
    for(const a of cues)if(a.thing)hits.push([n.t,a.kind,a.thing]);
  });
  eq([b.steps,n.t,s.over,n.result.caughtBy],[2836,47.25,true,'listener']);
  eq(hits,[[41,'clang','N15']]);
  return [b.steps,n.t,n.result.caughtBy,hits];
}
export async function arcs(root,side){
  assert(['trial','base'].includes(side));root=resolve(root);
  const trial=side==='trial',rev=trial?game:stock.game;
  const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
  eq(git('rev-parse','HEAD'),rev);
  eq(git('diff','--name-only',rev,'--','src','public','config','data'),'');
  eq(git('hash-object','src/game/things.js'),trial?delivery.blobs[0]:'08d33bf45e0a90856d6fa924c6b01aa86bb8dbed');
  eq([hz,per,rules.hand.bump,seed,start,stop-first],[60,15,.45,27,2430,42]);
  const {make,sample}=await setup(root),all={};
  function sequence(key,hit,again=false){
    const rack=key==='N15',other=rack?'N17':'N15',finish=rack?stop:2497;
    const plan=rack?approach(hit,again):sentry(hit?'knock':'miss').p;
    const states=[],audio=[],knocks=[],poses=[],arc=[],otherTrace=[];
    let view;
    const {s,b,n}=play(plan,({b,n,c,cues,told})=>{
      audio.push(structuredClone([b.steps,n.t,n.P.node,c.mode,c.node,c.last,c.heardAt,n.sounds,cues,told]));
      for(const a of cues)if(a.thing)knocks.push([n.t,a.what,a.kind,a.thing]);
    },({s,n,b,c})=>{
      const k=b.steps;
      view??=make(s);
      const state=()=>[k,b.x,b.z,b.px,b.pz,b.phase,b.hidden,b.eye,b.torch,b.pace,b.holding,n.t,n.step,n.P.hidden,
        n.P.node,n.nmDone[14],n.nmDone[16],c.mode,c.node,c.last,c.heardAt,c.loud,n.posOf(c)];
      const before=state();states.push(before);
      const draw=alpha=>{
        const time=(k+alpha)/hz,player=s.body.view(alpha,time).pos,[x,,z]=player;
        view.show(s,n.t,0,[{id:'player',x,z}],time,alpha);
        const pose=sample(key);
        if(rack){
          const [y,tip]=expected(k+alpha,hit,trial);
          near(pose[0],y);near(pose[1],tip);
          if(!tip||tip===Math.PI/2)eq(pose.slice(0,2),[y,tip]);
        }else{
          if(!hit||k<first)eq(pose.slice(0,2),[0,0]);
          if(hit&&k>=finish)eq(pose.slice(0,2),[.030041,2.305362]);
        }
        return {pose,player};
      };
      const whole=draw(0);
      poses.push(whole.pose);otherTrace.push(sample(other));
      if(k>=first&&k<=finish){
        for(let j=0;j<(k===finish?1:sub);j++){
          const f=j/sub,{pose,player}=draw(f);
          arc.push([k+f,...pose,player]);
        }
        if(hit){
          // A render without the play clock shows the resting prop.
          view.show(s,n.t,0);
          eq(sample(key).slice(0,2),rack?[.16,Math.PI/2]:[.030041,2.305362]);
        }
        eq(draw(0),whole);eq(draw(0),whole);
      }
      eq(before,state());
    });
    const bumps=s.story.filter(e=>e.type==='bump').map(q=>[q.t,q.what]);
    if(again)console.log('Return run',b.steps,n.t,JSON.stringify(bumps),JSON.stringify(knocks));
    eq(b.steps,plan.end);eq(s.over,false);eq(knocks.length,bumps.length);
    eq(bumps.length,+hit+Number(again));eq(bumps,knocks.map(([t,what,kind,code])=>{
      eq([what,kind,code],['knocked','clang',key]);return [t,code];
    }));
    if(hit)eq(bumps[0],[41,key]);
    if(again){
      assert(bumps[1][0]>=bumps[0][0]+6);
      eq(bumps[1],[60.5,'N15']);
    }
    if(rack){
      near(states[2459][1],10.5);near(states[2459][2],hit?24.7:24.8);
      near(Math.hypot(states[2462][1]-10.7,states[2462][2]-24.3),hit?.4:.5);
    }else eq([b.phase,n.P.hidden,n.C[2].mode],['hidden',10,'patrol']);
    const up=poses[0],end=poses.at(-1);
    eq(up.slice(0,2),[0,0]);
    eq(arc.length,(finish-first)*sub+1);
    for(const [i,pose] of poses.entries()){
      if(!hit||i+1<first)eq(pose,up);
      if(hit&&i+1>=finish)eq(pose,end);
      eq(otherTrace[i],otherTrace[0]);
    }
    if(hit&&(!rack||trial)){
      const changes=arc.slice(1).map((q,i)=>q[2]-arc[i][2]);
      assert(changes.every(d=>d>0&&d<.02));
      if(rack)for(let j=1;j<changes.length;j++)assert(changes[j]>changes[j-1]);
    }
    const receipt={key,hit,again,bumps,knocks,steps:b.steps,states:hash(states),story:hash(s.story),inputs:hash(s.inputs),
      hearing:hash(audio),other:hash(otherTrace),up,end,poses:hash(poses),fractions:hash(arc),samples:arc.length};
    return {receipt,arc};
  }
  const rack=sequence('N15',true);all.knock=rack.receipt;
  all.miss=sequence('N15',false).receipt;
  all.again=sequence('N15',true,true).receipt;
  eq(all.again.fractions,all.knock.fractions);eq(all.again.end,all.knock.end);
  eq(sequence('N15',true),rack);
  for(const hit of [true,false])all[hit?'shield':'shieldMiss']=sequence('N17',hit).receipt;
  return {side,rev,all,trace:rack.arc,early:earlyReturn()};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,side,...extra]=process.argv.slice(2);eq(extra,[]);
  const proof=await arcs(root,side);
  console.log('Sequences',hash(proof.all),proof.all.knock.samples,proof.all.shield.samples);
  console.log('Arc',JSON.stringify(proof));
}
