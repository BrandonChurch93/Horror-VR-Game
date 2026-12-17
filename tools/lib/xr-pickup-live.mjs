// R413/R433: compiled games from the lead rehearsals. Only game fixtures for
// stands (including the transfer of a carried item). No object placement,
// state edits, forced intent or forced results. Not a continuous route.
// node tools/lib/xr-pickup-live.mjs checkout tag left|right drop,loss,run,still photos|trace
// For trigger cases append 1 or 2 for the open steps, then 0 or 100 to stay
// at the handle before releasing. A held button is not necessarily a use.
import assert from 'node:assert/strict';
import {execFileSync as exec} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const [checkout,tag,hand,list,mode='photos',resetSteps='1',dwell='0']=process.argv.slice(2);
assert(checkout&&/^[a-zA-Z0-9-]+$/.test(tag));
const cases=list.split(','),photos=mode==='photos';
assert(['left','right'].includes(hand)&&['photos','trace'].includes(mode));
const handles=['trigger-away','trigger-through','trigger-fresh','trigger-quiet','trigger-distant','trigger-far-through','trigger-stay','trigger-return-down'];
assert(cases.length&&cases.every(k=>['drop','loss','back-open','run','still','walk','queued',...handles].includes(k)));
assert(cases.every(k=>handles.includes(k)===handles.includes(cases[0])));
assert(resetSteps==='1'||(resetSteps==='2'&&handles.includes(cases[0])));
assert(dwell==='0'||(dwell==='100'&&handles.includes(cases[0])));
assert.equal(cases.length,new Set(cases).size);
const folder=resolve('out/work/xr-pickup-'+tag),root=resolve(checkout);
const load=f=>import(pathToFileURL(join(root,f)).href);
const read=f=>readFileSync(join(root,f)),json=f=>JSON.parse(read(f));
const git=(...args)=>exec('git',args,{cwd:root,encoding:'utf8'}).trim();
const sha=d=>createHash('sha256').update(d).digest('hex');
const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
const pins={
  '9048fc189d1a9f5b77da6712cba778f410a26488':['04c2732204fb30b30603344ec98d0e173a8a7615','072fd3653ec8356efd59833fbf634408fd0d24c330439c0b468af0278d509b22'],
  a54876a42c32fb8689313579f80d0d90d491a5a1:['6a037aabef11871ea5a539827eaef15d0c7fef80','845a6893cab476fde317d05ef6fd2f4dce0dc72e3318a64f51a55df98402c61a'],
  b5bbc23d882ef81f6530041f5d759dc711776231:['ba5b8e36f2952a1fd421936e95e88cb7eb32655a','54f15acae700720d0ff92eea608a70458dfa73aa64c99de0fd2781e56b02ab57']
};
const afterLoss=tree==='b5bbc23d882ef81f6530041f5d759dc711776231';
const joined=tree.startsWith('a54876a4')||afterLoss;
const script=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)?.[1];
assert(script&&pins[tree]);
function clean(){
  assert.equal(git('rev-parse','HEAD'),rev);
  assert.equal(git('status','--porcelain','--','src','tools','data','public','config','index.html',
    'package.json','package-lock.json','vite.config.js'),'');
  assert.deepEqual([rev,sha(read('dist/'+script))],pins[tree]);
}
clean();
const {openGame,serve,launch,ROOT}=await load('tools/lib/harness.mjs');
assert.equal(ROOT,root);
const {installHand}=await load('tools/xrfixdo.mjs'),{BODY_DT}=await load('src/core/time.js');
const nav=json('data/nav.json'),rules=json('config/rules.json'),props=json('data/props.json');
const [bottle,tins]=['N3','N7'].map(code=>{
  const i=nav.noise.findIndex(m=>m.code===code);
  const {x,y}=nav.noise[i],box=Object.values(props).find(p=>p.copies&&p.place.some(m=>m.code===code)).box;
  return {i,code,x,z:y,height:box[1][1]-box[0][1]};
});
assert.deepEqual([bottle.i,tins.i],[2,6]);
const head=json('config/measure.json').probe.eye,light=hand==='left'?'right':'left',seed=handles.includes(cases[0])?8:1;
// Matched to the completed 280h desktop example. N7 is set down here by
// the real hand, rather than shot at the target with a desktop mouse.
const stand=[10.513737290753268,7.4950141107441475],where=[11.527474581506537,8.290028221488296];
const view=photos?{width:1280,height:640}:{width:640,height:320};
const init=read('node_modules/iwer/build/iwer.min.js').toString()+
  '\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}';
const output={rev,tree,script,joined,afterLoss,mode,view,hand,light,seed,cases,stand,where,bottle,tins,head,
  resetSteps:Number(resetSteps),dwell:Number(dwell),
  gravity:rules.hand.gravity,dt:BODY_DT,iwer:json('node_modules/iwer/package.json').version,rows:[]};
mkdirSync(folder);
const save=()=>writeFileSync(join(folder,'report.json'),JSON.stringify(output,null,2)+'\n');
const allowed=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n').map(p=>p.slice(7)));
const site=await serve({dist:true}),browser=await launch(),problems=[];
const flat=(a,b)=>Math.hypot(a[0]-b[0],a.at(-1)-b.at(-1));
const near=(a,b,e=.00001)=>{assert(Number.isFinite(a)&&Math.abs(a-b)<e,a+' != '+b);};
const f=rules.hand.gravity*BODY_DT**2;
async function test(name) {
  const crossing=['run','walk','queued','still'].includes(name);
  const handle=handles.includes(name);
  const row={name,crossing,files:0,network:[],photos:{},log:[],checks:[]};output.rows.push(row);save();
  let scriptResponse;
  const ctx={newPage:async options=>{
    const p=await browser.newPage(options);
    await p.addInitScript({content:init});
    p.on('response',r=>{if(r.url()===site.url+script)scriptResponse=r;if(r.status()>=400)row.network.push([r.status(),r.url()]);});
    p.on('requestfailed',r=>row.network.push([r.failure()?.errorText,r.url()]));
    await p.route('**/*',async route=>{
      const req=route.request(),u=new URL(req.url()),key=decodeURIComponent(u.pathname).slice(1);
      if(req.method()!=='GET'||u.origin!==new URL(site.url).origin)return route.abort();
      if(!key||key.startsWith('assets/'))return route.continue();
      if(!allowed.has(key)||!existsSync(join(root,'public',key)))return route.abort();
      row.files++;return route.fulfill({path:join(root,'public',key)});
    });
    return p;
  }};
  const {page,errors}=await openGame(ctx,site.url,{mode:'live',tier:'quest',seed,xrlight:light},view);
  row.errors=errors;
  const go=(fn,args)=>page.evaluate(fn,args);
  const expect=(ok,what)=>{
    row.checks.push({what,ok:!!ok});if(!ok)problems.push(name+': '+what);
    console.log(ok?'PASS':'FAIL',name,what);save();
  };
  let step=0,asks;
  async function tick(label,n,params={}){
    const q=await go(async({hand,n,params:p})=>{
      const X=window.__gameXR,H=window.__headset,C=H.controllers[hand],S=H.controllers.left;
      if(p.stand){
        const [x,z]=p.stand,[tx,ty,tz]=p.face;
        const yaw=Math.atan2(x-tx,z-tz),pitch=p.pitch*Math.PI/360;
        H.position.set(0,p.eye,0);H.quaternion.set(Math.sin(pitch),0,0,Math.cos(pitch));
        const stand=X.place(x,z,yaw*180/Math.PI);
        if(!stand)throw Error('unusable stand '+p.stand);
        // place updates the body's origin. The rendered rig used by the
        // controller and flashlight isn't at that origin until the next view.
        const at=await X.after(0);
        if(at.game.steps!==stand.game.steps||at.asked!==stand.asked||
          Math.hypot(at.rig.x-x,at.rig.z-z)>.00001)throw Error('stand not drawn at the requested step');
        window.__fx.light(tx,ty,tz);
      }
      if(p.connect!==undefined)C.connected=p.connect;
      if(p.grip){
        const r=X.state().rig,a=r.yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
        const [x,y,z]=p.grip,dx=x-r.x,dz=z-r.z;
        const m=IWER.metaQuest3.controllerConfig.layout[hand].gripOffsetMatrix;
        C.quaternion.set(0,0,0,1);
        C.position.set(c*dx-s*dz-m[12],y-r.y-m[13],s*dx+c*dz-m[14]);
      }
      if(p.closed!==undefined)C.setButtonValueImmediate('squeeze',Number(p.closed));
      if(p.trigger!==undefined)C.setButtonValueImmediate('trigger',Number(p.trigger));
      S.updateAxes('thumbstick',p.move?-1:0,0);
      S.setButtonValueImmediate('thumbstick',p.move==='run'?1:0);
      X.hold(true,Math.max(n,1));const s=await X.after(n);
      const g=window.__game,t=g.things(),b=window.__readBody,night=g.night();
      const objects=t.makers.filter(m=>['N3','N7'].includes(m.code)).map(m=>{
        const k=b?.makers[m.i];
        return {i:m.i,at:[m.x,k?.y??m.y,m.z],height:m.tall,air:m.air,broken:k?.broken,
          drawn:m.drawn,code:m.code,as:m.as,knock:m.knock,take:m.take};
      });
      // IWER's inactive pad reports both buttons false while disconnected.
      // It is not an open sample: the game has no such input source then.
      // We set the buttons on each side of the gap. Real levels in it are unknown.
      const pad=C.inputSource.gamepad;
      const device={connected:C.connected,side:C.inputSource.handedness,
        trigger:pad.buttons[0].pressed,squeeze:pad.buttons[1].pressed,
        position:[C.position.x,C.position.y,C.position.z]};
      return {step:s.game.steps,asks:s.asked,views:s.views,presenting:s.presenting,phase:s.phase,source:s.source,device,
        place:[s.game.x,s.game.z],yaw:s.game.yaw,pace:s.game.pace,handCount:s.wish.hands,grip:s.hands.left,
        seen:s.hands.leftShown,canTake:s.hands.canTake,closed:s.wish.grab,holding:s.game.holding,
        top:s.hands.heldAt,drawn:t.hand,thrown:s.thrown,objects,command:n?s.intent:null,
        prompt:s.game.prompt,body:b?.state.steps,offer:b?.takeable?.(),cut:s.veil.cut,
        rig:s.rig,eyesApart:s.head.eyesApart,light:s.settings.light,gloves:s.hands.gloves,
        trigger:s.wish.use,bodyPhase:s.game.phase,focus:s.game.focus,edge:s.way.cur,near:s.way.near,
        pulses:s.way.pulses,last:s.way.last,hidden:night.player.hidden,gettingIn:night.player.gettingIn,
        ruleStep:night.step,nearFocus:s.hands.near};
    },{hand,n,params});
    q.label=label;q.delta=n;row.log.push(q);save();
    console.log(name,label,q.step,q.handCount,q.holding,q.command?.grab?'grab':'-',q.command?.want??'-',
      q.command?.throw?.speed??'-',q.objects.map(m=>m.at.map(v=>v?.toFixed(4)).join('/')).join(' '),q.prompt);
    step+=n;asks+=n;
    assert(q.presenting&&q.phase==='night'&&q.source==='VR sticks and hands'&&q.views===2&&q.light===light);
    // An entered hiding spot has an intentional fade and its own camera.
    assert(q.eyesApart>0&&(q.cut<.001||handle&&q.bodyPhase!=='free'));assert.equal(q.step,step);assert.equal(q.asks,asks);assert.equal(q.body,step);
    if(params.grip&&!(handle&&q.bodyPhase!=='free'))assert(q.grip&&Math.hypot(...q.grip.map((v,i)=>v-params.grip[i]))<.001,'controller did not reach '+label);
    assert.equal(q.device.side,hand);
    assert.equal(q.device.connected,q.handCount===2);
    if(params.trigger!==undefined)assert.equal(q.device.trigger,params.trigger);
    if(params.closed!==undefined)assert.equal(q.device.squeeze,params.closed);
    if(handle)console.log('handle',q.label,q.bodyPhase,q.hidden,q.device.trigger,q.trigger,q.edge?.code,q.near,q.pulses,q.command?.use,
      'rule',q.ruleStep,'entering',q.gettingIn,'focus',q.nearFocus);
    if(q.command)assert.equal(Object.hasOwn(q.command,'want'),joined&&q.command.grab===true);
    return q;
  }
  async function picture(label){
    if(!photos)return;
    const {url,state}=await go(()=>window.__gameXR.picture('image/png'));
    assert.equal(state.game.steps,step);assert.equal(state.asked,asks);assert.equal(state.views,2);assert(state.veil.cut<.001);
    const buf=Buffer.from(url.split(',')[1],'base64'),width=buf.readUInt32BE(16),height=buf.readUInt32BE(20);
    assert(width===height*2&&buf.length>4000);const file=name+'-'+label+'.png';
    writeFileSync(join(folder,file),buf,{flag:'wx'});row.photos[label]={file,width,height,step,sha:sha(buf)};save();
  }
  function inHand(q,m){
    assert.equal(q.holding,m.i);assert.equal(q.drawn.carries,m.code);assert.equal(q.objects.filter(t=>t.drawn==='in the hand').length,1);
    assert(q.seen&&q.grip&&q.top);near(q.top[1],q.grip[1]);near(q.drawn.at[1]+m.height/2,q.top[1]);near(flat(q.drawn.at,q.grip),0);
    if(joined){const o=q.objects.find(o=>o.i===m.i);near(o.height,m.height);near(o.at[1],q.drawn.at[1]-m.height/2);}
  }
  function release(carry,drop,m){
    assert.equal(drop.holding,-1);assert.equal(drop.command.throw.speed,0);
    const o=drop.objects.find(o=>o.i===m.i),at=carry.drawn.at[1]-m.height/2;
    near(flat(carry.grip,o.at),0);near(o.at[1],(joined?at:carry.grip[1])-f);
    if(joined){assert(o.air);near(drop.thrown.foot[1],at);near(drop.command.held[1],at);}
    const jump=o.at[1]-at;row.drop={code:m.code,grip:carry.grip[1],foot:at,after:o.at[1],jump};
    expect(Math.abs(jump+f)<.00001,'first fall starts at the visible base, not the grip');
  }
  try{
    row.served=sha(await scriptResponse.body());assert.equal(row.served,pins[tree][1]);
    await installHand(page,head,hand==='right');
    await go(()=>{const g=window.__game;g.holdAt(0);g.onSounds((_,__,s)=>{window.__readBody=s.body;});});
    await page.keyboard.press('Enter');await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    const origin=crossing?[38.55,7.55]:[bottle.x,bottle.z-.8];
    const target=crossing?[tins.x,1.07,tins.z]:[bottle.x,1.12,bottle.z-.26];
    const start=await go(async({origin,target,head})=>{
      const X=window.__gameXR,H=window.__headset,g=window.__game;
      if(!g.put(...origin,target[0],target[2]))return null;
      H.position.set(0,head,0);const p=-36*Math.PI/360;H.quaternion.set(Math.sin(p),0,0,Math.cos(p));
      X.hold(true,1);if(!await X.enter())return null;
      const s=await X.after(0);window.__fx.light(...target);
      return {asks:s.asked,steps:s.game.steps,seed:g.night().seed,held:s.game.holding};
    },{origin,target,head});assert(start&&start.seed===seed&&start.held===-1&&start.steps===0);asks=start.asks;
    const first=crossing?tins:bottle;
    const ready=await tick('ready',22,{closed:false,grip:target});
    assert(ready.canTake&&ready.holding===-1);if(joined)assert.equal(ready.offer,first.i);
    const grip=await tick('take',1,{closed:true});
    assert(grip.command.grab);if(joined)assert.equal(grip.command.want,first.i);
    inHand(grip,first);
    if(handle){
      // Compare an uninterrupted hold to the same hold interrupted only by
      // loss. Sample the button once without advancing time, then isolate
      // the first missing step: a queued USE can bypass the handle entirely.
      const h=nav.hides.find(o=>o.code==='H16');
      const pull=json('data/rooms.json').hall.own_things.find(o=>o.code===h.code).grip;
      const late=name==='trigger-return-down';
      const wide=name==='trigger-distant'||name==='trigger-far-through'||late;
      const lost=!name.endsWith('through'),pressing=name!=='trigger-quiet'&&!late;
      const returning=late||(pressing&&name!=='trigger-fresh'),stay=name==='trigger-stay';
      const pos=[h.ex,h.ey],far=[h.ex-.15,1.22,h.ey-(wide?.55:.3)];
      row.door={code:h.code,pos,far,pull};
      const facing=await tick('diorama',3,{stand:pos,face:pull,eye:head,pitch:-20,grip:far,closed:true,trigger:false});
      inHand(facing,bottle);
      assert(facing.edge?.code===h.code&&facing.edge.open&&!facing.near&&!facing.pulses);
      const press=await tick('press away',1,{trigger:pressing});
      assert(press.trigger===pressing&&!press.near&&!press.pulses&&!press.command.use);
      await picture('before');
      const between=await tick('between',0);
      assert(between.trigger===pressing&&!between.near&&!between.pulses&&!between.gettingIn);
      const first=await tick('first interval',1,{connect:!lost});
      if(dwell==='100'&&first.cut<.001)await picture('first');
      const missing=await tick('interval',4);
      for(const t of [first,missing]){
        assert.equal(t.handCount,lost?1:2);
        if(lost)assert(!t.seen&&t.grip===null&&t.command.hand===null);
      }
      expect(first.holding===bottle.i&&missing.holding===bottle.i,'jar retained across interval');
      expect(!first.command.use&&!first.pulses&&!missing.command.use&&!missing.pulses,'no use in the interval');
      expect(!missing.gettingIn&&missing.bodyPhase==='free','not entering before return');
      const at=await tick('handle',1,{connect:true,closed:true,trigger:returning,grip:stay?far:pull});
      assert.equal(at.handCount,2);assert.equal(at.device.trigger,returning);
      assert.equal(at.trigger,returning&&!(afterLoss&&lost));
      if(at.bodyPhase==='free'&&!at.gettingIn)assert(stay?!at.near:at.near||at.last?.code===h.code);
      expect(!at.pulses&&!at.command.use&&!at.edge?.held&&!at.gettingIn&&at.bodyPhase==='free',
        'no hiding action from the earlier press away from the handle');
      if(dwell==='0'&&at.bodyPhase==='free'&&at.cut<.001)await picture('handle');
      let end=await tick('wait',18);
      const began=end.bodyPhase!=='free'||end.gettingIn||!!end.hidden;
      if(dwell==='100'){
        await tick('hold',60);
        end=await tick('kept down',40);
        assert.equal(end.device.trigger,returning);
        if(end.cut<.001)await picture('waited');
      }
      const entered=began||end.bodyPhase!=='free'||end.gettingIn||!!end.hidden;
      row.early={use:first.command.use,entering:missing.gettingIn,edge:at.pulses,entered};
      expect(!entered&&!end.pulses&&!end.command.use,'still outside before deliberate action');
      if(!entered&&!end.pulses){
        // The old game may already have dropped the jar. Its empty hand
        // uses the grip, not the trigger, to enter. Record that explicitly.
        const full=end.holding===bottle.i;
        const reset=await tick('released trigger',1,{trigger:false,closed:full,grip:pull});
        assert(!reset.pulses&&!reset.trigger&&reset.near);
        if(resetSteps==='2'){
          const extra=await tick('still released',1);
          assert(!extra.pulses&&!extra.trigger&&extra.near&&!extra.command.use&&!extra.gettingIn);
        }
        const retry=await tick(full?'fresh trigger':'fresh grip',1,{trigger:full,closed:true});
        expect(retry.pulses===1&&retry.command.use&&retry.last?.code===h.code,'deliberate action at the handle works');
      }
      await tick('inside',60,{trigger:false});
      end=await tick('rest',40);
      expect(end.pulses===1&&end.hidden===h.code&&end.bodyPhase==='hidden','one handle pulse for one actual entry to the wolf diorama');
      expect(end.holding===bottle.i,'the held jar was not released');
      if(end.cut<.001&&(!entered||dwell==='0'))await picture('inside');
    }else if(!crossing){
      let steady=await tick('steady',6,{closed:true});inHand(steady,bottle);await picture('held');
      if(name!=='drop'){
        const gone=await tick('gone',1,{connect:false});
        const away=await tick('away',16);assert.equal(gone.handCount,1);assert.equal(away.handCount,1);
        expect([gone,away].every(q=>q.holding===bottle.i&&!q.command.throw),'losing the controller is not a release');
        await picture('away');
        const back=await tick('back',1,{connect:true,closed:name==='loss',grip:target});
        assert.equal(back.handCount,2);await picture('back');
        expect(!back.command.grab&&(name==='loss'?back.holding===bottle.i&&!back.command.throw:
          back.holding===-1&&back.command.throw?.speed===0),'return respects the grip without a new pickup or an old swing');
        if(joined&&name==='loss')inHand(back,bottle);
        if(name==='back-open'){
          if(joined)release(steady,back,bottle);
          steady=null;
        }else steady=back;
      }
      if(steady){
        const drop=await tick('let go',1,{closed:false});
        if(steady.holding===bottle.i)release(steady,drop,bottle);
        else expect(false,'the intended release still has an object');
        await picture('released');
      }
      const later=await tick('fall',5);await picture('fall');
      const end=await tick('land',32);
      expect(!later.command.grab&&!later.command.throw&&!end.command.throw&&end.holding===-1&&
        end.objects[0].broken&&end.objects[0].at[1]===0,'one fall ends broken at floor height');
    }else{
      const at=[where[0],.64,where[1]];
      await tick('dock',1,{stand,face:[bottle.x,.38,bottle.z],eye:head,pitch:-44,grip:at,closed:true});
      // Several separate, stationary tracking samples before release, not
      // a single long simulation step pretending the swing has gone.
      await tick('settle',10);await tick('still',10);
      const low=await tick('lowered',10);inHand(low,tins);
      const drop=await tick('set down',1,{closed:false});release(low,drop,tins);
      const settled=await tick('land',35);const [a,b]=settled.objects;
      near(flat(a.at,[bottle.x,bottle.z]),0);near(flat(b.at,where),0);near(flat(settled.place,stand),0);
      assert(!a.broken&&!b.broken&&!b.air&&b.at[1]===0);
      const reach=[bottle.x-.11,.63,bottle.z-.005];
      const offer=await tick('offered',2,{grip:reach,closed:false});assert(offer.canTake&&offer.holding===-1);
      near(flat(offer.place,stand),0);assert(flat(offer.grip,a.at)<.35&&flat(offer.grip,b.at)>.35);
      assert.match(offer.prompt,/bottles/i);if(joined)assert.equal(offer.offer,bottle.i);await picture('offered');
      if(name==='queued')await tick('pre-close',0,{closed:true});
      const move=name==='still'?false:name==='walk'?'walk':'run';
      const take=await tick('result',1,{closed:true,move});
      assert(take.command.grab);if(joined)assert.equal(take.command.want,bottle.i);
      near(flat(offer.place,take.place),move?rules.player[move]*BODY_DT:0);
      const predicted=flat(take.place,a.at)<flat(take.place,b.at)?bottle.i:tins.i;
      assert.equal(predicted,move==='run'?tins.i:bottle.i);
      row.result={offered:bottle.i,nearer:predicted,took:take.holding,move};
      expect(take.holding===(predicted===bottle.i?bottle.i:-1),'take the offered bottles or decline the changed offer');
      await picture('result');
      const hold=await tick('wait',5,{closed:true});
      expect(!hold.command.grab&&hold.holding===take.holding,'a closed grip does not retry');
      if(move==='run'&&joined){
        const open=await tick('rearm',2,{closed:false,grip:[where[0],.67,where[1]]});
        assert(open.canTake&&open.offer===tins.i&&open.holding===-1);assert.match(open.prompt,/paint tins/i);
        const fresh=await tick('fresh',1,{closed:true});
        expect(fresh.command.want===tins.i&&fresh.holding===tins.i,'a fresh squeeze on the tins takes the tins');
        await picture('fresh');
      }
    }
    assert(row.files>0&&!errors.length&&!row.network.length,JSON.stringify([row.files,errors,row.network]));
    row.complete=true;save();
  }finally{await page.close();}
}
let status=0;
try{for(const name of cases)await test(name);clean();output.complete=true;output.failures=problems;save();
  console.log('R413',hand,cases,tree,'failures:',problems);if(problems.length)status=2;
}catch(e){status=1;console.error(e);output.incomplete=String(e);save();}
finally{await browser.close();await site.close();}
process.exit(status);
