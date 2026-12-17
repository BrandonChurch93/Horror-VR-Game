// R432. Run from the lead checkout, one fresh page per history.
// node tools/lib/xr-order-live.mjs ROOT TAG left|right owed,waits,... photos|trace
// No input or source injection in the game. Place the feet only via the
// existing fixtures. For "pose", make the selected *device's* two spaces
// unlocatable in IWER, without removing its buttons or the other controller.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const [folder,tag,hand,list,mode='trace']=process.argv.slice(2);
const names=['owed','waits','closed','carry','flat','swing','again','fast','over','door','before','through','pose','gone'];
assert(folder&&/^[a-zA-Z0-9-]+$/.test(tag)&&['left','right'].includes(hand)&&['photos','trace'].includes(mode));
const cases=list.split(','),photos=mode==='photos';
assert(cases.every(c=>names.includes(c))&&new Set(cases).size===cases.length);
const root=path.resolve(folder),out=path.resolve('out/work/xr-order-'+tag);
const load=f=>import(pathToFileURL(path.join(root,f)).href);
const read=f=>fs.readFileSync(path.join(root,f)),json=f=>JSON.parse(read(f));
const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8'}).trim();
const hash=d=>createHash('sha256').update(d).digest('hex');
// The second tree is a private rehearsal; a new merge time changes the
// embedded 7-character revision. Pin *every other byte*, and the tree.
const pins={
  '08ed9f4bbe7ad48ae04c1e560b7b84ae6cb184e1':'83bdd675face1299897162a5962d1eb905c6d8a34dee4e06a413a116ed61cbd7',
  '7e83268fda7b54a78fa0d09aea3055650482d5b8':'5a80ca406a21092931e81827383091049d8bd284310b19d5843264a219f5132a',
  'dbbdd885bba701e7b0c6719a4b98d314e744309e':'5a80ca406a21092931e81827383091049d8bd284310b19d5843264a219f5132a'
};
const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}'),short=git('rev-parse','--short','HEAD');
const script=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)?.[1];
assert(script&&pins[tree]&&short.length===7);
const merged=tree==='dbbdd885bba701e7b0c6719a4b98d314e744309e';
const raw=hash(read('dist/'+script)),trial=merged||tree.startsWith('7e83268f');
if(merged){
  assert.equal(rev,'a38a839179b1a832e5bb8997779c40adc91dfcba');
  assert.equal(raw,'8af01245acb710f356ca55a401fabf6ce4d59f69b7f4f5b50e0463200a5154c4');
}
const files=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n').map(f=>f.slice(7)));
function clean(){
  assert.equal(git('rev-parse','HEAD'),rev);
  assert.equal(git('status','--porcelain','--','src','tools','data','config','public',
    'package.json','package-lock.json','index.html','vite.config.js'),'');
  const b=read('dist/'+script),code=b.toString();
  assert.equal(hash(b),raw);assert.equal(code.split(short).length,2);
  assert.equal(hash(code.replace(short,'revision')),pins[tree]);
}
clean();
const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
const {installHand}=await load('tools/xrfixdo.mjs'),{BODY_DT}=await load('src/core/time.js');
const {XR}=await load('src/xr/numbers.js'),clear=Math.ceil(XR.dark.cut/BODY_DT);
assert(clear>12&&clear<36);
assert.equal(ROOT,root);
const head=json('config/measure.json').probe.eye,light=hand==='left'?'right':'left';
const nav=json('data/nav.json'),i=nav.noise.findIndex(n=>n.code==='N3'),m=nav.noise[i];
const h=nav.hides.find(n=>n.code==='H16'),pull=json('data/rooms.json').hall.own_things.find(o=>o.code==='H16').grip;
const jar=[m.x,1.12,m.y-.26],reach=[m.x+.065,1.19,m.y-.26],air=[h.ex-.15,1.22,h.ey-.3];
const gravity=json('config/rules.json').hand.gravity;
const view=photos?{width:1280,height:640}:{width:480,height:240};
const init=read('node_modules/iwer/build/iwer.min.js').toString()+
  '\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}';
const report={rev,tree,trial,raw,script,short,hand,light,head,mode,view,gravity,dt:BODY_DT,i,clear,
  iwer:json('node_modules/iwer/package.json').version,jar,reach,air,pull,cases,rows:[],failed:[]};
fs.mkdirSync(out);const save=()=>fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report)+'\n');
const near=(a,b)=>a&&b&&a.length===b.length&&Math.hypot(...a.map((x,j)=>x-b[j]))<1e-4;
const site=await serve({dist:true}),browser=await launch();
async function test(name){
  const door=['door','before'].includes(name),trigger=['through','pose','gone'].includes(name);
  const seed=door||trigger?8:1,stand=door?[h.ex,h.ey]:[m.x,m.y-.8],face=door?pull:jar;
  const row={name,seed,stand,face,files:0,network:[],history:[],photos:{},checks:[]};
  report.rows.push(row);save();let resp;
  const ctx={newPage:async opts=>{
    const p=await browser.newPage(opts);
    await p.addInitScript({content:init});
    p.on('response',r=>{if(r.url()===site.url+script)resp=r;if(r.status()>=400)row.network.push([r.url(),r.status()]);});
    p.on('requestfailed',r=>row.network.push([r.url(),r.failure()?.errorText]));
    await p.route('**/*',route=>{
      const r=route.request(),u=new URL(r.url()),key=decodeURIComponent(u.pathname).slice(1);
      if(r.method()!=='GET'||u.origin!==new URL(site.url).origin)return route.abort();
      if(!key||key.startsWith('assets/'))return route.continue();
      if(!files.has(key)||!fs.realpathSync(path.join(root,'public',key)).startsWith(path.join(root,'public')+path.sep))return route.abort();
      row.files++;return route.fulfill({path:path.join(root,'public',key)});
    });
    return p;
  }};
  const {page,errors}=await openGame(ctx,site.url,{mode:'live',tier:'quest',seed,xrlight:light},view);
  const go=(fn,arg)=>page.evaluate(fn,arg);row.errors=errors;
  const check=(ok,msg)=>{
    row.checks.push({ok:!!ok,msg});if(!ok)report.failed.push(name+': '+msg);
    console.log(ok?'PASS':'FAIL',name,msg);save();
  };
  let step=0,reads=0;
  // Consecutive picture changes can be queued in one evaluate. In particular
  // no retrieval of a screenshot extends a one-picture opening.
  async function play(...moves){
    const result=await go(async a=>{
      const out=[];for(const m of a)out.push(await window.__act(m));return out;
    },moves);
    for(const [j,q] of result.entries()){
      const a=moves[j];step+=a.n;reads+=a.n;
      if(a.shot){
        const {frame}=q;delete q.frame;
        assert(frame&&frame.state.counts.pictures===q.picture);
        savePhoto(a.shot,frame,q.picture);
      }
      row.history.push(q);
      assert.equal(q.step,step,a.label);assert.equal(q.reads,reads,a.label);
      assert(q.presenting&&q.eyes===2&&q.separation>0&&q.source==='VR sticks and hands'&&q.light===light);
      assert.equal(q.seed,seed);assert.equal(q.pad.side,hand);
      assert.equal(q.hands,q.pad.connected&&!q.mask?2:1);
      if(a.grip!==undefined&&q.pad.connected)assert.equal(q.pad.grip,a.grip);
      if(a.trig!==undefined&&q.pad.connected)assert.equal(q.pad.trig,a.trig);
      if(a.at&&q.hands===2&&q.phase==='free')assert(near(q.glove,a.at),q.label+' '+q.glove+' != '+a.at);
      if((a.n===1&&q.command?.throw)||!a.label.startsWith('watch'))
        console.log(name,q.label,q.step,q.reads,q.phase,q.held,q.command?.throw?.speed??'-',
          q.pulses,q.buzz.asked,q.jar?.at.map(v=>v?.toFixed(4)).join('/'));
    }
    save();return result;
  }
  const move=(label,n,params={})=>({label,n,...params});
  const tick=async(...a)=>(await play(move(...a)))[0];
  const watch=(count=12)=>play(...Array.from({length:count},(_,j)=>move('watch '+(j+1),1)));
  const enter=(label,grip,at)=>tick(label,0,{enter:true,grip,at});
  async function leave(flat=false){
    assert(await go(()=>window.__gameXR.leave()));
    await page.waitForFunction(()=>!window.__gameXR.state().presenting&&window.__gameXR.state().source==='keyboard and mouse');
    const note=async label=>{
      const v=await go(()=>{const s=window.__gameXR.state();return {source:s.source,presenting:s.presenting,step:s.game.steps,
        held:s.game.holding,reads:s.asked,rule:window.__game.night().step,buzz:s.hands.buzz};});
      row.history.push({label,...v});save();assert.equal(v.reads,reads);
      assert.equal(v.source,'keyboard and mouse');assert(!v.presenting);return v;
    };
    const left=await note('flat');assert.equal(left.step,step);
    if(flat){
      await go(k=>window.__game.holdAt(k),left.rule+1);
      await page.waitForFunction(k=>window.__game.night().step===k,left.rule+1);
      const next=await note('flat advanced');assert(next.step>step&&next.held===i);step=next.step;
    }
  }
  async function snap(label){
    if(!photos)return;
    savePhoto(label,await go(()=>window.__gameXR.picture('image/png')));
  }
  function savePhoto(label,{url,state:s},picture){
    assert.equal(s.game.steps,step);assert.equal(s.asked,reads);
    assert.equal(s.views,2);
    // The old game has already started entering H16 by the time the
    // hand returns. Its two black transition frames ARE the failure,
    // not a reason to wait for a different picture or remove the veil.
    const early=rev==='db24cf9b24659143e9c8aa28b15cde62cce8d916'&&name==='pose'&&hand==='left'&&
      ((label==='restore'&&step===33)||(label==='wait'&&step===53));
    if(early){
      assert(s.game.phase==='entering'&&s.way.pulses===0);
      assert.equal(s.veil.cut,1);assert.equal(s.veil.dark,1);
    }else assert(s.veil.cut<.001,label+' obscured');
    const b=Buffer.from(url.split(',')[1],'base64'),w=b.readUInt32BE(16),ht=b.readUInt32BE(20);
    assert(w===view.width&&ht===view.height&&w===2*ht&&b.length>0);
    if(!early)assert(b.length>4000);
    const file=name+'-'+label+'.png';fs.writeFileSync(path.join(out,file),b,{flag:'wx'});
    row.photos[label]={file,step,reads,picture,width:w,height:ht,hash:hash(b),held:s.game.holding,phase:s.game.phase,
      cut:s.veil.cut,dark:s.veil.dark,pulses:s.way.pulses,prompt:s.game.prompt,grip:s.wish.grab};save();
  }
  // For the merge, read every step to the floor. Pair the image request
  // with after() on the SAME frame. A separate snapshot could add another
  // picture while a one-picture tap or swing is still in flight.
  async function arc(first,throwing){
    const end=2*clear, turned=throwing?Math.floor(first[0].thrown.speed/(BODY_DT*gravity)):0;
    const labels=new Map([[clear,'visible'],[end,'floor']]);
    if(turned)labels.set(turned,'highest');
    const moves=Array.from({length:end-first.length},(_,j)=>{
      const k=j+1+first.length,label=labels.get(k);
      return move(label||'flight '+k,1,{shot:photos&&label});
    });
    const frames=[...first,...await play(...moves)];
    const impact=frames.findIndex(q=>q.jar.broken);
    check(impact>clear&&frames.slice(0,impact).every(q=>q.jar.air)&&
      frames.slice(impact).every(q=>q.jar.broken&&!q.jar.air&&q.jar.at[1]===0),'air, then broken on the floor');
    check(frames.every((q,k)=>q.held<0&&!q.drawn&&!q.command.grab&&!!q.command.throw===(k===0)),
      'one release, no pickup through the floor samples');
    return frames;
  }
  const carrying=q=>q.held===i&&q.drawn?.carries==='N3'&&q.top&&q.shown;
  const stays=a=>a.every(q=>carrying(q)&&!q.command.throw&&!q.command.grab);
  function fall(a,buzz){
    const q=a[0],cmd=q.command;
    check(a.filter(p=>p.command.throw).length===1&&cmd.throw?.speed===0&&near(cmd.throw.dir,[0,-1,0])&&
      a.every(p=>!p.command.grab&&p.held===-1&&!p.drawn),'one still release, no retake');
    const foot=[reach[0],reach[1]-q.jar.height,reach[2]];
    check(q.jar.air&&near(cmd.held,foot)&&near(q.thrown?.foot,foot)&&near(q.glove,reach)&&
      q.thrown.thing===i&&q.thrown.far===0&&q.thrown.over===0&&
      a.every((p,k)=>near(p.jar.at,[foot[0],foot[1]-gravity*BODY_DT**2*(k+1)*(k+2)/2,foot[2]])),
      'fresh base and gravity only for every fall step');
    check(a.every(p=>p.buzz.asked===buzz),'no new vibration request');
  }
  try{
    row.served=hash(await resp.body());assert.equal(row.served,raw);
    await installHand(page,head,hand==='right');
    await go(({hand,head,stand,face,i,name})=>{
      const X=window.__gameXR,G=window.__game,H=window.__headset,C=H.controllers[hand];
      const off=IWER.metaQuest3.controllerConfig.layout[hand].gripOffsetMatrix;
      let body=null,mask=false,masked=0;
      G.holdAt(0);G.onSounds((_,__,session)=>{body=session.body;});
      if(name==='pose'){
        const frame=window.XRFrame.prototype,get=frame.getPose;
        frame.getPose=function(space,...args){
          if(mask&&(space===C.inputSource.gripSpace||space===C.inputSource.targetRaySpace)){masked++;return null;}
          return get.call(this,space,...args);
        };
      }
      window.__act=async a=>{
        const {label,n}=a;
        const yaw=Math.atan2(stand[0]-face[0],stand[1]-face[2]);
        if(a.enter){
          if(X.state().presenting)throw Error('already presenting');
          const p=-36*Math.PI/360;H.position.set(0,head,0);H.quaternion.set(Math.sin(p),0,0,Math.cos(p));
        }
        if(a.stand){
          const [x,z]=a.stand,[tx,ty,tz]=a.face,p=-20*Math.PI/360;
          H.position.set(0,head,0);H.quaternion.set(Math.sin(p),0,0,Math.cos(p));
          const pos=X.place(x,z,Math.atan2(x-tx,z-tz)*180/Math.PI);
          if(!pos)throw Error('stand inaccessible');
          const seen=await X.after(0);
          if(pos.asked!==seen.asked||Math.hypot(seen.rig.x-x,seen.rig.z-z)>.00001)throw Error('stand did not settle');
          window.__fx.light(tx,ty,tz);
        }
        if(a.mask!==undefined)mask=a.mask;
        if(a.connect!==undefined)C.connected=a.connect;
        if(a.at){
          const r=a.enter?{x:stand[0],y:0,z:stand[1],yaw:yaw*180/Math.PI}:X.state().rig;
          const u=r.yaw*Math.PI/180,c=Math.cos(u),s=Math.sin(u),dx=a.at[0]-r.x,dz=a.at[2]-r.z;
          C.quaternion.set(0,0,0,1);
          C.position.set(c*dx-s*dz-off[12],a.at[1]-r.y-off[13],s*dx+c*dz-off[14]);
        }
        if(a.grip!==undefined)C.setButtonValueImmediate('squeeze',Number(a.grip));
        if(a.trig!==undefined)C.setButtonValueImmediate('trigger',Number(a.trig));
        X.hold(true,Math.max(1,n));if(a.enter&&!await X.enter())throw Error('session unavailable');
        const pendingFrame=a.shot?X.picture('image/png'):null;
        const s=await X.after(n),frame=pendingFrame?await pendingFrame:undefined;
        if(a.enter)window.__fx.light(...face);
        const g=G.things(),m=g.makers.find(q=>q.i===i),k=body?.makers[i],night=G.night(),pad=C.inputSource.gamepad;
        return {label,n,frame,step:s.game.steps,reads:s.asked,picture:s.counts.pictures,seed:night.seed,rule:night.step,
          source:s.source,presenting:s.presenting,eyes:s.views,separation:s.head.eyesApart,light:s.settings.light,
          phase:s.game.phase,hidden:night.player.hidden,gettingIn:night.player.gettingIn,prompt:s.game.prompt,
          grip:s.wish.grab,trigger:s.wish.use,hands:s.wish.hands,mask,masked,cut:s.veil.cut,rig:s.rig,
          pad:{side:C.inputSource.handedness,connected:C.connected,grip:pad.buttons[1].pressed,trig:pad.buttons[0].pressed},
          held:s.game.holding,canTake:s.hands.canTake,glove:s.hands.left,shown:s.hands.leftShown,top:s.hands.heldAt,
          drawn:g.hand,buzz:{...s.hands.buzz},swing:{...s.swing},gloves:s.hands.gloves,
          jar:{i,code:m.code,at:[m.x,k?.y??m.y,m.z],height:m.tall,air:m.air,broken:k?.broken,drawn:m.drawn},
          command:n?s.intent:null,thrown:s.thrown,edge:s.way.cur,near:s.way.near,pulses:s.way.pulses,last:s.way.last};
      };
    },{hand,head,stand,face,i,name});
    await page.keyboard.press('Enter');await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    const initial=await go(({stand,face})=>{
      if(!window.__game.put(...stand,face[0],face[2]))return null;
      const s=window.__gameXR.state();return [s.source,s.game.steps,s.asked,s.game.holding];
    },{stand,face});
    assert.deepEqual(initial,['keyboard and mouse',0,0,-1]);
    if(door){
      await enter('enter',false,air);
      const aim=await tick('face pull',21);
      assert(aim.edge?.code==='H16'&&!aim.near&&!aim.pulses);
      const close=await tick('away',1,{grip:name==='door'});assert(!close.pulses&&!close.near);
      await snap('away');
      await leave();await enter('return',false,pull);
      const [,use]=await play(move('press',0,{grip:true}),move('first',1));
      check(use.step===23&&use.near&&use.command.use&&use.pulses===1&&use.last.code==='H16','fresh handle on first step');
      const wait=await tick('hold',20);
      check(wait.pulses===1&&wait.phase==='entering','no missed or repeated request through 43');
      await tick('settle',60,{grip:false,at:air});const end=await tick('result',40);
      check(end.pulses===1&&end.hidden==='H16'&&end.phase==='hidden','inside at 143 with no second squeeze');
      await snap('result');
    }else if(trigger){
      await enter('enter',false,jar);await tick('ready',22);
      const take=await tick('pickup',1,{grip:true});assert(carrying(take));
      const focus=await tick('face',3,{stand:[h.ex,h.ey],face:pull,at:air});
      assert(focus.edge?.code==='H16'&&focus.edge.open&&!focus.near);
      if(name==='through'){
        const off=await tick('off handle',1,{trig:true});assert(!off.command.use);
        const on=await tick('approach',24,{at:pull});assert(on.near&&!on.pulses);
        const [up,press]=await play(move('one up',1,{trig:false}),move('press',1,{trig:true}));
        assert.equal(press.picture,up.picture+1,'not a one-picture opening');
        check(!up.command.use&&press.command.use&&press.near&&press.pulses===1,'one up then down works at 53');
      }else{
        const capture=photos&&name==='pose';
        const [tap,lost]=await play(move('tap',0,{at:pull,trig:true,shot:capture&&'tap'}),
          move('missing',1,{trig:false,shot:capture&&'missing',...(name==='pose'?{mask:true}:{connect:false})}));
        assert.equal(lost.picture,tap.picture+1);
        assert(lost.hands===1&&!lost.glove&&lost.pad.connected===(name==='pose'));
        assert(name!=='pose'||lost.masked>=2);
        check(!lost.command.use&&!lost.pulses&&lost.held===i,'missing hand cannot enter');
        await tick('still missing',5);
        const back=await tick('restore',1,{mask:false,connect:true,trig:false,at:pull,grip:true,shot:capture&&'restore'});
        const hold=await tick('wait',20,{shot:capture&&'wait'});
        check(!back.pulses&&hold.phase==='free'&&!hold.pulses&&hold.held===i,'no delayed entry on return');
        const press=await tick('press',1,{trig:true});
        check(press.command.use&&press.pulses===1,'fresh press works on return');
      }
      await tick('settle',60);const end=await tick('result',40);
      check(end.held===i&&end.pulses===1&&end.hidden==='H16'&&end.phase==='hidden','one entry with N3');
      await snap('result');
    }else if(name==='fast'||name==='over'){
      await enter('enter',true,jar);
      const [up,down,take]=await play(move('open',0,{grip:false}),move('close',0,{grip:true}),move('pickup',1));
      assert.equal(up.picture+1,down.picture);assert(carrying(take)&&take.command.grab&&take.command.want===i);
      if(name==='over'){await leave();await enter('return',true,jar);}
      const second=await tick('second',1),end=await tick('hold',21);
      check(stays([second,end]),'closed grip keeps N3 at 2 and 23');
      await snap('hold');
      const letGo=await tick('open deliberately',1,{grip:false});
      check(letGo.held===-1&&letGo.command.throw?.speed===0,'only the deliberate release drops it');
    }else{
      const owed=['owed','closed','flat'].includes(name);
      await enter('enter',false,jar);
      const ready=await tick('ready',21);assert(ready.canTake);
      if(!owed){
        const take=await tick('pickup',1,{grip:true});assert(carrying(take)&&take.command.want===i);
      }
      if(name==='carry'){
        await leave();await enter('return',false,reach);
        const a=await watch();check(stays(a),'ordinary open return keeps N3');
        const grip=await tick('close',1,{grip:true});assert(carrying(grip));
        const release=await tick('release',1,{grip:false});
        check(release.held<0&&release.command.throw?.speed===0,'deliberate close and open releases it');
      }else if(name==='again'){
        const [,letGo]=await play(move('open',0,{grip:false}),move('closed again',1,{grip:true}));
        const a=await watch();
        check(letGo.held<0&&letGo.command.throw?.speed===0&&!letGo.command.grab&&a.every(q=>q.held<0&&!q.command.grab&&!q.command.throw),
          'a full hand opens and closes: release once without automatic pickup');
      }else{
        const rise=k=>[jar[0],jar[1]+.018*k,jar[2]];
        await play(...[1,2,3,4,5].map(k=>move('rise '+k,1,{at:rise(k)})));
        let pending;
        if(owed){
          [,pending]=await play(move('quick close',0,{grip:true}),move('open on pickup',1,{grip:false,at:rise(6)}));
          assert(pending.command.grab&&pending.command.want===i);
        }else pending=await tick('open between',0,{grip:false,at:rise(6),shot:merged&&photos&&'pending'});
        assert(carrying(pending)&&!pending.grip&&pending.swing.speed>.1,'no prior swing or no pending release');
        if(!merged||owed)await snap('pending');
        if(name==='swing'){
          const r=await tick('release',1);
          check(r.held===-1&&r.command.throw?.speed>.1&&r.command.throw.dir[1]>.99,'a real upward throw still rises');
          if(merged)await arc([r],true);
        }else{
          await leave(name==='flat');const back=await enter('return',name==='closed',reach);
          assert(back.held===i&&back.swing.speed===0);
          const a=await watch();
          if(name==='closed'||name==='flat'){
            check(stays(a),'no old release on a closed return or after a flat step');
            if(name==='flat')await tick('close',1,{grip:true});
            const release=await tick('release',1,{grip:false});
            check(release.held<0&&release.command.throw?.speed===0,'fresh release still works');
          }else{
            fall(a,pending.buzz.asked);
            // Do not brighten the session's fade or replace the sampled steps
            // with one tick. Photograph the first clear frame after those 12.
            const frames=merged?await arc(a,false):null;
            const visible=merged?frames[clear-1]:await tick('visible',clear-a.length);
            check(visible.jar.air&&!visible.top&&visible.held<0&&visible.cut<.001,'still falling as the view clears');
            if(!merged)await snap('visible');
            const end=merged?frames.at(-1):await tick('floor',36-clear);
            check(end.jar.broken&&end.held<0,'jar reaches floor and breaks');
            if(!merged)await snap('floor');
          }
        }
      }
    }
    assert(row.files>0&&!errors.length&&!row.network.length,JSON.stringify([row.files,errors,row.network]));
    row.complete=true;save();
  }finally{await page.close();}
}
let status=0;
try{
  for(const name of cases)await test(name);
  clean();report.complete=true;save();status=report.failed.length?2:0;
  console.log('R432 browser',hand,tree,cases.join(','),status,'checked',report.rows.flatMap(r=>r.checks).length,'failed',report.failed.length);
}catch(e){report.error=String(e);save();console.error(e);status=1;}
finally{await browser.close();await site.close();}
process.exit(status);
