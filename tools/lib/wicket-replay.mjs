// R745. Re-run each controller tape in two new scenes. Only the primary
// camera submission may mount the H10 test. The third interrupted replay
// deliberately stops the test after +17 and continues with the game.
// node tools/lib/wicket-replay.mjs [clean chase hold twitch wait ...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per} from './listener-walk.mjs';
import {stage,visit,roomHash} from './riser-room.mjs';
import {route,modes,seed} from './riser-route.mjs';
import {play} from './riser-play.mjs';
import {test} from './riser-check.mjs';
import {props,round,tools} from './scuttle-scene.mjs';
import {mount} from './wicket-mount.mjs';
import {reader,identity,submitted,verify,view,selected} from './wicket-observe.mjs';
const eq=assert.deepStrictEqual;
const saved={
  quiet:'5dbaa89a4851f803de91a508aedab2563ed13d4f05b079dd9b9d1c898e263ff1',
  sprint:'d2a3e3c31a46a8b59f0b06584daf17ba821b77d76e25ba49ce71b5dad96f1b81',
  rush:'c2f8935bbaabe9242b4779a790e57a3acf9e33ddd1222c98a2f0fd7cf1b357aa',
  wait:'e49c949475a068b69ee458bde6ffbefbb9d486fa26780ae2c5b1d126e6ef4de7',
  chase:'a701d1a2d34e2d1b3a92985ffdd21428fbc4fa65fb081e76585cdc7fe0faf0d6',
  brake:'1ddda605e9f0a8321626b1436fb8b12e8db1cdf3f75066dc019585a826b3bbcc',
  release:'8cc7620c9bd42184b9eed1d594bd9325046c0e7350b56a50b3289f45b20c98d9',
  clean:'a0c1b5e1267b821ee7186801c72a66a812f4ab1722a34779383bc876c977fb13',
  hold:'a87ab8f993a1784dd19bdb5cdc8466571631891c26d86278a89f0aea215d59c7',
  twitch:'25fabc2fbbe2df828138504e7f0825d24a0651773d4de430f66fe4d86eb3990e'
};
eq(Object.keys(saved),modes);
const lenses='a2da655b5f3ce76027089c332d064d6cce94e86b35b320f263547fc8f2904aef';
const blank=()=>({armed:0,starts:0,ages:[],removed:[],selection:null});
const seq=n=>Array.from({length:n},(_,i)=>i);
export async function prepare(){return {f:await stage(),...await tools()};}

// Compare per request for diagnosis, then seal the whole ordered series.
function tape(base){
  const records={};
  return {records,put(key,value){
    const a=records[key]??=[],stamp=hash(value);
    if(base)eq(stamp,base.records[key]?.[a.length],key+' at '+a.length);
    a.push(stamp);
  },finish(){
    const r=Object.fromEntries(Object.entries(records).map(([k,a])=>[k,[a.length,hash(a)]]));
    if(base)eq(r,base.traces);return r;
  }};
}

async function one({f,batches,snapshot,readEye},ref,kind,base,observe){
  const mode=ref.p.mode,clean=mode==='clean',cut=kind==='cut';
  const {records,put,finish}=tape(base),batch=batches(),check=verify(),sceneStamp=reader();
  let patch,device,draw,game,retain,pending,buffer,reason=null;
  const rows=[],visits=[],phases={},contacts=[],feeds=[];
  let main=0,next=0,thrown=0;
  const stop=Symbol('test removal after first clear view');
  const lib={...f.lib,installXR(o){
    return f.lib.installXR({...o,applyView(v){
      put('light',v.torch);
      return o.applyView(v);
    }});
  },async makeGame(o){
    const {scene,camera,renderer}=o;
    game=await f.lib.makeGame(o);device=renderer;draw=device.render;
    eq([game.phase,game.session],['title',null]);
    const rig=game.creatures.rigs[2],b=game.body.state;
    retain=identity(scene,rig);buffer=retain(true);
    if(kind!=='original')patch=mount(scene,game,batch);
    device.render=function(room,lens){
      assert(room===scene&&!pending);
      if(lens!==camera){
        assert(lens===game.tablet.lens&&!this.xr.enabled);
        retain();
        const result=draw.call(this,room,lens);
        const feed=[b.steps,b.cam,lens.matrixWorld.toArray(),lens.projectionMatrix.toArray(),game.tablet.words()];
        feeds.push([b.steps,b.cam]);put('feed',feed);return result;
      }
      assert(this.xr.enabled);main++;
      const phase=game.phase,serial=game.session?.seed??null;
      const t=phase==='caught'?Math.round(game.caught().since*hz):null;
      phases[phase]=(phases[phase]??0)+1;
      if(serial===seed+1)next++;
      const submit=choice=>{
        const result=draw.call(this,room,lens);
        const cameras=this.xr.getCamera().cameras;eq(cameras.length,2);
        put('eyes',cameras.map(view));
        if(choice){
          eq([mode,phase,t,serial,b.steps,b.hidden,b.phase],['clean','caught',choice.age,seed,16066,9,'entering']);
          pending=submitted(choice,scene,batch,cameras);
          if(cut&&t===17)throw stop;
        }
        return result;
      };
      let result;
      try{result=patch?patch.draw(submit):submit(null);}
      catch(error){
        if(error!==stop)throw error;
        // Throw only after sampling the request, never into game code.
        // The finally inside the mount must already have returned it.
        assert(cut&&pending?.age===17);thrown++;
        retain(true);patch.remove('interrupted');patch.remove('again');
      }
      if(t!==null)contacts.push(t);
      retain(t===85||phase==='title'||serial===seed+1);
      put('scene',sceneStamp(scene));
      put('request',[main,phase,serial,b.steps,b.phase,b.hidden,b.torch,b.tablet,b.cam,t,
        game.screens.text(),game.tablet.group.visible,game.tablet.words()]);
      return result;
    };
    return game;
  }};
  try{
    const vr=await visit({...f,lib},ref,ctx=>{
      const {state:s,age,k,torch}=ctx,t=age??-1;
      put('xr',[k,age,torch,s.words,s.veil,s.tablet,s.game,s.way,s.hands,s.catch,s.hide]);
      if(!clean||k<16065||t>=85){assert(!pending);return;}
      const original=snapshot(ctx,batch);
      const gear=original.world.filter(o=>props.includes(o.name));
      eq(gear.length,3);
      visits.push([t,hash(original.lenses),round(s.veil.dark),hash(gear.map(a=>a.world.elements))]);
      if(t===-1){
        eq(k,16065);if(patch)check(ctx,original);return;
      }
      eq([k,age,s.catch.steps,torch.on],[16066,t,t,true]);
      eq(round(s.veil.dark),round(Math.max(0,(17-t)/18)));
      if(pending){
        const data=check(ctx,original,pending);
        rows.push(data.row);
        observe({kind,ctx,original,q:data.q,t,readEye,head:data.head,active:true});
        pending=null;
      }else{
        assert(!patch||cut&&t>17);
        observe({kind,ctx,original,q:original,t,readEye,active:false});
      }
    });
    eq(hash(vr),saved[mode]);if(base)eq(vr,base.vr);
    assert(!pending&&!device.xr.isPresenting);
    eq(game.source.name,'keyboard and mouse');
    const traces=finish();
    eq([main,traces.eyes[0],traces.scene[0],traces.request[0]],[vr.frames,main,main,main]);
    if(clean)eq(hash(visits),lenses);else eq(visits,[]);
    if(ref.end==='caught'){
      eq(contacts,[...seq(87),145,179]);
      eq([game.phase,game.session.seed,game.body.state.steps,game.nights.length],['night',seed+1,per,1]);
      assert(next>0&&phases.title>=2);
    }else eq([contacts,next,game.session.seed,game.nights.length],[[],0,seed,0]);
    patch?.remove();patch?.remove();eq(retain(true),buffer);
    const log=patch?.log??blank(),expected=blank();
    if(clean&&patch){
      reason=cut?'interrupted':'black';
      Object.assign(expected,{armed:1,starts:1,selection:selected,ages:seq(cut?18:85),
        removed:[[reason,'room','shell','lining','west','east']]});
    }
    eq(log,expected);eq(rows.map(r=>r.t),log.ages);eq(thrown,Number(cut));
    const summary={kind,frames:main,feeds,phases,next,buffer,eyes:2*main,
      traces:hash(traces),checks:traces.xr[0],lens:hash(visits),starts:log.starts,
      drawn:rows.length,removed:log.removed,thrown,poses:hash(rows),
      error:Math.max(0,...rows.map(o=>o.error)),triangles:rows.length?[rows[0].steel,rows[0].actor]:null};
    if(base)eq(buffer,base.summary.buffer);
    return {summary,traces,records,vr,rows};
  }finally{
    patch?.remove();if(device&&draw)device.render=draw;
  }
}
export async function pair(prepared,mode,observe=()=>{}){
  assert(modes.includes(mode));
  const ref=await play(prepared.f.lib,route(mode)),proof=test(ref);
  const a=await one(prepared,ref,'original',null,observe);
  const b=await one(prepared,ref,'trial',a,observe),v=a.vr;
  eq([v.commands,v.body,v.events,v.seal,v.steps,v.rules],
    [proof.commands,proof.body,proof.rules,proof.session,proof.steps,proof.ticks]);
  const out={mode,hz,room:roomHash,control:hash(proof),session:hash(v),steps:v.steps,ticks:v.rules,
    report:v.result,starts:v.starts,screens:v.screens,calls:v.calls,covered:v.covered,
    traces:a.traces,original:a.summary,trial:b.summary};
  if(mode==='clean'){
    const c=await one(prepared,ref,'cut',a,observe);
    eq(c.rows,b.rows.slice(0,18));out.cut=c.summary;
  }
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),p=await prepare();
  for(const mode of args.length?args:modes){
    const r=await pair(p,mode);
    console.log('Wicket',mode,hash(r),JSON.stringify(r));
  }
}
