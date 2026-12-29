// R490. A controller-only replay of the four N3 visits. From the root:
// node tools/lib/dock-throw-replay.mjs [--match VISITS | --encode VISITS]
// With no arguments this requires no dist, browser, visit or old checkout.
// Capture measurements and reference images are not inputs to the body.
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {compress,expand,visit} from './night-xr-tape.mjs';
import {map,nav,world,hz,per,rules,sha,hash} from './listener-walk.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeSource,makeInput} from '../../src/xr/input.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,clean=o=>JSON.parse(JSON.stringify(o)),json=p=>JSON.parse(read(p));
const modes=['swing','hold','drop','late'],file='tools/lib/dock-throw-inputs.json';
const ok=(a,b,tol=.000002)=>assert(Number.isFinite(a)&&Math.abs(a-b)<tol,a+' vs '+b);
const gap=(x,y)=>Math.hypot(...x.map((a,i)=>a-y[i]));
const near=(a,b)=>{eq(a.length,b.length);ok(gap(a,b),0);};
const round=a=>a.map(t=>+t.toFixed(6)),point=o=>[o.x,o.y,o.z];
const offset=()=>json('tools/lib/night-xr-inputs.json').offset;
const pairs=fn=>Object.fromEntries(modes.map(k=>[k,fn(k)]));
const controls=({n,controls:c})=>({n,head:[0,c.height,0,...c.head],left:c.left,right:c.right});
const input=v=>[...v.menu,...v.rows].map(controls);
const total=rows=>rows.reduce((s,{n})=>s+n,0);
const format=a=>JSON.stringify(a,null,1).replace(/\[\n +(?:[-\d.e]+|null)(?:,\n +(?:[-\d.e]+|null))*\n +\]/g,
  m=>JSON.stringify(JSON.parse(m)))+'\n';

export function encode(all){
  const rows=pairs(k=>input(all[k]));
  const cut=3+all.swing.rows.findIndex(r=>r.label==='aim-1');
  const first=rows.swing.slice(0,cut);
  eq(total(first),60+1100);
  for(const k of modes){
    const v=all[k];
    eq([v.mode,v.first.seed,v.first.night,v.first.step,v.stop,total(rows[k])],[k,1,1,0,null,60+1185]);
    eq(rows[k].slice(0,cut),first);
  }
  return {seed:1,hz,offset:offset(),first:compress(first),
    tails:pairs(k=>({inputs:hash(rows[k]),rows:compress(rows[k].slice(cut))}))};
}

export function decode(tape,k){
  eq([tape.hz,tape.seed,tape.offset,Object.keys(tape.tails)],[hz,1,offset(),modes]);
  const first=expand({rows:tape.first}),tail=expand(tape.tails[k]),out=first.concat(tail);
  eq([total(first),total(tail),hash(out)],[1160,85,tape.tails[k].inputs]);
  eq(compress(first),tape.first);eq(compress(tail),tape.tails[k].rows);
  return out;
}

// Use actual loaded copies: the fallback boxes need not have the jar's
// height. Texture decoding is omitted here, not in the two-eye recording.
async function models(loadProps,loadRooms){
  const {shatter,shatter_broken,clatter,mugs,mugs_broken}=json('data/props.json'),index={shatter,shatter_broken};
  if(loadRooms)Object.assign(index,{clatter,mugs,mugs_broken});
  const base='https://fixture.invalid/',files=new Map(Object.values(index).map(p=>[base+p.file,p]));
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,load=proto.loadAsync;
  try{
    globalThis.fetch=async request=>{
      const p=files.get(request.url);assert(p,request.url);files.delete(request.url);
      const bytes=read('public/'+p.file);eq(sha(bytes),p.sha256);return new Response(bytes);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o);}};
    proto.loadAsync=async()=>new T.Texture();
    const props=await loadProps(index,base);eq(files.size,0);eq(props.standIns,[]);
    if(loadRooms){
      // N12 draws the room's cart, not a loose clatter model. Its box
      // stays with the hand when the spray bottles are removed.
      const {corridor}=json('data/rooms.json');
      files.set(base+corridor.file,corridor);
      const room=await loadRooms({corridor},base,{plain:true,baked:false});
      eq(files.size,0);
      assert(room.shapes().some(s=>s.room==='corridor'&&s.shape==='cart'&&s.shown));
    }
    return props;
  }finally{
    globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=load;
  }
}

function pad(handedness,o,calibration){
  const orientation=new T.Quaternion(...o.rot),position=new T.Vector3(...o.pos);
  const center=new T.Vector3(...calibration).applyQuaternion(orientation).add(position);
  return {handedness,targetRaySpace:{transform:{position,orientation}},
    gripSpace:{transform:{position:center,orientation}},
    gamepad:{axes:o.axes,buttons:o.buttons.map(value=>({value,pressed:value===1}))}};
}

// The optional R491 case only selects what to observe and assert.
// As for the earlier four runs, rows are controller inputs, not poses
// for the player, predicted landings or scripted steps for an object.
export function play(tape,k,api,props,v,extra=null){
  const rows=extra?extra.rows:decode(tape,k),{seed}=tape;
  const code=extra?.code??'N3',spec=extra?.spec??{i:2,kind:'shatter',height:.3,take:1071,
    before:1109,hold:'hold',flight:k==='swing'?41:29};
  if(v)eq(rows,input(v));
  const {buildThings,makeHands,makeWay,makeFix,makeHide,copyAt}=api;
  const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
  const scene=new T.Scene(),rig=new T.Group(),tablet={group:new T.Group()};
  const body=makeBody({map,nav,rules,sight,free}),b=body.state,i=body.makers.findIndex(m=>m.code===code);
  const o=body.makers[i],things=buildThings({body,map,nav,rules}),game={body,live:rules,things,tablet};
  eq([i,o.kind,o.canThrow],[spec.i,spec.kind,true]);
  scene.add(rig,tablet.group,things.group,props.group);
  const r=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const inputPad=makeInput(),hands=makeHands({game,rig}),fix=makeFix({game,scene});
  const {lookOut}=makeHide({scene,view:()=>assert.fail('unexpected hiding action')});
  const way=makeWay({game,scene,lookOut});
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  const source=makeSource({input:inputPad,body:r,hands:{...hands,tip:()=>XR.fix.tipGlove},fix,way,
    onStart:()=>r.place(b.x,b.z,b.yaw),lightOff:()=>rules.stage.hide.lightOff!==false});
  body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
  const events=[],calls=[],flight=[],pose=[],landings=[],observed=[];
  let session,ticks=0,previous=false,title=0,grab=null,release=null,anchor=null;
  try{
    for(const [at,row] of rows.entries()){
      const {head,n}=row,dt=n/hz;
      const orientation=new T.Euler().setFromQuaternion(new T.Quaternion(...head.slice(3)),'YXZ');
      r.setHead(...head.slice(0,3),orientation.y,orientation.x);
      const inputSources=['left','right'].map(name=>pad(name,row[name],tape.offset));
      const wish=inputPad.read({inputSources},{getPose:p=>p},{},dt);
      hands.rest(wish,null);
      if(!session){
        if(!wish.trigger||previous||title<XR.words.startAfter*hz){
          title+=n;previous=wish.trigger;continue;
        }
        eq([at,n],[2,0]);
        session=game.session=openSession({sim:createSim(world),map,nav,rules,body,source,seed});
        session.onStep((sounds,told,s)=>{
          const {t}=s.night;
          for(const e of told)events.push([b.steps,t,e]);
          for(const e of sounds)if(e.thing)calls.push([b.steps,t,e]);
          if(v){
            const w=v.beats[ticks];
            eq([b.steps,t,o.air,o.broken,b.holding,clean(told),clean(sounds)],
              [w.step,w.t,w.air,w.broken,w.holding,w.events,w.sounds]);
            near(point(o),w.item);
          }
          ticks++;
        });
      }
      for(let j=0;j<n;j++){
        const held=b.holding;
        hands.rest(wish,null);session.step();r.after(b,wish.crouch,null);
        assert(!session.over&&b.phase==='free'&&body.ok(b.x,b.z)&&b.torch&&!b.tablet);
        if(held<0&&b.holding>=0){
          eq([grab,b.holding,source.last.want],[null,i,i]);grab=b.steps;
        }
        if(held===i&&b.holding<0){
          assert(!release&&source.last.throw&&b.held&&o.air);
          release=b.steps;anchor=[...b.held];
        }
        if(release){
          const {x,y,z,air}=o;
          observed.push({step:b.steps,holding:b.holding,item:{code:o.code,i:o.i,x,y,z,air}});
        }
        if(o.air||release&&!landings.length){
          flight.push(point(o));
          if(!o.air){
            eq([o.y,o.air,o.broken],[0,false,spec.kind==='shatter']);landings.push(b.steps);
          }
        }
        pose.push([b.steps,b.x,b.z,b.pace,b.holding,o.air,o.broken,...point(o)]);
      }
      const p=r.rig(0),hs=r.state;
      rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
      things.show(session,session.night.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
      fix.frame({presenting:true,dt,at:[hs.hx,hs.hz]});
      way.frame({presenting:true,dt,head:[hs.hx,hs.hz],b});
      eq([o.tall,things.as(i)],[spec.height,code==='N12'?'shape':'copy']);
      if(code==='N12'){
        if(b.holding===i){
          eq(things.hand().carries,null);
          near(things.hand().at,[o.x,o.y+o.tall/2,o.z]);
        }else{
          const mat=new T.Matrix4();things.boxes.makers.getMatrixAt(i,mat);
          assert(Math.abs(mat.determinant())>1e-10);
          near(mat.elements.slice(12,15),[o.x,(o.moved?o.y:things.on(i).stands)+o.tall/2,o.z]);
        }
      }else{
        eq(copyAt(code).shown,!o.broken);
        if(code==='N3')eq(copyAt(code+'/broken').shown,o.broken);
        if(o.moved)near(copyAt(o.broken?code+'/broken':code).at,point(o));
      }
      if(v&&at>=3){
        const u=v.rows[at-3],g=u.game,a=u.item;
        eq([b.steps,b.pace,b.holding,o.air,things.drawn(i)],[g.steps,g.pace,g.holding,a.air,a.drawn]);
        near([b.x,b.z],[g.x,g.z]);near(point(o),point(a));
        if(b.holding===i)near(b.held,point(a));
      }
    }
    eq(per,15);
    eq([ticks,b.steps,grab],[(spec.before+76)/per,spec.before+76,spec.take]);
    if(k===spec.hold){
      eq([release,flight,b.holding,landings,calls,events],[null,[],i,[],[],[]]);
      anchor=point(o);
    }else{
      const steps=spec.flight;
      eq([release,b.holding,flight.length,landings,events.length,calls.length],
        [spec.before+1,-1,steps,[spec.before+steps],1,1]);
      assert(flight.at(-2)[1]>0&&flight.at(-1)[1]===0);
      const [step,t,e]=events[0],sound=calls[0];
      eq([step,t,e.type,e.what,sound[0],sound[1],sound[2].what,sound[2].thing],
        [Math.ceil(landings[0]/per)*per,step/hz,'thrown',code,step,t,'landed',code]);
      near([e.x,e.y],[sound[2].x,sound[2].z]);
      near(point(o),flight.at(-1));
      const velocity=source.thrown.dir.map(d=>d*source.thrown.speed/Math.hypot(...source.thrown.dir));
      for(const [j,actual] of flight.entries()){
        const n=j+1,expect=anchor.map((v,d)=>v+velocity[d]*n/hz);
        expect[1]=Math.max(0,expect[1]-rules.hand.gravity*n*(n+1)/(2*hz*hz));
        near(actual,expect);
      }
    }
    const summary={mode:k,frames:rows.length-3,steps:b.steps,ticks,grab,release,base:round(anchor),
      first:flight.length?round(flight[0]):null,contact:landings[0]??null,at:round(point(o)),
      cue:calls[0]?.[0]??null,held:b.holding===i,track:hash(pose)};
    return {summary,anchor,flight,observed,throw:clean(source.thrown??null)};
  }finally{source.stop?.();scene.remove(props.group);}
}

export async function engine(drops=false){
  register('data:text/javascript,'+encodeURIComponent('export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
  const libs=await Promise.all(['world/props','world/copies','game/things','xr/fix','xr/way','xr/hide','xr/hands','world/rooms']
    .map(k=>import('../../src/'+k+'.js')));
  const api=Object.assign({},...libs),props=await models(api.loadProps,drops?api.loadRooms:null);
  return {api,props};
}
export {input,format};
export async function replay(tape,all=null){
  const {api,props}=await engine();
  const out=pairs(k=>play(tape,k,api,props,all?.[k]));
  for(const k of modes)near(out[k].anchor,out.hold.anchor);
  eq(out.drop.flight,out.late.flight);
  return modes.map(k=>out[k].summary);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [command,dir,...rest]=process.argv.slice(2);
  assert(!rest.length&&(!command&&!dir||['--match','--encode'].includes(command)&&dir));
  const all=dir?pairs(k=>visit(join(dir,k))):null;
  if(command==='--encode')process.stdout.write(format(encode(all)));
  else{
    const tape=json(file);eq(read(file,'utf8'),format(tape));
    if(all)eq(encode(all),tape);
    for(const row of await replay(tape,all))console.log('Dock',JSON.stringify(row));
  }
}
