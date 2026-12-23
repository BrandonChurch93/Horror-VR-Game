// R605. Play the same seed from the title with one or two steps right
// at the breaker. The third launch tests the H9 grip with the same wait
// and an open hand. No target, view, clock or actor supplied by the page.
// node tools/lib/trolley-stride-live.mjs plan | one|two|open out/work/NEW
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {eye} from './court-crate.mjs';
import {candidate,joined,tree,planFor} from './passage-live.mjs';
import {waitIndices} from './court-xr-live.mjs';
import {observer as previous} from './trolley-pass-live.mjs';
import {plan as before} from './trolley-turn-live.mjs';
import {plans} from './trolley-leave.mjs';
import {repair} from './trolley-repair.mjs';
import {early,rush,sidestep} from './trolley-repair-check.mjs';

const eq=assert.deepStrictEqual;
export const modes=['one','two','open'];
const expected=['817a7830c96f4c9c67137d3b7033c4b0683435b9bacc555ef1351a735dceb2a4',
  '5bcdec975c895a757dbe4404e4105e051a7af1a389e7a09c8a018713e61d3e83'];
const J=JSON.stringify;
function diff(a,b){return a.flatMap((r,i)=>J(r)===J(b[i])?[]:[i]);}

// Shorten the open-hand control with exactly the same removal of 150
// stationary input steps after the glance as the two breaker approaches.
// There are no inputs from the trip to the breaker on this tape.
function released(q,base){
  const {rows,timeline,labels}=base;
  const stop=timeline.find(x=>x.label==='after').i+1;
  const parts=rows.slice(0,stop);
  for(const name of ['takeOut','heldOut']){
    const {i}=timeline.find(t=>t.label===name),k=q.timeline.find(t=>t.label===name).i;
    eq(parts[i].left.buttons[1],1);parts[i]=q.rows[k];
  }
  const t=timeline.slice(0,stop);
  const end=t.find(r=>r.label==='end');
  eq([end.k,t.at(-1).k,labels.takeOut],[5865,6090,5896]);
  eq(parts.slice(end.i+1),q.rows.slice(326));
  eq(parts.slice(0,end.i),q.rows.slice(0,end.i));
  eq(parts[end.i],{...q.rows[325],n:27});
  return {...q,rows:parts,timeline:t,commands:hash(parts),labels:Object.fromEntries(
    t.filter(r=>r.label).map(r=>[r.label,r.k])),opts:{...q.opts,until:t.at(-1).k}};
}

export async function schedules(){
  const {out,open}=await plans(),start=early(rush(repair(out)));
  const one=sidestep(start,1),two=sidestep(start,2),bare=released(open,one);
  const split=one.timeline.find(q=>q.k===6712).i;
  eq(one.timeline,two.timeline);
  eq(diff(one.rows,two.rows),[split]);
  const x=structuredClone(one.rows[split]);
  eq([x.n,x.left.axes],[1,[null,null,0,0]]);x.left.axes[2]=1;
  eq(x,two.rows[split]);eq([one.commands,two.commands],expected);
  const changes=diff(bare.rows,one.rows);
  eq(changes.map(i=>one.timeline[i].label),['takeOut','heldOut']);
  for(const i of changes){
    const a=structuredClone(one.rows[i]);a.left.buttons[1]=0;eq(bare.rows[i],a);
  }
  return {one:plan('one',one),two:plan('two',two),open:plan('open',bare)};
}

function plan(mode,p){
  // At the last packet before sight the rules have not run the 112.25 s
  // check yet. Never insert a display in the 28-step hold. The five-step
  // packet across contact similarly stays intact; it can spend 4 steps
  // in the lunge before the first caught display.
  const {labels:L,timeline}=p;
  const exit=[5298,L.end,L.reachOut,L.takeOut,L.backOut,L.out,5985,L.rise,L.lane];
  const path=[L.turned,L.runClick,L.corner2,L.corner3,L.corner6,L.corner7,6665,L.corner8,
    L.corner9,6711,6712,L.atLever,6750,L.reachLever,L.takeLever,6795];
  const marks=mode==='open'?exit:exit.concat(path,mode==='two'?[6800]:[6820,6880,6950,6985,6990,L.lifted,L.letLever,L.doneLever]);
  const q=planFor(mode,p,marks,L.dark,L.waits);
  const liveAt=timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
  q.after=[6,12,18,24,36,60,72,84,85,120,179,180,240];
  Object.assign(q.payload,{after:q.after,liveAt,inspect:[],layers:{}});
  eq(liveAt.map(i=>timeline[i].k),marks);
  eq([p.seed,p.cover,p.hand,p.labels.inside,q.rows.length,p.moved],[20,'H9','left',4878,mode==='open'?348:450,[4937,5267]]);
  eq(q.query.sound,0);eq(q.query.xrlight,'right');
  return q;
}

// As in the campaign-tent recordings, omit canvas writes only during
// an already recorded, byte-identical prefix. Keep every XR and camera
// update, every rule and offscreen draw. Draw the common return pose,
// the last full packet and all further packets, including black ones.
export function repeated(p){
  if(p.mode==='gap'){
    // R606 repeats the entire successful R605 route. Keep the title
    // and draw the last shared pose, all the way through the tablet.
    eq([hash(p.rows.slice(0,450)),p.timeline[449].k,p.payload.marks[0]],
      [expected[0],7150,7150]);
    return Array.from({length:446},(_,i)=>i+3);
  }
  const original=before(),cut=p.timeline.find(t=>t.label==='end').i;
  eq(cut,323);eq(p.rows.slice(0,cut),original.rows.slice(0,cut));
  eq(p.timeline.slice(0,cut),original.timeline.slice(0,cut));
  const ids=p.timeline.slice(3,cut-1).filter(t=>!p.payload.marks.includes(t.k)).map(t=>t.i);
  eq(ids.length,318);
  return ids;
}
export function observer(p){
  let s=previous(p);
  const swap=(a,b)=>{eq(s.split(a).length,2,a);s=s.replace(a,()=>b);};
  swap('idle=new Set('+J(waitIndices(p))+')','idle=new Set('+J(repeated(p))+')');
  swap('direct:c.eP,guardNode:n.P.node,',`direct:c.eP,guardNode:n.P.node,
    breaker:{job:n.jobs.find(j=>j.code==='J1'),fixing:n.P.fixing,exiting:n.P.exiting,dark:n.F.dark},`);
  swap('boardState:t.tablet,',`boardState:t.tablet,
    breaker:{panel:t.fix?.pieces?.J1,hand:t.fix?.hand,grips:a.player?G.things().grips.filter(q=>q.code==='J1'):[],
      dark:a.effects?.dark,clock:a.clock},`);
  if(p.mode==='gap')swap('tabletState:screen.tablet,',`tabletState:screen.tablet,
    page:screen.tablet?{words:screen.tabletWords,tiles:screen.tabletTiles,face:screen.tabletFace,
      feed:screen.feed,onGlove:t.hands.tabletOnHand}:null,`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|hideEye|handsOut|lightOut)\(/.test(s));
  return s;
}

// R560 local-only transport. Keep an observations-only receipt as
// well as the full record with hashes for the separate lossless eyes.
export async function capture(plan,out,build){
  const {mode}=plan;
  eq(plan.mode,mode);
  const {query,commands,seed}=plan,code=observer(plan);
  assert(!build.summary.copy);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPass[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrPass slot.');process.kill(+pid,0);
  space((16+(mode==='open'?4:12))*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Patrol',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  const save=(p,b)=>{space(b.length);writeFileSync(join(out,p),b,{flag:'wx'});};
  const failed=[],blocked=[],scripts=[],srv=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      await page.routeWebSocket('**/*',s=>{blocked.push('socket');return s.close();});
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,srv.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const script=sha(await scripts[0].body());
    eq([script,info.commit,info.seed],[summary.js,joined.slice(0,7),seed]);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]);
    const version=browser.version();
    await browser.close();browser=null;
    const rec={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,commands,
      program:sha(code),errors,failed,blocked,requests:srv.requests,...data};
    const plain=packed(strip(rec));save('observations.json.gz',plain);
    console.log('Observed',sha(plain),data.interruption?.result?.reason,data.stop,errors,failed,blocked);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
  }finally{await browser?.close();await srv.close();}
}

export function saved(dir,plan){
  const {mode}=plan;
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  assert(v.card.includes('SwiftShader'));eq(v.version,'159.0.8154.6');
  eq([v.summary.game,v.summary.tree,v.script],[joined,tree,v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(mode==='plan'?!dir:modes.includes(mode)&&dir);
  const all=await schedules();
  for(const k of modes){
    const p=all[k],code=observer(p);
    new Function('return '+code);
    console.log('Stride plan',k,JSON.stringify({commands:p.commands,program:sha(code),count:p.rows.length,
      end:p.timeline.at(-1).k,marks:p.payload.marks,through:p.timeline[repeated(p).at(-1)].k}));
  }
  if(dir){
    const p=all[mode];await capture(p,dir,await candidate());
    const {visit,observations}=saved(dir,p);
    console.log('Stride recording',mode,visit,observations);
  }
}
