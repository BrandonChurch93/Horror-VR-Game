// R805. Combine the two isolated title-boundary trials; no scene edits.
// node --max-old-space-size=3900 tools/start-chord.mjs run|heard left|right held new
// Other cases: pending opposed smooth click. At most three per process.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const url=pathToFileURL('tools/dayshift.mjs').href+'?chord';
let code=readFileSync(new URL(url),'utf8');
assert.equal(createHash('sha256').update(code).digest('hex'),
  'e5526d18436c0b662b7c23e0e0eb53bae25b07ace06bf08f532ca910b70bfe0c');
function swap(a,b){
  assert.equal(code.split(a).length,2,a);
  code=code.replace(a,()=>b);
}
// R803 handles motion, Settings and handoff. Add the R804 X/A edge
// to the same read, reset, away and stale calls. Leave the stock URL alone.
swap("snap = 0;');","snap = 0; lift = false;');");
swap('let click = false, snap = 0;', 'let click = false, snap = 0, lift = false;');
swap('function stale(start) {','function stale(start) { wish.tablet = start && lift; lift = false;');
swap('const trial=virtual',`input=edit(input,"if (edge('tablet', live(L, 4)))","lift = edge('tablet', live(L, 4)); if (lift)");
input=edit(input,'wish.tablet = false; wish.crouch = false;','wish.crouch = false;');
const trial=virtual`);
swap('vr.input.wish.snaps)', 'vr.input.wish.snaps,game.tablet,draws,game.session.clock)');
swap('row,q)=>','row,q,t,draws,clock)=>');
// Pending: click and tilt right before Start, keep both held. Opposed:
// queue right, centre, then click and snap left on the new trigger.
swap("held=name==='held',","held=name==='held'||name==='pending',");
swap("name==='pending')send(0,.8,false)","name==='pending')send(0,.8,held)");
swap("held||name==='click'?0:.8",'.8');
swap("down=held||name==='click'||opp",'down=true');
swap('const seen=[],report=[],seal=',`const old=name==='held',late=name==='click',early=late||edge&&!old;
  if(old)for(const a of rows)a[hand].buttons[4]=1;
  for(let k=0;k<=p.ticks;k++){
    const b=rows.at(k-p.ticks-1)[hand].buttons;
    b[4]=+(k<3&&(!late||k>0)||k===10||k===11);
    b[5]=+[4,6,8,13,15,17].includes(k);
  }
  let before;
  const seen=[],report=[],seal=`);
swap("if(phase==='title')report", "before=draws.length;if(phase==='title')report");
swap("eq([phase,b.phase,b.torch,b.tablet",`const k=b.steps,up=early?k<10:k>=10,on=k>0&&up;
    const cam=on?[4,6,8].filter(j=>k>=j+(early?0:9)).length:-1;
    eq([w.tablet,t.shown,s.tablet.shown,t.cost.drawn],
      [up&&(!late||k>0),cam,cam,draws.length]);
    if(on){
      const a=t.words(),eyes=s.tablet.eyes;
      eq([a.camera,a.clock,a.jobs,a.noPicture,b.cam,s.hands.tabletOnHand,eyes.length],
        [cam+1,clock,[],null,cam,true,2]);
      eq(t.tiles().filter(x=>x.shown).map(x=>x.number),[cam+1]);
      assert(eyes.every(e=>e.front&&Number.isFinite(e.worst)));
    }else eq(t.words(),null);
    eq([phase,b.phase,b.torch,b.tablet`);
swap('true,false,-1,false,false,false,snap','true,on,-1,false,false,false,snap');
swap('eq(hash(p.end),seal);',`eq(hash(p.end),seal);
  eq(r.draws.slice(before),[1,4,6,8].map((v,i)=>[v+(early?0:9),i+1]));`);
swap('const [key,hand,...only]', 'const controls=new Map();const [key,hand,...only]');
swap('let r;',`const tape=[p.inputs,seal];
  if(edge)eq(tape,controls.get(name));else controls.set(name,tape);
  let r;`);
swap('assert(list.every', 'assert(list.length<=3&&new Set(list).size===list.length);assert(list.every');
swap("console.log(edge?'edges'", "console.log(r.draws.slice(before).map(a=>a[0]),edge?'trial'");
swap('R803 suite','R805 suite');
const load='let d;export function initialize(x){d=x}export function load(u,c,n){return u===d.url?{format:"module",shortCircuit:true,source:d.code}:n(u,c)}';
register('data:text/javascript,'+encodeURIComponent(load),{data:{url,code}});
await import(url);
