// Fixed steps. Bodies and physics step 60 times a second, the rules 4 times a second (every 15th body step).
// Time is a whole number of steps, never a running float, so step n is the same on every machine.
export const BODY_HZ = 60;
export const RULES_HZ = 4;
export const BODY_PER_RULE = BODY_HZ / RULES_HZ;
export const BODY_DT = 1 / BODY_HZ;
export const RULES_DT = 1 / RULES_HZ;

// The museum clock runs from midnight to 6 AM. Count whole minutes
// before splitting off the hour so every display changes on the same tick.
export const SHIFT_HOURS = 6;
export const DAWN_CUE_MINUTE = SHIFT_HOURS * 60 - 5;
export const shiftMinute = (t, nightSeconds) => Math.floor((t * SHIFT_HOURS * 60) / nightSeconds);

export class Clock {
  constructor() { this.reset(); }
  reset() { this.step = 0; this.alpha = 0; this.carry = 0; }
  get seconds() { return this.step / BODY_HZ; }

  advance(body, rules) {
    if (rules && this.step % BODY_PER_RULE === 0) rules(this.step / BODY_PER_RULE);
    if (body) body(this.step);
    this.step++;
  }

  // Live play: feed the real seconds since the last draw. Returns how many steps ran.
  // `alpha` is how far the picture is between the last two steps (for blending).
  // `held` (for tests only, R199): asked before every step; once it says yes no step is taken and what is left of the time is dropped.
  feed(realSeconds, body, rules, held = null) {
    // Game time keeps pace with real time down to one picture a second: a slow machine sees fewer pictures, not a slower night.
    this.carry += Math.min(Math.max(realSeconds, 0), 1);
    let n = 0;
    let stop = false;
    // `held` is asked first, also when less than one step of time has come in: a held night is drawn at alpha 0 in every picture
    // (mail 432 of Dec 15: asked only once a whole step was there, a picture that came sooner was drawn up to one step on)
    while (!(stop = !!held && held()) && this.carry >= BODY_DT && n < BODY_HZ) { this.advance(body, rules); this.carry -= BODY_DT; n++; }
    if (n === BODY_HZ || stop) this.carry = 0; // more than a second behind: drop the debt rather than spiral
    this.alpha = this.carry / BODY_DT;
    return n;
  }

  // Capture: run forward to an exact step.
  runTo(step, body, rules) { while (this.step < step) this.advance(body, rules); this.alpha = 0; }
}
