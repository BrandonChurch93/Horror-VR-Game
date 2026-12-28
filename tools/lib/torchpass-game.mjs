// R792. Try the existing Settings light row in cover without opening
// a menu. Only these three query-suffixed modules see the change.
// Leave the installed grips and the two independent stroke trials alone.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {stage} from './tambour-visit.mjs';
import {prepare} from './tins-route.mjs';
import {sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const pins={
  index:'47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569',
  input:'40f1c0ab34ad876985d0e95f8b8734e82c26d81ab083eb03a550d7838039c0c3',
  settings:'177dcc50221a259e5628d7ab0e05bc7e4be927bca2bd7ebd25bd4ae848b80d95'
};
function replace(s,from,to){
  eq(s.split(from).length,2,from);
  return s.replace(from,()=>to);
}

// A grip pose, not merely the target ray used for pointing. Require an
// idle picture on BOTH devices before the edge. An attempt during a
// dropout, with a half squeeze or with an undelivered action is spent.
const gate=`
    const f = wish.fresh;
    function alone(pad, button) {
      return pad?.buttons.length >= 6 && pad.axes.length >= 4 &&
        Math.abs(pad.axes[2]) < XR.stick.dead && Math.abs(pad.axes[3]) < XR.stick.dead &&
        pad.buttons.every((a, i) => i === button ? a.pressed : !a.pressed && a.value === 0);
    }
    const clear = tracked === 2 && session.inputSources.length === 2 &&
      !!wish.hands.left && !!wish.hands.right && L !== R && !wish.tablet && !wish.tune &&
      !P.on && !wish.snaps && !wish.kept && !wish.grab && !wish.grabR && !wish.use &&
      !(f.closed || f.take || f.opened || f.closedR || f.use || f.pull || f.let || f.cam || f.gap) &&
      alone(R, -1);
    wish.passLight = passArmed && clear && wish.settings && alone(L, 5);
    passArmed = clear && alone(L, -1);
`;
const change=`
  // Only this choice can be made away from the title. Use the same
  // storage, refusal handling and hand labels as the board itself.
  function passLight() {
    const row = ROWS.find(r => r.key === 'light');
    if (!state.open) setTo(row, XR.hands.light === 'left' ? 'right' : 'left');
  }
`;
const inCover=`
      const pass = !held && mine && wish.passLight && G.phase === 'night' &&
        gb.state.phase === 'hidden' && gb.state.holding < 0 && !gb.state.tablet &&
        !G.tablet.group.visible && !way.holds() && !fix.holds(gb.state);
`;
const after=`
      // As on the Settings board the change is for the NEXT read;
      // never relabel packets that were used to step this picture.
      if (pass && ph === 'night' && gb.state.phase === 'hidden' &&
          !wish.panel.on && !gb.state.tablet && !G.tablet.group.visible &&
          gb.state.holding < 0 && !way.holds()) settings.passLight();
`;
export function variant(node=true){
  const source={},urls={};
  for(const [key,pin] of Object.entries(pins)){
    const url=new URL('../../src/xr/'+key+'.js?torchpass',import.meta.url);
    urls[key]=url.href;
    const src=readFileSync(url,'utf8');eq(sha(src),pin);source[key]=src;
  }
  if(node)for(const key of ['input','settings']){
    const spec='./'+key+'.js';
    source.index=replace(source.index,"from '"+spec+"'","from '"+spec+"?torchpass'");
  }
  const add=(key,s,before,after='')=>{source[key]=replace(source[key],s,before+s+after);};
  add('input','  const was = {};','  let passArmed = false;\n');
  add('input','    let SL = null, SR = null;','    let tracked = 0;\n');
  add('input','        if (ray) {','','\n          if (grip) tracked++;');
  add('input','    wish.pictures++;',gate);
  for(const name of ['reset','away'])add('input','  function '+name+'() {','',' passArmed = false; wish.passLight = false;');
  add('settings','  return { begin, frame, close, end, state, report, mesh };',change);
  source.settings=replace(source.settings,'return { begin, frame, close, end,','return { passLight, begin, frame, close, end,');
  add('index','      // a trigger at the title starts the night',inCover);
  add('index','      // the dark shell of a hiding spot first:',after);
  return {source,urls};
}
export async function fixtures(){
  const f=await stage(),pool=await prepare('N29',true,{rest:true,workshop:true,staged:true});
  const {source,urls}=variant();
  const data=Object.fromEntries(Object.keys(urls).map(k=>[urls[k],source[k]]));
  const loader='let m;export function initialize(x){m=x}export function load(u,c,n){'+
    'return Object.hasOwn(m,u)?{format:"module",shortCircuit:true,source:m[u]}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(loader),{data});
  const {installXR}=await import(urls.index);
  assert(installXR!==f.lib.installXR);
  eq((await import('../../src/xr/index.js')).installXR,f.lib.installXR);
  return {stock:{...f,pool},trial:{...f,pool,lib:{...f.lib,installXR}}};
}
