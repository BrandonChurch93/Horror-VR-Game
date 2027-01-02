// Both the tablet and the pause guide read the work the night has already
// credited. A controller's current pose (or lack of tracking) isn't progress.
export const KEYPAD = ['1', '5', '9', 'Enter'];
export const CASE_TASK = { door: 'Shut and lock the case', key: 'Turn the case key' };
// Indices of the live J12 prompts. The plate and headset must agree even
// when the wrist changes direction between two ticks of the repair timer.
export const TAP_STEP = { crouch: 0, reach: 1, grip: 2, turn: 3, hold: 4, regrip: 5 };
const press = name => ['finger', 'Hold ' + name];
const grip = action => ['grab', action];
const STEPS = {
  J1: [grip('Lift the lever all the way')],
  J2: [grip('Lift the handset and hold it out')],
  J3: [press('Reset'), grip('Turn the dial counterclockwise')],
  J4: [grip('Turn the rim clockwise')],
  J5: [press('the lower hoist button')],
  J6: KEYPAD.map(press),
  J7: [grip('Swing the case door shut'), grip('Turn the key counterclockwise')],
  J8: [grip('Swing the pane shut'), grip('Turn the latch counterclockwise')],
  J9: [grip('Pull the hatch open to the left'), grip('Pull the plug straight out')],
  J10: [press('Silence'), press('Reset until green')],
  J11: [press('Restart until green')],
  J12: [grip('Turn the tap clockwise and hold')],
};

// On the way there, describe the whole repair. At the controls, show just
// the next gesture. Never send the guard back to an already green button.
const OVERVIEW = {
  J1: 'Grip the lever and lift it all the way',
  J3: 'Hold Reset. Grip dial, turn counterclockwise',
  J4: 'Grip the rim and turn clockwise',
  J7: 'Shut case, turn key counterclockwise',
  J8: 'Shut pane, turn latch counterclockwise',
  J9: 'Open hatch, pull plug straight out',
  J10: 'Hold Silence, then hold Reset',
  J12: 'Crouch, turn tap clockwise and hold',
};

// Same countdown on the paused board and the live, hand-level prompt.
export function partSeconds(left, secs, end) {
  if (!(end > 0 && end < 1)) return left;
  const later = (1 - end) * secs;
  return later < left ? left - later : left;
}

function currentStep(job, work, stageEnd) {
  const { code } = job, steps = STEPS[code];
  const done = work?.prog > 0 ? work.prog / (work.secs ?? job.secs) : 0;
  // Prefer the actual hardware boundary. Without a headset, the glass
  // door and key each take half the repair. Other panels are not 50/50.
  const end = stageEnd?.(code, done) ?? (code === 'J7' ? (done < .5 ? .5 : 1) : undefined);
  const index = code === 'J6' ? Math.min(KEYPAD.length - 1, Math.floor(done * KEYPAD.length))
    : done > 0 && end === 1 ? steps.length - 1 : 0;
  return { index, end };
}

export function caseKeyDue(job, work, stageEnd) {
  return job.code === 'J7' && currentStep(job, work, stageEnd).index === 1;
}

export function repairGuide(job, work, stageEnd) {
  const { code } = job, steps = STEPS[code];
  const desktop = work?.prog > 0 ? 'Stand still and hold E to finish' : 'Stand still and hold E to repair';
  if (!steps) return { desktop, tablet: job.fix };
  const { index, end } = currentStep(job, work, stageEnd);
  const [control, action] = steps[index];
  let tablet = index === 0 ? OVERVIEW[code] ?? action : action;
  if (code === 'J3' && index === 1) tablet = 'Reset done · Grip dial, turn counterclockwise';
  if (code === 'J6') tablet = index === KEYPAD.length - 1 ? 'Hold Enter until green' : 'Hold each key: ' + KEYPAD.slice(index).join(', ');
  return { desktop, tablet, control, action, end };
}

// Letting go to open the pause guide clears P.fixing. If the guard is
// still facing a working panel, keep that panel ahead of an older alarm.
export function pauseAlarm(night, body, left) {
  const active = night.jobs[night.P.fixing];
  if (active?.fixedAt < 0) return active;
  if (body.phase === 'free' && body.focus?.kind === 'job') {
    const near = night.jobs[body.focus.job];
    if (near?.fixedAt < 0) return near;
  }
  return left[0];
}

export function pausedRepair(job, work, words, stageEnd, crouched) {
  const { desktop, control, action, end } = repairGuide(job, work, stageEnd);
  const secs = work.secs ?? job.secs;
  const left = Math.max(0, secs - (work.prog ?? 0));
  const repair = { time: left.toFixed(1) + ' s left in total.' };
  if (words && control) {
    const current = partSeconds(left, secs, end);
    const crouch = job.code === 'J12' && !crouched ? 'Crouch first. ' : '';
    repair.vr = crouch + words[control] + ': ' + action;
    if (current < left) repair.vr += ' (' + current.toFixed(1) + ' s)';
  }
  repair.desktop = !words && work.prog > 0 ? 'Hold E again and stand still to finish.' : desktop + '.';
  return repair;
}
