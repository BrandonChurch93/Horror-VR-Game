// R550 (night builder, Dec 21, 2026): what the desktop keyboard and mouse give the body at one body step, as plain
// functions with no import, for a Node walker and for a browser driver alike. It mirrors read() of src/game/input.js
// (makeKeyboardMouse, lines 303 to 325 at ba81eebc) for the keys used here: W A S D, Shift, Z or Ctrl, E, and the mouse in
// whole pixels. It does NOT mirror: the turn the game gives the head while getting into a spot, the flashlight put out
// in hiding, C, F, Tab, the click. No rule is read or written here.
//
// A tape is a list of rows [n, keys, dx, dy]: for n whole body steps the keys named in `keys` (codes joined by '+', '' for
// none) are down, and the mouse moves dx pixels right and dy pixels down IN EACH of those steps. Step 1 is the first body
// step of the night (the first after Start).
export const LOOK = 0.0022;                 // radians a pixel: the default of makeKeyboardMouse (`look`), with the setting `mouse` at 1
export function intent(keys, dx = 0, dy = 0, look = LOOK, tablet = false) {
  const has = (...c) => c.some((k) => keys.includes(k));
  return {
    move: [(has('KeyD', 'ArrowRight') ? 1 : 0) - (has('KeyA', 'ArrowLeft') ? 1 : 0), (has('KeyW', 'ArrowUp') ? 1 : 0) - (has('KeyS', 'ArrowDown') ? 1 : 0)],
    turn: [-dx * look || 0, -dy * look || 0],
    pace: has('ShiftLeft', 'ShiftRight') ? 'run' : has('ControlLeft', 'ControlRight', 'KeyZ') ? 'sneak' : 'walk',
    crouch: false, flashlight: true, tablet: !!tablet, cam: -1, use: has('KeyE'), keep: true,
  };
}
// every body step of a tape, in order: { step, keys: [codes], dx, dy }
export function steps(tape) {
  const out = []; let step = 0, tab = false, was = false;      // Tab is a press: the tablet goes up or down at the step the key comes down
  for (const [n, keys, dx = 0, dy = 0] of tape) { if (!(Number.isInteger(n) && n > 0 && Number.isInteger(dx) && Number.isInteger(dy))) throw new Error('a tape row is whole steps and whole pixels'); const k = keys ? keys.split('+') : []; for (let i = 0; i < n; i++) { const t = k.includes('Tab'); if (t && !was) tab = !tab; was = t; out.push({ step: ++step, keys: k, dx, dy, tablet: tab }); } }
  return out;
}
// the same tape as what a hand does: { step, type: 'keydown' | 'keyup' | 'mousemove', code, movementX, movementY }, each to
// be given after body step (step - 1) and before body step `step`
export function events(tape) {
  const out = []; let down = [];
  for (const q of steps(tape)) {
    for (const c of down) if (!q.keys.includes(c)) out.push({ step: q.step, type: 'keyup', code: c });
    for (const c of q.keys) if (!down.includes(c)) out.push({ step: q.step, type: 'keydown', code: c });
    if (q.dx || q.dy) out.push({ step: q.step, type: 'mousemove', movementX: q.dx, movementY: q.dy });
    down = q.keys;
  }
  for (const c of down) out.push({ step: steps(tape).length + 1, type: 'keyup', code: c });
  return out;
}
// play a tape through a step function taking the intent; `each(q, i)` after every step; stops early when it returns true
export function play(tape, step, each = null, look = LOOK) { for (const q of steps(tape)) { const i = intent(q.keys, q.dx, q.dy, look, q.tablet); step(i, q); if (each?.(q, i)) return q.step; } return steps(tape).length; }
// the same in the lead's short form (mail of 3:27 PM, Dec 21): [bodyStepsElapsed, 'move', [dx, dy]] or [bodyStepsElapsed,
// 'down' | 'up', code], each given AFTER that many body steps are done. `skip`: codes left out (the driver presses them itself)
export function compact(tape, skip = []) { return events(tape).filter((e) => !skip.includes(e.code)).map((e) => e.type === 'mousemove' ? [e.step - 1, 'move', [e.movementX, e.movementY]] : [e.step - 1, e.type === 'keydown' ? 'down' : 'up', e.code]); }
// rows of one step each, folded into a tape
export function fold(rows) { const out = []; for (const [k, dx = 0, dy = 0] of rows) { const l = out.at(-1); if (l && l[1] === k && l[2] === dx && l[3] === dy) l[0]++; else out.push([1, k, dx, dy]); } return out; }
