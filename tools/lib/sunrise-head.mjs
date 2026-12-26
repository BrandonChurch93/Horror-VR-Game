// R708. Follow the *recorded* fall of the lock in the new headset
// visits. The same sweep on an unfinished night looks below the lock.
// Only the HMD changes, only after the night has ended. Never drive
// the player's pose from the current game, even at the doors.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {observe,observeCurtain} from './homeward-live.mjs';
import {route} from './breakaway-route.mjs';
import {hold} from './daylight-latch.mjs';
import {plan as before,ages,turn,meter,words,finish} from './daylight-live.mjs';
import {hash,sha,hz,rules} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,rad=Math.PI/180;
const doors=hz*rules.stage.dawn.doors;
// Angles in degrees measured from the previous control's lock centre
// (matrix 9, translation) and central head position at each age.
const trace=new Map([[96,12.709416],[102,13.592127],[108,14.593646],[114,15.700091],
  [120,16.895380],[126,18.161604],[132,19.479577],[138,20.829972],[144,22.194731],
  [146,22.650167],[finish,22.877716]]);
export function gaze(mode,k){
  const yaw=turn.find(([t])=>t===k)?.[1]??0,home=mode==='beat'?12:0;
  const down=k===0||k>=300?home:k===240?(home+12)/2:
    k>finish&&k<doors?trace.get(finish):k===doors?12:k<=90?12:trace.get(k);
  assert(Number.isFinite(down));
  return {down,yaw};
}
export function schedule(mode){
  assert(['beat','hold'].includes(mode));
  const win=mode==='beat',tape=win?route(mode):{...hold(),caught:false};
  const {last}=tape,active=[...win?[]:[31676,31681,31712,33081],last-1,last];
  const a=win?observe(tape,mode,active):observeCurtain(tape,active);
  eq([a.last,a.phase,a.caught,a.seed,a.eye],[43186,'dawn',false,9,640]);
  eq(a.rows,tape.rows);eq(hash(a.rows),tape.commands);
  const extra=ages.map((k,i)=>{
    const r=structuredClone(a.extra[k>390?a.extra.length-ages.length+i:0]);
    r.n=k-(ages[i-1]??0);
    const {yaw,down}=gaze(mode,k);
    if(k<300&&(yaw||down))r.head.splice(3,4,...new Quaternion().setFromEuler(
      new Euler(-down*rad,-yaw*rad,0,'YXZ')).toArray().map(x=>Math.fround(x)||0));
    return r;
  });
  eq(extra.slice(-7),a.extra.slice(-7));
  eq(extra.map(r=>r.left.buttons[0]),ages.map((_,i)=>+(i===ages.length-2)));
  if(win){
    const old=before();eq(old.rows,a.rows);
    const clean=({head,...r})=>r;
    eq(extra.map(clean),old.extra.map(clean));
    eq(extra.slice(0,ages.indexOf(words)+1),old.extra.slice(0,ages.indexOf(words)+1));
  }
  const match='"after":'+JSON.stringify(a.extra);eq(a.code.split(match).length,2);
  const code=meter(a.code.replace(match,()=>'"after":'+JSON.stringify(extra)));
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  const marks=[...active,...ages.map((k,i)=>i>=ages.length-2?k-450:last)];
  return {...a,sunrise:true,marks,ages,extra,commands:hash([...a.rows,...extra]),code,program:sha(code)};
}
const pins={
  beat:['3a639d0bdd062f14b61558aa73868ce2434c790ddc5186b029a5cfd8ba6e4852',
        '6d146ff12ead1744f3b7fa92b7e21661bca3b1a8485689c9248c5f6ce1fce6f6'],
  hold:['289cc2352c9a2d1ce7cb096e052e57b18d1a2ec470c585cbebdd87020ee5e1e3',
        '8d216aa9abaebbfe11e0e3f8cba6999be31d63232a66ba3187b78645f6a36ca2']
};
export function program(mode){
  const p=schedule(mode);
  eq([p.commands,p.program],pins[mode]);
  return p;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const mode of ['beat','hold']){
    const p=program(mode);
    console.log('Dawn',mode,p.rows.length,p.ages.length,p.marks.length,p.commands,p.program);
  }
}
